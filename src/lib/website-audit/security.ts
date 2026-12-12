/**
 * SSRF Security, Portable DNS Validation, Safe HTTP Retrieval & Rate-Limiting Guard.
 * Written with zero static `node:*` imports at module top-level so Cloudflare Workers
 * without full Node built-in polyfills still execute IP classification, URL checks,
 * and DoH fallback safely.
 */

export const AUDIT_REQUEST_TIMEOUT_MS = 10_000;
export const LINK_CHECK_TIMEOUT_MS = 2_500;
export const DNS_DOH_TIMEOUT_MS = 2_500;
export const MAX_REDIRECTS = 3;
export const MAX_HTML_BYTES = 1_500_000; // 1.5 MB hard ceiling

export class AuditSecurityError extends Error {
  readonly code:
    | "INVALID_URL"
    | "SSRF_BLOCKED"
    | "UNSUPPORTED_CONTENT"
    | "TIMEOUT"
    | "FETCH_FAILED"
    | "RATE_LIMITED";
  readonly httpStatus: number;

  constructor(code: AuditSecurityError["code"], message: string, httpStatus = 400) {
    super(message);
    this.name = "AuditSecurityError";
    this.code = code;
    this.httpStatus = httpStatus;
  }
}

const BLOCKED_HOSTNAMES = new Set([
  "localhost",
  "localhost.localdomain",
  "ip6-localhost",
  "ip6-loopback",
  "metadata.google.internal",
  "metadata.goog",
  "169.254.169.254",
  "instance-data",
]);

function ipv4ToInt(ip: string): number | null {
  const parts = ip.split(".");
  if (parts.length !== 4) return null;
  let value = 0;
  for (const part of parts) {
    if (!/^\d{1,3}$/.test(part)) return null;
    // Disallow leading zeros (octal ambiguity across resolvers)
    if (part.length > 1 && part.startsWith("0")) return null;
    const n = Number(part);
    if (n < 0 || n > 255) return null;
    value = ((value << 8) | n) >>> 0;
  }
  return value;
}

function inCidr4(ipInt: number, base: string, maskBits: number): boolean {
  const baseInt = ipv4ToInt(base);
  if (baseInt === null) return false;
  const mask = maskBits === 0 ? 0 : (~0 << (32 - maskBits)) >>> 0;
  return (ipInt & mask) === (baseInt & mask);
}

/**
 * Pure-TypeScript RFC-compliant IPv4 / IPv6 validator (replaces `node:net.isIP`).
 * Returns 4, 6, or 0 for invalid literals.
 */
export function classifyIpAddress(rawIp: string): 0 | 4 | 6 {
  const normalized = rawIp
    .trim()
    .replace(/^\[|\]$/g, "")
    .split("%")[0]
    .toLowerCase();
  if (!normalized) return 0;

  if (ipv4ToInt(normalized) !== null) return 4;

  // Basic IPv6 structure check with optional `::` compression and optional embedded IPv4 tail
  if (!normalized.includes(":")) return 0;
  const doubleColons = normalized.split("::");
  if (doubleColons.length > 2) return 0;

  const parseSide = (side: string, allowEmbeddedV4Tail: boolean): number | null => {
    if (!side) return 0;
    const segments = side.split(":");
    let count = 0;
    for (let idx = 0; idx < segments.length; idx++) {
      const seg = segments[idx];
      if (!seg) return null;
      if (seg.includes(".")) {
        if (!allowEmbeddedV4Tail || idx !== segments.length - 1) return null;
        if (ipv4ToInt(seg) === null) return null;
        count += 2;
      } else {
        if (!/^[0-9a-f]{1,4}$/.test(seg)) return null;
        count += 1;
      }
    }
    return count;
  };

  if (doubleColons.length === 2) {
    const leftCount = parseSide(doubleColons[0], false);
    const rightCount = parseSide(doubleColons[1], true);
    if (leftCount === null || rightCount === null) return 0;
    return leftCount + rightCount <= 7 ? 6 : 0;
  }

  const totalCount = parseSide(normalized, true);
  return totalCount === 8 ? 6 : 0;
}

function expandIpv6ToWords(normalized: string): number[] | null {
  const stripped = normalized.split("%")[0].toLowerCase();
  const doubleColons = stripped.split("::");
  if (doubleColons.length > 2) return null;

  const parseSegmentList = (part: string): number[] | null => {
    if (!part) return [];
    const out: number[] = [];
    const tokens = part.split(":");
    for (let idx = 0; idx < tokens.length; idx++) {
      const tok = tokens[idx];
      if (tok.includes(".")) {
        const v4 = ipv4ToInt(tok);
        if (v4 === null || idx !== tokens.length - 1) return null;
        out.push((v4 >>> 16) & 0xffff, v4 & 0xffff);
      } else if (/^[0-9a-f]{1,4}$/.test(tok)) {
        out.push(Number.parseInt(tok, 16));
      } else {
        return null;
      }
    }
    return out;
  };

  if (doubleColons.length === 1) {
    const words = parseSegmentList(stripped);
    return words && words.length === 8 ? words : null;
  }

  const left = parseSegmentList(doubleColons[0]);
  const right = parseSegmentList(doubleColons[1]);
  if (!left || !right || left.length + right.length >= 8) return null;
  const zeroPad = new Array<number>(8 - (left.length + right.length)).fill(0);
  return [...left, ...zeroPad, ...right];
}

/**
 * Classifies an IPv4 or IPv6 literal as blocked (private, loopback, link-local,
 * carrier-grade NAT, multicast, reserved, or unspecified). Fails closed on unparseable literals.
 */
export function isPrivateOrReservedIp(rawIp: string): boolean {
  const normalized = rawIp
    .trim()
    .replace(/^\[|\]$/g, "")
    .split("%")[0]
    .toLowerCase();
  const kind = classifyIpAddress(normalized);
  if (kind === 0) return true; // Fail closed

  if (kind === 4) {
    const ipInt = ipv4ToInt(normalized);
    if (ipInt === null) return true;
    const blockedRanges4: Array<[string, number]> = [
      ["0.0.0.0", 8],
      ["10.0.0.0", 8],
      ["100.64.0.0", 10],
      ["127.0.0.0", 8],
      ["169.254.0.0", 16],
      ["172.16.0.0", 12],
      ["192.0.0.0", 24],
      ["192.0.2.0", 24],
      ["192.88.99.0", 24],
      ["192.168.0.0", 16],
      ["198.18.0.0", 15],
      ["198.51.100.0", 24],
      ["203.0.113.0", 24],
      ["224.0.0.0", 4],
      ["240.0.0.0", 4],
    ];
    return blockedRanges4.some(([base, mask]) => inCidr4(ipInt, base, mask));
  }

  const words = expandIpv6ToWords(normalized);
  if (!words) return true;

  // :: unspecified and ::1 loopback
  const allZeroHigh = words.slice(0, 7).every((w) => w === 0);
  if (allZeroHigh && (words[7] === 0 || words[7] === 1)) return true;

  // IPv4-mapped IPv6 ::ffff:0:0/96 or IPv4-compatible ::/96
  const isV4Mapped =
    words[0] === 0 &&
    words[1] === 0 &&
    words[2] === 0 &&
    words[3] === 0 &&
    words[4] === 0 &&
    (words[5] === 0xffff || words[5] === 0);
  if (isV4Mapped) {
    const hi = words[6];
    const lo = words[7];
    const mapped4 = `${(hi >> 8) & 0xff}.${hi & 0xff}.${(lo >> 8) & 0xff}.${lo & 0xff}`;
    return isPrivateOrReservedIp(mapped4);
  }

  // Unique Local fc00::/7
  if ((words[0] & 0xfe00) === 0xfc00) return true;
  // Link-local fe80::/10
  if ((words[0] & 0xffc0) === 0xfe80) return true;
  // Multicast ff00::/8
  if ((words[0] & 0xff00) === 0xff00) return true;
  // Documentation 2001:db8::/32
  if (words[0] === 0x2001 && words[1] === 0x0db8) return true;
  // Discard-only 100::/64
  if (words[0] === 0x0100 && words[1] === 0 && words[2] === 0 && words[3] === 0) return true;

  return false;
}

/**
 * Validates and normalizes user-supplied URL input strictly to public HTTP/HTTPS targets.
 */
export function normalizeAndValidateUrl(rawInput: string): URL {
  const trimmed = rawInput.trim();
  if (!trimmed || /\s/.test(trimmed)) {
    throw new AuditSecurityError(
      "INVALID_URL",
      "Enter a valid website address without spaces.",
      400,
    );
  }

  const schemeMatch = /^([a-zA-Z][a-zA-Z0-9+.-]*):/.exec(trimmed);
  if (schemeMatch) {
    const scheme = schemeMatch[1].toLowerCase();
    if (scheme !== "http" && scheme !== "https") {
      throw new AuditSecurityError(
        "INVALID_URL",
        "Only public HTTP and HTTPS website URLs are permitted.",
        400,
      );
    }
  }

  const candidate = schemeMatch ? trimmed : `https://${trimmed}`;
  let parsed: URL;
  try {
    parsed = new URL(candidate);
  } catch {
    throw new AuditSecurityError("INVALID_URL", "Unable to parse website URL.", 400);
  }

  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    throw new AuditSecurityError(
      "INVALID_URL",
      "Only HTTP and HTTPS protocols are permitted.",
      400,
    );
  }

  if (parsed.username || parsed.password) {
    throw new AuditSecurityError(
      "SSRF_BLOCKED",
      "URLs with embedded credentials are not allowed.",
      400,
    );
  }

  if (parsed.port && parsed.port !== "80" && parsed.port !== "443") {
    throw new AuditSecurityError(
      "SSRF_BLOCKED",
      "Custom network ports are restricted for security reasons.",
      400,
    );
  }

  const host = parsed.hostname.toLowerCase();
  if (!host || BLOCKED_HOSTNAMES.has(host)) {
    throw new AuditSecurityError(
      "SSRF_BLOCKED",
      "Internal or loopback hosts cannot be inspected.",
      403,
    );
  }

  if (
    host.endsWith(".local") ||
    host.endsWith(".internal") ||
    host.endsWith(".localhost") ||
    host.endsWith(".arpa") ||
    host.endsWith(".lan") ||
    host.endsWith(".home")
  ) {
    throw new AuditSecurityError(
      "SSRF_BLOCKED",
      "Private or internal domain suffixes are blocked.",
      403,
    );
  }

  const bareHost = host.replace(/^\[|\]$/g, "");
  if (classifyIpAddress(bareHost) !== 0) {
    if (isPrivateOrReservedIp(bareHost)) {
      throw new AuditSecurityError(
        "SSRF_BLOCKED",
        "Private or reserved IP addresses are blocked.",
        403,
      );
    }
  } else if (!host.includes(".") || host.startsWith(".") || host.endsWith(".")) {
    throw new AuditSecurityError(
      "INVALID_URL",
      "Please supply a fully qualified public domain name.",
      400,
    );
  }

  parsed.hash = "";
  return parsed;
}

async function resolveViaCloudflareDoh(hostname: string): Promise<string[]> {
  const queryType = async (type: "A" | "AAAA"): Promise<string[]> => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), DNS_DOH_TIMEOUT_MS);
    try {
      const url = new URL("https://cloudflare-dns.com/dns-query");
      url.searchParams.set("name", hostname);
      url.searchParams.set("type", type);
      const res = await fetch(url.toString(), {
        method: "GET",
        headers: { Accept: "application/dns-json" },
        signal: controller.signal,
      });
      if (!res.ok) return [];
      const json = (await res.json()) as {
        Status?: number;
        Answer?: Array<{ type?: number; data?: string }>;
      };
      if (json.Status === 3) {
        throw new AuditSecurityError(
          "FETCH_FAILED",
          `Domain "${hostname}" could not be resolved via DNS.`,
          422,
        );
      }
      return (json.Answer ?? [])
        .filter((a) => (a.type === 1 || a.type === 28) && typeof a.data === "string")
        .map((a) => a.data as string);
    } catch (err) {
      if (err instanceof AuditSecurityError) throw err;
      return [];
    } finally {
      clearTimeout(timer);
    }
  };

  const [v4, v6] = await Promise.all([queryType("A"), queryType("AAAA")]);
  return [...v4, ...v6];
}

/**
 * Resolves DNS records (A and AAAA) via `node:dns/promises` when available, with automatic
 * Cloudflare DNS-over-HTTPS fallback for edge Workers without `node:dns`. Verifies every IP is public.
 */
export async function assertPublicDnsResolution(
  hostname: string,
): Promise<{ dnsLookupMs: number }> {
  const startedAt = Date.now();
  const bare = hostname.replace(/^\[|\]$/g, "").toLowerCase();
  if (classifyIpAddress(bare) !== 0) {
    if (isPrivateOrReservedIp(bare)) {
      throw new AuditSecurityError(
        "SSRF_BLOCKED",
        "Resolved IP belongs to a restricted range.",
        403,
      );
    }
    return { dnsLookupMs: 0 };
  }

  let resolvedIps: string[] | null = null;
  let useDohFallback = false;

  try {
    const dnsMod = await import("node:dns/promises");
    if (typeof dnsMod.lookup === "function") {
      try {
        const records = await dnsMod.lookup(bare, { all: true, verbatim: true });
        resolvedIps = records.map((r) => r.address);
      } catch (err) {
        const code = (err as { code?: string })?.code;
        if (code === "ENOTFOUND" || code === "EAI_NONAME") {
          throw new AuditSecurityError(
            "FETCH_FAILED",
            `Domain "${bare}" could not be resolved via DNS.`,
            422,
          );
        }
        if (code === "ERR_MODULE_NOT_FOUND" || code === "ENOSYS") {
          useDohFallback = true;
        } else {
          throw new AuditSecurityError("FETCH_FAILED", `DNS resolution failed for "${bare}".`, 502);
        }
      }
    } else {
      useDohFallback = true;
    }
  } catch (err) {
    if (err instanceof AuditSecurityError) throw err;
    useDohFallback = true;
  }

  if (useDohFallback) {
    resolvedIps = await resolveViaCloudflareDoh(bare);
  }

  if (!resolvedIps || resolvedIps.length === 0) {
    throw new AuditSecurityError("FETCH_FAILED", `No public DNS records found for "${bare}".`, 422);
  }

  for (const ip of resolvedIps) {
    if (isPrivateOrReservedIp(ip)) {
      throw new AuditSecurityError(
        "SSRF_BLOCKED",
        "Target hostname resolved to a private, loopback, or reserved network address.",
        403,
      );
    }
  }

  return { dnsLookupMs: Date.now() - startedAt };
}

export interface SafeFetchHtmlResult {
  finalUrl: string;
  statusCode: number;
  redirectCount: number;
  headers: Headers;
  html: string;
  byteLength: number;
  truncated: boolean;
  dnsLookupMs: number;
  ttfbMs: number;
  totalDurationMs: number;
  responseTimeMs: number;
}

/**
 * Fetches an HTML document safely with manual redirect validation, DNS revalidation per hop,
 * strict timeouts, content-type enforcement, streaming byte limits, and isolated TTFB timing.
 */
export async function safeFetchHtmlDocument(initialUrl: URL): Promise<SafeFetchHtmlResult> {
  let currentUrl = initialUrl;
  let redirectCount = 0;
  let totalDnsMs = 0;
  const startedAt = Date.now();

  while (true) {
    const { dnsLookupMs } = await assertPublicDnsResolution(currentUrl.hostname);
    totalDnsMs += dnsLookupMs;

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), AUDIT_REQUEST_TIMEOUT_MS);
    const hopFetchStartedAt = Date.now();

    let response: Response;
    try {
      response = await fetch(currentUrl.toString(), {
        method: "GET",
        redirect: "manual",
        signal: controller.signal,
        headers: {
          "User-Agent": "KavolithWebsiteAuditBot/1.0 (+https://kavolith.com/tools/website-audit)",
          Accept: "text/html,application/xhtml+xml;q=0.9,*/*;q=0.5",
          "Accept-Language": "en-US,en;q=0.9",
        },
      });
    } catch (err) {
      clearTimeout(timer);
      if ((err as { name?: string })?.name === "AbortError") {
        throw new AuditSecurityError(
          "TIMEOUT",
          `Target website timed out after ${AUDIT_REQUEST_TIMEOUT_MS / 1000}s.`,
          504,
        );
      }
      throw new AuditSecurityError(
        "FETCH_FAILED",
        "Unable to establish an HTTP connection to the target website.",
        502,
      );
    }

    const hopTtfbMs = Date.now() - hopFetchStartedAt;
    clearTimeout(timer);

    if (response.status >= 300 && response.status < 400) {
      const location = response.headers.get("location");
      try {
        await response.body?.cancel();
      } catch {
        /* stream already closed */
      }

      if (!location) {
        throw new AuditSecurityError(
          "FETCH_FAILED",
          "Target returned an empty redirect header.",
          502,
        );
      }
      if (redirectCount >= MAX_REDIRECTS) {
        throw new AuditSecurityError(
          "FETCH_FAILED",
          `Target exceeded maximum allowed redirect limit (${MAX_REDIRECTS}).`,
          502,
        );
      }
      redirectCount++;
      let nextUrl: URL;
      try {
        nextUrl = new URL(location, currentUrl);
      } catch {
        throw new AuditSecurityError("INVALID_URL", "Redirect location was malformed.", 502);
      }
      currentUrl = normalizeAndValidateUrl(nextUrl.toString());
      continue;
    }

    const contentType = (response.headers.get("content-type") ?? "").toLowerCase();
    if (
      contentType &&
      !contentType.includes("text/html") &&
      !contentType.includes("application/xhtml+xml") &&
      !contentType.includes("text/plain")
    ) {
      try {
        await response.body?.cancel();
      } catch {
        /* stream already closed */
      }
      throw new AuditSecurityError(
        "UNSUPPORTED_CONTENT",
        `Target returned non-HTML content type (${contentType.split(";")[0]}).`,
        422,
      );
    }

    const contentLengthHeader = Number(response.headers.get("content-length") || "0");
    if (Number.isFinite(contentLengthHeader) && contentLengthHeader > MAX_HTML_BYTES * 2) {
      try {
        await response.body?.cancel();
      } catch {
        /* stream already closed */
      }
      throw new AuditSecurityError(
        "UNSUPPORTED_CONTENT",
        "Target response exceeds maximum inspection payload size.",
        413,
      );
    }

    const reader = response.body?.getReader();
    const chunks: Uint8Array[] = [];
    let byteLength = 0;
    let truncated = false;

    if (reader) {
      const readDeadline = setTimeout(() => {
        reader.cancel().catch(() => {});
      }, AUDIT_REQUEST_TIMEOUT_MS);

      try {
        while (true) {
          const { done, value } = await reader.read();
          if (done || !value) break;
          if (byteLength + value.byteLength > MAX_HTML_BYTES) {
            const remaining = MAX_HTML_BYTES - byteLength;
            if (remaining > 0) {
              chunks.push(value.subarray(0, remaining));
              byteLength += remaining;
            }
            truncated = true;
            await reader.cancel();
            break;
          }
          chunks.push(value);
          byteLength += value.byteLength;
        }
      } finally {
        clearTimeout(readDeadline);
      }
    }

    const decoder = new TextDecoder("utf-8", { fatal: false });
    const merged = new Uint8Array(byteLength);
    let offset = 0;
    for (const c of chunks) {
      merged.set(c, offset);
      offset += c.byteLength;
    }
    const html = decoder.decode(merged);
    const totalDurationMs = Date.now() - startedAt;

    return {
      finalUrl: currentUrl.toString(),
      statusCode: response.status,
      redirectCount,
      headers: response.headers,
      html,
      byteLength,
      truncated,
      dnsLookupMs: totalDnsMs,
      ttfbMs: hopTtfbMs,
      totalDurationMs,
      responseTimeMs: totalDurationMs,
    };
  }
}

/**
 * Performs an SSRF-checked status check for a bounded sample internal link, preserving query parameters.
 */
export async function safeCheckLinkStatus(
  rawUrl: string,
): Promise<{ url: string; status: number | null; error?: string }> {
  try {
    const parsed = normalizeAndValidateUrl(rawUrl);
    await assertPublicDnsResolution(parsed.hostname);

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), LINK_CHECK_TIMEOUT_MS);
    try {
      let res = await fetch(parsed.toString(), {
        method: "HEAD",
        redirect: "manual",
        signal: controller.signal,
        headers: {
          "User-Agent": "KavolithWebsiteAuditBot/1.0 (+https://kavolith.com/tools/website-audit)",
        },
      });
      if (res.status === 405 || res.status === 501) {
        res = await fetch(parsed.toString(), {
          method: "GET",
          redirect: "manual",
          signal: controller.signal,
          headers: {
            "User-Agent": "KavolithWebsiteAuditBot/1.0 (+https://kavolith.com/tools/website-audit)",
          },
        });
      }
      // Follow up to 1 verified same/public redirect if link target redirects
      if (res.status >= 300 && res.status < 400) {
        const loc = res.headers.get("location");
        try {
          await res.body?.cancel();
        } catch {
          /* stream already closed */
        }
        if (loc) {
          const hop = normalizeAndValidateUrl(new URL(loc, parsed).toString());
          await assertPublicDnsResolution(hop.hostname);
          res = await fetch(hop.toString(), {
            method: "HEAD",
            redirect: "manual",
            signal: controller.signal,
            headers: {
              "User-Agent":
                "KavolithWebsiteAuditBot/1.0 (+https://kavolith.com/tools/website-audit)",
            },
          });
        }
      }
      try {
        await res.body?.cancel();
      } catch {
        /* stream already closed */
      }
      return { url: parsed.toString(), status: res.status };
    } catch (err) {
      return {
        url: parsed.toString(),
        status: null,
        error:
          err instanceof AuditSecurityError
            ? err.code
            : (err as { name?: string })?.name === "AbortError"
              ? "timeout"
              : "network_error",
      };
    } finally {
      clearTimeout(timer);
    }
  } catch (err) {
    return {
      url: rawUrl,
      status: null,
      error: err instanceof AuditSecurityError ? err.code : "invalid",
    };
  }
}

export interface SafeTextResourceResult {
  ok: boolean;
  finalUrl: string;
  statusCode: number | null;
  contentType: string;
  text: string;
  truncated: boolean;
  errorCode?: AuditSecurityError["code"] | "HTTP_ERROR" | "NETWORK_ERROR";
  errorMessage?: string;
}

/**
 * SSRF-protected text/XML fetcher for auxiliary crawl signals (`robots.txt`, `sitemap.xml`).
 * Preserves full URL normalization, per-hop DNS/IP validation, manual redirects, streaming size caps,
 * and strict request timeouts without throwing on expected 404 or unreachable auxiliary resources.
 */
export async function safeFetchTextResource(
  rawUrl: string,
  options: { timeoutMs?: number; maxBytes?: number; accept?: string } = {},
): Promise<SafeTextResourceResult> {
  const timeoutMs = options.timeoutMs ?? 3_000;
  const maxBytes = options.maxBytes ?? 262_144;
  let currentUrl: URL;
  try {
    currentUrl = normalizeAndValidateUrl(rawUrl);
  } catch (err) {
    return {
      ok: false,
      finalUrl: rawUrl,
      statusCode: null,
      contentType: "",
      text: "",
      truncated: false,
      errorCode: err instanceof AuditSecurityError ? err.code : "INVALID_URL",
      errorMessage: err instanceof Error ? err.message : "Invalid auxiliary resource URL.",
    };
  }

  let redirectCount = 0;
  while (true) {
    try {
      await assertPublicDnsResolution(currentUrl.hostname);
    } catch (err) {
      return {
        ok: false,
        finalUrl: currentUrl.toString(),
        statusCode: null,
        contentType: "",
        text: "",
        truncated: false,
        errorCode: err instanceof AuditSecurityError ? err.code : "FETCH_FAILED",
        errorMessage: err instanceof Error ? err.message : "DNS check failed.",
      };
    }

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    let response: Response;
    try {
      response = await fetch(currentUrl.toString(), {
        method: "GET",
        redirect: "manual",
        signal: controller.signal,
        headers: {
          "User-Agent": "KavolithWebsiteAuditBot/1.0 (+https://kavolith.com/tools/website-audit)",
          Accept: options.accept ?? "text/plain,application/xml,text/xml;q=0.9,*/*;q=0.5",
        },
      });
    } catch (err) {
      clearTimeout(timer);
      return {
        ok: false,
        finalUrl: currentUrl.toString(),
        statusCode: null,
        contentType: "",
        text: "",
        truncated: false,
        errorCode: (err as { name?: string })?.name === "AbortError" ? "TIMEOUT" : "NETWORK_ERROR",
        errorMessage: "Auxiliary resource request timed out or failed to connect.",
      };
    }
    clearTimeout(timer);

    if (response.status >= 300 && response.status < 400) {
      const location = response.headers.get("location");
      try {
        await response.body?.cancel();
      } catch {
        /* stream closed */
      }
      if (!location || redirectCount >= MAX_REDIRECTS) {
        return {
          ok: false,
          finalUrl: currentUrl.toString(),
          statusCode: response.status,
          contentType: "",
          text: "",
          truncated: false,
          errorCode: "FETCH_FAILED",
          errorMessage: "Auxiliary resource redirect limit exceeded or empty location.",
        };
      }
      redirectCount++;
      try {
        currentUrl = normalizeAndValidateUrl(new URL(location, currentUrl).toString());
      } catch (err) {
        return {
          ok: false,
          finalUrl: currentUrl.toString(),
          statusCode: response.status,
          contentType: "",
          text: "",
          truncated: false,
          errorCode: err instanceof AuditSecurityError ? err.code : "SSRF_BLOCKED",
          errorMessage: err instanceof Error ? err.message : "Redirect target blocked.",
        };
      }
      continue;
    }

    const contentType = (response.headers.get("content-type") ?? "")
      .split(";")[0]
      .trim()
      .toLowerCase();
    if (response.status >= 400) {
      try {
        await response.body?.cancel();
      } catch {
        /* stream closed */
      }
      return {
        ok: false,
        finalUrl: currentUrl.toString(),
        statusCode: response.status,
        contentType,
        text: "",
        truncated: false,
        errorCode: "HTTP_ERROR",
      };
    }

    const reader = response.body?.getReader();
    const chunks: Uint8Array[] = [];
    let byteLength = 0;
    let truncated = false;
    if (reader) {
      const readDeadline = setTimeout(() => {
        reader.cancel().catch(() => {});
      }, timeoutMs);
      try {
        while (true) {
          const { done, value } = await reader.read();
          if (done || !value) break;
          if (byteLength + value.byteLength > maxBytes) {
            const remaining = maxBytes - byteLength;
            if (remaining > 0) {
              chunks.push(value.subarray(0, remaining));
              byteLength += remaining;
            }
            truncated = true;
            await reader.cancel();
            break;
          }
          chunks.push(value);
          byteLength += value.byteLength;
        }
      } finally {
        clearTimeout(readDeadline);
      }
    }

    const merged = new Uint8Array(byteLength);
    let offset = 0;
    for (const c of chunks) {
      merged.set(c, offset);
      offset += c.byteLength;
    }

    return {
      ok: true,
      finalUrl: currentUrl.toString(),
      statusCode: response.status,
      contentType,
      text: new TextDecoder("utf-8", { fatal: false }).decode(merged),
      truncated,
    };
  }
}

export interface AuditRateLimitResult {
  allowed: boolean;
  retryAfterSec?: number;
  mode: "memory-isolate" | "distributed-store";
}

export interface AuditRateLimitStore {
  check(
    key: string,
    limit: number,
    windowMs: number,
  ): Promise<{ allowed: boolean; retryAfterSec?: number }>;
}

const RATE_WINDOW_MS = 60_000;
const RATE_MAX_REQUESTS = 15;
const ipHits = new Map<string, number[]>();

export function extractClientKey(request: Request): string {
  const cfIp = request.headers.get("cf-connecting-ip");
  if (cfIp) return cfIp.trim();
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return "direct-client";
}

/**
 * In-memory per-isolate rate limiter (compatible synchronously or via async external store
 * such as Cloudflare Rate Limiting / KV when supplied).
 */
export function enforceAuditRateLimit(clientKey: string): AuditRateLimitResult {
  const now = Date.now();
  const cutoff = now - RATE_WINDOW_MS;
  const existing = (ipHits.get(clientKey) ?? []).filter((ts) => ts > cutoff);

  if (existing.length >= RATE_MAX_REQUESTS) {
    const oldest = existing[0] ?? now;
    const retryAfterSec = Math.max(1, Math.ceil((oldest + RATE_WINDOW_MS - now) / 1000));
    ipHits.set(clientKey, existing);
    return { allowed: false, retryAfterSec, mode: "memory-isolate" };
  }

  existing.push(now);
  ipHits.set(clientKey, existing);

  if (ipHits.size > 500) {
    for (const [key, timestamps] of ipHits.entries()) {
      if (timestamps.every((ts) => ts <= cutoff)) {
        ipHits.delete(key);
      }
    }
  }

  return { allowed: true, mode: "memory-isolate" };
}

export async function enforceDistributedRateLimit(
  clientKey: string,
  store?: AuditRateLimitStore | null,
): Promise<AuditRateLimitResult> {
  if (store) {
    const res = await store.check(clientKey, RATE_MAX_REQUESTS, RATE_WINDOW_MS);
    return { ...res, mode: "distributed-store" };
  }
  return enforceAuditRateLimit(clientKey);
}

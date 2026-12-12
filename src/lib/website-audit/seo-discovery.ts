import { safeFetchTextResource } from "./security";
import type { AuditEvidence } from "./types";

export interface ParsedRobotsResult {
  looksLikeHtml: boolean;
  blocksEntireSite: boolean;
  blocksAuditedPath: boolean;
  disallowRulesCount: number;
  declaredSitemaps: string[];
}

function robotsPathMatches(pattern: string, path: string): boolean {
  if (!pattern) return false;
  if (pattern === "/") return true;
  // Convert basic robots wildcards (* and $) safely
  const hasEndAnchor = pattern.endsWith("$");
  const core = hasEndAnchor ? pattern.slice(0, -1) : pattern;
  const escaped = core.replace(/[.+?^{}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*");
  const regex = new RegExp(`^${escaped}${hasEndAnchor ? "$" : ""}`);
  return regex.test(path);
}

export function parseRobotsTxt(rawText: string, auditedPathname: string): ParsedRobotsResult {
  const trimmedHead = rawText.trim().slice(0, 300).toLowerCase();
  const looksLikeHtml =
    trimmedHead.startsWith("<!doctype") ||
    trimmedHead.startsWith("<html") ||
    trimmedHead.includes("<head>");

  if (looksLikeHtml) {
    return {
      looksLikeHtml: true,
      blocksEntireSite: false,
      blocksAuditedPath: false,
      disallowRulesCount: 0,
      declaredSitemaps: [],
    };
  }

  const lines = rawText.split(/\r?\n/);
  let currentAgents: string[] = [];
  let inDirectiveBlock = false;
  let disallowRulesCount = 0;

  const applicableRules: Array<{ allow: boolean; pattern: string }> = [];
  const sitemapSet = new Set<string>();

  for (const rawLine of lines) {
    const clean = rawLine.split("#")[0].trim();
    if (!clean) {
      currentAgents = [];
      inDirectiveBlock = false;
      continue;
    }

    const colonIdx = clean.indexOf(":");
    if (colonIdx === -1) continue;
    const field = clean.slice(0, colonIdx).trim().toLowerCase();
    const value = clean.slice(colonIdx + 1).trim();

    if (field === "sitemap") {
      if (value) sitemapSet.add(value);
      continue;
    }

    if (field === "user-agent") {
      if (inDirectiveBlock) {
        currentAgents = [];
        inDirectiveBlock = false;
      }
      currentAgents.push(value.toLowerCase());
      continue;
    }

    if (field === "disallow" || field === "allow") {
      inDirectiveBlock = true;
      if (field === "disallow" && value) disallowRulesCount++;

      const appliesToGeneralCrawler = currentAgents.some(
        (ua) => ua === "*" || ua === "googlebot" || ua === "bingbot",
      );
      if (appliesToGeneralCrawler && value) {
        applicableRules.push({ allow: field === "allow", pattern: value });
      }
    }
  }

  let bestMatch: { allow: boolean; len: number } | null = null;
  let blocksEntireSite = false;

  for (const rule of applicableRules) {
    if (!rule.allow && rule.pattern === "/") {
      blocksEntireSite = true;
    }
    if (robotsPathMatches(rule.pattern, auditedPathname)) {
      const len = rule.pattern.length;
      if (!bestMatch || len > bestMatch.len || (len === bestMatch.len && rule.allow)) {
        bestMatch = { allow: rule.allow, len };
      }
    }
  }

  return {
    looksLikeHtml: false,
    blocksEntireSite,
    blocksAuditedPath: bestMatch ? !bestMatch.allow : false,
    disallowRulesCount,
    declaredSitemaps: Array.from(sitemapSet),
  };
}

export interface ParsedSitemapResult {
  validXml: boolean;
  kind?: "urlset" | "sitemapindex";
  locs: string[];
  auditedUrlListed: boolean | null;
}

function normalizeUrlForComparison(raw: string): string {
  try {
    const u = new URL(raw.trim());
    u.hash = "";
    return `${u.origin.toLowerCase()}${u.pathname.replace(/\/+$/, "") || "/"}${u.search}`;
  } catch {
    return raw.trim().replace(/\/+$/, "").toLowerCase();
  }
}

export function parseSitemapXml(rawXml: string, auditedUrl: string): ParsedSitemapResult {
  const lowerHead = rawXml.trim().slice(0, 500).toLowerCase();
  if (lowerHead.includes("<html") || lowerHead.startsWith("<!doctype html")) {
    return { validXml: false, locs: [], auditedUrlListed: null };
  }

  const isIndex = /<\s*(?:[a-z0-9_-]+:)?sitemapindex\b/i.test(rawXml);
  const isUrlset = /<\s*(?:[a-z0-9_-]+:)?urlset\b/i.test(rawXml);
  if (!isIndex && !isUrlset) {
    return { validXml: false, locs: [], auditedUrlListed: null };
  }

  const locs: string[] = [];
  const locRegex = /<\s*(?:[a-z0-9_-]+:)?loc\b[^>]*>([\s\S]*?)<\/\s*(?:[a-z0-9_-]+:)?loc\s*>/gi;
  let match: RegExpExecArray | null;
  while ((match = locRegex.exec(rawXml)) !== null) {
    let val = match[1].trim();
    const cdataMatch = /^<!\[CDATA\[([\s\S]*?)\]\]>$/i.exec(val);
    if (cdataMatch) val = cdataMatch[1].trim();
    if (val) locs.push(val);
  }

  let auditedUrlListed: boolean | null = null;
  if (isUrlset) {
    const target = normalizeUrlForComparison(auditedUrl);
    auditedUrlListed = locs.some((loc) => normalizeUrlForComparison(loc) === target);
  }

  return {
    validXml: true,
    kind: isIndex ? "sitemapindex" : "urlset",
    locs,
    auditedUrlListed,
  };
}

export async function inspectSeoDiscoveryWithRaw(
  auditedFinalUrl: string,
): Promise<{ discovery: AuditEvidence["discovery"]; robotsRawText: string | null }> {
  const parsedUrl = new URL(auditedFinalUrl);
  const origin = parsedUrl.origin;
  const robotsUrl = `${origin}/robots.txt`;

  const robotsRes = await safeFetchTextResource(robotsUrl, {
    timeoutMs: 2_800,
    maxBytes: 150_000,
    accept: "text/plain,*/*;q=0.5",
  });

  let robotsStatus: AuditEvidence["discovery"]["robotsStatus"] = "unavailable";
  let robotsError: string | undefined;
  let blocksEntireSite = false;
  let blocksAuditedPath = false;
  let disallowRulesCount = 0;
  let declaredSitemaps: string[] = [];

  if (robotsRes.statusCode === 404 || robotsRes.statusCode === 410) {
    robotsStatus = "missing";
  } else if (!robotsRes.ok) {
    robotsStatus = "unavailable";
    robotsError =
      robotsRes.statusCode && robotsRes.statusCode >= 500
        ? `Origin returned HTTP ${robotsRes.statusCode}`
        : robotsRes.errorMessage || "Unable to retrieve robots.txt";
  } else if (robotsRes.contentType.includes("text/html")) {
    robotsStatus = "invalid_content_type";
    robotsError = `Origin returned HTML (${robotsRes.contentType}) instead of text/plain robots directives.`;
  } else {
    const parsedRobots = parseRobotsTxt(robotsRes.text, parsedUrl.pathname || "/");
    if (parsedRobots.looksLikeHtml) {
      robotsStatus = "invalid_content_type";
      robotsError = "Response body contains HTML markup rather than robots.txt directives.";
    } else {
      robotsStatus = "found";
      blocksEntireSite = parsedRobots.blocksEntireSite;
      blocksAuditedPath = parsedRobots.blocksAuditedPath;
      disallowRulesCount = parsedRobots.disallowRulesCount;
      declaredSitemaps = parsedRobots.declaredSitemaps;
    }
  }

  // Probe up to 2 sitemap endpoints (explicit robots.txt Sitemap directives first, else /sitemap.xml)
  const sitemapQueue: string[] =
    declaredSitemaps.length > 0 ? declaredSitemaps.slice(0, 2) : [`${origin}/sitemap.xml`];

  const sitemaps: AuditEvidence["discovery"]["sitemaps"] = [];
  const visitedSitemaps = new Set<string>();
  let firstChildSitemapToInspect: string | null = null;

  for (const smUrl of sitemapQueue) {
    if (visitedSitemaps.has(smUrl)) continue;
    visitedSitemaps.add(smUrl);

    const smRes = await safeFetchTextResource(smUrl, {
      timeoutMs: 3_000,
      maxBytes: 512_000,
      accept: "application/xml,text/xml;q=0.9,*/*;q=0.5",
    });

    if (smRes.errorCode === "SSRF_BLOCKED" || smRes.errorCode === "INVALID_URL") {
      sitemaps.push({
        url: smUrl,
        status: "ssrf_blocked",
        httpStatus: smRes.statusCode,
        entryCount: 0,
        auditedUrlListed: null,
        childSitemapsSample: [],
        note: smRes.errorMessage ?? "Blocked by SSRF policy.",
      });
      continue;
    }

    if (smRes.statusCode === 404 || smRes.statusCode === 410) {
      sitemaps.push({
        url: smUrl,
        status: "missing",
        httpStatus: smRes.statusCode,
        entryCount: 0,
        auditedUrlListed: null,
        childSitemapsSample: [],
        note: "Not found (HTTP 404).",
      });
      continue;
    }

    if (!smRes.ok) {
      sitemaps.push({
        url: smUrl,
        status: "unavailable",
        httpStatus: smRes.statusCode,
        entryCount: 0,
        auditedUrlListed: null,
        childSitemapsSample: [],
        note:
          smRes.statusCode && smRes.statusCode >= 500
            ? `Server error HTTP ${smRes.statusCode}`
            : smRes.errorMessage || "Sitemap request timed out or failed.",
      });
      continue;
    }

    const parsedSm = parseSitemapXml(smRes.text, auditedFinalUrl);
    if (!parsedSm.validXml) {
      sitemaps.push({
        url: smRes.finalUrl,
        status: "invalid_format",
        httpStatus: smRes.statusCode,
        entryCount: 0,
        auditedUrlListed: null,
        childSitemapsSample: [],
        note: `Returned ${smRes.contentType || "non-XML"} instead of valid <urlset> or <sitemapindex> XML.`,
      });
      continue;
    }

    if (parsedSm.kind === "sitemapindex") {
      if (!firstChildSitemapToInspect && parsedSm.locs[0]) {
        firstChildSitemapToInspect = parsedSm.locs[0];
      }
      sitemaps.push({
        url: smRes.finalUrl,
        status: "found_index",
        httpStatus: smRes.statusCode,
        kind: "sitemapindex",
        entryCount: parsedSm.locs.length,
        auditedUrlListed: null,
        childSitemapsSample: parsedSm.locs.slice(0, 5),
        note: smRes.truncated ? "Index truncated at 512 KB cap." : undefined,
      });
    } else {
      sitemaps.push({
        url: smRes.finalUrl,
        status: "found_urlset",
        httpStatus: smRes.statusCode,
        kind: "urlset",
        entryCount: parsedSm.locs.length,
        auditedUrlListed: parsedSm.auditedUrlListed,
        childSitemapsSample: [],
        note: smRes.truncated ? "URL scan truncated at 512 KB cap." : undefined,
      });
    }
  }

  // If only a sitemapindex was inspected and budget remains (<2 total fetched), inspect 1 child sitemap
  if (
    firstChildSitemapToInspect &&
    sitemaps.length < 2 &&
    !visitedSitemaps.has(firstChildSitemapToInspect)
  ) {
    const childRes = await safeFetchTextResource(firstChildSitemapToInspect, {
      timeoutMs: 2_800,
      maxBytes: 512_000,
      accept: "application/xml,text/xml;q=0.9,*/*;q=0.5",
    });
    if (childRes.ok) {
      const childParsed = parseSitemapXml(childRes.text, auditedFinalUrl);
      if (childParsed.validXml) {
        sitemaps.push({
          url: childRes.finalUrl,
          status: childParsed.kind === "sitemapindex" ? "found_index" : "found_urlset",
          httpStatus: childRes.statusCode,
          kind: childParsed.kind,
          entryCount: childParsed.locs.length,
          auditedUrlListed: childParsed.auditedUrlListed,
          childSitemapsSample:
            childParsed.kind === "sitemapindex" ? childParsed.locs.slice(0, 5) : [],
          note: "Sampled first child sitemap from index.",
        });
      }
    }
  }

  const discovery: AuditEvidence["discovery"] = {
    robotsUrl,
    robotsStatus,
    robotsHttpStatus: robotsRes.statusCode,
    robotsError,
    blocksEntireSite,
    blocksAuditedPath,
    disallowRulesCount,
    declaredSitemaps,
    sitemaps,
  };

  return {
    discovery,
    robotsRawText: robotsStatus === "found" ? robotsRes.text : null,
  };
}

export async function inspectSeoDiscovery(
  auditedFinalUrl: string,
): Promise<AuditEvidence["discovery"]> {
  const { discovery } = await inspectSeoDiscoveryWithRaw(auditedFinalUrl);
  return discovery;
}

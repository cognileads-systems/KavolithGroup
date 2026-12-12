import {
  getElementText,
  hasAncestorTag,
  isHiddenByAncestry,
  parseHtmlDocument,
  type HtmlElementNode,
} from "./html-dom";
import type { AuditEvidence, BrokenLinkSample } from "./types";
import { buildAeoIntelligence, inspectLlmsTxt } from "./aeo-inspector";
import { buildConversionIntelligence } from "./conversion-engine";
import { safeCheckLinkStatus, type SafeFetchHtmlResult } from "./security";
import { inspectSeoDiscoveryWithRaw } from "./seo-discovery";
import { inspectStructuredData } from "./structured-data";

const PRIMARY_CTA_KEYWORDS = [
  "book",
  "consultation",
  "schedule",
  "demo",
  "contact",
  "get started",
  "request",
  "quote",
  "enquire",
  "inquire",
  "trial",
  "audit",
  "apply",
  "talk to",
  "speak with",
];

const BOOKING_PROVIDER_PATTERNS = [
  "calendly.com",
  "cal.com",
  "meetings.hubspot.com",
  "hubspot.com/meetings",
  "tidycal.com",
  "acuityscheduling.com",
  "typeform.com",
  "savvycal.com",
];

const TRUST_KEYWORDS = [
  "case study",
  "case studies",
  "testimonial",
  "testimonials",
  "trusted by",
  "pricing",
  "enterprise",
  "clients",
  "reviews",
];

const PRIORITY_PATH_HINTS = [
  "contact",
  "pricing",
  "service",
  "solution",
  "product",
  "book",
  "demo",
  "about",
  "audit",
  "quote",
  "work",
];

const LOW_PRIORITY_PATH_HINTS = [
  "privacy",
  "terms",
  "cookie",
  "legal",
  "login",
  "signin",
  "signup",
  "wp-json",
  "feed",
];

const MAX_SAMPLED_INTERNAL_LINKS = 8;

export async function fetchPageSpeedInsights(
  targetUrl: string,
): Promise<AuditEvidence["performance"]["psiMetrics"]> {
  const apiKey = typeof process !== "undefined" ? process.env?.PAGESPEED_API_KEY : undefined;
  if (!apiKey) return null;

  const endpoint = new URL("https://www.googleapis.com/pagespeedonline/v5/runPagespeed");
  endpoint.searchParams.set("url", targetUrl);
  endpoint.searchParams.set("strategy", "mobile");
  endpoint.searchParams.set("category", "performance");
  endpoint.searchParams.set("key", apiKey);

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 12_000);
  try {
    const res = await fetch(endpoint.toString(), { signal: controller.signal });
    if (!res.ok) return null;
    const json = (await res.json()) as {
      lighthouseResult?: {
        categories?: { performance?: { score?: number } };
        audits?: Record<string, { numericValue?: number }>;
      };
    };
    const lhr = json.lighthouseResult;
    if (!lhr) return null;
    const perfScore = lhr.categories?.performance?.score;
    const audits = lhr.audits ?? {};
    return {
      source: "pagespeed-insights",
      performanceScore: typeof perfScore === "number" ? Math.round(perfScore * 100) : 0,
      fcpMs:
        typeof audits["first-contentful-paint"]?.numericValue === "number"
          ? Math.round(audits["first-contentful-paint"].numericValue)
          : null,
      lcpMs:
        typeof audits["largest-contentful-paint"]?.numericValue === "number"
          ? Math.round(audits["largest-contentful-paint"].numericValue)
          : null,
      cls:
        typeof audits["cumulative-layout-shift"]?.numericValue === "number"
          ? Number(audits["cumulative-layout-shift"].numericValue.toFixed(3))
          : null,
      tbtMs:
        typeof audits["total-blocking-time"]?.numericValue === "number"
          ? Math.round(audits["total-blocking-time"].numericValue)
          : null,
    };
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

function hasButtonAccessibleName(btn: HtmlElementNode): boolean {
  if (btn.attrs["aria-label"]?.trim()) return true;
  if (btn.attrs["aria-labelledby"]?.trim()) return true;
  if (btn.attrs.title?.trim()) return true;
  if (getElementText(btn, { skipInvisibleTags: true })) return true;

  // Check child <img alt="..."> or <svg aria-label="...">
  const checkDescendants = (node: HtmlElementNode): boolean => {
    for (const child of node.children) {
      if (child.type !== "element") continue;
      if (child.tag === "img" && child.attrs.alt?.trim()) return true;
      if (child.tag === "svg" && (child.attrs["aria-label"]?.trim() || child.attrs.title?.trim())) {
        return true;
      }
      if (checkDescendants(child)) return true;
    }
    return false;
  };
  return checkDescendants(btn);
}

export async function inspectHtmlEvidence(
  fetchResult: SafeFetchHtmlResult,
  options: { checkSampleLinks: boolean; checkSeoDiscovery?: boolean },
): Promise<{ evidence: AuditEvidence; extraNotes: string[] }> {
  const {
    html,
    headers,
    finalUrl,
    byteLength,
    responseTimeMs,
    ttfbMs,
    dnsLookupMs,
    totalDurationMs,
  } = fetchResult;
  const finalParsed = new URL(finalUrl);
  const extraNotes: string[] = [];

  const doc = parseHtmlDocument(html);

  // 1. HTML Lang
  const htmlEl = doc.firstByTag("html");
  const htmlLang = htmlEl?.attrs.lang?.trim() || htmlEl?.attrs["xml:lang"]?.trim() || null;
  const hasHtmlLang = Boolean(htmlLang);

  // 2. Head & Meta Inspection (comments cleanly excluded by DOM parser)
  const headEl = doc.firstByTag("head");
  const titleEl =
    headEl?.children.find((c): c is HtmlElementNode => c.type === "element" && c.tag === "title") ??
    doc.firstByTag("title");
  const titleText = titleEl ? getElementText(titleEl) : "";
  const title = titleText || null;

  const metaTags = doc.byTag("meta");
  const findMeta = (key: string, attrName: "name" | "property" = "name"): string | null => {
    for (const m of metaTags) {
      if (
        (m.attrs[attrName] ?? "").trim().toLowerCase() === key &&
        typeof m.attrs.content === "string"
      ) {
        return m.attrs.content.trim();
      }
    }
    return null;
  };

  const metaDescription = findMeta("description", "name");
  const metaRobots = findMeta("robots", "name");
  const xRobotsTag = headers.get("x-robots-tag");
  const viewportContent = findMeta("viewport", "name");
  const hasViewportMeta = Boolean(viewportContent);
  const disablesUserZoom = Boolean(
    viewportContent &&
    (/user-scalable\s*=\s*(no|0)/i.test(viewportContent) ||
      /maximum-scale\s*=\s*1(\.0+)?\b/i.test(viewportContent)),
  );

  const ogTitlePresent = Boolean(findMeta("og:title", "property"));
  const ogDescriptionPresent = Boolean(findMeta("og:description", "property"));
  const ogImageUrl = findMeta("og:image", "property");
  const ogImagePresent = Boolean(ogImageUrl);
  const ogUrl = findMeta("og:url", "property");
  const twitterCard = findMeta("twitter:card", "name") ?? findMeta("twitter:card", "property");
  const twitterCardPresent = Boolean(twitterCard);
  const twitterTitlePresent = Boolean(
    findMeta("twitter:title", "name") ?? findMeta("twitter:title", "property"),
  );
  const twitterDescriptionPresent = Boolean(
    findMeta("twitter:description", "name") ?? findMeta("twitter:description", "property"),
  );
  const twitterImageUrl =
    findMeta("twitter:image", "name") ?? findMeta("twitter:image", "property");

  // 3. Canonical, Favicon, Hreflang & Stylesheet links
  const linkTags = doc.byTag("link");
  let canonicalUrl: string | null = null;
  let faviconUrl: string | null = null;
  let stylesheetCount = 0;
  let renderBlockingStylesheets = 0;
  const hreflangLinks: Array<{ lang: string; href: string }> = [];
  const hreflangSeen = new Set<string>();
  const hreflangIssues: string[] = [];

  for (const link of linkTags) {
    const relTokens = (link.attrs.rel ?? "").toLowerCase().split(/\s+/).filter(Boolean);
    if (relTokens.includes("canonical") && link.attrs.href) {
      try {
        canonicalUrl = new URL(link.attrs.href, finalParsed).toString();
      } catch {
        canonicalUrl = link.attrs.href;
      }
    }
    if (
      (relTokens.includes("icon") || relTokens.includes("apple-touch-icon")) &&
      link.attrs.href &&
      !faviconUrl
    ) {
      try {
        faviconUrl = new URL(link.attrs.href, finalParsed).toString();
      } catch {
        faviconUrl = link.attrs.href;
      }
    }
    if (relTokens.includes("alternate") && link.attrs.hreflang && link.attrs.href) {
      const code = link.attrs.hreflang.trim().toLowerCase();
      let resolvedHref = link.attrs.href.trim();
      try {
        resolvedHref = new URL(resolvedHref, finalParsed).toString();
      } catch {
        hreflangIssues.push(`Malformed hreflang URL for "${code}": ${resolvedHref}`);
      }
      if (hreflangSeen.has(code)) {
        hreflangIssues.push(`Duplicate hreflang declaration for "${code}".`);
      } else {
        hreflangSeen.add(code);
      }
      if (code !== "x-default" && !/^[a-z]{2,3}(-[a-z0-9]{2,4})*$/.test(code)) {
        hreflangIssues.push(`Unusual hreflang language/region code "${code}".`);
      }
      hreflangLinks.push({ lang: code, href: resolvedHref });
    }
    if (relTokens.includes("stylesheet")) {
      stylesheetCount++;
      const media = (link.attrs.media ?? "").toLowerCase().trim();
      if (!media || media === "all" || media === "screen") {
        renderBlockingStylesheets++;
      }
    }
  }

  if (hreflangLinks.length > 0 && htmlLang) {
    const normalizedLang = htmlLang.toLowerCase();
    const baseLang = normalizedLang.split("-")[0];
    const hasSelfLang = hreflangLinks.some(
      (h) => h.lang === normalizedLang || h.lang === baseLang || h.lang === "x-default",
    );
    if (!hasSelfLang) {
      hreflangIssues.push(
        `Page declares hreflang alternates but none match current html lang="${htmlLang}" or x-default.`,
      );
    }
  }

  const canonicalMatchesFinal = Boolean(
    canonicalUrl &&
    canonicalUrl.replace(/\/+$/, "").toLowerCase() === finalUrl.replace(/\/+$/, "").toLowerCase(),
  );

  let canonicalIssue: string | null = null;
  if (canonicalUrl) {
    try {
      const canParsed = new URL(canonicalUrl, finalParsed);
      if (finalParsed.protocol === "https:" && canParsed.protocol === "http:") {
        canonicalIssue = `Canonical uses insecure http:// (${canonicalUrl}) on HTTPS URL.`;
      } else if (canParsed.hostname.toLowerCase() !== finalParsed.hostname.toLowerCase()) {
        canonicalIssue = `Canonical points cross-domain to ${canParsed.hostname} (current host: ${finalParsed.hostname}).`;
      }
    } catch {
      canonicalIssue = `Malformed canonical href "${canonicalUrl}".`;
    }
  }
  const hasNoindex =
    (metaRobots ?? "").toLowerCase().includes("noindex") ||
    (xRobotsTag ?? "").toLowerCase().includes("noindex");
  if (canonicalUrl && hasNoindex) {
    canonicalIssue = 'Conflicting directives: page specifies both `noindex` and `rel="canonical"`.';
  }

  // 4. Structured Data & Scripts / Styles
  const scriptTags = doc.byTag("script");
  const totalScripts = scriptTags.length;
  let structuredDataCount = 0;
  let renderBlockingScripts = 0;
  let hasModuleScripts = false;
  const rawJsonLdBlocks: string[] = [];

  for (const script of scriptTags) {
    const type = (script.attrs.type ?? "").toLowerCase().trim();
    if (type === "application/ld+json") {
      structuredDataCount++;
      rawJsonLdBlocks.push(getElementText(script));
    }
    if (type === "module") {
      hasModuleScripts = true;
    }

    if (hasAncestorTag(script, "head")) {
      const isJs = !type || type === "text/javascript" || type === "application/javascript";
      if (
        script.attrs.src &&
        isJs &&
        !("async" in script.attrs) &&
        !("defer" in script.attrs) &&
        type !== "module"
      ) {
        renderBlockingScripts++;
      }
    }
  }

  const structuredData = inspectStructuredData(rawJsonLdBlocks, finalUrl);
  const jsonLdTypes = structuredData.detectedTypes;

  const inlineStyleTagCount = doc.byTag("style").length;

  // 5. Headings Hierarchy (ignore hidden headings)
  const headingNodes = doc.findAll(
    (el) =>
      (el.tag === "h1" ||
        el.tag === "h2" ||
        el.tag === "h3" ||
        el.tag === "h4" ||
        el.tag === "h5" ||
        el.tag === "h6") &&
      !isHiddenByAncestry(el),
  );

  const headings: Array<{ level: number; text: string }> = [];
  for (const h of headingNodes) {
    const text = getElementText(h, { skipInvisibleTags: true });
    if (text) {
      headings.push({ level: Number(h.tag[1]), text });
    }
  }

  const h1Texts = headings.filter((h) => h.level === 1).map((h) => h.text.slice(0, 140));
  const h2Count = headings.filter((h) => h.level === 2).length;
  const h3Count = headings.filter((h) => h.level === 3).length;

  const headingHierarchySkips: string[] = [];
  for (let idx = 1; idx < headings.length; idx++) {
    const prev = headings[idx - 1].level;
    const curr = headings[idx].level;
    if (curr - prev > 1) {
      headingHierarchySkips.push(`h${prev} -> h${curr}`);
    }
  }

  // 6. Visible Word Count & CSR JavaScript Shell Detection
  const bodyEl = doc.firstByTag("body") ?? doc.root;
  const visibleParts: string[] = [];
  const collectVisibleText = (node: HtmlElementNode) => {
    for (const child of node.children) {
      if (child.type === "text") {
        visibleParts.push(child.value);
        continue;
      }
      if (
        child.tag === "script" ||
        child.tag === "style" ||
        child.tag === "noscript" ||
        child.tag === "svg" ||
        child.tag === "template"
      ) {
        continue;
      }
      collectVisibleText(child);
    }
  };
  collectVisibleText(bodyEl);

  const visibleText = visibleParts.join(" ").replace(/\s+/g, " ").trim();
  const words = visibleText ? visibleText.split(/\s+/).filter(Boolean) : [];
  const wordCount = words.length;
  const textToHtmlRatioPct =
    html.length > 0
      ? Number(Math.min(100, (visibleText.length / html.length) * 100).toFixed(1))
      : 0;

  const noscriptTags = doc.byTag("noscript");
  const noscriptPresent = noscriptTags.length > 0;
  const csrShellMarkers: string[] = [];

  for (const div of doc.findAll((el) => el.tag === "div" || el.tag === "main")) {
    const id = (div.attrs.id ?? "").toLowerCase();
    if (id === "root" || id === "app" || id === "__next" || id === "__nuxt" || id === "svelte") {
      const mountText = getElementText(div, { skipInvisibleTags: true });
      if (mountText.length < 40) {
        csrShellMarkers.push(`empty #${id} mount container`);
      }
    }
  }
  if (hasModuleScripts && wordCount < 65) {
    csrShellMarkers.push("module script bundle with minimal SSR prose");
  }
  if (
    noscriptTags.some((ns) =>
      /enable javascript|requires javascript|turn on javascript/i.test(getElementText(ns)),
    )
  ) {
    csrShellMarkers.push("<noscript> JavaScript-required fallback");
  }

  const isLikelyCsrShell =
    wordCount < 65 && (csrShellMarkers.length > 0 || (wordCount < 25 && hasModuleScripts));

  // 7. Images & Accessibility Elements (aria-label / wrapping <label> / <select> / <textarea> aware)
  const imgTags = doc.byTag("img");
  let imagesMissingAlt = 0;
  for (const img of imgTags) {
    const role = (img.attrs.role ?? "").toLowerCase();
    const isDecorativeRole =
      role === "presentation" || role === "none" || img.attrs["aria-hidden"] === "true";
    if (isDecorativeRole || isHiddenByAncestry(img)) {
      continue;
    }
    if (!("alt" in img.attrs)) {
      imagesMissingAlt++;
    }
  }

  const forms = doc.byTag("form");
  const formCount = forms.length;
  const labelTags = doc.byTag("label");
  const labelCount = labelTags.length;

  const validLabelIds = new Set<string>();
  for (const lbl of labelTags) {
    const targetFor = lbl.attrs.for?.trim();
    if (targetFor && getElementText(lbl, { skipInvisibleTags: true })) {
      validLabelIds.add(targetFor);
    }
  }

  const formControls = doc.findAll((el) => {
    if (isHiddenByAncestry(el)) return false;
    if (el.tag === "textarea" || el.tag === "select") return true;
    if (el.tag === "input") {
      const type = (el.attrs.type ?? "text").toLowerCase().trim();
      return !["hidden", "submit", "button", "reset", "image"].includes(type);
    }
    return false;
  });

  const nonHiddenInputs = formControls.filter((el) => el.tag === "input");
  let labeledControlsCount = 0;
  let unlabeledControlsCount = 0;

  for (const ctrl of formControls) {
    const id = ctrl.attrs.id?.trim();
    const hasForLabel = Boolean(id && validLabelIds.has(id));
    const hasWrappingLabel = hasAncestorTag(ctrl, "label");
    const hasAriaLabel = Boolean(ctrl.attrs["aria-label"]?.trim());
    const hasAriaLabelledBy = Boolean(ctrl.attrs["aria-labelledby"]?.trim());
    const hasTitle = Boolean(ctrl.attrs.title?.trim());

    if (hasForLabel || hasWrappingLabel || hasAriaLabel || hasAriaLabelledBy || hasTitle) {
      labeledControlsCount++;
    } else {
      unlabeledControlsCount++;
    }
  }

  const buttonEls = doc.findAll((el) => el.tag === "button" && !isHiddenByAncestry(el));
  let buttonsMissingName = 0;
  for (const btn of buttonEls) {
    if (!hasButtonAccessibleName(btn)) {
      buttonsMissingName++;
    }
  }

  const landmarkCount = doc.findAll(
    (el) =>
      el.tag === "main" ||
      el.tag === "nav" ||
      el.tag === "header" ||
      el.tag === "footer" ||
      el.tag === "aside",
  ).length;

  // 8. Links Analysis, Prioritised Sampling (Preserving Query Params) & Conversion Detection
  const anchors = doc.byTag("a");
  const totalAnchors = anchors.length;
  let internalLinksCount = 0;
  let externalLinksCount = 0;
  let hasContactLink = false;
  let hasDirectContactChannel = false;
  let hasBookingEmbed = false;

  const primaryCtaSet = new Set<string>();
  const footerOnlyCtaSet = new Set<string>();
  const linkCandidates = new Map<string, number>();

  for (const a of anchors) {
    const href = (a.attrs.href ?? "").trim();
    const anchorText = getElementText(a, { skipInvisibleTags: true }).toLowerCase();
    const ariaText = (a.attrs["aria-label"] ?? "").toLowerCase();
    const combinedText = `${anchorText} ${ariaText}`.trim();
    const inFooter = hasAncestorTag(a, "footer");
    const inNavOrHeader = hasAncestorTag(a, "nav") || hasAncestorTag(a, "header");

    for (const kw of PRIMARY_CTA_KEYWORDS) {
      if (combinedText.includes(kw)) {
        if (inFooter) footerOnlyCtaSet.add(kw);
        else primaryCtaSet.add(kw);
      }
    }

    if (!href || href.startsWith("#") || href.toLowerCase().startsWith("javascript:")) {
      continue;
    }

    const lowerHref = href.toLowerCase();
    if (lowerHref.startsWith("mailto:") || lowerHref.startsWith("tel:")) {
      hasDirectContactChannel = true;
      continue;
    }

    if (BOOKING_PROVIDER_PATTERNS.some((p) => lowerHref.includes(p))) {
      hasBookingEmbed = true;
    }

    if (lowerHref.includes("contact") || combinedText.includes("contact")) {
      hasContactLink = true;
    }

    try {
      const resolved = new URL(href, finalParsed);
      if (resolved.protocol !== "http:" && resolved.protocol !== "https:") continue;
      if (resolved.hostname.toLowerCase() === finalParsed.hostname.toLowerCase()) {
        internalLinksCount++;
        // Preserve query parameters while stripping only the fragment hash
        resolved.hash = "";
        const fullNormalizedHref = resolved.toString();
        const isStaticAsset = /\.(png|jpe?g|webp|gif|svg|pdf|zip|mp4|css|js|ico|woff2?)$/i.test(
          resolved.pathname,
        );
        const sameAsCurrent =
          fullNormalizedHref.replace(/\/+$/, "") === finalUrl.replace(/\/+$/, "");

        if (!isStaticAsset && !sameAsCurrent) {
          let priority = 10;
          if (inNavOrHeader) priority += 15;
          if (PRIORITY_PATH_HINTS.some((hint) => resolved.pathname.toLowerCase().includes(hint))) {
            priority += 25;
          }
          if (resolved.search) priority += 5;
          if (
            LOW_PRIORITY_PATH_HINTS.some((hint) => resolved.pathname.toLowerCase().includes(hint))
          ) {
            priority -= 15;
          }
          const prevPriority = linkCandidates.get(fullNormalizedHref) ?? -999;
          if (priority > prevPriority) {
            linkCandidates.set(fullNormalizedHref, priority);
          }
        }
      } else {
        externalLinksCount++;
      }
    } catch {
      // Ignore malformed hrefs
    }
  }

  for (const iframe of doc.byTag("iframe")) {
    const src = (iframe.attrs.src ?? "").toLowerCase();
    if (BOOKING_PROVIDER_PATTERNS.some((p) => src.includes(p))) {
      hasBookingEmbed = true;
    }
  }

  for (const btn of buttonEls) {
    const btnText =
      `${getElementText(btn, { skipInvisibleTags: true })} ${btn.attrs["aria-label"] ?? ""}`
        .trim()
        .toLowerCase();
    const inFooter = hasAncestorTag(btn, "footer");
    for (const kw of PRIMARY_CTA_KEYWORDS) {
      if (btnText.includes(kw)) {
        if (inFooter) footerOnlyCtaSet.add(kw);
        else primaryCtaSet.add(kw);
      }
    }
  }

  const matchedCtaTerms =
    primaryCtaSet.size > 0
      ? Array.from(primaryCtaSet).slice(0, 8)
      : Array.from(footerOnlyCtaSet).slice(0, 8);
  const weakBoilerplateOnlyCtas = primaryCtaSet.size === 0 && footerOnlyCtaSet.size > 0;

  const lowerVisibleText = visibleText.toLowerCase();
  const hasTrustSignals = TRUST_KEYWORDS.some((kw) => lowerVisibleText.includes(kw));

  const sortedSampleUrls = Array.from(linkCandidates.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, MAX_SAMPLED_INTERNAL_LINKS)
    .map(([u]) => u);

  let brokenSamples: BrokenLinkSample[] = [];
  let sampleCheckedCount = 0;

  if (options.checkSampleLinks && sortedSampleUrls.length > 0) {
    sampleCheckedCount = sortedSampleUrls.length;
    const checks = await Promise.all(sortedSampleUrls.map((u) => safeCheckLinkStatus(u)));
    brokenSamples = checks.filter((c) => c.status === null || c.status >= 400);
    extraNotes.push(
      `Sampled ${sampleCheckedCount} prioritized same-origin link(s) preserving query parameters (full multi-page crawl is out of scope for single-page inspection).`,
    );
  } else if (!options.checkSampleLinks) {
    extraNotes.push("Sample internal link probing was skipped by user option.");
  }

  // 9. Optional Google PageSpeed Insights v5 & Crawl Discovery (robots.txt + sitemap.xml + llms.txt)
  const runDiscovery = options.checkSeoDiscovery ?? options.checkSampleLinks;
  const [psiMetrics, discoveryResult, llmsTxt] = await Promise.all([
    fetchPageSpeedInsights(finalUrl),
    runDiscovery
      ? inspectSeoDiscoveryWithRaw(finalUrl)
      : Promise.resolve<{ discovery: AuditEvidence["discovery"]; robotsRawText: string | null }>({
          discovery: {
            robotsUrl: `${finalParsed.origin}/robots.txt`,
            robotsStatus: "unavailable",
            robotsHttpStatus: null,
            robotsError: "SEO discovery check skipped.",
            blocksEntireSite: false,
            blocksAuditedPath: false,
            disallowRulesCount: 0,
            declaredSitemaps: [],
            sitemaps: [],
          },
          robotsRawText: null,
        }),
    inspectLlmsTxt(finalParsed.origin, runDiscovery),
  ]);
  const discovery = discoveryResult.discovery;

  if (psiMetrics) {
    extraNotes.push("Core Web Vitals collected via Google PageSpeed Insights v5 mobile lab test.");
  } else {
    extraNotes.push(
      "Lab Core Web Vitals (PageSpeed Insights API) unavailable without PAGESPEED_API_KEY; Performance reflects origin TTFB, transfer compression, caching headers, and render-blocking assets — missing lab CWV is NOT scored as a failure.",
    );
  }

  // 10. HTTP Security Headers Extraction
  const strictTransportSecurity = headers.get("strict-transport-security");
  const contentSecurityPolicy = headers.get("content-security-policy");
  const xFrameOptions = headers.get("x-frame-options");
  const referrerPolicy = headers.get("referrer-policy");
  const xContentTypeOptions = headers.get("x-content-type-options");
  const permissionsPolicy = headers.get("permissions-policy");

  const headerPairs: Array<[string, string | null]> = [
    ["Strict-Transport-Security", strictTransportSecurity],
    ["Content-Security-Policy", contentSecurityPolicy],
    ["X-Frame-Options", xFrameOptions],
    ["Referrer-Policy", referrerPolicy],
    ["X-Content-Type-Options", xContentTypeOptions],
    ["Permissions-Policy", permissionsPolicy],
  ];
  const presentCount = headerPairs.filter(([, v]) => Boolean(v && v.trim())).length;
  const missingHeaders = headerPairs.filter(([, v]) => !v || !v.trim()).map(([k]) => k);

  const seoObj: AuditEvidence["seo"] = {
    title,
    titleLength: title?.length ?? 0,
    metaDescription,
    metaDescriptionLength: metaDescription?.length ?? 0,
    metaRobots,
    xRobotsTag,
    canonicalUrl,
    canonicalMatchesFinal,
    h1Count: h1Texts.length,
    h1Texts,
    headingHierarchySkips: headingHierarchySkips.slice(0, 6),
    ogTitlePresent,
    ogDescriptionPresent,
    ogImagePresent,
    ogImageUrl,
    ogUrl,
    twitterCardPresent,
    twitterCard,
    twitterTitlePresent,
    twitterDescriptionPresent,
    twitterImageUrl,
    faviconUrl,
    hreflangLinks,
    hreflangIssues,
    canonicalIssue,
    structuredDataCount,
    jsonLdTypes: jsonLdTypes.slice(0, 8),
  };

  const a11yObj: AuditEvidence["accessibility"] = {
    hasHtmlLang,
    htmlLang,
    hasViewportMeta,
    viewportContent,
    disablesUserZoom,
    totalImages: imgTags.length,
    imagesMissingAlt,
    formCount,
    inputCount: nonHiddenInputs.length,
    labelCount,
    formControlsCount: formControls.length,
    labeledControlsCount,
    unlabeledControlsCount,
    buttonsCount: buttonEls.length,
    buttonsMissingName,
    landmarkCount,
  };

  const contentObj: AuditEvidence["content"] = {
    wordCount,
    h1Count: h1Texts.length,
    h2Count,
    h3Count,
    textToHtmlRatioPct,
    isLikelyCsrShell,
    csrShellMarkers,
    noscriptPresent,
  };

  const convBaseObj: AuditEvidence["conversion"] = {
    usesHttps: finalParsed.protocol === "https:",
    hasForm: formCount > 0,
    hasContactLink,
    hasDirectContactChannel,
    hasBookingEmbed,
    hasTrustSignals,
    weakBoilerplateOnlyCtas,
    matchedCtaTerms,
  };

  const aeo = buildAeoIntelligence({
    doc,
    finalUrl,
    seo: seoObj,
    content: contentObj,
    accessibility: a11yObj,
    conversion: convBaseObj,
    discovery,
    structuredData,
    robotsRawText: discoveryResult.robotsRawText,
    llmsTxt,
  });

  const conversionIntel = buildConversionIntelligence({
    doc,
    conversionScore: 100,
    usesHttps: convBaseObj.usesHttps,
    accessibility: a11yObj,
    conversionBase: convBaseObj,
  });

  const evidence: AuditEvidence = {
    seo: seoObj,
    discovery,
    securityHeaders: {
      strictTransportSecurity,
      contentSecurityPolicy,
      xFrameOptions,
      referrerPolicy,
      xContentTypeOptions,
      permissionsPolicy,
      presentCount,
      missingHeaders,
    },
    structuredData,
    performance: {
      responseTimeMs,
      ttfbMs,
      dnsLookupMs,
      totalDurationMs,
      htmlSizeKb: Number((byteLength / 1024).toFixed(1)),
      contentEncoding: headers.get("content-encoding"),
      cacheControl: headers.get("cache-control"),
      totalScripts,
      renderBlockingScripts,
      stylesheetCount,
      renderBlockingStylesheets,
      inlineStyleTagCount,
      psiMetrics,
    },
    accessibility: a11yObj,
    content: contentObj,
    links: {
      totalAnchors,
      internalLinksCount,
      externalLinksCount,
      sampleCheckedCount,
      sampledUrls: sortedSampleUrls,
      brokenSamples,
    },
    conversion: convBaseObj,
    aeo,
    conversionIntel,
  };

  return { evidence, extraNotes };
}

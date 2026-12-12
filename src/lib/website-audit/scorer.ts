import type {
  AuditEvidence,
  AuditFinding,
  AuditMethodologyWeight,
  KavolithDivisionLink,
  WebsiteAuditReport,
} from "./types";
import { buildRemediationAndGuidancePlan } from "./remediation-engine";
import type { SafeFetchHtmlResult } from "./security";

/**
 * Scoring Engine V2 Weights (sum = 100%):
 * - Technical SEO & Indexability: 25%
 * - Performance & Delivery Speed: 25%
 * - Accessibility & Mobile Readiness: 15%
 * - Conversion & Lead Capture: 20%
 * - AEO & Content Structure: 15%
 *
 * Severity Cap Policy:
 * - Page error (HTTP >= 400) or `noindex`: capped at 45/100 (Grade D)
 * - 2+ Critical issues, HTTPS missing, or Performance < 35: capped at 59/100 (Grade C)
 * - 1 Critical issue or Performance < 50: capped at 69/100 (Grade C)
 */
const SERVICE_RECS = {
  architecture: {
    name: "Kavolith · Systems & Conversion Architecture",
    route: "/kavolith" as const,
    reason:
      "Restructure unclear information hierarchy, CSR crawl barriers, and weak conversion pathways around unified system goals.",
  },
  automation: {
    name: "Kavolith Automation · Pipeline & Technical Reliability",
    route: "/kavolith-automation" as const,
    reason:
      "Automate broken-link monitoring, structured metadata checks, and CRM lead intake synchronization.",
  },
  intelligence: {
    name: "Kavolith Intelligence · AI Business Reception",
    route: "/kavolith-intelligence" as const,
    reason:
      "Add 24/7 governed AI visitor qualification and routing when websites lack instant lead capture paths.",
  },
  cognileads: {
    name: "CogniLeads OS · Revenue Intelligence",
    route: "/cognileads-os" as const,
    reason:
      "Enrich, score, and prioritize inbound enquiries captured from website forms and conversion points.",
  },
};

function clampScore(n: number): number {
  return Math.max(0, Math.min(100, Math.round(n)));
}

function scoreToGrade(score: number): WebsiteAuditReport["grade"] {
  if (score >= 85) return "A";
  if (score >= 70) return "B";
  if (score >= 50) return "C";
  return "D";
}

export function buildWebsiteAuditReport(params: {
  requestedUrl: string;
  fetchResult: SafeFetchHtmlResult;
  evidence: AuditEvidence;
  extraNotes: string[];
}): WebsiteAuditReport {
  const { requestedUrl, fetchResult, evidence, extraNotes } = params;
  const finalParsed = new URL(fetchResult.finalUrl);
  const findings: AuditFinding[] = [];

  let seoScore = 100;
  let perfScore = 100;
  let a11yScore = 100;
  let contentScore = 100;
  let convScore = 100;

  // ==========================
  // A. HTTP & SECURITY / HTTPS
  // ==========================
  if (fetchResult.statusCode >= 400) {
    seoScore -= 45;
    convScore -= 35;
    findings.push({
      id: "http-error-status",
      severity: "critical",
      category: "seo",
      title: `Page returned HTTP ${fetchResult.statusCode}`,
      detail:
        "Search engines and visitors cannot rely on a landing page returning an error status code.",
      evidence: `Status HTTP ${fetchResult.statusCode} at ${fetchResult.finalUrl}`,
      recommendation:
        "Resolve origin server routing or error conditions so primary pages return HTTP 200.",
      kavolithService: SERVICE_RECS.automation,
    });
  } else {
    findings.push({
      id: "http-ok",
      severity: "positive",
      category: "seo",
      title: `Valid HTTP ${fetchResult.statusCode} response`,
      detail: "The inspected page responded cleanly for crawlers and visitors.",
      evidence: `${fetchResult.redirectCount} redirect(s) resolved to ${fetchResult.finalUrl}`,
    });
  }

  if (!evidence.conversion.usesHttps) {
    convScore -= 35;
    seoScore -= 15;
    findings.push({
      id: "no-https",
      severity: "critical",
      category: "conversion",
      title: "Page served over insecure HTTP",
      detail:
        "Browsers warn users against insecure origins, eroding visitor trust and suppressing form conversions.",
      evidence: `Final URL scheme: ${finalParsed.protocol}`,
      recommendation:
        "Enforce HTTPS with TLS certificates and permanent 301 HTTP-to-HTTPS redirects.",
    });
  } else {
    findings.push({
      id: "https-enabled",
      severity: "positive",
      category: "conversion",
      title: "HTTPS encryption active",
      detail: "Transport encryption protects form inputs and strengthens visitor trust.",
    });
  }

  // HTTP Security Headers Audit (6 core headers)
  if (evidence.conversion.usesHttps && !evidence.securityHeaders.strictTransportSecurity) {
    convScore -= 2;
    findings.push({
      id: "missing-hsts",
      severity: "opportunity",
      category: "conversion",
      title: "Missing Strict-Transport-Security (HSTS) header",
      detail:
        "HSTS instructs browsers to enforce HTTPS automatically and prevent protocol downgrade attacks.",
      recommendation:
        "Add `Strict-Transport-Security: max-age=31536000; includeSubDomains` at edge/origin responses.",
    });
  }

  const hasFrameProtection =
    Boolean(evidence.securityHeaders.xFrameOptions) ||
    (evidence.securityHeaders.contentSecurityPolicy ?? "")
      .toLowerCase()
      .includes("frame-ancestors");

  if (evidence.securityHeaders.missingHeaders.length >= 4 || !hasFrameProtection) {
    if (evidence.securityHeaders.missingHeaders.length >= 4) convScore -= 3;
    findings.push({
      id: "missing-security-headers",
      severity: "opportunity",
      category: "conversion",
      title: `${evidence.securityHeaders.missingHeaders.length} of 6 recommended HTTP security headers missing`,
      detail:
        "Modern response headers harden visitors against XSS, clickjacking, MIME sniffing, and referrer data leaks.",
      evidence: `Present: ${evidence.securityHeaders.presentCount}/6 · Missing: ${evidence.securityHeaders.missingHeaders.join(", ")}`,
      recommendation:
        "Configure `Content-Security-Policy`, `X-Frame-Options` (or CSP `frame-ancestors`), `X-Content-Type-Options: nosniff`, `Referrer-Policy`, and `Permissions-Policy`.",
    });
  } else if (evidence.securityHeaders.presentCount >= 4) {
    findings.push({
      id: "security-headers-strong",
      severity: "positive",
      category: "conversion",
      title: `${evidence.securityHeaders.presentCount}/6 HTTP security headers active`,
      detail: "Response headers establish strong browser security posture.",
    });
  }

  // ==========================
  // B. TECHNICAL SEO
  // ==========================
  const noindex =
    (evidence.seo.metaRobots ?? "").toLowerCase().includes("noindex") ||
    (evidence.seo.xRobotsTag ?? "").toLowerCase().includes("noindex");
  if (noindex) {
    seoScore -= 45;
    findings.push({
      id: "noindex-directive",
      severity: "critical",
      category: "seo",
      title: "Search engine indexing blocked (`noindex`)",
      detail: "Crawlers are explicitly instructed not to index this page.",
      evidence: evidence.seo.metaRobots || evidence.seo.xRobotsTag || "noindex",
      recommendation:
        "Remove `noindex` on public commercial pages unless suppression is intentional.",
    });
  }

  if (!evidence.seo.title) {
    seoScore -= 30;
    findings.push({
      id: "missing-title",
      severity: "critical",
      category: "seo",
      title: "Missing HTML <title> tag",
      detail:
        "The `<title>` element is the primary relevance signal for search results and browser tabs.",
      recommendation: "Add a unique 30–65 character `<title>` communicating value and brand.",
    });
  } else if (evidence.seo.titleLength < 20 || evidence.seo.titleLength > 68) {
    seoScore -= 8;
    findings.push({
      id: "title-length",
      severity: "opportunity",
      category: "seo",
      title: `Page title length is ${evidence.seo.titleLength} characters`,
      detail: "Titles below 20 or above ~65 characters risk missed context or SERP truncation.",
      evidence: evidence.seo.title,
      recommendation: "Refine title phrasing to stay concise between 30 and 65 characters.",
    });
  } else {
    findings.push({
      id: "title-healthy",
      severity: "positive",
      category: "seo",
      title: "Well-sized page <title> detected",
      detail: "Title length fits cleanly within standard search snippet bounds.",
      evidence: `${evidence.seo.titleLength} chars — "${evidence.seo.title}"`,
    });
  }

  if (!evidence.seo.metaDescription) {
    seoScore -= 18;
    findings.push({
      id: "missing-meta-desc",
      severity: "high",
      category: "seo",
      title: "Missing meta description",
      detail:
        "Without a meta description, search engines auto-extract arbitrary snippets that often reduce click-through rates.",
      recommendation:
        'Author a clear 110–160 character value proposition in `<meta name="description">`.',
    });
  } else if (evidence.seo.metaDescriptionLength < 70 || evidence.seo.metaDescriptionLength > 170) {
    seoScore -= 6;
    findings.push({
      id: "meta-desc-length",
      severity: "opportunity",
      category: "seo",
      title: `Meta description is ${evidence.seo.metaDescriptionLength} characters`,
      detail:
        "Descriptions too short or over 160 characters may underutilize search real estate or truncate.",
      evidence: evidence.seo.metaDescription.slice(0, 140),
      recommendation:
        "Target 120–158 characters summarizing problem solved and primary call-to-action.",
    });
  }

  if (!evidence.seo.canonicalUrl) {
    seoScore -= 10;
    findings.push({
      id: "missing-canonical",
      severity: "opportunity",
      category: "seo",
      title: 'Missing rel="canonical" link tag',
      detail:
        "Explicit canonical tags prevent duplicate indexing across query parameters or trailing slashes.",
      recommendation: `Declare <link rel="canonical" href="${fetchResult.finalUrl}"> in document <head>.`,
    });
  } else if (!evidence.seo.canonicalMatchesFinal) {
    seoScore -= 8;
    findings.push({
      id: "canonical-mismatch",
      severity: "opportunity",
      category: "seo",
      title: "Canonical URL points to a different target",
      detail:
        "Ensure cross-canonicalization is intentional (e.g., query parameters) rather than stale staging configuration.",
      evidence: `Canonical: ${evidence.seo.canonicalUrl}`,
      recommendation: "Verify canonical destination matches the authoritative preferred URL.",
    });
  }

  if (evidence.seo.canonicalIssue) {
    seoScore -= 10;
    findings.push({
      id: "canonical-inconsistent",
      severity: "high",
      category: "seo",
      title: "Canonical configuration inconsistency detected",
      detail: evidence.seo.canonicalIssue,
      evidence: evidence.seo.canonicalUrl ?? undefined,
      recommendation:
        "Align canonical URL scheme, host, and robots directives on the preferred destination.",
    });
  }

  if (
    !evidence.seo.ogTitlePresent ||
    !evidence.seo.ogDescriptionPresent ||
    !evidence.seo.ogImagePresent
  ) {
    seoScore -= 6;
    const missingOg: string[] = [];
    if (!evidence.seo.ogTitlePresent) missingOg.push("og:title");
    if (!evidence.seo.ogDescriptionPresent) missingOg.push("og:description");
    if (!evidence.seo.ogImagePresent) missingOg.push("og:image");
    findings.push({
      id: "incomplete-og",
      severity: "opportunity",
      category: "seo",
      title: "Open Graph social preview tags incomplete",
      detail:
        "Missing social metadata weakens link previews when prospects share URLs on LinkedIn, Slack, or WhatsApp.",
      evidence: `Missing: ${missingOg.join(", ")}`,
      recommendation:
        "Include `og:title`, `og:description`, and `og:image` across public landing pages.",
    });
  }

  if (!evidence.seo.twitterCardPresent) {
    seoScore -= 3;
    findings.push({
      id: "missing-twitter-card",
      severity: "opportunity",
      category: "seo",
      title: "Missing Twitter/X Card metadata (`twitter:card`)",
      detail:
        "Explicit `twitter:card` metadata ensures predictable rich previews across social feeds.",
      recommendation:
        'Add `<meta name="twitter:card" content="summary_large_image">` and title/image tags.',
    });
  }

  if (!evidence.seo.faviconUrl) {
    seoScore -= 2;
    findings.push({
      id: "missing-favicon",
      severity: "opportunity",
      category: "seo",
      title: 'No explicit <link rel="icon"> favicon declared',
      detail: "Browsers and search snippets display declared favicons for brand recognition.",
      recommendation:
        'Declare `<link rel="icon" href="/favicon.ico">` or SVG/PNG icon inside `<head>`.',
    });
  }

  if (evidence.seo.hreflangIssues.length > 0) {
    seoScore -= 5;
    findings.push({
      id: "hreflang-issues",
      severity: "opportunity",
      category: "seo",
      title: "International `hreflang` declaration issue(s)",
      detail: "Improper or missing reciprocal `hreflang` links confuse multi-regional indexing.",
      evidence: evidence.seo.hreflangIssues.join(" · "),
      recommendation: "Use valid BCP-47 language/region codes with unique, reciprocal target URLs.",
    });
  }

  // ==========================
  // B2. CRAWL DISCOVERY (ROBOTS & SITEMAP)
  // ==========================
  if (evidence.discovery.blocksEntireSite) {
    seoScore -= 40;
    findings.push({
      id: "robots-blocks-all",
      severity: "critical",
      category: "seo",
      title: "robots.txt blocks crawler access to entire domain (`Disallow: /`)",
      detail:
        "Wildcard or search crawler directives disallow `/` across the site, preventing organic discovery.",
      evidence: evidence.discovery.robotsUrl,
      recommendation:
        "Restrict `Disallow:` rules strictly to private/admin endpoints on public production sites.",
      kavolithService: SERVICE_RECS.automation,
    });
  } else if (evidence.discovery.blocksAuditedPath) {
    seoScore -= 30;
    findings.push({
      id: "robots-blocks-path",
      severity: "critical",
      category: "seo",
      title: "robots.txt blocks crawling of inspected URL path",
      detail:
        "Crawl rules match the audited path, stopping search bots from fetching page updates.",
      evidence: evidence.discovery.robotsUrl,
      recommendation: "Add an explicit `Allow:` exception or narrow the matching `Disallow:` rule.",
    });
  } else if (evidence.discovery.robotsStatus === "invalid_content_type") {
    seoScore -= 10;
    findings.push({
      id: "robots-html-fallback",
      severity: "high",
      category: "seo",
      title: "/robots.txt returned HTML instead of text/plain directives",
      detail:
        evidence.discovery.robotsError ??
        "SPA rewrite fallbacks serving HTML at /robots.txt can cause unpredictable crawler behavior.",
      recommendation: "Serve a dedicated `text/plain` `/robots.txt` file with HTTP 200 or 404.",
    });
  } else if (evidence.discovery.robotsStatus === "missing") {
    seoScore -= 3;
    findings.push({
      id: "missing-robots-txt",
      severity: "opportunity",
      category: "seo",
      title: "No robots.txt file found (HTTP 404)",
      detail:
        "While crawlers still index pages without robots.txt, an explicit policy lets you declare sitemaps cleanly.",
      evidence: evidence.discovery.robotsUrl,
      recommendation:
        "Publish `/robots.txt` with `User-agent: *`, `Allow: /`, and `Sitemap:` reference.",
    });
  } else if (evidence.discovery.robotsStatus === "found") {
    findings.push({
      id: "robots-ok",
      severity: "positive",
      category: "seo",
      title: "Valid robots.txt allows inspected URL",
      detail: `Parsed ${evidence.discovery.disallowRulesCount} disallow directive(s) and ${evidence.discovery.declaredSitemaps.length} sitemap reference(s).`,
      evidence: evidence.discovery.robotsUrl,
    });
  }

  const validSitemaps = evidence.discovery.sitemaps.filter(
    (s) => s.status === "found_urlset" || s.status === "found_index",
  );
  const invalidSitemaps = evidence.discovery.sitemaps.filter((s) => s.status === "invalid_format");
  const missingSitemaps = evidence.discovery.sitemaps.filter((s) => s.status === "missing");

  if (invalidSitemaps.length > 0) {
    seoScore -= 8;
    findings.push({
      id: "sitemap-invalid-format",
      severity: "high",
      category: "seo",
      title: "Discovered sitemap returned non-XML format",
      detail:
        invalidSitemaps[0]?.note ??
        "Sitemap endpoint did not return valid `<urlset>` or `<sitemapindex>` XML.",
      evidence: invalidSitemaps.map((s) => s.url).join(", "),
      recommendation:
        "Return valid `application/xml` sitemap markup containing canonical indexable URLs.",
    });
  } else if (validSitemaps.length > 0) {
    const primarySm = validSitemaps[0];
    findings.push({
      id: "sitemap-valid",
      severity: "positive",
      category: "seo",
      title:
        primarySm.kind === "sitemapindex"
          ? `Sitemap index detected (${primarySm.entryCount} child sitemaps)`
          : `Valid XML sitemap detected (${primarySm.entryCount} URLs)`,
      detail: "Discovered XML sitemap assists crawlers with canonical page discovery.",
      evidence: validSitemaps.map((s) => s.url).join(", "),
    });

    const urlsetMatches = validSitemaps.filter(
      (s) => s.kind === "urlset" && s.auditedUrlListed !== null,
    );
    if (urlsetMatches.length > 0 && urlsetMatches.every((s) => s.auditedUrlListed === false)) {
      seoScore -= 4;
      findings.push({
        id: "audited-url-not-in-sitemap",
        severity: "opportunity",
        category: "seo",
        title: "Audited URL was not listed in inspected XML sitemap",
        detail: "Public landing pages missing from `<urlset>` may receive lower crawl priority.",
        evidence: urlsetMatches.map((s) => s.url).join(", "),
        recommendation: `Verify ${fetchResult.finalUrl} is included cleanly in your automated sitemap generator.`,
      });
    }
  } else if (
    missingSitemaps.length > 0 &&
    missingSitemaps.length === evidence.discovery.sitemaps.length
  ) {
    seoScore -= 5;
    findings.push({
      id: "missing-sitemap",
      severity: "opportunity",
      category: "seo",
      title: "No XML sitemap discovered at declared or default /sitemap.xml path",
      detail: "XML sitemaps speed up crawler indexing across multi-page websites.",
      evidence: missingSitemaps.map((s) => `${s.url} (HTTP ${s.httpStatus ?? 404})`).join(", "),
      recommendation:
        "Generate an automated `/sitemap.xml` listing canonical public routes and link it from `robots.txt`.",
    });
  }

  if (evidence.links.brokenSamples.length > 0) {
    const firstBroken = evidence.links.brokenSamples[0];
    seoScore -= Math.min(25, 10 + evidence.links.brokenSamples.length * 5);
    findings.push({
      id: "broken-links-sample",
      severity: "high",
      category: "seo",
      title: `${evidence.links.brokenSamples.length} broken or failing internal link(s) detected in sample`,
      detail: "Broken internal links waste crawl authority and break prospect conversion journeys.",
      evidence: evidence.links.brokenSamples
        .map((b) => `${b.url} (${b.status ?? b.error ?? "error"})`)
        .join(", "),
      recommendation: `Repair or redirect failing URLs such as ${firstBroken.url}.`,
      kavolithService: SERVICE_RECS.automation,
    });
  } else if (evidence.links.sampleCheckedCount > 0) {
    findings.push({
      id: "sample-links-healthy",
      severity: "positive",
      category: "seo",
      title: `${evidence.links.sampleCheckedCount}/${evidence.links.sampleCheckedCount} prioritized internal links responded cleanly`,
      detail:
        "Sampled navigation and commercial links resolved cleanly (note: bounded sample only, not a full site crawl).",
    });
  }

  // ==========================
  // C. AEO & CONTENT STRUCTURE
  // ==========================
  if (evidence.seo.structuredDataCount === 0) {
    contentScore -= 12;
    findings.push({
      id: "no-jsonld",
      severity: "opportunity",
      category: "content",
      title: "No Schema.org JSON-LD structured data found",
      detail:
        "Structured Organization, Service, Product, FAQPage, WebSite, or BreadcrumbList markup helps search engines and AI answer engines parse business entities.",
      recommendation:
        "Add valid `application/ld+json` Schema.org metadata reflecting organization and service entities.",
    });
  } else {
    findings.push({
      id: "jsonld-present",
      severity: "positive",
      category: "content",
      title: `JSON-LD structured data parsed (${evidence.structuredData.validJsonBlocks}/${evidence.structuredData.totalBlocks} valid JSON block(s))`,
      detail: evidence.structuredData.richResultDisclaimer,
      evidence:
        evidence.structuredData.detectedTypes.length > 0
          ? `Detected @type(s): ${evidence.structuredData.detectedTypes.join(", ")}`
          : undefined,
    });

    if (evidence.structuredData.invalidBlocks.length > 0) {
      contentScore -= 10;
      findings.push({
        id: "jsonld-invalid-syntax",
        severity: "high",
        category: "content",
        title: `${evidence.structuredData.invalidBlocks.length} JSON-LD block(s) contain invalid JSON syntax`,
        detail: "Crawlers discard malformed JSON-LD blocks completely.",
        evidence: evidence.structuredData.invalidBlocks
          .map((b) => `Block #${b.index}: ${b.error}`)
          .join(" · "),
        recommendation: 'Fix JSON syntax errors inside `<script type="application/ld+json">`.',
      });
    }

    const entitiesMissingProps = evidence.structuredData.supportedEntities.filter(
      (e) => e.missingRecommended.length > 0,
    );
    if (entitiesMissingProps.length > 0) {
      contentScore -= 4;
      findings.push({
        id: "jsonld-missing-properties",
        severity: "opportunity",
        category: "content",
        title: "Schema.org entities missing recommended properties",
        detail:
          "Completing recommended Schema.org fields improves entity graph disambiguation (syntax validation alone does not guarantee rich-result eligibility).",
        evidence: entitiesMissingProps
          .map((e) => `${e.type}: missing ${e.missingRecommended.join(", ")}`)
          .join(" · "),
        recommendation:
          "Populate missing recommended properties (`name`, `url`, `logo`, `provider`, `offers`, `mainEntity`).",
      });
    }

    if (
      evidence.structuredData.duplicateEntities.length > 0 ||
      evidence.structuredData.inconsistencies.length > 0
    ) {
      contentScore -= 6;
      findings.push({
        id: "jsonld-inconsistencies",
        severity: "opportunity",
        category: "content",
        title: "JSON-LD duplicate entities or schema inconsistencies detected",
        detail: "Duplicate root entities or domain/context mismatches weaken entity clarity.",
        evidence: [
          ...evidence.structuredData.duplicateEntities,
          ...evidence.structuredData.inconsistencies,
        ]
          .slice(0, 4)
          .join(" · "),
        recommendation:
          "Consolidate duplicate `@id`/`@type` declarations and ensure `@context` and `url` fields match production HTTPS.",
      });
    }
  }

  if (evidence.seo.h1Count === 0) {
    seoScore -= 15;
    contentScore -= 25;
    findings.push({
      id: "missing-h1",
      severity: "high",
      category: "content",
      title: "No primary <h1> heading found",
      detail:
        "Both visitors and search crawlers rely on a clear top-level `<h1>` headline to anchor page purpose.",
      recommendation: "Add one visible `<h1>` stating the core outcome above the fold.",
      kavolithService: SERVICE_RECS.architecture,
    });
  } else if (evidence.seo.h1Count > 1) {
    contentScore -= 10;
    findings.push({
      id: "multiple-h1",
      severity: "opportunity",
      category: "content",
      title: `Multiple <h1> headings detected (${evidence.seo.h1Count})`,
      detail:
        "Using one primary `<h1>` followed by `<h2>`/`<h3>` subsections keeps visual and semantic hierarchy crisp.",
      evidence: evidence.seo.h1Texts.join(" | "),
      recommendation:
        "Reserve `<h1>` for the single hero headline and convert secondary headings to `<h2>`.",
    });
  }

  if (evidence.seo.headingHierarchySkips.length > 0) {
    contentScore -= 8;
    findings.push({
      id: "heading-skips",
      severity: "opportunity",
      category: "content",
      title: "Heading hierarchy skips levels",
      detail: "Skipping heading levels can confuse screen-reader and AI outline extraction.",
      evidence: evidence.seo.headingHierarchySkips.join(", "),
      recommendation: "Follow sequential heading order (`h1 -> h2 -> h3`).",
    });
  }

  if (evidence.content.isLikelyCsrShell) {
    contentScore -= 35;
    seoScore -= 15;
    findings.push({
      id: "csr-js-shell",
      severity: "high",
      category: "content",
      title: `Client-side JavaScript shell detected (${evidence.content.wordCount} SSR words)`,
      detail:
        "Initial HTML contains minimal readable text behind a JavaScript mount container. Non-JS crawlers, social scrapers, and AI answer engines see near-empty content until scripts execute.",
      evidence:
        evidence.content.csrShellMarkers.length > 0
          ? evidence.content.csrShellMarkers.join(" · ")
          : `${evidence.content.wordCount} visible words with ${evidence.performance.totalScripts} script(s)`,
      recommendation:
        "Enable Server-Side Rendering (SSR) or pre-rendered static HTML so commercial copy and headings ship in initial responses.",
      kavolithService: SERVICE_RECS.architecture,
    });
  } else if (evidence.content.wordCount < 150) {
    contentScore -= 25;
    findings.push({
      id: "thin-content",
      severity: "high",
      category: "content",
      title: `Low indexable visible copy (${evidence.content.wordCount} words)`,
      detail:
        "Very low server-rendered text reduces semantic topical authority and limits answer-engine comprehension.",
      recommendation:
        "Ensure core value proposition, services, and proof copy render cleanly in initial HTML.",
      kavolithService: SERVICE_RECS.architecture,
    });
  } else {
    findings.push({
      id: "healthy-wordcount",
      severity: "positive",
      category: "content",
      title: `Substantive SSR/HTML copy detected (${evidence.content.wordCount} words)`,
      detail:
        "Search and AI crawlers receive meaningful readable content without requiring JavaScript execution.",
    });
  }

  // ==========================
  // D. PERFORMANCE
  // ==========================
  if (evidence.performance.psiMetrics) {
    perfScore = evidence.performance.psiMetrics.performanceScore;
    if (perfScore < 50) {
      findings.push({
        id: "psi-low",
        severity: "critical",
        category: "performance",
        title: `Mobile Lighthouse performance score is ${perfScore}/100`,
        detail:
          "Slow mobile rendering increases bounce rate before conversion sections become interactive.",
        evidence: `LCP ${evidence.performance.psiMetrics.lcpMs ?? "n/a"}ms · FCP ${evidence.performance.psiMetrics.fcpMs ?? "n/a"}ms · TBT ${evidence.performance.psiMetrics.tbtMs ?? "n/a"}ms · CLS ${evidence.performance.psiMetrics.cls ?? "n/a"}`,
        recommendation:
          "Code-split heavy client bundles, defer non-critical media, and minimize main-thread blocking scripts.",
        kavolithService: SERVICE_RECS.architecture,
      });
    } else if (perfScore < 80) {
      findings.push({
        id: "psi-medium",
        severity: "opportunity",
        category: "performance",
        title: `Mobile Lighthouse performance score is ${perfScore}/100`,
        detail: "Moderate Core Web Vitals headroom remains on mobile connections.",
        evidence: `LCP ${evidence.performance.psiMetrics.lcpMs ?? "n/a"}ms · FCP ${evidence.performance.psiMetrics.fcpMs ?? "n/a"}ms · CLS ${evidence.performance.psiMetrics.cls ?? "n/a"}`,
        recommendation:
          "Preload hero media, trim unused CSS/JS, and prioritize critical render path.",
      });
    } else {
      findings.push({
        id: "psi-strong",
        severity: "positive",
        category: "performance",
        title: `Strong mobile Lighthouse score (${perfScore}/100)`,
        detail: "Mobile lab render metrics demonstrate solid Core Web Vitals.",
        evidence: `LCP ${evidence.performance.psiMetrics.lcpMs ?? "n/a"}ms · FCP ${evidence.performance.psiMetrics.fcpMs ?? "n/a"}ms · CLS ${evidence.performance.psiMetrics.cls ?? "n/a"}`,
      });
    }
  } else {
    // Evaluate isolated origin TTFB rather than DNS+redirect wall clock; never fabricate missing lab metrics
    if (evidence.performance.ttfbMs > 1800) {
      perfScore -= 35;
      findings.push({
        id: "slow-ttfb",
        severity: "high",
        category: "performance",
        title: `Slow origin TTFB (${evidence.performance.ttfbMs}ms)`,
        detail: `Origin first-byte response took ${evidence.performance.ttfbMs}ms (total fetch incl. DNS/redirects: ${evidence.performance.totalDurationMs}ms). Slow TTFB delays FCP across all devices.`,
        recommendation:
          "Enable edge/CDN HTML caching and reduce synchronous origin database lookups.",
      });
    } else if (evidence.performance.ttfbMs > 800) {
      perfScore -= 15;
      findings.push({
        id: "moderate-ttfb",
        severity: "opportunity",
        category: "performance",
        title: `Moderate origin TTFB (${evidence.performance.ttfbMs}ms)`,
        detail: `Sub-500ms edge HTML TTFB noticeably improves perceived immediacy (total fetch duration: ${evidence.performance.totalDurationMs}ms).`,
        recommendation: "Review CDN caching (`Cache-Control`) and SSR payload overhead.",
      });
    } else {
      findings.push({
        id: "fast-ttfb",
        severity: "positive",
        category: "performance",
        title: `Fast origin TTFB (${evidence.performance.ttfbMs}ms)`,
        detail: `Origin returned headers in ${evidence.performance.ttfbMs}ms (total fetch incl. DNS/redirects: ${evidence.performance.totalDurationMs}ms).`,
      });
    }

    if (evidence.performance.renderBlockingScripts > 2) {
      perfScore -= 20;
      findings.push({
        id: "blocking-scripts",
        severity: "high",
        category: "performance",
        title: `${evidence.performance.renderBlockingScripts} render-blocking script(s) in <head>`,
        detail:
          'Synchronous `<script src>` elements without `defer`, `async`, or `type="module"` halt HTML parsing.',
        recommendation: 'Add `defer`, `async`, or `type="module"` to non-critical head scripts.',
      });
    } else if (evidence.performance.renderBlockingScripts > 0) {
      perfScore -= 8;
      findings.push({
        id: "minor-blocking-scripts",
        severity: "opportunity",
        category: "performance",
        title: `${evidence.performance.renderBlockingScripts} render-blocking script(s) in <head>`,
        detail: "Eliminating synchronous head scripts prevents HTML parser stalls.",
        recommendation: "Defer non-essential head scripts where execution order allows.",
      });
    }

    if (evidence.performance.renderBlockingStylesheets > 4) {
      perfScore -= 10;
      findings.push({
        id: "excessive-stylesheets",
        severity: "opportunity",
        category: "performance",
        title: `${evidence.performance.renderBlockingStylesheets} render-blocking stylesheets detected`,
        detail:
          "Many separate blocking CSS files increase critical-path round trips before first paint.",
        recommendation: "Bundle critical CSS and defer below-the-fold styles.",
      });
    }

    if (evidence.performance.htmlSizeKb > 250) {
      perfScore -= 14;
      findings.push({
        id: "large-html",
        severity: "opportunity",
        category: "performance",
        title: `Heavy initial HTML document (${evidence.performance.htmlSizeKb} kB)`,
        detail: "Large inline hydration payloads slow down parsing on mobile CPUs.",
        recommendation:
          "Lazy-load below-the-fold UI and isolate secondary widgets into separate routes.",
      });
    }

    if (!evidence.performance.contentEncoding && evidence.performance.htmlSizeKb >= 10) {
      perfScore -= 10;
      findings.push({
        id: "no-compression",
        severity: "opportunity",
        category: "performance",
        title: "No HTTP compression (`gzip` / `br`) detected",
        detail: `Uncompressed ${evidence.performance.htmlSizeKb} kB HTML increases transfer time on cellular connections.`,
        recommendation: "Enable Brotli (`br`) or `gzip` compression at CDN/origin level.",
      });
    }

    if (!evidence.performance.cacheControl) {
      perfScore -= 6;
      findings.push({
        id: "no-cache-control",
        severity: "opportunity",
        category: "performance",
        title: "No Cache-Control header detected on document response",
        detail:
          "Explicit caching directives let CDNs and browsers reuse fresh responses efficiently.",
        recommendation: "Configure appropriate `Cache-Control` / `stale-while-revalidate` headers.",
      });
    }

    if (evidence.content.isLikelyCsrShell && perfScore > 75) {
      perfScore = 75;
      findings.push({
        id: "csr-perf-unverified",
        severity: "opportunity",
        category: "performance",
        title: "Client-rendered app speed unverified without lab telemetry",
        detail:
          "Because initial HTML is a minimal JavaScript shell and PageSpeed Insights API is unavailable, static HTML checks cannot measure bundle execution or LCP.",
        recommendation:
          "Configure `PAGESPEED_API_KEY` or run headless Lighthouse to measure real client LCP/TBT.",
      });
    }
  }

  // ==========================
  // E. ACCESSIBILITY & MOBILE
  // ==========================
  if (!evidence.accessibility.hasViewportMeta) {
    a11yScore -= 35;
    findings.push({
      id: "missing-viewport",
      severity: "critical",
      category: "accessibility",
      title: "Missing mobile viewport meta tag",
      detail:
        'Mobile browsers render desktop width scaled down without `<meta name="viewport">`, degrading usability.',
      recommendation:
        'Add `<meta name="viewport" content="width=device-width, initial-scale=1">` to `<head>`.',
    });
  } else if (evidence.accessibility.disablesUserZoom) {
    a11yScore -= 20;
    findings.push({
      id: "zoom-disabled",
      severity: "high",
      category: "accessibility",
      title: "Mobile pinch-to-zoom is restricted",
      detail:
        "`user-scalable=no` or `maximum-scale=1` creates WCAG accessibility barriers for low-vision users.",
      evidence: evidence.accessibility.viewportContent ?? undefined,
      recommendation: "Remove `user-scalable=no` and `maximum-scale=1` from the viewport meta tag.",
    });
  }

  if (!evidence.accessibility.hasHtmlLang) {
    a11yScore -= 15;
    findings.push({
      id: "missing-html-lang",
      severity: "high",
      category: "accessibility",
      title: "Missing `lang` attribute on <html> element",
      detail:
        'Screen readers and translation engines require `<html lang="...">` to pronounce text accurately.',
      recommendation: 'Declare `<html lang="en">` (or matching primary language code).',
    });
  }

  if (evidence.accessibility.imagesMissingAlt > 0) {
    const penalty = Math.min(28, evidence.accessibility.imagesMissingAlt * 5);
    a11yScore -= penalty;
    findings.push({
      id: "images-missing-alt",
      severity: evidence.accessibility.imagesMissingAlt >= 4 ? "high" : "opportunity",
      category: "accessibility",
      title: `${evidence.accessibility.imagesMissingAlt} of ${evidence.accessibility.totalImages} image(s) missing alt attributes`,
      detail:
        'Meaningful images need descriptive `alt` text; purely decorative images should use `alt=""` or `role="presentation"`.',
      recommendation:
        'Audit `<img>` elements to supply concise alternative text or explicit `alt=""`.',
    });
  } else if (evidence.accessibility.totalImages > 0) {
    findings.push({
      id: "images-alt-ok",
      severity: "positive",
      category: "accessibility",
      title: `All ${evidence.accessibility.totalImages} detected image(s) include alt/decorative attributes`,
      detail: "Image accessibility baseline is respected.",
    });
  }

  if (evidence.accessibility.unlabeledControlsCount > 0) {
    a11yScore -= Math.min(24, evidence.accessibility.unlabeledControlsCount * 8);
    findings.push({
      id: "controls-missing-labels",
      severity: "high",
      category: "accessibility",
      title: `${evidence.accessibility.unlabeledControlsCount} form control(s) missing accessible labels`,
      detail:
        "Visible `<input>`, `<textarea>`, or `<select>` controls lacked a matching `<label for>`, wrapping `<label>`, `aria-label`, `aria-labelledby`, or `title`.",
      evidence: `${evidence.accessibility.labeledControlsCount}/${evidence.accessibility.formControlsCount} form controls labeled`,
      recommendation:
        'Associate every form control via `<label for="...">`, wrapping `<label>`, or `aria-label`.',
    });
  } else if (evidence.accessibility.formControlsCount > 0) {
    findings.push({
      id: "controls-labeled-ok",
      severity: "positive",
      category: "accessibility",
      title: `All ${evidence.accessibility.formControlsCount} detected form controls have accessible names`,
      detail: "Forms pair inputs/selects/textareas with explicit labels or ARIA names.",
    });
  }

  if (evidence.accessibility.buttonsMissingName > 0) {
    a11yScore -= Math.min(18, evidence.accessibility.buttonsMissingName * 6);
    findings.push({
      id: "buttons-missing-name",
      severity: "high",
      category: "accessibility",
      title: `${evidence.accessibility.buttonsMissingName} <button> element(s) lack accessible text`,
      detail:
        "Icon-only buttons without text, `aria-label`, or `title` are announced generically by screen readers.",
      recommendation:
        "Supply descriptive button text or `aria-label` on icon-only interactive buttons.",
    });
  }

  if (evidence.accessibility.landmarkCount === 0 && evidence.content.wordCount >= 40) {
    a11yScore -= 8;
    findings.push({
      id: "missing-landmarks",
      severity: "opportunity",
      category: "accessibility",
      title: "No semantic HTML landmarks detected (`<main>`, `<nav>`, `<header>`, `<footer>`)",
      detail:
        "Landmark regions allow keyboard and assistive-technology users to skip repetitive blocks.",
      recommendation: "Wrap primary page content in `<main>` and navigation in `<nav>`.",
    });
  }

  // ==========================
  // F. CONVERSION READINESS (20% WEIGHT)
  // ==========================
  const hasAnyConversionRoute =
    evidence.conversion.hasForm ||
    evidence.conversion.hasContactLink ||
    evidence.conversion.hasDirectContactChannel ||
    evidence.conversion.hasBookingEmbed;

  if (!hasAnyConversionRoute) {
    convScore -= 70;
    if (evidence.conversion.matchedCtaTerms.length === 0) convScore -= 10;
    if (!evidence.conversion.usesHttps) convScore -= 20;
    findings.push({
      id: "no-conversion-path",
      severity: "critical",
      category: "conversion",
      title: "No clear lead capture or contact pathway found",
      detail:
        "Visitors cannot submit an enquiry, trigger consultation scheduling, or locate direct contact links on this landing page.",
      recommendation:
        "Add an unambiguous primary CTA linking to consultation booking, direct contact, or a friction-free enquiry form.",
      kavolithService: SERVICE_RECS.cognileads,
    });
  } else {
    if (!evidence.conversion.hasForm && !evidence.conversion.hasBookingEmbed) {
      convScore -= 20;
      findings.push({
        id: "no-inline-form",
        severity: "opportunity",
        category: "conversion",
        title: "No interactive form or booking scheduler on inspected page",
        detail:
          "Direct forms or embedded schedulers capture higher-intent details before visitors bounce.",
        recommendation:
          "Pair CTA buttons with an accessible qualification form or instant booking widget.",
        kavolithService: SERVICE_RECS.cognileads,
      });
    }

    if (evidence.conversion.matchedCtaTerms.length === 0) {
      convScore -= 25;
      findings.push({
        id: "weak-cta-signals",
        severity: "high",
        category: "conversion",
        title: "No clear action-oriented CTA phrasing detected",
        detail:
          "Buttons and links lacked clear conversion prompts (`book`, `schedule`, `request`, `consultation`, `demo`).",
        recommendation: "Make next steps unmistakable with outcome-oriented CTA labels.",
        kavolithService: SERVICE_RECS.intelligence,
      });
    } else if (evidence.conversion.weakBoilerplateOnlyCtas) {
      convScore -= 12;
      findings.push({
        id: "footer-only-cta",
        severity: "opportunity",
        category: "conversion",
        title: "Conversion CTA keywords found only inside <footer>",
        detail:
          "Primary conversion prompts should appear in hero and mid-page sections rather than footer links alone.",
        evidence: `Footer-only matches: ${evidence.conversion.matchedCtaTerms.join(", ")}`,
        recommendation: "Place an explicit primary CTA in the hero and navigation bar.",
      });
    } else {
      findings.push({
        id: "cta-present",
        severity: "positive",
        category: "conversion",
        title: "Clear conversion CTA language detected",
        detail: "Prominent action prompts guide visitors toward consultation or enquiry steps.",
        evidence: `Matched terms: ${evidence.conversion.matchedCtaTerms.join(", ")}`,
      });
    }
  }

  if (!evidence.conversion.hasTrustSignals) {
    convScore -= 10;
    findings.push({
      id: "missing-trust-signals",
      severity: "opportunity",
      category: "conversion",
      title: "Limited commercial proof cues (`case study`, `pricing`, `testimonial`, `clients`)",
      detail:
        "B2B buyers look for proof of execution, client outcomes, or scoping transparency before booking.",
      recommendation:
        "Surface verifiable implementation proof, architecture visuals, or client outcomes near CTAs.",
      kavolithService: SERVICE_RECS.architecture,
    });
  }

  // ==========================
  // G. WEIGHTED SCORING + SEVERITY CAPS
  // ==========================
  const scores = {
    seo: clampScore(seoScore),
    performance: clampScore(perfScore),
    accessibility: clampScore(a11yScore),
    conversion: clampScore(convScore),
    content: clampScore(contentScore),
  };

  evidence.conversionIntel.score = scores.conversion;

  if (evidence.aeo.aiCrawlerPosture === "restrictive") {
    findings.push({
      id: "aeo-ai-crawlers-blocked",
      severity: "opportunity",
      category: "content",
      title: "All major AI crawlers disallowed in robots.txt",
      detail:
        "Blocking GPTBot, OAI-SearchBot, PerplexityBot, and ClaudeBot restricts technical crawl access (note: allowing access does not guarantee AI citations).",
      recommendation:
        "Review whether search/indexing bots (`OAI-SearchBot`, `PerplexityBot`, `ClaudeBot`) should be selectively permitted.",
    });
  } else if (evidence.aeo.llmsTxt.status === "found") {
    findings.push({
      id: "aeo-llms-present",
      severity: "positive",
      category: "content",
      title: `/llms.txt AI directory detected (${evidence.aeo.llmsTxt.wordCount} words)`,
      detail:
        "Structured Markdown context helps supporting AI crawlers orient across site sections (access alone does not guarantee citations).",
      evidence: evidence.aeo.llmsTxt.title ?? evidence.aeo.llmsTxt.url,
    });
  }

  const methodology: AuditMethodologyWeight[] = [
    { category: "seo", label: "Technical SEO & Indexability", weightPct: 25, score: scores.seo },
    {
      category: "performance",
      label: "Performance & Delivery Speed",
      weightPct: 25,
      score: scores.performance,
    },
    {
      category: "accessibility",
      label: "Accessibility & Mobile Readiness",
      weightPct: 15,
      score: scores.accessibility,
    },
    {
      category: "conversion",
      label: "Conversion & Lead Capture",
      weightPct: 20,
      score: scores.conversion,
    },
    { category: "content", label: "AEO & Content Structure", weightPct: 15, score: scores.content },
  ];

  const rawWeightedScore = clampScore(
    methodology.reduce((sum, item) => sum + (item.score * item.weightPct) / 100, 0),
  );

  const groupedFindings = {
    critical: findings.filter((f) => f.severity === "critical"),
    high: findings.filter((f) => f.severity === "high"),
    opportunities: findings.filter((f) => f.severity === "opportunity"),
    positive: findings.filter((f) => f.severity === "positive"),
  };

  // Enforce deterministic severity caps so critical blockers cannot be masked by strong sub-scores
  let overallScore = rawWeightedScore;
  let scoreCapApplied: WebsiteAuditReport["meta"]["scoreCapApplied"] = null;

  if (fetchResult.statusCode >= 400 || noindex) {
    const maxScore = 45;
    if (overallScore > maxScore) {
      overallScore = maxScore;
      scoreCapApplied = {
        maxScore,
        maxGrade: "D",
        reason:
          fetchResult.statusCode >= 400
            ? `Page returned HTTP ${fetchResult.statusCode} error status.`
            : "Page contains a `noindex` crawler directive.",
      };
    }
  } else if (
    groupedFindings.critical.length >= 2 ||
    !evidence.conversion.usesHttps ||
    scores.performance < 35
  ) {
    const maxScore = 59;
    if (overallScore > maxScore) {
      overallScore = maxScore;
      scoreCapApplied = {
        maxScore,
        maxGrade: "C",
        reason:
          scores.performance < 35
            ? `Performance score (${scores.performance}/100) is critically low (<35).`
            : !evidence.conversion.usesHttps
              ? "Insecure HTTP origin caps trust and grade ceiling."
              : `${groupedFindings.critical.length} critical issues prevent Grade B or A.`,
      };
    }
  } else if (groupedFindings.critical.length >= 1 || scores.performance < 50) {
    const maxScore = 69;
    if (overallScore > maxScore) {
      overallScore = maxScore;
      scoreCapApplied = {
        maxScore,
        maxGrade: "C",
        reason:
          groupedFindings.critical.length >= 1
            ? "Unresolved critical finding caps maximum score at 69/100 (Grade C)."
            : `Performance score below 50 (${scores.performance}/100) caps maximum grade at C.`,
      };
    }
  }

  const grade = scoreToGrade(overallScore);

  const recMap = new Map<string, KavolithDivisionLink>();
  for (const f of [
    ...groupedFindings.critical,
    ...groupedFindings.high,
    ...groupedFindings.opportunities,
  ]) {
    if (f.kavolithService && !recMap.has(f.kavolithService.route)) {
      recMap.set(f.kavolithService.route, f.kavolithService);
    }
  }
  if (recMap.size === 0) {
    recMap.set(SERVICE_RECS.cognileads.route, SERVICE_RECS.cognileads);
  }

  const recommendedNextSteps = [
    ...groupedFindings.critical.map((f) => `[Critical] ${f.recommendation ?? f.title}`),
    ...groupedFindings.high.map((f) => `[High] ${f.recommendation ?? f.title}`),
    ...groupedFindings.opportunities
      .slice(0, 3)
      .map((f) => `[Opportunity] ${f.recommendation ?? f.title}`),
  ].slice(0, 6);

  if (recommendedNextSteps.length === 0) {
    recommendedNextSteps.push(
      "Maintain strong technical hygiene and connect high-intent form captures directly into CRM scoring workflows.",
    );
  }

  const { remediations, manualGuidance } = buildRemediationAndGuidancePlan({
    finalUrl: fetchResult.finalUrl,
    hostname: finalParsed.hostname,
    evidence,
    findings,
  });

  const capSuffix = scoreCapApplied
    ? ` Severity cap applied (${scoreCapApplied.maxScore} max · raw weighted ${rawWeightedScore}/100).`
    : "";
  const executiveSummary = `Inspected ${fetchResult.finalUrl} (${fetchResult.statusCode} OK, Origin TTFB ${evidence.performance.ttfbMs}ms, total fetch ${evidence.performance.totalDurationMs}ms, ${evidence.performance.htmlSizeKb} kB HTML). Overall Audit Score: ${overallScore}/100 (Grade ${grade}) with AEO/GEO Intelligence at ${evidence.aeo.score}/100, ${groupedFindings.critical.length} critical issue(s), ${groupedFindings.high.length} high-priority item(s), ${groupedFindings.opportunities.length} improvement opportunity(s), ${remediations.length} copy-paste remediation plan(s), and ${manualGuidance.length} manual engineering guidance item(s).${capSuffix}`;

  return {
    meta: {
      requestedUrl,
      finalUrl: fetchResult.finalUrl,
      hostname: finalParsed.hostname,
      fetchedAt: new Date().toISOString(),
      statusCode: fetchResult.statusCode,
      redirectCount: fetchResult.redirectCount,
      contentType: (fetchResult.headers.get("content-type") ?? "text/html").split(";")[0],
      byteLength: fetchResult.byteLength,
      truncatedHtml: fetchResult.truncated,
      dnsLookupMs: fetchResult.dnsLookupMs,
      ttfbMs: fetchResult.ttfbMs,
      totalInspectionMs: fetchResult.totalDurationMs,
      rawWeightedScore,
      scoreCapApplied,
      measurementNotes: [
        `Server-side inspection completed on ${fetchResult.finalUrl} (DNS: ${fetchResult.dnsLookupMs}ms, Origin TTFB: ${fetchResult.ttfbMs}ms, Total Fetch: ${fetchResult.totalDurationMs}ms).`,
        ...(fetchResult.truncated
          ? [
              "HTML response exceeded 1.5 MB inspection cap and was safely truncated during streaming.",
            ]
          : []),
        ...extraNotes,
        "Security architecture note: Portable Fetch API checks DNS/IPs per hop prior to fetch() without socket-level IP pinning (full DNS-rebinding TOCTOU mitigation requires an outbound egress proxy), and rate limiting currently runs per server isolate unless bound to Cloudflare KV/Rate Limiting.",
      ],
    },
    overallScore,
    grade,
    executiveSummary,
    methodology,
    evidence,
    groupedFindings,
    remediations,
    manualGuidance,
    recommendedNextSteps,
    kavolithRecommendations: Array.from(recMap.values()),
  };
}

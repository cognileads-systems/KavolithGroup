import { getElementText, isHiddenByAncestry, type HtmlDocument } from "./html-dom";
import { safeFetchTextResource } from "./security";
import type {
  AeoIntelligenceReport,
  AeoScoringCriterion,
  AiCrawlerPolicyEntry,
  AuditEvidence,
} from "./types";

const AI_CRAWLER_CATALOG: Array<{ bot: string; vendor: string; purpose: string }> = [
  { bot: "GPTBot", vendor: "OpenAI", purpose: "Model training & broad ChatGPT web corpus" },
  { bot: "OAI-SearchBot", vendor: "OpenAI", purpose: "ChatGPT Search indexing & source links" },
  { bot: "ChatGPT-User", vendor: "OpenAI", purpose: "Live user-triggered browsing fetches" },
  { bot: "ClaudeBot", vendor: "Anthropic", purpose: "Claude web search & corpus indexing" },
  { bot: "anthropic-ai", vendor: "Anthropic", purpose: "Legacy Anthropic crawler user-agent" },
  { bot: "PerplexityBot", vendor: "Perplexity", purpose: "Perplexity answer citation index" },
  { bot: "Google-Extended", vendor: "Google", purpose: "Gemini / Vertex grounding opt-in control" },
  { bot: "CCBot", vendor: "Common Crawl", purpose: "Open archival dataset used by LLM pipelines" },
];

const QUESTION_HEADING_PREFIXES = [
  "how ",
  "what ",
  "why ",
  "when ",
  "where ",
  "which ",
  "who ",
  "does ",
  "can ",
  "should ",
  "is ",
  "are ",
];

const AUTHORITY_DOMAINS = [
  "linkedin.com",
  "github.com",
  "x.com",
  "twitter.com",
  "youtube.com",
  "crunchbase.com",
  "wikipedia.org",
];

function gradeForScore(score: number): "A" | "B" | "C" | "D" {
  if (score >= 85) return "A";
  if (score >= 70) return "B";
  if (score >= 50) return "C";
  return "D";
}

export function analyzeAiCrawlersFromRobots(
  robotsRawText: string | null,
  robotsStatus: AuditEvidence["discovery"]["robotsStatus"],
): { posture: AeoIntelligenceReport["aiCrawlerPosture"]; crawlers: AiCrawlerPolicyEntry[] } {
  if (robotsStatus === "unavailable" || robotsStatus === "invalid_content_type") {
    return {
      posture: "unavailable",
      crawlers: AI_CRAWLER_CATALOG.map((item) => ({
        ...item,
        status: "robots_unavailable",
        ruleDetail:
          robotsStatus === "invalid_content_type"
            ? "robots.txt returned HTML instead of text directives"
            : "robots.txt unavailable during inspection",
      })),
    };
  }

  if (robotsStatus === "missing" || !robotsRawText) {
    return {
      posture: "open",
      crawlers: AI_CRAWLER_CATALOG.map((item) => ({
        ...item,
        status: "default_allow",
        ruleDetail: "No robots.txt file present; bots are unblocked by default",
      })),
    };
  }

  // Group rules by lowercase User-agent header
  const agentRules = new Map<string, Array<{ allow: boolean; pattern: string }>>();
  const lines = robotsRawText.split(/\r?\n/);
  let currentAgents: string[] = [];
  let inDirectives = false;

  for (const rawLine of lines) {
    const clean = rawLine.split("#")[0].trim();
    if (!clean) {
      currentAgents = [];
      inDirectives = false;
      continue;
    }
    const colon = clean.indexOf(":");
    if (colon === -1) continue;
    const field = clean.slice(0, colon).trim().toLowerCase();
    const value = clean.slice(colon + 1).trim();

    if (field === "user-agent") {
      if (inDirectives) {
        currentAgents = [];
        inDirectives = false;
      }
      currentAgents.push(value.toLowerCase());
      continue;
    }

    if ((field === "allow" || field === "disallow") && value !== undefined) {
      inDirectives = true;
      for (const ua of currentAgents) {
        const list = agentRules.get(ua) ?? [];
        if (value) list.push({ allow: field === "allow", pattern: value });
        agentRules.set(ua, list);
      }
    }
  }

  const wildcardRules = agentRules.get("*") ?? [];
  const wildcardBlocksRoot =
    wildcardRules.some((r) => !r.allow && r.pattern === "/") &&
    !wildcardRules.some((r) => r.allow && r.pattern === "/");

  let blockedCount = 0;
  let allowedCount = 0;

  const crawlers: AiCrawlerPolicyEntry[] = AI_CRAWLER_CATALOG.map((item) => {
    const specific = agentRules.get(item.bot.toLowerCase());
    if (specific && specific.length > 0) {
      const blocksRoot = specific.some((r) => !r.allow && r.pattern === "/");
      const allowsRoot = specific.some((r) => r.allow && r.pattern === "/");
      if (blocksRoot && !allowsRoot) {
        blockedCount++;
        return {
          ...item,
          status: "explicit_disallow",
          ruleDetail: `Explicit User-agent: ${item.bot} Disallow: /`,
        };
      }
      allowedCount++;
      return {
        ...item,
        status: "explicit_allow",
        ruleDetail: allowsRoot
          ? `Explicit User-agent: ${item.bot} Allow: /`
          : `Explicit User-agent: ${item.bot} rule present (${specific.length} directive)`,
      };
    }

    if (wildcardBlocksRoot) {
      blockedCount++;
      return {
        ...item,
        status: "inherited_wildcard_disallow",
        ruleDetail: "Blocked via User-agent: * Disallow: /",
      };
    }

    allowedCount++;
    return {
      ...item,
      status: "default_allow",
      ruleDetail: "Permitted under default User-agent: * rules",
    };
  });

  const posture: AeoIntelligenceReport["aiCrawlerPosture"] =
    blockedCount === crawlers.length
      ? "restrictive"
      : blockedCount > 0 && allowedCount > 0
        ? "selective"
        : "open";

  return { posture, crawlers };
}

export function parseLlmsTxtContent(rawText: string): {
  looksLikeHtml: boolean;
  title: string | null;
  sectionCount: number;
  linkCount: number;
  wordCount: number;
} {
  const headSample = rawText.trim().slice(0, 300).toLowerCase();
  if (
    headSample.startsWith("<!doctype") ||
    headSample.startsWith("<html") ||
    headSample.includes("<head>")
  ) {
    return { looksLikeHtml: true, title: null, sectionCount: 0, linkCount: 0, wordCount: 0 };
  }

  let title: string | null = null;
  let sectionCount = 0;
  for (const line of rawText.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!title && /^#\s+(.+)/.test(trimmed)) {
      title = trimmed.replace(/^#\s+/, "").trim().slice(0, 120);
    }
    if (/^##\s+/.test(trimmed)) {
      sectionCount++;
    }
  }
  const links = rawText.match(/\[[^\]]+\]\([^)]+\)/g) ?? [];
  const words = rawText
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[#>*`_-]/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  return {
    looksLikeHtml: false,
    title,
    sectionCount,
    linkCount: links.length,
    wordCount: words.length,
  };
}

export async function inspectLlmsTxt(
  origin: string,
  shouldFetch: boolean,
): Promise<AeoIntelligenceReport["llmsTxt"]> {
  const url = `${origin}/llms.txt`;
  if (!shouldFetch) {
    return {
      url,
      status: "unavailable",
      httpStatus: null,
      title: null,
      sectionCount: 0,
      linkCount: 0,
      wordCount: 0,
      note: "Skipped in offline check.",
    };
  }

  const res = await safeFetchTextResource(url, {
    timeoutMs: 2_500,
    maxBytes: 120_000,
    accept: "text/markdown,text/plain,*/*;q=0.5",
  });

  if (res.statusCode === 404 || res.statusCode === 410) {
    return {
      url,
      status: "missing",
      httpStatus: res.statusCode,
      title: null,
      sectionCount: 0,
      linkCount: 0,
      wordCount: 0,
      note: "No /llms.txt curated AI guide found (HTTP 404).",
    };
  }

  if (!res.ok) {
    return {
      url,
      status: "unavailable",
      httpStatus: res.statusCode,
      title: null,
      sectionCount: 0,
      linkCount: 0,
      wordCount: 0,
      note:
        res.statusCode && res.statusCode >= 500
          ? `Server returned HTTP ${res.statusCode}`
          : res.errorMessage || "Unable to retrieve /llms.txt",
    };
  }

  if (res.contentType.includes("text/html")) {
    return {
      url,
      status: "invalid_content_type",
      httpStatus: res.statusCode,
      title: null,
      sectionCount: 0,
      linkCount: 0,
      wordCount: 0,
      note: `Returned ${res.contentType} fallback HTML instead of Markdown/text llms.txt specification.`,
    };
  }

  const parsed = parseLlmsTxtContent(res.text);
  if (parsed.looksLikeHtml) {
    return {
      url,
      status: "invalid_content_type",
      httpStatus: res.statusCode,
      title: null,
      sectionCount: 0,
      linkCount: 0,
      wordCount: 0,
      note: "Response body contains HTML markup rather than Markdown llms.txt.",
    };
  }

  return {
    url: res.finalUrl,
    status: "found",
    httpStatus: res.statusCode,
    title: parsed.title,
    sectionCount: parsed.sectionCount,
    linkCount: parsed.linkCount,
    wordCount: parsed.wordCount,
    note: `Parsed ${parsed.wordCount} words across ${parsed.sectionCount} Markdown sections and ${parsed.linkCount} citations.`,
  };
}

export function buildAeoIntelligence(params: {
  doc: HtmlDocument;
  finalUrl: string;
  seo: AuditEvidence["seo"];
  content: AuditEvidence["content"];
  accessibility: AuditEvidence["accessibility"];
  conversion: AuditEvidence["conversion"];
  discovery: AuditEvidence["discovery"];
  structuredData: AuditEvidence["structuredData"];
  robotsRawText: string | null;
  llmsTxt: AeoIntelligenceReport["llmsTxt"];
}): AeoIntelligenceReport {
  const {
    doc,
    finalUrl,
    seo,
    content,
    accessibility,
    conversion,
    discovery,
    structuredData,
    robotsRawText,
    llmsTxt,
  } = params;

  const finalParsed = new URL(finalUrl);

  // 1. AI Crawler Analysis
  const { posture: aiCrawlerPosture, crawlers: aiCrawlers } = analyzeAiCrawlersFromRobots(
    robotsRawText,
    discovery.robotsStatus,
  );

  // 2. Content Answer-Readiness
  const headingNodes = doc.findAll(
    (el) => (el.tag === "h2" || el.tag === "h3" || el.tag === "h4") && !isHiddenByAncestry(el),
  );
  let questionHeadingCount = 0;
  for (const h of headingNodes) {
    const t = getElementText(h, { skipInvisibleTags: true }).toLowerCase();
    if (!t) continue;
    if (t.endsWith("?") || QUESTION_HEADING_PREFIXES.some((p) => t.startsWith(p))) {
      questionHeadingCount++;
    }
  }
  const listAndTableCount = doc.findAll(
    (el) => (el.tag === "ul" || el.tag === "ol" || el.tag === "table") && !isHiddenByAncestry(el),
  ).length;
  const hasFaqSchema = structuredData.detectedTypes.includes("FAQPage");

  // 3. Entity Consistency & Business Entity Signals
  const verifiedSignals: string[] = [];
  const mismatches: string[] = [];

  if (seo.title) verifiedSignals.push(`Document <title> present (${seo.titleLength} chars)`);
  if (seo.canonicalUrl && seo.canonicalMatchesFinal && !seo.canonicalIssue) {
    verifiedSignals.push("Self-referencing canonical matches active origin");
  } else if (seo.canonicalIssue) {
    mismatches.push(seo.canonicalIssue);
  }
  if (structuredData.inconsistencies.length > 0) {
    mismatches.push(...structuredData.inconsistencies.slice(0, 3));
  }
  if (structuredData.duplicateEntities.length > 0) {
    mismatches.push(...structuredData.duplicateEntities.slice(0, 2));
  }

  const hasOrganizationSchema =
    structuredData.detectedTypes.includes("Organization") ||
    structuredData.detectedTypes.includes("LocalBusiness");
  const hasServiceOrProductSchema =
    structuredData.detectedTypes.includes("Service") ||
    structuredData.detectedTypes.includes("Product");
  const hasDirectContactEntity =
    conversion.hasDirectContactChannel || conversion.hasContactLink || conversion.hasForm;

  if (hasOrganizationSchema)
    verifiedSignals.push("Organization / LocalBusiness JSON-LD entity declared");
  if (hasServiceOrProductSchema) verifiedSignals.push("Service / Product entity declared");

  const externalAuthorityHostSet = new Set<string>();
  for (const a of doc.byTag("a")) {
    const href = (a.attrs.href ?? "").trim();
    if (!href) continue;
    try {
      const resolved = new URL(href, finalParsed);
      const h = resolved.hostname.toLowerCase();
      if (AUTHORITY_DOMAINS.some((dom) => h === dom || h.endsWith(`.${dom}`))) {
        externalAuthorityHostSet.add(h);
      }
    } catch {
      /* ignore invalid href */
    }
  }

  const ssrReadable = !content.isLikelyCsrShell && content.wordCount >= 120;
  const landmarkPresent = accessibility.landmarkCount > 0;
  const cleanHeadingOutline = seo.h1Count === 1 && seo.headingHierarchySkips.length === 0;

  // 4. Transparent Sub-Score Calculation (sum of maxPoints = 100)
  // A) Structured Info Accessibility (25 pts)
  let cAccessPts = 0;
  if (ssrReadable) cAccessPts += 12;
  else if (!content.isLikelyCsrShell && content.wordCount >= 40) cAccessPts += 6;
  if (cleanHeadingOutline) cAccessPts += 7;
  else if (seo.h1Count === 1) cAccessPts += 4;
  if (landmarkPresent) cAccessPts += 6;

  // B) Business Entity & Schema Clarity (25 pts)
  let cEntityPts = 0;
  if (structuredData.validJsonBlocks > 0) cEntityPts += 8;
  if (hasOrganizationSchema) cEntityPts += 6;
  if (hasServiceOrProductSchema || structuredData.detectedTypes.includes("WebSite"))
    cEntityPts += 5;
  if (mismatches.length === 0 && seo.title) cEntityPts += 4;
  if (externalAuthorityHostSet.size > 0 || hasDirectContactEntity) cEntityPts += 2;

  // C) Content Answer-Readiness (20 pts)
  let cAnswerPts = 0;
  if (content.wordCount >= 250) cAnswerPts += 8;
  else if (content.wordCount >= 120) cAnswerPts += 5;
  else if (content.wordCount >= 40) cAnswerPts += 2;
  if (questionHeadingCount >= 2 || hasFaqSchema) cAnswerPts += 6;
  else if (questionHeadingCount === 1) cAnswerPts += 3;
  if (listAndTableCount >= 1) cAnswerPts += 4;
  if (seo.metaDescription && seo.metaDescriptionLength >= 70) cAnswerPts += 2;

  // D) AI Discovery Files: llms.txt & Sitemap (15 pts)
  let cDiscoveryPts = 0;
  if (llmsTxt.status === "found") {
    cDiscoveryPts += llmsTxt.wordCount >= 30 || llmsTxt.linkCount >= 2 ? 8 : 5;
  }
  const validSitemap = discovery.sitemaps.some(
    (s) => s.status === "found_urlset" || s.status === "found_index",
  );
  if (validSitemap) cDiscoveryPts += 7;

  // E) AI Crawler Access Posture (15 pts)
  let cCrawlerPts = 0;
  if (aiCrawlerPosture === "open") cCrawlerPts = 15;
  else if (aiCrawlerPosture === "selective") cCrawlerPts = 9;
  else if (aiCrawlerPosture === "unavailable")
    cCrawlerPts = 8; // Unknown robots does not zero out score
  else cCrawlerPts = 0;

  const criteria: AeoScoringCriterion[] = [
    {
      id: "aeo-structured-accessibility",
      label: "Structured Content & SSR Accessibility",
      score: Math.min(25, cAccessPts),
      maxPoints: 25,
      detail: ssrReadable
        ? `${content.wordCount} SSR words, H1=${seo.h1Count}, ${accessibility.landmarkCount} landmarks`
        : content.isLikelyCsrShell
          ? "CSR shell limits non-JS crawler extraction"
          : `Low prose depth (${content.wordCount} words)`,
    },
    {
      id: "aeo-entity-clarity",
      label: "Entity Consistency & Schema Graph",
      score: Math.min(25, cEntityPts),
      maxPoints: 25,
      detail: `${structuredData.validJsonBlocks} valid JSON-LD block(s), ${mismatches.length} mismatch(es)`,
    },
    {
      id: "aeo-answer-readiness",
      label: "Content Answer-Readiness (Q&A / Lists)",
      score: Math.min(20, cAnswerPts),
      maxPoints: 20,
      detail: `${questionHeadingCount} question headings, ${listAndTableCount} lists/tables, FAQ schema: ${hasFaqSchema ? "Yes" : "No"}`,
    },
    {
      id: "aeo-discovery-files",
      label: "llms.txt & XML Sitemap Discovery",
      score: Math.min(15, cDiscoveryPts),
      maxPoints: 15,
      detail: `/llms.txt: ${llmsTxt.status} · Valid sitemap: ${validSitemap ? "Yes" : "No"}`,
    },
    {
      id: "aeo-crawler-access",
      label: "AI Crawler Robots Posture (Access Only)",
      score: Math.min(15, cCrawlerPts),
      maxPoints: 15,
      detail: `Posture: ${aiCrawlerPosture} (technical crawl rules only, not search visibility guarantee)`,
    },
  ];

  const score = Math.max(
    0,
    Math.min(
      100,
      criteria.reduce((sum, c) => sum + c.score, 0),
    ),
  );

  return {
    score,
    grade: gradeForScore(score),
    criteria,
    llmsTxt,
    aiCrawlerPosture,
    aiCrawlers,
    entityConsistency: {
      consistent: mismatches.length === 0,
      verifiedSignals,
      mismatches,
    },
    structuredAccessibility: {
      ssrReadable,
      landmarkPresent,
      cleanHeadingOutline,
      validJsonLdBlocks: structuredData.validJsonBlocks,
    },
    contentAnswerReadiness: {
      questionHeadingCount,
      listAndTableCount,
      hasFaqSchema,
      proseWordCount: content.wordCount,
    },
    businessEntitySignals: {
      hasOrganizationSchema,
      hasServiceOrProductSchema,
      hasDirectContactEntity,
      externalAuthorityLinks: externalAuthorityHostSet.size,
    },
    visibilityDisclaimer:
      "Permissive AI crawler rules, llms.txt files, and valid Schema.org entities establish technical crawl and extraction readiness only; they do not guarantee citation, inclusion, or ranking inside AI search answers.",
  };
}

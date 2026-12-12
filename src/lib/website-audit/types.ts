import { z } from "zod";

export const AuditRequestSchema = z.object({
  url: z.string().trim().min(1, "Please enter a public website URL.").max(2048, "URL is too long."),
  checkSampleLinks: z.boolean().optional().default(true),
});

export type AuditRequest = z.infer<typeof AuditRequestSchema>;

export type AuditSeverity = "critical" | "high" | "opportunity" | "positive";

export type AuditCategory = "seo" | "performance" | "accessibility" | "content" | "conversion";

export interface KavolithDivisionLink {
  name: string;
  route:
    | "/kavolith"
    | "/kavolith-automation"
    | "/kavolith-intelligence"
    | "/cognileads-os"
    | "/services";
  reason: string;
}

export interface AuditFinding {
  id: string;
  severity: AuditSeverity;
  category: AuditCategory;
  title: string;
  detail: string;
  evidence?: string;
  recommendation?: string;
  kavolithService?: KavolithDivisionLink;
}

export interface BrokenLinkSample {
  url: string;
  status: number | null;
  error?: string;
}

export interface AuditEvidence {
  seo: {
    title: string | null;
    titleLength: number;
    metaDescription: string | null;
    metaDescriptionLength: number;
    metaRobots: string | null;
    xRobotsTag: string | null;
    canonicalUrl: string | null;
    canonicalMatchesFinal: boolean;
    h1Count: number;
    h1Texts: string[];
    headingHierarchySkips: string[];
    ogTitlePresent: boolean;
    ogDescriptionPresent: boolean;
    ogImagePresent: boolean;
    ogImageUrl: string | null;
    ogUrl: string | null;
    twitterCardPresent: boolean;
    twitterCard: string | null;
    twitterTitlePresent: boolean;
    twitterDescriptionPresent: boolean;
    twitterImageUrl: string | null;
    faviconUrl: string | null;
    hreflangLinks: Array<{ lang: string; href: string }>;
    hreflangIssues: string[];
    canonicalIssue: string | null;
    structuredDataCount: number;
    jsonLdTypes: string[];
  };
  discovery: {
    robotsUrl: string;
    robotsStatus: "found" | "missing" | "unavailable" | "invalid_content_type";
    robotsHttpStatus: number | null;
    robotsError?: string;
    blocksEntireSite: boolean;
    blocksAuditedPath: boolean;
    disallowRulesCount: number;
    declaredSitemaps: string[];
    sitemaps: Array<{
      url: string;
      status:
        | "found_urlset"
        | "found_index"
        | "missing"
        | "unavailable"
        | "invalid_format"
        | "ssrf_blocked";
      httpStatus: number | null;
      kind?: "urlset" | "sitemapindex";
      entryCount: number;
      auditedUrlListed: boolean | null;
      childSitemapsSample: string[];
      note?: string;
    }>;
  };
  securityHeaders: {
    strictTransportSecurity: string | null;
    contentSecurityPolicy: string | null;
    xFrameOptions: string | null;
    referrerPolicy: string | null;
    xContentTypeOptions: string | null;
    permissionsPolicy: string | null;
    presentCount: number;
    missingHeaders: string[];
  };
  structuredData: {
    totalBlocks: number;
    validJsonBlocks: number;
    invalidBlocks: Array<{ index: number; error: string }>;
    detectedTypes: string[];
    supportedEntities: Array<{
      type: string;
      id: string | null;
      hasContext: boolean;
      missingRecommended: string[];
      warnings: string[];
    }>;
    duplicateEntities: string[];
    inconsistencies: string[];
    richResultDisclaimer: string;
  };
  performance: {
    responseTimeMs: number;
    ttfbMs: number;
    dnsLookupMs: number;
    totalDurationMs: number;
    htmlSizeKb: number;
    contentEncoding: string | null;
    cacheControl: string | null;
    totalScripts: number;
    renderBlockingScripts: number;
    stylesheetCount: number;
    renderBlockingStylesheets: number;
    inlineStyleTagCount: number;
    psiMetrics: {
      source: "pagespeed-insights";
      performanceScore: number;
      fcpMs: number | null;
      lcpMs: number | null;
      cls: number | null;
      tbtMs: number | null;
    } | null;
  };
  accessibility: {
    hasHtmlLang: boolean;
    htmlLang: string | null;
    hasViewportMeta: boolean;
    viewportContent: string | null;
    disablesUserZoom: boolean;
    totalImages: number;
    imagesMissingAlt: number;
    formCount: number;
    inputCount: number;
    labelCount: number;
    formControlsCount: number;
    labeledControlsCount: number;
    unlabeledControlsCount: number;
    buttonsCount: number;
    buttonsMissingName: number;
    landmarkCount: number;
  };
  content: {
    wordCount: number;
    h1Count: number;
    h2Count: number;
    h3Count: number;
    textToHtmlRatioPct: number;
    isLikelyCsrShell: boolean;
    csrShellMarkers: string[];
    noscriptPresent: boolean;
  };
  links: {
    totalAnchors: number;
    internalLinksCount: number;
    externalLinksCount: number;
    sampleCheckedCount: number;
    sampledUrls: string[];
    brokenSamples: BrokenLinkSample[];
  };
  conversion: {
    usesHttps: boolean;
    hasForm: boolean;
    hasContactLink: boolean;
    hasDirectContactChannel: boolean;
    hasBookingEmbed: boolean;
    hasTrustSignals: boolean;
    weakBoilerplateOnlyCtas: boolean;
    matchedCtaTerms: string[];
  };
  aeo: AeoIntelligenceReport;
  conversionIntel: ConversionIntelligenceReport;
}

export interface AiCrawlerPolicyEntry {
  bot: string;
  vendor: string;
  purpose: string;
  status:
    | "explicit_allow"
    | "explicit_disallow"
    | "inherited_wildcard_disallow"
    | "default_allow"
    | "robots_unavailable";
  ruleDetail: string;
}

export interface AeoScoringCriterion {
  id: string;
  label: string;
  score: number;
  maxPoints: number;
  detail: string;
}

export interface AeoIntelligenceReport {
  score: number;
  grade: "A" | "B" | "C" | "D";
  criteria: AeoScoringCriterion[];
  llmsTxt: {
    url: string;
    status: "found" | "missing" | "unavailable" | "invalid_content_type";
    httpStatus: number | null;
    title: string | null;
    sectionCount: number;
    linkCount: number;
    wordCount: number;
    note?: string;
  };
  aiCrawlerPosture: "open" | "selective" | "restrictive" | "unavailable";
  aiCrawlers: AiCrawlerPolicyEntry[];
  entityConsistency: {
    consistent: boolean;
    verifiedSignals: string[];
    mismatches: string[];
  };
  structuredAccessibility: {
    ssrReadable: boolean;
    landmarkPresent: boolean;
    cleanHeadingOutline: boolean;
    validJsonLdBlocks: number;
  };
  contentAnswerReadiness: {
    questionHeadingCount: number;
    listAndTableCount: number;
    hasFaqSchema: boolean;
    proseWordCount: number;
  };
  businessEntitySignals: {
    hasOrganizationSchema: boolean;
    hasServiceOrProductSchema: boolean;
    hasDirectContactEntity: boolean;
    externalAuthorityLinks: number;
  };
  visibilityDisclaimer: string;
}

export interface ConversionRecommendation {
  id: string;
  priority: "critical" | "high" | "opportunity";
  title: string;
  observedFact: string;
  inferredBusinessImpact: string;
  recommendedAction: string;
}

export interface ConversionIntelligenceReport {
  score: number;
  ctaPlacement: {
    aboveFoldOrHeroCtaCount: number;
    bodyCtaCount: number;
    footerOnlyCtaCount: number;
    primaryCtaSamples: string[];
    weakGenericCtaCount: number;
  };
  channels: {
    hasContactPageLink: boolean;
    hasMailto: boolean;
    hasTel: boolean;
    telLinksCount: number;
    hasWhatsApp: boolean;
    whatsappLinksCount: number;
    hasBookingScheduler: boolean;
    bookingProviders: string[];
  };
  forms: {
    formCount: number;
    totalVisibleFields: number;
    maxFieldsInSingleForm: number;
    hasSubmitAction: boolean;
    unlabeledControlsCount: number;
  };
  trustSignals: {
    hasHttps: boolean;
    categoriesDetected: string[];
  };
  frictionFactors: string[];
  serviceRelevance: {
    detectedCommercialIntents: string[];
    ctaMatchesCommercialIntent: boolean;
  };
  recommendations: ConversionRecommendation[];
}

export interface RemediationItem {
  id: string;
  priority: "critical" | "high" | "opportunity";
  category: "seo" | "performance" | "accessibility" | "conversion" | "aeo" | "security";
  finding: string;
  evidence: string;
  recommendedCorrection: string;
  copyPasteCode: string;
  fileOrConfigLocation: string;
  riskAndCompatibilityNotes: string;
}

export interface ManualGuidanceItem {
  id: string;
  sourceFindingId: string;
  priority: "critical" | "high" | "opportunity";
  category: "seo" | "performance" | "accessibility" | "conversion" | "content" | "aeo" | "security";
  finding: string;
  verifiedEvidence: string;
  recommendedAction: string;
  implementationLocation: string;
  relevantLimitations: string;
}

export interface AuditMethodologyWeight {
  category: AuditCategory;
  label: string;
  weightPct: number;
  score: number;
}

export interface WebsiteAuditReport {
  meta: {
    requestedUrl: string;
    finalUrl: string;
    hostname: string;
    fetchedAt: string;
    statusCode: number;
    redirectCount: number;
    contentType: string;
    byteLength: number;
    truncatedHtml: boolean;
    dnsLookupMs: number;
    ttfbMs: number;
    totalInspectionMs: number;
    rawWeightedScore: number;
    scoreCapApplied: {
      maxScore: number;
      maxGrade: WebsiteAuditReport["grade"];
      reason: string;
    } | null;
    measurementNotes: string[];
  };
  overallScore: number;
  grade: "A" | "B" | "C" | "D";
  executiveSummary: string;
  methodology: AuditMethodologyWeight[];
  evidence: AuditEvidence;
  groupedFindings: {
    critical: AuditFinding[];
    high: AuditFinding[];
    opportunities: AuditFinding[];
    positive: AuditFinding[];
  };
  remediations: RemediationItem[];
  manualGuidance: ManualGuidanceItem[];
  recommendedNextSteps: string[];
  kavolithRecommendations: KavolithDivisionLink[];
}

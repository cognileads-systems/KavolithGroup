import { createFileRoute, Link } from "@tanstack/react-router";
import {
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ClipboardCheck,
  Copy,
  Download,
  Globe,
  Info,
  Loader2,
  Printer,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useEffect, useState } from "react";
import { ContinuousNeuralAtmosphere } from "@/components/site/continuous-neural-atmosphere";
import { SiteNav, CONSULTATION_URL } from "@/components/site/site-nav";
import { SiteFooter } from "@/components/site/site-footer";
import { PageHero } from "@/components/site/page-hero";
import { ConsultationForm } from "@/components/site/consultation-form";
import type { AuditFinding, WebsiteAuditReport } from "@/lib/website-audit/types";
import { Translate } from "@/i18n";

export const Route = createFileRoute("/tools/website-audit")({
  validateSearch: (search: Record<string, unknown>): { url?: string } =>
    typeof search.url === "string" && search.url.trim() ? { url: search.url.trim() } : {},
  component: WebsiteAuditPage,
  head: () => ({
    meta: [
      {
        title: "Website Audit Engine | Kavolith Tools — SEO, Performance & Conversion Diagnostics",
      },
      {
        name: "description",
        content:
          "Run an actual server-side inspection of any public URL: technical SEO, heading hierarchy, accessibility, sample link integrity, performance headers, and prioritised findings.",
      },
      {
        property: "og:title",
        content: "Kavolith Website Audit Engine | Live Web Inspection",
      },
      {
        property: "og:description",
        content:
          "SSRF-protected public URL audit returning structured SEO, accessibility, performance, and conversion findings.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://kavolith.com/tools/website-audit" },
      { name: "twitter:title", content: "Kavolith Website Audit Engine" },
      {
        name: "twitter:description",
        content: "Inspect real HTML metadata, accessibility, broken links, and conversion paths.",
      },
    ],
    links: [{ rel: "canonical", href: "https://kavolith.com/tools/website-audit" }],
  }),
});

type SeverityFilter = "all" | "critical" | "high" | "opportunity" | "positive";
type EvidenceTab =
  "seo" | "discovery" | "security" | "performance" | "accessibility" | "content" | "conversion";

const PROGRESS_STEPS = [
  "Validating URL & SSRF IP/DNS security gates",
  "Retrieving HTML document & response headers",
  "Inspecting SEO, accessibility, links & conversion signals",
  "Calculating weighted scores & recommendations",
];

function gradeColor(grade: WebsiteAuditReport["grade"]): string {
  if (grade === "A") return "#5EEAD4";
  if (grade === "B") return "#38BDF8";
  if (grade === "C") return "#F59E0B";
  return "#FB7185";
}

function severityMeta(sev: AuditFinding["severity"]) {
  if (sev === "critical") {
    return {
      label: "Critical",
      badge: "border-rose-500/40 bg-rose-500/15 text-rose-300",
      card: "border-rose-500/30 bg-rose-950/15",
    };
  }
  if (sev === "high") {
    return {
      label: "High Priority",
      badge: "border-amber-400/40 bg-amber-500/15 text-amber-300",
      card: "border-amber-400/30 bg-amber-950/15",
    };
  }
  if (sev === "opportunity") {
    return {
      label: "Opportunity",
      badge: "border-[#38bdf8]/40 bg-[#38bdf8]/15 text-[#7dd3fc]",
      card: "border-[#38bdf8]/25 bg-[#0a1324]/90",
    };
  }
  return {
    label: "Positive",
    badge: "border-[#5EEAD4]/40 bg-[#5EEAD4]/15 text-[#5EEAD4]",
    card: "border-[#5EEAD4]/25 bg-[#08171c]/80",
  };
}

function formatReportMarkdown(report: WebsiteAuditReport): string {
  const psi = report.evidence.performance.psiMetrics;
  const psiLine = psi
    ? `PageSpeed Insights (Mobile): Score ${psi.performanceScore}/100 · LCP ${psi.lcpMs ?? "n/a"}ms · FCP ${psi.fcpMs ?? "n/a"}ms · CLS ${psi.cls ?? "n/a"} · TBT ${psi.tbtMs ?? "n/a"}ms`
    : "PageSpeed Insights (Mobile): Unavailable (PAGESPEED_API_KEY not configured)";

  const formatFindingList = (label: string, items: AuditFinding[]) =>
    items.length > 0
      ? [
          `### ${label} (${items.length})`,
          ...items.map(
            (f) =>
              `- **${f.title}** [${f.category}]: ${f.detail}${f.evidence ? ` | _Evidence: ${f.evidence}_` : ""}${f.recommendation ? ` | _Recommendation: ${f.recommendation}_` : ""}`,
          ),
        ]
      : [];

  return [
    `# Kavolith Group — Website Intelligence Audit Report`,
    `Host: ${report.meta.hostname}`,
    `Final URL: ${report.meta.finalUrl}`,
    `Inspected At: ${report.meta.fetchedAt}`,
    `Timing: DNS ${report.evidence.performance.dnsLookupMs}ms · Origin TTFB ${report.evidence.performance.ttfbMs}ms · Total Fetch ${report.evidence.performance.totalDurationMs}ms`,
    psiLine,
    `Overall Score: ${report.overallScore}/100 (Grade ${report.grade})${report.meta.scoreCapApplied ? ` [Raw Weighted ${report.meta.rawWeightedScore}/100 capped at ${report.meta.scoreCapApplied.maxScore}: ${report.meta.scoreCapApplied.reason}]` : ""}`,
    ``,
    `## Executive Summary`,
    report.executiveSummary,
    ``,
    `## Category Breakdown`,
    ...report.methodology.map((m) => `- ${m.label} (${m.weightPct}% weight): ${m.score}/100`),
    ``,
    `## AEO / GEO Intelligence (${report.evidence.aeo.score}/100 · Grade ${report.evidence.aeo.grade})`,
    `- /llms.txt (${report.evidence.aeo.llmsTxt.url}): ${report.evidence.aeo.llmsTxt.status}${report.evidence.aeo.llmsTxt.note ? ` — ${report.evidence.aeo.llmsTxt.note}` : ""}`,
    `- AI Crawler Posture: ${report.evidence.aeo.aiCrawlerPosture} (${report.evidence.aeo.aiCrawlers.map((b) => `${b.bot}:${b.status}`).join(", ")})`,
    `- Note: ${report.evidence.aeo.visibilityDisclaimer}`,
    ``,
    `## Conversion Intelligence (${report.evidence.conversionIntel.score}/100)`,
    `- Hero/Header CTAs: ${report.evidence.conversionIntel.ctaPlacement.aboveFoldOrHeroCtaCount} · Body CTAs: ${report.evidence.conversionIntel.ctaPlacement.bodyCtaCount} · Footer-only CTAs: ${report.evidence.conversionIntel.ctaPlacement.footerOnlyCtaCount}`,
    `- Channels: Form=${report.evidence.conversionIntel.forms.formCount}, Scheduler=${report.evidence.conversionIntel.channels.hasBookingScheduler}, WhatsApp=${report.evidence.conversionIntel.channels.hasWhatsApp}, Tel=${report.evidence.conversionIntel.channels.hasTel}`,
    ...report.evidence.conversionIntel.recommendations.map(
      (r) =>
        `- **${r.title}** [${r.priority}]: ${r.observedFact} | ${r.inferredBusinessImpact} | Fix: ${r.recommendedAction}`,
    ),
    ``,
    `## Crawl Discovery & Security Headers`,
    `- robots.txt (${report.evidence.discovery.robotsUrl}): ${report.evidence.discovery.robotsStatus} (HTTP ${report.evidence.discovery.robotsHttpStatus ?? "n/a"})`,
    `- Sitemaps inspected: ${report.evidence.discovery.sitemaps.length > 0 ? report.evidence.discovery.sitemaps.map((s) => `${s.url} [${s.status}, entries=${s.entryCount}]`).join("; ") : "None inspected"}`,
    `- Security Headers active (${report.evidence.securityHeaders.presentCount}/6) · Missing: ${report.evidence.securityHeaders.missingHeaders.join(", ") || "None"}`,
    `- JSON-LD Blocks: ${report.evidence.structuredData.validJsonBlocks}/${report.evidence.structuredData.totalBlocks} valid JSON (${report.evidence.structuredData.detectedTypes.join(", ") || "None"})`,
    ``,
    `## Automated Copy-Paste Remediation Plan (${report.remediations.length})`,
    ...(report.remediations.length > 0
      ? report.remediations.flatMap((rem) => [
          `### [${rem.priority.toUpperCase()}] ${rem.finding} (${rem.fileOrConfigLocation})`,
          `- Evidence: ${rem.evidence}`,
          `- Correction: ${rem.recommendedCorrection}`,
          `- Risk & Compatibility: ${rem.riskAndCompatibilityNotes}`,
          "```",
          rem.copyPasteCode,
          "```",
        ])
      : ["- None required for covered copy-paste patch rules."]),
    ``,
    `## Manual Engineering Guidance (${report.manualGuidance.length})`,
    ...(report.manualGuidance.length > 0
      ? report.manualGuidance.flatMap((mg) => [
          `### [${mg.priority.toUpperCase()}] ${mg.finding} (${mg.implementationLocation})`,
          `- Verified Evidence: ${mg.verifiedEvidence}`,
          `- Recommended Action: ${mg.recommendedAction}`,
          `- Limitations: ${mg.relevantLimitations}`,
        ])
      : ["- No manual engineering items outstanding."]),
    ``,
    `## Informational Signals Requiring No Action (${report.groupedFindings.positive.length})`,
    `- ${report.groupedFindings.positive.length} verified positive signal(s) passed cleanly.`,
    ``,
    `## Prioritised Findings`,
    ...formatFindingList("A. Critical", report.groupedFindings.critical),
    ...formatFindingList("B. High Priority", report.groupedFindings.high),
    ...formatFindingList("C. Opportunities", report.groupedFindings.opportunities),
    ...formatFindingList("D. Positive", report.groupedFindings.positive),
    ``,
    `## Recommended Next Steps`,
    ...report.recommendedNextSteps.map((s) => `- ${s}`),
    ``,
    `## Scope & Inspection Limitations`,
    ...report.meta.measurementNotes.map((n) => `- ${n}`),
  ].join("\n");
}

function WebsiteAuditPage() {
  const { url: searchUrl } = Route.useSearch();
  const [urlInput, setUrlInput] = useState(searchUrl ?? "");
  const [checkSampleLinks, setCheckSampleLinks] = useState(true);
  const [loading, setLoading] = useState(false);
  const [progressStep, setProgressStep] = useState(0);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [errorCode, setErrorCode] = useState<string | null>(null);
  const [report, setReport] = useState<WebsiteAuditReport | null>(null);
  const [severityFilter, setSeverityFilter] = useState<SeverityFilter>("all");
  const [evidenceTab, setEvidenceTab] = useState<EvidenceTab>("seo");
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [copiedPatchId, setCopiedPatchId] = useState<string | null>(null);

  async function executeAudit(targetUrl: string) {
    const trimmed = targetUrl.trim();
    if (!trimmed) {
      setErrorMsg("Enter a valid public website URL to begin inspection.");
      setErrorCode("INVALID_URL");
      return;
    }

    setLoading(true);
    setErrorMsg(null);
    setErrorCode(null);
    setProgressStep(0);

    const stepTimer = window.setInterval(() => {
      setProgressStep((prev) => (prev < PROGRESS_STEPS.length - 1 ? prev + 1 : prev));
    }, 650);

    try {
      const response = await fetch("/api/tools/website-audit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: trimmed, checkSampleLinks }),
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        code?: string;
        error?: string;
        report?: WebsiteAuditReport;
      };

      if (!response.ok || !payload.ok || !payload.report) {
        setErrorCode(payload.code ?? "AUDIT_FAILED");
        setErrorMsg(payload.error ?? "Unable to complete website inspection.");
        setReport(null);
        return;
      }

      setReport(payload.report);
      setSeverityFilter("all");
      setEvidenceTab("seo");
    } catch {
      setErrorCode("NETWORK_ERROR");
      setErrorMsg("Network interruption while contacting Kavolith Audit API.");
    } finally {
      window.clearInterval(stepTimer);
      setLoading(false);
    }
  }

  // Auto-run only if navigated with an explicit ?url=... parameter from Tools Hub
  useEffect(() => {
    if (searchUrl) {
      setUrlInput(searchUrl);
      void executeAudit(searchUrl);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchUrl]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    void executeAudit(urlInput);
  }

  async function handleCopySummary() {
    if (!report) return;
    try {
      await navigator.clipboard.writeText(formatReportMarkdown(report));
      setCopiedSummary(true);
      window.setTimeout(() => setCopiedSummary(false), 2500);
    } catch {
      /* Clipboard optional */
    }
  }

  function handleDownloadJson() {
    if (!report) return;
    const dateStamp = report.meta.fetchedAt.slice(0, 10);
    const filename = `kavolith-website-audit-${report.meta.hostname}-${dateStamp}.json`;
    const blob = new Blob([JSON.stringify(report, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function handleDownloadMarkdown() {
    if (!report) return;
    const dateStamp = report.meta.fetchedAt.slice(0, 10);
    const filename = `kavolith-website-audit-${report.meta.hostname}-${dateStamp}.md`;
    const blob = new Blob([formatReportMarkdown(report)], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function handlePrintReport() {
    if (!report) return;
    setSeverityFilter("all");
    window.setTimeout(() => window.print(), 60);
  }

  async function handleCopyPatch(id: string, code: string) {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedPatchId(id);
      window.setTimeout(() => setCopiedPatchId(null), 2200);
    } catch {
      /* Clipboard optional */
    }
  }

  const allFindings: AuditFinding[] = report
    ? [
        ...report.groupedFindings.critical,
        ...report.groupedFindings.high,
        ...report.groupedFindings.opportunities,
        ...report.groupedFindings.positive,
      ]
    : [];

  const filteredFindings =
    severityFilter === "all"
      ? allFindings
      : allFindings.filter((f) => f.severity === severityFilter);

  const reviewDefaultMessage = report
    ? [
        `Website Audit Review Request: ${report.meta.finalUrl}`,
        `Score: ${report.overallScore}/100 (Grade ${report.grade})`,
        `Critical: ${report.groupedFindings.critical.length}, High: ${report.groupedFindings.high.length}, Opportunities: ${report.groupedFindings.opportunities.length}`,
        `Top Recommendations:\n${report.recommendedNextSteps.map((s) => `- ${s}`).join("\n")}`,
      ].join("\n")
    : "";

  return (
    <Translate>
      <div className="kv-audit-print-scope relative min-h-screen text-foreground selection:bg-[#38bdf8]/20 selection:text-white">
        <div className="print:hidden">
          <ContinuousNeuralAtmosphere variant="concept" />
          <SiteNav />
        </div>

        <main id="main-content" className="relative z-10">
          <div className="print:hidden">
            <PageHero
              eyebrow="KAVOLITH TOOL 01 · OPERATIONAL WEBSITE INTELLIGENCE ENGINE"
              title="Inspect real technical SEO, accessibility, delivery speed & conversion signals."
              highlightWord="technical SEO"
              description="Server-side HTTP retrieval behind SSRF security validation, public DNS resolution checks, HTML evidence extraction, bounded link probing, and transparent weighted scoring."
              breadcrumbs={[
                { label: "Home", href: "/" },
                { label: "Tools", href: "/tools" },
                { label: "Website Audit" },
              ]}
              transparentBg
            />
          </div>

          {/* Audit Input Console */}
          <section className="border-b border-white/10 bg-[#090d16]/75 py-12 sm:py-16 print:hidden">
            <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-12">
              <div className="rounded-2xl border border-[#38bdf8]/35 bg-[#0a101e]/95 p-6 shadow-2xl sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                  <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#5EEAD4]">
                    <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                    LIVE SERVER-SIDE ENGINE · SSRF & TIMEOUT PROTECTED
                  </span>
                  <span className="font-mono text-[10px] text-slate-400">
                    HTTP/HTTPS · 10s Timeout · 1.5 MB Cap · Rate Limited
                  </span>
                </div>

                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div className="flex flex-col gap-3 sm:flex-row">
                    <label htmlFor="audit-url-input" className="sr-only">
                      Public website URL to inspect
                    </label>
                    <input
                      id="audit-url-input"
                      name="url"
                      type="text"
                      value={urlInput}
                      onChange={(e) => setUrlInput(e.target.value)}
                      placeholder="https://example.com"
                      required
                      disabled={loading}
                      className="min-h-12 flex-1 rounded-lg border border-white/15 bg-black/55 px-4 font-mono text-sm text-white placeholder:text-slate-500 focus:border-[#38bdf8] focus:outline-none focus:ring-1 focus:ring-[#38bdf8]"
                    />
                    <button
                      type="submit"
                      disabled={loading}
                      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#38bdf8] px-6 text-sm font-semibold text-[#090d16] transition-colors hover:bg-[#7dd3fc] disabled:cursor-wait disabled:opacity-65 cursor-pointer"
                    >
                      {loading ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                          <span>Inspecting URL…</span>
                        </>
                      ) : (
                        <>
                          <Globe className="h-4 w-4" aria-hidden="true" />
                          <span>Run Real Audit</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1 text-xs">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                        Test targets:
                      </span>
                      {["https://example.com", "https://kavolith.com", "https://iana.org"].map(
                        (sample) => (
                          <button
                            key={sample}
                            type="button"
                            disabled={loading}
                            onClick={() => setUrlInput(sample)}
                            className="rounded border border-white/15 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-slate-300 transition-colors hover:border-[#38bdf8]/50 hover:text-white cursor-pointer"
                          >
                            {sample.replace("https://", "")}
                          </button>
                        ),
                      )}
                    </div>

                    <label className="inline-flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={checkSampleLinks}
                        onChange={(e) => setCheckSampleLinks(e.target.checked)}
                        className="h-4 w-4 rounded border-white/25 bg-black/60 accent-[#38bdf8]"
                      />
                      <span>Probe up to 8 internal links for HTTP errors</span>
                    </label>
                  </div>
                </form>

                {/* Active Execution Progress */}
                {loading && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="mt-6 rounded-xl border border-[#38bdf8]/30 bg-black/45 p-5"
                  >
                    <div className="font-mono text-xs font-semibold text-[#7dd3fc]">
                      EXECUTING SERVER INSPECTION PIPELINE
                    </div>
                    <ol className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
                      {PROGRESS_STEPS.map((label, idx) => {
                        const active = idx === progressStep;
                        const done = idx < progressStep;
                        return (
                          <li
                            key={label}
                            className={`rounded-lg border px-3 py-2 font-mono text-[11px] transition-colors ${
                              active
                                ? "border-[#38bdf8] bg-[#38bdf8]/15 text-white"
                                : done
                                  ? "border-[#5EEAD4]/40 bg-[#5EEAD4]/10 text-[#5EEAD4]"
                                  : "border-white/10 bg-black/30 text-slate-500"
                            }`}
                          >
                            0{idx + 1}. {label}
                          </li>
                        );
                      })}
                    </ol>
                  </div>
                )}

                {/* Safe Validation / Security Error State */}
                {errorMsg && (
                  <div
                    role="alert"
                    className="mt-6 flex items-start gap-3 rounded-xl border border-rose-500/40 bg-rose-950/25 p-4 text-sm text-rose-200"
                  >
                    <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-rose-400" />
                    <div>
                      <div className="font-mono text-xs font-semibold uppercase tracking-wider text-rose-300">
                        Inspection Blocked or Failed ({errorCode})
                      </div>
                      <p className="mt-1 text-xs leading-6 text-rose-100/90 sm:text-sm">
                        {errorMsg}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* Structured Audit Report Output */}
          {report && (
            <section aria-label="Website audit report" className="py-12 sm:py-16 print:py-2">
              <div className="mx-auto max-w-6xl space-y-10 px-5 sm:px-8 lg:px-12 print:px-0 print:space-y-6">
                {/* Branded Agency Print-to-PDF Executive Header */}
                <div className="hidden print:block border-b border-slate-300 pb-4">
                  <div className="flex items-baseline justify-between gap-4">
                    <div>
                      <div className="font-mono text-xs font-bold uppercase tracking-widest text-sky-700">
                        KAVOLITH GROUP · WEBSITE INTELLIGENCE AUDIT
                      </div>
                      <h1 className="mt-1 font-display text-2xl font-bold text-slate-900">
                        {report.meta.hostname} — Technical & Conversion Report
                      </h1>
                    </div>
                    <div className="text-right font-mono text-[11px] text-slate-600">
                      <div>Inspected: {report.meta.fetchedAt}</div>
                      <div>URL: {report.meta.finalUrl}</div>
                    </div>
                  </div>
                </div>

                {/* 1. Executive Summary + Overall Weighted Score */}
                <div className="grid gap-6 rounded-2xl border border-white/15 bg-[#0a101e]/95 p-6 shadow-2xl sm:p-8 lg:grid-cols-[0.34fr_0.66fr]">
                  <div className="flex flex-col items-center justify-center rounded-xl border border-white/10 bg-black/45 p-6 text-center">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400">
                      OVERALL AUDIT SCORE
                    </span>
                    <div
                      className="mt-3 font-display text-6xl font-bold tracking-tight"
                      style={{ color: gradeColor(report.grade) }}
                    >
                      {report.overallScore}
                      <span className="text-2xl text-slate-500">/100</span>
                    </div>
                    <span
                      className="mt-3 inline-flex rounded-full border px-3 py-1 font-mono text-xs font-semibold uppercase"
                      style={{
                        borderColor: `${gradeColor(report.grade)}55`,
                        backgroundColor: `${gradeColor(report.grade)}15`,
                        color: gradeColor(report.grade),
                      }}
                    >
                      Grade {report.grade}
                    </span>
                    <div className="mt-5 grid w-full grid-cols-2 gap-2 print:hidden">
                      <button
                        type="button"
                        onClick={handleCopySummary}
                        className="inline-flex min-h-9 items-center justify-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1.5 font-mono text-[11px] text-slate-200 transition-colors hover:border-white/30 cursor-pointer"
                      >
                        {copiedSummary ? (
                          <>
                            <ClipboardCheck className="h-3.5 w-3.5 text-[#5EEAD4]" />
                            <span>Copied MD</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span>Copy MD</span>
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={handleDownloadMarkdown}
                        className="inline-flex min-h-9 items-center justify-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1.5 font-mono text-[11px] text-slate-200 transition-colors hover:border-white/30 cursor-pointer"
                      >
                        <Download className="h-3.5 w-3.5" />
                        <span>Download MD</span>
                      </button>
                      <button
                        type="button"
                        onClick={handleDownloadJson}
                        className="inline-flex min-h-9 items-center justify-center gap-1.5 rounded-lg border border-[#38bdf8]/35 bg-[#38bdf8]/10 px-2.5 py-1.5 font-mono text-[11px] text-[#7dd3fc] transition-colors hover:border-[#38bdf8]/60 cursor-pointer"
                      >
                        <Download className="h-3.5 w-3.5" />
                        <span>Download JSON</span>
                      </button>
                      <button
                        type="button"
                        onClick={handlePrintReport}
                        className="inline-flex min-h-9 items-center justify-center gap-1.5 rounded-lg border border-[#5EEAD4]/35 bg-[#5EEAD4]/10 px-2.5 py-1.5 font-mono text-[11px] text-[#5EEAD4] transition-colors hover:border-[#5EEAD4]/60 cursor-pointer"
                      >
                        <Printer className="h-3.5 w-3.5" />
                        <span>Print / PDF</span>
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-col justify-between gap-6">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#38bdf8]">
                          EXECUTIVE SUMMARY
                        </span>
                        <span className="font-mono text-[11px] text-slate-400">
                          HTTP {report.meta.statusCode} · TTFB {report.evidence.performance.ttfbMs}
                          ms
                          {" · "}Total {report.evidence.performance.totalDurationMs}ms
                          {" · "}
                          {report.evidence.performance.htmlSizeKb} kB HTML
                        </span>
                      </div>
                      <p className="mt-3 text-sm leading-7 text-slate-200">
                        {report.executiveSummary}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-2 text-[11px] font-mono">
                        <span className="rounded bg-rose-500/15 px-2.5 py-1 text-rose-300">
                          A. Critical: {report.groupedFindings.critical.length}
                        </span>
                        <span className="rounded bg-amber-500/15 px-2.5 py-1 text-amber-300">
                          B. High Priority: {report.groupedFindings.high.length}
                        </span>
                        <span className="rounded bg-[#38bdf8]/15 px-2.5 py-1 text-[#7dd3fc]">
                          C. Opportunities: {report.groupedFindings.opportunities.length}
                        </span>
                        <span className="rounded bg-[#5EEAD4]/15 px-2.5 py-1 text-[#5EEAD4]">
                          D. Positive: {report.groupedFindings.positive.length}
                        </span>
                        <span
                          className="rounded bg-[#A78BFA]/20 px-2.5 py-1 text-[#DDD6FE]"
                          title="Measures AI discovery, crawler accessibility, and answer-engine readiness independently of the overall weighted audit score"
                        >
                          AEO/GEO Intelligence: {report.evidence.aeo.score}/100 (Grade{" "}
                          {report.evidence.aeo.grade})
                        </span>
                      </div>
                    </div>

                    {/* Transparent Scoring Methodology */}
                    <div className="border-t border-white/10 pt-4">
                      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-wider text-slate-400">
                        <span>TRANSPARENT WEIGHTED SCORING METHODOLOGY</span>
                        <span className="normal-case text-slate-400">
                          AEO &amp; Content Structure (15% pillar) feeds the overall score; AEO/GEO
                          Intelligence is an independent readiness score.
                        </span>
                      </div>
                      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
                        {report.methodology.map((item) => (
                          <div
                            key={item.category}
                            className="rounded-lg border border-white/10 bg-black/35 p-2.5"
                          >
                            <div className="flex items-center justify-between font-mono text-[10px] text-slate-400">
                              <span>{item.weightPct}%</span>
                              <span className="font-semibold text-white">{item.score}/100</span>
                            </div>
                            <div
                              className="mt-1 truncate text-[11px] font-medium text-slate-200"
                              title={item.label}
                            >
                              {item.label}
                            </div>
                            {item.category === "content" && (
                              <div className="mt-0.5 truncate text-[10px] text-slate-400">
                                Weighted content pillar (15%)
                              </div>
                            )}
                            <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-white/10">
                              <div
                                className="h-full rounded-full bg-[#38bdf8]"
                                style={{ width: `${item.score}%` }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                      {report.meta.scoreCapApplied && (
                        <div className="mt-3 rounded-lg border border-amber-400/35 bg-amber-950/20 px-3 py-2 font-mono text-[11px] text-amber-200">
                          Severity Cap Applied: Raw weighted {report.meta.rawWeightedScore}/100
                          {" -> "}capped at {report.meta.scoreCapApplied.maxScore}/100 (Grade{" "}
                          {report.meta.scoreCapApplied.maxGrade}) —{" "}
                          {report.meta.scoreCapApplied.reason}
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Measurement Notes & Scope Disclosure */}
                <div className="rounded-xl border border-white/10 bg-[#090d16]/85 p-4 text-xs text-slate-300">
                  <div className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#7dd3fc]">
                    <Info className="h-3.5 w-3.5" aria-hidden="true" />
                    Inspection Scope & Evidence Notes
                  </div>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-xs text-slate-400">
                    {report.meta.measurementNotes.map((note) => (
                      <li key={note}>{note}</li>
                    ))}
                  </ul>
                </div>

                {/* 2. Categorized Findings (A. Critical, B. High, C. Opportunity, D. Positive) */}
                <div>
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <h2 className="font-display text-2xl font-semibold text-white">
                        Prioritised Audit Findings
                      </h2>
                      <p className="mt-1 text-xs text-slate-400">
                        Grouped by severity into Critical, High-Priority, Improvement Opportunities,
                        and Verified Positives.
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-1.5 print:hidden">
                      {(
                        [
                          ["all", `All (${allFindings.length})`],
                          ["critical", `A. Critical (${report.groupedFindings.critical.length})`],
                          ["high", `B. High (${report.groupedFindings.high.length})`],
                          [
                            "opportunity",
                            `C. Opportunities (${report.groupedFindings.opportunities.length})`,
                          ],
                          ["positive", `D. Positive (${report.groupedFindings.positive.length})`],
                        ] as Array<[SeverityFilter, string]>
                      ).map(([key, label]) => (
                        <button
                          key={key}
                          type="button"
                          onClick={() => setSeverityFilter(key)}
                          className={`rounded-lg border px-3 py-1.5 font-mono text-[11px] transition-colors cursor-pointer ${
                            severityFilter === key
                              ? "border-[#38bdf8] bg-[#38bdf8]/20 text-white"
                              : "border-white/10 bg-white/5 text-slate-400 hover:text-white"
                          }`}
                        >
                          {label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 grid gap-4 md:grid-cols-2">
                    {filteredFindings.map((finding) => {
                      const style = severityMeta(finding.severity);
                      return (
                        <article
                          key={finding.id}
                          className={`flex flex-col justify-between rounded-xl border p-5 ${style.card}`}
                        >
                          <div>
                            <div className="flex items-center justify-between gap-2">
                              <span
                                className={`inline-flex rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase ${style.badge}`}
                              >
                                {style.label}
                              </span>
                              <span className="font-mono text-[10px] uppercase text-slate-400">
                                {finding.category}
                              </span>
                            </div>
                            <h3 className="mt-3 font-display text-base font-semibold text-white">
                              {finding.title}
                            </h3>
                            <p className="mt-1.5 text-xs leading-6 text-slate-300">
                              {finding.detail}
                            </p>
                            {finding.evidence && (
                              <div className="mt-3 break-all rounded border border-white/10 bg-black/45 px-3 py-2 font-mono text-[11px] text-slate-300">
                                Evidence: {finding.evidence}
                              </div>
                            )}
                          </div>

                          {finding.recommendation && (
                            <div className="mt-4 border-t border-white/10 pt-3 text-xs text-slate-200">
                              <strong className="text-[#5EEAD4]">Recommendation:</strong>{" "}
                              {finding.recommendation}
                            </div>
                          )}
                        </article>
                      );
                    })}
                  </div>
                </div>

                {/* 3. Raw Technical Evidence Inspector */}
                <div className="rounded-2xl border border-white/15 bg-[#0a101e]/94 p-6 sm:p-8">
                  <div className="flex flex-col gap-4 border-b border-white/10 pb-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[#38bdf8]">
                        VERIFIED HTML & HEADER TELEMETRY
                      </span>
                      <h2 className="mt-1 font-display text-xl font-semibold text-white">
                        Extracted Technical Evidence
                      </h2>
                    </div>
                    <div className="flex flex-wrap gap-1.5 print:hidden">
                      {(
                        [
                          ["seo", "Technical & Social SEO"],
                          ["discovery", "Crawl & JSON-LD"],
                          ["security", "Security Headers"],
                          ["performance", "Performance"],
                          ["accessibility", "Accessibility & Mobile"],
                          ["content", "Content & Links"],
                          ["conversion", "Conversion"],
                        ] as Array<[EvidenceTab, string]>
                      ).map(([tabId, label]) => (
                        <button
                          key={tabId}
                          type="button"
                          onClick={() => setEvidenceTab(tabId)}
                          className={`rounded-lg border px-3 py-1.5 font-mono text-[11px] transition-colors cursor-pointer ${
                            evidenceTab === tabId
                              ? "border-[#5EEAD4] bg-[#5EEAD4]/15 text-[#5EEAD4]"
                              : "border-white/10 bg-black/30 text-slate-400 hover:text-white"
                          }`}
                        >
                          {label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 text-xs">
                    {evidenceTab === "seo" && (
                      <>
                        <EvidenceRow
                          label="Title Tag"
                          value={report.evidence.seo.title ?? "Missing"}
                        />
                        <EvidenceRow
                          label="Title Length"
                          value={`${report.evidence.seo.titleLength} chars`}
                        />
                        <EvidenceRow
                          label="Meta Description"
                          value={report.evidence.seo.metaDescription ?? "Missing"}
                        />
                        <EvidenceRow
                          label="Canonical URL & Consistency"
                          value={
                            report.evidence.seo.canonicalUrl
                              ? `${report.evidence.seo.canonicalUrl}${report.evidence.seo.canonicalIssue ? ` (Issue: ${report.evidence.seo.canonicalIssue})` : ""}`
                              : "Missing"
                          }
                        />
                        <EvidenceRow
                          label="Robots Directive"
                          value={
                            report.evidence.seo.metaRobots ??
                            report.evidence.seo.xRobotsTag ??
                            "Indexable (default)"
                          }
                        />
                        <EvidenceRow
                          label="Open Graph (Title / Desc / Image)"
                          value={`Title: ${report.evidence.seo.ogTitlePresent ? "Yes" : "No"} · Desc: ${report.evidence.seo.ogDescriptionPresent ? "Yes" : "No"} · Image: ${report.evidence.seo.ogImageUrl ?? "Missing"}`}
                        />
                        <EvidenceRow
                          label="Twitter / X Card"
                          value={
                            report.evidence.seo.twitterCard
                              ? `${report.evidence.seo.twitterCard} (Title: ${report.evidence.seo.twitterTitlePresent ? "Yes" : "No"} · Image: ${report.evidence.seo.twitterImageUrl ? "Yes" : "No"})`
                              : "Missing twitter:card"
                          }
                        />
                        <EvidenceRow
                          label="Favicon Declaration"
                          value={report.evidence.seo.faviconUrl ?? "Missing <link rel='icon'>"}
                        />
                        <EvidenceRow
                          label="International hreflang"
                          value={
                            report.evidence.seo.hreflangLinks.length > 0
                              ? `${report.evidence.seo.hreflangLinks.map((h) => h.lang).join(", ")}${report.evidence.seo.hreflangIssues.length > 0 ? ` (${report.evidence.seo.hreflangIssues.length} issue)` : ""}`
                              : "None declared (single-region)"
                          }
                        />
                      </>
                    )}

                    {evidenceTab === "discovery" && (
                      <>
                        <EvidenceRow
                          label="robots.txt Status"
                          value={`${report.evidence.discovery.robotsStatus} (HTTP ${report.evidence.discovery.robotsHttpStatus ?? "n/a"}) · Disallows: ${report.evidence.discovery.disallowRulesCount}${report.evidence.discovery.blocksEntireSite ? " [BLOCKS ALL]" : report.evidence.discovery.blocksAuditedPath ? " [BLOCKS PATH]" : ""}`}
                        />
                        <EvidenceRow
                          label="Declared Sitemaps in robots.txt"
                          value={
                            report.evidence.discovery.declaredSitemaps.length > 0
                              ? report.evidence.discovery.declaredSitemaps.join(", ")
                              : "None (probed /sitemap.xml fallback)"
                          }
                        />
                        <EvidenceRow
                          label="Inspected Sitemaps"
                          value={
                            report.evidence.discovery.sitemaps.length > 0
                              ? report.evidence.discovery.sitemaps
                                  .map(
                                    (s) =>
                                      `${s.url} -> ${s.status} (${s.entryCount} entries${s.auditedUrlListed === true ? ", page listed" : s.auditedUrlListed === false ? ", page omitted" : ""})`,
                                  )
                                  .join(" | ")
                              : "None inspected"
                          }
                        />
                        <EvidenceRow
                          label="JSON-LD Blocks Parsed"
                          value={`${report.evidence.structuredData.validJsonBlocks}/${report.evidence.structuredData.totalBlocks} valid JSON (${report.evidence.structuredData.invalidBlocks.length} invalid)`}
                        />
                        <EvidenceRow
                          label="Detected Schema.org @type(s)"
                          value={
                            report.evidence.structuredData.detectedTypes.length > 0
                              ? report.evidence.structuredData.detectedTypes.join(", ")
                              : "None detected"
                          }
                        />
                        <EvidenceRow
                          label="Schema Warnings & Duplicates"
                          value={
                            report.evidence.structuredData.duplicateEntities.length +
                              report.evidence.structuredData.inconsistencies.length >
                            0
                              ? [
                                  ...report.evidence.structuredData.duplicateEntities,
                                  ...report.evidence.structuredData.inconsistencies,
                                ].join(" · ")
                              : "No syntax errors or duplicate entities"
                          }
                        />
                        <div className="sm:col-span-2 lg:col-span-3 rounded-lg border border-white/10 bg-black/40 p-3 font-mono text-[11px] text-slate-400">
                          {report.evidence.structuredData.richResultDisclaimer}
                        </div>
                      </>
                    )}

                    {evidenceTab === "security" && (
                      <>
                        <EvidenceRow
                          label="Strict-Transport-Security (HSTS)"
                          value={
                            report.evidence.securityHeaders.strictTransportSecurity ??
                            "Missing (Add max-age=31536000; includeSubDomains)"
                          }
                        />
                        <EvidenceRow
                          label="Content-Security-Policy (CSP)"
                          value={
                            report.evidence.securityHeaders.contentSecurityPolicy ??
                            "Missing (Define script-src / frame-ancestors policy)"
                          }
                        />
                        <EvidenceRow
                          label="X-Frame-Options"
                          value={
                            report.evidence.securityHeaders.xFrameOptions ??
                            "Missing (Use DENY or SAMEORIGIN / CSP frame-ancestors)"
                          }
                        />
                        <EvidenceRow
                          label="Referrer-Policy"
                          value={
                            report.evidence.securityHeaders.referrerPolicy ??
                            "Missing (Recommended: strict-origin-when-cross-origin)"
                          }
                        />
                        <EvidenceRow
                          label="X-Content-Type-Options"
                          value={
                            report.evidence.securityHeaders.xContentTypeOptions ??
                            "Missing (Recommended: nosniff)"
                          }
                        />
                        <EvidenceRow
                          label="Permissions-Policy"
                          value={
                            report.evidence.securityHeaders.permissionsPolicy ??
                            "Missing (Restrict unused camera/mic/geolocation APIs)"
                          }
                        />
                      </>
                    )}

                    {evidenceTab === "performance" && (
                      <>
                        <EvidenceRow
                          label="Origin TTFB (Headers)"
                          value={`${report.evidence.performance.ttfbMs} ms`}
                        />
                        <EvidenceRow
                          label="Total Fetch Duration (DNS + Redirects + Stream)"
                          value={`${report.evidence.performance.totalDurationMs} ms (DNS: ${report.evidence.performance.dnsLookupMs} ms)`}
                        />
                        <EvidenceRow
                          label="HTML Payload Size"
                          value={`${report.evidence.performance.htmlSizeKb} kB`}
                        />
                        <EvidenceRow
                          label="Content Encoding"
                          value={
                            report.evidence.performance.contentEncoding ?? "Uncompressed / identity"
                          }
                        />
                        <EvidenceRow
                          label="Cache-Control Header"
                          value={report.evidence.performance.cacheControl ?? "Not present"}
                        />
                        <EvidenceRow
                          label="Blocking Head Scripts / Stylesheets"
                          value={`${report.evidence.performance.renderBlockingScripts} head scripts (${report.evidence.performance.totalScripts} total) · ${report.evidence.performance.renderBlockingStylesheets} blocking CSS`}
                        />
                        <div className="sm:col-span-2 lg:col-span-3 rounded-lg border border-[#38bdf8]/25 bg-black/50 p-4">
                          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-wider text-[#7dd3fc]">
                            <span>Google PageSpeed Insights (Mobile Lab Telemetry)</span>
                            <span>
                              {report.evidence.performance.psiMetrics
                                ? "API VERIFIED"
                                : "UNAVAILABLE"}
                            </span>
                          </div>
                          {report.evidence.performance.psiMetrics ? (
                            <div className="mt-3 grid gap-3 sm:grid-cols-5">
                              <EvidenceRow
                                label="Lighthouse Performance"
                                value={`${report.evidence.performance.psiMetrics.performanceScore}/100`}
                              />
                              <EvidenceRow
                                label="LCP"
                                value={
                                  report.evidence.performance.psiMetrics.lcpMs !== null
                                    ? `${report.evidence.performance.psiMetrics.lcpMs} ms`
                                    : "n/a"
                                }
                              />
                              <EvidenceRow
                                label="FCP"
                                value={
                                  report.evidence.performance.psiMetrics.fcpMs !== null
                                    ? `${report.evidence.performance.psiMetrics.fcpMs} ms`
                                    : "n/a"
                                }
                              />
                              <EvidenceRow
                                label="CLS"
                                value={
                                  report.evidence.performance.psiMetrics.cls !== null
                                    ? String(report.evidence.performance.psiMetrics.cls)
                                    : "n/a"
                                }
                              />
                              <EvidenceRow
                                label="TBT"
                                value={
                                  report.evidence.performance.psiMetrics.tbtMs !== null
                                    ? `${report.evidence.performance.psiMetrics.tbtMs} ms`
                                    : "n/a"
                                }
                              />
                            </div>
                          ) : (
                            <p className="mt-2 font-mono text-[11px] text-slate-400">
                              Lab Core Web Vitals (LCP, FCP, CLS, TBT, Lighthouse Score) are
                              unavailable because PAGESPEED_API_KEY is not configured. Missing
                              external lab telemetry is disclosed explicitly and never fabricated or
                              penalized as a failure.
                            </p>
                          )}
                        </div>
                      </>
                    )}

                    {evidenceTab === "accessibility" && (
                      <>
                        <EvidenceRow
                          label="HTML lang Attribute"
                          value={report.evidence.accessibility.htmlLang ?? "Missing"}
                        />
                        <EvidenceRow
                          label="Viewport Meta"
                          value={report.evidence.accessibility.viewportContent ?? "Missing"}
                        />
                        <EvidenceRow
                          label="Zoom Disabled Check"
                          value={
                            report.evidence.accessibility.disablesUserZoom
                              ? "Yes (WCAG Issue)"
                              : "Allowed (Pass)"
                          }
                        />
                        <EvidenceRow
                          label="Images / Missing Alt"
                          value={`${report.evidence.accessibility.totalImages} total / ${report.evidence.accessibility.imagesMissingAlt} missing alt`}
                        />
                        <EvidenceRow
                          label="Form Controls With Accessible Labels"
                          value={`${report.evidence.accessibility.labeledControlsCount}/${report.evidence.accessibility.formControlsCount} labeled (${report.evidence.accessibility.unlabeledControlsCount} missing)`}
                        />
                        <EvidenceRow
                          label="Interactive Buttons / Missing Names"
                          value={`${report.evidence.accessibility.buttonsCount} buttons (${report.evidence.accessibility.buttonsMissingName} unlabeled)`}
                        />
                        <EvidenceRow
                          label="Semantic Landmarks"
                          value={`${report.evidence.accessibility.landmarkCount} (<main/nav/header/footer/aside>)`}
                        />
                      </>
                    )}

                    {evidenceTab === "content" && (
                      <>
                        <EvidenceRow
                          label="Visible SSR Word Count"
                          value={`${report.evidence.content.wordCount} words`}
                        />
                        <EvidenceRow
                          label="CSR JavaScript Shell Detection"
                          value={
                            report.evidence.content.isLikelyCsrShell
                              ? `Detected (${report.evidence.content.csrShellMarkers.join(", ") || "JS shell"})`
                              : "No (SSR / Static HTML copy)"
                          }
                        />
                        <EvidenceRow
                          label="Heading Breakdown"
                          value={`H1: ${report.evidence.content.h1Count} · H2: ${report.evidence.content.h2Count} · H3: ${report.evidence.content.h3Count}`}
                        />
                        <EvidenceRow
                          label="Text-to-HTML Ratio"
                          value={`${report.evidence.content.textToHtmlRatioPct}%`}
                        />
                        <EvidenceRow
                          label="Internal / External Links"
                          value={`${report.evidence.links.internalLinksCount} internal · ${report.evidence.links.externalLinksCount} external`}
                        />
                        <EvidenceRow
                          label="Prioritized Link Sample"
                          value={`${report.evidence.links.brokenSamples.length} failing out of ${report.evidence.links.sampleCheckedCount} sampled (redirects: ${report.meta.redirectCount})`}
                        />
                        {report.evidence.links.sampledUrls.length > 0 && (
                          <div className="sm:col-span-2 lg:col-span-3 rounded-lg border border-white/10 bg-black/40 p-3">
                            <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                              Sampled Internal URLs (Query Parameters Preserved · Not Full Crawl)
                            </div>
                            <ul className="mt-1.5 grid gap-1 font-mono text-[11px] text-slate-300 sm:grid-cols-2">
                              {report.evidence.links.sampledUrls.map((sampled) => (
                                <li key={sampled} className="truncate" title={sampled}>
                                  {sampled}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </>
                    )}

                    {evidenceTab === "conversion" && (
                      <>
                        <EvidenceRow
                          label="HTTPS Transport"
                          value={
                            report.evidence.conversion.usesHttps
                              ? "Active (HTTPS)"
                              : "Insecure (HTTP)"
                          }
                        />
                        <EvidenceRow
                          label="Interactive Form / Booking Embed"
                          value={`${report.evidence.conversion.hasForm ? "Form present" : "No <form>"} · ${report.evidence.conversion.hasBookingEmbed ? "Scheduler embed detected" : "No booking embed"}`}
                        />
                        <EvidenceRow
                          label="Contact Link / Direct Channel"
                          value={`Link: ${report.evidence.conversion.hasContactLink ? "Yes" : "No"} · Mailto/Tel: ${report.evidence.conversion.hasDirectContactChannel ? "Yes" : "No"}`}
                        />
                        <EvidenceRow
                          label="CTA Action Terms"
                          value={
                            report.evidence.conversion.matchedCtaTerms.length > 0
                              ? `${report.evidence.conversion.matchedCtaTerms.join(", ")}${report.evidence.conversion.weakBoilerplateOnlyCtas ? " (footer-only)" : ""}`
                              : "No clear action verbs detected"
                          }
                        />
                        <EvidenceRow
                          label="Commercial Trust Signals"
                          value={
                            report.evidence.conversion.hasTrustSignals
                              ? "Detected (proof / pricing / case cues)"
                              : "Limited / Not clearly detected"
                          }
                        />
                      </>
                    )}
                  </div>
                </div>

                {/* 3B. Phase C Intelligence: AEO/GEO Engine & Conversion Intelligence Engine */}
                <div className="grid gap-6 lg:grid-cols-2">
                  {/* Left: AEO / GEO Intelligence */}
                  <div className="rounded-2xl border border-[#A78BFA]/35 bg-[#0a101e]/95 p-6 sm:p-7">
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                      <div>
                        <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#A78BFA]">
                          C1 · AEO / GEO INTELLIGENCE
                        </span>
                        <h2 className="mt-1 font-display text-xl font-semibold text-white">
                          AI Answer-Engine Readiness
                        </h2>
                        <p className="mt-1 text-[11px] text-slate-400">
                          Measures AI discovery (`/llms.txt`), crawler accessibility &amp; entity
                          answer-readiness (separate from the weighted 15% Content pillar).
                        </p>
                      </div>
                      <div className="rounded-lg border border-[#A78BFA]/40 bg-[#A78BFA]/15 px-3 py-1.5 text-right font-mono">
                        <div className="text-lg font-bold text-[#DDD6FE]">
                          {report.evidence.aeo.score}/100
                        </div>
                        <div className="text-[10px] uppercase text-[#C4B5FD]">
                          Grade {report.evidence.aeo.grade}
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 space-y-2.5">
                      {report.evidence.aeo.criteria.map((c) => (
                        <div
                          key={c.id}
                          className="rounded-lg border border-white/10 bg-black/35 p-3"
                        >
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-medium text-slate-200">{c.label}</span>
                            <span className="font-mono text-[11px] font-semibold text-[#DDD6FE]">
                              {c.score}/{c.maxPoints}
                            </span>
                          </div>
                          <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                            <div
                              className="h-full rounded-full bg-[#A78BFA]"
                              style={{ width: `${Math.round((c.score / c.maxPoints) * 100)}%` }}
                            />
                          </div>
                          <div className="mt-1 font-mono text-[10px] text-slate-400">
                            {c.detail}
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-4 rounded-xl border border-white/10 bg-black/40 p-3.5 text-xs">
                      <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-wider text-slate-300">
                        <span>
                          /llms.txt &amp; AI Crawler Policy ({report.evidence.aeo.aiCrawlerPosture})
                        </span>
                        <span className="text-[#5EEAD4]">
                          llms.txt: {report.evidence.aeo.llmsTxt.status}
                        </span>
                      </div>
                      <div className="mt-2.5 grid grid-cols-2 gap-1.5 sm:grid-cols-4">
                        {report.evidence.aeo.aiCrawlers.map((bot) => {
                          const isBlocked =
                            bot.status === "explicit_disallow" ||
                            bot.status === "inherited_wildcard_disallow";
                          const isUnknown = bot.status === "robots_unavailable";
                          return (
                            <div
                              key={bot.bot}
                              title={bot.ruleDetail}
                              className={`rounded border px-2 py-1 font-mono text-[10px] ${
                                isBlocked
                                  ? "border-rose-500/35 bg-rose-950/20 text-rose-300"
                                  : isUnknown
                                    ? "border-white/10 bg-black/30 text-slate-400"
                                    : "border-[#5EEAD4]/30 bg-[#5EEAD4]/10 text-[#5EEAD4]"
                              }`}
                            >
                              <div className="truncate font-semibold">{bot.bot}</div>
                              <div className="truncate opacity-80">
                                {isBlocked ? "blocked" : isUnknown ? "unknown" : "allowed"}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                      <p className="mt-2.5 text-[11px] leading-5 text-slate-400">
                        {report.evidence.aeo.visibilityDisclaimer}
                      </p>
                    </div>
                  </div>

                  {/* Right: Conversion Intelligence Engine */}
                  <div className="rounded-2xl border border-[#38bdf8]/35 bg-[#0a101e]/95 p-6 sm:p-7">
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                      <div>
                        <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#38bdf8]">
                          C2 · CONVERSION INTELLIGENCE ENGINE
                        </span>
                        <h2 className="mt-1 font-display text-xl font-semibold text-white">
                          Funnel Paths, CTAs &amp; Friction
                        </h2>
                      </div>
                      <div className="rounded-lg border border-[#38bdf8]/40 bg-[#38bdf8]/15 px-3 py-1.5 text-right font-mono">
                        <div className="text-lg font-bold text-[#7dd3fc]">
                          {report.evidence.conversionIntel.score}/100
                        </div>
                        <div className="text-[10px] uppercase text-[#bae6fd]">Conv Score</div>
                      </div>
                    </div>

                    <div className="mt-4 grid grid-cols-2 gap-2.5 text-xs">
                      <EvidenceRow
                        label="CTA Placement"
                        value={`Hero/Nav: ${report.evidence.conversionIntel.ctaPlacement.aboveFoldOrHeroCtaCount} · Body: ${report.evidence.conversionIntel.ctaPlacement.bodyCtaCount} · Footer-only: ${report.evidence.conversionIntel.ctaPlacement.footerOnlyCtaCount}`}
                      />
                      <EvidenceRow
                        label="Direct Channels"
                        value={`Tel: ${report.evidence.conversionIntel.channels.telLinksCount} · WhatsApp: ${report.evidence.conversionIntel.channels.whatsappLinksCount} · Scheduler: ${report.evidence.conversionIntel.channels.hasBookingScheduler ? report.evidence.conversionIntel.channels.bookingProviders.join(", ") : "None"}`}
                      />
                      <EvidenceRow
                        label="Form Usability"
                        value={`${report.evidence.conversionIntel.forms.formCount} form(s) · Max ${report.evidence.conversionIntel.forms.maxFieldsInSingleForm} fields · ${report.evidence.conversionIntel.forms.unlabeledControlsCount} unlabeled`}
                      />
                      <EvidenceRow
                        label="Trust Proof Categories"
                        value={
                          report.evidence.conversionIntel.trustSignals.categoriesDetected.length > 0
                            ? report.evidence.conversionIntel.trustSignals.categoriesDetected.join(
                                ", ",
                              )
                            : "Minimal proof detected"
                        }
                      />
                    </div>

                    <div className="mt-4 space-y-2.5">
                      {report.evidence.conversionIntel.recommendations.slice(0, 4).map((rec) => (
                        <div
                          key={rec.id}
                          className="rounded-xl border border-white/10 bg-black/40 p-3.5 text-xs"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-semibold text-white">{rec.title}</span>
                            <span className="rounded border border-white/15 px-2 py-0.5 font-mono text-[10px] uppercase text-[#7dd3fc]">
                              {rec.priority}
                            </span>
                          </div>
                          <p className="mt-1.5 text-[11px] leading-5 text-slate-300">
                            <strong className="text-[#5EEAD4]">Observed Fact:</strong>{" "}
                            {rec.observedFact}
                          </p>
                          <p className="mt-1 text-[11px] leading-5 text-amber-200/90">
                            {rec.inferredBusinessImpact}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* 3C. Automated Remediation & Manual Engineering Guidance Experience */}
                <div className="rounded-2xl border border-[#5EEAD4]/30 bg-[#0a101e]/95 p-6 sm:p-8">
                  <div className="flex flex-col gap-3 border-b border-white/10 pb-4 lg:flex-row lg:items-end lg:justify-between">
                    <div>
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#5EEAD4]">
                        C3 · REMEDIATION &amp; ENGINEERING GUIDANCE
                      </span>
                      <h2 className="mt-1 font-display text-2xl font-semibold text-white">
                        Prioritized Remediation &amp; Action Plan
                      </h2>
                      <p className="mt-1 text-xs text-slate-400">
                        Distinguishes automated copy-paste patches, manual architectural guidance,
                        and verified positives requiring no action. External sites are never
                        modified automatically.
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2 font-mono text-[10px]">
                      <span className="rounded border border-[#5EEAD4]/35 bg-[#5EEAD4]/10 px-2.5 py-1 text-[#5EEAD4]">
                        Automated Patches: {report.remediations.length}
                      </span>
                      <span className="rounded border border-[#38bdf8]/35 bg-[#38bdf8]/10 px-2.5 py-1 text-[#7dd3fc]">
                        Manual Guidance: {report.manualGuidance.length}
                      </span>
                      <span className="rounded border border-white/15 bg-white/5 px-2.5 py-1 text-slate-300">
                        Verified Positives (No Action): {report.groupedFindings.positive.length}
                      </span>
                    </div>
                  </div>

                  {report.remediations.length === 0 && report.manualGuidance.length === 0 ? (
                    <div className="mt-6 flex items-center gap-3 rounded-xl border border-[#5EEAD4]/35 bg-[#08171c]/85 p-5 text-sm text-[#5EEAD4]">
                      <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
                      <div>
                        <div className="font-display font-semibold text-white">
                          Clean Pass — Zero Remediation Actions Outstanding
                        </div>
                        <p className="mt-0.5 text-xs text-slate-300">
                          All {report.groupedFindings.positive.length} inspected signals passed
                          cleanly without triggered blockers, automated patch requirements, or
                          manual follow-up items.
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="mt-6 space-y-6">
                      {report.remediations.length > 0 && (
                        <div>
                          <div className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#5EEAD4]">
                            Automated Copy-Paste Remediations ({report.remediations.length})
                          </div>
                          <div className="space-y-4">
                            {report.remediations.map((rem) => (
                              <div
                                key={rem.id}
                                className="rounded-xl border border-white/12 bg-black/45 p-5 text-xs"
                              >
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                  <div className="flex flex-wrap items-center gap-2">
                                    <span
                                      className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase ${severityMeta(rem.priority).badge}`}
                                    >
                                      {rem.priority}
                                    </span>
                                    <span className="rounded border border-[#5EEAD4]/35 bg-[#5EEAD4]/10 px-2 py-0.5 font-mono text-[10px] uppercase text-[#5EEAD4]">
                                      COPY-PASTE PATCH
                                    </span>
                                    <span className="font-mono text-[10px] uppercase text-slate-400">
                                      {rem.category}
                                    </span>
                                    <h3 className="font-display text-base font-semibold text-white">
                                      {rem.finding}
                                    </h3>
                                  </div>
                                  <button
                                    type="button"
                                    onClick={() => void handleCopyPatch(rem.id, rem.copyPasteCode)}
                                    className="inline-flex min-h-8 items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1 font-mono text-[11px] text-slate-200 hover:border-[#5EEAD4]/50 cursor-pointer print:hidden"
                                  >
                                    {copiedPatchId === rem.id ? (
                                      <>
                                        <ClipboardCheck className="h-3.5 w-3.5 text-[#5EEAD4]" />
                                        <span>Copied Patch</span>
                                      </>
                                    ) : (
                                      <>
                                        <Copy className="h-3.5 w-3.5" />
                                        <span>Copy Patch</span>
                                      </>
                                    )}
                                  </button>
                                </div>

                                <div className="mt-3 grid gap-2 sm:grid-cols-2 text-[11px] text-slate-300">
                                  <div>
                                    <strong className="text-slate-100">Evidence:</strong>{" "}
                                    {rem.evidence}
                                  </div>
                                  <div>
                                    <strong className="text-slate-100">Location:</strong>{" "}
                                    {rem.fileOrConfigLocation}
                                  </div>
                                  <div className="sm:col-span-2">
                                    <strong className="text-[#5EEAD4]">
                                      Recommended Correction:
                                    </strong>{" "}
                                    {rem.recommendedCorrection}
                                  </div>
                                </div>

                                <pre className="mt-3 overflow-x-auto rounded-lg border border-white/10 bg-[#050811] p-3 font-mono text-[11px] leading-5 text-[#7dd3fc]">
                                  <code>{rem.copyPasteCode}</code>
                                </pre>

                                <div className="mt-2.5 font-mono text-[10px] text-amber-200/80">
                                  Compatibility &amp; Risk Note: {rem.riskAndCompatibilityNotes}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {report.manualGuidance.length > 0 && (
                        <div>
                          <div className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#7dd3fc]">
                            Manual Engineering Guidance ({report.manualGuidance.length})
                          </div>
                          <div className="grid gap-4 md:grid-cols-2">
                            {report.manualGuidance.map((mg) => (
                              <article
                                key={mg.id}
                                className="flex flex-col justify-between rounded-xl border border-[#38bdf8]/25 bg-black/45 p-5 text-xs"
                              >
                                <div>
                                  <div className="flex flex-wrap items-center gap-2">
                                    <span
                                      className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase ${severityMeta(mg.priority).badge}`}
                                    >
                                      {mg.priority}
                                    </span>
                                    <span className="rounded border border-[#38bdf8]/35 bg-[#38bdf8]/10 px-2 py-0.5 font-mono text-[10px] uppercase text-[#7dd3fc]">
                                      MANUAL GUIDANCE
                                    </span>
                                    <span className="font-mono text-[10px] uppercase text-slate-400">
                                      {mg.category}
                                    </span>
                                  </div>
                                  <h3 className="mt-2.5 font-display text-base font-semibold text-white">
                                    {mg.finding}
                                  </h3>
                                  <p className="mt-2 text-[11px] leading-5 text-slate-300">
                                    <strong className="text-slate-100">Verified Evidence:</strong>{" "}
                                    {mg.verifiedEvidence}
                                  </p>
                                  <p className="mt-1.5 text-[11px] leading-5 text-slate-200">
                                    <strong className="text-[#5EEAD4]">Recommended Action:</strong>{" "}
                                    {mg.recommendedAction}
                                  </p>
                                  <p className="mt-1.5 text-[11px] leading-5 text-slate-300">
                                    <strong className="text-slate-100">Location:</strong>{" "}
                                    {mg.implementationLocation}
                                  </p>
                                </div>
                                <div className="mt-3 border-t border-white/10 pt-2.5 font-mono text-[10px] text-slate-400">
                                  Limitation: {mg.relevantLimitations}
                                </div>
                              </article>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* 4. Next Steps & Mapped Kavolith Service Recommendations */}
                <div className="grid gap-6 lg:grid-cols-2">
                  <div className="rounded-2xl border border-white/15 bg-[#0a101e]/94 p-6">
                    <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#5EEAD4]">
                      <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                      Recommended Next Steps
                    </div>
                    <ol className="mt-4 space-y-3">
                      {report.recommendedNextSteps.map((step, i) => (
                        <li
                          key={step}
                          className="flex items-start gap-3 text-xs leading-6 text-slate-200 sm:text-sm"
                        >
                          <span className="mt-0.5 font-mono text-[11px] font-bold text-[#38bdf8]">
                            0{i + 1}
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  <div className="rounded-2xl border border-[#A78BFA]/30 bg-[#0a101e]/94 p-6">
                    <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#A78BFA]">
                      <Sparkles className="h-4 w-4" aria-hidden="true" />
                      Relevant Kavolith Service Capabilities
                    </div>
                    <div className="mt-4 space-y-3">
                      {report.kavolithRecommendations.map((rec) => (
                        <Link
                          key={rec.route}
                          to={rec.route}
                          className="block rounded-xl border border-white/10 bg-black/40 p-4 transition-colors hover:border-[#38bdf8]/50"
                        >
                          <div className="flex items-center justify-between gap-2 font-display text-sm font-semibold text-white">
                            <span>{rec.name}</span>
                            <ArrowRight className="h-4 w-4 text-[#38bdf8]" aria-hidden="true" />
                          </div>
                          <p className="mt-1.5 text-xs leading-5 text-slate-300">{rec.reason}</p>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Complete Print-Only Evidence Summary (Discovery, Security Headers, Social & Schema) */}
                <div className="hidden print:block rounded-xl border border-slate-300 p-4 text-xs">
                  <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-800">
                    COMPLETE TECHNICAL EVIDENCE SNAPSHOT (PRINT APPENDIX)
                  </div>
                  <div className="mt-3 grid grid-cols-2 gap-3">
                    <div>
                      <strong>robots.txt:</strong> {report.evidence.discovery.robotsStatus} (HTTP{" "}
                      {report.evidence.discovery.robotsHttpStatus ?? "n/a"}) ·{" "}
                      {report.evidence.discovery.disallowRulesCount} rule(s)
                    </div>
                    <div>
                      <strong>Sitemaps:</strong>{" "}
                      {report.evidence.discovery.sitemaps.length > 0
                        ? report.evidence.discovery.sitemaps
                            .map((s) => `${s.url} [${s.status}, ${s.entryCount} entries]`)
                            .join("; ")
                        : "None inspected"}
                    </div>
                    <div>
                      <strong>
                        Security Headers ({report.evidence.securityHeaders.presentCount}/6):
                      </strong>{" "}
                      Missing: {report.evidence.securityHeaders.missingHeaders.join(", ") || "None"}
                    </div>
                    <div>
                      <strong>JSON-LD Schema:</strong>{" "}
                      {report.evidence.structuredData.validJsonBlocks}/
                      {report.evidence.structuredData.totalBlocks} valid (
                      {report.evidence.structuredData.detectedTypes.join(", ") || "None"})
                    </div>
                    <div>
                      <strong>Social & Favicon:</strong> OG Image:{" "}
                      {report.evidence.seo.ogImageUrl ?? "Missing"} · Twitter:{" "}
                      {report.evidence.seo.twitterCard ?? "Missing"} · Favicon:{" "}
                      {report.evidence.seo.faviconUrl ? "Present" : "Missing"}
                    </div>
                    <div>
                      <strong>AEO / GEO Intelligence:</strong> {report.evidence.aeo.score}/100
                      (Grade {report.evidence.aeo.grade}) · /llms.txt:{" "}
                      {report.evidence.aeo.llmsTxt.status} · AI Crawler Posture:{" "}
                      {report.evidence.aeo.aiCrawlerPosture}
                    </div>
                    <div>
                      <strong>Conversion Intelligence:</strong>{" "}
                      {report.evidence.conversionIntel.score}/100 · Hero CTAs:{" "}
                      {report.evidence.conversionIntel.ctaPlacement.aboveFoldOrHeroCtaCount} ·
                      WhatsApp/Tel: {report.evidence.conversionIntel.channels.whatsappLinksCount}/
                      {report.evidence.conversionIntel.channels.telLinksCount} · Patches:{" "}
                      {report.remediations.length} · Manual Guidance: {report.manualGuidance.length}
                    </div>
                    <div>
                      <strong>Timing &amp; Links:</strong> Origin TTFB{" "}
                      {report.evidence.performance.ttfbMs}ms · Total{" "}
                      {report.evidence.performance.totalDurationMs}ms · Sampled links{" "}
                      {report.evidence.links.sampleCheckedCount} (
                      {report.evidence.links.brokenSamples.length} broken)
                    </div>
                  </div>
                  <div className="mt-2 border-t border-slate-200 pt-2 text-[11px] text-slate-600">
                    Generated by Kavolith Group Website Audit Engine · {report.meta.fetchedAt} ·{" "}
                    {report.evidence.structuredData.richResultDisclaimer}
                  </div>
                </div>

                {/* 5. Optional Lead Capture / Consultation Follow-Up (Never mandatory) */}
                <div className="rounded-2xl border border-[#38bdf8]/35 bg-[#090d16]/90 p-6 sm:p-8 lg:p-10 print:hidden">
                  <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
                    <div>
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#38bdf8]">
                        OPTIONAL ARCHITECTURE FOLLOW-UP
                      </span>
                      <h2 className="mt-3 font-display text-2xl font-semibold text-white sm:text-3xl">
                        Want an engineer to walk through these findings with your team?
                      </h2>
                      <p className="mt-3 text-sm leading-7 text-slate-300">
                        Your full report above is unblocked. If you want deeper technical
                        remediation, conversion flow engineering, or CRM/CogniLeads integration
                        scoping, submit the pre-populated summary or book directly.
                      </p>
                      <div className="mt-6 flex flex-wrap gap-3">
                        <a
                          href={CONSULTATION_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-4 text-xs font-semibold text-white hover:bg-white/10"
                        >
                          Book Calendar Slot <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                        <Link
                          to="/contact"
                          className="inline-flex min-h-11 items-center gap-2 text-xs font-medium text-[#5EEAD4] hover:underline"
                        >
                          Open Standalone Contact Page{" "}
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>

                    <ConsultationForm
                      key={report.meta.fetchedAt}
                      idPrefix="audit-followup"
                      defaultCompany={report.meta.hostname}
                      defaultMessage={reviewDefaultMessage}
                      submitLabel="Request Detailed Audit Review"
                    />
                  </div>
                </div>
              </div>
            </section>
          )}
        </main>

        <div className="print:hidden">
          <SiteFooter />
        </div>
      </div>
    </Translate>
  );
}

function EvidenceRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-white/10 bg-black/40 p-3">
      <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">{label}</div>
      <div className="mt-1 break-words font-mono text-xs text-white">{value}</div>
    </div>
  );
}

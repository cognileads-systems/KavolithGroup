import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, Clock, Globe, ShieldCheck, Wrench } from "lucide-react";
import { useState } from "react";
import { ContinuousNeuralAtmosphere } from "@/components/site/continuous-neural-atmosphere";
import { SiteNav } from "@/components/site/site-nav";
import { SiteFooter } from "@/components/site/site-footer";
import { PageHero } from "@/components/site/page-hero";
import {
  FlipRevealGrid,
  FlipRevealItem,
  HorizontalStoryBand,
} from "@/components/site/horizontal-story";
import { TOOLS_CATALOG } from "@/components/site/tools-catalog";
import { Translate } from "@/i18n";

export const Route = createFileRoute("/tools/")({
  component: ToolsHubPage,
  head: () => ({
    meta: [
      {
        title: "Tools | Kavolith Group — Business & Web Intelligence Diagnostics",
      },
      {
        name: "description",
        content:
          "Run Kavolith Group's live Website Audit Engine for technical SEO, performance, accessibility, and conversion diagnostics, and explore upcoming readiness tools.",
      },
      {
        property: "og:title",
        content: "Kavolith Tools | Website Audit Engine & Business Diagnostics",
      },
      {
        property: "og:description",
        content:
          "Interactive diagnostic utilities built with deterministic inspection, SSRF protection, and structured business recommendations.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://kavolith.com/tools" },
      { name: "twitter:title", content: "Kavolith Tools | Web & Systems Diagnostics" },
      {
        name: "twitter:description",
        content: "Live Website Audit Engine and upcoming readiness tools from Kavolith Group.",
      },
    ],
    links: [{ rel: "canonical", href: "https://kavolith.com/tools" }],
  }),
});

function ToolsHubPage() {
  const [quickUrl, setQuickUrl] = useState("");
  const navigate = useNavigate();

  function handleQuickLaunch(e: React.FormEvent) {
    e.preventDefault();
    const cleaned = quickUrl.trim();
    if (!cleaned) {
      navigate({ to: "/tools/website-audit" });
      return;
    }
    navigate({ to: "/tools/website-audit", search: { url: cleaned } });
  }

  return (
    <Translate>
      <div className="relative min-h-screen text-foreground selection:bg-[#38bdf8]/20 selection:text-white">
        <ContinuousNeuralAtmosphere variant="concept" />
        <SiteNav />

        <main id="main-content" className="relative z-10">
          <PageHero
            eyebrow="KAVOLITH TOOLS HUB · DIAGNOSTICS & ASSESSMENTS"
            title="Practical diagnostics before engineering commitments."
            highlightWord="Practical diagnostics"
            description="Launch Kavolith’s live Website Audit Engine to inspect real HTML, metadata, accessibility, link health, and conversion readiness—or preview upcoming diagnostic modules."
            breadcrumbs={[{ label: "Home", href: "/" }, { label: "Tools" }]}
            primaryAction={{ label: "Open Website Audit Engine", href: "/tools/website-audit" }}
            secondaryAction={{ label: "View Tool Directory", href: "#tools-directory" }}
            transparentBg
          />

          {/* Flagship Operational Tool Spotlight */}
          <HorizontalStoryBand
            direction="ltr"
            trackLabel="LIVE DIAGNOSTIC ENGINE · WEBSITE AUDIT 01 →"
            accent="#38BDF8"
          >
            <section className="border-b border-white/10 bg-[#090d16]/70 py-16 sm:py-20">
              <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
                <div className="grid gap-8 rounded-2xl border border-[#38bdf8]/35 bg-[#0a101e]/94 p-6 shadow-2xl sm:p-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:p-10">
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="inline-flex items-center gap-2 rounded-full border border-[#5EEAD4]/35 bg-[#5EEAD4]/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#5EEAD4]">
                        <span className="h-2 w-2 rounded-full bg-[#5EEAD4] animate-pulse" />
                        OPERATIONAL · REAL SERVER INSPECTION
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                        NO SIGNUP REQUIRED
                      </span>
                    </div>

                    <h2 className="mt-4 font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                      Website Audit Engine
                    </h2>
                    <p className="mt-3 text-sm leading-7 text-slate-300">
                      Submit any public website URL. Kavolith’s backend safely resolves DNS,
                      verifies public IP boundaries, retrieves initial HTML without executing
                      third-party scripts, and builds a transparent weighted diagnostic report.
                    </p>

                    <form
                      onSubmit={handleQuickLaunch}
                      className="mt-6 flex flex-col gap-3 sm:flex-row"
                    >
                      <label htmlFor="hub-audit-url" className="sr-only">
                        Website URL to audit
                      </label>
                      <input
                        id="hub-audit-url"
                        type="text"
                        value={quickUrl}
                        onChange={(e) => setQuickUrl(e.target.value)}
                        placeholder="https://yourcompany.com"
                        className="min-h-12 flex-1 rounded-lg border border-white/15 bg-black/50 px-4 text-sm text-white placeholder:text-slate-500 focus:border-[#38bdf8] focus:outline-none focus:ring-1 focus:ring-[#38bdf8]"
                      />
                      <button
                        type="submit"
                        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#38bdf8] px-6 text-sm font-semibold text-[#090d16] transition-colors hover:bg-[#7dd3fc] cursor-pointer"
                      >
                        <span>Run Audit</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </form>
                  </div>

                  <div className="rounded-xl border border-white/10 bg-black/45 p-5 sm:p-6">
                    <div className="flex items-center justify-between border-b border-white/10 pb-3 font-mono text-[11px] uppercase tracking-wider text-[#7dd3fc]">
                      <span>INSPECTION & SECURITY GUARANTEES</span>
                      <ShieldCheck className="h-4 w-4 text-[#5EEAD4]" aria-hidden="true" />
                    </div>
                    <ul className="mt-4 space-y-2.5 text-xs text-slate-300">
                      <li className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#5EEAD4]" />
                        SSRF-protected DNS & per-redirect IP validation (loopback/private blocked)
                      </li>
                      <li className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#5EEAD4]" />
                        Strict 10s request timeout & 1.5 MB streaming payload cap
                      </li>
                      <li className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#5EEAD4]" />
                        SEO, H1 hierarchy, image alt, viewport, sample links & conversion checks
                      </li>
                      <li className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#5EEAD4]" />
                        Full unblocked report immediately — optional consultation follow-up
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </section>
          </HorizontalStoryBand>

          {/* Complete 6-Tool Architecture Roadmap */}
          <HorizontalStoryBand
            direction="rtl"
            trackLabel="← TOOLS PLATFORM ARCHITECTURE · LIVE & UPCOMING MODULES"
            accent="#5EEAD4"
          >
            <section id="tools-directory" className="scroll-mt-24 py-16 sm:py-24">
              <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.26em] text-[#5EEAD4]">
                      DIAGNOSTIC DIRECTORY · 6 MODULES
                    </p>
                    <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                      Operational tool & upcoming assessment suite.
                    </h2>
                  </div>
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-mono text-[11px] text-slate-300">
                    <Wrench className="h-3.5 w-3.5 text-[#38bdf8]" aria-hidden="true" />1 Live · 5
                    Upcoming Modules
                  </span>
                </div>

                <FlipRevealGrid className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {TOOLS_CATALOG.map((tool, idx) => {
                    const isLive = tool.status === "live";
                    return (
                      <FlipRevealItem key={tool.id} index={idx}>
                        <article
                          className={`flex h-full flex-col justify-between rounded-2xl border p-6 transition-colors ${
                            isLive
                              ? "border-[#38bdf8]/45 bg-[#0a1224]/95 shadow-[0_16px_38px_-18px_rgba(56,189,248,0.45)]"
                              : "border-white/10 bg-[#0a101e]/90"
                          }`}
                        >
                          <div>
                            <div className="flex items-center justify-between gap-2">
                              <span
                                className="font-mono text-[11px] font-semibold uppercase tracking-wider"
                                style={{ color: tool.accent }}
                              >
                                TOOL {tool.number}
                              </span>
                              {isLive ? (
                                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#5EEAD4]/40 bg-[#5EEAD4]/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase text-[#5EEAD4]">
                                  <Globe className="h-3 w-3" aria-hidden="true" />
                                  Live
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 font-mono text-[10px] uppercase text-slate-400">
                                  <Clock className="h-3 w-3" aria-hidden="true" />
                                  Upcoming
                                </span>
                              )}
                            </div>

                            <h3 className="mt-4 font-display text-xl font-semibold text-white">
                              {tool.name}
                            </h3>
                            <p
                              className="mt-1 font-mono text-[11px]"
                              style={{ color: tool.accent }}
                            >
                              {tool.category}
                            </p>
                            <p className="mt-3 text-xs leading-6 text-slate-300">{tool.summary}</p>

                            <ul className="mt-4 space-y-1.5 border-t border-white/10 pt-3">
                              {tool.capabilities.map((cap) => (
                                <li
                                  key={cap}
                                  className="flex items-center gap-2 text-xs text-slate-400"
                                >
                                  <span
                                    className="h-1.5 w-1.5 rounded-full"
                                    style={{ backgroundColor: tool.accent }}
                                  />
                                  <span>{cap}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="mt-6">
                            {isLive && tool.route ? (
                              <Link
                                to={tool.route}
                                className="inline-flex min-h-10 w-full items-center justify-between rounded-lg bg-[#38bdf8] px-4 text-xs font-semibold text-[#090d16] transition-colors hover:bg-[#7dd3fc]"
                              >
                                <span>Launch Website Audit</span>
                                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                              </Link>
                            ) : (
                              <Link
                                to="/contact"
                                className="inline-flex min-h-10 w-full items-center justify-between rounded-lg border border-white/15 bg-white/5 px-4 text-xs font-medium text-slate-300 transition-colors hover:border-white/30 hover:text-white"
                              >
                                <span>Request Custom Scoping</span>
                                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                              </Link>
                            )}
                          </div>
                        </article>
                      </FlipRevealItem>
                    );
                  })}
                </FlipRevealGrid>
              </div>
            </section>
          </HorizontalStoryBand>
        </main>

        <SiteFooter />
      </div>
    </Translate>
  );
}

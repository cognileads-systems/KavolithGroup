import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, CheckCircle2, Layers, Network, ShieldCheck } from "lucide-react";
import { ContinuousNeuralAtmosphere } from "@/components/site/continuous-neural-atmosphere";
import { SiteNav, CONSULTATION_URL } from "@/components/site/site-nav";
import { SiteFooter } from "@/components/site/site-footer";
import { PageHero } from "@/components/site/page-hero";
import { DivisionTransformationSection } from "@/components/site/division-storyboards";
import {
  FlipRevealGrid,
  FlipRevealItem,
  HorizontalStoryBand,
} from "@/components/site/horizontal-story";
import { Translate } from "@/i18n";

export const Route = createFileRoute("/kavolith")({
  component: KavolithDivisionPage,
  head: () => ({
    meta: [
      {
        title: "Kavolith | Business Development & Enterprise Systems Transformation",
      },
      {
        name: "description",
        content:
          "Division 01 of Kavolith Group: diagnose fragmented silos, architect cohesive data spines, align workflows, and establish executive operational governance.",
      },
      {
        property: "og:title",
        content: "Kavolith | Business Architecture & Systems Transformation",
      },
      {
        property: "og:description",
        content:
          "Replace fragmented departmental islands with an authoritative corporate operating spine.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://kavolith.com/kavolith" },
      {
        name: "twitter:title",
        content: "Kavolith | Business Development & Systems Transformation",
      },
      {
        name: "twitter:description",
        content:
          "Systems topology design, process re-engineering, and unified operational governance.",
      },
    ],
    links: [{ rel: "canonical", href: "https://kavolith.com/kavolith" }],
  }),
});

const ARCHITECTURE_PILLARS = [
  {
    code: "01 · AUDIT",
    title: "Cross-System Discovery",
    body: "Trace how orders, leads, invoices, and approvals actually travel across CRM, spreadsheets, email, and ERP before prescribing changes.",
    accent: "#A78BFA",
  },
  {
    code: "02 · SPINE",
    title: "Authoritative Data Model",
    body: "Establish canonical customer, contract, and workflow schemas so every team operates from consistent records instead of reconciling duplicates.",
    accent: "#38BDF8",
  },
  {
    code: "03 · GOVERNANCE",
    title: "Decision Boundaries & Telemetry",
    body: "Define explicit ownership, sign-off gates, SLA visibility, and exception escalation paths across departments.",
    accent: "#5EEAD4",
  },
  {
    code: "04 · ROADMAP",
    title: "Phased Systems Rollout",
    body: "Translate architecture directly into sequenced builds delivered across Kavolith Automation, Kavolith Intelligence, and CogniLeads OS.",
    accent: "#818CF8",
  },
];

function KavolithDivisionPage() {
  return (
    <Translate>
      <div className="relative min-h-screen text-foreground selection:bg-[#A78BFA]/25 selection:text-white">
        <ContinuousNeuralAtmosphere variant="concept" />
        <SiteNav />

        <main id="main-content" className="relative z-10">
          <PageHero
            eyebrow="DIVISION 01 · BUSINESS DEVELOPMENT & TRANSFORMATION"
            title="Diagnose operating friction. Engineer one connected corporate spine."
            highlightWord="corporate spine"
            description="Kavolith maps disconnected departments, legacy tools, and manual handoffs—transforming business complexity into an intentional operating architecture ready for automation and enterprise AI."
            breadcrumbs={[
              { label: "Home", href: "/" },
              { label: "Services", href: "/services" },
              { label: "Kavolith" },
            ]}
            primaryAction={{
              label: "Schedule Transformation Audit",
              href: "/contact?division=kavolith",
            }}
            secondaryAction={{
              label: "Inspect System Topology",
              href: "#architecture-model",
            }}
            transparentBg
          />

          {/* Interactive Transformation Architecture Demo Reused */}
          <div id="architecture-model">
            <HorizontalStoryBand
              direction="ltr"
              trackLabel="DIVISION 01 · INTERACTIVE TRANSFORMATION BLUEPRINT →"
              accent="#A78BFA"
            >
              <DivisionTransformationSection />
            </HorizontalStoryBand>
          </div>

          {/* 4-Stage Engineering Sequence with Sequential 3D Flips */}
          <HorizontalStoryBand
            direction="rtl"
            trackLabel="← ARCHITECTURAL ENGAGEMENT LIFECYCLE"
            accent="#5EEAD4"
          >
            <section className="border-t border-white/10 bg-[#090d16]/55 py-20 lg:py-24">
              <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
                <div className="max-w-2xl">
                  <p className="font-mono text-xs uppercase tracking-[0.26em] text-[#A78BFA]">
                    TRANSFORMATION METHODOLOGY
                  </p>
                  <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                    From organizational diagnosis to executable systems roadmap.
                  </h2>
                </div>

                <FlipRevealGrid className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  {ARCHITECTURE_PILLARS.map((item, idx) => (
                    <FlipRevealItem key={item.code} index={idx}>
                      <article className="h-full rounded-xl border border-white/10 bg-[#0a101e]/94 p-6">
                        <span
                          className="font-mono text-xs font-semibold tracking-wider"
                          style={{ color: item.accent }}
                        >
                          {item.code}
                        </span>
                        <h3 className="mt-4 font-display text-lg font-semibold text-white">
                          {item.title}
                        </h3>
                        <p className="mt-3 text-xs leading-6 text-slate-300 sm:text-sm">
                          {item.body}
                        </p>
                      </article>
                    </FlipRevealItem>
                  ))}
                </FlipRevealGrid>

                {/* Architectural Deliverables Strip */}
                <div className="mt-12 grid gap-6 rounded-2xl border border-[#A78BFA]/25 bg-[#0a101e]/92 p-6 sm:p-8 lg:grid-cols-3">
                  <div className="flex items-start gap-3">
                    <Layers className="mt-0.5 h-5 w-5 shrink-0 text-[#A78BFA]" />
                    <div>
                      <h3 className="font-display text-base font-semibold text-white">
                        System Topology & Stack Map
                      </h3>
                      <p className="mt-1.5 text-xs leading-6 text-slate-300">
                        Clear boundary map of CRM, ERP, billing, knowledge bases, and manual
                        touchpoints.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Network className="mt-0.5 h-5 w-5 shrink-0 text-[#38BDF8]" />
                    <div>
                      <h3 className="font-display text-base font-semibold text-white">
                        De-Risked Execution Blueprint
                      </h3>
                      <p className="mt-1.5 text-xs leading-6 text-slate-300">
                        Prioritized integration and AI automation sequence ranked by operational
                        bottleneck impact.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#5EEAD4]" />
                    <div>
                      <h3 className="font-display text-base font-semibold text-white">
                        Executive Governance Gates
                      </h3>
                      <p className="mt-1.5 text-xs leading-6 text-slate-300">
                        Clear sign-off thresholds, rollback safeguards, and division handoff
                        contracts.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </HorizontalStoryBand>

          {/* Downstream Divisions Routing + Conversion CTA */}
          <section className="border-t border-white/10 bg-[#090d16]/75 py-20 lg:py-24">
            <div className="mx-auto max-w-5xl px-5 sm:px-8 lg:px-12">
              <div className="rounded-2xl border border-[#A78BFA]/30 bg-gradient-to-br from-[#0f172a]/90 to-[#090d16] p-8 sm:p-10">
                <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                  <div className="max-w-xl">
                    <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#A78BFA]">
                      <CheckCircle2 className="h-4 w-4" /> Blueprint to Execution
                    </span>
                    <h2 className="mt-3 font-display text-2xl font-semibold text-white sm:text-3xl">
                      Ready to diagnose and redesign your operational architecture?
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-slate-300">
                      Book an architectural assessment or route directly into Automation, Enterprise
                      AI Workforce, or CogniLeads Revenue Intelligence.
                    </p>
                  </div>
                  <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
                    <a
                      href={CONSULTATION_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#A78BFA] px-5 text-xs font-semibold text-slate-950 hover:opacity-90"
                    >
                      Book Strategy Call <ArrowUpRight className="h-4 w-4" />
                    </a>
                    <Link
                      to="/contact"
                      search={{ division: "kavolith" }}
                      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/5 px-5 text-xs font-semibold text-white hover:bg-white/10"
                    >
                      Submit Transformation Brief <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>

                <div className="mt-8 grid gap-3 border-t border-white/10 pt-6 sm:grid-cols-3">
                  <Link
                    to="/kavolith-automation"
                    className="rounded-lg border border-white/10 bg-black/30 p-3.5 text-xs transition-colors hover:border-[#5EEAD4]/50"
                  >
                    <div className="font-mono text-[10px] text-[#5EEAD4]">DIVISION 02</div>
                    <div className="mt-1 font-semibold text-white">Kavolith Automation →</div>
                  </Link>
                  <Link
                    to="/kavolith-intelligence"
                    className="rounded-lg border border-white/10 bg-black/30 p-3.5 text-xs transition-colors hover:border-[#38bdf8]/50"
                  >
                    <div className="font-mono text-[10px] text-[#38bdf8]">DIVISION 03</div>
                    <div className="mt-1 font-semibold text-white">Kavolith Intelligence →</div>
                  </Link>
                  <Link
                    to="/cognileads-os"
                    className="rounded-lg border border-white/10 bg-black/30 p-3.5 text-xs transition-colors hover:border-[#818cf8]/50"
                  >
                    <div className="font-mono text-[10px] text-[#818cf8]">DIVISION 04</div>
                    <div className="mt-1 font-semibold text-white">CogniLeads OS →</div>
                  </Link>
                </div>
              </div>
            </div>
          </section>
        </main>

        <SiteFooter />
      </div>
    </Translate>
  );
}

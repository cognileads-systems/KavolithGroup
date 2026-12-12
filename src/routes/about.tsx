import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { ContinuousNeuralAtmosphere } from "@/components/site/continuous-neural-atmosphere";
import { SiteNav, CONSULTATION_URL } from "@/components/site/site-nav";
import { SiteFooter } from "@/components/site/site-footer";
import { PageHero } from "@/components/site/page-hero";
import { KavolithLab, ProjectShowcase } from "@/components/site/homepage-products";
import {
  FlipRevealGrid,
  FlipRevealItem,
  HorizontalStoryBand,
} from "@/components/site/horizontal-story";
import { StoryLightboxTrigger } from "@/components/site/story-lightbox-trigger";
import { Translate } from "@/i18n";

export const Route = createFileRoute("/about")({
  component: AboutPage,
  head: () => ({
    meta: [
      {
        title: "About Kavolith Group | Systems Engineering Philosophy & Architecture",
      },
      {
        name: "description",
        content:
          "How Kavolith Group diagnoses operational complexity and engineers connected business transformation, automation, AI workforce, and revenue intelligence systems.",
      },
      {
        property: "og:title",
        content: "About Kavolith Group | Systems Engineering Philosophy",
      },
      {
        property: "og:description",
        content:
          "Four specialized divisions built on systems thinking, deterministic integration engineering, and governed enterprise intelligence.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://kavolith.com/about" },
      { name: "twitter:title", content: "About Kavolith Group | Systems Engineering Philosophy" },
      {
        name: "twitter:description",
        content:
          "Systems thinking, workflow engineering, governed AI employees, and connected business architecture.",
      },
    ],
    links: [{ rel: "canonical", href: "https://kavolith.com/about" }],
  }),
});

const PRINCIPLES = [
  {
    num: "01",
    title: "Diagnose Before Specifying",
    detail:
      "Software fails when layered over broken handoffs. Every engagement starts by auditing actual data flows, bottlenecks, and decision ownership.",
    accent: "#38BDF8",
  },
  {
    num: "02",
    title: "Deterministic Infrastructure",
    detail:
      "We prefer strict schemas, idempotent API pipelines, and observable queues over brittle point-to-point scripts that fail silently.",
    accent: "#5EEAD4",
  },
  {
    num: "03",
    title: "Governed AI Boundaries",
    detail:
      "Digital employees operate inside defined roles, permission ceilings, and verifiable human review gates—never autonomous guesswork.",
    accent: "#A78BFA",
  },
  {
    num: "04",
    title: "Commercial Accountability",
    detail:
      "Every architectural choice is anchored in clarity, operational visibility, faster lead execution, and measurable capacity recovery.",
    accent: "#818CF8",
  },
];

const ECOSYSTEM_DIVISIONS = [
  {
    code: "DIVISION 01",
    name: "Kavolith",
    role: "Business Development & Transformation",
    href: "/kavolith",
    summary: "Corporate system topology, process re-engineering, and executive decision spines.",
    accent: "#A78BFA",
  },
  {
    code: "DIVISION 02",
    name: "Kavolith Automation",
    role: "Workflows & API Infrastructure",
    href: "/kavolith-automation",
    summary: "Event-driven integration pipelines connecting CRM, ERP, databases, and webhooks.",
    accent: "#5EEAD4",
  },
  {
    code: "DIVISION 03",
    name: "Kavolith Intelligence",
    role: "Enterprise AI Workforce",
    href: "/kavolith-intelligence",
    summary: "Role-bound digital employees with grounded business context and human escalation.",
    accent: "#38BDF8",
  },
  {
    code: "DIVISION 04",
    name: "CogniLeads OS",
    role: "Autonomous Revenue Intelligence",
    href: "/cognileads-os",
    summary: "Signal ingestion, enrichment, UDSC qualification, and commercial decision handovers.",
    accent: "#818CF8",
  },
];

function AboutPage() {
  return (
    <Translate>
      <div className="relative min-h-screen text-foreground selection:bg-[#38bdf8]/20 selection:text-white">
        <ContinuousNeuralAtmosphere variant="concept" />
        <SiteNav />

        <main id="main-content" className="relative z-10">
          <PageHero
            eyebrow="ABOUT KAVOLITH GROUP · SYSTEMS ARCHITECTURE"
            title="Systems thinking before software."
            highlightWord="Systems thinking"
            description="Kavolith Group brings business transformation, workflow engineering, enterprise AI workforce, and revenue intelligence into one cohesive architecture—built around how operations actually run."
            breadcrumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
            primaryAction={{ label: "Explore Services", href: "/services" }}
            secondaryAction={{ label: "Our Operating Principles", href: "#about-principles" }}
            transparentBg
          />

          {/* Founder Story & Executive Thesis */}
          <section className="border-b border-white/10 bg-[#090d16]/70 py-16 sm:py-24">
            <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-16 lg:px-12">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.26em] text-[#7dd3fc]">
                  THE KAVOLITH THESIS
                </p>
                <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                  Complexity shrinks when every operational piece shares the same blueprint.
                </h2>
                <div className="mt-6">
                  <StoryLightboxTrigger />
                </div>
              </div>
              <div className="border-l border-[#38bdf8]/50 pl-6 sm:pl-10 space-y-5 text-sm leading-7 text-slate-300 sm:text-base">
                <p className="font-serif text-2xl leading-relaxed text-white">
                  Businesses rarely stall from a lack of tools. They stall because data, workflow
                  logic, and human judgement sit inside isolated islands.
                </p>
                <p>
                  Instead of selling standalone software widgets or prompting shortcuts, Kavolith
                  engineers durable operating spines—connecting commercial intake, internal process
                  coordination, controlled AI execution, and executive visibility.
                </p>
                <ul className="space-y-2.5 pt-2 text-xs text-slate-200 sm:text-sm">
                  <li className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 text-[#5EEAD4]" aria-hidden="true" />
                    End-to-end systems diagnosis across people, processes, and software stacks
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check className="h-4 w-4 text-[#5EEAD4]" aria-hidden="true" />
                    Four focused engineering divisions operating under one architectural standard
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Horizontal Band 1: Engineering Principles + Sequential 3D Cards */}
          <HorizontalStoryBand
            direction="ltr"
            trackLabel="ENGINEERING DISCIPLINE · FOUR OPERATING TENETS →"
            accent="#38BDF8"
          >
            <section id="about-principles" className="border-b border-white/10 py-20 lg:py-24">
              <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
                <div className="max-w-2xl">
                  <p className="font-mono text-xs uppercase tracking-[0.26em] text-[#38bdf8]">
                    OPERATING PRINCIPLES
                  </p>
                  <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                    Built for maintainability, clarity, and controlled execution.
                  </h2>
                </div>

                <FlipRevealGrid className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  {PRINCIPLES.map((item, idx) => (
                    <FlipRevealItem key={item.num} index={idx}>
                      <article className="h-full rounded-xl border border-white/10 bg-[#0a101e]/92 p-6 sm:p-7">
                        <span
                          className="font-mono text-xs font-semibold tracking-wider"
                          style={{ color: item.accent }}
                        >
                          TENET {item.num}
                        </span>
                        <h3 className="mt-5 font-display text-lg font-semibold text-white">
                          {item.title}
                        </h3>
                        <p className="mt-3 text-xs leading-6 text-slate-300 sm:text-sm">
                          {item.detail}
                        </p>
                      </article>
                    </FlipRevealItem>
                  ))}
                </FlipRevealGrid>
              </div>
            </section>
          </HorizontalStoryBand>

          {/* Horizontal Band 2: Ecosystem Connections + Division Destinations */}
          <HorizontalStoryBand
            direction="rtl"
            trackLabel="← KAVOLITH ECOSYSTEM · FOUR CONNECTED DIVISIONS"
            accent="#5EEAD4"
          >
            <section className="border-b border-white/10 bg-[#090d16]/55 py-20 lg:py-24">
              <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.26em] text-[#5EEAD4]">
                      ORGANISATIONAL ARCHITECTURE
                    </p>
                    <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                      Four specialized divisions. One shared system model.
                    </h2>
                  </div>
                  <Link
                    to="/services"
                    className="inline-flex min-h-10 items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#5EEAD4] hover:underline"
                  >
                    Compare in Services Selector <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>

                <FlipRevealGrid className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  {ECOSYSTEM_DIVISIONS.map((div, idx) => (
                    <FlipRevealItem key={div.code} index={idx}>
                      <Link
                        to={div.href}
                        className="group flex h-full flex-col justify-between rounded-xl border border-white/12 bg-[#0b1222]/90 p-6 transition-colors hover:border-white/35"
                      >
                        <div>
                          <div
                            className="font-mono text-[11px] font-semibold uppercase tracking-wider"
                            style={{ color: div.accent }}
                          >
                            {div.code}
                          </div>
                          <h3 className="mt-3 font-display text-xl font-semibold text-white">
                            {div.name}
                          </h3>
                          <p className="mt-1 text-xs font-medium text-slate-400">{div.role}</p>
                          <p className="mt-4 text-xs leading-6 text-slate-300">{div.summary}</p>
                        </div>
                        <span
                          className="mt-6 inline-flex items-center gap-1.5 font-mono text-xs font-semibold"
                          style={{ color: div.accent }}
                        >
                          Open division{" "}
                          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                        </span>
                      </Link>
                    </FlipRevealItem>
                  ))}
                </FlipRevealGrid>
              </div>
            </section>
          </HorizontalStoryBand>

          {/* Reuse existing proof & lab explorations */}
          <ProjectShowcase />
          <KavolithLab />

          {/* Final CTA */}
          <section className="border-t border-white/10 bg-[#090d16]/75 py-20 lg:py-24">
            <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
              <p className="font-mono text-xs uppercase tracking-[0.26em] text-[#7dd3fc]">
                NEXT STEP
              </p>
              <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Bring us an architectural challenge worth solving cleanly.
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
                Whether you need unified systems strategy, resilient integrations, or AI workforce
                engineering, every engagement begins with structured diagnosis.
              </p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <a
                  href={CONSULTATION_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#38bdf8] px-6 text-sm font-semibold text-[#090d16] hover:bg-[#7dd3fc]"
                >
                  Book a consultation <ArrowUpRight className="h-4 w-4" />
                </a>
                <Link
                  to="/contact"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/5 px-6 text-sm font-semibold text-white hover:bg-white/10"
                >
                  Send written enquiry <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </section>
        </main>

        <SiteFooter />
      </div>
    </Translate>
  );
}

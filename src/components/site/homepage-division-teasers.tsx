import { Link } from "@tanstack/react-router";
import { ArrowRight, Bot, Compass, Layers, ShieldAlert, TrendingUp, Workflow } from "lucide-react";
import { FlipRevealGrid, FlipRevealItem } from "@/components/site/horizontal-story";
import { Translate } from "@/i18n";

interface DivisionTeaser {
  code: string;
  name: string;
  tagline: string;
  problem: string;
  outcome: string;
  href: "/kavolith" | "/kavolith-automation" | "/kavolith-intelligence" | "/cognileads-os";
  cta: string;
  accent: string;
  icon: "layers" | "workflow" | "bot" | "trending";
  highlights: string[];
}

const DIVISION_TEASERS: DivisionTeaser[] = [
  {
    code: "DIVISION 01",
    name: "Kavolith",
    tagline: "Business Architecture & Transformation",
    problem: "Fragmented departments, spreadsheets, and unclear ownership across core workflows.",
    outcome: "Unified corporate data spine, system topology map, and executive governance gates.",
    href: "/kavolith",
    cta: "Explore Kavolith",
    accent: "#A78BFA",
    icon: "layers",
    highlights: ["Operating Spine Design", "Cross-System Governance"],
  },
  {
    code: "DIVISION 02",
    name: "Kavolith Automation",
    tagline: "Workflow Automation & API Infrastructure",
    problem:
      "Manual copy-paste handoffs and silent failures inside brittle point-to-point webhooks.",
    outcome: "Deterministic, schema-validated pipelines connecting CRM, ERP, and billing systems.",
    href: "/kavolith-automation",
    cta: "Explore Automation",
    accent: "#5EEAD4",
    icon: "workflow",
    highlights: ["Idempotent API Sync", "Exception & Retry Queues"],
  },
  {
    code: "DIVISION 03",
    name: "Kavolith Intelligence",
    tagline: "Enterprise AI Workforce & Digital Employees",
    problem: "Inbound inquiry lag and repetitive triage saturating high-value operational staff.",
    outcome:
      "Role-bound AI reception and operations assistants governed by mandatory human escalation.",
    href: "/kavolith-intelligence",
    cta: "Explore Intelligence",
    accent: "#38BDF8",
    icon: "bot",
    highlights: ["AI Business Receptionist", "Human Sign-Off Gates"],
  },
  {
    code: "DIVISION 04",
    name: "CogniLeads OS",
    tagline: "Autonomous Revenue Intelligence",
    problem:
      "High-intent buyer signals buried in form inboxes without enrichment or prioritisation.",
    outcome: "Structured signal enrichment, UDSC qualification, and commercial decision briefings.",
    href: "/cognileads-os",
    cta: "Explore CogniLeads OS",
    accent: "#818CF8",
    icon: "trending",
    highlights: ["Intent & UDSC Scoring", "Sales Decision Handover"],
  },
];

function DivisionIcon({ icon, color }: { icon: DivisionTeaser["icon"]; color: string }) {
  const props = { className: "h-5 w-5", style: { color }, "aria-hidden": true as const };
  if (icon === "layers") return <Layers {...props} />;
  if (icon === "workflow") return <Workflow {...props} />;
  if (icon === "bot") return <Bot {...props} />;
  return <TrendingUp {...props} />;
}

export function HomepagePerspectiveBand() {
  return (
    <Translate>
      <section
        aria-label="Kavolith executive summary"
        className="border-b border-white/10 bg-[#090d16]/75"
      >
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-14 sm:px-8 sm:py-16 lg:grid-cols-[0.72fr_1.28fr] lg:items-end lg:gap-16 lg:px-12 lg:py-20">
          <div>
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.25em] text-[#7dd3fc]">
              01 · Systems Architecture
            </p>
            <h2 className="mt-4 font-display text-3xl leading-tight tracking-[-0.03em] text-white sm:text-4xl">
              Four specialised divisions. One connected operating model.
            </h2>
          </div>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between lg:gap-8">
            <p className="max-w-xl text-sm leading-7 text-[#b2afbd] sm:text-base">
              Explore each division architecture individually, compare how they connect inside our
              Orbital Command Core, or start directly with operational diagnosis.
            </p>
            <div className="flex shrink-0 flex-wrap gap-3">
              <Link
                to="/services"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#5EEAD4] px-4 text-xs font-semibold text-slate-950 transition-opacity hover:opacity-90"
              >
                <span>Explore Services</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                to="/about"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-4 text-xs font-semibold text-white transition-colors hover:border-[#38bdf8]/50 hover:text-[#7dd3fc]"
              >
                <span>Engineering Philosophy</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Translate>
  );
}

export function DivisionsArchitecturalTeaser() {
  return (
    <Translate>
      <section className="border-b border-white/10 bg-[#090d16]/65 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.25em] text-[#5EEAD4]">
                SPECIALIZED DIVISIONS · DEDICATED EXPERIENCES
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
                Interactive simulations live on each division’s dedicated route.
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex min-h-11 items-center gap-2 self-start rounded-lg border border-[#5EEAD4]/40 bg-[#5EEAD4]/10 px-5 text-xs font-semibold text-[#5EEAD4] transition-colors hover:bg-[#5EEAD4]/20"
            >
              <span>Open Orbital Division Selector</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <FlipRevealGrid className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {DIVISION_TEASERS.map((div, idx) => (
              <FlipRevealItem key={div.code} index={idx}>
                <article
                  className="group flex h-full flex-col justify-between rounded-2xl border border-white/12 bg-[#0a101e]/94 p-6 transition-colors hover:border-white/30"
                  style={{
                    boxShadow: `0 16px 36px -22px ${div.accent}55`,
                  }}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="font-mono text-[11px] font-semibold uppercase tracking-wider"
                        style={{ color: div.accent }}
                      >
                        {div.code}
                      </span>
                      <span
                        className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5"
                        style={{ borderColor: `${div.accent}35` }}
                      >
                        <DivisionIcon icon={div.icon} color={div.accent} />
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-2xl font-semibold text-white">
                      {div.name}
                    </h3>
                    <p className="mt-1 text-xs font-medium" style={{ color: div.accent }}>
                      {div.tagline}
                    </p>

                    <div className="mt-5 space-y-3 border-t border-white/10 pt-4 text-xs leading-6">
                      <p className="text-slate-400">
                        <strong className="text-slate-200">Friction:</strong> {div.problem}
                      </p>
                      <p className="text-slate-300">
                        <strong className="text-white">System:</strong> {div.outcome}
                      </p>
                    </div>

                    <ul className="mt-4 flex flex-wrap gap-1.5">
                      {div.highlights.map((tag) => (
                        <li
                          key={tag}
                          className="rounded border border-white/10 bg-black/35 px-2 py-0.5 font-mono text-[10px] text-slate-300"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    to={div.href}
                    className="mt-6 inline-flex min-h-10 items-center justify-between rounded-lg border px-4 py-2 text-xs font-semibold transition-colors"
                    style={{
                      borderColor: `${div.accent}45`,
                      backgroundColor: `${div.accent}12`,
                      color: div.accent,
                    }}
                  >
                    <span>{div.cta}</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </article>
              </FlipRevealItem>
            ))}
          </FlipRevealGrid>
        </div>
      </section>
    </Translate>
  );
}

export function WebsiteAuditPrototypeTeaser() {
  return (
    <Translate>
      <section
        id="website-intelligence"
        aria-label="Website Intelligence prototype teaser"
        className="scroll-mt-24 border-b border-white/10 bg-[#0a1120]/70 py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid gap-8 rounded-2xl border border-[#38bdf8]/25 bg-[#090d16]/90 p-6 sm:p-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:p-10">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.25em] text-[#7dd3fc]">
                  Website Intelligence Engine
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/35 bg-amber-500/10 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-amber-300">
                  <ShieldAlert className="h-3 w-3" aria-hidden="true" />
                  Presentation Prototype · Not Live
                </span>
              </div>
              <h2 className="mt-4 font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                Turn a website inspection into structured technical and revenue next steps.
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300">
                Disclosure: Kavolith’s live external website-audit scanner is planned for a
                dedicated upcoming tools release. No external URL fetching or live site analysis
                runs on this homepage today.
              </p>
            </div>

            <div className="rounded-xl border border-white/10 bg-black/45 p-5">
              <div className="flex items-center justify-between border-b border-white/10 pb-3 font-mono text-[10px] uppercase tracking-wider text-slate-400">
                <span>PROTOTYPE FLOW SPECIFICATION</span>
                <Compass className="h-3.5 w-3.5 text-[#38bdf8]" aria-hidden="true" />
              </div>
              <div className="mt-4 grid grid-cols-2 gap-2.5 font-mono text-[11px] sm:grid-cols-3">
                {[
                  "01 URL Intake",
                  "02 Page Evidence",
                  "03 CWV & SEO",
                  "04 Friction Audit",
                  "05 UDSC Mapping",
                  "06 Action Dossier",
                ].map((step) => (
                  <div
                    key={step}
                    className="rounded border border-white/10 bg-[#0a1120]/80 px-2.5 py-2 text-slate-300"
                  >
                    {step}
                  </div>
                ))}
              </div>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  to="/tools/website-audit"
                  className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#38bdf8] px-4 text-xs font-semibold text-[#090d16] hover:bg-[#7dd3fc]"
                >
                  Open Live Website Audit <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <Link
                  to="/tools"
                  className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-white/15 px-4 text-xs font-medium text-white/85 hover:border-[#38bdf8]/50 hover:text-white"
                >
                  Tools Hub
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Translate>
  );
}

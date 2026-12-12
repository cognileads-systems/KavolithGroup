import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Calendar, Mail, ShieldCheck } from "lucide-react";
import { ContinuousNeuralAtmosphere } from "@/components/site/continuous-neural-atmosphere";
import { SiteNav, CONSULTATION_URL } from "@/components/site/site-nav";
import { SiteFooter } from "@/components/site/site-footer";
import { PageHero } from "@/components/site/page-hero";
import { ConsultationForm } from "@/components/site/consultation-form";
import { FlipRevealGrid, FlipRevealItem } from "@/components/site/horizontal-story";
import { Translate } from "@/i18n";

const DIVISION_CONTEXT: Record<string, string> = {
  kavolith:
    "Division interest: Kavolith (Business Architecture & Transformation).\n\nChallenge summary: ",
  automation:
    "Division interest: Kavolith Automation (Workflows & API Integrations).\n\nChallenge summary: ",
  intelligence:
    "Division interest: Kavolith Intelligence (Enterprise AI Workforce).\n\nChallenge summary: ",
  cognileads:
    "Division interest: CogniLeads OS (Revenue Intelligence & Intent Telemetry).\n\nChallenge summary: ",
};

export const Route = createFileRoute("/contact")({
  validateSearch: (search: Record<string, unknown>): { division?: string } =>
    typeof search.division === "string" ? { division: search.division } : {},
  component: ContactPage,
  head: () => ({
    meta: [
      {
        title: "Contact Kavolith Group | Systems Transformation & Enterprise Consultation",
      },
      {
        name: "description",
        content:
          "Start a systems engineering enquiry or book an executive strategy consultation with Kavolith Group across transformation, automation, AI workforce, and CogniLeads OS.",
      },
      {
        property: "og:title",
        content: "Contact Kavolith Group | Book a Consultation or Submit Enquiry",
      },
      {
        property: "og:description",
        content: "Tell us where your operations feel fragmented, manual, or difficult to govern.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://kavolith.com/contact" },
      { name: "twitter:title", content: "Contact Kavolith Group" },
      {
        name: "twitter:description",
        content: "Book a consultation or send a technical systems enquiry to Kavolith Group.",
      },
    ],
    links: [{ rel: "canonical", href: "https://kavolith.com/contact" }],
  }),
});

function ContactPage() {
  const { division } = Route.useSearch();
  const initialMessage = division ? (DIVISION_CONTEXT[division] ?? "") : "";

  return (
    <Translate>
      <div className="relative min-h-screen text-foreground selection:bg-[#38bdf8]/20 selection:text-white">
        <ContinuousNeuralAtmosphere variant="concept" />
        <SiteNav />

        <main id="main-content" className="relative z-10">
          <PageHero
            eyebrow="CONTACT KAVOLITH GROUP · CONSULTATION & ENQUIRY"
            title="Start with clarity around your operating problem."
            highlightWord="clarity"
            description="Share where processes are disconnected, manual, or slow to scale—or book an executive strategy call directly on our calendar."
            breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
            primaryAction={{
              label: "Book a Strategy Call",
              href: CONSULTATION_URL,
              external: true,
            }}
            secondaryAction={{
              label: "Jump to Enquiry Form",
              href: "#consultation-form",
            }}
            transparentBg
          />

          {/* Main Intake Section */}
          <section className="border-b border-white/10 bg-[#090d16]/75 py-16 sm:py-24">
            <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:px-12">
              <div className="space-y-6">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.26em] text-[#7dd3fc]">
                    DIRECT ENGAGEMENT CHANNELS
                  </p>
                  <h2 className="mt-3 font-display text-2xl font-semibold text-white sm:text-3xl">
                    Choose how you prefer to begin.
                  </h2>
                  <p className="mt-3 text-sm leading-7 text-slate-300">
                    Submissions route directly through Kavolith’s enquiry intake endpoint with
                    optional division context so the right systems architect prepares before
                    responding.
                  </p>
                </div>

                <div className="space-y-4">
                  <a
                    href={CONSULTATION_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start justify-between gap-4 rounded-xl border border-[#38bdf8]/35 bg-[#38bdf8]/8 p-5 transition-colors hover:border-[#38bdf8] hover:bg-[#38bdf8]/12"
                  >
                    <div className="flex items-start gap-3">
                      <Calendar className="mt-0.5 h-5 w-5 shrink-0 text-[#38bdf8]" />
                      <div>
                        <div className="font-display text-sm font-semibold text-white">
                          Direct Calendar Consultation
                        </div>
                        <p className="mt-1 text-xs leading-5 text-slate-300">
                          Schedule an initial operational architecture discovery call immediately.
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#38bdf8]" />
                  </a>

                  <div className="flex items-start gap-3 rounded-xl border border-white/12 bg-[#0a101e]/90 p-5">
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#5EEAD4]" />
                    <div>
                      <div className="font-display text-sm font-semibold text-white">
                        Structured Written Enquiry
                      </div>
                      <p className="mt-1 text-xs leading-5 text-slate-300">
                        Use the consultation brief on the right for async architectural review,
                        integration scope discussions, or division routing.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 rounded-xl border border-white/12 bg-[#0a101e]/90 p-5">
                    <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#A78BFA]" />
                    <div>
                      <div className="font-display text-sm font-semibold text-white">
                        Pre-scoped Division Routing
                      </div>
                      <p className="mt-1 text-xs leading-5 text-slate-300">
                        Not sure which capability applies? Explore{" "}
                        <Link
                          to="/services"
                          className="text-[#5EEAD4] underline-offset-4 hover:underline"
                        >
                          Services Overview
                        </Link>{" "}
                        first.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div
                id="consultation-form"
                className="scroll-mt-24 rounded-2xl border border-white/15 bg-[#0a101e]/94 p-6 shadow-2xl sm:p-8 lg:p-10"
              >
                <div className="mb-6 border-b border-white/10 pb-4">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#38bdf8]">
                    CONSULTATION BRIEF
                  </span>
                  <h2 className="mt-1 font-display text-xl font-semibold text-white">
                    Send an engineering enquiry
                  </h2>
                </div>
                <ConsultationForm
                  key={division || "default"}
                  idPrefix="contact-page"
                  defaultMessage={initialMessage}
                />
              </div>
            </div>
          </section>

          {/* Compact Division Clarity Strip */}
          <section className="py-16 sm:py-20">
            <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
              <p className="font-mono text-xs uppercase tracking-[0.26em] text-[#5EEAD4]">
                SPECIALIZED DIVISIONS
              </p>
              <FlipRevealGrid className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  {
                    num: "01",
                    name: "Kavolith",
                    desc: "Corporate architecture, data spine, and systems strategy.",
                    to: "/kavolith",
                    color: "#A78BFA",
                  },
                  {
                    num: "02",
                    name: "Kavolith Automation",
                    desc: "Hardened API integrations and event-driven pipelines.",
                    to: "/kavolith-automation",
                    color: "#5EEAD4",
                  },
                  {
                    num: "03",
                    name: "Kavolith Intelligence",
                    desc: "Role-bound AI digital employees with human review gates.",
                    to: "/kavolith-intelligence",
                    color: "#38BDF8",
                  },
                  {
                    num: "04",
                    name: "CogniLeads OS",
                    desc: "Lead signal ingestion, UDSC qualification, and revenue routing.",
                    to: "/cognileads-os",
                    color: "#818CF8",
                  },
                ].map((d, idx) => (
                  <FlipRevealItem key={d.num} index={idx}>
                    <Link
                      to={d.to}
                      className="flex h-full flex-col justify-between rounded-xl border border-white/10 bg-[#0a101e]/90 p-5 transition-colors hover:border-white/30"
                    >
                      <div>
                        <span className="font-mono text-[10px]" style={{ color: d.color }}>
                          DIVISION {d.num}
                        </span>
                        <h3 className="mt-2 font-display text-base font-semibold text-white">
                          {d.name}
                        </h3>
                        <p className="mt-2 text-xs leading-5 text-slate-300">{d.desc}</p>
                      </div>
                      <span
                        className="mt-4 inline-flex items-center gap-1 font-mono text-[11px] font-semibold"
                        style={{ color: d.color }}
                      >
                        Explore <ArrowRight className="h-3 w-3" />
                      </span>
                    </Link>
                  </FlipRevealItem>
                ))}
              </FlipRevealGrid>
            </div>
          </section>
        </main>

        <SiteFooter />
      </div>
    </Translate>
  );
}

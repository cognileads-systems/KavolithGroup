import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, Check } from "lucide-react";
import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { HomeHeroVideo } from "@/components/site/home-hero-video";
import { ConsultationForm } from "@/components/site/consultation-form";
import { CONSULTATION_URL, SiteNav } from "@/components/site/site-nav";
import { SiteFooter } from "@/components/site/site-footer";
import { StoryLightboxTrigger } from "@/components/site/story-lightbox-trigger";
import { InertiaSmoothScrollProvider } from "@/components/site/inertia-smooth-scroll";
import { ContinuousNeuralAtmosphere } from "@/components/site/continuous-neural-atmosphere";
import {
  DivisionsArchitecturalTeaser,
  HomepagePerspectiveBand,
  WebsiteAuditPrototypeTeaser,
} from "@/components/site/homepage-division-teasers";
import {
  HorizontalStoryBand,
  FlipRevealGrid,
  FlipRevealItem,
} from "@/components/site/horizontal-story";
import { Translate } from "@/i18n";

const LazyKavolithJourney = lazy(() =>
  import("@/components/site/scroll-scenes").then((m) => ({ default: m.KavolithJourney })),
);
const LazyProjectShowcase = lazy(() =>
  import("@/components/site/homepage-products").then((m) => ({ default: m.ProjectShowcase })),
);

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Kavolith Group | We engineer intelligence into business" },
      {
        name: "description",
        content:
          "Kavolith Group transforms business operations through development, workflow automation, and enterprise AI systems.",
      },
      { property: "og:title", content: "Kavolith Group | We engineer intelligence into business" },
      {
        property: "og:description",
        content:
          "Business transformation, workflow automation, and enterprise AI systems engineered around the way your business works.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://kavolith.com/" },
    ],
    links: [{ rel: "canonical", href: "https://kavolith.com/" }],
  }),
});

const pathways = [
  {
    problem: "Disconnected systems",
    response: "Connect the operating picture",
    detail:
      "Map how information moves, then combine integration and automation around the systems already in use.",
    divisions: "Kavolith + Kavolith Automation",
  },
  {
    problem: "Lost leads and fragmented follow-up",
    response: "Build a more joined-up revenue flow",
    detail:
      "Bring revenue process design together with the workflow and intelligence capabilities that fit the need.",
    divisions: "Kavolith + CogniLeads OS",
  },
  {
    problem: "Manual operations",
    response: "Make repeatable work flow",
    detail:
      "Identify repeatable handoffs and connect the tools, APIs, and decision points that support them.",
    divisions: "Kavolith Automation + Kavolith Intelligence",
  },
  {
    problem: "Poor operational visibility",
    response: "Make information more actionable",
    detail:
      "Understand where useful signals live and shape a connected view that supports better decisions.",
    divisions: "Kavolith + Kavolith Intelligence",
  },
];

const steps = [
  ["01", "Discover", "Understand the goals, people, processes, data, and constraints."],
  [
    "02",
    "Scope",
    "Agree the outcomes, priorities, operating requirements, and technical boundaries.",
  ],
  [
    "03",
    "Build",
    "Engineer and integrate the workflows, systems, and intelligence the work requires.",
  ],
  [
    "04",
    "Launch & support",
    "Introduce the solution, monitor how it works, and identify improvements.",
  ],
];

function Index() {
  return (
    <div className="relative min-h-screen font-sans text-foreground">
      <InertiaSmoothScrollProvider />
      <ContinuousNeuralAtmosphere />
      <SiteNav />
      <main className="relative z-10">
        <Hero />
        <HorizontalStoryBand
          direction="ltr"
          trackLabel="01 · KAVOLITH PERSPECTIVE · OPERATIONAL CLARITY →"
          accent="#38BDF8"
        >
          <HomepagePerspectiveBand />
        </HorizontalStoryBand>
        <Suspense
          fallback={
            <div
              className="min-h-[260px] border-b border-white/10 bg-[#090d16]/45"
              aria-hidden="true"
            />
          }
        >
          <LazyKavolithJourney />
        </Suspense>
        <div id="divisions" className="scroll-mt-24">
          <HorizontalStoryBand
            direction="ltr"
            trackLabel="KAVOLITH DIVISIONS · ARCHITECTURAL GATEWAY →"
            accent="#A78BFA"
          >
            <DivisionsArchitecturalTeaser />
          </HorizontalStoryBand>
          <HorizontalStoryBand
            direction="rtl"
            trackLabel="← WEBSITE INTELLIGENCE ENGINE · PROTOTYPE"
            accent="#38BDF8"
          >
            <WebsiteAuditPrototypeTeaser />
          </HorizontalStoryBand>
        </div>
        <HorizontalStoryBand
          direction="ltr"
          trackLabel="SOLUTION PATHWAYS · CONNECTED DIVISIONS →"
          accent="#7DD3FC"
        >
          <Pathways />
        </HorizontalStoryBand>
        <HorizontalStoryBand
          direction="rtl"
          trackLabel="← CLIENT INFRASTRUCTURE · DELIVERY EVIDENCE"
          accent="#5EEAD4"
        >
          <Suspense
            fallback={
              <div
                className="min-h-[240px] border-y border-white/10 bg-[#0a1120]/45"
                aria-hidden="true"
              />
            }
          >
            <LazyProjectShowcase />
          </Suspense>
        </HorizontalStoryBand>
        <HorizontalStoryBand
          direction="ltr"
          trackLabel="EXECUTION CADENCE · DISCOVERY TO LAUNCH →"
          accent="#38BDF8"
        >
          <Approach />
        </HorizontalStoryBand>
        <HorizontalStoryBand
          direction="rtl"
          trackLabel="← OPERATING STANDARDS · ACCOUNTABLE SYSTEMS"
          accent="#5EEAD4"
        >
          <Credibility />
        </HorizontalStoryBand>
        <Consultation />
      </main>
      <SiteFooter />
    </div>
  );
}

function Hero() {
  return (
    <Translate>
      <section
        id="home"
        className="hero-section relative isolate overflow-hidden border-b border-border"
      >
        <HomeHeroVideo />
        <div className="hero-content hero-entrance relative mx-auto flex max-w-7xl flex-col justify-center px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
          <p className="mb-7 text-[11px] font-medium uppercase tracking-[0.28em] text-accent">
            Business transformation · Automation · Enterprise AI
          </p>
          <h1 className="max-w-4xl font-display text-5xl leading-[1.04] tracking-[-0.035em] text-foreground sm:text-6xl lg:text-7xl">
            We engineer <span className="text-accent">intelligence</span> into business.
          </h1>
          <p className="mt-8 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">
            We help businesses make their systems, operations, and intelligence work together —
            turning complexity into a clearer way forward.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={CONSULTATION_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-3 rounded-lg bg-accent px-6 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-90"
            >
              Book a consultation <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </a>
            <a
              href="#approach"
              className="inline-flex min-h-12 items-center justify-center gap-3 rounded-lg border border-border px-6 text-sm text-foreground transition-colors hover:border-accent/50 hover:text-accent"
            >
              Explore our approach <ArrowDown aria-hidden="true" className="h-4 w-4" />
            </a>
            <StoryLightboxTrigger />
          </div>
          <div className="mt-16 max-w-2xl border-l border-accent/60 pl-5 sm:pl-7">
            <p className="text-xs uppercase tracking-[0.22em] text-accent">
              The Kavolith perspective
            </p>
            <p className="mt-3 font-display text-xl leading-snug text-foreground sm:text-2xl">
              Better business systems begin with understanding how the work really happens.
            </p>
          </div>
        </div>
      </section>
    </Translate>
  );
}

function SectionIntro({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return (
    <div className="max-w-3xl">
      <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-[#7dd3fc]">
        {eyebrow}
      </p>
      <h2 className="mt-5 font-serif text-4xl leading-tight tracking-[-0.025em] text-[#fafaf8] sm:text-5xl">
        {title}
      </h2>
      <p className="mt-5 max-w-2xl text-base leading-8 text-[#aebac6]">{text}</p>
    </div>
  );
}

function Pathways() {
  const pathwayLinks: Record<string, { label: string; to: string }> = {
    "Disconnected systems": { label: "Explore Kavolith + Automation", to: "/kavolith" },
    "Lost leads and fragmented follow-up": { label: "Explore CogniLeads OS", to: "/cognileads-os" },
    "Manual operations": { label: "Explore Workflow Automation", to: "/kavolith-automation" },
    "Poor operational visibility": { label: "Explore AI Workforce", to: "/kavolith-intelligence" },
  };

  return (
    <Translate>
      <section id="pathways" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
        <SectionIntro
          eyebrow="Solution pathways"
          title="Start with the business problem. Bring capabilities together around it."
          text="The work may call for one division or several. The right combination depends on the process, systems, and outcomes uncovered during diagnosis."
        />
        <div className="mt-14 divide-y divide-white/10 border-y border-white/10">
          {pathways.map((p) => {
            const target = pathwayLinks[p.problem] ?? {
              label: "Compare in Services",
              to: "/services",
            };
            return (
              <article
                key={p.problem}
                className="group -mx-4 grid gap-5 rounded-lg px-4 py-7 transition-colors duration-200 hover:bg-[#0a1120]/70 md:grid-cols-[.85fr_1fr_1.2fr] md:items-start md:gap-8 md:py-9"
              >
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-white/40">
                    Business problem
                  </p>
                  <h3 className="mt-2 font-serif text-xl text-white">{p.problem}</h3>
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#7dd3fc]">
                    Potential response
                  </p>
                  <p className="mt-2 text-sm font-medium text-[#fafaf8]">{p.response}</p>
                </div>
                <div>
                  <p className="text-sm leading-7 text-[#9eacb9]">{p.detail}</p>
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                    <p className="text-[10px] uppercase tracking-[0.12em] text-[#38bdf8]">
                      {p.divisions}
                    </p>
                    <Link
                      to={target.to}
                      className="inline-flex items-center gap-1 font-mono text-[11px] font-medium text-[#5EEAD4] hover:underline"
                    >
                      {target.label} <ArrowRight aria-hidden="true" className="h-3 w-3" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </Translate>
  );
}

function Approach() {
  const [activeStep, setActiveStep] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const userInteractedRef = useRef(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    let intervalId: ReturnType<typeof setInterval> | null = null;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          if (!intervalId && !userInteractedRef.current) {
            intervalId = setInterval(() => {
              if (userInteractedRef.current) {
                if (intervalId) clearInterval(intervalId);
                return;
              }
              setActiveStep((prev) => (prev + 1) % steps.length);
            }, 2400);
          }
        } else {
          if (intervalId) {
            clearInterval(intervalId);
            intervalId = null;
          }
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (intervalId) clearInterval(intervalId);
    };
  }, []);

  return (
    <Translate>
      <section id="approach" ref={sectionRef} className="border-y border-white/10 bg-[#0a1120]/80">
        <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
          <SectionIntro
            eyebrow="How we work"
            title="A considered path from discovery to ongoing support."
            text="The sequence is deliberate, while the work itself is shaped to the context and needs of each business."
          />

          {/* Animated horizontal connector timeline wire */}
          <div className="relative mt-12 mb-2 hidden lg:block" aria-hidden="true">
            <div className="relative h-[2px] w-full overflow-hidden bg-white/10">
              <div
                className="h-full bg-gradient-to-r from-[#38bdf8] via-[#7dd3fc] to-[#38bdf8] shadow-[0_0_12px_rgba(56,189,248,0.8)] transition-all duration-700"
                style={{ width: `${((activeStep + 1) / steps.length) * 100}%` }}
              />
            </div>
            <div className="pointer-events-none absolute -top-1.5 flex w-full justify-between px-[12.5%]">
              {steps.map(([n], i) => (
                <span
                  key={n}
                  className={`h-3.5 w-3.5 rounded-full border-2 transition-all duration-500 ${
                    i <= activeStep
                      ? "scale-110 border-[#38bdf8] bg-[#090d16] shadow-[0_0_10px_rgba(56,189,248,0.9)]"
                      : "border-white/20 bg-[#0a1120]"
                  }`}
                />
              ))}
            </div>
          </div>

          <FlipRevealGrid className="mt-8 grid gap-0 border-y border-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(([n, title, copy], i) => (
              <FlipRevealItem key={n} index={i}>
                <div
                  onClick={() => {
                    userInteractedRef.current = true;
                    setActiveStep(i);
                  }}
                  className={`cinematic-reveal group h-full cursor-pointer border-b border-white/10 p-6 transition-all duration-300 lg:border-b-0 lg:border-r lg:py-8 lg:last:border-r-0 ${
                    i % 2 === 0 ? "sm:border-r" : ""
                  } ${
                    activeStep === i
                      ? "border-t-2 border-t-[#38bdf8] bg-[#38bdf8]/10 shadow-[0_4px_24px_rgba(56,189,248,0.15)]"
                      : "hover:bg-white/[0.02]"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-mono text-xs tracking-[0.2em] transition-colors ${
                        activeStep === i ? "font-bold text-[#7dd3fc]" : "text-[#38bdf8]"
                      }`}
                    >
                      {n}
                    </span>
                    {activeStep === i && (
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#38bdf8]" />
                    )}
                  </div>
                  <h3
                    className={`mt-6 font-serif text-2xl transition-colors ${
                      activeStep === i ? "text-white" : "text-white/90 group-hover:text-white"
                    }`}
                  >
                    {title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-[#9eacb9]">{copy}</p>
                </div>
              </FlipRevealItem>
            ))}
          </FlipRevealGrid>
        </div>
      </section>
    </Translate>
  );
}

function Credibility() {
  return (
    <Translate>
      <section id="credibility" className="border-b border-white/10 bg-[#090d16]/80">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-24 sm:px-8 lg:grid-cols-[.8fr_1.2fr] lg:px-12 lg:py-32">
          <SectionIntro
            eyebrow="Our foundation"
            title="Credibility starts with clarity."
            text="Kavolith Group brings together business transformation, workflow automation, API integration, and enterprise AI workforce capabilities."
          />
          <div className="border-l border-[#38bdf8]/60 pl-6 sm:pl-9">
            <p className="font-serif text-2xl leading-relaxed text-white sm:text-3xl">
              We focus on understanding the operating context and engineering a response that fits
              it.
            </p>
            <ul className="mt-8 space-y-4 text-sm text-[#aebac6]">
              {[
                { label: "Business development and transformation", to: "/kavolith" },
                { label: "Workflow automation and API integrations", to: "/kavolith-automation" },
                { label: "Enterprise AI workforce", to: "/kavolith-intelligence" },
                { label: "Revenue intelligence platform", to: "/cognileads-os" },
              ].map((item) => (
                <li key={item.label} className="flex items-start gap-3">
                  <Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[#7dd3fc]" />
                  <Link to={item.to} className="transition-colors hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              to="/about"
              className="mt-8 inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#38bdf8] hover:underline"
            >
              Read about Kavolith Group <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </Translate>
  );
}

function Consultation() {
  return (
    <Translate>
      <section id="contact" className="border-y border-[#38bdf8]/25 bg-[#0a1120]/85">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-24 sm:px-8 lg:grid-cols-[.9fr_1.1fr] lg:gap-24 lg:px-12 lg:py-32">
          <div>
            <SectionIntro
              eyebrow="Begin the conversation"
              title="Bring us the business challenge."
              text="Tell us where the work feels disconnected, manual, or difficult to see. We’ll start by understanding the context."
            />
            <p className="mt-8 text-xs leading-6 text-white/50">
              Kavolith Group
              <br />
              We engineer intelligence into business.
            </p>
            <Link
              to="/contact"
              className="mt-5 inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#5EEAD4] hover:underline"
            >
              Open full consultation page <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
            </Link>
          </div>
          <ConsultationForm />
        </div>
      </section>
    </Translate>
  );
}

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Headphones,
  Network,
  RotateCcw,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { CONSULTATION_URL } from "@/components/site/site-nav";
import { FlipRevealGrid, FlipRevealItem } from "@/components/site/horizontal-story";
import { Translate } from "@/i18n";

type EmployeeScenario = {
  id: string;
  name: string;
  request: string;
  lookup: string;
  draft: string;
  escalation: string;
};

const employeeScenarios: EmployeeScenario[] = [
  {
    id: "operations",
    name: "AI Operations Assistant",
    request: "Summarise the work items waiting for an owner.",
    lookup: "Simulation: inspect an example task list. No operational system is connected.",
    draft: "Simulation: prepare a prioritised handover note for the team to review.",
    escalation: "A responsible team member approves and assigns the next actions.",
  },
  {
    id: "hr-ops",
    name: "AI HR/Ops Employee",
    request: "Where can I find the current leave and approval process?",
    lookup: "Simulation: search an example policy source. No company handbook is connected.",
    draft: "Simulation: prepare a response that points to the source for human verification.",
    escalation: "HR or the policy owner confirms the answer before it is relied on.",
  },
  {
    id: "compliance",
    name: "AI Compliance & Documentation Employee",
    request: "Prepare the documents for a routine review.",
    lookup:
      "Simulation: identify a review checklist. No documents or compliance system are connected.",
    draft: "Simulation: assemble a draft checklist for the reviewer.",
    escalation: "A qualified human reviews source material and approves any decision.",
  },
];

const simulationStages = [
  {
    label: "Request received",
    detail: "The example request is presented to the simulated employee.",
  },
  {
    label: "Context lookup",
    detail: "A source lookup is described. No repository, inbox or system is queried.",
  },
  { label: "Task prepared", detail: "A draft action is shown. No task or record is created." },
  {
    label: "Notification preview",
    detail:
      "Simulation: prepare a notification preview for the responsible person. No message is sent.",
  },
  {
    label: "Human review",
    detail: "The proposed response or task is routed for a person to verify and approve.",
  },
];

export function DigitalEmployeeShowcase() {
  const [activeRole, setActiveRole] = useState(0);
  const [activeStage, setActiveStage] = useState(0);
  const role = employeeScenarios[activeRole];
  const sectionRef = useRef<HTMLElement>(null);
  const userInteractedRef = useRef(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    let timer: number | undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (
          entry.isIntersecting &&
          !userInteractedRef.current &&
          !window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ) {
          if (!timer) {
            timer = window.setInterval(() => {
              setActiveStage((prev) => (prev + 1) % simulationStages.length);
            }, 2400);
          }
        } else if (timer) {
          window.clearInterval(timer);
          timer = undefined;
        }
      },
      { threshold: 0.25 },
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (timer) window.clearInterval(timer);
    };
  }, []);

  function changeRole(index: number) {
    userInteractedRef.current = true;
    setActiveRole(index);
    setActiveStage(0);
  }

  function handleStageClick(index: number) {
    userInteractedRef.current = true;
    setActiveStage(index);
  }

  function onTabKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const next =
      event.key === "Home"
        ? 0
        : event.key === "End"
          ? employeeScenarios.length - 1
          : (activeRole + (event.key === "ArrowRight" ? 1 : employeeScenarios.length - 1)) %
            employeeScenarios.length;
    changeRole(next);
    document.getElementById("employee-tab-" + employeeScenarios[next].id)?.focus();
  }

  const roleDetail =
    activeStage === 0
      ? role.request
      : activeStage === 1
        ? role.lookup
        : activeStage === 2
          ? role.draft
          : activeStage === 3
            ? "Simulation: prepare a notification preview for the responsible person. No message is sent."
            : role.escalation;

  return (
    <Translate>
      <section
        ref={sectionRef}
        id="digital-employees"
        className="border-y border-white/10 bg-[#0a1120]/80"
      >
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
          <div className="grid gap-8 lg:grid-cols-[.8fr_1.2fr] lg:items-end lg:gap-16">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-[#7dd3fc]">
                Kavolith Intelligence · Digital employees
              </p>
              <h2 className="mt-4 font-display text-3xl leading-tight tracking-[-0.03em] text-white sm:text-4xl">
                Operational systems with a human decision point.
              </h2>
            </div>
            <p className="max-w-2xl text-sm leading-7 text-[#b2afbd] sm:text-base sm:leading-8">
              The AI Business Receptionist preview appears above. These adjacent role scenarios are
              simulations to illustrate request handling, information retrieval, draft task
              preparation and human escalation.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Digital employee simulations"
            className="mt-10 flex flex-wrap gap-2 border-b border-white/10 pb-4"
          >
            {employeeScenarios.map((scenario, index) => (
              <button
                key={scenario.id}
                id={"employee-tab-" + scenario.id}
                type="button"
                role="tab"
                aria-selected={activeRole === index}
                aria-controls="employee-demo-panel"
                tabIndex={activeRole === index ? 0 : -1}
                onClick={() => changeRole(index)}
                onKeyDown={onTabKeyDown}
                className={
                  "min-h-11 rounded-full border px-4 text-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7dd3fc] " +
                  (activeRole === index
                    ? "border-[#38bdf8]/60 bg-[#38bdf8]/10 text-white shadow-[0_0_15px_rgba(56,189,248,0.2)]"
                    : "border-white/10 text-white/60 hover:border-white/25 hover:text-white")
                }
              >
                {scenario.name}
              </button>
            ))}
          </div>

          <div
            id="employee-demo-panel"
            role="tabpanel"
            aria-labelledby={"employee-tab-" + role.id}
            className="grid gap-8 border border-white/10 bg-[#090d16]/75 p-5 sm:p-8 lg:grid-cols-[.82fr_1.18fr] lg:gap-12"
          >
            <div>
              <div className="flex items-center gap-3">
                <Headphones aria-hidden="true" className="h-5 w-5 text-[#7dd3fc]" />
                <div>
                  <h3 className="font-display text-xl text-white">{role.name}</h3>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.15em] text-[#7dd3fc]">
                    Simulated interaction · no live integration
                  </p>
                </div>
              </div>
              <p className="mt-7 text-[10px] uppercase tracking-[0.16em] text-white/55">
                Example request
              </p>
              <p className="mt-2 font-display text-2xl leading-snug text-white">“{role.request}”</p>
              <div className="mt-7 flex items-start gap-3 border-l border-[#38bdf8]/60 pl-4 text-sm leading-6 text-white/65">
                <Check aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-[#7dd3fc]" />
                <p>
                  Human review is part of the concept. Sensitive answers and operational changes
                  require an accountable person.
                </p>
              </div>
            </div>

            <div className="border border-white/10 bg-[#0a1120] p-5 sm:p-7">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#38bdf8] animate-pulse" />
                  <p className="text-[10px] uppercase tracking-[0.16em] text-[#7dd3fc]">
                    Simulated activity trace · Step {activeStage + 1} of {simulationStages.length}
                  </p>
                </div>
                <span className="rounded-full border border-[#38bdf8]/30 px-3 py-1 text-[9px] uppercase tracking-[0.13em] text-[#e0f2fe]">
                  Live trace preview
                </span>
              </div>
              <ol className="mt-6 grid gap-2 sm:grid-cols-2">
                {simulationStages.map((stage, index) => (
                  <li
                    key={stage.label}
                    role="button"
                    tabIndex={0}
                    onClick={() => handleStageClick(index)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        handleStageClick(index);
                      }
                    }}
                    className={
                      "min-h-24 border p-4 cursor-pointer transition-all duration-300 " +
                      (activeStage === index
                        ? "border-[#38bdf8] bg-[#38bdf8]/15 shadow-[0_0_20px_rgba(56,189,248,0.2)] -translate-y-0.5"
                        : index < activeStage
                          ? "border-[#67e8f9]/30 bg-[#67e8f9]/[0.05]"
                          : "border-white/10 bg-[#090d16]/70 hover:border-white/20")
                    }
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] tracking-[0.15em] text-[#38bdf8]">
                        0{index + 1}
                      </span>
                      {index < activeStage && (
                        <span className="font-mono text-[9px] text-[#67e8f9]">✓</span>
                      )}
                    </div>
                    <p
                      className={
                        "mt-2 text-xs font-medium " +
                        (activeStage === index ? "text-white" : "text-white/80")
                      }
                    >
                      {stage.label}
                    </p>
                  </li>
                ))}
              </ol>
              <div className="mt-5 min-h-20 border-l-2 border-[#38bdf8] bg-[#090d16]/70 px-4 py-3 transition-colors duration-300">
                <div role="status" aria-live="polite">
                  <p className="text-[10px] uppercase tracking-[0.13em] text-[#7dd3fc]">
                    {simulationStages[activeStage].label}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-white/85">{roleDetail}</p>
                </div>
              </div>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      userInteractedRef.current = true;
                      setActiveStage(0);
                    }}
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-white/15 bg-[#090d16] px-3.5 text-xs text-white/80 hover:text-white"
                  >
                    <RotateCcw className="h-3.5 w-3.5 text-[#7dd3fc]" />
                    Replay
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      userInteractedRef.current = true;
                      setActiveStage(
                        activeStage === simulationStages.length - 1 ? 0 : activeStage + 1,
                      );
                    }}
                    className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#38bdf8] px-4 text-sm font-semibold text-[#090d16] hover:bg-[#7dd3fc] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    {activeStage === simulationStages.length - 1
                      ? "Complete (Replay)"
                      : "Advance simulation"}
                    <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </button>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => {
                      userInteractedRef.current = true;
                      setActiveStage((prev) =>
                        prev === 0 ? simulationStages.length - 1 : prev - 1,
                      );
                    }}
                    aria-label="Previous simulation stage"
                    className="rounded border border-white/15 bg-[#090d16] p-2 text-white/60 hover:text-white"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      userInteractedRef.current = true;
                      setActiveStage((prev) => (prev + 1) % simulationStages.length);
                    }}
                    aria-label="Next simulation stage"
                    className="rounded border border-white/15 bg-[#090d16] p-2 text-white/60 hover:text-white"
                  >
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Translate>
  );
}

const cognileadsStages = [
  {
    number: "01",
    name: "Signal Ingestion",
    phase: "Inbound Channel",
    detail:
      "Inbound lead signals captured with source attribution, referrer trace, and original context.",
    samplePayload: "Inbound consultation form submission · Web origin",
  },
  {
    number: "02",
    name: "Context Enrichment",
    phase: "Data Footprint",
    detail:
      "Firmographic details, domain validation, and commercial footprint automatically appended.",
    samplePayload: "Entity verified: Enterprise (50-200 seats) · Stack: CRM + Cloud ERP",
  },
  {
    number: "03",
    name: "Intent Detection",
    phase: "NLP Semantics",
    detail:
      "High-value commercial urgency and technical requirements extracted from message content.",
    samplePayload: "Intent classified: High urgency · Systems consolidation & workflow automation",
  },
  {
    number: "04",
    name: "Intake Qualification",
    phase: "Rules & Guardrails",
    detail:
      "Agreed intake rules applied; complex or uncertain submissions routed for human evaluation.",
    samplePayload: "Qualification score: 4/4 thresholds met · No compliance flags",
  },
  {
    number: "05",
    name: "Priority Scoring",
    phase: "Pipeline Analytics",
    detail:
      "Dynamic revenue prioritization tier computed; velocity telemetry calibrated in real time.",
    samplePayload: "Priority Tier: Alpha (Rating 94/100) · Real-time pipeline acceleration",
  },
  {
    number: "06",
    name: "Decision & Handover",
    phase: "Human Accountable",
    detail:
      "Next best action surfaced with complete contextual briefing prepared for the designated owner.",
    samplePayload: "Handoff: Briefing doc compiled · Consultation hold dispatched to team owner",
  },
];

export function CogniLeadsOSPresentation() {
  const [activeStage, setActiveStage] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const userInteractedRef = useRef(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    let timer: number | undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (
          entry.isIntersecting &&
          !userInteractedRef.current &&
          !window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ) {
          if (!timer) {
            timer = window.setInterval(() => {
              setActiveStage((prev) => (prev + 1) % cognileadsStages.length);
            }, 2600);
          }
        } else if (timer) {
          window.clearInterval(timer);
          timer = undefined;
        }
      },
      { threshold: 0.25 },
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (timer) window.clearInterval(timer);
    };
  }, []);

  const current = cognileadsStages[activeStage];

  return (
    <Translate>
      <section
        ref={sectionRef}
        id="cognileads-os"
        className="border-b border-white/10 bg-[#090d16]/80"
      >
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
          <div className="grid gap-12 lg:grid-cols-[.78fr_1.22fr] lg:items-start lg:gap-16">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-[#7dd3fc]">
                CogniLeads OS · Revenue Intelligence Platform
              </p>
              <h2 className="mt-4 font-display text-3xl leading-tight tracking-[-0.03em] text-white sm:text-4xl">
                Keep lead context, priority and next action in view.
              </h2>
              <p className="mt-5 text-sm leading-7 text-[#b2afbd]">
                CogniLeads OS transforms incoming commercial signals into actionable revenue
                intelligence: capturing context, applying intake rules, detecting expressed intent,
                and preparing team handover with zero lost details.
              </p>
              <div className="mt-7 flex flex-wrap gap-2 text-[10px] font-mono uppercase tracking-[0.12em] text-white/50">
                <span className="rounded border border-white/10 bg-white/5 px-2.5 py-1">
                  Enrichment
                </span>
                <span className="rounded border border-white/10 bg-white/5 px-2.5 py-1">
                  Intent Detection
                </span>
                <span className="rounded border border-white/10 bg-white/5 px-2.5 py-1">
                  Pipeline Intelligence
                </span>
              </div>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={CONSULTATION_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#38bdf8] px-5 text-sm font-semibold text-[#090d16] hover:bg-[#7dd3fc] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white"
                >
                  Discuss revenue intelligence{" "}
                  <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div className="relative border border-white/10 bg-[#0a1120] p-5 sm:p-7 shadow-[0_24px_70px_rgba(0,0,0,0.5)]">
              {/* Product HUD header */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                <div className="flex items-center gap-3">
                  <Activity aria-hidden="true" className="h-4 w-4 text-[#7dd3fc] animate-pulse" />
                  <div>
                    <p className="text-xs font-semibold text-white tracking-wide">
                      REVENUE SIGNAL CONSOLE · STAGE {current.number} / 06
                    </p>
                    <p className="mt-0.5 text-[9px] uppercase tracking-[0.14em] text-[#7dd3fc]">
                      {current.phase} · Live Simulation Feed
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[9px] font-mono text-emerald-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    TELEMETRY ACTIVE
                  </span>
                  <span className="rounded border border-white/10 px-2 py-0.5 text-[9px] font-mono text-white/40">
                    No live data
                  </span>
                </div>
              </div>

              {/* 6-Stage Revenue Intelligence Grid */}
              <ol className="mt-5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                {cognileadsStages.map((stage, index) => (
                  <li
                    key={stage.number}
                    onClick={() => {
                      userInteractedRef.current = true;
                      setActiveStage(index);
                    }}
                    className={
                      "relative min-h-28 border p-3.5 cursor-pointer transition-all duration-300 " +
                      (activeStage === index
                        ? "border-[#38bdf8] bg-[#38bdf8]/15 shadow-[0_0_22px_rgba(56,189,248,0.22)] -translate-y-0.5"
                        : index < activeStage
                          ? "border-[#67e8f9]/30 bg-[#67e8f9]/[0.05]"
                          : "border-white/10 bg-[#090d16]/70 hover:border-white/20")
                    }
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] tracking-[0.16em] text-[#38bdf8]">
                        {stage.number}
                      </span>
                      {index < activeStage ? (
                        <span className="font-mono text-[9px] text-[#67e8f9]">✓</span>
                      ) : (
                        <span className="text-[9px] font-mono uppercase text-white/35">
                          {stage.phase.split(" ")[0]}
                        </span>
                      )}
                    </div>
                    <p
                      className={
                        "mt-2 text-xs font-medium " +
                        (activeStage === index ? "text-white" : "text-white/80")
                      }
                    >
                      {stage.name}
                    </p>
                    <p className="mt-1 text-[11px] leading-4 text-white/50">{stage.detail}</p>
                  </li>
                ))}
              </ol>

              {/* Live Signal Transformation Telemetry Box */}
              <div className="mt-4 border border-[#38bdf8]/30 bg-[#090d16] p-4 font-mono text-xs">
                <div className="flex items-center justify-between text-[10px] text-white/50 border-b border-white/10 pb-2">
                  <span className="text-[#7dd3fc]">SIGNAL METADATA PAYLOAD:</span>
                  <span className="text-[#38bdf8]">TRANSIT STAGE {current.number} OF 06</span>
                </div>
                <div className="mt-2.5 flex items-start gap-2.5">
                  <Sparkles className="h-4 w-4 text-[#38bdf8] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-white/90 text-xs font-sans font-medium">{current.name}:</p>
                    <p className="mt-1 text-xs text-[#bae6fd]">{current.samplePayload}</p>
                  </div>
                </div>
              </div>

              {/* Progress and controls */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-[10px] font-mono text-white/45">
                <span>Illustrative demonstration · no live client systems queried</span>
                <button
                  type="button"
                  onClick={() => {
                    userInteractedRef.current = true;
                    setActiveStage((prev) => (prev + 1) % cognileadsStages.length);
                  }}
                  className="text-[#38bdf8] hover:text-[#7dd3fc] underline font-medium"
                >
                  Step to next signal stage →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Translate>
  );
}

type ProjectSlot = {
  category: string;
  projectNote: string;
  desktopScreenshot?: string;
  mobileScreenshot?: string;
};

const projectSlots: ProjectSlot[] = [
  {
    category: "RO Water Treatment & Industrial Purification",
    projectNote:
      "Commercial reverse osmosis equipment specification and inquiry system engineered for water treatment operations. Implementation verified; media release pending.",
  },
  {
    category: "Real Estate & Property Management",
    projectNote:
      "Connected property inquiry, listing pipeline, and automated prospect response system. Implementation verified; media release pending.",
  },
  {
    category: "Legal & Financial Defense Portal",
    projectNote:
      "Advocate Rama Rao Legal & Financial Defense Portal — active client implementation with integrated client intake, documentation, and consultation workflow.",
    desktopScreenshot: "/portfolio/advocate-rama-rao-desktop.png",
    mobileScreenshot: "/portfolio/advocate-rama-rao-mobile.jpg",
  },
  {
    category: "Local Business Operations & Booking",
    projectNote:
      "Multi-channel booking, automated customer follow-up, and staff routing for service businesses. Implementation verified; media release pending.",
  },
  {
    category: "Additional Client Work · Verification Pending",
    projectNote:
      "Publish additional work only after project records and client media releases are approved.",
  },
];

export function ProjectShowcase() {
  return (
    <Translate>
      <section id="project-showcase" className="border-y border-white/10 bg-[#0a1120]/80">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
          <div className="grid gap-7 lg:grid-cols-[.75fr_1.25fr] lg:items-end lg:gap-16">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-[#7dd3fc]">
                Project showcase · evidence required
              </p>
              <h2 className="mt-4 font-display text-3xl leading-tight tracking-[-0.03em] text-white sm:text-4xl">
                Work should be shown with its context and proof.
              </h2>
            </div>
            <p className="max-w-2xl text-sm leading-7 text-[#b2afbd] sm:text-base sm:leading-8">
              These reusable frames mark the requested project categories. They are not client case
              studies: approved project imagery and evidence are needed before these spaces can
              become published project stories.
            </p>
          </div>

          <div className="mt-12 divide-y divide-white/10 border-y border-white/10">
            {projectSlots.map((project, index) => (
              <ProjectMediaSlot key={project.category} project={project} index={index} />
            ))}
          </div>
        </div>
      </section>
    </Translate>
  );
}

function ProjectMediaSlot({ project, index }: { project: ProjectSlot; index: number }) {
  return (
    <article className="cinematic-reveal grid gap-8 py-9 sm:py-12 lg:grid-cols-[.7fr_1.3fr] lg:items-center lg:gap-14">
      <div>
        <p className="font-mono text-xs tracking-[0.18em] text-[#38bdf8]">
          PORTFOLIO SLOT · {String(index + 1).padStart(2, "0")}
        </p>
        <h3 className="mt-4 font-display text-2xl leading-tight text-white sm:text-3xl">
          {project.category}
        </h3>
        <p className="mt-3 text-sm leading-7 text-white/60">{project.projectNote}</p>
        <ol className="mt-6 grid grid-cols-2 gap-2 text-[10px] uppercase tracking-[0.1em] text-white/45 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
          {["Problem", "Solution", "Implementation", "Outcome"].map((step) => (
            <li key={step} className="border-t border-white/15 pt-2">
              {step} · evidence pending
            </li>
          ))}
        </ol>
      </div>

      <div className="flex min-h-64 items-end justify-center gap-4 overflow-hidden border border-white/10 bg-[#090d16]/75 p-5 sm:min-h-80 sm:gap-8 sm:p-8">
        <DeviceMediaFrame
          label="Desktop website capture"
          screenshot={project.desktopScreenshot}
          className="w-[72%] max-w-xl"
        />
        <DeviceMediaFrame
          label="Mobile website capture"
          screenshot={project.mobileScreenshot}
          className="w-[25%] max-w-36"
          mobile
        />
      </div>
    </article>
  );
}

function DeviceMediaFrame({
  label,
  screenshot,
  className,
  mobile = false,
}: {
  label: string;
  screenshot?: string;
  className: string;
  mobile?: boolean;
}) {
  const frameClass =
    "relative flex flex-col overflow-hidden border border-white/20 bg-[#0e1626] shadow-[0_18px_55px_rgba(0,0,0,0.45)] " +
    (mobile
      ? "aspect-[9/19] rounded-[1.6rem] p-1.5 sm:p-2"
      : "aspect-[16/10] rounded-t-xl p-1.5 sm:p-2") +
    " " +
    className;

  return (
    <div
      className={frameClass}
      role={screenshot ? undefined : "img"}
      aria-label={screenshot ? undefined : label + " slot; approved screenshot required"}
    >
      {/* Device chrome */}
      {!mobile ? (
        <div
          className="flex items-center gap-1.5 border-b border-white/10 pb-1.5 mb-1 px-1.5"
          aria-hidden="true"
        >
          <span className="h-2 w-2 rounded-full bg-rose-500/60" />
          <span className="h-2 w-2 rounded-full bg-amber-500/60" />
          <span className="h-2 w-2 rounded-full bg-emerald-500/60" />
          <div className="ml-2 flex-1 rounded bg-white/5 py-0.5 px-2 text-[9px] font-mono text-white/40 truncate">
            https://kavolith.client/portal
          </div>
        </div>
      ) : (
        <div
          className="mx-auto h-1 w-10 rounded-full bg-white/25 mb-1 shrink-0"
          aria-hidden="true"
        />
      )}

      <div className="relative flex-1 w-full overflow-hidden rounded-md">
        {screenshot ? (
          <img
            src={screenshot}
            alt={label}
            className={
              "h-full w-full object-cover object-top " + (mobile ? "rounded-b-[1.2rem]" : "")
            }
          />
        ) : (
          <div
            aria-hidden="true"
            className={
              "grid h-full w-full place-items-center border border-dashed border-white/15 bg-[radial-gradient(ellipse_at_center,rgba(56,189,248,0.09),transparent_65%)] " +
              (mobile ? "rounded-b-[1.2rem]" : "")
            }
          >
            <span className="px-2 text-center text-[8px] uppercase leading-4 tracking-[0.12em] text-white/45 sm:text-[10px]">
              Verified project · media release pending
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

const labAreas = [
  ["AI agent patterns", "Human-reviewed ways to delegate bounded tasks to AI systems."],
  ["Knowledge retrieval", "Ways to connect approved information sources with answer workflows."],
  ["API & systems integration", "Patterns for moving business information between existing tools."],
];

export function KavolithLab() {
  return (
    <Translate>
      <section id="kavolith-lab" className="border-b border-white/10 bg-[#090d16]/80">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-12">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-[#7dd3fc]">
                Kavolith Lab · exploration areas
              </p>
              <h2 className="mt-4 max-w-3xl font-display text-3xl leading-tight tracking-[-0.03em] text-white sm:text-4xl">
                Explore the patterns behind connected intelligence.
              </h2>
            </div>
            <span className="inline-flex items-center gap-2 text-xs text-white/55">
              <span className="h-2 w-2 rounded-full bg-[#67e8f9]" />
              Explorations · not deployment claims
            </span>
          </div>
          <FlipRevealGrid className="mt-10 grid gap-5 md:grid-cols-3">
            {labAreas.map(([title, detail], index) => (
              <FlipRevealItem key={title} index={index}>
                <article className="group h-full min-h-56 border-t border-[#38bdf8]/60 bg-[#0a1120]/70 p-5 transition-colors hover:bg-[#101d30] motion-reduce:transition-none sm:p-7">
                  <p className="font-mono text-xs tracking-[0.17em] text-[#38bdf8]">
                    EXPLORATION · 0{index + 1}
                  </p>
                  <h3 className="mt-8 font-display text-xl text-white">{title}</h3>
                  <p className="mt-3 text-sm leading-7 text-white/60">{detail}</p>
                </article>
              </FlipRevealItem>
            ))}
          </FlipRevealGrid>
          <a
            href={CONSULTATION_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex min-h-11 items-center gap-2 text-sm text-white/75 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#7dd3fc]"
          >
            Explore an idea with Kavolith <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </a>
        </div>
      </section>
    </Translate>
  );
}

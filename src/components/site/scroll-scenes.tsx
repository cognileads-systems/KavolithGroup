import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { ArrowRight } from "lucide-react";
import { Translate } from "@/i18n";

export interface ScrollSceneStep {
  id: string;
  eyebrow: string;
  title: string;
  body: string;
}

interface ScrollScrubSceneProps {
  id: string;
  eyebrow: string;
  title: string;
  intro: string;
  steps: ScrollSceneStep[];
  renderVisual: (index: number) => ReactNode;
  getVisualKey?: (index: number) => string;
  renderMobileStep?: (index: number, active: boolean) => ReactNode;
  disclosure?: string;
  durationPerStep?: number;
  sectionClassName?: string;
}

const PIN_QUERY =
  "(min-width: 64rem) and (min-height: 32rem) and (prefers-reduced-motion: no-preference)";

export function ScrollScrubScene({
  id,
  eyebrow,
  title,
  intro,
  steps,
  renderVisual,
  getVisualKey,
  renderMobileStep,
  disclosure,
  durationPerStep = 100,
  sectionClassName = "bg-[#090d16]",
}: ScrollScrubSceneProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const mobileStepRefs = useRef<Array<HTMLElement | null>>([]);
  const activeRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPinned, setIsPinned] = useState(false);

  const setActive = useCallback(
    (index: number) => {
      const next = Math.max(0, Math.min(steps.length - 1, index));
      if (activeRef.current === next) return;
      activeRef.current = next;
      setActiveIndex(next);
    },
    [steps.length],
  );

  function goToStep(index: number) {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return;

    if (window.matchMedia(PIN_QUERY).matches) {
      const topOffset = Number.parseFloat(window.getComputedStyle(stage).top) || 72;
      const travel = Math.max(0, section.clientHeight - stage.clientHeight);
      const normalized = steps.length > 1 ? index / (steps.length - 1) : 0;
      const top =
        window.scrollY + section.getBoundingClientRect().top - topOffset + travel * normalized;
      window.scrollTo({ top, behavior: "smooth" });
      return;
    }

    mobileStepRefs.current[index]?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      block: "start",
    });
  }

  useEffect(() => {
    const pinQuery = window.matchMedia(PIN_QUERY);
    let frame = 0;
    let observer: IntersectionObserver | undefined;

    const scheduleUpdate = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        if (!pinQuery.matches) return;

        const section = sectionRef.current;
        const stage = stageRef.current;
        if (!section || !stage) return;

        const topOffset = Number.parseFloat(window.getComputedStyle(stage).top) || 72;
        const travel = Math.max(1, section.clientHeight - stage.clientHeight);
        const travelled = Math.max(0, topOffset - section.getBoundingClientRect().top);
        const normalized = Math.min(1, travelled / travel);
        const scaledStep = normalized * Math.max(0, steps.length - 1);
        const index = Math.min(steps.length - 1, Math.floor(scaledStep));

        stage.style.setProperty("--scene-progress", String(scaledStep - index));
        stage.style.setProperty("--scene-scroll-progress", String(normalized));
        stage.style.setProperty("--scene-parallax", (normalized * -120).toFixed(1) + "px");
        progressRef.current?.style.setProperty("transform", "scaleX(" + normalized + ")");
        setActive(index);
      });
    };

    const updateMode = () => {
      setIsPinned(pinQuery.matches);
      observer?.disconnect();
      observer = undefined;
      if (pinQuery.matches) {
        scheduleUpdate();
      } else if ("IntersectionObserver" in window) {
        observer = new IntersectionObserver(
          (entries) => {
            const visible = entries
              .filter((entry) => entry.isIntersecting)
              .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
            const index = Number((visible?.target as HTMLElement | undefined)?.dataset.sceneStep);
            if (Number.isInteger(index)) {
              setActive(index);
              progressRef.current?.style.setProperty(
                "transform",
                "scaleX(" + (steps.length > 1 ? index / (steps.length - 1) : 1) + ")",
              );
            }
          },
          { threshold: [0.35, 0.6, 0.85] },
        );
        mobileStepRefs.current.forEach((element) => element && observer?.observe(element));
      }
    };

    pinQuery.addEventListener("change", updateMode);
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });
    updateMode();

    return () => {
      pinQuery.removeEventListener("change", updateMode);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      observer?.disconnect();
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [setActive, steps.length]);

  const activeStep = steps[activeIndex];
  const sectionStyle = {
    "--scene-height": steps.length * durationPerStep + "svh",
  } as CSSProperties;

  return (
    <Translate>
      <section
        ref={sectionRef}
        id={id}
        className={`scroll-scene-pin border-y border-white/10 ${sectionClassName}`}
        style={sectionStyle}
      >
        <div
          ref={stageRef}
          tabIndex={0}
          role="region"
          aria-label={title + " scroll presentation"}
          aria-hidden={!isPinned}
          inert={!isPinned}
          className="scroll-scene-stage neural-field"
          onKeyDown={(event) => {
            if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
            event.preventDefault();
            goToStep(activeIndex + (event.key === "ArrowRight" ? 1 : -1));
          }}
        >
          <div className="mx-auto flex h-full w-full max-w-7xl flex-1 flex-col justify-between px-5 sm:px-8 lg:px-12">
            <div className="scroll-scene-header flex items-center justify-between gap-4 border-b border-white/10 py-3 sm:py-4">
              <div className="flex min-w-0 items-center gap-3">
                <span className="font-mono text-[10px] font-medium uppercase tracking-[0.22em] text-[#7dd3fc]">
                  {eyebrow}
                </span>
                <span className="hidden text-white/20 sm:inline">/</span>
                <span className="hidden truncate text-xs font-medium text-white/75 md:inline">
                  {title}
                </span>
              </div>
              <div className="flex shrink-0 items-center gap-3">
                <span className="font-mono text-xs tabular-nums tracking-wider text-[#38bdf8]">
                  {String(activeIndex + 1).padStart(2, "0")}{" "}
                  <span className="text-white/30">/</span> {String(steps.length).padStart(2, "0")}
                </span>
                <span className="rounded-full border border-[#38bdf8]/30 bg-[#38bdf8]/10 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-[#7dd3fc]">
                  {activeIndex < 2
                    ? "Problem Exploration"
                    : activeIndex === 2
                      ? "System Diagnosis"
                      : activeIndex < steps.length - 1
                        ? "Workflow Construction"
                        : "Connected Expertise"}
                </span>
              </div>
            </div>

            <div className="scroll-scene-content grid flex-1 min-h-0 items-center gap-6 py-2 sm:py-3 lg:grid-cols-[0.8fr_1.2fr] lg:gap-10">
              <div className="scroll-scene-copy flex flex-col justify-center max-w-xl transition-all duration-300 ease-out">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38bdf8]">
                  {activeStep.eyebrow}
                </p>
                <h3 className="mt-3 font-display text-2xl leading-tight tracking-[-0.03em] text-white sm:text-3xl lg:text-[2.25rem] lg:leading-[1.18]">
                  {activeStep.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-[#c2bfcc] sm:text-[15px] sm:leading-7">
                  {activeStep.body}
                </p>
                {disclosure && (
                  <p className="mt-3 text-[10px] uppercase tracking-[0.12em] text-[#bae6fd]/60">
                    {disclosure}
                  </p>
                )}
              </div>
              <div className="scroll-scene-visual min-h-0 flex flex-col justify-center transition-all duration-300 ease-out">
                {renderVisual(activeIndex)}
              </div>
            </div>

            <div className="scroll-scene-footer flex items-center gap-4 py-2 sm:py-3">
              <div
                role="progressbar"
                aria-label={title + " progress"}
                aria-valuemin={1}
                aria-valuemax={steps.length}
                aria-valuenow={activeIndex + 1}
                aria-valuetext={
                  "Step " + (activeIndex + 1) + " of " + steps.length + ": " + activeStep.title
                }
                className="h-1 flex-1 overflow-hidden rounded-full bg-white/10"
              >
                <span
                  ref={progressRef}
                  className="block h-full w-full origin-left scale-x-0 rounded-full bg-[#38bdf8] transition-transform duration-150 ease-out"
                />
              </div>
              <span className="font-mono text-xs tabular-nums text-white/50">
                {String(activeIndex + 1).padStart(2, "0")} / {String(steps.length).padStart(2, "0")}
              </span>
            </div>
          </div>
          <p className="sr-only" aria-live="polite" aria-atomic="true">
            {activeStep.title}, step {activeIndex + 1} of {steps.length}
          </p>
        </div>

        <div className="scroll-scene-mobile mx-auto max-w-7xl px-5 pt-12 pb-4 sm:px-8 lg:px-12">
          <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-[#7dd3fc]">
            {eyebrow}
          </p>
          <h2 className="mt-3 font-display text-2xl leading-tight tracking-[-0.03em] text-white sm:text-3xl">
            {title}
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-white/60">{intro}</p>
          {disclosure && (
            <p className="mt-2 text-[10px] uppercase tracking-[0.12em] text-[#bae6fd]/80">
              {disclosure}
            </p>
          )}
        </div>

        <ol className="scroll-scene-mobile mx-auto max-w-7xl px-5 py-4 sm:px-8 lg:px-12">
          {steps.map((step, index) => (
            <li
              key={step.id}
              ref={(element) => {
                mobileStepRefs.current[index] = element;
              }}
              data-scene-step={index}
              data-active={activeIndex === index ? "true" : undefined}
              className="scroll-scene-mobile-step border-l border-white/15 py-6 pl-5 first:pt-2 last:pb-2 sm:pl-8"
            >
              <div className="flex items-center justify-between gap-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#38bdf8]">
                  {step.eyebrow}
                </p>
                <span className="font-mono text-[10px] tabular-nums text-white/45">
                  {String(index + 1).padStart(2, "0")} / {String(steps.length).padStart(2, "0")}
                </span>
              </div>
              <h3 className="mt-3 font-display text-2xl leading-tight text-white sm:text-3xl">
                {step.title}
              </h3>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-[#c2bfcc]">{step.body}</p>
              {renderMobileStep?.(index, activeIndex === index)}
            </li>
          ))}
        </ol>
      </section>
    </Translate>
  );
}

const problemSteps: ScrollSceneStep[] = [
  {
    id: "complexity",
    eyebrow: "01 · Business complexity",
    title: "Growth exposes the gaps between the pieces.",
    body: "People, systems, information and decisions accumulate around the work. The operating picture can become difficult to follow.",
  },
  {
    id: "disconnected-systems",
    eyebrow: "02 · Disconnected systems",
    title: "Information arrives, but context does not travel with it.",
    body: "When tools and teams hold separate pieces of the story, someone has to bridge the gaps by hand.",
  },
  {
    id: "lost-leads",
    eyebrow: "03 · Lost leads and opportunities",
    title: "An unanswered enquiry can become a missed opportunity.",
    body: "Ownership, context and follow-up can be hard to coordinate when interest arrives across different channels.",
  },
  {
    id: "manual-operations",
    eyebrow: "04 · Manual work and poor visibility",
    title: "Repeated handoffs make the state of work harder to see.",
    body: "Re-entry, waiting and repeated steps consume attention while operational signals remain fragmented.",
  },
  {
    id: "diagnosis-to-solution",
    eyebrow: "05 · Diagnose, then engineer",
    title: "Understand the work. Connect the right systems around it.",
    body: "Start with processes, data and bottlenecks. Then combine systems, automation and intelligence with human ownership designed into the flow.",
  },
];

function ProblemVisual({ index, compact = false }: { index: number; compact?: boolean }) {
  const nodes = [
    ["People", "Systems", "Information", "Decisions"],
    ["Website", "Inbox", "CRM", "Team"],
    ["New enquiry", "Waiting", "No owner", "Follow-up"],
    ["Re-enter", "Handoff", "Wait", "Low visibility"],
    ["Processes", "Data", "Bottlenecks", "Systems · Automation · Intelligence"],
  ][index];

  return (
    <div className={"story-visual " + (compact ? "story-visual-compact" : "")}>
      <div className="story-visual-topline">
        <span>KAVOLITH · OPERATING SIGNAL</span>
        <span className="story-visual-live">
          <span />{" "}
          {index === 4
            ? "SYSTEM DIAGNOSIS"
            : index === 1
              ? "DISCONNECTED SILOS"
              : "GROWTH FRICTION"}
        </span>
      </div>
      <div className={"story-node-field story-node-field-" + (index + 1)}>
        <svg
          aria-hidden="true"
          viewBox="0 0 600 280"
          preserveAspectRatio="none"
          className="story-node-wires"
        >
          <path
            d={
              index === 4
                ? "M95 76 230 140 365 76M230 140 500 76M230 140 365 214 500 214"
                : "M95 76 230 140M365 76 230 140M230 140 365 214M500 76 365 214"
            }
          />
        </svg>
        {nodes.map((node, nodeIndex) => (
          <div key={node} className={"story-node story-node-" + (nodeIndex + 1)}>
            <span className="story-node-index">0{nodeIndex + 1}</span>
            <span className="font-medium text-white/95">{node}</span>
            {index === 1 && nodeIndex === 1 && (
              <small className="text-amber-300/80">siloed context</small>
            )}
            {index === 1 && nodeIndex === 2 && (
              <small className="text-amber-300/80">manual handoff</small>
            )}
            {index === 2 && nodeIndex === 1 && <small>awaiting response</small>}
            {index === 3 && nodeIndex === 2 && <small>repeated handoff</small>}
          </div>
        ))}
        {index === 4 && <span className="story-node-core">Connected work</span>}
      </div>
      <p className="story-visual-caption">
        {index === 4
          ? "A considered system response, shaped around the diagnosis"
          : "Illustrative operating pattern · not a live business-system view"}
      </p>
    </div>
  );
}

const workflowSteps: ScrollSceneStep[] = [
  {
    id: "lead-enquiry",
    eyebrow: "01 · Lead enquiry",
    title: "Receive the signal.",
    body: "An enquiry enters through a business-approved channel. Its source and original context remain part of the record.",
  },
  {
    id: "capture",
    eyebrow: "02 · Capture",
    title: "Keep the useful context together.",
    body: "Capture the information the team needs, with validation and a clear route for incomplete submissions.",
  },
  {
    id: "qualification",
    eyebrow: "03 · Qualification",
    title: "Apply agreed intake criteria.",
    body: "Qualification rules are designed with the business and can route uncertain cases for human review.",
  },
  {
    id: "intent",
    eyebrow: "04 · Intent detection",
    title: "Surface what the person is asking for.",
    body: "The illustrative flow identifies expressed need and urgency from the enquiry content; it does not claim a live model is connected.",
  },
  {
    id: "assignment",
    eyebrow: "05 · Assignment",
    title: "Give the next action an owner.",
    body: "Route the enquiry to an appropriate team or person, preserving the details needed to respond.",
  },
  {
    id: "crm",
    eyebrow: "06 · CRM synchronisation",
    title: "Keep the working record aligned.",
    body: "A designed integration can create or update a CRM record, with duplicate and failure handling defined during implementation.",
  },
  {
    id: "follow-up",
    eyebrow: "07 · Follow-up",
    title: "Make the next step visible.",
    body: "A follow-up task or reminder can be prepared for the responsible person; a human remains accountable for the conversation.",
  },
  {
    id: "reporting",
    eyebrow: "08 · Monitoring and reporting",
    title: "See exceptions as well as progress.",
    body: "A production workflow should surface failures, retries and operational status for review. This demonstration is not connected to live systems.",
  },
];

const divisionAndSectorStep: ScrollSceneStep = {
  id: "divisions-and-industries",
  eyebrow: "12 · Connected enterprise expertise",
  title: "One connected group. Four focused divisions.",
  body: "Kavolith Group brings business transformation, workflow automation, enterprise intelligence, and revenue intelligence together. The right combination depends on the work and the industry around it.",
};

export const kavolithJourneySteps: ScrollSceneStep[] = [
  { ...problemSteps[0], eyebrow: "01 · Business complexity" },
  { ...problemSteps[1], eyebrow: "02 · Disconnected systems" },
  { ...problemSteps[4], eyebrow: "03 · Diagnose, then engineer" },
  { ...workflowSteps[0], eyebrow: "04 · Lead enquiry" },
  { ...workflowSteps[1], eyebrow: "05 · Lead capture & context" },
  { ...workflowSteps[2], eyebrow: "06 · Intake qualification" },
  { ...workflowSteps[3], eyebrow: "07 · Intent detection" },
  { ...workflowSteps[4], eyebrow: "08 · Action assignment" },
  { ...workflowSteps[5], eyebrow: "09 · CRM synchronisation" },
  { ...workflowSteps[6], eyebrow: "10 · Follow-up preparation" },
  { ...workflowSteps[7], eyebrow: "11 · Monitoring and reporting" },
  divisionAndSectorStep,
];

export function KavolithJourney() {
  return (
    <ScrollScrubScene
      id="kavolith-journey"
      eyebrow="Kavolith Group · from signal to system"
      title="From the way work happens to a system that works together."
      intro="Follow one continuous story: find the friction, understand the operation, build the workflow, then bring the right expertise to the industry."
      disclosure="Workflow visuals are illustrative · no live business systems are connected"
      steps={kavolithJourneySteps}
      durationPerStep={78}
      getVisualKey={(index) =>
        index >= 3 && index < kavolithJourneySteps.length - 1
          ? "visual-workflow"
          : `visual-${index}`
      }
      renderVisual={(index) => {
        if (index < 2) return <ProblemVisual index={index} />;
        if (index === 2) return <ProblemVisual index={4} />;
        if (index < kavolithJourneySteps.length - 1)
          return (
            <WorkflowMap activeIndex={index - 3} progress={(index - 2) / workflowSteps.length} />
          );
        return <ExpertiseVisual />;
      }}
      renderMobileStep={(index, active) => {
        if (index < 2) return <ProblemVisual index={index} compact />;
        if (index === 2) return <ProblemVisual index={4} compact />;
        if (index < kavolithJourneySteps.length - 1)
          return <WorkflowMobileNode step={workflowSteps[index - 3]} active={active} />;
        return <ExpertiseVisual compact />;
      }}
    />
  );
}

export function WorkflowConstruction() {
  return (
    <ScrollScrubScene
      id="workflow-construction"
      eyebrow="Kavolith Automation · illustrative workflow"
      title="From lead enquiry to follow-up, one engineered flow."
      intro="Scroll to build the sequence step by step. The diagram describes a possible design; no CRM or third-party integration is connected here."
      disclosure="Illustrative demonstration · no live systems or data"
      steps={workflowSteps}
      renderVisual={(index) => <WorkflowMap activeIndex={index} />}
      renderMobileStep={(index, active) => (
        <WorkflowMobileNode step={workflowSteps[index]} active={active} />
      )}
    />
  );
}

function ExpertiseVisual({ compact = false }: { compact?: boolean }) {
  const divisions = [
    ["01", "Kavolith", "Business transformation"],
    ["02", "Kavolith Automation", "Workflows & integrations"],
    ["03", "Kavolith Intelligence", "Enterprise AI workforce"],
    ["04", "CogniLeads OS", "Revenue intelligence"],
  ];
  const industries = [
    "RO & water treatment",
    "Real estate",
    "Law firms",
    "Education · application area",
    "Hospitality & retail",
    "Dental & fitness",
  ];

  return (
    <div className={`expertise-visual ${compact ? "expertise-visual-compact" : ""}`}>
      <div className="expertise-visual-heading">
        <span>CONNECTED EXPERTISE</span>
        <span>INDUSTRY AWARE</span>
      </div>
      <div className="expertise-division-grid">
        {divisions.map(([number, name, focus]) => (
          <div className="expertise-division" key={number}>
            <span>{number}</span>
            <strong>{name}</strong>
            <small>{focus}</small>
          </div>
        ))}
      </div>
      <div className="expertise-industry-list" role="list" aria-label="Industry categories">
        {industries.map((industry) => (
          <span key={industry} role="listitem">
            {industry}
          </span>
        ))}
      </div>
      <p className="expertise-visual-note">
        Sector labels show relevant applications and do not imply a published client project.
      </p>
    </div>
  );
}

export function AutomationInfrastructure() {
  const services = [
    ["01", "Lead capture", "Keep source and enquiry context together."],
    ["02", "CRM synchronisation", "Keep the working record aligned."],
    ["03", "Invoice preparation", "Prepare repeatable billing steps for review."],
    ["04", "Follow-up", "Make the next owner and action visible."],
    ["05", "Error handling & monitoring", "Surface failures, retries and workflow status."],
  ];

  return (
    <Translate>
      <section id="automation-infrastructure" className="border-b border-white/10 bg-[#090d16]">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-[#7dd3fc]">
                Kavolith Automation · connected infrastructure
              </p>
              <h2 className="mt-4 max-w-3xl font-display text-2xl leading-tight tracking-[-0.03em] text-white sm:text-3xl">
                Separate workflows, one operating picture.
              </h2>
            </div>
            <p className="max-w-md text-xs leading-6 text-white/55">
              Illustrative architecture only · no CRM, invoicing, messaging or monitoring service is
              connected here.
            </p>
          </div>
          <ol className="automation-infrastructure-flow mt-9">
            {services.map(([number, title, detail]) => (
              <li key={number} className="automation-infrastructure-node">
                <span className="font-mono text-[10px] tracking-[0.14em] text-[#38bdf8]">
                  {number}
                </span>
                <h3 className="mt-3 text-sm font-medium text-white">{title}</h3>
                <p className="mt-2 text-xs leading-5 text-white/55">{detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </Translate>
  );
}

function WorkflowMap({
  activeIndex,
  progress = (activeIndex + 1) / workflowSteps.length,
}: {
  activeIndex: number;
  progress?: number;
}) {
  return (
    <div
      className="workflow-map"
      role="group"
      aria-label="Eight-stage illustrative lead workflow"
      style={
        {
          "--workflow-wire-offset": String(Math.max(0, Math.min(100, (1 - progress) * 100))),
        } as CSSProperties
      }
    >
      <div className="workflow-map-topline">
        <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#7dd3fc]">
          AUTOMATION CIRCUIT · STAGE {String(activeIndex + 1).padStart(2, "0")} OF 08
        </span>
        <span className="inline-flex items-center gap-1.5 font-mono text-[9px] text-white/50">
          <span className="h-1.5 w-1.5 rounded-full bg-[#38bdf8] animate-pulse motion-reduce:animate-none" />
          ACTIVE WIRE
        </span>
      </div>
      <div className="relative flex-1 min-h-0 flex items-center my-1">
        <svg
          aria-hidden="true"
          viewBox="0 0 800 340"
          preserveAspectRatio="none"
          className="workflow-map-wire"
        >
          <path d="M94 74H706Q758 74 758 124V216Q758 266 706 266H94" />
          <path
            className="workflow-map-wire-active"
            d="M94 74H706Q758 74 758 124V216Q758 266 706 266H94"
            pathLength="100"
          />
        </svg>
        <ol className="workflow-map-nodes w-full">
          {workflowSteps.map((step, index) => (
            <li
              key={step.id}
              className={
                index === activeIndex
                  ? "workflow-map-node is-active"
                  : index < activeIndex
                    ? "workflow-map-node is-complete"
                    : "workflow-map-node"
              }
            >
              <span className="workflow-map-dot">
                {index < activeIndex ? "✓" : String(index + 1).padStart(2, "0")}
              </span>
              <span className="workflow-map-label truncate">{step.eyebrow.split(" · ")[1]}</span>
            </li>
          ))}
        </ol>
      </div>
      <p className="workflow-map-note">
        Intake · qualification · routing · CRM · follow-up · exception review
      </p>
    </div>
  );
}

function WorkflowMobileNode({ step, active }: { step: ScrollSceneStep; active: boolean }) {
  return (
    <div className={"workflow-mobile-node " + (active ? "is-active" : "")}>
      <span>{step.eyebrow}</span>
      <p>{step.title}</p>
    </div>
  );
}

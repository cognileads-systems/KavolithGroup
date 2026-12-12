import { useEffect, useRef, useState } from "react";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Headphones,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Workflow,
} from "lucide-react";
import { Translate } from "@/i18n";
import { CONSULTATION_URL } from "@/components/site/site-nav";
import { FlipRevealGrid, FlipRevealItem } from "@/components/site/horizontal-story";

const chapters = [
  ["01", "AI Automation", "ai-automation", "presented"],
  ["02", "AI Voice & Reception", "ai-voice-preview", "preview"],
  ["03", "AI Workforce", "digital-employees", "simulation"],
  ["04", "Revenue Intelligence", "cognileads-os", "concept"],
  ["05", "CRM & Business Systems", "workflow-construction", "simulation"],
  ["06", "Websites & Digital Experiences", "project-showcase", "media"],
  ["07", "Website Intelligence", "website-intelligence", "prototype"],
  ["08", "AI Knowledge Systems", "kavolith-lab", "exploration"],
  ["09", "API & Systems Integration", "workflow-construction", "simulation"],
  ["10", "Growth & Visibility Systems", "chapter-growth-visibility", "future"],
] as const;

const futureChapters = chapters.filter(([, , , status]) => status === "future");

export function HomePresentationIntro() {
  return (
    <Translate>
      <section
        id="introduction"
        className="relative overflow-hidden border-b border-white/10 bg-[#0a1120]/80"
      >
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[.7fr_1.3fr] lg:items-end lg:gap-20 lg:px-12 lg:py-24">
          <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-[#7dd3fc]">
            Kavolith Group · Business transformation & systems engineering
          </p>
          <div>
            <h2 className="max-w-4xl font-display text-3xl leading-tight tracking-[-0.035em] text-white sm:text-4xl lg:text-5xl">
              Intelligence belongs in the way your business works.
            </h2>
            <p className="mt-5 max-w-3xl text-sm leading-7 text-[#b2afbd] sm:text-base sm:leading-8">
              Kavolith connects business understanding with systems, automation and applied
              intelligence—starting with the work itself, then engineering a response around it.
            </p>
            <a
              href="#kavolith-journey"
              className="mt-7 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-white transition-colors hover:text-[#e0f2fe] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7dd3fc]"
            >
              See the business challenge <ArrowDownRight aria-hidden="true" className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>
    </Translate>
  );
}

export function HomeServiceIndex() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const panelRefs = useRef<Array<HTMLElement | null>>([]);
  const dragRef = useRef<{ startX: number; scrollY: number; moved: boolean } | null>(null);
  const activeRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPinned, setIsPinned] = useState(false);

  function goToChapter(index: number) {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return;

    if (
      window.matchMedia(
        "(min-width: 64rem) and (min-height: 42rem) and (prefers-reduced-motion: no-preference)",
      ).matches
    ) {
      const navHeight = Number.parseFloat(window.getComputedStyle(stage).top) || 72;
      const travel = Math.max(0, section.clientHeight - stage.clientHeight);
      const progress = index / (chapters.length - 1);
      const top =
        window.scrollY + section.getBoundingClientRect().top - navHeight + travel * progress;
      window.scrollTo({
        top,
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
      });
      return;
    }

    panelRefs.current[index]?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
      block: "start",
    });
  }

  useEffect(() => {
    const pinnedQuery = window.matchMedia(
      "(min-width: 64rem) and (min-height: 42rem) and (prefers-reduced-motion: no-preference)",
    );
    let frame = 0;
    let observer: IntersectionObserver | undefined;

    const setActive = (index: number) => {
      if (index === activeRef.current) return;
      activeRef.current = index;
      setActiveIndex(index);
    };

    const updateScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const section = sectionRef.current;
        const stage = stageRef.current;
        if (!section || !stage) return;

        if (pinnedQuery.matches) {
          const navHeight = Number.parseFloat(window.getComputedStyle(stage).top) || 72;
          const maxTravel = Math.max(1, section.clientHeight - stage.clientHeight);
          const travelled = Math.max(0, navHeight - section.getBoundingClientRect().top);
          const progress = Math.min(1, travelled / maxTravel);
          if (trackRef.current) {
            trackRef.current.style.transform = `translate3d(${-progress * (chapters.length - 1) * 10}%, 0, 0)`;
          }
          progressRef.current?.style.setProperty("transform", `scaleX(${progress})`);
          setActive(Math.min(chapters.length - 1, Math.round(progress * (chapters.length - 1))));
        }
      });
    };

    const setupMode = () => {
      setIsPinned(pinnedQuery.matches);
      observer?.disconnect();
      observer = undefined;
      if (!pinnedQuery.matches && "IntersectionObserver" in window) {
        observer = new IntersectionObserver(
          (entries) => {
            const mostVisible = entries
              .filter((entry) => entry.isIntersecting)
              .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
            const index = Number(
              (mostVisible?.target as HTMLElement | undefined)?.dataset.chapterIndex,
            );
            if (Number.isInteger(index)) {
              setActive(index);
              progressRef.current?.style.setProperty(
                "transform",
                `scaleX(${index / (chapters.length - 1)})`,
              );
            }
          },
          { threshold: [0.35, 0.6, 0.85] },
        );
        panelRefs.current.forEach((panel) => panel && observer?.observe(panel));
        trackRef.current?.style.removeProperty("transform");
      }
      updateScroll();
    };

    pinnedQuery.addEventListener("change", setupMode);
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll, { passive: true });
    setupMode();

    return () => {
      pinnedQuery.removeEventListener("change", setupMode);
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
      observer?.disconnect();
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  function handlePointerDown(event: React.PointerEvent<HTMLDivElement>) {
    if (!isPinned || event.pointerType !== "mouse" || event.button !== 0) return;
    if ((event.target as HTMLElement).closest("a, button")) return;
    dragRef.current = { startX: event.clientX, scrollY: window.scrollY, moved: false };
  }

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    const drag = dragRef.current;
    if (!drag || event.pointerType !== "mouse") return;
    const distance = event.clientX - drag.startX;
    if (Math.abs(distance) > 8) drag.moved = true;
    if (drag.moved) window.scrollTo({ top: drag.scrollY - distance, behavior: "instant" });
  }

  function handlePointerUp() {
    if (!dragRef.current?.moved) {
      dragRef.current = null;
      return;
    }
    window.setTimeout(() => {
      dragRef.current = null;
    }, 0);
  }

  return (
    <Translate>
      <section
        ref={sectionRef}
        id="capability-chapters"
        className="capability-pin border-b border-white/10 bg-[#090d16]"
      >
        <div
          ref={stageRef}
          tabIndex={0}
          role="region"
          aria-label="Capability chapters. Use the arrow keys to change chapter."
          className="capability-stage neural-field"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={() => (dragRef.current = null)}
          onClickCapture={(event) => {
            if (!dragRef.current?.moved) return;
            event.preventDefault();
            event.stopPropagation();
            dragRef.current = null;
          }}
          onKeyDown={(event) => {
            if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
            event.preventDefault();
            goToChapter(
              Math.max(
                0,
                Math.min(chapters.length - 1, activeIndex + (event.key === "ArrowRight" ? 1 : -1)),
              ),
            );
          }}
        >
          <div className="chapter-stage-header mx-auto w-full max-w-7xl px-5 pt-8 sm:px-8 lg:px-12 lg:pt-10">
            <div className="flex flex-wrap items-end justify-between gap-5">
              <div className="max-w-2xl">
                <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-[#7dd3fc]">
                  A connected capability map · chapters 01—10
                </p>
                <h2 className="mt-3 font-display text-2xl leading-tight tracking-[-0.03em] text-white sm:text-3xl lg:text-4xl">
                  Capabilities engineered around the work.
                </h2>
                <p className="mt-2 hidden text-sm text-white/55 lg:block">
                  Scroll vertically to move through the chapters. Drag the presentation or use the
                  controls.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="mr-2 hidden font-mono text-xs tabular-nums text-white/60 sm:inline">
                  {String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {String(chapters.length).padStart(2, "0")}
                </span>
                <button
                  type="button"
                  aria-label="Previous capability chapter"
                  aria-controls="capability-chapter-track"
                  disabled={activeIndex === 0}
                  onClick={() => goToChapter(Math.max(0, activeIndex - 1))}
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/20 text-white transition-colors hover:border-[#38bdf8] hover:text-[#e0f2fe] disabled:cursor-not-allowed disabled:opacity-35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7dd3fc]"
                >
                  <ArrowRight aria-hidden="true" className="h-4 w-4 rotate-180" />
                </button>
                <button
                  type="button"
                  aria-label="Next capability chapter"
                  aria-controls="capability-chapter-track"
                  disabled={activeIndex === chapters.length - 1}
                  onClick={() => goToChapter(Math.min(chapters.length - 1, activeIndex + 1))}
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/20 text-white transition-colors hover:border-[#38bdf8] hover:text-[#e0f2fe] disabled:cursor-not-allowed disabled:opacity-35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7dd3fc]"
                >
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          <div
            ref={trackRef}
            id="capability-chapter-track"
            role="region"
            aria-label="Kavolith capability chapters"
            className="capability-track"
            onKeyDown={(event) => {
              if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
              event.preventDefault();
              goToChapter(
                Math.max(
                  0,
                  Math.min(
                    chapters.length - 1,
                    activeIndex + (event.key === "ArrowRight" ? 1 : -1),
                  ),
                ),
              );
            }}
          >
            {chapters.map(([number, title, id, status], index) => {
              const descriptions = [
                "Explore how an enquiry can move from capture to clear team ownership.",
                "A simulated appointment enquiry preview, with human escalation and no live phone connection.",
                "Kavolith Intelligence brings enterprise AI workforce capabilities into business workflows.",
                "CogniLeads OS is Kavolith Group’s revenue intelligence platform.",
                "Workflow automation and API integrations connect processes to the systems teams use.",
                "Project category destinations are available; approved screenshots and evidence remain to be added.",
                "A product journey prototype only; this page does not inspect a website or generate a report.",
                "An exploration area for connecting approved knowledge sources with answer workflows.",
                "API and systems integration as part of connected business workflows.",
                "Detailed chapter presentation planned for a later stage.",
              ];
              const statusLabel =
                status === "presented"
                  ? "Presentation available"
                  : status === "preview"
                    ? "Simulated preview"
                    : status === "prototype"
                      ? "Prototype"
                      : status === "simulation"
                        ? "Simulation"
                        : status === "concept"
                          ? "Product concept"
                          : status === "media"
                            ? "Media pending"
                            : status === "exploration"
                              ? "Exploration"
                              : "Future chapter";
              const actionLabel =
                status === "presented"
                  ? "View AI Automation walkthrough"
                  : status === "preview"
                    ? "View simulated voice preview"
                    : status === "prototype"
                      ? "View WIE prototype"
                      : status === "simulation"
                        ? "View simulation"
                        : status === "concept"
                          ? "View product concept"
                          : status === "media"
                            ? "View project media slots"
                            : status === "exploration"
                              ? "Explore Lab areas"
                              : "See future chapter note";

              return (
                <article
                  key={number}
                  ref={(element) => {
                    panelRefs.current[index] = element;
                  }}
                  data-chapter-index={index}
                  aria-hidden={isPinned && activeIndex !== index}
                  inert={isPinned && activeIndex !== index}
                  aria-label={`Chapter ${number} of ${String(chapters.length).padStart(2, "0")}: ${title}`}
                  className={`capability-panel ${activeIndex === index ? "is-active" : ""}`}
                >
                  <div className="chapter-panel-content relative mx-auto grid w-full max-w-7xl content-center gap-8 px-5 py-10 sm:px-8 lg:grid-cols-[.7fr_1.3fr] lg:items-center lg:gap-16 lg:px-12 lg:py-8">
                    <div className="relative flex min-h-40 items-end border-b border-white/10 pb-6 sm:min-h-52 lg:min-h-[min(52vh,440px)] lg:border-b-0 lg:border-r lg:pb-0 lg:pr-12">
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute left-0 top-0 font-display text-[clamp(8rem,24vw,20rem)] font-semibold leading-[.75] tracking-[-0.09em] text-white/[0.035]"
                      >
                        {number}
                      </span>
                      <div className="relative">
                        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#38bdf8]">
                          Kavolith Group · Chapter {number}
                        </p>
                        <p className="mt-3 text-xs uppercase tracking-[0.15em] text-white/55">
                          {statusLabel}
                        </p>
                      </div>
                    </div>
                    <div className="max-w-3xl">
                      <h3 className="max-w-3xl font-display text-4xl leading-[1.02] tracking-[-0.045em] text-white sm:text-5xl lg:text-6xl xl:text-7xl">
                        {title}
                      </h3>
                      <p className="mt-5 max-w-2xl text-sm leading-7 text-[#c2bfcc] sm:mt-7 sm:text-base sm:leading-8">
                        {descriptions[index]}
                      </p>
                      <a
                        href={`#${id}`}
                        onClickCapture={(event) => {
                          if (!dragRef.current?.moved) return;
                          event.preventDefault();
                          event.stopPropagation();
                          dragRef.current = null;
                        }}
                        className="mt-7 inline-flex min-h-12 items-center gap-3 rounded-lg border border-white/20 px-5 text-sm font-medium text-white transition-colors hover:border-[#38bdf8]/70 hover:text-[#e0f2fe] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#7dd3fc] sm:mt-9"
                      >
                        {actionLabel} <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="chapter-stage-footer mx-auto flex w-full max-w-7xl items-center gap-4 px-5 pb-7 sm:px-8 lg:px-12">
            <div
              role="progressbar"
              aria-label="Capability chapter progress"
              aria-valuemin={1}
              aria-valuemax={chapters.length}
              aria-valuenow={activeIndex + 1}
              aria-valuetext={`Chapter ${activeIndex + 1} of ${chapters.length}: ${chapters[activeIndex][1]}`}
              className="h-1 flex-1 overflow-hidden rounded-full bg-white/10"
            >
              <span
                ref={progressRef}
                className="block h-full w-full origin-left scale-x-0 rounded-full bg-[#38bdf8]"
              />
            </div>
            <span className="shrink-0 font-mono text-xs tabular-nums text-white/65">
              {String(activeIndex + 1).padStart(2, "0")} <span className="text-white/35">/</span>{" "}
              {String(chapters.length).padStart(2, "0")}
            </span>
          </div>
          <p className="sr-only" aria-live="polite" aria-atomic="true">
            Chapter {activeIndex + 1} of {chapters.length}: {chapters[activeIndex][1]}
          </p>
        </div>
      </section>
    </Translate>
  );
}

export function AutomationChapter() {
  return (
    <Translate>
      <section id="ai-automation" className="scroll-mt-24 border-y border-white/10 bg-[#0a1120]/80">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:items-end lg:gap-20">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-[#7dd3fc]">
                Chapter 01 · Kavolith Automation
              </p>
              <h2 className="mt-5 font-display text-4xl leading-tight tracking-[-0.035em] text-white sm:text-5xl">
                AI automation, engineered around the work.
              </h2>
            </div>
            <p className="max-w-2xl text-sm leading-7 text-[#b2afbd] sm:text-base sm:leading-8">
              Enquiries can stall when details arrive in one place, ownership sits in another and
              follow-up depends on memory. The answer begins by mapping the handoffs—not by
              automating a process no one has understood.
            </p>
          </div>

          <ol className="relative mt-10 grid gap-3 md:grid-cols-3">
            {[
              ["The problem", "Enquiry details arrive across forms, inboxes and calls."],
              [
                "The consequence",
                "Context gets re-entered, ownership is unclear and response can wait.",
              ],
              [
                "The engineered response",
                "Connect capture, routing and team follow-up with clear human ownership.",
              ],
            ].map(([title, copy], index) => (
              <li
                key={title}
                className="border-l border-[#38bdf8]/55 bg-[#090d16]/60 px-5 py-5 sm:px-6 sm:py-6"
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.17em] text-[#38bdf8]">
                  0{index + 1} · {title}
                </p>
                <p className="mt-3 text-sm leading-6 text-white/75">{copy}</p>
              </li>
            ))}
          </ol>

          <div className="mt-8 overflow-hidden border border-[#38bdf8]/25 bg-[#090d16]/90 shadow-[0_24px_90px_rgba(0,0,0,0.3)] sm:mt-10">
            <div className="p-5 sm:p-8 lg:p-10">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <Workflow aria-hidden="true" className="h-5 w-5 text-[#7dd3fc]" />
                  <h3 className="font-display text-xl text-white sm:text-2xl">
                    A connected enquiry flow
                  </h3>
                </div>
                <span className="rounded-full border border-[#38bdf8]/30 bg-[#38bdf8]/10 px-3 py-1.5 text-[9px] uppercase tracking-[0.14em] text-[#e0f2fe]">
                  Illustrative workflow
                </span>
              </div>
              <p className="mt-2 max-w-2xl text-xs leading-5 text-white/50">
                Final steps depend on the systems, ownership and approval rules in use.
              </p>
              <div
                role="group"
                aria-label="Illustrative enquiry automation stages"
                className="mt-7 grid gap-3 md:grid-cols-[1fr_auto_1fr_auto_1fr] md:items-center lg:mt-9"
              >
                <FlowNode number="01" title="Enquiry arrives" detail="Website form or inbox" />
                <ArrowRight
                  aria-hidden="true"
                  className="mx-auto h-4 w-4 rotate-90 text-[#38bdf8] md:rotate-0"
                />
                <FlowNode number="02" title="Capture & route" detail="Rules + shared record" />
                <ArrowRight
                  aria-hidden="true"
                  className="mx-auto h-4 w-4 rotate-90 text-[#38bdf8] md:rotate-0"
                />
                <FlowNode number="03" title="Team follows up" detail="Named owner + context" />
              </div>
              <svg
                aria-hidden="true"
                className="mt-5 h-7 w-full text-[#38bdf8]/60"
                viewBox="0 0 600 28"
                fill="none"
                preserveAspectRatio="none"
              >
                <path
                  d="M20 2v12c0 7 5 12 12 12h536c7 0 12-5 12-12V2"
                  stroke="currentColor"
                  strokeDasharray="4 5"
                />
                <path d="m574 6 6-5 6 5" stroke="currentColor" />
              </svg>
              <p className="mt-1 text-center text-xs text-white/55">
                Status and context return to the team’s working view
              </p>
            </div>
          </div>

          <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_auto] lg:items-center">
            <div className="border-l border-[#38bdf8]/55 bg-[#101d30] px-5 py-5 sm:px-7 sm:py-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#7dd3fc]">
                Example · appointment enquiry
              </p>
              <p className="mt-5 font-display text-2xl leading-snug text-white">
                “Can I book a consultation next week?”
              </p>
              <ol className="mt-5 grid gap-3 text-sm leading-6 text-white/65 sm:grid-cols-3 sm:gap-5">
                <li className="flex gap-3">
                  <span className="font-mono text-xs text-[#38bdf8]">01</span>
                  <span>The enquiry and preferred time are captured together.</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-mono text-xs text-[#38bdf8]">02</span>
                  <span>The appropriate team member receives the context to respond.</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-mono text-xs text-[#38bdf8]">03</span>
                  <span>Any confirmation or escalation follows the business’s agreed process.</span>
                </li>
              </ol>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-stretch">
              <a
                href={CONSULTATION_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#38bdf8] px-5 text-sm font-semibold text-[#090d16] hover:bg-[#7dd3fc] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white"
              >
                Book a consultation <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex min-h-11 items-center justify-center gap-2 border border-white/15 px-5 text-sm font-medium text-white/80 hover:border-[#38bdf8]/60 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#7dd3fc]"
              >
                Send an enquiry <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </Translate>
  );
}

function FlowNode({ number, title, detail }: { number: string; title: string; detail: string }) {
  return (
    <div className="min-h-28 border border-white/15 bg-[#0a1120]/95 p-4 sm:min-h-32 sm:p-5">
      <span className="font-mono text-[10px] tracking-[0.15em] text-[#38bdf8]">{number}</span>
      <p className="mt-3 text-sm font-medium text-white">{title}</p>
      <p className="mt-1 text-xs text-white/60">{detail}</p>
    </div>
  );
}

export function VoiceReceptionPreview() {
  const [status, setStatus] = useState<"idle" | "listening" | "speaking" | "complete">("idle");
  const sectionRef = useRef<HTMLElement>(null);
  const autoPlayTriggered = useRef(false);
  const timerRef = useRef<number | null>(null);

  const startOrRestartSimulation = () => {
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setStatus("listening");
    timerRef.current = window.setTimeout(() => {
      setStatus("speaking");
      timerRef.current = window.setTimeout(() => {
        setStatus("complete");
        timerRef.current = null;
      }, 2400);
    }, 1800);
  };

  const resetSimulation = () => {
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setStatus("idle");
  };

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (
          entry.isIntersecting &&
          !autoPlayTriggered.current &&
          !window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ) {
          autoPlayTriggered.current = true;
          startOrRestartSimulation();
        }
      },
      { threshold: 0.3 },
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  return (
    <Translate>
      <section
        ref={sectionRef}
        id="ai-voice-preview"
        className="scroll-mt-24 border-b border-white/10 bg-[#090d16]/80"
      >
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-[.85fr_1.15fr] lg:items-center lg:gap-24 lg:px-12">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-[#7dd3fc]">
              Chapter 02 · AI Voice & Reception
            </p>
            <h2 className="mt-5 font-display text-3xl leading-tight tracking-[-0.03em] text-white sm:text-4xl">
              A considered first response, with a human in the loop.
            </h2>
            <p className="mt-5 text-sm leading-7 text-[#b2afbd]">
              Preview how an appointment enquiry could be acknowledged and routed. This is a
              simulated interface; it does not connect to a live voice provider or place a call.
            </p>
            <div className="mt-7 flex items-start gap-3 border-l border-[#38bdf8]/60 pl-4 text-sm leading-6 text-white/65">
              <Headphones aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-[#7dd3fc]" />
              <p>
                Human escalation: a team member confirms availability and handles requests that need
                personal judgement.
              </p>
            </div>
            <a
              href={CONSULTATION_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#38bdf8] px-5 text-sm font-semibold text-[#090d16] hover:bg-[#7dd3fc] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white"
            >
              Book a consultation <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
            </a>
            <a
              href="#contact"
              className="mt-3 inline-flex min-h-10 items-center gap-2 text-sm text-white/65 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#7dd3fc]"
            >
              Send a written enquiry <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </a>
          </div>
          <div className="border border-white/10 bg-[#0a1120] p-5 sm:p-8 shadow-[0_16px_40px_rgba(0,0,0,0.4)]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-5">
              <div>
                <p className="text-xs font-medium text-white">Reception preview</p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-[#7dd3fc]">
                  Simulated demonstration · no live call
                </p>
              </div>
              <div className="flex items-center gap-3">
                <div
                  className="flex h-5 items-end gap-1.5"
                  aria-hidden="true"
                  title="Audio signal activity"
                >
                  <span
                    className={`w-1 rounded-full bg-[#7dd3fc] transition-all duration-300 ${
                      status === "listening" || status === "speaking"
                        ? "h-3 animate-pulse"
                        : "h-1 opacity-30"
                    }`}
                  />
                  <span
                    className={`w-1 rounded-full bg-[#38bdf8] transition-all duration-300 ${
                      status === "listening" || status === "speaking"
                        ? "h-5 animate-pulse"
                        : "h-2 opacity-30"
                    }`}
                  />
                  <span
                    className={`w-1 rounded-full bg-[#67e8f9] transition-all duration-300 ${
                      status === "listening" || status === "speaking"
                        ? "h-4 animate-pulse"
                        : "h-1.5 opacity-30"
                    }`}
                  />
                  <span
                    className={`w-1 rounded-full bg-[#38bdf8] transition-all duration-300 ${
                      status === "listening" || status === "speaking"
                        ? "h-2.5 animate-pulse"
                        : "h-1 opacity-30"
                    }`}
                  />
                </div>
                <span
                  className="inline-flex items-center gap-2 text-xs text-white/70"
                  aria-live="polite"
                >
                  <span
                    aria-hidden="true"
                    className={`h-2 w-2 rounded-full ${
                      status === "listening"
                        ? "animate-pulse motion-reduce:animate-none bg-[#7dd3fc]"
                        : status === "speaking"
                          ? "animate-pulse motion-reduce:animate-none bg-[#38bdf8]"
                          : status === "complete"
                            ? "bg-emerald-400"
                            : "bg-white/30"
                    }`}
                  />
                  {status === "listening"
                    ? "Listening (simulated)"
                    : status === "speaking"
                      ? "Responding (simulated)"
                      : status === "complete"
                        ? "Simulation complete"
                        : "Ready"}
                </span>
              </div>
            </div>

            <div
              className="min-h-36 py-7"
              aria-label="Simulated appointment conversation transcript"
            >
              <p className="text-[10px] uppercase tracking-[0.18em] text-white/60">Transcript</p>
              <div
                className="mt-4 grid gap-3 sm:gap-4"
                role="log"
                aria-live="polite"
                aria-relevant="additions text"
              >
                <div
                  className={`max-w-[92%] border-l-2 px-4 py-3 transition-all duration-500 sm:max-w-[82%] ${
                    status === "listening"
                      ? "border-[#7dd3fc] bg-[#38bdf8]/15 shadow-[0_0_20px_rgba(56,189,248,0.15)] translate-x-1"
                      : status === "speaking" || status === "complete"
                        ? "border-white/30 bg-[#090d16]/80"
                        : "border-white/10 bg-[#090d16]/50 opacity-40"
                  }`}
                >
                  <p className="text-[10px] uppercase tracking-[0.14em] text-white/45">
                    Caller · appointment enquiry
                  </p>
                  <p className="mt-2 text-sm leading-6 text-white/80">
                    “I’d like to arrange a consultation next week for 50+ enterprise seats.”
                  </p>
                </div>
                <div
                  className={`ml-auto max-w-[92%] border-r-2 px-4 py-3 text-right transition-all duration-500 sm:max-w-[82%] ${
                    status === "speaking"
                      ? "border-[#38bdf8] bg-[#38bdf8]/15 shadow-[0_0_20px_rgba(56,189,248,0.15)] -translate-x-1"
                      : status === "complete"
                        ? "border-[#38bdf8]/70 bg-[#38bdf8]/5"
                        : "border-white/10 bg-[#090d16]/50 opacity-30"
                  }`}
                >
                  <p className="text-[10px] uppercase tracking-[0.14em] text-white/45">
                    Reception · simulated response
                  </p>
                  <p className="mt-2 text-sm leading-6 text-white/80">
                    “I can note your preferred time and enterprise scope. A Kavolith team member
                    will confirm availability.”
                  </p>
                </div>
              </div>
              {status === "complete" && (
                <div className="mt-4 flex items-center gap-2.5 rounded border border-[#38bdf8]/35 bg-[#38bdf8]/10 px-3.5 py-2.5 text-xs text-[#bae6fd]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#38bdf8] animate-pulse" />
                  <span>
                    Consultation context captured · Routed to account schedule with team owner
                    assigned
                  </span>
                </div>
              )}
            </div>

            <div className="flex flex-col gap-3 border-t border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs leading-5 text-white/45">
                No microphone access or audio connection is used.
              </p>
              <div className="flex items-center gap-2">
                {status !== "idle" && (
                  <button
                    type="button"
                    onClick={resetSimulation}
                    className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded border border-white/15 bg-[#090d16] px-3 text-xs text-white/70 hover:text-white"
                  >
                    <RotateCcw className="h-3 w-3 text-[#7dd3fc]" />
                    Reset
                  </button>
                )}
                <button
                  type="button"
                  onClick={startOrRestartSimulation}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#38bdf8] px-5 text-sm font-semibold text-[#090d16] hover:bg-[#7dd3fc] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white"
                >
                  {status === "idle"
                    ? "Start simulated demo"
                    : status === "complete"
                      ? "Replay simulation"
                      : "Restart simulation"}
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Translate>
  );
}

export function WebsiteIntelligenceIntro() {
  const [submitted, setSubmitted] = useState(false);
  const [inputUrl, setInputUrl] = useState("https://example.com");
  const [activeScanIndex, setActiveScanIndex] = useState(0);
  const [isAutoCycling, setIsAutoCycling] = useState(true);
  const sectionRef = useRef<HTMLElement>(null);

  const steps = [
    ["URL submission", "A website address is supplied to begin the product flow."],
    ["Website inspection", "A proposed review of the submitted website."],
    ["Evidence extraction", "Relevant observations are gathered for review."],
    ["Analysis", "The observations are organised into findings."],
    ["Solution mapping", "Findings are connected to possible next steps."],
    ["Report", "The proposed output is a structured report."],
  ];

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    let timer: number | undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (
          entry.isIntersecting &&
          isAutoCycling &&
          !window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ) {
          if (!timer) {
            timer = window.setInterval(() => {
              setActiveScanIndex((prev) => (prev + 1) % steps.length);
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
  }, [isAutoCycling, steps.length]);

  const handleStepClick = (idx: number) => {
    setIsAutoCycling(false);
    setActiveScanIndex(idx);
  };

  return (
    <Translate>
      <section
        ref={sectionRef}
        id="website-intelligence"
        className="scroll-mt-24 border-b border-white/10 bg-[#0a1120]/80"
      >
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
          <div className="grid gap-12 lg:grid-cols-[.9fr_1.1fr] lg:items-start lg:gap-20">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-[#7dd3fc]">
                  Chapter 07 · Website Intelligence Engine
                </p>
                <span className="rounded-full border border-[#38bdf8]/35 bg-[#38bdf8]/10 px-3 py-1 text-[9px] uppercase tracking-[0.14em] text-[#e0f2fe]">
                  Presentation prototype
                </span>
              </div>
              <h2 className="mt-5 font-display text-3xl leading-tight tracking-[-0.03em] text-white sm:text-4xl">
                A structured way to turn a website review into a clear next step.
              </h2>
              <p className="mt-5 text-sm leading-7 text-[#b2afbd]">
                The journey below illustrates a proposed product flow. This page does not inspect a
                website, collect evidence, analyse content or generate a report.
              </p>
              <form
                onSubmit={(event) => {
                  event.preventDefault();
                  setSubmitted(true);
                  setIsAutoCycling(false);
                  setActiveScanIndex(5);
                }}
                className="mt-7 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row"
              >
                <label htmlFor="wie-url" className="sr-only">
                  Website URL (prototype only)
                </label>
                <input
                  id="wie-url"
                  type="url"
                  required
                  autoComplete="url"
                  value={inputUrl}
                  onChange={(e) => setInputUrl(e.target.value)}
                  placeholder="https://example.com"
                  className="min-h-12 min-w-0 flex-1 border border-white/15 bg-[#090d16] px-4 text-sm text-white placeholder:text-white/35 focus:border-[#38bdf8] focus:outline-none focus:ring-1 focus:ring-[#38bdf8]"
                />
                <button
                  type="submit"
                  className="min-h-12 bg-[#38bdf8] px-5 text-sm font-semibold text-[#090d16] hover:bg-[#7dd3fc] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white"
                >
                  Show prototype response
                </button>
              </form>

              {/* Form Status / Result Card */}
              {submitted ? (
                <div className="mt-4 rounded border border-[#38bdf8]/40 bg-[#090d16] p-4 text-xs">
                  <div className="flex items-center justify-between border-b border-white/10 pb-2">
                    <span className="font-mono text-[10px] uppercase text-[#7dd3fc]">
                      Simulated Audit Output · Prototype Preview
                    </span>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="font-mono text-[10px] text-white/40 hover:text-white"
                    >
                      Clear
                    </button>
                  </div>
                  <p className="mt-2 text-white/90">
                    Target: <span className="font-mono text-[#38bdf8]">{inputUrl}</span>
                  </p>
                  <p className="mt-1 text-white/60">
                    Simulated findings: 4 core integration opportunities mapped to Kavolith
                    Automation & CogniLeads OS.
                  </p>
                  <p className="mt-2 font-mono text-[10px] text-emerald-400">
                    Preview only: The URL stayed inside this browser. Zero external requests were
                    made.
                  </p>
                </div>
              ) : (
                <p
                  className="mt-3 min-h-5 text-xs leading-5 text-white/45"
                  role="status"
                  aria-live="polite"
                >
                  This URL field is only for the prototype interaction. It is not transmitted or
                  analysed.
                </p>
              )}
            </div>

            <div>
              {/* Controls Header for 6-Stage Journey */}
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3">
                <span className="font-mono text-[11px] text-[#7dd3fc]">
                  Interactive 6-Stage Journey · Step 0{activeScanIndex + 1} of 06
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setIsAutoCycling(!isAutoCycling)}
                    className="rounded border border-white/15 bg-[#090d16] px-2.5 py-1 text-[11px] text-white/80 hover:text-white"
                  >
                    {isAutoCycling ? "Pause Cycle" : "Resume Cycle"}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveScanIndex(0);
                      setIsAutoCycling(true);
                    }}
                    title="Replay journey from step 01"
                    className="rounded border border-white/15 bg-[#090d16] p-1 text-white/70 hover:text-white"
                  >
                    <RotateCcw className="h-3 w-3 text-[#7dd3fc]" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsAutoCycling(false);
                      setActiveScanIndex((prev) => (prev === 0 ? steps.length - 1 : prev - 1));
                    }}
                    aria-label="Previous step"
                    className="rounded border border-white/15 bg-[#090d16] p-1 text-white/70 hover:text-white"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsAutoCycling(false);
                      setActiveScanIndex((prev) => (prev + 1) % steps.length);
                    }}
                    aria-label="Next step"
                    className="rounded border border-white/15 bg-[#090d16] p-1 text-white/70 hover:text-white"
                  >
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {/* 6-Stage Interactive Grid */}
              <ol
                aria-label="Illustrative Website Intelligence Engine journey"
                className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
              >
                {steps.map((step, index) => (
                  <li
                    key={step[0]}
                    role="button"
                    tabIndex={0}
                    onClick={() => handleStepClick(index)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        handleStepClick(index);
                      }
                    }}
                    className={
                      "relative min-h-32 border p-4 sm:min-h-36 sm:p-5 transition-all duration-300 cursor-pointer " +
                      (activeScanIndex === index
                        ? "border-[#38bdf8] bg-[#38bdf8]/15 shadow-[0_0_24px_rgba(56,189,248,0.2)] -translate-y-1"
                        : "border-white/10 bg-[#090d16]/80 hover:border-white/25")
                    }
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={
                          "font-mono text-[10px] tracking-[0.16em] " +
                          (activeScanIndex === index
                            ? "text-[#e0f2fe] font-semibold"
                            : "text-[#38bdf8]")
                        }
                      >
                        0{index + 1} / 06
                      </span>
                      {index < 5 && (
                        <ArrowRight
                          aria-hidden="true"
                          className={
                            "h-3.5 w-3.5 transition-colors " +
                            (activeScanIndex === index ? "text-[#38bdf8]" : "text-white/35")
                          }
                        />
                      )}
                    </div>
                    <p
                      className={
                        "mt-4 text-sm font-medium transition-colors " +
                        (activeScanIndex === index ? "text-white" : "text-white/90")
                      }
                    >
                      {step[0]}
                    </p>
                    <p className="mt-2 text-xs leading-5 text-white/50">{step[1]}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
          <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-xl text-sm leading-6 text-white/55">
              Want to discuss how website intelligence could fit your needs?
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href={CONSULTATION_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#38bdf8] px-5 text-sm font-semibold text-[#090d16] hover:bg-[#7dd3fc] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white"
              >
                Book a consultation <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex min-h-12 items-center justify-center gap-2 border border-white/15 px-5 text-sm text-white/80 hover:border-[#38bdf8]/60 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#7dd3fc]"
              >
                Send an enquiry <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </Translate>
  );
}

export function FutureChapterAnchors() {
  return (
    <Translate>
      <section
        aria-label="Additional service chapter destinations"
        className="border-b border-white/10 bg-[#090d16]"
      >
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-12">
          <p className="text-[10px] uppercase tracking-[0.2em] text-white/60">
            Further capability chapters · detailed presentations are planned for a later stage
          </p>
          <FlipRevealGrid className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {futureChapters.map(([number, title, id], idx) => (
              <FlipRevealItem key={id} index={idx}>
                <div id={id} className="h-full scroll-mt-24 border-t border-white/10 py-4">
                  <p className="font-mono text-[10px] tracking-[0.15em] text-[#38bdf8]">{number}</p>
                  <h3 className="mt-2 text-sm font-medium text-white/75">{title}</h3>
                  <p className="mt-1 text-xs text-white/60">Chapter presentation to follow.</p>
                </div>
              </FlipRevealItem>
            ))}
          </FlipRevealGrid>
        </div>
      </section>
    </Translate>
  );
}

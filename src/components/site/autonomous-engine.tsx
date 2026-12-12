import React, { useCallback, useEffect, useRef, useState } from "react";
import { Pause, Play, ShieldAlert, CheckCircle2 } from "lucide-react";

export type RunnerStatus =
  "running" | "paused_offscreen" | "paused_hidden" | "reduced_motion" | "stopped" | "held";

export interface UseAutonomousRunnerOptions {
  /** Interval in ms between ticks while active */
  intervalMs: number;
  /** Stable or inline callback invoked on each tick */
  onTick: () => void;
  /** External hold flag (e.g., approval gate armed, revision requested, or final receipt reached) */
  externalHold?: boolean;
  /** Human-readable reason shown when externalHold is true */
  holdLabel?: string;
  /** Whether to auto-activate when the container enters the viewport (default true) */
  autoStart?: boolean;
  /** IntersectionObserver threshold (default 0.15) */
  threshold?: number;
  /** IntersectionObserver rootMargin */
  rootMargin?: string;
}

export interface AutonomousRunnerState {
  containerRef: React.RefObject<HTMLDivElement | null>;
  isHydrated: boolean;
  isInView: boolean;
  isTabVisible: boolean;
  prefersReducedMotion: boolean;
  isStopped: boolean;
  isRunning: boolean;
  status: RunnerStatus;
  holdLabel?: string;
  stop: () => void;
  resume: () => void;
  toggle: () => void;
}

/**
 * Reusable viewport-, visibility-, and reduced-motion-aware autonomous interval runner.
 * Guarantees a single active timer per instance and never runs while offscreen or tab-hidden.
 */
export function useAutonomousRunner({
  intervalMs,
  onTick,
  externalHold = false,
  holdLabel,
  autoStart = true,
  threshold = 0.02,
  rootMargin = "0px",
}: UseAutonomousRunnerOptions): AutonomousRunnerState {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const onTickRef = useRef(onTick);
  onTickRef.current = onTick;

  const [isHydrated, setIsHydrated] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [isTabVisible, setIsTabVisible] = useState(true);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isStopped, setIsStopped] = useState(!autoStart);

  // Hydration + global browser listeners (reduced-motion & tab visibility)
  useEffect(() => {
    setIsHydrated(true);

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(motionQuery.matches);
    const handleMotionChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    motionQuery.addEventListener("change", handleMotionChange);

    setIsTabVisible(!document.hidden);
    const handleVisibilityChange = () => setIsTabVisible(!document.hidden);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      motionQuery.removeEventListener("change", handleMotionChange);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  // Viewport tracking via IntersectionObserver (zero scroll listeners)
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setIsInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setIsInView(entry.isIntersecting);
        }
      },
      { threshold, rootMargin },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  const isRunning =
    isHydrated && isInView && isTabVisible && !prefersReducedMotion && !isStopped && !externalHold;

  // Single managed timer loop
  useEffect(() => {
    if (!isRunning) return;
    const id = window.setInterval(() => {
      onTickRef.current();
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [isRunning, intervalMs]);

  let status: RunnerStatus = "running";
  if (externalHold) status = "held";
  else if (prefersReducedMotion) status = "reduced_motion";
  else if (isStopped) status = "stopped";
  else if (!isTabVisible) status = "paused_hidden";
  else if (!isInView) status = "paused_offscreen";

  const stop = useCallback(() => setIsStopped(true), []);
  const resume = useCallback(() => setIsStopped(false), []);
  const toggle = useCallback(() => setIsStopped((prev) => !prev), []);

  return {
    containerRef,
    isHydrated,
    isInView,
    isTabVisible,
    prefersReducedMotion,
    isStopped,
    isRunning,
    status,
    holdLabel,
    stop,
    resume,
    toggle,
  };
}

/**
 * Lightweight IntersectionObserver hook for staggered 3D card & architecture reveals.
 * Immediately reveals elements when reduced-motion is preferred so content is never hidden.
 */
export function useInViewportReveal(threshold = 0.14, once = false) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [hasEntered, setHasEntered] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(motionQuery.matches);
    if (motionQuery.matches) {
      setHasEntered(true);
    }

    const onMotionChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
      if (e.matches) setHasEntered(true);
    };
    motionQuery.addEventListener("change", onMotionChange);

    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setHasEntered(true);
      setIsInView(true);
      return () => motionQuery.removeEventListener("change", onMotionChange);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setIsInView(true);
            setHasEntered(true);
            if (once) {
              observer.disconnect();
              break;
            }
          } else if (!once) {
            setIsInView(false);
          }
        }
      },
      { threshold, rootMargin: "0px 0px -30px 0px" },
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      motionQuery.removeEventListener("change", onMotionChange);
    };
  }, [threshold, once]);

  return { ref, hasEntered: hasEntered || prefersReducedMotion, isInView, prefersReducedMotion };
}

interface AutonomousControlBarProps {
  runner: AutonomousRunnerState;
  /** Optional accent color variant ("cyan" | "teal" | "violet") */
  accent?: "cyan" | "teal" | "violet";
  /** Optional compact styling */
  compact?: boolean;
  /** Optional extra label prefix */
  label?: string;
}

/**
 * Standardised Stop / Resume and live-state telemetry pill for all autonomous demonstrations.
 */
export function AutonomousControlBar({
  runner,
  accent = "cyan",
  compact = false,
  label,
}: AutonomousControlBarProps) {
  const { status, isRunning, isStopped, prefersReducedMotion, holdLabel, stop, resume } = runner;

  const accentText =
    accent === "teal"
      ? "text-[#5EEAD4]"
      : accent === "violet"
        ? "text-[#A78BFA]"
        : "text-[#38BDF8]";

  const accentBorder =
    accent === "teal"
      ? "border-[#5EEAD4]/35 bg-[#5EEAD4]/10"
      : accent === "violet"
        ? "border-[#A78BFA]/35 bg-[#A78BFA]/10"
        : "border-[#38BDF8]/35 bg-[#38BDF8]/10";

  const accentDot =
    accent === "teal" ? "bg-[#5EEAD4]" : accent === "violet" ? "bg-[#A78BFA]" : "bg-[#38BDF8]";

  let badgeText = "RUNNING";
  let badgeClass = `${accentBorder} ${accentText}`;
  let dotClass = `${accentDot} animate-pulse`;

  if (status === "held") {
    const isCompleted = holdLabel?.includes("RECEIPT") || holdLabel?.includes("COMPLETE");
    badgeText = holdLabel || "HELD";
    badgeClass = isCompleted
      ? "border-[#5EEAD4]/40 bg-[#5EEAD4]/10 text-[#5EEAD4]"
      : "border-amber-400/40 bg-amber-500/10 text-amber-300";
    dotClass = isCompleted ? "bg-[#5EEAD4]" : "bg-amber-400";
  } else if (status === "reduced_motion") {
    badgeText = "REDUCED MOTION";
    badgeClass = "border-white/15 bg-white/5 text-slate-300";
    dotClass = "bg-slate-400";
  } else if (status === "stopped") {
    badgeText = "PAUSED";
    badgeClass = "border-white/15 bg-white/5 text-slate-400";
    dotClass = "bg-slate-500";
  } else if (status === "paused_offscreen") {
    badgeText = "PAUSED · OFFSCREEN";
    badgeClass = "border-white/15 bg-white/5 text-slate-400";
    dotClass = "bg-slate-500";
  } else if (status === "paused_hidden") {
    badgeText = "PAUSED · TAB HIDDEN";
    badgeClass = "border-white/15 bg-white/5 text-slate-400";
    dotClass = "bg-slate-500";
  }

  return (
    <div
      className="inline-flex flex-wrap items-center gap-2 font-mono text-[10px]"
      data-autonomous-status={status}
    >
      <span
        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-semibold uppercase tracking-wider transition-colors ${badgeClass}`}
      >
        {status === "held" &&
        !holdLabel?.includes("RECEIPT") &&
        !holdLabel?.includes("COMPLETE") ? (
          <ShieldAlert className="h-3 w-3 shrink-0" />
        ) : status === "held" ? (
          <CheckCircle2 className="h-3 w-3 shrink-0" />
        ) : (
          <span className={`h-1.5 w-1.5 rounded-full ${dotClass}`} />
        )}
        <span>{label ? `${label} · ${badgeText}` : badgeText}</span>
      </span>

      {!prefersReducedMotion && status !== "held" && (
        <button
          type="button"
          onClick={isStopped ? resume : stop}
          aria-pressed={isStopped}
          className={`inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/50 font-semibold uppercase tracking-wider text-slate-200 transition-colors hover:border-white/30 hover:bg-white/10 hover:text-white cursor-pointer ${
            compact
              ? "min-h-[28px] px-2.5 py-0.5 text-[10px]"
              : "min-h-[34px] px-3 py-1 text-[11px]"
          }`}
        >
          {isStopped ? (
            <>
              <Play className="h-3 w-3 text-[#5EEAD4]" />
              <span>Resume</span>
            </>
          ) : (
            <>
              <Pause className={`h-3 w-3 ${isRunning ? accentText : "text-slate-400"}`} />
              <span>Stop</span>
            </>
          )}
        </button>
      )}
    </div>
  );
}

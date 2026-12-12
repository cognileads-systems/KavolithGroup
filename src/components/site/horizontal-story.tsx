import React, { createContext, useContext, useEffect, useRef } from "react";
import { useInViewportReveal } from "@/components/site/autonomous-engine";

type Direction = "ltr" | "rtl";

const activeBands = new Set<HTMLElement>();
let listenerAttached = false;
let rafScheduled = false;
let scrollListener: (() => void) | null = null;

function isReducedMotionPreferred(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function updateActiveBands() {
  rafScheduled = false;
  if (typeof window === "undefined") return;
  const reduced = isReducedMotionPreferred() || document.hidden;
  const vh = window.innerHeight || 900;

  activeBands.forEach((el) => {
    if (reduced) {
      if (el.dataset.hx !== "0") {
        el.dataset.hx = "0";
        el.style.setProperty("--kv-hx", "0");
      }
      return;
    }
    const rect = el.getBoundingClientRect();
    const center = rect.top + rect.height / 2;
    // Normalized [-1, 1]: -1 on entry from bottom, 0 when centered, +1 exiting top
    const norm = Math.max(-1, Math.min(1, (vh * 0.5 - center) / (vh * 0.72)));
    const nextVal = norm.toFixed(3);
    if (el.dataset.hx !== nextVal) {
      el.dataset.hx = nextVal;
      el.style.setProperty("--kv-hx", nextVal);
    }
  });
}

function scheduleBandUpdate() {
  if (rafScheduled || typeof window === "undefined") return;
  rafScheduled = true;
  window.requestAnimationFrame(updateActiveBands);
}

function ensureScrollCoordinator() {
  if (listenerAttached || typeof window === "undefined") return;
  listenerAttached = true;
  scrollListener = () => {
    if (activeBands.size > 0) {
      scheduleBandUpdate();
    }
  };
  window.addEventListener("scroll", scrollListener, { passive: true });
  window.addEventListener("resize", scrollListener, { passive: true });
}

function releaseScrollCoordinatorIfEmpty() {
  if (!listenerAttached || activeBands.size > 0 || typeof window === "undefined") return;
  if (scrollListener) {
    window.removeEventListener("scroll", scrollListener);
    window.removeEventListener("resize", scrollListener);
  }
  scrollListener = null;
  listenerAttached = false;
}

export interface HorizontalStoryBandProps {
  direction: Direction;
  trackLabel?: string;
  accent?: string;
  className?: string;
  children: React.ReactNode;
}

export function HorizontalStoryBand({
  direction,
  trackLabel,
  accent = "#38BDF8",
  className = "",
  children,
}: HorizontalStoryBandProps) {
  const bandRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = bandRef.current;
    if (!el || typeof window === "undefined") return;

    ensureScrollCoordinator();

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry.isIntersecting) {
          el.setAttribute("data-inview", "true");
          activeBands.add(el);
          scheduleBandUpdate();
        } else {
          el.removeAttribute("data-inview");
          activeBands.delete(el);
        }
      },
      { threshold: 0, rootMargin: "120px 0px" },
    );

    observer.observe(el);

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleMotionChange = () => scheduleBandUpdate();
    motionQuery.addEventListener("change", handleMotionChange);

    return () => {
      observer.disconnect();
      activeBands.delete(el);
      motionQuery.removeEventListener("change", handleMotionChange);
      releaseScrollCoordinatorIfEmpty();
    };
  }, []);

  const headlineMotionClass =
    direction === "ltr" ? "kv-hscroll-ltr-headline" : "kv-hscroll-rtl-headline";
  const trackMotionClass = direction === "ltr" ? "kv-hscroll-ltr-track" : "kv-hscroll-rtl-track";

  return (
    <div
      ref={bandRef}
      data-motion-dir={direction}
      className={`kv-hscroll-band relative ${className}`}
    >
      {trackLabel && (
        <div
          aria-hidden="true"
          className="pointer-events-none mx-auto max-w-7xl px-5 pt-4 sm:px-8 lg:px-12"
        >
          <div
            className={`${trackMotionClass} flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.26em] text-slate-400/80 ${
              direction === "rtl" ? "justify-end text-right" : "justify-start text-left"
            }`}
          >
            {direction === "ltr" && (
              <span className="h-px w-8 shrink-0 sm:w-14" style={{ backgroundColor: accent }} />
            )}
            <span style={{ color: accent }}>{trackLabel}</span>
            {direction === "rtl" && (
              <span className="h-px w-8 shrink-0 sm:w-14" style={{ backgroundColor: accent }} />
            )}
          </div>
        </div>
      )}

      <div className={headlineMotionClass}>{children}</div>
    </div>
  );
}

const FlipRevealContext = createContext<boolean>(false);

export interface FlipRevealGridProps {
  className?: string;
  threshold?: number;
  children: React.ReactNode;
}

export function FlipRevealGrid({
  className = "",
  threshold = 0.14,
  children,
}: FlipRevealGridProps) {
  const { ref, hasEntered } = useInViewportReveal(threshold, true);

  return (
    <FlipRevealContext.Provider value={hasEntered}>
      <div
        ref={ref}
        data-flip-revealed={hasEntered ? "true" : "false"}
        className={`kv-flip-3d-stage ${className}`}
      >
        {children}
      </div>
    </FlipRevealContext.Provider>
  );
}

export interface FlipRevealItemProps {
  index?: number;
  className?: string;
  children: React.ReactNode;
}

export function FlipRevealItem({ index = 0, className = "", children }: FlipRevealItemProps) {
  const hasEntered = useContext(FlipRevealContext);

  return (
    <div
      data-flipped={hasEntered ? "true" : "false"}
      style={{ ["--kv-flip-delay" as string]: `${index * 165}ms` }}
      className={`kv-flip-3d-card h-full ${className}`}
    >
      {children}
    </div>
  );
}

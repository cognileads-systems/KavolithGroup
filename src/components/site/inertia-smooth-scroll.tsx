import { useEffect, useRef, useState } from "react";

/**
 * Kavolith Inertia Smooth-Scroll Engine (Stage 7.1)
 *
 * Technical Specification:
 * - Custom zero-dependency inertia damping engine (Lerp interpolation).
 * - NOT the external npm "lenis" package; named and implemented purely as Kavolith's
 *   internal inertia smooth-scroll architecture.
 * - Direction-reversal re-anchoring: When scroll direction changes rapidly, target is re-anchored
 *   to eliminate floating lag, overshoot, or sluggish momentum.
 * - Precision trackpad responsiveness: Small delta wheel inputs glide naturally without feeling heavy.
 * - Keyboard navigation: Supports PageUp, PageDown, Home, End, Space, and Arrow keys with
 *   smooth scrolling, while respecting focused inputs/textareas/modals.
 * - History consistency: Synchronizes on browser Back/Forward (popstate) and hash changes with
 *   a 72px sticky navbar clearance offset.
 * - Zero touch hijacking: Mobile and coarse-pointer devices run 100% native momentum scrolling.
 * - Full accessibility: prefers-reduced-motion bypasses smooth scroll completely.
 */

export interface InertiaScrollConfig {
  enabled: boolean;
  lerp: number;
  wheelMultiplier: number;
  navbarOffset: number;
}

export const INERTIA_SCROLL_DEFAULT_CONFIG: InertiaScrollConfig = {
  enabled: true,
  lerp: 0.085, // Balanced glide (responsive stop, zero sluggishness)
  wheelMultiplier: 1.0,
  navbarOffset: 72, // Clears the 4.5rem sticky navigation bar
};

export function InertiaSmoothScrollProvider({
  enabled = INERTIA_SCROLL_DEFAULT_CONFIG.enabled,
  lerp = INERTIA_SCROLL_DEFAULT_CONFIG.lerp,
  wheelMultiplier = INERTIA_SCROLL_DEFAULT_CONFIG.wheelMultiplier,
  navbarOffset = INERTIA_SCROLL_DEFAULT_CONFIG.navbarOffset,
}: Partial<InertiaScrollConfig>) {
  const [scrollMode, setScrollMode] = useState<
    "active" | "touch-bypassed" | "reduced-motion-bypassed" | "disabled"
  >("disabled");

  const targetScrollY = useRef(0);
  const currentScrollY = useRef(0);
  const rafId = useRef<number | null>(null);
  const isRunning = useRef(false);
  const lastDeltaY = useRef(0);

  useEffect(() => {
    if (!enabled || typeof window === "undefined") {
      setScrollMode("disabled");
      return;
    }

    // 1. Accessibility Check: prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      setScrollMode("reduced-motion-bypassed");
      return;
    }

    // 2. Hardware / Pointer Check: Mobile & Tablet touch bypass
    const isTouchDevice =
      window.matchMedia("(pointer: coarse)").matches ||
      "ontouchstart" in window ||
      navigator.maxTouchPoints > 0;

    if (isTouchDevice) {
      // Retain 100% native OS touch momentum
      setScrollMode("touch-bypassed");
      return;
    }

    // 3. Desktop Inertia Scroll Engine
    setScrollMode("active");
    targetScrollY.current = window.scrollY;
    currentScrollY.current = window.scrollY;

    const maxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

    const updateScroll = () => {
      const diff = targetScrollY.current - currentScrollY.current;

      if (Math.abs(diff) > 0.4) {
        currentScrollY.current += diff * lerp;
        window.scrollTo({
          top: currentScrollY.current,
          behavior: "instant" as ScrollBehavior,
        });
        rafId.current = requestAnimationFrame(updateScroll);
      } else {
        // Snapped to rest: exact target reached
        currentScrollY.current = targetScrollY.current;
        window.scrollTo({
          top: currentScrollY.current,
          behavior: "instant" as ScrollBehavior,
        });
        isRunning.current = false;
        rafId.current = null;
      }
    };

    const startAnimation = () => {
      if (!isRunning.current) {
        isRunning.current = true;
        rafId.current = requestAnimationFrame(updateScroll);
      }
    };

    // Wheel listener with rapid direction reversal re-anchoring & precision trackpad handling
    const onWheel = (e: WheelEvent) => {
      // Do not hijack scroll if inside scrollable modal, dialog, or form controls
      const target = e.target instanceof Element ? e.target : null;
      if (
        target?.closest("textarea") ||
        target?.closest("select") ||
        target?.closest("[data-prevent-smooth-scroll]") ||
        target?.closest("[role='dialog']")
      ) {
        return;
      }

      e.preventDefault();

      const delta = e.deltaY * wheelMultiplier;

      // Direction reversal re-anchoring:
      // If the user rapidly reverses scroll direction while momentum is active,
      // re-anchor targetScrollY to current position to prevent sluggish floating/overshoot.
      const currentVelocity = targetScrollY.current - currentScrollY.current;
      if ((delta > 0 && currentVelocity < -10) || (delta < 0 && currentVelocity > 10)) {
        targetScrollY.current = currentScrollY.current;
      }

      lastDeltaY.current = delta;
      targetScrollY.current = Math.min(Math.max(0, targetScrollY.current + delta), maxScroll());

      startAnimation();
    };

    // Keyboard navigation listener (PageUp, PageDown, Home, End, Space, Arrows)
    const onKeyDown = (e: KeyboardEvent) => {
      // Don't intercept if user is typing in an input, textarea, or contentEditable element
      const activeElement = document.activeElement as HTMLElement | null;
      const isInput =
        activeElement &&
        (activeElement.tagName === "INPUT" ||
          activeElement.tagName === "TEXTAREA" ||
          activeElement.tagName === "SELECT" ||
          activeElement.isContentEditable);

      if (isInput) return;

      const viewportHeight = window.innerHeight;
      let handled = false;

      switch (e.key) {
        case "PageDown":
          targetScrollY.current = Math.min(
            targetScrollY.current + viewportHeight * 0.85,
            maxScroll(),
          );
          handled = true;
          break;
        case "PageUp":
          targetScrollY.current = Math.max(0, targetScrollY.current - viewportHeight * 0.85);
          handled = true;
          break;
        case "Home":
          targetScrollY.current = 0;
          handled = true;
          break;
        case "End":
          targetScrollY.current = maxScroll();
          handled = true;
          break;
        case " ": // Spacebar
          if (e.shiftKey) {
            targetScrollY.current = Math.max(0, targetScrollY.current - viewportHeight * 0.75);
          } else {
            targetScrollY.current = Math.min(
              targetScrollY.current + viewportHeight * 0.75,
              maxScroll(),
            );
          }
          handled = true;
          break;
        case "ArrowDown":
          targetScrollY.current = Math.min(targetScrollY.current + 80, maxScroll());
          handled = true;
          break;
        case "ArrowUp":
          targetScrollY.current = Math.max(0, targetScrollY.current - 80);
          handled = true;
          break;
        default:
          break;
      }

      if (handled) {
        e.preventDefault();
        startAnimation();
      }
    };

    // Smooth Anchor Navigation Interceptor (with navbar offset)
    const onAnchorClick = (e: MouseEvent) => {
      const target = e.target instanceof Element ? e.target : null;
      const anchor = target?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;

      const hash = anchor.getAttribute("href");
      if (!hash || hash === "#") return;

      const destElement = document.querySelector(hash);
      if (destElement) {
        e.preventDefault();
        const elementRect = destElement.getBoundingClientRect();
        const absoluteElementTop = elementRect.top + window.scrollY;
        const targetOffset = Math.max(0, absoluteElementTop - navbarOffset);

        targetScrollY.current = Math.min(targetOffset, maxScroll());
        startAnimation();

        // Push URL state without instant viewport jump
        if (window.history.pushState) {
          window.history.pushState(null, "", hash);
        }
      }
    };

    // Browser History (Back / Forward popstate / hashchange) consistency
    const onPopState = () => {
      const hash = window.location.hash;
      if (hash && hash !== "#") {
        const destElement = document.querySelector(hash);
        if (destElement) {
          const elementRect = destElement.getBoundingClientRect();
          const absoluteElementTop = elementRect.top + window.scrollY;
          const targetOffset = Math.max(0, absoluteElementTop - navbarOffset);
          targetScrollY.current = Math.min(targetOffset, maxScroll());
          startAnimation();
          return;
        }
      }
      // If no hash or element, resync to window.scrollY
      targetScrollY.current = window.scrollY;
      currentScrollY.current = window.scrollY;
    };

    // External scroll synchronization (e.g., native scrollbar dragging)
    const onExternalScroll = () => {
      if (!isRunning.current) {
        targetScrollY.current = window.scrollY;
        currentScrollY.current = window.scrollY;
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("scroll", onExternalScroll, { passive: true });
    window.addEventListener("popstate", onPopState);
    window.addEventListener("hashchange", onPopState);
    document.addEventListener("click", onAnchorClick, { capture: true });

    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("scroll", onExternalScroll);
      window.removeEventListener("popstate", onPopState);
      window.removeEventListener("hashchange", onPopState);
      document.removeEventListener("click", onAnchorClick, { capture: true });
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  }, [enabled, lerp, wheelMultiplier, navbarOffset]);

  return null;
}

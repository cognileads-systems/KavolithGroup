import React, { useEffect, useRef, useState } from "react";

/**
 * Continuous Neural Atmosphere — Authentic Kavolith Neural Network Engine
 *
 * Refined for Responsive Full-Viewport Immersion (Phase 3 Visual Refinement):
 * 1. Brand Identity Compliance: Near-black #090D16, Violet #A78BFA, Teal #5EEAD4, Cyan #38BDF8, Off-white #F2F2F0.
 * 2. Visual Character & Depth Hierarchy:
 *    - Deep Ambient Environmental Lighting (multi-point radial gradients with subtle parallax drift).
 *    - Ambient Synaptic Micro-points (r: 2.0px, fine depth-layer nodes).
 *    - Arterial Backbone Conduits (1.5px stroke width, high opacity) & dynamic alternating fading links.
 *    - Monogrid-inspired Concentric Sonar Ripples & Nespresso-inspired fine orbital rings on primary hubs.
 *    - Blockia-inspired lateral constellation framing keeping central reading zones 100% clear.
 *    - Traveling Data Signal Packets animating smoothly along active network links.
 * 3. Responsive Multi-Profile Geometry (Portrait Mobile 600x1000, Widescreen 1600x900, Ultrawide 2560x1080).
 * 4. Contrast Vignette preserving WCAG AAA text legibility for all headers, cards, and interactive elements.
 * 5. Full Accessibility: Respects prefers-reduced-motion (freezes motion while preserving pristine vector geometry).
 */

export type ViewportProfile = "portrait" | "widescreen" | "ultrawide";

interface NodeDef {
  x: number;
  y: number;
  tier: "primary" | "secondary" | "ambient";
  color: "teal" | "violet" | "cyan";
}

interface ProfileData {
  viewBox: string;
  nodes: NodeDef[];
  primaryLinks: [number, number][];
  alternateLinks: [number, number][];
  pulses: [number, number][];
}

// 1. PORTRAIT PROFILE (For Mobile 360x800, 390x844, and vertical tablet viewports)
const PORTRAIT_DATA: ProfileData = {
  viewBox: "0 0 600 1000",
  nodes: [
    // Left Lateral Flank (x: 50 - 150)
    { x: 90, y: 110, tier: "primary", color: "violet" }, // 0
    { x: 140, y: 220, tier: "secondary", color: "cyan" }, // 1
    { x: 80, y: 350, tier: "primary", color: "teal" }, // 2
    { x: 130, y: 490, tier: "secondary", color: "cyan" }, // 3
    { x: 70, y: 640, tier: "primary", color: "violet" }, // 4
    { x: 120, y: 770, tier: "secondary", color: "cyan" }, // 5
    { x: 90, y: 910, tier: "primary", color: "teal" }, // 6

    // Right Lateral Flank (x: 450 - 550)
    { x: 510, y: 140, tier: "primary", color: "teal" }, // 7
    { x: 460, y: 260, tier: "secondary", color: "cyan" }, // 8
    { x: 520, y: 410, tier: "primary", color: "violet" }, // 9
    { x: 470, y: 560, tier: "secondary", color: "cyan" }, // 10
    { x: 530, y: 710, tier: "primary", color: "teal" }, // 11
    { x: 480, y: 840, tier: "secondary", color: "cyan" }, // 12
    { x: 510, y: 930, tier: "primary", color: "violet" }, // 13

    // Perimeter Clearance Synapses (High & Low Margin Bridges)
    { x: 280, y: 80, tier: "ambient", color: "cyan" }, // 14
    { x: 340, y: 130, tier: "ambient", color: "violet" }, // 15
    { x: 260, y: 890, tier: "ambient", color: "teal" }, // 16
    { x: 330, y: 940, tier: "ambient", color: "cyan" }, // 17
  ],
  primaryLinks: [
    // Left Flank Spine
    [0, 1],
    [1, 2],
    [2, 3],
    [3, 4],
    [4, 5],
    [5, 6],
    // Right Flank Spine
    [7, 8],
    [8, 9],
    [9, 10],
    [10, 11],
    [11, 12],
    [12, 13],
    // Top Bridging Chords
    [0, 14],
    [14, 15],
    [15, 7],
    // Bottom Bridging Chords
    [6, 16],
    [16, 17],
    [17, 13],
  ],
  alternateLinks: [
    [1, 8],
    [3, 10],
    [5, 12],
  ],
  pulses: [
    [0, 1],
    [1, 2],
    [2, 3],
    [3, 4],
    [7, 8],
    [8, 9],
    [9, 10],
    [10, 11],
    [0, 14],
    [16, 6],
  ],
};

// 2. WIDESCREEN PROFILE (For standard 1440x900 and 1920x1080 desktop/laptop displays)
const WIDESCREEN_DATA: ProfileData = {
  viewBox: "0 0 1600 900",
  nodes: [
    // Left Wing Constellation (x: 80 - 480)
    { x: 120, y: 160, tier: "primary", color: "violet" }, // 0
    { x: 290, y: 110, tier: "secondary", color: "cyan" }, // 1
    { x: 440, y: 230, tier: "primary", color: "teal" }, // 2
    { x: 160, y: 370, tier: "secondary", color: "cyan" }, // 3
    { x: 350, y: 460, tier: "primary", color: "violet" }, // 4
    { x: 470, y: 360, tier: "ambient", color: "cyan" }, // 5
    { x: 130, y: 620, tier: "ambient", color: "violet" }, // 6
    { x: 300, y: 700, tier: "secondary", color: "cyan" }, // 7
    { x: 460, y: 610, tier: "primary", color: "teal" }, // 8
    { x: 260, y: 830, tier: "ambient", color: "cyan" }, // 9
    { x: 430, y: 790, tier: "secondary", color: "cyan" }, // 10

    // Top Bridging Arc (x: 580 - 1050, y: 90 - 170)
    { x: 670, y: 120, tier: "secondary", color: "cyan" }, // 11
    { x: 910, y: 140, tier: "ambient", color: "teal" }, // 12
    { x: 1040, y: 110, tier: "secondary", color: "cyan" }, // 13

    // Bottom Bridging Arc (x: 580 - 1050, y: 750 - 840)
    { x: 690, y: 780, tier: "ambient", color: "cyan" }, // 14
    { x: 920, y: 810, tier: "secondary", color: "cyan" }, // 15
    { x: 1060, y: 760, tier: "ambient", color: "violet" }, // 16

    // Right Wing Constellation (x: 1120 - 1520)
    { x: 1180, y: 190, tier: "primary", color: "teal" }, // 17
    { x: 1360, y: 130, tier: "secondary", color: "cyan" }, // 18
    { x: 1480, y: 250, tier: "primary", color: "violet" }, // 19
    { x: 1150, y: 390, tier: "ambient", color: "cyan" }, // 20
    { x: 1290, y: 470, tier: "primary", color: "violet" }, // 21
    { x: 1470, y: 440, tier: "secondary", color: "cyan" }, // 22
    { x: 1160, y: 630, tier: "primary", color: "teal" }, // 23
    { x: 1340, y: 710, tier: "secondary", color: "cyan" }, // 24
    { x: 1480, y: 660, tier: "ambient", color: "teal" }, // 25
    { x: 1380, y: 820, tier: "primary", color: "violet" }, // 26
  ],
  primaryLinks: [
    // Left Wing
    [0, 1],
    [1, 2],
    [0, 3],
    [3, 4],
    [2, 4],
    [4, 5],
    [3, 6],
    [6, 7],
    [7, 8],
    [4, 8],
    [7, 9],
    [8, 10],
    [9, 10],
    // Top Bridge
    [2, 11],
    [11, 12],
    [12, 13],
    [13, 17],
    // Bottom Bridge
    [8, 14],
    [14, 15],
    [15, 16],
    [16, 23],
    // Right Wing
    [17, 18],
    [18, 19],
    [17, 21],
    [19, 22],
    [21, 22],
    [20, 21],
    [21, 23],
    [22, 24],
    [23, 24],
    [24, 25],
    [24, 26],
    [25, 26],
  ],
  alternateLinks: [
    [1, 4],
    [5, 11],
    [10, 14],
    [13, 21],
    [16, 24],
    [18, 21],
  ],
  pulses: [
    // Left Flow
    [0, 1],
    [1, 2],
    [2, 4],
    [4, 8],
    [8, 10],
    // Top Cross Flow
    [2, 11],
    [11, 12],
    [12, 13],
    [13, 17],
    // Right Flow
    [17, 21],
    [21, 23],
    [23, 24],
    [24, 26],
    // Bottom Cross Flow
    [8, 14],
    [14, 15],
    [15, 16],
    [16, 23],
  ],
};

// 3. ULTRAWIDE PROFILE (For 2560x1080, 2560x1440, 3440x1440, and wide/multi-monitor displays)
const ULTRAWIDE_DATA: ProfileData = {
  viewBox: "0 0 2560 1080",
  nodes: [
    // Far Left Outpost (x: 80 - 450)
    { x: 100, y: 190, tier: "primary", color: "violet" }, // 0
    { x: 260, y: 130, tier: "secondary", color: "cyan" }, // 1
    { x: 420, y: 240, tier: "primary", color: "teal" }, // 2
    { x: 160, y: 460, tier: "secondary", color: "cyan" }, // 3
    { x: 380, y: 530, tier: "primary", color: "violet" }, // 4
    { x: 140, y: 790, tier: "ambient", color: "cyan" }, // 5
    { x: 340, y: 880, tier: "secondary", color: "cyan" }, // 6
    { x: 480, y: 770, tier: "primary", color: "teal" }, // 7

    // Mid-Left Wing (x: 580 - 920)
    { x: 620, y: 360, tier: "secondary", color: "cyan" }, // 8
    { x: 780, y: 220, tier: "primary", color: "violet" }, // 9
    { x: 740, y: 520, tier: "ambient", color: "teal" }, // 10
    { x: 680, y: 760, tier: "secondary", color: "cyan" }, // 11
    { x: 880, y: 850, tier: "primary", color: "teal" }, // 12

    // Top Clearance Bridges (x: 1040 - 1520, y: 120 - 200)
    { x: 1060, y: 160, tier: "ambient", color: "cyan" }, // 13
    { x: 1280, y: 130, tier: "secondary", color: "cyan" }, // 14
    { x: 1500, y: 170, tier: "ambient", color: "teal" }, // 15

    // Bottom Clearance Bridges (x: 1040 - 1520, y: 840 - 940)
    { x: 1080, y: 890, tier: "secondary", color: "cyan" }, // 16
    { x: 1280, y: 920, tier: "ambient", color: "violet" }, // 17
    { x: 1480, y: 870, tier: "secondary", color: "cyan" }, // 18

    // Mid-Right Wing (x: 1640 - 1980)
    { x: 1680, y: 240, tier: "primary", color: "teal" }, // 19
    { x: 1920, y: 350, tier: "secondary", color: "cyan" }, // 20
    { x: 1820, y: 540, tier: "ambient", color: "violet" }, // 21
    { x: 1660, y: 780, tier: "primary", color: "violet" }, // 22
    { x: 1880, y: 840, tier: "secondary", color: "cyan" }, // 23

    // Right Edge Outpost (x: 2100 - 2480)
    { x: 2140, y: 150, tier: "secondary", color: "cyan" }, // 24
    { x: 2420, y: 220, tier: "primary", color: "violet" }, // 25
    { x: 2180, y: 460, tier: "primary", color: "teal" }, // 26
    { x: 2440, y: 590, tier: "ambient", color: "cyan" }, // 27
    { x: 2220, y: 780, tier: "secondary", color: "cyan" }, // 28
    { x: 2440, y: 890, tier: "primary", color: "teal" }, // 29
  ],
  primaryLinks: [
    // Far Left Outpost
    [0, 1],
    [1, 2],
    [0, 3],
    [3, 4],
    [2, 4],
    [3, 5],
    [5, 6],
    [6, 7],
    [4, 7],
    // Left Wing Inflow
    [2, 8],
    [8, 9],
    [4, 10],
    [10, 11],
    [7, 11],
    [11, 12],
    // Top Bridge
    [9, 13],
    [13, 14],
    [14, 15],
    [15, 19],
    // Bottom Bridge
    [12, 16],
    [16, 17],
    [17, 18],
    [18, 22],
    // Right Wing Outflow
    [19, 20],
    [20, 21],
    [21, 22],
    [22, 23],
    // Far Right Outpost
    [19, 24],
    [24, 25],
    [20, 26],
    [25, 26],
    [26, 27],
    [26, 28],
    [28, 29],
    [23, 28],
  ],
  alternateLinks: [
    [1, 4],
    [8, 10],
    [9, 14],
    [16, 21],
    [20, 24],
    [21, 26],
  ],
  pulses: [
    [0, 1],
    [1, 2],
    [2, 8],
    [8, 9],
    [9, 13],
    [13, 14],
    [14, 15],
    [15, 19],
    [19, 24],
    [24, 25],
    [3, 4],
    [4, 7],
    [7, 11],
    [11, 12],
    [12, 16],
    [16, 17],
    [17, 18],
    [18, 22],
    [22, 28],
    [28, 29],
  ],
};

const COLOR_TEAL = "#5EEAD4"; // Kavolith Secondary Accent
const COLOR_CYAN = "#38BDF8"; // Kavolith Supporting Accent
const COLOR_VIOLET = "#A78BFA"; // Kavolith Primary Accent

interface DriftPoint {
  pts: [number, number][];
  dur: number;
  begin: number;
}

function computeDrifts(nodes: NodeDef[]): DriftPoint[] {
  return nodes.map((node, i) => {
    const scale = node.tier === "primary" ? 14 : node.tier === "secondary" ? 9 : 5;
    const n = i + 5;
    const pt = (val: number) => {
      const d = ((n * (val * 37 + 19)) % 23) / 11 - 1;
      return Math.round(d * scale * 10) / 10;
    };
    return {
      pts: [
        [0, 0],
        [pt(1), pt(2)],
        [pt(3), pt(4)],
        [pt(5), pt(6)],
        [0, 0],
      ],
      dur: (node.tier === "primary" ? 8 : 10) + (i % 4) * 0.8,
      begin: -((i % 7) * 1.1),
    };
  });
}

const CSS_KEYFRAMES = `
@keyframes kv-link-out {
  0%, 30% { opacity: var(--kv-o, 0.45); }
  50%, 80% { opacity: 0.08; }
  100% { opacity: var(--kv-o, 0.45); }
}
@keyframes kv-link-in {
  0%, 30% { opacity: 0; }
  50%, 80% { opacity: 0.42; }
  100% { opacity: 0; }
}
@keyframes kv-halo-breathe {
  0%, 100% { transform: scale(1); opacity: 0.18; }
  50% { transform: scale(1.35); opacity: 0.32; }
}
`;

function DriftingLine({
  a,
  b,
  nodes,
  drifts,
}: {
  a: number;
  b: number;
  nodes: NodeDef[];
  drifts: DriftPoint[];
}) {
  const nodeA = nodes[a];
  const nodeB = nodes[b];
  const driftA = drifts[a];
  const driftB = drifts[b];

  if (!nodeA || !nodeB || !driftA || !driftB) return null;

  const getSeq = (node: NodeDef, axis: "x" | "y", drift: DriftPoint) => {
    const origin = axis === "x" ? node.x : node.y;
    return drift.pts.map((pt) => origin + (axis === "x" ? pt[0] : pt[1])).join(";");
  };

  return (
    <>
      <animate
        attributeName="x1"
        values={getSeq(nodeA, "x", driftA)}
        dur={`${driftA.dur}s`}
        begin={`${driftA.begin}s`}
        repeatCount="indefinite"
      />
      <animate
        attributeName="y1"
        values={getSeq(nodeA, "y", driftA)}
        dur={`${driftA.dur}s`}
        begin={`${driftA.begin}s`}
        repeatCount="indefinite"
      />
      <animate
        attributeName="x2"
        values={getSeq(nodeB, "x", driftB)}
        dur={`${driftB.dur}s`}
        begin={`${driftB.begin}s`}
        repeatCount="indefinite"
      />
      <animate
        attributeName="y2"
        values={getSeq(nodeB, "y", driftB)}
        dur={`${driftB.dur}s`}
        begin={`${driftB.begin}s`}
        repeatCount="indefinite"
      />
    </>
  );
}

export function ContinuousNeuralAtmosphere({
  variant = "homepage",
}: {
  variant?: "homepage" | "concept";
}) {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isTabVisible, setIsTabVisible] = useState(true);
  const [profile, setProfile] = useState<ViewportProfile>("widescreen");
  const meshRef = useRef<HTMLDivElement>(null);
  const lightingRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const rafId = useRef<number | null>(null);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(motionQuery.matches);

    const onMotionChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    motionQuery.addEventListener("change", onMotionChange);

    setIsTabVisible(!document.hidden);
    const onVisibilityChange = () => {
      const visible = !document.hidden;
      setIsTabVisible(visible);
      if (svgRef.current) {
        try {
          if (visible && !motionQuery.matches) svgRef.current.unpauseAnimations();
          else svgRef.current.pauseAnimations();
        } catch {
          // Ignore unsupported SVG animation control calls in older engines.
        }
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    const updateProfile = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const ratio = w / Math.max(1, h);
      if (ratio < 0.9 || w < 768) {
        setProfile("portrait");
      } else if (ratio >= 2.0 || w >= 2400) {
        setProfile("ultrawide");
      } else {
        setProfile("widescreen");
      }
    };

    updateProfile();
    window.addEventListener("resize", updateProfile, { passive: true });

    if (motionQuery.matches) {
      return () => {
        motionQuery.removeEventListener("change", onMotionChange);
        document.removeEventListener("visibilitychange", onVisibilityChange);
        window.removeEventListener("resize", updateProfile);
      };
    }

    let latestScrollY = window.scrollY;
    let ticking = false;

    const updateParallax = () => {
      const scrollY = latestScrollY;
      if (lightingRef.current) {
        const yOffset = Math.sin(scrollY * 0.00085) * 44;
        const xOffset = Math.cos(scrollY * 0.00065) * 24;
        lightingRef.current.style.transform = `translate3d(${xOffset.toFixed(1)}px, ${yOffset.toFixed(1)}px, 0)`;
      }
      if (meshRef.current) {
        const meshY = Math.sin(scrollY * 0.0013 + 0.5) * 62;
        const meshX = Math.sin(scrollY * 0.0009) * 18;
        meshRef.current.style.transform = `translate3d(${meshX.toFixed(1)}px, ${meshY.toFixed(1)}px, 0)`;
      }
      ticking = false;
    };

    const onScroll = () => {
      latestScrollY = window.scrollY;
      if (!ticking) {
        ticking = true;
        rafId.current = requestAnimationFrame(updateParallax);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      motionQuery.removeEventListener("change", onMotionChange);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("resize", updateProfile);
      window.removeEventListener("scroll", onScroll);
      if (rafId.current) cancelAnimationFrame(rafId.current);
    };
  }, []);

  const activeData: ProfileData =
    profile === "portrait"
      ? PORTRAIT_DATA
      : profile === "ultrawide"
        ? ULTRAWIDE_DATA
        : WIDESCREEN_DATA;

  const drifts = computeDrifts(activeData.nodes);
  const animate = !prefersReducedMotion && isTabVisible;
  const isConcept = variant === "concept";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      data-testid="continuous-neural-atmosphere"
      data-profile={profile}
      data-variant={variant}
    >
      {/* Layer 1: Multi-Point Radial Lighting Environment */}
      <div
        ref={lightingRef}
        className="pointer-events-none absolute -inset-y-32 inset-x-0"
        style={{
          backgroundImage: isConcept
            ? `
            radial-gradient(ellipse at 14% 18%, rgba(56, 189, 248, 0.24), transparent 52%),
            radial-gradient(ellipse at 52% 46%, rgba(167, 139, 250, 0.18), transparent 56%),
            radial-gradient(ellipse at 85% 74%, rgba(94, 234, 212, 0.20), transparent 50%),
            radial-gradient(ellipse at 24% 86%, rgba(129, 140, 248, 0.14), transparent 48%)
          `
            : `
            radial-gradient(ellipse at 14% 20%, rgba(56, 189, 248, 0.16), transparent 48%),
            radial-gradient(ellipse at 50% 50%, rgba(167, 139, 250, 0.10), transparent 52%),
            radial-gradient(ellipse at 86% 76%, rgba(94, 234, 212, 0.13), transparent 46%)
          `,
          backgroundRepeat: "no-repeat",
          backgroundSize: "100% 100%",
        }}
      />

      {/* Atmospheric Moving Light Fields across all views (GPU transform/opacity only, pauses when hidden/reduced-motion) */}
      <>
        <div
          className="pointer-events-none absolute -left-24 top-[10%] h-[440px] w-[440px] rounded-full will-change-transform"
          style={{
            background: isConcept
              ? "radial-gradient(circle, rgba(167, 139, 250, 0.22) 0%, rgba(56, 189, 248, 0.08) 48%, transparent 72%)"
              : "radial-gradient(circle, rgba(167, 139, 250, 0.16) 0%, rgba(56, 189, 248, 0.06) 48%, transparent 72%)",
            animation: !prefersReducedMotion ? "kv-light-drift-a 16s ease-in-out infinite" : "none",
            animationPlayState: animate ? "running" : "paused",
          }}
        />
        <div
          className="pointer-events-none absolute -right-24 bottom-[12%] h-[460px] w-[460px] rounded-full will-change-transform"
          style={{
            background: isConcept
              ? "radial-gradient(circle, rgba(56, 189, 248, 0.20) 0%, rgba(94, 234, 212, 0.09) 48%, transparent 72%)"
              : "radial-gradient(circle, rgba(56, 189, 248, 0.14) 0%, rgba(94, 234, 212, 0.06) 48%, transparent 72%)",
            animation: !prefersReducedMotion ? "kv-light-drift-b 19s ease-in-out infinite" : "none",
            animationPlayState: animate ? "running" : "paused",
          }}
        />
      </>

      {/* Layer 2: Vector Neural Network Engine */}
      <div
        ref={meshRef}
        className={`pointer-events-none absolute inset-0 h-full w-full ${
          isConcept ? "opacity-75 sm:opacity-85" : "opacity-60 sm:opacity-70"
        }`}
      >
        <svg
          ref={svgRef}
          aria-hidden="true"
          role="presentation"
          viewBox={activeData.viewBox}
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full"
        >
          <style dangerouslySetInnerHTML={{ __html: CSS_KEYFRAMES }} />

          {/* Primary Backbone Conduits */}
          {activeData.primaryLinks.map(([a, b], idx) => {
            const nodeA = activeData.nodes[a];
            const nodeB = activeData.nodes[b];
            if (!nodeA || !nodeB) return null;

            const isPrimaryConduit = nodeA.tier === "primary" || nodeB.tier === "primary";
            const strokeColor =
              nodeA.color === "violet" || nodeB.color === "violet"
                ? COLOR_VIOLET
                : nodeA.color === "teal" || nodeB.color === "teal"
                  ? COLOR_TEAL
                  : COLOR_CYAN;

            const strokeWidth = isPrimaryConduit ? 1.6 : 1.1;
            const baseOpacity = isPrimaryConduit ? 0.48 : 0.26;

            return (
              <line
                key={`p-link-${a}-${b}-${idx}`}
                x1={nodeA.x}
                y1={nodeA.y}
                x2={nodeB.x}
                y2={nodeB.y}
                stroke={strokeColor}
                strokeWidth={strokeWidth}
                opacity={baseOpacity}
              >
                {animate && <DriftingLine a={a} b={b} nodes={activeData.nodes} drifts={drifts} />}
              </line>
            );
          })}

          {/* Dynamic Alternating Fading Links */}
          {animate &&
            activeData.alternateLinks.map(([a, b], idx) => {
              const nodeA = activeData.nodes[a];
              const nodeB = activeData.nodes[b];
              if (!nodeA || !nodeB) return null;

              return (
                <line
                  key={`alt-link-${a}-${b}-${idx}`}
                  x1={nodeA.x}
                  y1={nodeA.y}
                  x2={nodeB.x}
                  y2={nodeB.y}
                  stroke={idx % 2 === 0 ? COLOR_TEAL : COLOR_VIOLET}
                  strokeWidth={1.3}
                  opacity={0}
                  style={{
                    animation: `kv-link-in ${7.5 + (idx % 3)}s ease-in-out ${(idx % 3) * 1.4}s infinite`,
                  }}
                >
                  <DriftingLine a={a} b={b} nodes={activeData.nodes} drifts={drifts} />
                </line>
              );
            })}

          {/* Traveling Data Signal Packets */}
          {animate &&
            activeData.pulses.map(([a, b], idx) => {
              const startNode = activeData.nodes[a];
              const endNode = activeData.nodes[b];
              if (!startNode || !endNode) return null;

              const pulseColor = idx % 2 === 0 ? COLOR_TEAL : COLOR_VIOLET;
              const delay = (idx % 7) * 0.8;
              const dur = 4.0 + (idx % 3) * 0.6;

              return (
                <circle
                  key={`pulse-${a}-${b}-${idx}`}
                  r={3.2}
                  cx={startNode.x}
                  cy={startNode.y}
                  fill={pulseColor}
                  opacity={0.95}
                >
                  <animate
                    attributeName="cx"
                    values={`${startNode.x};${endNode.x}`}
                    dur={`${dur}s`}
                    begin={`${delay}s`}
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="cy"
                    values={`${startNode.y};${endNode.y}`}
                    dur={`${dur}s`}
                    begin={`${delay}s`}
                    repeatCount="indefinite"
                  />
                  <animate
                    attributeName="opacity"
                    values="0;0.95;0.95;0"
                    dur={`${dur}s`}
                    begin={`${delay}s`}
                    repeatCount="indefinite"
                  />
                </circle>
              );
            })}

          {/* Neural Node Clusters */}
          {activeData.nodes.map((node, i) => {
            const hexColor =
              node.color === "teal"
                ? COLOR_TEAL
                : node.color === "violet"
                  ? COLOR_VIOLET
                  : COLOR_CYAN;

            const radius = node.tier === "primary" ? 5.2 : node.tier === "secondary" ? 3.4 : 2.0;

            const drift = drifts[i];
            const driftValues = drift?.pts.map(([x, y]) => `${x} ${y}`).join(";");

            return (
              <g key={`node-${profile}-${i}`}>
                {animate && drift && (
                  <animateTransform
                    attributeName="transform"
                    type="translate"
                    values={driftValues}
                    dur={`${drift.dur}s`}
                    begin={`${drift.begin}s`}
                    repeatCount="indefinite"
                  />
                )}

                {/* Concentric Sonar Ripple Wave (Monogrid-inspired pulse) */}
                {node.tier === "primary" && animate && (
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={radius * 1.5}
                    fill="none"
                    stroke={hexColor}
                    strokeWidth={1}
                  >
                    <animate
                      attributeName="r"
                      values={`${radius * 1.5};${radius * 4.6}`}
                      dur="5.5s"
                      begin={`${(i % 5) * 1.1}s`}
                      repeatCount="indefinite"
                    />
                    <animate
                      attributeName="opacity"
                      values="0.38;0.08;0"
                      dur="5.5s"
                      begin={`${(i % 5) * 1.1}s`}
                      repeatCount="indefinite"
                    />
                  </circle>
                )}

                {/* Outer Concentric Stroke Ring (Nespresso & Blockia inspired) */}
                {node.tier === "primary" && (
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={radius * 2.0}
                    fill="none"
                    stroke={hexColor}
                    strokeWidth={0.9}
                    strokeOpacity={0.35}
                    strokeDasharray="3 3"
                  />
                )}

                {/* Primary Hub Radiant Aura / Halo */}
                {node.tier === "primary" && (
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={radius * 2.8}
                    fill={hexColor}
                    fillOpacity={0.16}
                    filter="drop-shadow(0 0 8px rgba(167, 139, 250, 0.55))"
                  />
                )}

                {/* Core Node Circle */}
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={radius}
                  fill={hexColor}
                  fillOpacity={node.tier === "ambient" ? 0.32 : 0.95}
                />

                {/* Center Optical Emitter Pip */}
                {node.tier === "primary" && (
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={radius * 0.36}
                    fill="#FFFFFF"
                    fillOpacity={0.95}
                  />
                )}
              </g>
            );
          })}
        </svg>
      </div>

      {/* Layer 3: Contrast Vignette for Content Readability */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse at 50% 50%, transparent 48%, rgba(9, 13, 22, 0.68) 100%),
            linear-gradient(to bottom, rgba(9, 13, 22, 0.28) 0%, transparent 14%, transparent 86%, rgba(9, 13, 22, 0.50) 100%)
          `,
        }}
      />
    </div>
  );
}

import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  ArrowDown,
  ArrowRight,
  Bot,
  CheckCircle2,
  Layers,
  Pause,
  Play,
  TrendingUp,
  Workflow,
} from "lucide-react";
import { useAutonomousRunner } from "@/components/site/autonomous-engine";

export interface DivisionItem {
  id: string;
  number: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  accentColor: string;
  glowColor: string;
  sectionId: string;
  dedicatedRoute?: string;
  routeLabel?: string;
  capabilities: string[];
  metrics: { label: string; value: string }[];
}

export const DIVISIONS: DivisionItem[] = [
  {
    id: "kavolith-transformation",
    number: "01",
    name: "Kavolith",
    category: "Business Development & Transformation",
    tagline: "Foundational Enterprise Systems & Operational Architecture",
    description:
      "We design cohesive operational spines that eliminate corporate silos, unify CRM/ERP communication, and grant executive leadership real-time governance.",
    accentColor: "#A78BFA",
    glowColor: "rgba(167, 139, 250, 0.4)",
    sectionId: "showcase-kavolith",
    dedicatedRoute: "/kavolith",
    routeLabel: "Visit Kavolith Division",
    capabilities: [
      "Enterprise System Topology",
      "Process Re-engineering",
      "Cross-System Governance",
      "Operational Due Diligence",
    ],
    metrics: [
      { label: "Architecture Model", value: "Unified Operational Spine" },
      { label: "Deployment Scope", value: "Multi-Entity Enterprise" },
    ],
  },
  {
    id: "kavolith-automation",
    number: "02",
    name: "Kavolith Automation",
    category: "Workflow Automation & API Integration",
    tagline: "Resilient Integration Pipelines & Automated Workflows",
    description:
      "Hardened API pipelines engineered with idempotency keys, automated schema validation, dead-letter recovery queues, and instant exception alerting.",
    accentColor: "#5EEAD4",
    glowColor: "rgba(94, 234, 212, 0.4)",
    sectionId: "showcase-automation",
    dedicatedRoute: "/kavolith-automation",
    routeLabel: "Visit Dedicated Division Page",
    capabilities: [
      "Bidirectional System Sync",
      "Document Ingestion Pipelines",
      "Automated Schema Validation",
      "Distributed Message Queues",
    ],
    metrics: [
      { label: "Pilot Status", value: "Live Dedicated Route" },
      { label: "Integration Standard", value: "Zero-Data-Loss Queues" },
    ],
  },
  {
    id: "kavolith-intelligence",
    number: "03",
    name: "Kavolith Intelligence",
    category: "Enterprise AI Workforce",
    tagline: "Deterministic AI Employees with Human Escalation Gates",
    description:
      "Autonomous digital employees operating under deterministic enterprise guardrails, handling high-volume voice intake, document triaging, and compliance validation.",
    accentColor: "#38bdf8",
    glowColor: "rgba(56, 189, 248, 0.4)",
    sectionId: "showcase-intelligence",
    dedicatedRoute: "#showcase-intelligence",
    routeLabel: "Inspect AI Workforce",
    capabilities: [
      "Inbound Voice & Reception AI",
      "Autonomous Document Triaging",
      "Enterprise Knowledge Grounding",
      "Mandatory Human Review Gates",
    ],
    metrics: [
      { label: "Oversight Model", value: "Mandatory Human Escalation" },
      { label: "Knowledge Basis", value: "Grounded Enterprise RAG" },
    ],
  },
  {
    id: "cognileads-os",
    number: "04",
    name: "CogniLeads OS",
    category: "AI Revenue Intelligence",
    tagline: "Real-Time Signal Ingestion & Revenue Pipeline Routing",
    description:
      "Turn high-intent market signals into verified consultations through automated firmographic enrichment, multi-channel lead capture, and immediate calendar scheduling.",
    accentColor: "#818cf8",
    glowColor: "rgba(129, 140, 248, 0.4)",
    sectionId: "showcase-cognileads",
    dedicatedRoute: "#showcase-cognileads",
    routeLabel: "Review Revenue Engine",
    capabilities: [
      "Real-Time Signal Ingestion",
      "Intent & Urgency Scoring",
      "Automated Firmographic Context",
      "Direct Calendar Routing",
    ],
    metrics: [
      { label: "Signal Pipeline", value: "Multi-Source Lead Routing" },
      { label: "Routing Latency", value: "Instant Context Handover" },
    ],
  },
];

const AUTO_ROTATION_INTERVAL_MS = 4500;
const INTERACTION_RESUME_DELAY_MS = 5500;

export function OrbitalServiceSelector() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [rotationAngle, setRotationAngle] = useState(0);
  const [isNodeHovered, setIsNodeHovered] = useState(false);
  const [isInteractionPaused, setIsInteractionPaused] = useState(false);

  const resumeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const activeDivision = DIVISIONS[activeIndex];

  const advanceOrbital = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % DIVISIONS.length);
    setRotationAngle((prev) => prev + 90);
  }, []);

  const holdLabel = isNodeHovered
    ? "Paused on hovered node"
    : isInteractionPaused
      ? "Selected (auto-resumes)"
      : undefined;

  const runner = useAutonomousRunner({
    intervalMs: AUTO_ROTATION_INTERVAL_MS,
    onTick: advanceOrbital,
    externalHold: isNodeHovered || isInteractionPaused,
    holdLabel,
    autoStart: true,
    threshold: 0.08,
  });

  useEffect(() => {
    return () => {
      if (resumeTimeoutRef.current) {
        clearTimeout(resumeTimeoutRef.current);
      }
    };
  }, []);

  const scheduleInteractionResume = useCallback(() => {
    setIsInteractionPaused(true);
    if (resumeTimeoutRef.current) {
      clearTimeout(resumeTimeoutRef.current);
    }
    resumeTimeoutRef.current = setTimeout(() => {
      setIsInteractionPaused(false);
      resumeTimeoutRef.current = null;
    }, INTERACTION_RESUME_DELAY_MS);
  }, []);

  // Intentional user selection switches immediately and briefly holds before auto-resuming
  const handleManualSelect = (index: number) => {
    const steps = (index - activeIndex + DIVISIONS.length) % DIVISIONS.length;
    setActiveIndex(index);
    setRotationAngle((prev) => prev + (steps === 0 ? 0 : steps * 90));
    if (!runner.isStopped) {
      scheduleInteractionResume();
    }
  };

  // Explicit Stop / Resume Control
  const handleToggleAutoPlay = () => {
    if (resumeTimeoutRef.current) {
      clearTimeout(resumeTimeoutRef.current);
      resumeTimeoutRef.current = null;
    }
    setIsInteractionPaused(false);
    runner.toggle();
  };

  // Keyboard Accessibility (Arrow keys, Home, End)
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      handleManualSelect((activeIndex + 1) % DIVISIONS.length);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      handleManualSelect((activeIndex - 1 + DIVISIONS.length) % DIVISIONS.length);
    } else if (e.key === "Home") {
      e.preventDefault();
      handleManualSelect(0);
    } else if (e.key === "End") {
      e.preventDefault();
      handleManualSelect(DIVISIONS.length - 1);
    }
  };

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const orbitalStatusText = runner.isStopped
    ? "Stopped · Manual inspection"
    : !runner.isInView
      ? "Paused offscreen"
      : !runner.isTabVisible
        ? "Paused (tab hidden)"
        : runner.prefersReducedMotion
          ? "Reduced motion active"
          : isNodeHovered
            ? "Holding on division node"
            : isInteractionPaused
              ? "Inspecting selection · auto-resumes"
              : "Auto-rotating continuously";

  return (
    <section
      aria-label="Interactive Orbital Service Selector"
      className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24 lg:px-12"
      onKeyDown={handleKeyDown}
      ref={runner.containerRef}
    >
      {/* Section Header with Accessible Rotation Controls */}
      <div className="mb-12 text-center sm:mb-16">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.28em] text-[#5EEAD4]">
          SYSTEM ARCHITECTURE · 4 SPECIALIZED DIVISIONS
        </p>
        <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
          The Connected Operational Core
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
          Select any division along the orbital command ring to inspect its operational focus,
          capabilities, and system architecture.
        </p>

        {/* Visible Native Stop / Resume Control Toolbar */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={handleToggleAutoPlay}
            aria-label={
              !runner.isStopped
                ? "Stop automatic division rotation"
                : "Resume automatic division rotation"
            }
            aria-pressed={!runner.isStopped}
            className="inline-flex min-h-[36px] items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-xs font-medium text-white transition-all hover:border-white/40 hover:bg-white/10 cursor-pointer shadow-sm"
          >
            {!runner.isStopped ? (
              <>
                <Pause className="h-3.5 w-3.5 text-[#5EEAD4]" />
                <span>Stop</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5 text-[#A78BFA]" />
                <span>Resume</span>
              </>
            )}
          </button>

          <span
            className="inline-flex items-center gap-2 font-mono text-[11px] text-slate-300"
            aria-live="polite"
          >
            <span
              className={`h-2 w-2 rounded-full ${
                runner.isRunning && !runner.prefersReducedMotion ? "animate-pulse" : ""
              }`}
              style={{
                backgroundColor: runner.isRunning
                  ? activeDivision.accentColor
                  : runner.isStopped
                    ? "#64748b"
                    : "#F59E0B",
              }}
            />
            <span>{orbitalStatusText}</span>
          </span>
        </div>
      </div>

      {/* MOBILE ADAPTATION (<768px): Dedicated Touch Pill Stepper & Card */}
      <div className="block md:hidden">
        {/* Mobile Control Toolbar */}
        <div className="mb-3 flex items-center justify-between px-1">
          <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
            {runner.isRunning
              ? "Auto-rotating active"
              : runner.isStopped
                ? "Stopped"
                : "Paused briefly"}
          </span>
          <button
            type="button"
            onClick={handleToggleAutoPlay}
            aria-label={!runner.isStopped ? "Stop automatic rotation" : "Resume automatic rotation"}
            aria-pressed={!runner.isStopped}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1 text-xs text-white cursor-pointer"
          >
            {!runner.isStopped ? (
              <>
                <Pause className="h-3 w-3 text-[#5EEAD4]" />
                <span>Stop</span>
              </>
            ) : (
              <>
                <Play className="h-3 w-3 text-[#A78BFA]" />
                <span>Resume</span>
              </>
            )}
          </button>
        </div>

        {/* Horizontal Touch Pills with min 44px tap targets */}
        <div
          role="tablist"
          aria-label="Division tabs"
          className="no-scrollbar flex snap-x snap-mandatory gap-2.5 overflow-x-auto pb-4"
        >
          {DIVISIONS.map((div, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={`mobile-tab-${div.id}`}
                role="tab"
                id={`tab-mobile-${div.id}`}
                aria-selected={isActive}
                aria-controls={`panel-mobile-${div.id}`}
                onClick={() => handleManualSelect(idx)}
                className={`flex min-h-[44px] shrink-0 snap-start items-center gap-2 rounded-lg border px-4 py-2.5 text-xs font-semibold transition-all cursor-pointer ${
                  isActive
                    ? "border-[#5EEAD4] bg-[#5EEAD4]/15 text-white shadow-[0_0_12px_rgba(94,234,212,0.3)]"
                    : "border-white/10 bg-[#090d16]/80 text-slate-400 hover:border-white/25 hover:text-white"
                }`}
              >
                <span className="font-mono text-[10px] text-[#5EEAD4]">{div.number}</span>
                <span>{div.name}</span>
                {isActive && <span className="h-1.5 w-1.5 rounded-full bg-[#5EEAD4]" />}
              </button>
            );
          })}
        </div>

        {/* Mobile Active Dossier Card */}
        <div
          id={`panel-mobile-${activeDivision.id}`}
          role="tabpanel"
          aria-labelledby={`tab-mobile-${activeDivision.id}`}
          className="mt-4 rounded-2xl border border-white/15 bg-gradient-to-b from-[#0f172a]/95 to-[#090d16]/98 p-6"
          style={{ borderColor: activeDivision.accentColor }}
        >
          <div className="flex items-center justify-between">
            <span
              className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider"
              style={{
                backgroundColor: `${activeDivision.accentColor}20`,
                color: activeDivision.accentColor,
              }}
            >
              <span
                className="h-1.5 w-1.5 rounded-full animate-pulse"
                style={{ backgroundColor: activeDivision.accentColor }}
              />
              DIVISION {activeDivision.number}
            </span>
            <span className="font-mono text-xs text-slate-500">KAVOLITH ECOSYSTEM</span>
          </div>

          <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-white">
            {activeDivision.name}
          </h3>
          <p className="mt-1 font-mono text-xs text-[#5EEAD4]">{activeDivision.category}</p>

          <p className="mt-3 text-xs leading-relaxed text-slate-300">
            {activeDivision.description}
          </p>

          <div className="mt-5 space-y-2 border-t border-white/10 pt-4">
            <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
              Core Capabilities
            </p>
            <div className="grid grid-cols-1 gap-1.5">
              {activeDivision.capabilities.map((cap) => (
                <div key={cap} className="flex items-center gap-2 text-xs text-slate-200">
                  <CheckCircle2
                    className="h-3.5 w-3.5 shrink-0"
                    style={{ color: activeDivision.accentColor }}
                  />
                  <span>{cap}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => scrollToSection(activeDivision.sectionId)}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-white/10 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-white/20 cursor-pointer"
            >
              <span>Explore Division Showcase</span>
              <ArrowDown className="h-3.5 w-3.5" />
            </button>
            {activeDivision.dedicatedRoute && (
              <a
                href={activeDivision.dedicatedRoute}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-xs font-semibold transition-opacity hover:opacity-90 cursor-pointer text-slate-900"
                style={{ backgroundColor: activeDivision.accentColor }}
              >
                <span>{activeDivision.routeLabel || "Visit Division Page"}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>

      {/* DESKTOP & TABLET VIEW (>=768px): The Editorial Orbital Command Ring */}
      <div className="hidden md:grid md:grid-cols-12 md:items-center md:gap-8 lg:gap-12">
        {/* Left Column: Orbital Ring Dial Visualization */}
        <div className="md:col-span-6 lg:col-span-6 flex justify-center">
          <div className="relative h-[460px] w-[460px] lg:h-[520px] lg:w-[520px]">
            {/* Concentric Continuously Rotating Radar Rings */}
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <div
                className="kv-orbit-spin-slow h-[88.5%] w-[88.5%] rounded-full border border-dashed border-white/15"
                style={{
                  animationPlayState:
                    runner.isRunning && !runner.prefersReducedMotion ? "running" : "paused",
                }}
              />
              <div
                className="kv-orbit-spin-reverse absolute h-[69%] w-[69%] rounded-full border border-dotted border-white/20"
                style={{
                  animationPlayState:
                    runner.isRunning && !runner.prefersReducedMotion ? "running" : "paused",
                }}
              />
              <div className="absolute h-[50%] w-[50%] rounded-full border border-white/15" />
              <div
                className="absolute h-[31%] w-[31%] rounded-full border transition-all duration-700"
                style={{
                  borderColor: `${activeDivision.accentColor}65`,
                  boxShadow: `0 0 42px ${activeDivision.glowColor}`,
                }}
              />
            </div>

            {/* Orbital Rotation SVG Conduits & Sweeping Radar Beam */}
            <svg
              className="pointer-events-none absolute inset-0 h-full w-full"
              viewBox="0 0 520 520"
              fill="none"
            >
              <defs>
                <radialGradient id="orbitalSweepGrad" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor={activeDivision.accentColor} stopOpacity="0.32" />
                  <stop offset="85%" stopColor={activeDivision.accentColor} stopOpacity="0.06" />
                  <stop offset="100%" stopColor={activeDivision.accentColor} stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Central crosshair coordinates */}
              <line
                x1="260"
                y1="20"
                x2="260"
                y2="500"
                stroke="rgba(255,255,255,0.06)"
                strokeDasharray="4 4"
              />
              <line
                x1="20"
                y1="260"
                x2="500"
                y2="260"
                stroke="rgba(255,255,255,0.06)"
                strokeDasharray="4 4"
              />

              {/* Outer telemetry ring track */}
              <circle
                cx="260"
                cy="260"
                r="190"
                stroke="rgba(56, 189, 248, 0.22)"
                strokeWidth="1.5"
                strokeDasharray="6 6"
              />

              {/* Dormant hairline beams to all 4 division nodes */}
              {DIVISIONS.map((div, idx) => {
                const rad = (idx * 90 - 90) * (Math.PI / 180);
                const x = 260 + 190 * Math.cos(rad);
                const y = 260 + 190 * Math.sin(rad);
                return (
                  <line
                    key={`dormant-spoke-${div.id}`}
                    x1="260"
                    y1="260"
                    x2={x}
                    y2={y}
                    stroke="rgba(255,255,255,0.07)"
                    strokeWidth="1"
                  />
                );
              })}

              {/* Rotating Conic Sweep & Active Node Tracer synced to rotationAngle */}
              <g
                style={{
                  transform: `rotate(${rotationAngle}deg)`,
                  transformOrigin: "260px 260px",
                  transition: runner.prefersReducedMotion
                    ? "none"
                    : "transform 850ms cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              >
                <path
                  d="M 260 260 L 188 84 A 190 190 0 0 1 332 84 Z"
                  fill="url(#orbitalSweepGrad)"
                />
                <path
                  d="M 208 77 A 190 190 0 0 1 312 77"
                  stroke={activeDivision.accentColor}
                  strokeWidth="3"
                  strokeLinecap="round"
                  opacity="0.85"
                />
                <circle cx="260" cy="70" r="6" fill={activeDivision.accentColor} opacity="0.95" />
              </g>

              {/* Active Illuminated Flow Conduit from Core to Selected Division */}
              {(() => {
                const angleRad = (activeIndex * 90 - 90) * (Math.PI / 180);
                const targetX = 260 + 190 * Math.cos(angleRad);
                const targetY = 260 + 190 * Math.sin(angleRad);
                return (
                  <line
                    x1="260"
                    y1="260"
                    x2={targetX}
                    y2={targetY}
                    stroke={activeDivision.accentColor}
                    strokeWidth="2.5"
                    strokeDasharray="6 5"
                    className={
                      runner.isRunning && !runner.prefersReducedMotion ? "kv-flow-line" : ""
                    }
                  />
                );
              })()}
            </svg>

            {/* Central Focal Hub (The System Core) */}
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <div
                className="relative z-10 flex h-32 w-32 flex-col items-center justify-center rounded-full border bg-[#090d16]/95 p-4 text-center shadow-2xl transition-all duration-500"
                style={{
                  borderColor: activeDivision.accentColor,
                  boxShadow: `0 0 34px ${activeDivision.glowColor}`,
                }}
              >
                <div
                  className="mb-1 text-2xl transition-transform duration-500"
                  style={{ color: activeDivision.accentColor }}
                >
                  {activeIndex === 0 && <Layers className="h-7 w-7" />}
                  {activeIndex === 1 && <Workflow className="h-7 w-7" />}
                  {activeIndex === 2 && <Bot className="h-7 w-7" />}
                  {activeIndex === 3 && <TrendingUp className="h-7 w-7" />}
                </div>
                <span className="font-mono text-[9px] font-bold tracking-widest text-slate-400">
                  SYSTEM CORE
                </span>
                <span
                  className="font-mono text-[10px] font-semibold uppercase"
                  style={{ color: activeDivision.accentColor }}
                >
                  {activeDivision.number}
                </span>
              </div>
            </div>

            {/* 4 Interactive Orbital Division Nodes (localized hover pause only on buttons) */}
            <div role="tablist" aria-label="Orbital division selector" className="absolute inset-0">
              {DIVISIONS.map((div, idx) => {
                const isActive = idx === activeIndex;
                const angleRad = (idx * 90 - 90) * (Math.PI / 180);
                const leftPct = (50 + 36.538 * Math.cos(angleRad)).toFixed(3);
                const topPct = (50 + 36.538 * Math.sin(angleRad)).toFixed(3);

                return (
                  <button
                    key={`orbital-node-${div.id}`}
                    role="tab"
                    id={`tab-${div.id}`}
                    aria-selected={isActive}
                    aria-controls={`panel-${div.id}`}
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => handleManualSelect(idx)}
                    onMouseEnter={() => setIsNodeHovered(true)}
                    onMouseLeave={() => setIsNodeHovered(false)}
                    style={{
                      left: `${leftPct}%`,
                      top: `${topPct}%`,
                      transform: "translate(-50%, -50%)",
                      borderColor: isActive ? div.accentColor : undefined,
                      boxShadow: isActive ? `0 0 24px ${div.glowColor}` : undefined,
                    }}
                    className={`group absolute flex items-center gap-3 rounded-full border px-4 py-2 text-left transition-all duration-500 cursor-pointer ${
                      isActive
                        ? "scale-110 bg-[#0f172a] shadow-xl z-20"
                        : "border-white/15 bg-[#090d16]/95 hover:scale-105 hover:border-white/40 hover:bg-[#0f172a]/95 z-10"
                    }`}
                  >
                    {/* Node solid core dot + ambient pulse ring */}
                    <span className="relative flex h-3 w-3 shrink-0 items-center justify-center">
                      {isActive && runner.isRunning && !runner.prefersReducedMotion && (
                        <span
                          className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-60"
                          style={{ backgroundColor: div.accentColor }}
                        />
                      )}
                      <span
                        className={`relative h-2.5 w-2.5 rounded-full transition-transform duration-300 ${
                          isActive ? "scale-110" : "opacity-80"
                        }`}
                        style={{ backgroundColor: div.accentColor }}
                      />
                    </span>
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                        <span>{div.number}</span>
                        {isActive && (
                          <span
                            className="h-1.5 w-1.5 rounded-full"
                            style={{ backgroundColor: div.accentColor }}
                          />
                        )}
                      </div>
                      <div className="font-display text-xs font-semibold text-white whitespace-nowrap">
                        {div.name}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: Active Division Dossier (Synchronized Animated Transition) */}
        <div className="md:col-span-6 lg:col-span-6">
          <div
            id={`panel-${activeDivision.id}`}
            role="tabpanel"
            aria-labelledby={`tab-${activeDivision.id}`}
            className="relative overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-br from-[#0f172a]/95 via-[#090d16]/96 to-[#050811] p-8 shadow-2xl transition-all duration-500"
            style={{
              borderColor: `${activeDivision.accentColor}45`,
              boxShadow: `0 20px 44px -15px ${activeDivision.glowColor}`,
            }}
          >
            <div key={activeDivision.id} className="kv-panel-enter">
              {/* Division Badge & Meta */}
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span
                  className="inline-flex items-center gap-2 rounded-full px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider"
                  style={{
                    backgroundColor: `${activeDivision.accentColor}18`,
                    color: activeDivision.accentColor,
                  }}
                >
                  <span
                    className="h-2 w-2 rounded-full animate-pulse"
                    style={{ backgroundColor: activeDivision.accentColor }}
                  />
                  DIVISION {activeDivision.number} · {activeDivision.category}
                </span>
                <span className="font-mono text-xs text-slate-400">KAVOLITH SYSTEM</span>
              </div>

              {/* Division Headline & Subhead */}
              <h3 className="mt-6 font-display text-3xl font-semibold tracking-tight text-white lg:text-4xl">
                {activeDivision.name}
              </h3>
              <p className="mt-2 text-sm font-medium text-[#5EEAD4] lg:text-base">
                {activeDivision.tagline}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-slate-300">
                {activeDivision.description}
              </p>

              {/* Capabilities Grid */}
              <div className="mt-6 space-y-3">
                <p className="font-mono text-xs uppercase tracking-wider text-slate-400">
                  Core Engineering Capabilities
                </p>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {activeDivision.capabilities.map((cap) => (
                    <div
                      key={cap}
                      className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs text-slate-200"
                    >
                      <CheckCircle2
                        className="h-4 w-4 shrink-0"
                        style={{ color: activeDivision.accentColor }}
                      />
                      <span>{cap}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Architectural Specs */}
              <div className="mt-6 grid grid-cols-2 gap-3 border-t border-white/10 pt-4">
                {activeDivision.metrics.map((m) => (
                  <div key={m.label} className="rounded-lg bg-black/30 p-2.5">
                    <div className="font-mono text-[10px] uppercase text-slate-400">{m.label}</div>
                    <div className="mt-0.5 text-xs font-semibold text-white">{m.value}</div>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={() => scrollToSection(activeDivision.sectionId)}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/10 px-5 py-2.5 text-xs font-semibold text-white transition-all hover:bg-white/20 cursor-pointer"
                >
                  <span>Explore Showcase Section</span>
                  <ArrowDown className="h-4 w-4" />
                </button>
                {activeDivision.dedicatedRoute && (
                  <a
                    href={activeDivision.dedicatedRoute}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-xs font-semibold text-slate-950 transition-opacity hover:opacity-90 cursor-pointer"
                    style={{ backgroundColor: activeDivision.accentColor }}
                  >
                    <span>{activeDivision.routeLabel || "Visit Division Page"}</span>
                    <ArrowRight className="h-4 w-4" />
                  </a>
                )}
              </div>
            </div>

            {/* Synchronized Auto-Cycle Progress Track */}
            <div className="mt-6 h-[2px] w-full overflow-hidden rounded-full bg-white/10">
              <div
                key={`cycle-progress-${activeDivision.id}-${runner.isRunning ? "run" : "hold"}`}
                className={
                  runner.isRunning && !runner.prefersReducedMotion
                    ? "kv-cycle-bar h-full rounded-full"
                    : "h-full w-full rounded-full opacity-40"
                }
                style={{
                  backgroundColor: activeDivision.accentColor,
                  animationDuration: `${AUTO_ROTATION_INTERVAL_MS}ms`,
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

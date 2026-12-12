import { useState, useEffect } from "react";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Database,
  Layers,
  Network,
  Pause,
  Play,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  Workflow,
  Zap,
} from "lucide-react";
import { CONSULTATION_URL } from "./site-nav";
import { FlipRevealGrid, FlipRevealItem } from "@/components/site/horizontal-story";
import { Translate } from "@/i18n";

/**
 * Stage 7.3 — Four Dedicated Division Problem-Solving Experiences
 *
 * Structure per division:
 * Problem → Business Consequence → Diagnosis → Engineered Solution → Visual Demonstration → Business Value → CTA
 *
 * 01 — Kavolith: Business Development & Transformation (Connected vs Fragmented Architecture)
 * 02 — Kavolith Automation: Workflow Automation & API Integrations (Interactive Pipeline Trace)
 * 03 — Kavolith Intelligence: Enterprise AI Workforce (Bounded Digital Employee Lifecycle)
 * 04 — CogniLeads OS: Revenue Intelligence Platform Flagship (6-Stage Telemetry Console)
 */

// ============================================================================
// DIVISION 01: KAVOLITH — Business Development & Transformation
// ============================================================================

export function DivisionTransformationSection() {
  const [architectureState, setArchitectureState] = useState<"fragmented" | "unified">("unified");
  const [activeLayer, setActiveLayer] = useState<number | null>(null);

  const architectureLayers = [
    {
      num: "01",
      title: "Data & Information Spine",
      fragmented: {
        heading: "Scattered Sheets & Isolated Inboxes",
        desc: "Inconsistent formats, unverified duplicates, zero real-time sync across teams.",
        status: "High Friction · Latency 2-5 days",
        nodes: ["Form Inbox", "Personal Excel", "Manual Re-entry"],
      },
      unified: {
        heading: "Authoritative Enterprise Data Spine",
        desc: "Clean schema validation, continuous synchronization, and unified data contracts.",
        status: "Synchronized · Sub-second bus",
        nodes: ["Validated Ingestion", "Enterprise Data Spine", "Real-Time Sync"],
      },
    },
    {
      num: "02",
      title: "Process & Coordination",
      fragmented: {
        heading: "Manual Copy-Paste Handoffs",
        desc: "Employees spend 40% of their workday moving text between disconnected browser tabs.",
        status: "Corruptible · Error-prone handoffs",
        nodes: ["Tab 1: CRM", "Tab 2: Slack", "Tab 3: Accounting"],
      },
      unified: {
        heading: "Event-Driven Orchestrated Workflows",
        desc: "Deterministic event triggers, automated payload transformation, and audit trails.",
        status: "Deterministic · Full Audit Log",
        nodes: ["Event Trigger", "Orchestration Engine", "Audited Delivery"],
      },
    },
    {
      num: "03",
      title: "Executive Decision",
      fragmented: {
        heading: "Delayed Lagging Indicators",
        desc: "Leaders discover pipeline leakages and broken handoffs weeks after the damage is done.",
        status: "Blind Spots · Weekly retrospectives",
        nodes: ["Stale Monthly CSV", "Fragmented Reports", "Unverified Guesses"],
      },
      unified: {
        heading: "Real-Time Operational Telemetry",
        desc: "Immediate visibility into throughput, pipeline health, and high-urgency bottlenecks.",
        status: "Continuous · Live Health Index",
        nodes: ["Live Telemetry Stream", "Alert Thresholds", "Strategic Decision Point"],
      },
    },
  ];

  return (
    <Translate>
      <section
        id="division-transformation"
        className="scroll-mt-24 border-y border-white/10 bg-[#0a1120]/80 py-20 sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          {/* Section Header */}
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-semibold tracking-[0.2em] text-[#38bdf8]">
                  DIVISION · 01
                </span>
                <span className="h-1 w-1 rounded-full bg-[#38bdf8]" />
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#7dd3fc]">
                  Business Development & Transformation
                </span>
              </div>
              <h2 className="mt-4 font-display text-3xl leading-tight tracking-[-0.035em] text-white sm:text-4xl lg:text-5xl">
                Diagnose operational friction. Engineer a connected operating picture.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#b2afbd]">
              We clarify operating complexity, bridge technical debt, and align people, processes,
              and systems to strategic commercial outcomes.
            </p>
          </div>

          {/* Narrative Grid: Problem → Consequence → Diagnosis → Solution */}
          <FlipRevealGrid className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <FlipRevealItem index={0}>
              <div className="h-full border border-white/10 bg-[#090d16]/75 p-6 sm:p-7">
                <span className="font-mono text-xs text-[#38bdf8]">01 · THE PROBLEM</span>
                <h3 className="mt-4 font-display text-xl text-white">Fragmented Operating Silos</h3>
                <p className="mt-3 text-xs leading-6 text-[#9eacb9]">
                  Critical business knowledge is trapped in disconnected tools, personal
                  spreadsheets, and ad-hoc email threads.
                </p>
              </div>
            </FlipRevealItem>
            <FlipRevealItem index={1}>
              <div className="h-full border border-white/10 bg-[#090d16]/75 p-6 sm:p-7">
                <span className="font-mono text-xs text-rose-400">02 · BUSINESS CONSEQUENCE</span>
                <h3 className="mt-4 font-display text-xl text-white">Execution Blind Spots</h3>
                <p className="mt-3 text-xs leading-6 text-[#9eacb9]">
                  Leadership loses visibility into actual bottlenecks; software investments stall;
                  teams spend hours reconciling discrepancies.
                </p>
              </div>
            </FlipRevealItem>
            <FlipRevealItem index={2}>
              <div className="h-full border border-white/10 bg-[#090d16]/75 p-6 sm:p-7">
                <span className="font-mono text-xs text-[#7dd3fc]">03 · THE DIAGNOSIS</span>
                <h3 className="mt-4 font-display text-xl text-white">Workflow & System Audit</h3>
                <p className="mt-3 text-xs leading-6 text-[#9eacb9]">
                  We trace the actual journey of work—auditing data handoffs, decision constraints,
                  and tool dependencies before specifying solutions.
                </p>
              </div>
            </FlipRevealItem>
            <FlipRevealItem index={3}>
              <div className="h-full border border-[#38bdf8]/40 bg-[#38bdf8]/5 p-6 sm:p-7">
                <span className="font-mono text-xs font-semibold text-[#38bdf8]">
                  04 · ENGINEERED SOLUTION
                </span>
                <h3 className="mt-4 font-display text-xl text-white">Unified System Model</h3>
                <p className="mt-3 text-xs leading-6 text-[#9eacb9]">
                  A resilient architectural blueprint that connects tools, coordinates decisions,
                  and gives teams one authoritative truth.
                </p>
              </div>
            </FlipRevealItem>
          </FlipRevealGrid>

          {/* Visual Demonstration: Architecture Comparison Map */}
          <div className="mt-12 overflow-hidden border border-white/15 bg-[#090d16]/90 p-6 sm:p-8 lg:p-10 shadow-[0_16px_40px_rgba(0,0,0,0.4)]">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-white/10 pb-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7dd3fc]">
                  Interactive Architecture Demonstration
                </p>
                <h4 className="mt-1 font-display text-2xl text-white">
                  Operating Model Transformation
                </h4>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setArchitectureState("fragmented")}
                  className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition-all ${
                    architectureState === "fragmented"
                      ? "border border-rose-500/40 bg-rose-500/20 text-rose-300 shadow-[0_0_12px_rgba(244,63,94,0.25)]"
                      : "border border-white/10 text-white/60 hover:text-white"
                  }`}
                >
                  Current Fragmented Reality
                </button>
                <button
                  type="button"
                  onClick={() => setArchitectureState("unified")}
                  className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition-all ${
                    architectureState === "unified"
                      ? "border border-[#38bdf8]/50 bg-[#38bdf8]/20 text-[#7dd3fc] shadow-[0_0_14px_rgba(56,189,248,0.3)]"
                      : "border border-white/10 text-white/60 hover:text-white"
                  }`}
                >
                  Kavolith Connected Architecture
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setArchitectureState("unified");
                    setActiveLayer(null);
                  }}
                  title="Reset to default connected view"
                  className="rounded-md border border-white/10 bg-[#0a1120] p-1.5 text-white/50 hover:text-white"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Architecture Flow Canvas */}
            <div className="mt-8 grid gap-4 lg:grid-cols-3">
              {architectureLayers.map((layer, index) => {
                const isSelected = activeLayer === index;
                const isFragmented = architectureState === "fragmented";
                const info = isFragmented ? layer.fragmented : layer.unified;

                return (
                  <div
                    key={layer.num}
                    role="button"
                    tabIndex={0}
                    onClick={() => setActiveLayer(isSelected ? null : index)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setActiveLayer(isSelected ? null : index);
                      }
                    }}
                    className={`cursor-pointer border p-5 transition-all duration-300 ${
                      isSelected
                        ? "border-[#38bdf8] bg-[#0d172a] shadow-[0_0_20px_rgba(56,189,248,0.2)] -translate-y-1"
                        : isFragmented
                          ? "border-rose-500/20 bg-[#160b11]/70 hover:border-rose-500/40"
                          : "border-white/10 bg-[#0a1120]/80 hover:border-white/20"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`font-mono text-[10px] uppercase tracking-wider ${
                          isFragmented ? "text-rose-400" : "text-[#7dd3fc]"
                        }`}
                      >
                        Layer {layer.num} · {layer.title}
                      </span>
                      <span
                        className={`rounded px-1.5 py-0.5 text-[9px] font-mono ${
                          isFragmented
                            ? "bg-rose-500/15 text-rose-300"
                            : "bg-[#38bdf8]/15 text-[#7dd3fc]"
                        }`}
                      >
                        {isFragmented ? "SILOED" : "CONNECTED"}
                      </span>
                    </div>

                    <p className="mt-3 font-display text-lg text-white transition-colors">
                      {info.heading}
                    </p>
                    <p className="mt-2 text-xs leading-5 text-[#9eacb9]">{info.desc}</p>

                    {/* Nodes Visual Representation */}
                    <div className="mt-4 border-t border-white/10 pt-3">
                      <p className="font-mono text-[9px] uppercase tracking-wider text-white/40">
                        {isFragmented ? "Isolated Hand-Offs" : "Synchronized Mesh"}
                      </p>
                      <div className="mt-2 flex flex-wrap items-center gap-1.5">
                        {info.nodes.map((node, i) => (
                          <div key={node} className="flex items-center gap-1.5">
                            <span
                              className={`rounded border px-2 py-0.5 text-[10px] font-mono ${
                                isFragmented
                                  ? "border-rose-500/30 bg-rose-500/10 text-rose-200"
                                  : "border-[#38bdf8]/30 bg-[#38bdf8]/10 text-[#7dd3fc]"
                              }`}
                            >
                              {node}
                            </span>
                            {i < info.nodes.length - 1 && (
                              <span
                                className={`text-[10px] font-mono ${
                                  isFragmented ? "text-rose-400/50" : "text-[#38bdf8]"
                                }`}
                              >
                                {isFragmented ? "✕" : "→"}
                              </span>
                            )}
                          </div>
                        ))}
                      </div>
                      <p
                        className={`mt-3 font-mono text-[10px] ${
                          isFragmented ? "text-rose-400" : "text-emerald-400"
                        }`}
                      >
                        {info.status}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Business Value & Engagement CTA */}
            <div className="mt-8 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3 text-xs text-white/70">
                <Check className="h-4 w-4 text-[#7dd3fc]" />
                <span>
                  <strong>Target Architectural Outcome:</strong> Clear operating roadmap, de-risked
                  system investments, and elimination of cross-tool handoff bottlenecks.
                </span>
              </div>
              <a
                href={CONSULTATION_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#38bdf8] px-5 text-xs font-semibold text-[#090d16] transition-colors hover:bg-[#7dd3fc]"
              >
                Schedule Transformation Assessment{" "}
                <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </Translate>
  );
}

// ============================================================================
// DIVISION 02: KAVOLITH AUTOMATION — Workflow Automation & API Integrations
// ============================================================================

export function DivisionAutomationSection() {
  const [activeStep, setActiveStep] = useState(0);
  const [isRunning, setIsRunning] = useState(true);

  const pipelineSteps = [
    {
      stage: "01",
      name: "Inbound Event Trigger",
      protocol: "Webhook / API Event Gateway",
      detail: "Captures raw inquiry event from website, WhatsApp, or form input instantly.",
      latency: "12ms",
      schemaValidation: "Valid JSON schema (RFC 8259)",
      targetConnector: "Gateway Ingest Hub",
      samplePayload:
        '{"event": "inquiry.created", "source": "web_portal", "account_tier": "enterprise"}',
    },
    {
      stage: "02",
      name: "Schema Validation & Sanitize",
      protocol: "Pydantic / Edge Guard",
      detail:
        "Validates field schemas, checks email deliverability, and filters malformed payloads.",
      latency: "28ms",
      schemaValidation: "Pydantic v2 strict typing check passed",
      targetConnector: "Edge Validator Cluster",
      samplePayload: '{"sanitized": true, "domain_reputation": 99.4, "disposable_email": false}',
    },
    {
      stage: "03",
      name: "Multi-Platform Sync",
      protocol: "CRM & ERP Connectors",
      detail: "Synchronizes contact record across CRM, Airtable, and billing systems concurrently.",
      latency: "64ms",
      schemaValidation: "REST / GraphQL bidirectional sync ok",
      targetConnector: "HubSpot & ERP Master Spine",
      samplePayload: '{"crm_id": "crm_98231", "ledger_synced": true, "retry_count": 0}',
    },
    {
      stage: "04",
      name: "Notification & Handover",
      protocol: "Slack / Telegram / Email",
      detail:
        "Dispatches high-priority contextual briefing to designated team member with calendar link.",
      latency: "16ms",
      schemaValidation: "Context briefing formatted & delivered",
      targetConnector: "Dedicated Team Channel",
      samplePayload:
        '{"alert_dispatched": true, "recipient": "lead_director", "calendar_hold": true}',
    },
  ];

  useEffect(() => {
    if (!isRunning) return;
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % pipelineSteps.length);
    }, 2400);
    return () => clearInterval(interval);
  }, [isRunning, pipelineSteps.length]);

  const currentStep = pipelineSteps[activeStep];

  return (
    <Translate>
      <section
        id="division-automation"
        className="scroll-mt-24 border-b border-white/10 bg-[#090d16]/80 py-20 sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          {/* Header */}
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-semibold tracking-[0.2em] text-[#38bdf8]">
                  DIVISION · 02
                </span>
                <span className="h-1 w-1 rounded-full bg-[#38bdf8]" />
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#7dd3fc]">
                  Workflow Automation & API Integrations
                </span>
              </div>
              <h2 className="mt-4 font-display text-3xl leading-tight tracking-[-0.035em] text-white sm:text-4xl lg:text-5xl">
                Replace manual data handoffs with resilient, event-driven pipelines.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#b2afbd]">
              We connect your existing platforms (n8n, Make, Custom APIs, CRMs, ERPs) into reliable
              workflows that operate 24/7 with zero copy-paste friction.
            </p>
          </div>

          {/* Narrative Grid */}
          <FlipRevealGrid className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <FlipRevealItem index={0}>
              <div className="h-full border border-white/10 bg-[#0a1120]/75 p-6 sm:p-7">
                <span className="font-mono text-xs text-[#38bdf8]">01 · THE PROBLEM</span>
                <h3 className="mt-4 font-display text-xl text-white">Manual Copy-Paste Toil</h3>
                <p className="mt-3 text-xs leading-6 text-[#9eacb9]">
                  Employees spend hours copying customer data from forms into spreadsheets, CRMs,
                  and project boards.
                </p>
              </div>
            </FlipRevealItem>
            <FlipRevealItem index={1}>
              <div className="h-full border border-white/10 bg-[#0a1120]/75 p-6 sm:p-7">
                <span className="font-mono text-xs text-rose-400">02 · BUSINESS CONSEQUENCE</span>
                <h3 className="mt-4 font-display text-xl text-white">Human Error & Latency</h3>
                <p className="mt-3 text-xs leading-6 text-[#9eacb9]">
                  Transposition errors corrupt records; follow-ups lag by days; customer leads go
                  cold before reaching sales reps.
                </p>
              </div>
            </FlipRevealItem>
            <FlipRevealItem index={2}>
              <div className="h-full border border-white/10 bg-[#0a1120]/75 p-6 sm:p-7">
                <span className="font-mono text-xs text-[#7dd3fc]">03 · THE DIAGNOSIS</span>
                <h3 className="mt-4 font-display text-xl text-white">Interface & API Auditing</h3>
                <p className="mt-3 text-xs leading-6 text-[#9eacb9]">
                  We map every endpoint, audit webhook reliability, test retry logic, and eliminate
                  manual intermediate stops.
                </p>
              </div>
            </FlipRevealItem>
            <FlipRevealItem index={3}>
              <div className="h-full border border-[#38bdf8]/40 bg-[#38bdf8]/5 p-6 sm:p-7">
                <span className="font-mono text-xs font-semibold text-[#38bdf8]">
                  04 · ENGINEERED SOLUTION
                </span>
                <h3 className="mt-4 font-display text-xl text-white">Event-Driven Automation</h3>
                <p className="mt-3 text-xs leading-6 text-[#9eacb9]">
                  Self-healing integration pipelines with schema validation, exception routing, and
                  instant notifications.
                </p>
              </div>
            </FlipRevealItem>
          </FlipRevealGrid>

          {/* Visual Demonstration: Live Pipeline Trace */}
          <div className="mt-12 overflow-hidden border border-white/15 bg-[#0a1120]/90 p-6 sm:p-8 lg:p-10 shadow-[0_16px_40px_rgba(0,0,0,0.4)]">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-white/10 pb-6">
              <div>
                <div className="flex items-center gap-2">
                  <Workflow className="h-4 w-4 text-[#7dd3fc]" />
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7dd3fc]">
                    Live Automated Pipeline Trace
                  </p>
                </div>
                <h4 className="mt-1 font-display text-2xl text-white">
                  Multi-System Event Flow Simulation
                </h4>
              </div>

              {/* Pipeline Controls: Play, Pause, Resume, Replay */}
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsRunning(!isRunning)}
                  className="inline-flex items-center gap-2 rounded border border-white/15 bg-[#090d16] px-3.5 py-1.5 text-xs text-white/80 hover:text-white transition-colors"
                >
                  {isRunning ? (
                    <>
                      <Pause className="h-3 w-3 text-[#38bdf8]" />
                      Pause Simulation
                    </>
                  ) : (
                    <>
                      <Play className="h-3 w-3 text-[#38bdf8]" />
                      Resume Flow
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveStep(0);
                    setIsRunning(true);
                  }}
                  className="inline-flex items-center gap-1.5 rounded border border-white/15 bg-[#090d16] px-3 py-1.5 text-xs text-white/80 hover:text-white transition-colors"
                >
                  <RotateCcw className="h-3 w-3 text-[#7dd3fc]" />
                  Replay
                </button>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => {
                      setIsRunning(false);
                      setActiveStep((prev) => (prev === 0 ? pipelineSteps.length - 1 : prev - 1));
                    }}
                    aria-label="Previous pipeline stage"
                    className="rounded border border-white/15 bg-[#090d16] p-1.5 text-white/60 hover:text-white"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsRunning(false);
                      setActiveStep((prev) => (prev + 1) % pipelineSteps.length);
                    }}
                    aria-label="Next pipeline stage"
                    className="rounded border border-white/15 bg-[#090d16] p-1.5 text-white/60 hover:text-white"
                  >
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Pipeline Step Cards */}
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {pipelineSteps.map((step, index) => {
                const isActive = activeStep === index;
                const isPassed = activeStep > index;
                return (
                  <div
                    key={step.stage}
                    role="button"
                    tabIndex={0}
                    onClick={() => {
                      setIsRunning(false);
                      setActiveStep(index);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setIsRunning(false);
                        setActiveStep(index);
                      }
                    }}
                    className={`cursor-pointer border p-5 transition-all duration-300 ${
                      isActive
                        ? "border-[#38bdf8] bg-[#38bdf8]/15 shadow-[0_0_20px_rgba(56,189,248,0.2)] -translate-y-1"
                        : isPassed
                          ? "border-[#38bdf8]/40 bg-[#090d16]/70 opacity-90"
                          : "border-white/10 bg-[#090d16]/40 opacity-60 hover:opacity-90"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-semibold text-[#38bdf8]">
                        STAGE · {step.stage}
                      </span>
                      <span className="font-mono text-[10px] text-white/50">{step.latency}</span>
                    </div>
                    <p className="mt-4 font-display text-base font-medium text-white">
                      {step.name}
                    </p>
                    <p className="mt-1 font-mono text-[10px] text-[#7dd3fc]">{step.protocol}</p>
                    <p className="mt-3 text-xs leading-5 text-[#9eacb9]">{step.detail}</p>
                  </div>
                );
              })}
            </div>

            {/* Stage Payload & Verification Output */}
            <div className="mt-6 rounded border border-white/10 bg-[#090d16] p-5">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between border-b border-white/10 pb-3">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#7dd3fc]">
                  Active Telemetry: Stage {currentStep.stage} · {currentStep.name}
                </span>
                <span className="font-mono text-[10px] text-emerald-400 flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Latency: {currentStep.latency} · {currentStep.schemaValidation}
                </span>
              </div>
              <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div className="font-mono text-xs text-[#9eacb9]">
                  <span className="text-white/40">Target Spine:</span> {currentStep.targetConnector}
                </div>
                <div className="font-mono text-xs text-[#38bdf8] truncate max-w-xl">
                  <span className="text-white/40">Payload:</span> {currentStep.samplePayload}
                </div>
              </div>
            </div>

            {/* Value & CTA */}
            <div className="mt-8 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3 text-xs text-white/70">
                <Check className="h-4 w-4 text-[#7dd3fc]" />
                <span>
                  <strong>Engineered System Impact:</strong> Replaces manual copy-paste transfers
                  with event-driven API propagation and schema-validated handoffs. (24/7
                  availability is a target capability subject to live infrastructure and uptime).
                </span>
              </div>
              <a
                href={CONSULTATION_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#38bdf8] px-5 text-xs font-semibold text-[#090d16] transition-colors hover:bg-[#7dd3fc]"
              >
                Request Workflow Integration Audit{" "}
                <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </Translate>
  );
}

// ============================================================================
// DIVISION 03: KAVOLITH INTELLIGENCE — Enterprise AI Workforce
// ============================================================================

export function DivisionIntelligenceSection() {
  const [selectedRole, setSelectedRole] = useState(0);
  const [executionStep, setExecutionStep] = useState(0);
  const [isSimulating, setIsSimulating] = useState(true);
  const [humanApproved, setHumanApproved] = useState(false);

  const workforceRoles = [
    {
      id: "receptionist",
      title: "AI Business Receptionist",
      focus: "First-Response & Intent Triage",
      inputExample: "Customer calls after business hours asking for a technical consultation",
      handling:
        "Answers naturally, acknowledges customer context, extracts company size and requirements, verifies team availability, and holds an appointment.",
      guardrail:
        "Human escalation: If complex pricing or custom SLA is requested, routes inquiry directly to account director.",
      status: "Autonomous Simulation Active",
      trace: [
        {
          num: "01",
          label: "Inbound Intent Classification",
          detail:
            "Voice payload transcribed. Context parsed: technical consultation inquiry (50-200 seats).",
        },
        {
          num: "02",
          label: "Enterprise Knowledge Grounding",
          detail:
            "Consults authoritative service catalogue and team availability calendar. No external LLM hallucination.",
        },
        {
          num: "03",
          label: "Bounded Action Execution",
          detail: "Pre-reserves appointment slot; prepares comprehensive customer briefing note.",
        },
        {
          num: "04",
          label: "Mandatory Human Escalation Gate",
          detail:
            "High-priority calendar invitation held for account director review and commercial sign-off.",
        },
      ],
    },
    {
      id: "ops-assistant",
      title: "AI Operations Assistant",
      focus: "Document Retrieval & Task Drafting",
      inputExample: "Account manager requests project delivery status and milestone review",
      handling:
        "Retrieves approved documentation, compiles deliverables checklist, drafts milestone report, and flags delayed subtasks.",
      guardrail:
        "Human sign-off: Draft report requires manager confirmation before client delivery.",
      status: "Bounded Execution Active",
      trace: [
        {
          num: "01",
          label: "Work Request Classification",
          detail: "Delivery status request parsed. Identifies target project milestone.",
        },
        {
          num: "02",
          label: "Enterprise Knowledge Grounding",
          detail:
            "Pulls verified task logs, ticket velocity, and git commits from authenticated repositories.",
        },
        {
          num: "03",
          label: "Bounded Action Execution",
          detail: "Assembles structured progress dossier and flags pending blocker items.",
        },
        {
          num: "04",
          label: "Mandatory Human Escalation Gate",
          detail:
            "Draft milestone summary routed to project delivery director for formal approval.",
        },
      ],
    },
    {
      id: "lead-researcher",
      title: "Lead Research & Qualification Employee",
      focus: "Commercial Enrichment & Scoring",
      inputExample: "Inbound inquiry submitted with company domain and high-urgency message",
      handling:
        "Validates commercial entity, appends firmographic data, extracts tech stack indicators, and calculates priority rating (Tier Alpha).",
      guardrail:
        "Strict boundary: Does not contact prospect externally without sales executive review.",
      status: "CogniLeads Connected Simulation",
      trace: [
        {
          num: "01",
          label: "Inquiry Signal Ingestion",
          detail: "Web form submission ingested with verified corporate email and domain.",
        },
        {
          num: "02",
          label: "Enterprise Knowledge Grounding",
          detail:
            "Appends registered corporate footprint, team size, and detected systems infrastructure.",
        },
        {
          num: "03",
          label: "Bounded Action Execution",
          detail:
            "Computes ICP Intent Rating (Score: 94/100, Tier-A) and drafts executive briefing.",
        },
        {
          num: "04",
          label: "Mandatory Human Escalation Gate",
          detail:
            "Senior account executive receives full dossier to conduct live personal outreach.",
        },
      ],
    },
  ];

  const currentRole = workforceRoles[selectedRole];

  useEffect(() => {
    if (!isSimulating) return;
    const timer = setInterval(() => {
      setExecutionStep((prev) => {
        if (prev === 3) {
          return 3; // Pause at human review step
        }
        return prev + 1;
      });
    }, 2200);
    return () => clearInterval(timer);
  }, [isSimulating, selectedRole]);

  return (
    <Translate>
      <section
        id="division-intelligence"
        className="scroll-mt-24 border-y border-white/10 bg-[#0a1120]/80 py-20 sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          {/* Header */}
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-semibold tracking-[0.2em] text-[#38bdf8]">
                  DIVISION · 03
                </span>
                <span className="h-1 w-1 rounded-full bg-[#38bdf8]" />
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#7dd3fc]">
                  Enterprise AI Workforce
                </span>
              </div>
              <h2 className="mt-4 font-display text-3xl leading-tight tracking-[-0.035em] text-white sm:text-4xl lg:text-5xl">
                Bounded digital employees with human oversight built in.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#b2afbd]">
              We deploy specialized AI agents designed for specific operational roles—combining
              approved knowledge retrieval with strict execution guardrails and human escalation.
            </p>
          </div>

          {/* Narrative Grid */}
          <FlipRevealGrid className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <FlipRevealItem index={0}>
              <div className="h-full border border-white/10 bg-[#090d16]/75 p-6 sm:p-7">
                <span className="font-mono text-xs text-[#38bdf8]">01 · THE PROBLEM</span>
                <h3 className="mt-4 font-display text-xl text-white">After-Hours Decay</h3>
                <p className="mt-3 text-xs leading-6 text-[#9eacb9]">
                  High-value customer requests arrive after hours. Teams are overwhelmed by
                  repetitive first-response questions.
                </p>
              </div>
            </FlipRevealItem>
            <FlipRevealItem index={1}>
              <div className="h-full border border-white/10 bg-[#090d16]/75 p-6 sm:p-7">
                <span className="font-mono text-xs text-rose-400">02 · BUSINESS CONSEQUENCE</span>
                <h3 className="mt-4 font-display text-xl text-white">Lost Pipeline & Burnout</h3>
                <p className="mt-3 text-xs leading-6 text-[#9eacb9]">
                  Delayed responses lose deals to faster competitors; key staff spend hours on
                  low-value triage instead of core execution.
                </p>
              </div>
            </FlipRevealItem>
            <FlipRevealItem index={2}>
              <div className="h-full border border-white/10 bg-[#090d16]/75 p-6 sm:p-7">
                <span className="font-mono text-xs text-[#7dd3fc]">03 · THE DIAGNOSIS</span>
                <h3 className="mt-4 font-display text-xl text-white">Bounded Role Definition</h3>
                <p className="mt-3 text-xs leading-6 text-[#9eacb9]">
                  We isolate bounded routine actions (information retrieval, scheduling) from
                  decisions that require human judgement.
                </p>
              </div>
            </FlipRevealItem>
            <FlipRevealItem index={3}>
              <div className="h-full border border-[#38bdf8]/40 bg-[#38bdf8]/5 p-6 sm:p-7">
                <span className="font-mono text-xs font-semibold text-[#38bdf8]">
                  04 · ENGINEERED SOLUTION
                </span>
                <h3 className="mt-4 font-display text-xl text-white">Governed AI Workforce</h3>
                <p className="mt-3 text-xs leading-6 text-[#9eacb9]">
                  Specialized digital employees operating inside permission boundaries with full
                  auditability and human review gates.
                </p>
              </div>
            </FlipRevealItem>
          </FlipRevealGrid>

          {/* Interactive Digital Workforce Console */}
          <div className="mt-12 overflow-hidden border border-white/15 bg-[#090d16]/90 p-6 sm:p-8 lg:p-10 shadow-[0_16px_40px_rgba(0,0,0,0.4)]">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-white/10 pb-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7dd3fc]">
                  Autonomous Digital Employee Console
                </p>
                <h4 className="mt-1 font-display text-2xl text-white">Role-Based AI Operations</h4>
              </div>

              {/* Role Switcher Tabs */}
              <div className="flex flex-wrap gap-2">
                {workforceRoles.map((role, idx) => (
                  <button
                    key={role.id}
                    type="button"
                    onClick={() => {
                      setSelectedRole(idx);
                      setExecutionStep(0);
                      setHumanApproved(false);
                      setIsSimulating(true);
                    }}
                    className={`rounded-full border px-3.5 py-1.5 text-xs transition-all ${
                      selectedRole === idx
                        ? "border-[#38bdf8] bg-[#38bdf8]/15 text-white shadow-[0_0_12px_rgba(56,189,248,0.25)]"
                        : "border-white/10 text-white/60 hover:text-white"
                    }`}
                  >
                    {role.title}
                  </button>
                ))}
              </div>
            </div>

            {/* Active Role Simulation Details */}
            <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_1.25fr]">
              <div className="space-y-5">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-[#7dd3fc]">
                    Operational Scope
                  </span>
                  <h5 className="mt-1 font-display text-2xl text-white">{currentRole.title}</h5>
                  <p className="mt-1 text-xs text-[#38bdf8]">{currentRole.focus}</p>
                </div>
                <div className="border border-white/10 bg-[#0a1120] p-4">
                  <p className="text-[10px] uppercase tracking-wider text-white/50">
                    Example Trigger
                  </p>
                  <p className="mt-2 text-sm italic text-white/90">“{currentRole.inputExample}”</p>
                </div>
                <div className="border-l-2 border-amber-400/80 bg-amber-400/5 p-4">
                  <div className="flex items-center gap-2 text-xs font-medium text-amber-300">
                    <ShieldAlert className="h-4 w-4" /> Built-In Human Oversight Guardrail
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-amber-200/70">
                    {currentRole.guardrail}
                  </p>
                </div>
              </div>

              {/* Automated Response Simulation Card */}
              <div className="border border-white/10 bg-[#0a1120] p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11px] text-[#7dd3fc]">EXECUTION TRACE</span>
                    <span className="text-white/40 text-xs">· Step {executionStep + 1} of 4</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setExecutionStep(0);
                        setHumanApproved(false);
                        setIsSimulating(true);
                      }}
                      className="inline-flex items-center gap-1 rounded border border-white/15 bg-[#090d16] px-2.5 py-1 text-[11px] text-white/80 hover:text-white"
                    >
                      <RotateCcw className="h-3 w-3 text-[#7dd3fc]" />
                      Replay
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsSimulating(!isSimulating)}
                      className="rounded border border-white/15 bg-[#090d16] px-2.5 py-1 text-[11px] text-white/80 hover:text-white"
                    >
                      {isSimulating ? "Pause" : "Resume"}
                    </button>
                  </div>
                </div>

                {/* 4 Execution Steps */}
                <div className="mt-5 space-y-3">
                  {currentRole.trace.map((item, idx) => {
                    const isActive = executionStep === idx;
                    const isPassed = executionStep > idx;
                    const isGate = idx === 3;

                    return (
                      <div
                        key={item.num}
                        role="button"
                        tabIndex={0}
                        onClick={() => {
                          setIsSimulating(false);
                          setExecutionStep(idx);
                        }}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            setIsSimulating(false);
                            setExecutionStep(idx);
                          }
                        }}
                        className={`cursor-pointer rounded border p-3.5 transition-all ${
                          isActive
                            ? isGate
                              ? "border-amber-400 bg-amber-400/10 shadow-[0_0_15px_rgba(251,191,36,0.2)]"
                              : "border-[#38bdf8] bg-[#38bdf8]/15 shadow-[0_0_15px_rgba(56,189,248,0.2)]"
                            : isPassed
                              ? "border-white/15 bg-[#090d16]/70 opacity-80"
                              : "border-white/5 bg-[#090d16]/30 opacity-40 hover:opacity-70"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span
                            className={`font-mono text-xs font-semibold ${
                              isGate ? "text-amber-300" : "text-[#38bdf8]"
                            }`}
                          >
                            {item.num} · {item.label}
                          </span>
                          {isPassed && (
                            <span className="font-mono text-[10px] text-emerald-400">
                              ✓ Complete
                            </span>
                          )}
                          {isActive && (
                            <span className="flex items-center gap-1 font-mono text-[10px] text-[#7dd3fc]">
                              <span className="h-1.5 w-1.5 rounded-full bg-[#7dd3fc] animate-ping" />
                              Active
                            </span>
                          )}
                        </div>
                        <p className="mt-1 text-xs leading-5 text-[#b2afbd]">{item.detail}</p>
                      </div>
                    );
                  })}
                </div>

                {/* Step 4: Human Review Simulation Action */}
                {executionStep === 3 && (
                  <div className="mt-4 rounded border border-amber-400/40 bg-amber-400/10 p-4">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <p className="text-xs font-medium text-amber-200">
                          {humanApproved
                            ? "✓ Human Approval Confirmed: Commercial commitment verified."
                            : "Human Review Gate Active: Awaiting authorized owner sign-off."}
                        </p>
                        <p className="text-[11px] text-white/50">
                          {humanApproved
                            ? "Audit record stamped · Logged to enterprise compliance spine."
                            : "Simulate supervisor action to advance to confirmed state."}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setHumanApproved(!humanApproved)}
                        className={`rounded px-3 py-1.5 text-xs font-semibold transition-all ${
                          humanApproved
                            ? "bg-emerald-500 text-black hover:bg-emerald-400"
                            : "bg-amber-400 text-black hover:bg-amber-300"
                        }`}
                      >
                        {humanApproved ? "Approved ✓" : "Simulate Approval"}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Value & CTA */}
            <div className="mt-8 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3 text-xs text-white/70">
                <Check className="h-4 w-4 text-[#7dd3fc]" />
                <span>
                  <strong>Engineered Governance Model:</strong> Immediate automated acknowledgment,
                  bounded domain knowledge retrieval, and deterministic human escalation for all
                  commercial commitments.
                </span>
              </div>
              <a
                href={CONSULTATION_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#38bdf8] px-5 text-xs font-semibold text-[#090d16] transition-colors hover:bg-[#7dd3fc]"
              >
                Explore Enterprise AI Workforce{" "}
                <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </Translate>
  );
}

// ============================================================================
// DIVISION 04: COGNILEADS OS — Revenue Intelligence Platform (FLAGSHIP)
// ============================================================================

export function DivisionCogniLeadsSection() {
  const [activeStage, setActiveStage] = useState(0);
  const [isAutoCycling, setIsAutoCycling] = useState(true);

  const stages = [
    {
      num: "01",
      name: "Signal Ingestion",
      latency: "14ms",
      intentScore: "92/100",
      acceleration: "+55%",
      detail:
        "Inbound inquiry captured across website, calendar, or API webhook with zero latency.",
      payload:
        "Inbound Payload: Entity verified · Source: Enterprise Consultation Form · Timestamp: Verified",
    },
    {
      num: "02",
      name: "Context Enrichment",
      latency: "42ms",
      intentScore: "94/100",
      acceleration: "+62%",
      detail:
        "Firmographic data, commercial domain footprint, and tech stack indicators automatically appended.",
      payload:
        "Enrichment: Enterprise (50-200 seats) · Primary Stack: CRM + Cloud ERP · Commercial Domain Valid",
    },
    {
      num: "03",
      name: "Intent & Urgency Detection",
      latency: "28ms",
      intentScore: "96/100",
      acceleration: "+68%",
      detail: "High-value intent extracted; immediate commercial requirements and timeline parsed.",
      payload:
        "Intent Extracted: High Urgency · Target: Systems consolidation & workflow automation",
    },
    {
      num: "04",
      name: "Intake Qualification",
      latency: "18ms",
      intentScore: "95/100",
      acceleration: "+74%",
      detail:
        "Automated qualification rules applied; boundary constraints verified; compliance clean.",
      payload: "Qualification: 4/4 thresholds met · Risk Level: Nominal · Zero compliance flags",
    },
    {
      num: "05",
      name: "Dynamic Priority Scoring",
      latency: "22ms",
      intentScore: "98/100",
      acceleration: "+80%",
      detail: "Revenue priority rating calculated in real time (Tier Alpha: 98/100).",
      payload: "Telemetry Tier: Alpha (Score: 98/100) · Pipeline Velocity: Accelerated Tier 1",
    },
    {
      num: "06",
      name: "Decision & Team Handover",
      latency: "16ms",
      intentScore: "99/100",
      acceleration: "+85%",
      detail:
        "Briefing dossier compiled and dispatched to designated account executive with calendar hold.",
      payload:
        "Accountable Handover: Context briefing ready · Direct consultation calendar hold active",
    },
  ];

  useEffect(() => {
    if (!isAutoCycling) return;
    const timer = setInterval(() => {
      setActiveStage((prev) => (prev + 1) % stages.length);
    }, 2600);
    return () => clearInterval(timer);
  }, [isAutoCycling, stages.length]);

  const current = stages[activeStage];

  return (
    <Translate>
      <section
        id="division-cognileads"
        className="scroll-mt-24 border-b border-[#38bdf8]/30 bg-[linear-gradient(180deg,rgba(10,17,32,0.85)_0%,rgba(9,13,22,0.95)_100%)] py-20 sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          {/* Flagship Product Banner */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#38bdf8]/40 bg-[#38bdf8]/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#7dd3fc]">
            <Sparkles className="h-3.5 w-3.5 text-[#38bdf8]" /> Flagship Revenue Intelligence
            Platform
          </div>

          {/* Header */}
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-semibold tracking-[0.2em] text-[#38bdf8]">
                  DIVISION · 04
                </span>
                <span className="h-1 w-1 rounded-full bg-[#38bdf8]" />
                <span className="text-[11px] uppercase tracking-[0.2em] text-[#7dd3fc]">
                  CogniLeads OS
                </span>
              </div>
              <h2 className="mt-4 font-display text-3xl leading-tight tracking-[-0.035em] text-white sm:text-4xl lg:text-5xl">
                Real-time revenue telemetry from lead capture to accountable close.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#b2afbd]">
              CogniLeads OS is our proprietary revenue intelligence system. It unifies lead
              ingestion, context enrichment, intent scoring, and sales executive briefings into an
              autonomous operating console.
            </p>
          </div>

          {/* Narrative Grid */}
          <FlipRevealGrid className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <FlipRevealItem index={0}>
              <div className="h-full border border-white/10 bg-[#090d16]/75 p-6 sm:p-7">
                <span className="font-mono text-xs text-[#38bdf8]">01 · THE PROBLEM</span>
                <h3 className="mt-4 font-display text-xl text-white">Leaking Sales Pipeline</h3>
                <p className="mt-3 text-xs leading-6 text-[#9eacb9]">
                  Inbound buyer interest decays within minutes. Inquiries sit in form inboxes for
                  hours without qualification or context.
                </p>
              </div>
            </FlipRevealItem>
            <FlipRevealItem index={1}>
              <div className="h-full border border-white/10 bg-[#090d16]/75 p-6 sm:p-7">
                <span className="font-mono text-xs text-rose-400">02 · BUSINESS CONSEQUENCE</span>
                <h3 className="mt-4 font-display text-xl text-white">Wasted Rep Hours</h3>
                <p className="mt-3 text-xs leading-6 text-[#9eacb9]">
                  Sales executives waste 30% of their day manually researching prospect companies,
                  leaving hot deals to freeze over.
                </p>
              </div>
            </FlipRevealItem>
            <FlipRevealItem index={2}>
              <div className="h-full border border-white/10 bg-[#090d16]/75 p-6 sm:p-7">
                <span className="font-mono text-xs text-[#7dd3fc]">03 · THE DIAGNOSIS</span>
                <h3 className="mt-4 font-display text-xl text-white">Commercial Velocity Audit</h3>
                <p className="mt-3 text-xs leading-6 text-[#9eacb9]">
                  We measure the precise lag between lead creation and meaningful engagement,
                  removing manual research friction.
                </p>
              </div>
            </FlipRevealItem>
            <FlipRevealItem index={3}>
              <div className="h-full border border-[#38bdf8]/40 bg-[#38bdf8]/5 p-6 sm:p-7">
                <span className="font-mono text-xs font-semibold text-[#38bdf8]">
                  04 · ENGINEERED SOLUTION
                </span>
                <h3 className="mt-4 font-display text-xl text-white">CogniLeads OS Console</h3>
                <p className="mt-3 text-xs leading-6 text-[#9eacb9]">
                  An autonomous revenue intelligence platform that ingests, enriches, scores, and
                  hands over qualified deals in under 60 seconds.
                </p>
              </div>
            </FlipRevealItem>
          </FlipRevealGrid>

          {/* Flagship Demonstration Console */}
          <div className="mt-12 overflow-hidden border-2 border-[#38bdf8]/40 bg-[#090d16] p-6 sm:p-8 lg:p-10 shadow-[0_16px_50px_rgba(0,0,0,0.5)]">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-white/10 pb-6">
              <div>
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#7dd3fc]">
                    CogniLeads OS Telemetry Console · Real-Time
                  </p>
                </div>
                <h4 className="mt-1 font-display text-2xl text-white">
                  6-Stage Revenue Intelligence Lifecycle
                </h4>
              </div>

              {/* Working Controls: Pause/Resume, Replay, Prev, Next */}
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsAutoCycling(!isAutoCycling)}
                  className="rounded border border-white/20 bg-[#0a1120] px-3 py-1.5 text-xs text-white/80 hover:text-white transition-colors"
                >
                  {isAutoCycling ? "Pause Cycle" : "Resume Cycle"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveStage(0);
                    setIsAutoCycling(true);
                  }}
                  className="inline-flex items-center gap-1.5 rounded border border-white/20 bg-[#0a1120] px-3 py-1.5 text-xs text-white/80 hover:text-white transition-colors"
                >
                  <RotateCcw className="h-3 w-3 text-[#7dd3fc]" />
                  Replay
                </button>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => {
                      setIsAutoCycling(false);
                      setActiveStage((prev) => (prev === 0 ? stages.length - 1 : prev - 1));
                    }}
                    aria-label="Previous stage"
                    className="rounded border border-white/20 bg-[#0a1120] p-1.5 text-white/60 hover:text-white"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsAutoCycling(false);
                      setActiveStage((prev) => (prev + 1) % stages.length);
                    }}
                    aria-label="Next stage"
                    className="rounded bg-[#38bdf8]/20 px-3 py-1.5 text-xs font-medium text-[#7dd3fc] hover:bg-[#38bdf8]/30 transition-colors"
                  >
                    Next Stage →
                  </button>
                </div>
              </div>
            </div>

            {/* Stages Grid Indicator */}
            <div className="mt-8 grid gap-2 sm:grid-cols-3 lg:grid-cols-6">
              {stages.map((st, i) => {
                const isActive = activeStage === i;
                const isPassed = activeStage > i;
                return (
                  <button
                    key={st.num}
                    type="button"
                    onClick={() => {
                      setIsAutoCycling(false);
                      setActiveStage(i);
                    }}
                    className={`rounded border p-3 text-left transition-all ${
                      isActive
                        ? "border-[#38bdf8] bg-[#38bdf8]/20 text-white shadow-[0_0_15px_rgba(56,189,248,0.3)]"
                        : isPassed
                          ? "border-emerald-500/40 bg-emerald-500/5 text-white/80"
                          : "border-white/10 bg-[#0a1120]/40 text-white/50 hover:border-white/20 hover:text-white/80"
                    }`}
                  >
                    <span className="font-mono text-[10px] text-[#38bdf8]">{st.num}</span>
                    <p className="mt-1 font-display text-xs font-medium truncate">{st.name}</p>
                  </button>
                );
              })}
            </div>

            {/* Stage Detail & Live Telemetry Card */}
            <div className="mt-6 border border-white/10 bg-[#0a1120] p-6">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between border-b border-white/10 pb-4">
                <h5 className="font-display text-xl text-white">
                  Stage {current.num} · {current.name}
                </h5>
                <span className="font-mono text-[11px] text-[#7dd3fc]">
                  STATUS: VERIFIED IN COGNILEADS INTELLIGENCE OS
                </span>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[#b2afbd]">{current.detail}</p>

              {/* Dynamic Telemetry Metrics Panel */}
              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                <div className="rounded border border-white/10 bg-[#090d16] p-3.5">
                  <span className="font-mono text-[10px] uppercase text-white/50">
                    Processing Latency
                  </span>
                  <p className="mt-1 font-mono text-base font-semibold text-[#67e8f9]">
                    {current.latency}
                  </p>
                </div>
                <div className="rounded border border-white/10 bg-[#090d16] p-3.5">
                  <span className="font-mono text-[10px] uppercase text-white/50">
                    Intent Quality Rating
                  </span>
                  <p className="mt-1 font-mono text-base font-semibold text-emerald-400">
                    {current.intentScore}
                  </p>
                </div>
                <div className="rounded border border-white/10 bg-[#090d16] p-3.5">
                  <span className="font-mono text-[10px] uppercase text-white/50">
                    Pipeline Velocity Impact
                  </span>
                  <p className="mt-1 font-mono text-base font-semibold text-[#38bdf8]">
                    {current.acceleration}
                  </p>
                </div>
              </div>

              <div className="mt-4 rounded border border-white/10 bg-[#090d16] p-4">
                <span className="font-mono text-[10px] uppercase tracking-wider text-white/50">
                  Telemetry Payload Output
                </span>
                <p className="mt-2 font-mono text-xs text-[#67e8f9]">{current.payload}</p>
              </div>
            </div>

            {/* Value & Flagship CTA */}
            <div className="mt-8 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3 text-xs text-white/70">
                <Check className="h-4 w-4 text-[#7dd3fc]" />
                <span>
                  <strong>Target Operational Objective:</strong> Continuous inbound signal
                  enrichment, structured buyer qualification dossier, and automated team routing.
                  (Metrics shown are illustrative simulation targets).
                </span>
              </div>
              <a
                href={CONSULTATION_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#38bdf8] px-6 text-sm font-semibold text-[#090d16] transition-colors hover:bg-[#7dd3fc]"
              >
                Request CogniLeads OS Live Demo{" "}
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </Translate>
  );
}

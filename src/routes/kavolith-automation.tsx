import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  RotateCcw,
  ShieldCheck,
  Workflow,
  Zap,
} from "lucide-react";
import { useEffect, useState } from "react";
import { ContinuousNeuralAtmosphere } from "@/components/site/continuous-neural-atmosphere";
import { PageHero } from "@/components/site/page-hero";
import { SiteNav, CONSULTATION_URL } from "@/components/site/site-nav";
import { SiteFooter } from "@/components/site/site-footer";
import { Translate } from "@/i18n";

export const Route = createFileRoute("/kavolith-automation")({
  component: KavolithAutomationPage,
  head: () => ({
    meta: [
      {
        title: "Kavolith Automation | Workflows & Enterprise API Integrations",
      },
      {
        name: "description",
        content:
          "Connect fragmented tools, APIs, and business decisions into observable, exception-resilient automated pipelines.",
      },
      {
        property: "og:title",
        content: "Kavolith Automation | Workflows & Enterprise API Integrations",
      },
      {
        property: "og:description",
        content:
          "Connect fragmented tools, APIs, and business decisions into observable, exception-resilient automated pipelines.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://kavolith.com/kavolith-automation" },
    ],
    links: [{ rel: "canonical", href: "https://kavolith.com/kavolith-automation" }],
  }),
});

interface PipelineStage {
  stage: string;
  name: string;
  protocol: string;
  detail: string;
  latencyBenchmark: string;
  schemaValidation: string;
  targetConnector: string;
  samplePayload: string;
}

const PIPELINE_STAGES: PipelineStage[] = [
  {
    stage: "01",
    name: "Inbound Event Trigger",
    protocol: "Webhook / API Event Gateway",
    detail:
      "Captures inbound transaction or lead event from web portals, webhooks, or messaging APIs.",
    latencyBenchmark: "12ms (simulation benchmark)",
    schemaValidation: "Valid JSON schema (RFC 8259)",
    targetConnector: "Gateway Ingest Hub",
    samplePayload:
      '{"event": "inquiry.created", "source": "web_portal", "account_tier": "enterprise"}',
  },
  {
    stage: "02",
    name: "Schema Validation & Sanitization",
    protocol: "Strict Typing / Boundary Guard",
    detail:
      "Validates field schemas, checks deliverability, rejects malformed payloads, and sanitizes input.",
    latencyBenchmark: "28ms (simulation benchmark)",
    schemaValidation: "Strict type schema check passed",
    targetConnector: "Edge Validator Cluster",
    samplePayload: '{"sanitized": true, "domain_reputation": 99.4, "disposable_email": false}',
  },
  {
    stage: "03",
    name: "Multi-Platform Record Sync",
    protocol: "CRM & Operational Connectors",
    detail:
      "Propagates structured record across CRM, internal database, and accounting systems simultaneously.",
    latencyBenchmark: "64ms (simulation benchmark)",
    schemaValidation: "REST / GraphQL bidirectional sync ok",
    targetConnector: "CRM & Database Master Spine",
    samplePayload: '{"crm_id": "crm_98231", "ledger_synced": true, "retry_count": 0}',
  },
  {
    stage: "04",
    name: "Notification & Context Briefing",
    protocol: "Team Alert & Calendar Trigger",
    detail:
      "Dispatches high-priority contextual briefing to designated team members with action items.",
    latencyBenchmark: "16ms (simulation benchmark)",
    schemaValidation: "Context briefing formatted & delivered",
    targetConnector: "Dedicated Team Communication Channel",
    samplePayload:
      '{"alert_dispatched": true, "recipient": "lead_director", "calendar_hold": true}',
  },
];

const INFRASTRUCTURE_NODES = [
  {
    number: "01",
    title: "Lead & Event Capture",
    detail: "Keep source and enquiry context together with verified signatures.",
  },
  {
    number: "02",
    title: "CRM Synchronisation",
    detail: "Keep operational working records aligned across platforms in near real-time.",
  },
  {
    number: "03",
    title: "Document & Invoicing Flow",
    detail: "Prepare repeatable billing, estimate, or contract drafts for human review.",
  },
  {
    number: "04",
    title: "Action & Follow-up Routing",
    detail: "Make the next owner, deadline, and required response visible to the right team.",
  },
  {
    number: "05",
    title: "Error Handling & Observability",
    detail: "Surface failures, retries, dead-letter queues, and pipeline health alerts.",
  },
];

function KavolithAutomationPage() {
  const [activeStep, setActiveStep] = useState(0);
  const [isRunning, setIsRunning] = useState(true);

  useEffect(() => {
    if (!isRunning) return;
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % PIPELINE_STAGES.length);
    }, 2600);
    return () => clearInterval(interval);
  }, [isRunning]);

  const currentStep = PIPELINE_STAGES[activeStep];

  return (
    <div className="relative min-h-screen font-sans text-foreground">
      {/* Visual Atmosphere Layer */}
      <ContinuousNeuralAtmosphere />

      {/* Navigation */}
      <SiteNav />

      <main className="relative z-10">
        {/* Reusable Page Hero */}
        <PageHero
          eyebrow="DIVISION 02 · KAVOLITH AUTOMATION"
          title="Workflow automation and API integrations engineered around business reality."
          highlightWord="reality"
          description="We eliminate manual data handoffs, connect fragmented software tools, and build observable event-driven pipelines that keep your business operating reliably."
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Divisions", href: "/#divisions" },
            { label: "Kavolith Automation" },
          ]}
          primaryAction={{
            label: "Book an automation consultation",
            href: CONSULTATION_URL,
            external: true,
          }}
          secondaryAction={{
            label: "Explore workflow architecture",
            href: "#architecture",
          }}
        />

        {/* 1. The Business Problem */}
        <Translate>
          <section className="border-b border-border bg-[#0a1120]/70 py-16 sm:py-20 lg:py-24">
            <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
              <div className="max-w-3xl">
                <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-[#7dd3fc]">
                  The Operating Reality
                </p>
                <h2 className="mt-4 font-display text-3xl leading-tight tracking-[-0.03em] text-white sm:text-4xl">
                  Disconnected software creates hidden operational drag.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#b2afbd]">
                  When teams grow, tools multiply. Without deliberate engineering, everyday
                  workflows depend on manual data re-entry, fragile copy-paste handoffs, and silent
                  failures.
                </p>
              </div>

              <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                <div className="border border-white/10 bg-[#090d16]/80 p-6 sm:p-7">
                  <span className="font-mono text-xs text-[#38bdf8]">01 · COPY-PASTE TOIL</span>
                  <h3 className="mt-4 font-display text-xl text-white">Manual Handoff Fatigue</h3>
                  <p className="mt-3 text-xs leading-6 text-[#9eacb9]">
                    Staff spend hours retyping customer records between intake forms, CRMs,
                    spreadsheets, and accounting tools.
                  </p>
                </div>
                <div className="border border-white/10 bg-[#090d16]/80 p-6 sm:p-7">
                  <span className="font-mono text-xs text-rose-400">02 · LATENCY & ERRORS</span>
                  <h3 className="mt-4 font-display text-xl text-white">Fragmented Data Records</h3>
                  <p className="mt-3 text-xs leading-6 text-[#9eacb9]">
                    Delayed responses let high-intent leads go cold, while field mismatches corrupt
                    customer history across systems.
                  </p>
                </div>
                <div className="border border-white/10 bg-[#090d16]/80 p-6 sm:p-7">
                  <span className="font-mono text-xs text-[#7dd3fc]">03 · ZERO VISIBILITY</span>
                  <h3 className="mt-4 font-display text-xl text-white">
                    Silent Pipeline Breakdowns
                  </h3>
                  <p className="mt-3 text-xs leading-6 text-[#9eacb9]">
                    When an unmonitored integration token expires or a third-party webhook changes
                    schema, work simply stops unnoticed.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </Translate>

        {/* 2 & 3. What Kavolith Automation Does & Engineering Approach */}
        <Translate>
          <section className="border-b border-border bg-[#090d16]/90 py-16 sm:py-20 lg:py-24">
            <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
              <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-[#7dd3fc]">
                    Our Engineering Approach
                  </p>
                  <h2 className="mt-4 font-display text-3xl leading-tight tracking-[-0.03em] text-white sm:text-4xl">
                    We treat business workflows as software infrastructure.
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-[#b2afbd]">
                    Rather than stringing together brittle point-to-point scripts, Kavolith
                    Automation engineers state-managed circuits with verified schemas, error
                    fallback strategies, and continuous telemetry.
                  </p>

                  <ul className="mt-8 space-y-4 text-sm text-[#9eacb9]">
                    <li className="flex items-start gap-3">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-[#7dd3fc]" />
                      <span>
                        <strong>Preserve working tools:</strong> Connect your existing CRM,
                        database, and ERP systems via direct APIs and webhooks without forced
                        platform migrations.
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-[#7dd3fc]" />
                      <span>
                        <strong>Edge schema validation:</strong> Enforce strict payload typing
                        before records touch downstream databases or third-party endpoints.
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-[#7dd3fc]" />
                      <span>
                        <strong>Automated retry with dead-letter queue:</strong> Isolate transient
                        network failures and queue exceptions for supervisor review.
                      </span>
                    </li>
                  </ul>
                </div>

                <div className="border border-white/15 bg-[#0a1120]/80 p-7 sm:p-9 shadow-lg">
                  <h3 className="font-display text-lg text-white">
                    Architecture Patterns We Design
                  </h3>
                  <div className="mt-6 space-y-5 divide-y divide-white/10">
                    <div className="pt-4 first:pt-0">
                      <span className="font-mono text-xs text-[#38bdf8]">
                        IDEMPOTENT EXECUTION DESIGN
                      </span>
                      <p className="mt-1 text-xs text-[#b2afbd]">
                        Patterns engineered to recognize and deduplicate repeat webhook events,
                        helping protect against duplicate actions or re-billing.
                      </p>
                    </div>
                    <div className="pt-4">
                      <span className="font-mono text-xs text-[#7dd3fc]">
                        CRYPTOGRAPHIC PAYLOAD VERIFICATION
                      </span>
                      <p className="mt-1 text-xs text-[#b2afbd]">
                        Capability to enforce HMAC SHA-256 signature checks on inbound webhooks
                        before dispatching events to internal queues.
                      </p>
                    </div>
                    <div className="pt-4">
                      <span className="font-mono text-xs text-white/70">
                        HUMAN-IN-THE-LOOP REVIEW GATES
                      </span>
                      <p className="mt-1 text-xs text-[#b2afbd]">
                        Configurable approval checkpoints where high-value transactions, draft
                        contracts, or anomalous payloads pause for team sign-off.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </Translate>

        {/* 4. Workflow Architecture Demonstration */}
        <Translate>
          <section
            id="architecture"
            className="scroll-mt-24 border-b border-border bg-[#0a1120]/90 py-16 sm:py-20 lg:py-24"
          >
            <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
              {/* Prominent Demonstration Notice */}
              <div className="mb-8 rounded border border-[#38bdf8]/40 bg-[#38bdf8]/10 px-5 py-4 sm:px-6">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                  <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#7dd3fc]">
                    ILLUSTRATIVE WORKFLOW SIMULATION — SAMPLE DATA
                  </span>
                  <span className="font-mono text-[10px] text-white/60">
                    Demonstration model · no live systems connected
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#b2afbd]">
                  This interactive component demonstrates the flow of an engineered multi-stage
                  pipeline. The stage transitions, sample payloads, validation statuses, connector
                  names, and latency figures shown below are simulated demonstration data. This
                  component does not execute live integrations, validate real payloads, or display
                  live infrastructure telemetry.
                </p>
              </div>

              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <Workflow className="h-4 w-4 text-[#7dd3fc]" />
                    <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#7dd3fc]">
                      Simulated Event Pipeline
                    </span>
                  </div>
                  <h2 className="mt-3 font-display text-3xl leading-tight text-white sm:text-4xl">
                    Multi-System Event Flow Demonstration
                  </h2>
                </div>

                {/* Pipeline Controls: Play, Pause, Replay, Steppers */}
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsRunning(!isRunning)}
                    className="inline-flex items-center gap-2 rounded border border-white/15 bg-[#090d16] px-3.5 py-1.5 text-xs text-white/80 transition-colors hover:text-white"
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
                    className="inline-flex items-center gap-1.5 rounded border border-white/15 bg-[#090d16] px-3 py-1.5 text-xs text-white/80 transition-colors hover:text-white"
                  >
                    <RotateCcw className="h-3 w-3 text-[#7dd3fc]" />
                    Replay
                  </button>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => {
                        setIsRunning(false);
                        setActiveStep((prev) =>
                          prev === 0 ? PIPELINE_STAGES.length - 1 : prev - 1,
                        );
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
                        setActiveStep((prev) => (prev + 1) % PIPELINE_STAGES.length);
                      }}
                      aria-label="Next pipeline stage"
                      className="rounded border border-white/15 bg-[#090d16] p-1.5 text-white/60 hover:text-white"
                    >
                      <ChevronRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Step Selector Cards (Native Buttons for Accessible Navigation) */}
              <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {PIPELINE_STAGES.map((step, index) => {
                  const isActive = activeStep === index;
                  const isPassed = activeStep > index;
                  return (
                    <button
                      type="button"
                      key={step.stage}
                      aria-pressed={isActive}
                      onClick={() => {
                        setIsRunning(false);
                        setActiveStep(index);
                      }}
                      className={`w-full text-left cursor-pointer border p-5 transition-all duration-300 focus:outline-none focus:ring-1 focus:ring-[#38bdf8] ${
                        isActive
                          ? "border-[#38bdf8] bg-[#38bdf8]/15 shadow-[0_0_20px_rgba(56,189,248,0.2)] -translate-y-1"
                          : isPassed
                            ? "border-[#38bdf8]/40 bg-[#090d16]/70 opacity-90 hover:opacity-100"
                            : "border-white/10 bg-[#090d16]/40 opacity-60 hover:opacity-90"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-semibold text-[#38bdf8]">
                          STAGE · {step.stage}
                        </span>
                        <span className="font-mono text-[10px] text-white/50">
                          {step.latencyBenchmark}
                        </span>
                      </div>
                      <p className="mt-4 font-display text-base font-medium text-white">
                        {step.name}
                      </p>
                      <p className="mt-1 font-mono text-[10px] text-[#7dd3fc]">{step.protocol}</p>
                      <p className="mt-3 text-xs leading-5 text-[#9eacb9]">{step.detail}</p>
                    </button>
                  );
                })}
              </div>

              {/* Stage Payload & Verification Output Inspector */}
              <div className="mt-6 rounded border border-white/15 bg-[#090d16] p-5 sm:p-6 shadow-inner">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between border-b border-white/10 pb-3">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#7dd3fc]">
                    Simulated Telemetry: Stage {currentStep.stage} · {currentStep.name}
                  </span>
                  <span className="font-mono text-[10px] text-emerald-400 flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    {currentStep.schemaValidation} (Simulated)
                  </span>
                </div>
                <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <div className="font-mono text-xs text-[#9eacb9]">
                    <span className="text-white/40">Model Connector:</span>{" "}
                    {currentStep.targetConnector}
                  </div>
                  <div className="font-mono text-xs text-[#38bdf8] truncate max-w-xl">
                    <span className="text-white/40">Sample Payload:</span>{" "}
                    {currentStep.samplePayload}
                  </div>
                </div>
              </div>

              {/* Mandatory Governance Disclosure */}
              <p className="mt-4 text-[11px] text-white/50 italic">
                * Note: All latency figures (e.g. 12ms, 28ms) and payload values (such as
                domain_reputation or ledger_synced) are illustrative demonstration benchmarks. They
                reflect simulated targets rather than measured production results. Actual
                integration speeds depend on third-party API availability, payload size, and client
                infrastructure.
              </p>
            </div>
          </section>
        </Translate>

        {/* 5. Infrastructure Circuit in Normal Document Flow */}
        <Translate>
          <section className="border-b border-border bg-[#090d16] py-16 sm:py-20 lg:py-24">
            <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
              <div className="max-w-3xl">
                <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-[#7dd3fc]">
                  End-to-End Infrastructure
                </p>
                <h2 className="mt-4 font-display text-3xl leading-tight tracking-[-0.03em] text-white sm:text-4xl">
                  Five interconnected stages of a resilient operational circuit.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#b2afbd]">
                  A complete automation architecture connects intake, processing, storage, alerting,
                  and exception routing into one cohesive flow.
                </p>
              </div>

              <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                {INFRASTRUCTURE_NODES.map((node) => (
                  <div
                    key={node.number}
                    className="border border-white/10 bg-[#0a1120]/70 p-5 sm:p-6 transition-colors hover:border-[#38bdf8]/40"
                  >
                    <span className="font-mono text-xs tracking-[0.14em] text-[#38bdf8]">
                      {node.number}
                    </span>
                    <h3 className="mt-3 font-display text-base font-medium text-white">
                      {node.title}
                    </h3>
                    <p className="mt-2 text-xs leading-5 text-[#9eacb9]">{node.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </Translate>

        {/* 6. Reliability & Integration Capabilities */}
        <Translate>
          <section className="border-b border-border bg-[#0a1120]/70 py-16 sm:py-20 lg:py-24">
            <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
              <div className="max-w-3xl">
                <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-[#7dd3fc]">
                  Engineering Capabilities
                </p>
                <h2 className="mt-4 font-display text-3xl leading-tight tracking-[-0.03em] text-white sm:text-4xl">
                  Engineering controls designed for operational resilience.
                </h2>
              </div>

              <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <div className="border border-white/10 bg-[#090d16] p-6 sm:p-7">
                  <Zap className="h-6 w-6 text-[#38bdf8]" />
                  <h3 className="mt-4 font-display text-lg text-white">
                    API & Webhook Architecture
                  </h3>
                  <p className="mt-2 text-xs leading-6 text-[#9eacb9]">
                    Architectural capability to coordinate REST, GraphQL, and event-stream
                    connections across internal and external tools.
                  </p>
                </div>
                <div className="border border-white/10 bg-[#090d16] p-6 sm:p-7">
                  <ShieldCheck className="h-6 w-6 text-emerald-400" />
                  <h3 className="mt-4 font-display text-lg text-white">
                    Dead-Letter Isolation Patterns
                  </h3>
                  <p className="mt-2 text-xs leading-6 text-[#9eacb9]">
                    Engineering patterns that catch failed requests, store error diagnostics, and
                    support controlled replay after remediation.
                  </p>
                </div>
                <div className="border border-white/10 bg-[#090d16] p-6 sm:p-7">
                  <Check className="h-6 w-6 text-[#7dd3fc]" />
                  <h3 className="mt-4 font-display text-lg text-white">
                    Multi-System Data Alignment
                  </h3>
                  <p className="mt-2 text-xs leading-6 text-[#9eacb9]">
                    Structured synchronization designs across CRMs, relational databases, cloud
                    spreadsheets, and custom software records.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </Translate>

        {/* 7. Consultation CTA */}
        <Translate>
          <section className="bg-[#090d16] py-16 sm:py-20 lg:py-24">
            <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
              <div className="border border-[#38bdf8]/30 bg-[#0a1120]/90 p-8 sm:p-12 lg:p-16">
                <div className="max-w-3xl">
                  <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-[#7dd3fc]">
                    Begin the Engineering Conversation
                  </p>
                  <h2 className="mt-4 font-display text-3xl leading-tight tracking-[-0.03em] text-white sm:text-4xl">
                    Bring us your disconnected workflows and manual bottlenecks.
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-[#b2afbd]">
                    We’ll review your systems, audit interface endpoints, and identify where
                    resilient automations will deliver the highest operational return.
                  </p>

                  <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
                    <a
                      href={CONSULTATION_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-12 items-center justify-center gap-3 rounded-lg bg-accent px-6 text-sm font-semibold text-accent-foreground transition-opacity hover:opacity-90"
                    >
                      Book an automation consultation{" "}
                      <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                    </a>
                    <a
                      href="/#contact"
                      className="inline-flex min-h-12 items-center justify-center gap-3 rounded-lg border border-border px-6 text-sm text-foreground transition-colors hover:border-accent/50 hover:text-accent"
                    >
                      Submit enquiry on homepage{" "}
                      <ArrowRight aria-hidden="true" className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </Translate>
      </main>

      {/* Shared Footer */}
      <SiteFooter />
    </div>
  );
}

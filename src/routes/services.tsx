import { createFileRoute } from "@tanstack/react-router";
import { useState, useCallback } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  ShieldCheck,
} from "lucide-react";
import { SiteNav, CONSULTATION_URL } from "@/components/site/site-nav";
import { SiteFooter } from "@/components/site/site-footer";
import { ContinuousNeuralAtmosphere } from "@/components/site/continuous-neural-atmosphere";
import { OrbitalServiceSelector } from "@/components/site/orbital-service-selector";
import {
  useAutonomousRunner,
  useInViewportReveal,
  AutonomousControlBar,
} from "@/components/site/autonomous-engine";
import { Translate } from "@/i18n";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      {
        title: "Services | Kavolith Group — Engineered Business Intelligence & Enterprise Systems",
      },
      {
        name: "description",
        content:
          "Explore Kavolith Group's four specialized service divisions: Business Architecture, Workflow Automation, Enterprise AI Workforce, and CogniLeads Revenue Intelligence.",
      },
      {
        property: "og:title",
        content: "Services | Kavolith Group — Engineered Business Intelligence",
      },
      {
        property: "og:description",
        content:
          "Four interconnected divisions engineered to eliminate silos and scale corporate operations with clarity and control.",
      },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <Translate>
      <div className="relative min-h-screen text-foreground selection:bg-[#5EEAD4]/20 selection:text-[#5EEAD4]">
        {/* Responsive Full-Viewport Neural Atmosphere */}
        <ContinuousNeuralAtmosphere variant="concept" />

        {/* Global Navigation */}
        <SiteNav />

        <main id="main-content" className="relative z-10">
          {/* Scene 1: Opening Editorial Hero */}
          <ServicesHero />

          {/* Scene 2: Interactive Orbital Service Selector */}
          <OrbitalServiceSelector />

          {/* Scene 3: Division 01 — Kavolith (Business Transformation) */}
          <Division01Kavolith />

          {/* Scene 4: Division 02 — Kavolith Automation (Workflow & APIs) */}
          <Division02Automation />

          {/* Scene 5: Division 03 — Kavolith Intelligence (AI Workforce) */}
          <Division03Intelligence />

          {/* Scene 6: Division 04 — CogniLeads OS (Revenue Intelligence) */}
          <Division04CogniLeads />

          {/* Scene 7: Cross-Division Integration Matrix */}
          <CrossDivisionMatrix />

          {/* Scene 8: Architecture Blueprint Consultation CTA */}
          <ServicesConsultationCTA />
        </main>

        {/* Global Route-Aware Footer */}
        <SiteFooter />
      </div>
    </Translate>
  );
}

/* =========================================================================
   SCENE 1: OPENING EDITORIAL HERO
   ========================================================================= */
function ServicesHero() {
  return (
    <section className="relative isolate overflow-hidden border-b border-white/10 py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Accessible Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex items-center gap-2 text-xs text-slate-400"
        >
          <a href="/" className="hover:text-white transition-colors">
            Home
          </a>
          <span className="text-slate-600">/</span>
          <span className="text-[#5EEAD4] font-medium">Services</span>
        </nav>

        {/* Tagline */}
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.28em] text-[#5EEAD4]">
          SYSTEMS ARCHITECTURE · 4 SPECIALIZED DIVISIONS
        </p>

        {/* Main Headline */}
        <h1 className="mt-4 max-w-4xl font-display text-4xl leading-[1.08] tracking-[-0.035em] text-white sm:text-5xl lg:text-6xl">
          Business systems, <span className="text-[#5EEAD4]">engineered</span> to work together.
        </h1>

        {/* Supporting Copy */}
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
          We connect business transformation, automation, AI workforce and revenue intelligence into
          systems that help organisations operate with greater clarity and control.
        </p>

        {/* Action Controls */}
        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
          <a
            href="#showcase-kavolith"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#5EEAD4] px-6 text-sm font-semibold text-slate-950 transition-opacity hover:opacity-90 cursor-pointer"
          >
            <span>Explore Service Divisions</span>
            <ArrowDown className="h-4 w-4" />
          </a>
          <a
            href={CONSULTATION_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/5 px-6 text-sm font-semibold text-white transition-colors hover:bg-white/15 cursor-pointer"
          >
            <span>Schedule Consultation</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   SCENE 3: DIVISION 01 — KAVOLITH (TRANSFORMATION & ARCHITECTURE)
   ========================================================================= */
function Division01Kavolith() {
  const [activeLayer, setActiveLayer] = useState(0);
  const advanceLayer = useCallback(() => {
    setActiveLayer((prev) => (prev + 1) % 3);
  }, []);
  const runner = useAutonomousRunner({
    intervalMs: 3800,
    onTick: advanceLayer,
    autoStart: true,
    threshold: 0.12,
  });

  const layers = [
    {
      title: "LAYER 01 · DATA & INFORMATION SPINE",
      desc: "Unifies fragmented customer databases, ERP tables, and document repositories into an authoritative, single-source data schema.",
      specs: [
        "Normalized JSON Schemas",
        "Bi-directional ERP Bridges",
        "Zero-Latency Message Queues",
      ],
    },
    {
      title: "LAYER 02 · PROCESS & WORKFLOW COORDINATION",
      desc: "Coordinates multi-departmental handoffs through event-driven webhooks, eliminating manual status checks and spreadsheet syncs.",
      specs: [
        "Deterministic State Machine",
        "Automated Handover Routing",
        "Dead-Letter Exception Triage",
      ],
    },
    {
      title: "LAYER 03 · EXECUTIVE COMMAND & GOVERNANCE",
      desc: "Delivers real-time operational telemetry and policy sign-off gates directly to executive decision-makers.",
      specs: ["Live Capacity HUDs", "Mandatory Sign-off Gates", "Immutable Audit Logging"],
    },
  ];

  return (
    <section id="showcase-kavolith" className="border-t border-white/10 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left Column: Editorial Positioning */}
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#A78BFA]/30 bg-[#A78BFA]/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#A78BFA]">
              <span className="h-2 w-2 rounded-full bg-[#A78BFA] animate-pulse" />
              DIVISION 01 · BUSINESS DEVELOPMENT & TRANSFORMATION
            </span>

            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Transform fragmented silos into a unified operational spine.
            </h2>

            <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-300 sm:text-base">
              <p>
                <strong className="text-white">The Problem:</strong> As businesses scale,
                departments naturally adopt specialized software—creating isolated data islands,
                double-handling of records, and opaque operational blind spots for executive
                leadership.
              </p>
              <p>
                <strong className="text-white">The Solution:</strong> Kavolith architects a cohesive
                corporate operational spine. We re-engineer foundational topologies, eliminate
                manual handoffs, and align technology directly to high-margin revenue goals.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4 border-t border-white/10 pt-6">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-slate-400">
                  Core Capabilities
                </p>
                <ul className="mt-2 space-y-1.5 text-xs text-slate-200">
                  <li className="flex items-center gap-1.5">
                    <Check className="h-3.5 w-3.5 text-[#A78BFA]" /> System Topology Design
                  </li>
                  <li className="flex items-center gap-1.5">
                    <Check className="h-3.5 w-3.5 text-[#A78BFA]" /> Process Re-engineering
                  </li>
                  <li className="flex items-center gap-1.5">
                    <Check className="h-3.5 w-3.5 text-[#A78BFA]" /> Cross-System Governance
                  </li>
                </ul>
              </div>
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-slate-400">
                  Operational Controls
                </p>
                <ul className="mt-2 space-y-1.5 text-xs text-slate-200">
                  <li className="flex items-center gap-1.5">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#A78BFA]" /> Executive Sign-Off Gates
                  </li>
                  <li className="flex items-center gap-1.5">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#A78BFA]" /> Immutable Audit Trails
                  </li>
                  <li className="flex items-center gap-1.5">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#A78BFA]" /> Staged Milestone Releases
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="/kavolith"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#A78BFA] px-6 text-xs font-semibold text-slate-950 transition-opacity hover:opacity-90 cursor-pointer"
              >
                <span>Visit Kavolith Division</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={CONSULTATION_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/5 px-6 text-xs font-semibold text-white transition-colors hover:bg-white/15 cursor-pointer"
              >
                <span>Request Transformation Assessment</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Architecture Viewer */}
          <div ref={runner.containerRef} className="lg:col-span-6">
            <div className="rounded-2xl border border-white/15 bg-gradient-to-b from-[#0f172a]/95 to-[#090d16]/98 p-6 shadow-2xl">
              {/* Simulation Banner + Autonomous Control */}
              <div
                role="note"
                aria-label="Simulation disclosure"
                className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#A78BFA]/30 bg-[#A78BFA]/10 px-3 py-2 text-[10px] font-mono text-[#A78BFA]"
              >
                <span className="font-semibold uppercase tracking-wider">
                  ILLUSTRATIVE ARCHITECTURE VIEWER — SAMPLE TOPOLOGY
                </span>
                <AutonomousControlBar runner={runner} accent="violet" compact label="Layers" />
              </div>

              {/* Layer Stepper Tabs */}
              <div className="flex flex-col gap-2 sm:flex-row">
                {layers.map((l, idx) => {
                  const isActive = idx === activeLayer;
                  return (
                    <button
                      key={l.title}
                      type="button"
                      onClick={() => setActiveLayer(idx)}
                      className={`flex-1 rounded-lg border p-3 text-left transition-all cursor-pointer ${
                        isActive
                          ? "border-[#A78BFA] bg-[#A78BFA]/15 text-white"
                          : "border-white/10 bg-black/30 text-slate-400 hover:border-white/20 hover:text-white"
                      }`}
                    >
                      <div className="font-mono text-[9px] uppercase tracking-wider text-[#A78BFA]">
                        0{idx + 1}
                      </div>
                      <div className="font-display text-xs font-semibold">
                        {idx === 0 ? "Data Spine" : idx === 1 ? "Coordination" : "Governance"}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Active Layer Details */}
              <div
                key={`d1-layer-${activeLayer}`}
                className="kv-panel-enter mt-5 rounded-xl border border-white/10 bg-black/40 p-5"
              >
                <div className="font-mono text-xs font-semibold text-[#A78BFA]">
                  {layers[activeLayer].title}
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">
                  {layers[activeLayer].desc}
                </p>

                <div className="mt-4 space-y-1.5 border-t border-white/10 pt-3">
                  <div className="font-mono text-[10px] uppercase text-slate-400">
                    Architecture Components:
                  </div>
                  {layers[activeLayer].specs.map((s) => (
                    <div key={s} className="flex items-center gap-2 text-xs text-slate-200">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#A78BFA]" />
                      <span>{s}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* System Metric Footnote */}
              <p className="mt-4 text-[10px] text-slate-500 font-mono text-center">
                Interactive demonstration: demonstrates how modular architecture layers decouple
                operational dependencies.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   SCENE 4: DIVISION 02 — KAVOLITH AUTOMATION (WORKFLOW & APIS)
   ========================================================================= */
function Division02Automation() {
  const [activeStage, setActiveStage] = useState(0);
  const advanceStage = useCallback(() => {
    setActiveStage((prev) => (prev + 1) % 4);
  }, []);
  const runner = useAutonomousRunner({
    intervalMs: 3400,
    onTick: advanceStage,
    autoStart: true,
    threshold: 0.12,
  });

  const stages = [
    {
      num: "01",
      title: "Inbound Webhook Ingestion",
      latency: "14ms",
      desc: "Captures high-volume JSON payloads with cryptographic HMAC validation and instant acknowledgment.",
      samplePayload:
        '{\n  "event": "customer.order_placed",\n  "id": "evt_9918",\n  "status": "ingested"\n}',
    },
    {
      num: "02",
      title: "Schema Validation & Sanitization",
      latency: "22ms",
      desc: "Validates all incoming fields against strict Pydantic/Zod enterprise schemas, filtering corrupt payloads.",
      samplePayload:
        '{\n  "schema": "OrderV3",\n  "validation": "PASSED",\n  "sanitized_fields": 14\n}',
    },
    {
      num: "03",
      title: "Multi-Platform State Orchestration",
      latency: "68ms",
      desc: "Atomically dispatches transactional mutations across CRM, ERP, and payment databases with idempotency keys.",
      samplePayload:
        '{\n  "crm_sync": "OK",\n  "erp_invoice": "INV-2026-881",\n  "idempotency": "LOCKED"\n}',
    },
    {
      num: "04",
      title: "Delivery & State Sync",
      latency: "18ms",
      desc: "Confirms bi-directional state synchronization and emits audit receipts to monitoring pipelines.",
      samplePayload:
        '{\n  "delivered_at": "2026-11-19T06:00:00Z",\n  "sync_latency_total": "122ms"\n}',
    },
  ];

  return (
    <section
      id="showcase-automation"
      className="border-t border-white/10 py-20 lg:py-28 bg-[#090d16]/30"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left Column: Editorial Positioning */}
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#5EEAD4]/30 bg-[#5EEAD4]/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#5EEAD4]">
              <span className="h-2 w-2 rounded-full bg-[#5EEAD4] animate-pulse" />
              DIVISION 02 · WORKFLOW AUTOMATION & API INTEGRATION
            </span>

            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Hardened API pipelines that never drop a transaction.
            </h2>

            <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-300 sm:text-base">
              <p>
                <strong className="text-white">The Problem:</strong> Low-code scripts and fragile
                webhook tools fail silently when APIs update or schemas change—leaving invoices
                lost, orders out of sync, and technical teams scrambling to fix broken zaps.
              </p>
              <p>
                <strong className="text-white">The Solution:</strong> Kavolith Automation builds
                production-grade integration infrastructure. We implement idempotency keys,
                automated schema verification, dead-letter retry queues, and real-time
                observability.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="/kavolith-automation"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#5EEAD4] px-6 text-xs font-semibold text-slate-950 transition-opacity hover:opacity-90 cursor-pointer"
              >
                <span>Visit Kavolith Automation Division</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={CONSULTATION_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/5 px-6 text-xs font-semibold text-white transition-colors hover:bg-white/15 cursor-pointer"
              >
                <span>Schedule Integration Audit</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Pipeline Simulation */}
          <div ref={runner.containerRef} className="lg:col-span-6">
            <div className="rounded-2xl border border-white/15 bg-gradient-to-b from-[#0f172a]/95 to-[#090d16]/98 p-6 shadow-2xl">
              {/* Simulation Banner + Autonomous Control */}
              <div
                role="note"
                aria-label="Simulation disclosure"
                className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#5EEAD4]/30 bg-[#5EEAD4]/10 px-3 py-2 text-[10px] font-mono text-[#5EEAD4]"
              >
                <span className="font-semibold uppercase tracking-wider">
                  ILLUSTRATIVE WORKFLOW SIMULATION — SAMPLE DATA
                </span>
                <AutonomousControlBar runner={runner} accent="teal" compact label="Pipeline" />
              </div>

              {/* Stage Stepper Buttons */}
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {stages.map((st, idx) => {
                  const isActive = idx === activeStage;
                  return (
                    <button
                      key={st.num}
                      type="button"
                      onClick={() => setActiveStage(idx)}
                      className={`rounded-lg border p-2.5 text-left transition-all cursor-pointer ${
                        isActive
                          ? "border-[#5EEAD4] bg-[#5EEAD4]/15 text-white"
                          : "border-white/10 bg-black/30 text-slate-400 hover:border-white/20 hover:text-white"
                      }`}
                    >
                      <div className="flex items-center justify-between font-mono text-[9px]">
                        <span className="text-[#5EEAD4]">{st.num}</span>
                        <span className="text-slate-500">{st.latency}</span>
                      </div>
                      <div className="mt-1 font-display text-[11px] font-semibold truncate">
                        {st.title.split(" ")[0]}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Stage Description & JSON Payload Inspector */}
              <div
                key={`d2-stage-${activeStage}`}
                className="kv-panel-enter mt-5 rounded-xl border border-white/10 bg-black/60 p-4"
              >
                <div className="flex items-center justify-between border-b border-white/10 pb-2">
                  <span className="font-mono text-xs font-semibold text-[#5EEAD4]">
                    STAGE {stages[activeStage].num}: {stages[activeStage].title}
                  </span>
                  <span className="font-mono text-[10px] text-slate-400">
                    LATENCY: {stages[activeStage].latency}
                  </span>
                </div>
                <p className="mt-2 text-xs text-slate-300">{stages[activeStage].desc}</p>

                <div className="mt-3">
                  <div className="font-mono text-[9px] uppercase tracking-wider text-slate-400">
                    Simulated Payload Telemetry
                  </div>
                  <pre className="mt-1 overflow-x-auto rounded border border-white/5 bg-black/80 p-2.5 font-mono text-[11px] text-[#5EEAD4]">
                    {stages[activeStage].samplePayload}
                  </pre>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between text-[10px] text-slate-500 font-mono">
                <span>Deterministic local test state</span>
                <span>Idempotency: Guaranteed</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   SCENE 5: DIVISION 03 — KAVOLITH INTELLIGENCE (ENTERPRISE AI WORKFORCE)
   ========================================================================= */
function Division03Intelligence() {
  const [selectedRole, setSelectedRole] = useState(0);
  const [approved, setApproved] = useState(false);

  const roles = [
    {
      title: "AI Business Receptionist",
      focus: "Inbound Voice & Omnichannel Qualification",
      trace: [
        "Inbound voice intent classified: Enterprise consultation requested",
        "Caller verified against CRM directory: New executive prospect",
        "Context grounded via corporate knowledge base",
        "Action prepared: Calendar routing invitation staged",
      ],
      gate: "High-priority routing requires mandatory manager notification",
    },
    {
      title: "AI Compliance & Policy Assistant",
      focus: "Document Ingestion & Contract Clause Verification",
      trace: [
        "Document ingested: MSA Agreement Draft (42 pages)",
        "Clauses extracted and evaluated against enterprise legal policy",
        "2 non-standard indemnification liabilities flagged",
        "Action prepared: Redlined review packet compiled",
      ],
      gate: "Mandatory human sign-off required prior to client dispatch",
    },
  ];

  return (
    <section id="showcase-intelligence" className="border-t border-white/10 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left Column: Editorial Positioning */}
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#38bdf8]/30 bg-[#38bdf8]/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#38bdf8]">
              <span className="h-2 w-2 rounded-full bg-[#38bdf8] animate-pulse" />
              DIVISION 03 · ENTERPRISE AI WORKFORCE
            </span>

            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Deterministic AI employees with human escalation gates.
            </h2>

            <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-300 sm:text-base">
              <p>
                <strong className="text-white">The Problem:</strong> Generic AI chatbots
                hallucinate, lack operational context, and introduce liability when interacting with
                high-value clients or sensitive enterprise workflows.
              </p>
              <p>
                <strong className="text-white">The Solution:</strong> Kavolith Intelligence
                engineers bounded, deterministic digital employees. Grounded in enterprise
                knowledge, they execute repetitive cognitive tasks 24/7 while enforcing mandatory
                human-in-the-loop review for high-liability decisions.
              </p>
            </div>

            <div className="mt-8 flex items-center gap-4">
              <a
                href={CONSULTATION_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#38bdf8] px-6 text-xs font-semibold text-slate-950 transition-opacity hover:opacity-90 cursor-pointer"
              >
                <span>Schedule AI Workforce Briefing</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Right Column: Interactive AI Workforce Demonstration */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-white/15 bg-gradient-to-b from-[#0f172a]/95 to-[#090d16]/98 p-6 shadow-2xl">
              {/* Simulation Banner */}
              <div
                role="note"
                aria-label="Simulation disclosure"
                className="mb-4 flex items-center justify-between rounded-lg border border-[#38bdf8]/30 bg-[#38bdf8]/10 px-3 py-2 text-[10px] font-mono text-[#38bdf8]"
              >
                <span className="font-semibold uppercase tracking-wider">
                  ILLUSTRATIVE AGENT TRACE — SAMPLE DATA
                </span>
                <span className="text-slate-400">AGENT STATE MACHINE</span>
              </div>

              {/* Role Selectors */}
              <div className="flex gap-2">
                {roles.map((r, idx) => {
                  const isActive = idx === selectedRole;
                  return (
                    <button
                      key={r.title}
                      type="button"
                      onClick={() => {
                        setSelectedRole(idx);
                        setApproved(false);
                      }}
                      className={`flex-1 rounded-lg border p-2.5 text-left transition-all cursor-pointer ${
                        isActive
                          ? "border-[#38bdf8] bg-[#38bdf8]/15 text-white"
                          : "border-white/10 bg-black/30 text-slate-400 hover:border-white/20 hover:text-white"
                      }`}
                    >
                      <div className="font-mono text-[9px] uppercase text-[#38bdf8]">
                        Role 0{idx + 1}
                      </div>
                      <div className="font-display text-xs font-semibold">{r.title}</div>
                    </button>
                  );
                })}
              </div>

              {/* Execution Trace */}
              <div className="mt-5 rounded-xl border border-white/10 bg-black/50 p-4">
                <div className="font-mono text-xs font-semibold text-[#38bdf8]">
                  {roles[selectedRole].focus}
                </div>
                <div className="mt-3 space-y-2">
                  {roles[selectedRole].trace.map((step, i) => (
                    <div key={step} className="flex items-start gap-2 text-xs text-slate-300">
                      <span className="font-mono text-[#38bdf8] text-[10px] mt-0.5">0{i + 1}</span>
                      <span>{step}</span>
                    </div>
                  ))}
                </div>

                {/* Human Review Gate */}
                <div className="mt-5 rounded-lg border border-amber-500/30 bg-amber-500/10 p-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] font-semibold text-amber-400 uppercase">
                      MANDATORY HUMAN GATE: {approved ? "RESOLVED" : "PENDING AUTHORIZATION"}
                    </span>
                    {!approved ? (
                      <button
                        type="button"
                        onClick={() => setApproved(true)}
                        className="rounded bg-amber-400 px-2.5 py-1 text-[10px] font-semibold text-slate-950 transition-opacity hover:opacity-90 cursor-pointer"
                      >
                        Simulate Approval
                      </button>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[10px] text-[#5EEAD4] font-mono">
                        <CheckCircle2 className="h-3 w-3" /> Approved by Manager
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-[11px] text-slate-300">{roles[selectedRole].gate}</p>
                </div>
              </div>

              <p className="mt-3 text-[10px] text-slate-500 font-mono text-center">
                Interactive demonstration: illustrates strict enterprise bounding and escalation
                logic.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   SCENE 6: DIVISION 04 — COGNILEADS OS (AI REVENUE INTELLIGENCE)
   ========================================================================= */
function Division04CogniLeads() {
  const [signalStage, setSignalStage] = useState(0);
  const advanceSignal = useCallback(() => {
    setSignalStage((prev) => (prev + 1) % 4);
  }, []);
  const runner = useAutonomousRunner({
    intervalMs: 3600,
    onTick: advanceSignal,
    autoStart: true,
    threshold: 0.12,
  });

  const signalPhases = [
    {
      name: "Signal Ingestion",
      desc: "Multi-channel capture from forms, webhooks, and phone enquiries.",
    },
    {
      name: "Context Enrichment",
      desc: "Automated firmographic and technographic data appending.",
    },
    { name: "Intent Scoring", desc: "Urgency evaluation and qualification classification." },
    {
      name: "Calendar Routing",
      desc: "Instant calendar booking routing to assigned account executives.",
    },
  ];

  return (
    <section
      id="showcase-cognileads"
      className="border-t border-white/10 py-20 lg:py-28 bg-[#090d16]/30"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left Column: Editorial Positioning */}
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#818cf8]/30 bg-[#818cf8]/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#818cf8]">
              <span className="h-2 w-2 rounded-full bg-[#818cf8] animate-pulse" />
              DIVISION 04 · AI REVENUE INTELLIGENCE
            </span>

            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Turn high-intent signals into scheduled consultations.
            </h2>

            <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-300 sm:text-base">
              <p>
                <strong className="text-white">The Problem:</strong> When high-value inbound
                prospects request information, response delays of even 30 minutes cause conversion
                rates to plummet by up to 80%.
              </p>
              <p>
                <strong className="text-white">The Solution:</strong> CogniLeads OS autonomously
                ingests buyer signals, enriches company context in real time, scores buyer urgency,
                and schedules meetings directly onto the appropriate executive's calendar.
              </p>
            </div>

            <div className="mt-8 flex items-center gap-4">
              <a
                href={CONSULTATION_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#818cf8] px-6 text-xs font-semibold text-slate-950 transition-opacity hover:opacity-90 cursor-pointer"
              >
                <span>Request CogniLeads OS Demonstration</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Telemetry Console */}
          <div ref={runner.containerRef} className="lg:col-span-6">
            <div className="rounded-2xl border border-white/15 bg-gradient-to-b from-[#0f172a]/95 to-[#090d16]/98 p-6 shadow-2xl">
              {/* Simulation Banner */}
              <div
                role="note"
                aria-label="Simulation disclosure"
                className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#818cf8]/30 bg-[#818cf8]/10 px-3 py-2 text-[10px] font-mono text-[#818cf8]"
              >
                <span className="font-semibold uppercase tracking-wider">
                  ILLUSTRATIVE TELEMETRY CONSOLE — SAMPLE DATA
                </span>
                <AutonomousControlBar runner={runner} accent="violet" compact label="Telemetry" />
              </div>

              {/* Signal Stage Buttons */}
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {signalPhases.map((phase, idx) => {
                  const isActive = idx === signalStage;
                  return (
                    <button
                      key={phase.name}
                      type="button"
                      onClick={() => setSignalStage(idx)}
                      className={`rounded-lg border p-2.5 text-left transition-all cursor-pointer ${
                        isActive
                          ? "border-[#818cf8] bg-[#818cf8]/15 text-white"
                          : "border-white/10 bg-black/30 text-slate-400 hover:border-white/20 hover:text-white"
                      }`}
                    >
                      <div className="font-mono text-[9px] text-[#818cf8]">PHASE 0{idx + 1}</div>
                      <div className="font-display text-[11px] font-semibold truncate mt-0.5">
                        {phase.name.split(" ")[0]}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Active Signal Terminal Viewer */}
              <div
                key={`d4-sig-${signalStage}`}
                className="kv-panel-enter mt-5 rounded-xl border border-white/10 bg-black/60 p-4"
              >
                <div className="flex items-center justify-between border-b border-white/10 pb-2">
                  <span className="font-mono text-xs font-semibold text-[#818cf8]">
                    PHASE 0{signalStage + 1}: {signalPhases[signalStage].name}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSignalStage((signalStage + 1) % signalPhases.length)}
                    className="font-mono text-[10px] text-[#5EEAD4] hover:underline cursor-pointer"
                  >
                    Next Stage →
                  </button>
                </div>
                <p className="mt-2 text-xs text-slate-300">{signalPhases[signalStage].desc}</p>

                <div className="mt-3">
                  <div className="font-mono text-[9px] uppercase tracking-wider text-slate-400">
                    Live Signal Payload (JSON)
                  </div>
                  <pre className="mt-1 overflow-x-auto rounded border border-white/5 bg-black/80 p-2.5 font-mono text-[11px] text-[#818cf8]">
                    {signalStage === 0 &&
                      '{\n  "signal_source": "web_lead",\n  "company": "Apex Logistics Group",\n  "status": "INGESTED"\n}'}
                    {signalStage === 1 &&
                      '{\n  "employees": 450,\n  "industry": "Supply Chain",\n  "tech_stack": ["SAP", "Salesforce"]\n}'}
                    {signalStage === 2 &&
                      '{\n  "intent_score": 0.94,\n  "urgency": "HIGH",\n  "routing_tier": "Executive Consultation"\n}'}
                    {signalStage === 3 &&
                      '{\n  "calendar_route": "assigned",\n  "owner": "Director of Enterprise AI",\n  "status": "CONFIRMED"\n}'}
                  </pre>
                </div>
              </div>

              <p className="mt-3 text-[10px] text-slate-500 font-mono text-center">
                Interactive demonstration: simulates signal ingestion and real-time context
                enrichment.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   SCENE 7: CROSS-DIVISION ARCHITECTURE MATRIX
   ========================================================================= */
function CrossDivisionMatrix() {
  const { ref, hasEntered } = useInViewportReveal(0.15);
  const matrixCards = [
    {
      eyebrow: "01 · ARCHITECTURE",
      title: "Foundational Blueprint",
      desc: "Kavolith analyzes organizational bottlenecks and designs the corporate data spine.",
      border: "border-[#A78BFA]/30",
      bg: "from-[#A78BFA]/10",
      text: "text-[#A78BFA]",
    },
    {
      eyebrow: "02 · AUTOMATION",
      title: "Resilient Pipelines",
      desc: "Kavolith Automation implements the zero-data-loss API pipelines connecting disparate software.",
      border: "border-[#5EEAD4]/30",
      bg: "from-[#5EEAD4]/10",
      text: "text-[#5EEAD4]",
    },
    {
      eyebrow: "03 · INTELLIGENCE",
      title: "Autonomous Workforce",
      desc: "Kavolith Intelligence deploys bounded AI employees that execute high-volume tasks 24/7.",
      border: "border-[#38bdf8]/30",
      bg: "from-[#38bdf8]/10",
      text: "text-[#38bdf8]",
    },
    {
      eyebrow: "04 · COGNILEADS",
      title: "Revenue Acceleration",
      desc: "CogniLeads OS captures buyer intent signals and routes qualified meetings directly into calendars.",
      border: "border-[#818cf8]/30",
      bg: "from-[#818cf8]/10",
      text: "text-[#818cf8]",
    },
  ];

  return (
    <section ref={ref} className="border-t border-white/10 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="text-center">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.28em] text-[#5EEAD4]">
            CROSS-DIVISION FLYWHEEL · CONNECTED SYSTEMS
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
            How the Four Divisions Connect
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
            No single service operates in isolation. Each division reinforces the others to form an
            unbroken operational flywheel for the modern enterprise.
          </p>
        </div>

        <div className="kv-flip-3d-stage mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {matrixCards.map((card, idx) => (
            <div
              key={card.eyebrow}
              data-flipped={hasEntered ? "true" : "false"}
              style={{ ["--kv-flip-delay" as string]: `${idx * 110}ms` }}
              className={`kv-flip-3d-card rounded-xl border ${card.border} bg-gradient-to-b ${card.bg} to-transparent p-6`}
            >
              <div className={`font-mono text-xs font-bold ${card.text}`}>{card.eyebrow}</div>
              <h3 className="mt-2 font-display text-lg font-semibold text-white">{card.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">{card.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =========================================================================
   SCENE 8: CONSULTATION & ARCHITECTURE BLUEPRINT CTA
   ========================================================================= */
function ServicesConsultationCTA() {
  return (
    <section className="border-t border-white/10 bg-gradient-to-b from-[#090d16]/55 to-[#050811]/80 py-20 lg:py-28">
      <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#5EEAD4]/30 bg-[#5EEAD4]/10 px-3.5 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-[#5EEAD4]">
          SYSTEMS TRANSFORMATION CONSULTATION
        </span>

        <h2 className="mt-6 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
          Ready to engineer intelligence into your business?
        </h2>

        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
          Schedule a direct architecture consultation with our engineering team to evaluate your
          current software topology, identify integration bottlenecks, and review an actionable
          roadmap.
        </p>

        <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row sm:items-center">
          <a
            href={CONSULTATION_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#5EEAD4] px-8 text-sm font-semibold text-slate-950 transition-opacity hover:opacity-90 cursor-pointer shadow-[0_0_20px_rgba(94,234,212,0.3)]"
          >
            <span>Book an Architecture Consultation</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
          <a
            href="/#contact"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/5 px-8 text-sm font-semibold text-white transition-colors hover:bg-white/15 cursor-pointer"
          >
            <span>Submit Written Enquiry</span>
          </a>
        </div>

        <p className="mt-6 text-xs text-slate-500 font-mono">
          Google Calendar integration verified live · Inbound forms log locally awaiting external
          provider credentials
        </p>
      </div>
    </section>
  );
}

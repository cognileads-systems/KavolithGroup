import { createFileRoute } from "@tanstack/react-router";
import {
  Activity,
  AlertCircle,
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Bot,
  Brain,
  Building2,
  Calendar,
  Check,
  CheckCheck,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Compass,
  Copy,
  Cpu,
  Database,
  FileText,
  Filter,
  HelpCircle,
  Layers,
  Network,
  Pause,
  Play,
  Radar,
  RotateCcw,
  ShieldCheck,
  Sliders,
  Sparkles,
  Target,
  Terminal,
  TrendingUp,
  Users,
  Workflow,
  Zap,
} from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { ContinuousNeuralAtmosphere } from "@/components/site/continuous-neural-atmosphere";
import { PageHero } from "@/components/site/page-hero";
import { SiteNav, CONSULTATION_URL } from "@/components/site/site-nav";
import { SiteFooter } from "@/components/site/site-footer";
import { ScrollScrubScene, type ScrollSceneStep } from "@/components/site/scroll-scenes";
import {
  AutonomousControlBar,
  useAutonomousRunner,
  useInViewportReveal,
} from "@/components/site/autonomous-engine";
import { Translate } from "@/i18n";

export const Route = createFileRoute("/cognileads-os")({
  component: CogniLeadsOSPage,
  head: () => ({
    meta: [
      {
        title: "CogniLeads OS // Autonomous AI Revenue Intelligence & Intent Telemetry",
      },
      {
        name: "description",
        content:
          "CogniLeads transforms fragmented customer signals into structured intelligence, helping businesses identify high-value opportunities, prioritize leads, and make better revenue decisions.",
      },
      {
        property: "og:title",
        content: "CogniLeads OS // Autonomous AI Revenue Intelligence & Intent Telemetry",
      },
      {
        property: "og:description",
        content:
          "CogniLeads transforms fragmented customer signals into structured intelligence, helping businesses identify high-value opportunities, prioritize leads, and make better revenue decisions.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://kavolith.com/cognileads-os" },
      { property: "og:image", content: "https://kavolith.com/kavolith-og.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "CogniLeads OS // Autonomous AI Revenue Intelligence" },
      {
        name: "twitter:description",
        content:
          "Autonomous lead enrichment, intent classification, and multi-factor prioritization engineered for commercial revenue teams.",
      },
    ],
    links: [{ rel: "canonical", href: "https://kavolith.com/cognileads-os" }],
  }),
});

/* =========================================================================
   PINNED SCROLL STORYTELLING STEPS (6 STAGES)
   ========================================================================= */

const COGNILEADS_SCROLL_STEPS: ScrollSceneStep[] = [
  {
    id: "step-01-ingestion",
    eyebrow: "STAGE 01 · MULTI-SOURCE INTAKE",
    title: "Signals Ingested & Normalized in Real Time",
    body: "Inbound customer signals from consultation forms, email inboxes, webhooks, and CSV pipelines converge into a unified, authenticated event stream.",
  },
  {
    id: "step-02-enrichment",
    eyebrow: "STAGE 02 · CONTEXT ENRICHMENT",
    title: "Incomplete Inquiries Transformed into 360° Profiles",
    body: "Autonomous firmographic resolution verifies domain registry, employee scale, headquarters geography, and underlying software stack.",
  },
  {
    id: "step-03-intent",
    eyebrow: "STAGE 03 · SEMANTIC INTENT",
    title: "NLP Decodes Commercial Urgency & Requirement Scope",
    body: "Semantic intelligence models parse natural language submissions to isolate project urgency, service tiers, and technical integration requirements.",
  },
  {
    id: "step-04-qualification",
    eyebrow: "STAGE 04 · UDSC QUALIFICATION",
    title: "Deterministic Governance via the 4-Pillar Rubric",
    body: "Every prospect is scored across Urgency, Domain, Stack, and Capacity, filtering out noise and confirming strategic enterprise fit.",
  },
  {
    id: "step-05-priority",
    eyebrow: "STAGE 05 · PRIORITY RADAR",
    title: "Opportunities Calibrated on the Velocity Radar",
    body: "Dynamic priority tiers (Alpha, Beta, Gamma) ensure high-value enterprise engagements trigger sub-1-hour outreach rather than waiting in first-in queues.",
  },
  {
    id: "step-06-handover",
    eyebrow: "STAGE 06 · REVENUE DECISION",
    title: "Contextual Dossiers Dispatched to Account Executives",
    body: "A complete executive briefing dossier, CRM opportunity record, and provisional calendar booking are prepared for designated human leaders.",
  },
];

/* =========================================================================
   TELEMETRY CONSOLE DEMO DATA (6 STAGES)
   ========================================================================= */

interface TelemetryStage {
  number: string;
  name: string;
  phase: string;
  detail: string;
  simulationBenchmark: string;
  dataContract: string;
  sampleInput: string;
  sampleOutput: string;
}

const TELEMETRY_STAGES: TelemetryStage[] = [
  {
    number: "01",
    name: "Signal Ingestion",
    phase: "Multi-Source Intake",
    detail:
      "Normalizes inbound signals from consultation forms, CSV records, API webhooks, and direct communications into a unified schema.",
    simulationBenchmark: "14ms (simulation benchmark)",
    dataContract: "InboundEventPayload (RFC 8259)",
    sampleInput:
      '{\n  "source": "enterprise_form",\n  "company_raw": "Apex Logistics Ltd",\n  "contact_email": "operations@apexlogistics.co.uk",\n  "message_length": 342\n}',
    sampleOutput:
      '{\n  "signal_id": "sig_99412",\n  "ingestion_status": "VALIDATED",\n  "origin_channel": "Web Inbound",\n  "raw_checksum": "sha256:7f8a91..."\n}',
  },
  {
    number: "02",
    name: "Context Enrichment",
    phase: "Firmographic & Technographic Layer",
    detail:
      "Appends validated company size, verified domain registry, technology stack indicators, and geographic headquarters context.",
    simulationBenchmark: "38ms (simulation benchmark)",
    dataContract: "EnrichedEntityProfile",
    sampleInput:
      '{\n  "target_domain": "apexlogistics.co.uk",\n  "match_status": "DOMAIN_VERIFIED"\n}',
    sampleOutput:
      '{\n  "verified_entity": "Apex Logistics Group Ltd",\n  "industry": "Freight & Supply Chain",\n  "company_scale": "50-150 employees",\n  "detected_stack": ["Salesforce", "SAP ERP", "Slack"],\n  "headquarters": "London, UK"\n}',
  },
  {
    number: "03",
    name: "Intent Detection",
    phase: "Semantic NLP & Requirement Extraction",
    detail:
      "Analyzes enquiry semantics to classify commercial purchase urgency, specific service interest, and operational scope.",
    simulationBenchmark: "46ms (simulation benchmark)",
    dataContract: "IntentClassificationVector",
    sampleInput:
      '{\n  "inquiry_text": "We need to connect our order dispatch with our accounting software and automate manual exception alerts."\n}',
    sampleOutput:
      '{\n  "primary_intent": "Workflow Automation & ERP Sync",\n  "urgency_classification": "High (Q4 Milestone)",\n  "complexity_tier": "Multi-System Architecture",\n  "sentiment_confidence": 0.94\n}',
  },
  {
    number: "04",
    name: "Intake Qualification",
    phase: "UDSC Governance Guardrails",
    detail:
      "Evaluates the enriched entity against configured intake thresholds across Urgency, Domain, Stack, and Capacity.",
    simulationBenchmark: "22ms (simulation benchmark)",
    dataContract: "QualificationMatrixResult",
    sampleInput:
      '{\n  "rubric": "Enterprise B2B Standard",\n  "thresholds": {"urgency": 3, "capacity": 3}\n}',
    sampleOutput:
      '{\n  "urgency_score": "High (Immediate Need)",\n  "domain_match": "Target B2B Vertical (Logistics)",\n  "stack_compatibility": "Direct API Supported",\n  "capacity_indicator": "Verified Corporate Scale",\n  "intake_status": "QUALIFIED"\n}',
  },
  {
    number: "05",
    name: "Priority Scoring",
    phase: "Multi-Factor Revenue Calibration",
    detail:
      "Computes a weighted opportunity score combining commercial value, relationship potential, time-sensitivity, and noise filtering.",
    simulationBenchmark: "18ms (simulation benchmark)",
    dataContract: "PrioritizedRevenueRank",
    sampleInput:
      '{\n  "weighting_model": "Revenue_Velocity_V4",\n  "factors": ["value", "urgency", "fit"]\n}',
    sampleOutput:
      '{\n  "composite_score": "94 / 100",\n  "priority_tier": "ALPHA (Top 5% Inflow)",\n  "action_window": "Sub-1-Hour Outreach",\n  "assigned_routing": "Senior Systems Architect"\n}',
  },
  {
    number: "06",
    name: "Decision Handover",
    phase: "Deterministic Routing & CRM Dispatch",
    detail:
      "Compiles a complete contextual briefing dossier and dispatches structured alerts directly to account executives and CRM queues.",
    simulationBenchmark: "24ms (simulation benchmark)",
    dataContract: "ExecutiveHandoverDossier",
    sampleInput:
      '{\n  "assigned_owner": "Lead Architect",\n  "destination": "CRM_Pipeline_Hold"\n}',
    sampleOutput:
      '{\n  "dossier_status": "COMPILED",\n  "crm_record_created": "OPP-2026-8841",\n  "calendar_hold": "DISPATCHED",\n  "handover_delivery": "CONFIRMED"\n}',
  },
];

/* =========================================================================
   TANGIBLE REVENUE HANDOVER — CONCRETE LEAD DOSSIERS
   ========================================================================= */

interface EnterpriseDossier {
  id: string;
  companyName: string;
  industry: string;
  companyScale: string;
  headquarters: string;
  detectedTechStack: string[];
  rawInboundQuery: string;
  opportunityValue: string;
  urgencyLabel: string;
  priorityTier: string;
  udscScore: number;
  crmRecordId: string;
  crmStage: string;
  calendarHoldTimestamp: string;
  assignedOwner: string;
  executiveBriefing: string[];
  strategicDiscoveryQuestions: string[];
  objectionGuardrail: string;
}

const CONCRETE_DOSSIERS: EnterpriseDossier[] = [
  {
    id: "apex",
    companyName: "Apex Logistics Group Ltd",
    industry: "Freight & Supply Chain",
    companyScale: "140 Seats (Enterprise)",
    headquarters: "London, UK",
    detectedTechStack: ["SAP S/4HANA", "Salesforce Enterprise", "Slack Workspace", "PostgreSQL"],
    rawInboundQuery:
      "We are migrating our regional haul dispatch to automated exception routing. Need ERP sync with SAP and sub-1-hour escalation alerts before our Q4 shipping peak.",
    opportunityValue: "£140,000 ARR",
    urgencyLabel: "Immediate (Q4 Milestone)",
    priorityTier: "TIER ALPHA (Top 5% Inflow)",
    udscScore: 94,
    crmRecordId: "OPP-2026-8841",
    crmStage: "Architecture Review Scheduled",
    calendarHoldTimestamp: "Thursday 14:00 GMT",
    assignedOwner: "David Vance (Senior Systems Architect)",
    executiveBriefing: [
      "Immediate Q4 budget authorization confirmed for dispatch automation.",
      "Primary operational choke point: 140-vehicle fleet haul exception notifications currently rely on manual spreadsheets.",
      "Pre-verified tech stack: Native REST API & SAP BAPI connectors available for direct webhook ingestion.",
    ],
    strategicDiscoveryQuestions: [
      "How is your dispatch team currently isolating freight exceptions during weekend surge shifts?",
      "Are you utilizing standard SAP BAPI endpoints or custom RFC functions for load manifests?",
      "What is your target SLA for sub-1-minute carrier exception re-routing?",
    ],
    objectionGuardrail:
      "Ensure SAP maintenance window restrictions are factored into webhook retry queues.",
  },
  {
    id: "vanguard",
    companyName: "Vanguard Health Systems",
    industry: "Clinical Diagnostics & Care",
    companyScale: "420 Staff (Healthcare Group)",
    headquarters: "Manchester, UK",
    detectedTechStack: ["Cerner EHR", "Microsoft 365", "Epic FHIR", "Snowflake"],
    rawInboundQuery:
      "Looking for autonomous intake triage for private diagnostic referrals across 14 specialist clinics. Must strictly comply with NHS Caldicott and HIPAA privacy standards.",
    opportunityValue: "£280,000 ARR",
    urgencyLabel: "Urgent Compliance Window",
    priorityTier: "TIER ALPHA (Strategic Priority)",
    udscScore: 96,
    crmRecordId: "OPP-2026-9104",
    crmStage: "Clinical Governance Sign-Off",
    calendarHoldTimestamp: "Friday 10:30 GMT",
    assignedOwner: "Dr. Elena Rostova (Health Practice Director)",
    executiveBriefing: [
      "Clinical referral triage backlog exceeding 72 hours across 14 diagnostic facilities.",
      "Strict data sovereignty requirement: all vector embeddings and telemetry must reside within UK data regions.",
      "High willingness to pay driven by patient referral drop-off rate of 18% under existing manual processes.",
    ],
    strategicDiscoveryQuestions: [
      "What is your preferred authentication protocol for SMART on FHIR authorization scopes?",
      "How should the system triage referrals with missing clinical urgency biomarkers?",
      "What is the escalation routing procedure when patient triage confidence falls below 0.95?",
    ],
    objectionGuardrail:
      "Pre-verified ISO 27001 posture and signed DPA required prior to pilot execution.",
  },
  {
    id: "crestline",
    companyName: "Crestline Industrial Equipment",
    industry: "Machinery & Distributor Wholesale",
    companyScale: "85 Employees (Mid-Market B2B)",
    headquarters: "Birmingham, UK",
    detectedTechStack: ["NetSuite ERP", "HubSpot Enterprise", "Magento B2B", "Stripe"],
    rawInboundQuery:
      "Distributor inquiries through our regional wholesale portal need instant quoting and credit limit verification so our sales reps stop losing orders to competitors.",
    opportunityValue: "£95,000 ARR",
    urgencyLabel: "Target Next Quarter",
    priorityTier: "TIER ALPHA (Velocity Track)",
    udscScore: 88,
    crmRecordId: "OPP-2026-8472",
    crmStage: "Commercial Scoping Call",
    calendarHoldTimestamp: "Wednesday 15:00 GMT",
    assignedOwner: "Marcus Thorne (Commercial Solutions Lead)",
    executiveBriefing: [
      "Wholesale distributor quote generation currently takes 3 business days, losing deals to local vendors.",
      "NetSuite inventory lookups and customer credit verification can be fully automated in sub-60 seconds.",
      "Fast 30-day proof-of-concept pathway with straightforward REST endpoints.",
    ],
    strategicDiscoveryQuestions: [
      "How frequently do distributor wholesale tier discount matrices update in NetSuite?",
      "What percentage of distributor quote requests require custom freight surcharge overrides?",
      "Are your regional sales managers currently empowered to approve credit exceptions via Slack?",
    ],
    objectionGuardrail:
      "NetSuite API rate limits must be buffered with a Redis queue during month-end order surges.",
  },
];

/* =========================================================================
   MAIN COMPONENT
   ========================================================================= */

const HERO_CHANNEL_TELEMETRY = [
  {
    id: "forms" as const,
    name: "Web Consultation Form",
    rate: "24 leads/day",
    latency: "14ms",
    confidence: "0.94",
    accent: "#818cf8",
  },
  {
    id: "email" as const,
    name: "Inbound Sales Mailbox",
    rate: "48 inquiries/day",
    latency: "17ms",
    confidence: "0.96",
    accent: "#5EEAD4",
  },
  {
    id: "webhook" as const,
    name: "Partner REST Webhook",
    rate: "Real-time sync",
    latency: "11ms",
    confidence: "0.98",
    accent: "#38bdf8",
  },
  {
    id: "csv" as const,
    name: "Campaign Batch Pipeline",
    rate: "Automated ingestion",
    latency: "19ms",
    confidence: "0.92",
    accent: "#a855f7",
  },
];

const ARCH_BLUEPRINT_NODES = [
  {
    step: "01",
    name: "Inbound Channels",
    desc: "Forms, CSVs, Webhooks",
    hex: "#38BDF8",
    badge: "STREAM INTAKE",
    role: "Data Movement",
  },
  {
    step: "02",
    name: "Gateway",
    desc: "RFC 8259 Schema Check",
    hex: "#60A5FA",
    badge: "INFRASTRUCTURE",
    role: "Schema Guard",
  },
  {
    step: "03",
    name: "Enrichment",
    desc: "360° Firmographics",
    hex: "#67E8F9",
    badge: "ACTIVE PROCESS",
    role: "Domain Lookup",
  },
  {
    step: "04",
    name: "NLP Engine",
    desc: "Semantic Intent Vector",
    hex: "#A78BFA",
    badge: "INTELLIGENCE",
    role: "Intent Model",
  },
  {
    step: "05",
    name: "UDSC Matrix",
    desc: "4-Pillar Qualification",
    hex: "#FBBF24",
    badge: "DECISION GATE",
    role: "Priority Check",
  },
  {
    step: "06",
    name: "Dossier Engine",
    desc: "Briefing Assembly",
    hex: "#5EEAD4",
    badge: "VERIFIED BRIEF",
    role: "Executive Prep",
  },
  {
    step: "07",
    name: "CRM & Calendar",
    desc: "Deterministic Dispatch",
    hex: "#2DD4BF",
    badge: "VERIFIED ACTION",
    role: "Outcome Sync",
  },
];

const COMMERCIAL_ICP_AUDIENCES = [
  {
    title: "B2B Service Consultancies",
    desc: "Rapid discovery call scheduling for enterprise engineering and technology consultancies.",
    tag: "INTELLIGENCE",
    hex: "#A78BFA",
  },
  {
    title: "Recruitment & Search",
    desc: "Automated qualification of candidate and client mandate inquiries across high-volume pipelines.",
    tag: "SIGNAL TRIAGE",
    hex: "#38BDF8",
  },
  {
    title: "Education & Visa Advisory",
    desc: "Instant eligibility assessments and automated student documentation routing.",
    tag: "VERIFIED FLOW",
    hex: "#5EEAD4",
  },
  {
    title: "Real Estate & Developers",
    desc: "Accredited investor qualification, viewing scheduling, and broker calendar bookings.",
    tag: "INFRASTRUCTURE",
    hex: "#60A5FA",
  },
  {
    title: "Technical & Digital Agencies",
    desc: "Filtering client scope, budget readiness, and tech stack fit prior to founder calls.",
    tag: "STACK FIT",
    hex: "#67E8F9",
  },
  {
    title: "Professional Practices",
    desc: "Legal, accounting, and advisory firms where high-intent matters require rapid NDA triage.",
    tag: "PRIORITY GATE",
    hex: "#818cf8",
  },
];

function CogniLeadsOSPage() {
  // Hero interactive signal channel & sequential output telemetry pulse (Autonomous Engine)
  const [selectedChannel, setSelectedChannel] = useState<"forms" | "email" | "webhook" | "csv">(
    "forms",
  );
  const [heroPulseStep, setHeroPulseStep] = useState<number>(0);

  // Operational Comparison mode (Autonomous Engine)
  const [compareMode, setCompareMode] = useState<"autonomous" | "drag">("autonomous");

  // Telemetry Console simulation (Autonomous Engine: bounded, halts cleanly at Stage 06)
  const [activeStage, setActiveStage] = useState(0);
  const [copiedPayload, setCopiedPayload] = useState(false);

  // Concrete Dossier Inspector (Autonomous Engine)
  const [activeDossierId, setActiveDossierId] = useState<string>("apex");
  const [activeDossierTab, setActiveDossierTab] = useState<
    "briefing" | "crm" | "calendar" | "questions"
  >("briefing");

  // Technical Architecture sequence highlight
  const [activeArchIdx, setActiveArchIdx] = useState<number>(0);

  // Interactive UDSC Calculator State (Exact deterministic scores preserved)
  const [calcUrgency, setCalcUrgency] = useState<"high" | "medium" | "low">("high");
  const [calcDomain, setCalcDomain] = useState<"enterprise" | "adjacent" | "consumer">(
    "enterprise",
  );
  const [calcStack, setCalcStack] = useState<"modern" | "semi" | "legacy">("modern");
  const [calcCapacity, setCalcCapacity] = useState<"enterprise" | "midmarket" | "small">(
    "enterprise",
  );

  // 1. Hero Telemetry Pipeline Runner (pauses offscreen, tab-hidden, reduced-motion)
  const heroRunner = useAutonomousRunner({
    intervalMs: 1850,
    onTick: () => {
      setHeroPulseStep((prev) => {
        const next = (prev + 1) % 3;
        if (next === 0) {
          setSelectedChannel((curr) => {
            const ids = HERO_CHANNEL_TELEMETRY.map((c) => c.id);
            return ids[(ids.indexOf(curr) + 1) % ids.length];
          });
        }
        return next;
      });
    },
  });

  // 2. Operational Comparison Runner
  const compareRunner = useAutonomousRunner({
    intervalMs: 6500,
    onTick: () => {
      setCompareMode((prev) => (prev === "autonomous" ? "drag" : "autonomous"));
    },
  });

  // 3. Six-Stage Telemetry Console Runner (Auto-starts when visible, stops at Stage 06 without looping)
  const telemetryComplete = activeStage >= TELEMETRY_STAGES.length - 1;
  const telemetryRunner = useAutonomousRunner({
    intervalMs: 2800,
    externalHold: telemetryComplete,
    holdLabel: "HANDOVER COMPLETE",
    onTick: () => {
      setActiveStage((prev) => (prev < TELEMETRY_STAGES.length - 1 ? prev + 1 : prev));
    },
  });

  // 4. Concrete Dossier Inspector Runner
  const dossierRunner = useAutonomousRunner({
    intervalMs: 6500,
    onTick: () => {
      const ids = CONCRETE_DOSSIERS.map((d) => d.id);
      setActiveDossierId((prev) => ids[(ids.indexOf(prev) + 1) % ids.length]);
    },
  });

  // 5. Architecture & Audience Viewport Reveals + Active Architecture Node Sequence
  const archReveal = useInViewportReveal(0.14);
  const archRunner = useAutonomousRunner({
    intervalMs: 2000,
    onTick: () => {
      setActiveArchIdx((prev) => (prev + 1) % ARCH_BLUEPRINT_NODES.length);
    },
  });

  const audienceReveal = useInViewportReveal(0.14);
  const udscReveal = useInViewportReveal(0.14);

  const activeHeroChannel =
    HERO_CHANNEL_TELEMETRY.find((c) => c.id === selectedChannel) || HERO_CHANNEL_TELEMETRY[0];

  // Bounded navigation handlers for Telemetry Console
  const canGoPreviousStage = activeStage > 0;
  const canGoNextStage = activeStage < TELEMETRY_STAGES.length - 1;

  const handlePreviousStage = () => {
    if (!canGoPreviousStage) return;
    telemetryRunner.stop();
    setActiveStage((prev) => prev - 1);
  };

  const handleNextStage = () => {
    if (!canGoNextStage) return;
    telemetryRunner.stop();
    setActiveStage((prev) => prev + 1);
  };

  const handleResetStage = () => {
    telemetryRunner.stop();
    setActiveStage(0);
  };

  const handleReplayStage = () => {
    setActiveStage(0);
    telemetryRunner.resume();
  };

  const handleApplyPreset = (preset: "apex" | "crestline" | "vanguard" | "exploratory") => {
    if (preset === "apex" || preset === "vanguard") {
      setCalcUrgency("high");
      setCalcDomain("enterprise");
      setCalcStack("modern");
      setCalcCapacity("enterprise");
    } else if (preset === "crestline") {
      setCalcUrgency("medium");
      setCalcDomain("enterprise");
      setCalcStack("semi");
      setCalcCapacity("midmarket");
    } else if (preset === "exploratory") {
      setCalcUrgency("low");
      setCalcDomain("consumer");
      setCalcStack("legacy");
      setCalcCapacity("small");
    }
  };

  const currentStage = TELEMETRY_STAGES[activeStage];
  const activeDossier =
    CONCRETE_DOSSIERS.find((d) => d.id === activeDossierId) || CONCRETE_DOSSIERS[0];

  // Calculate live UDSC score
  const scoreUrgency = calcUrgency === "high" ? 30 : calcUrgency === "medium" ? 20 : 10;
  const scoreDomain = calcDomain === "enterprise" ? 25 : calcDomain === "adjacent" ? 18 : 5;
  const scoreStack = calcStack === "modern" ? 25 : calcStack === "semi" ? 15 : 5;
  const scoreCapacity = calcCapacity === "enterprise" ? 20 : calcCapacity === "midmarket" ? 14 : 5;
  const totalUdscScore = scoreUrgency + scoreDomain + scoreStack + scoreCapacity;

  let udscTier = "TIER ALPHA";
  let udscSla = "< 1 Hour Direct Outreach";
  let udscColor = "text-[#5EEAD4]";
  let udscBorder = "border-[#5EEAD4]/40";
  let udscBg = "bg-[#5EEAD4]/10";

  if (totalUdscScore < 50) {
    udscTier = "TIER GAMMA";
    udscSla = "Automated Nurture Sequence";
    udscColor = "text-slate-400";
    udscBorder = "border-slate-500/40";
    udscBg = "bg-slate-500/10";
  } else if (totalUdscScore < 80) {
    udscTier = "TIER BETA";
    udscSla = "< 4 Hours Sales Contact";
    udscColor = "text-[#818cf8]";
    udscBorder = "border-[#818cf8]/40";
    udscBg = "bg-[#818cf8]/10";
  }

  // Copy helper
  const handleCopyPayload = (text: string) => {
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(text);
      setCopiedPayload(true);
      setTimeout(() => setCopiedPayload(false), 2000);
    }
  };

  // Visual components rendered inside the Pinned ScrollScrubScene
  function renderPinnedVisual(index: number): ReactNode {
    switch (index) {
      case 0:
        // STAGE 01 VISUAL: MULTI-SOURCE SIGNAL INGESTION RADAR
        return (
          <div className="relative w-full max-w-full overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-b from-[#0e1626] to-[#070b14] p-5 shadow-2xl backdrop-blur sm:p-8">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-2 font-mono text-xs text-[#818cf8]">
                <Activity className="h-4 w-4 animate-pulse text-[#818cf8]" />
                <span>SIGNAL CONVERGENCE STREAM</span>
              </div>
              <span className="rounded bg-[#818cf8]/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#818cf8]">
                RFC 8259 VALIDATED
              </span>
            </div>

            {/* SVG Ingestion Mesh with zero overflow */}
            <div className="relative mt-6 flex h-60 w-full max-w-full items-center justify-center overflow-hidden rounded-xl border border-white/5 bg-black/60">
              <svg
                className="absolute inset-0 h-full w-full"
                viewBox="0 0 400 240"
                preserveAspectRatio="xMidYMid meet"
              >
                <defs>
                  <linearGradient id="streamGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#818cf8" stopOpacity="0.1" />
                    <stop offset="50%" stopColor="#818cf8" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#5EEAD4" stopOpacity="1" />
                  </linearGradient>
                </defs>
                {/* Converging Stream Lines */}
                <path
                  d="M 30,30 Q 150,50 200,120"
                  stroke="url(#streamGrad)"
                  strokeWidth="1.5"
                  fill="none"
                  strokeDasharray="4 2"
                />
                <path
                  d="M 30,80 Q 120,90 200,120"
                  stroke="url(#streamGrad)"
                  strokeWidth="1.5"
                  fill="none"
                />
                <path
                  d="M 30,160 Q 120,150 200,120"
                  stroke="url(#streamGrad)"
                  strokeWidth="1.5"
                  fill="none"
                />
                <path
                  d="M 30,210 Q 150,190 200,120"
                  stroke="url(#streamGrad)"
                  strokeWidth="1.5"
                  fill="none"
                  strokeDasharray="4 2"
                />

                {/* Central Collector Node */}
                <circle cx="200" cy="120" r="28" fill="#0e1626" stroke="#818cf8" strokeWidth="2" />
                <circle
                  cx="200"
                  cy="120"
                  r="16"
                  fill="#818cf8"
                  fillOpacity="0.2"
                  className="animate-ping"
                />
                <circle cx="200" cy="120" r="8" fill="#5EEAD4" />

                {/* Output Stream */}
                <path
                  d="M 228,120 L 370,120"
                  stroke="#5EEAD4"
                  strokeWidth="2.5"
                  fill="none"
                  strokeDasharray="6 3"
                />
              </svg>

              {/* Channel Tags positioned safely */}
              <div className="absolute left-2 top-2 rounded border border-white/10 bg-black/85 px-2 py-0.5 font-mono text-[8px] text-slate-300 sm:left-3 sm:top-3 sm:px-2 sm:py-1 sm:text-[9px]">
                Web Form [sig_99412]
              </div>
              <div className="absolute left-2 top-14 rounded border border-white/10 bg-black/85 px-2 py-0.5 font-mono text-[8px] text-slate-300 sm:left-3 sm:top-16 sm:px-2 sm:py-1 sm:text-[9px]">
                Inbound Email [sig_99413]
              </div>
              <div className="absolute left-2 bottom-14 rounded border border-white/10 bg-black/85 px-2 py-0.5 font-mono text-[8px] text-slate-300 sm:left-3 sm:bottom-16 sm:px-2 sm:py-1 sm:text-[9px]">
                REST Webhook [sig_99414]
              </div>
              <div className="absolute left-2 bottom-2 rounded border border-white/10 bg-black/85 px-2 py-0.5 font-mono text-[8px] text-slate-300 sm:left-3 sm:bottom-3 sm:px-2 sm:py-1 sm:text-[9px]">
                CSV Intake [sig_99415]
              </div>

              <div className="absolute right-2 top-1/2 -translate-y-1/2 rounded border border-[#5EEAD4]/30 bg-[#5EEAD4]/10 px-2 py-1 font-mono text-[8px] font-semibold text-[#5EEAD4] sm:right-3 sm:px-2.5 sm:py-1.5 sm:text-[10px]">
                Event Bus
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between font-mono text-[11px] text-slate-400">
              <span>
                Ingestion Latency: <strong className="text-white">14ms</strong>
              </span>
              <span>
                Integrity: <strong className="text-[#5EEAD4]">sha256 verified</strong>
              </span>
            </div>
          </div>
        );

      case 1:
        // STAGE 02 VISUAL: 360° FIRMOGRAPHIC PROFILE ENRICHMENT
        return (
          <div className="relative w-full max-w-full overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-b from-[#0e1626] to-[#070b14] p-5 shadow-2xl backdrop-blur sm:p-8">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <span className="font-mono text-xs text-[#5EEAD4]">FIRMOGRAPHIC RESOLUTION 360°</span>
              <span className="rounded bg-teal-500/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-teal-300">
                REGISTRY VERIFIED
              </span>
            </div>

            <div className="mt-6 space-y-3">
              <div className="rounded-xl border border-white/10 bg-black/50 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="font-mono text-[10px] text-slate-400">TARGET ENTITY</div>
                    <div className="font-display text-base font-semibold text-white sm:text-lg">
                      Apex Logistics Group Ltd
                    </div>
                  </div>
                  <span className="rounded-full border border-teal-500/30 bg-teal-500/10 px-2.5 py-1 font-mono text-[10px] text-teal-300">
                    Domain Verified
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2 sm:gap-3 font-mono text-xs text-slate-300 sm:grid-cols-4">
                  <div className="min-w-0 rounded border border-white/5 bg-white/5 p-2">
                    <div className="text-[10px] text-slate-500">Industry</div>
                    <div className="text-white font-medium truncate">Supply Chain</div>
                  </div>
                  <div className="min-w-0 rounded border border-white/5 bg-white/5 p-2">
                    <div className="text-[10px] text-slate-500">Headcount</div>
                    <div className="text-white font-medium truncate">50-150 Seats</div>
                  </div>
                  <div className="min-w-0 rounded border border-white/5 bg-white/5 p-2">
                    <div className="text-[10px] text-slate-500">Headquarters</div>
                    <div className="text-white font-medium truncate">London, UK</div>
                  </div>
                  <div className="min-w-0 rounded border border-white/5 bg-white/5 p-2">
                    <div className="text-[10px] text-slate-500">Annual Run-Rate</div>
                    <div className="text-white font-medium truncate">Enterprise Tier</div>
                  </div>
                </div>
              </div>

              {/* Detected Software Footprint */}
              <div className="rounded-xl border border-white/10 bg-black/50 p-4">
                <div className="font-mono text-[10px] uppercase text-slate-400">
                  Detected Software Footprint:
                </div>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {[
                    "Salesforce CRM",
                    "SAP ERP",
                    "Slack Workspace",
                    "PostgreSQL",
                    "Google Workspace",
                  ].map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-white/15 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-[#818cf8]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );

      case 2:
        // STAGE 03 VISUAL: SEMANTIC INTENT PARSER & REQUIREMENT SCANNER
        return (
          <div className="relative w-full max-w-full overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-b from-[#0e1626] to-[#070b14] p-5 shadow-2xl backdrop-blur sm:p-8">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <span className="font-mono text-xs text-[#38bdf8]">SEMANTIC INTENT EXTRACTION</span>
              <span className="rounded bg-[#38bdf8]/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#38bdf8]">
                CONFIDENCE 0.94
              </span>
            </div>

            <div className="mt-6 space-y-4">
              {/* Highlighted Inquiry Text */}
              <div className="rounded-xl border border-white/10 bg-black/60 p-4 font-mono text-xs leading-relaxed text-slate-300">
                <span className="text-slate-500">// Natural Language Message Input:</span>
                <p className="mt-2 text-white">
                  "We need to{" "}
                  <span className="rounded bg-[#38bdf8]/20 px-1.5 py-0.5 font-semibold text-[#38bdf8]">
                    connect order dispatch
                  </span>{" "}
                  with our{" "}
                  <span className="rounded bg-[#818cf8]/20 px-1.5 py-0.5 font-semibold text-[#818cf8]">
                    accounting software
                  </span>{" "}
                  and automate{" "}
                  <span className="rounded bg-rose-500/20 px-1.5 py-0.5 font-semibold text-rose-300">
                    manual exception alerts
                  </span>{" "}
                  before{" "}
                  <span className="rounded bg-amber-500/20 px-1.5 py-0.5 font-semibold text-amber-300">
                    Q4 expansion
                  </span>
                  ."
                </p>
              </div>

              {/* Classification Vectors */}
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="min-w-0 rounded-lg border border-white/10 bg-black/40 p-3">
                  <div className="font-mono text-[10px] text-slate-500 uppercase">
                    Primary Intent
                  </div>
                  <div className="mt-1 font-display text-sm font-semibold text-white truncate">
                    ERP Sync & Automation
                  </div>
                </div>
                <div className="min-w-0 rounded-lg border border-white/10 bg-black/40 p-3">
                  <div className="font-mono text-[10px] text-slate-500 uppercase">
                    Commercial Urgency
                  </div>
                  <div className="mt-1 font-display text-sm font-semibold text-amber-300 truncate">
                    Q4 Milestone (High)
                  </div>
                </div>
                <div className="min-w-0 rounded-lg border border-white/10 bg-black/40 p-3">
                  <div className="font-mono text-[10px] text-slate-500 uppercase">
                    Architecture Scope
                  </div>
                  <div className="mt-1 font-display text-sm font-semibold text-[#5EEAD4] truncate">
                    Multi-System Pipeline
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 3:
        // STAGE 04 VISUAL: UDSC 4-QUADRANT QUALIFICATION RADAR
        return (
          <div className="relative w-full max-w-full overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-b from-[#0e1626] to-[#070b14] p-5 shadow-2xl backdrop-blur sm:p-8">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <span className="font-mono text-xs text-purple-400">UDSC QUALIFICATION MATRIX</span>
              <span className="rounded bg-purple-500/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-purple-300">
                4 / 4 PILLARS MET
              </span>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              <div className="min-w-0 rounded-xl border border-[#818cf8]/40 bg-[#818cf8]/10 p-3 sm:p-4 text-center">
                <div className="font-mono text-2xl font-bold text-[#818cf8]">U</div>
                <div className="mt-1 font-display text-xs font-semibold text-white">Urgency</div>
                <div className="mt-1.5 font-mono text-[10px] text-teal-300 truncate">
                  High (Q4 Goal)
                </div>
              </div>

              <div className="min-w-0 rounded-xl border border-[#5EEAD4]/40 bg-[#5EEAD4]/10 p-3 sm:p-4 text-center">
                <div className="font-mono text-2xl font-bold text-[#5EEAD4]">D</div>
                <div className="mt-1 font-display text-xs font-semibold text-white">Domain</div>
                <div className="mt-1.5 font-mono text-[10px] text-teal-300 truncate">
                  Logistics B2B
                </div>
              </div>

              <div className="min-w-0 rounded-xl border border-[#38bdf8]/40 bg-[#38bdf8]/10 p-3 sm:p-4 text-center">
                <div className="font-mono text-2xl font-bold text-[#38bdf8]">S</div>
                <div className="mt-1 font-display text-xs font-semibold text-white">Stack</div>
                <div className="mt-1.5 font-mono text-[10px] text-teal-300 truncate">
                  APIs Ready
                </div>
              </div>

              <div className="min-w-0 rounded-xl border border-purple-400/40 bg-purple-400/10 p-3 sm:p-4 text-center">
                <div className="font-mono text-2xl font-bold text-purple-400">C</div>
                <div className="mt-1 font-display text-xs font-semibold text-white">Capacity</div>
                <div className="mt-1.5 font-mono text-[10px] text-teal-300 truncate">
                  Enterprise Scale
                </div>
              </div>
            </div>

            <div className="mt-5 rounded-lg border border-teal-500/20 bg-teal-500/5 p-3.5 font-mono text-xs text-teal-300">
              ✓ Qualification Result: Lead passes all 4 enterprise intake gates. Routed to Alpha
              Priority Queue.
            </div>
          </div>
        );

      case 4:
        // STAGE 05 VISUAL: OPPORTUNITY PRIORITY RADAR & VELOCITY TIERS
        return (
          <div className="relative w-full max-w-full overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-b from-[#0e1626] to-[#070b14] p-5 shadow-2xl backdrop-blur sm:p-8">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <span className="font-mono text-xs text-[#818cf8]">OPPORTUNITY PRIORITY RADAR</span>
              <span className="rounded bg-[#818cf8]/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#818cf8]">
                CALIBRATED SCORE 94/100
              </span>
            </div>

            {/* Concentric Radar Visualization */}
            <div className="relative mt-6 flex h-56 w-full max-w-full items-center justify-center overflow-hidden rounded-xl border border-white/5 bg-black/60">
              {/* Concentric Rings */}
              <div className="absolute h-48 w-48 rounded-full border border-white/5" />
              <div className="absolute h-36 w-36 rounded-full border border-[#818cf8]/20" />
              <div className="absolute h-24 w-24 rounded-full border border-[#5EEAD4]/30" />
              <div className="absolute h-12 w-12 rounded-full border border-[#5EEAD4]/60 bg-[#5EEAD4]/10" />

              {/* Pulsing Target Dot for Apex Logistics */}
              <div className="absolute flex items-center gap-2">
                <div className="relative flex h-4 w-4 items-center justify-center">
                  <span className="absolute h-full w-full rounded-full bg-[#5EEAD4] opacity-75 animate-ping" />
                  <span className="relative h-2.5 w-2.5 rounded-full bg-[#5EEAD4]" />
                </div>
                <div className="rounded border border-[#5EEAD4]/40 bg-black/90 px-2 py-0.5 font-mono text-[10px] text-[#5EEAD4]">
                  Apex Logistics (Tier ALPHA · Score 94)
                </div>
              </div>

              {/* Secondary Lower Priority Dots */}
              <div className="absolute bottom-6 left-12 flex items-center gap-1.5 opacity-60">
                <span className="h-2 w-2 rounded-full bg-slate-500" />
                <span className="font-mono text-[9px] text-slate-400">Lead_882 (Beta · 62)</span>
              </div>
              <div className="absolute right-10 top-8 flex items-center gap-1.5 opacity-40">
                <span className="h-1.5 w-1.5 rounded-full bg-slate-600" />
                <span className="font-mono text-[8px] text-slate-500">Lead_881 (Gamma · 31)</span>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-slate-400">
              <span>
                Velocity SLA: <strong className="text-white">&lt; 1 Hour Direct Follow-Up</strong>
              </span>
              <span>
                Priority Class: <strong className="text-[#818cf8]">Top 5% Inflow</strong>
              </span>
            </div>
          </div>
        );

      case 5:
      default:
        // STAGE 06 VISUAL: STRUCTURED SALES BRIEFING DOSSIER & CRM HANDOVER
        return (
          <div className="relative w-full max-w-full overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-b from-[#0e1626] to-[#070b14] p-5 shadow-2xl backdrop-blur sm:p-8">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <span className="font-mono text-xs text-[#5EEAD4]">
                EXECUTIVE SALES HANDOVER DOSSIER
              </span>
              <span className="rounded bg-teal-500/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-teal-300">
                OPP-2026-8841 CREATED
              </span>
            </div>

            <div className="mt-6 space-y-3 font-mono text-xs">
              <div className="rounded-xl border border-white/10 bg-black/60 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5 text-slate-400">
                  <span>
                    Target: <strong className="text-white">Apex Logistics Group</strong>
                  </span>
                  <span>
                    Contact: <strong className="text-white">Operations Director</strong>
                  </span>
                </div>

                <div className="mt-3 space-y-1.5 text-slate-300">
                  <div>• Opportunity Value: Enterprise Architecture Project</div>
                  <div>• Urgency: Immediate Q4 Deployment</div>
                  <div>• Existing Systems: Salesforce + SAP ERP</div>
                  <div>• Strategic Need: Order dispatch automation & exception alerts</div>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3">
                  <span className="text-[11px] text-teal-300">
                    ✓ Provisional Calendar Hold Dispatched
                  </span>
                  <span className="rounded bg-white/10 px-2 py-0.5 text-[10px] text-white">
                    Owner: Senior Architect
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-slate-400">
              <span>
                Status: <strong className="text-[#5EEAD4]">Dispatched to CRM & Slack</strong>
              </span>
              <span>
                Total Pipeline Time: <strong className="text-white">58 Seconds</strong>
              </span>
            </div>
          </div>
        );
    }
  }

  return (
    <div className="relative min-h-screen w-full max-w-full overflow-x-clip font-sans text-foreground">
      {/* Enhanced Concept Atmosphere (Violet / Blue / Cyan / Teal) */}
      <ContinuousNeuralAtmosphere variant="concept" />

      {/* Global Navigation */}
      <SiteNav />

      <main className="relative z-10 w-full max-w-full overflow-x-clip">
        {/* =========================================================================
            SECTION 01 — HERO & VISUAL REVENUE CONSOLE
            ========================================================================= */}
        <PageHero
          eyebrow="DIVISION 04 · COGNILEADS OS"
          title="Autonomous AI Revenue Intelligence & Intent Telemetry."
          highlightWord="Telemetry"
          description="CogniLeads transforms fragmented customer signals into structured intelligence, helping commercial organizations identify high-value opportunities, prioritize leads, and accelerate revenue velocity."
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Divisions", href: "/#divisions" },
            { label: "CogniLeads OS" },
          ]}
          primaryAction={{
            label: "Book a Strategy Call",
            href: CONSULTATION_URL,
            external: true,
          }}
          secondaryAction={{
            label: "Explore Revenue Handover",
            href: "#tangible-handover",
          }}
          transparentBg
        />

        {/* HERO INTERACTIVE CONSOLE — AUTONOMOUS REVENUE TELEMETRY PIPELINE */}
        <Translate>
          <section
            ref={heroRunner.containerRef}
            className="relative -mt-10 w-full max-w-full overflow-x-clip border-b border-border bg-[#0a1120]/50 pb-16 pt-4 sm:-mt-12 sm:pb-20 lg:pb-24"
          >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full min-w-0">
              <div className="overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-b from-[#0e1626]/95 to-[#070b14]/95 p-5 shadow-2xl backdrop-blur sm:p-8">
                {/* Console Top Header */}
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#38bdf8]/40 bg-[#38bdf8]/10 text-[#38bdf8]">
                      <Radar className={`h-5 w-5 ${heroRunner.isRunning ? "animate-pulse" : ""}`} />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs font-bold text-[#38bdf8]">
                          COGNILEADS REVENUE TELEMETRY ENGINE
                        </span>
                        <span className="rounded bg-[#818cf8]/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#818cf8]">
                          {heroPulseStep === 0
                            ? "SIGNAL INGESTION"
                            : heroPulseStep === 1
                              ? "INTELLIGENCE SCORING"
                              : "CRM HANDOVER"}
                        </span>
                      </div>
                      <p className="mt-0.5 font-display text-sm text-slate-300">
                        Multi-Channel Signal Convergence & Instant Qualification
                      </p>
                    </div>
                  </div>

                  <AutonomousControlBar
                    runner={heroRunner}
                    accent="cyan"
                    label="TELEMETRY STREAM"
                  />
                </div>

                {/* Interactive Signal Flow Diagram (Left -> Center -> Right Animated Progress) */}
                <div className="mt-8 grid gap-6 lg:grid-cols-12 lg:items-center">
                  {/* Left: Inbound Channels */}
                  <div className="min-w-0 space-y-2.5 lg:col-span-4">
                    <div className="flex items-center justify-between font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      <span>01 · Inbound Signal Sources</span>
                      <span className="text-[10px] text-[#38bdf8]">
                        {activeHeroChannel.latency}
                      </span>
                    </div>
                    {HERO_CHANNEL_TELEMETRY.map((chan) => {
                      const isSel = selectedChannel === chan.id;
                      return (
                        <button
                          key={chan.id}
                          type="button"
                          onClick={() => {
                            setSelectedChannel(chan.id);
                            heroRunner.stop();
                          }}
                          className={`flex w-full min-w-0 items-center justify-between rounded-xl border p-3.5 text-left transition-all cursor-pointer ${
                            isSel
                              ? "border-[#38bdf8]/70 bg-[#38bdf8]/10 text-white shadow-[0_0_18px_rgba(56,189,248,0.2)]"
                              : "border-white/10 bg-black/40 text-slate-400 hover:border-white/20 hover:text-white"
                          }`}
                        >
                          <div className="min-w-0">
                            <div
                              className={`font-display text-xs font-semibold truncate ${isSel ? "text-white" : "text-slate-300"}`}
                            >
                              {chan.name}
                            </div>
                            <div className="font-mono text-[10px] text-slate-500">{chan.rate}</div>
                          </div>
                          <div className="flex items-center gap-2">
                            {isSel && (
                              <span className="rounded bg-[#38bdf8]/15 px-1.5 py-0.5 font-mono text-[9px] text-[#38bdf8]">
                                ACTIVE
                              </span>
                            )}
                            <span
                              className={`h-2 w-2 rounded-full ${isSel && heroRunner.isRunning ? "animate-ping" : ""}`}
                              style={{ backgroundColor: chan.accent }}
                            />
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Center: Animated Bridge + Pulsing Neural Telemetry Core */}
                  <div className="min-w-0 flex flex-col items-center justify-center rounded-2xl border border-[#818cf8]/30 bg-black/55 p-6 text-center lg:col-span-4 relative overflow-hidden">
                    {/* Left-to-Right Data Conduit SVG (Desktop flow line) */}
                    <svg
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-8 w-full opacity-55"
                      viewBox="0 0 320 32"
                      preserveAspectRatio="none"
                    >
                      <line
                        x1="0"
                        y1="16"
                        x2="110"
                        y2="16"
                        stroke="#38BDF8"
                        strokeWidth="2"
                        className="kv-flow-line"
                        data-paused={!heroRunner.isRunning}
                      />
                      <line
                        x1="210"
                        y1="16"
                        x2="320"
                        y2="16"
                        stroke="#5EEAD4"
                        strokeWidth="2"
                        className="kv-flow-line"
                        data-paused={!heroRunner.isRunning}
                      />
                    </svg>

                    <div className="relative z-10 flex h-32 w-32 items-center justify-center">
                      <div
                        className={`absolute inset-0 rounded-full border border-[#818cf8]/40 ${
                          heroRunner.isRunning ? "animate-ping" : ""
                        }`}
                        style={{ animationDuration: "2.8s" }}
                      />
                      <div className="absolute h-24 w-24 rounded-full border border-[#5EEAD4]/50 bg-[#090d16]" />
                      <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#38bdf8] via-[#818cf8] to-[#5EEAD4] text-slate-950 shadow-[0_0_28px_rgba(56,189,248,0.45)]">
                        <Cpu className="h-8 w-8" />
                      </div>
                    </div>

                    <div className="relative z-10 mt-4 font-display text-base font-semibold text-white">
                      CogniLeads Core Engine
                    </div>
                    <div className="relative z-10 mt-1 font-mono text-xs text-[#5EEAD4]">
                      Confidence:{" "}
                      <strong className="text-white">{activeHeroChannel.confidence}</strong> ·
                      Latency: <strong className="text-white">{activeHeroChannel.latency}</strong>
                    </div>

                    <div className="relative z-10 mt-4 flex flex-wrap justify-center gap-1.5 font-mono text-[10px]">
                      {[
                        {
                          label: "01 Enrichment",
                          step: 0,
                          color: "border-[#38bdf8]/50 bg-[#38bdf8]/15 text-[#38bdf8]",
                        },
                        {
                          label: "02 NLP Intent",
                          step: 1,
                          color: "border-[#A78BFA]/50 bg-[#A78BFA]/15 text-[#A78BFA]",
                        },
                        {
                          label: "03 UDSC Route",
                          step: 2,
                          color: "border-[#5EEAD4]/50 bg-[#5EEAD4]/15 text-[#5EEAD4]",
                        },
                      ].map((chip) => (
                        <span
                          key={chip.label}
                          className={`rounded border px-2 py-0.5 transition-all duration-300 ${
                            heroPulseStep === chip.step
                              ? chip.color
                              : "border-white/10 bg-white/5 text-slate-400"
                          }`}
                        >
                          {chip.label}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Right: Sequential Automated Sales Execution Outputs */}
                  <div className="min-w-0 space-y-3 lg:col-span-4">
                    <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      03 · Automated Sales Execution:
                    </div>
                    {[
                      {
                        step: 0,
                        title: "CRM Pipeline Entity",
                        badge: "Instant Sync",
                        accent: "#5EEAD4",
                        desc: "Enriched company records & deal opportunities created automatically in Salesforce or HubSpot.",
                      },
                      {
                        step: 1,
                        title: "Calendar Hold Dispatch",
                        badge: "Autonomous",
                        accent: "#A78BFA",
                        desc: "Pre-qualified booking links dispatched to high-intent buyers with zero manual email tag.",
                      },
                      {
                        step: 2,
                        title: "Account Exec Briefing",
                        badge: "Dossier Ready",
                        accent: "#38BDF8",
                        desc: "Contextual dossiers with firmographics, tech stack, and UDSC score pushed to Slack & email.",
                      },
                    ].map((out) => {
                      const isSequenced = heroPulseStep === out.step;
                      return (
                        <div
                          key={out.title}
                          className={`rounded-xl border p-3.5 transition-all duration-300 ${
                            isSequenced
                              ? "bg-white/[0.06] shadow-lg"
                              : "border-white/10 bg-black/40 opacity-75"
                          }`}
                          style={
                            isSequenced
                              ? {
                                  borderColor: `${out.accent}80`,
                                  boxShadow: `0 0 18px ${out.accent}22`,
                                }
                              : undefined
                          }
                        >
                          <div className="flex items-center justify-between text-xs font-semibold text-white">
                            <span className="flex items-center gap-2">
                              <span
                                className={`h-1.5 w-1.5 rounded-full ${isSequenced && heroRunner.isRunning ? "animate-ping" : ""}`}
                                style={{ backgroundColor: out.accent }}
                              />
                              <span>{out.title}</span>
                            </span>
                            <span className="font-mono text-[10px]" style={{ color: out.accent }}>
                              {isSequenced ? `● ${out.badge}` : out.badge}
                            </span>
                          </div>
                          <p className="mt-1 text-[11px] text-slate-400">{out.desc}</p>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Disclosure Banner */}
                <div className="mt-8 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#38bdf8]/25 bg-[#38bdf8]/5 px-4 py-2.5 font-mono text-[11px] text-[#38bdf8]">
                  <span className="font-semibold uppercase tracking-wider">
                    SIMULATED REVENUE TELEMETRY · ILLUSTRATIVE BENCHMARKS
                  </span>
                  <span className="text-[10px] text-slate-400">
                    Active Source:{" "}
                    <strong className="text-white uppercase">{activeHeroChannel.name}</strong> ·
                    Stream Latency:{" "}
                    <strong className="text-[#5EEAD4]">{activeHeroChannel.latency}</strong>
                  </span>
                </div>
              </div>
            </div>
          </section>
        </Translate>

        {/* =========================================================================
            SECTION 02 — OPERATIONAL COMPARISON: DRAG VS VELOCITY
            ========================================================================= */}
        <Translate>
          <section
            ref={compareRunner.containerRef}
            className="w-full max-w-full overflow-x-clip border-b border-border bg-[#090d16]/55 py-16 sm:py-20 lg:py-24"
          >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full min-w-0">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                <div className="max-w-2xl">
                  <span className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-[#818cf8]">
                    OPERATIONAL COMPARISON
                  </span>
                  <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                    Revenue drag occurs when lead signals remain unstructured.
                  </h2>
                </div>

                {/* Mode Toggle Switch with Autonomous Runner */}
                <div className="flex flex-wrap items-center gap-2">
                  <div className="flex items-center gap-1.5 rounded-xl border border-white/15 bg-black/60 p-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        setCompareMode("autonomous");
                        compareRunner.stop();
                      }}
                      className={`rounded-lg px-4 py-2 font-mono text-xs font-semibold transition-all cursor-pointer ${
                        compareMode === "autonomous"
                          ? "bg-[#5EEAD4] text-slate-950 shadow-[0_0_15px_rgba(94,234,212,0.4)]"
                          : "text-slate-400 hover:text-white"
                      }`}
                    >
                      With CogniLeads OS
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setCompareMode("drag");
                        compareRunner.stop();
                      }}
                      className={`rounded-lg px-4 py-2 font-mono text-xs font-semibold transition-all cursor-pointer ${
                        compareMode === "drag"
                          ? "bg-amber-400 text-slate-950 shadow-[0_0_15px_rgba(251,191,36,0.4)]"
                          : "text-slate-400 hover:text-white"
                      }`}
                    >
                      Conventional Process (Drag)
                    </button>
                  </div>
                  <AutonomousControlBar runner={compareRunner} accent="violet" compact />
                </div>
              </div>

              {/* Dynamic Comparison Visualizer */}
              <div className="mt-10 overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-b from-[#0a1120]/90 to-[#070b14]/90 p-5 sm:p-8 backdrop-blur">
                {compareMode === "autonomous" ? (
                  <div
                    key="autonomous-grid"
                    className="kv-reveal-up grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
                  >
                    <div className="min-w-0 rounded-xl border border-[#5EEAD4]/30 bg-[#5EEAD4]/5 p-5">
                      <div className="font-mono text-xs text-[#5EEAD4]">01 · SUB-60s INGESTION</div>
                      <div className="mt-2 font-display text-base font-semibold text-white">
                        Unified Signal Bus
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-slate-300">
                        Inquiries from forms, webhooks, and emails are instantly normalized into
                        structured JSON with zero lost leads.
                      </p>
                    </div>

                    <div className="min-w-0 rounded-xl border border-[#818cf8]/30 bg-[#818cf8]/5 p-5">
                      <div className="font-mono text-xs text-[#818cf8]">
                        02 · INSTANT ENRICHMENT
                      </div>
                      <div className="mt-2 font-display text-base font-semibold text-white">
                        Firmographics Ready
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-slate-300">
                        Company size, tech stack, and verified domain automatically resolved before
                        human touch.
                      </p>
                    </div>

                    <div className="min-w-0 rounded-xl border border-[#38bdf8]/30 bg-[#38bdf8]/5 p-5">
                      <div className="font-mono text-xs text-[#38bdf8]">
                        03 · UDSC PRIORITIZATION
                      </div>
                      <div className="mt-2 font-display text-base font-semibold text-white">
                        Weighted Queues
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-slate-300">
                        High-value enterprise opportunities surface immediately to top-tier
                        architects within 60 seconds.
                      </p>
                    </div>

                    <div className="min-w-0 rounded-xl border border-purple-400/30 bg-purple-400/5 p-5">
                      <div className="font-mono text-xs text-purple-300">
                        04 · FULL OBSERVABILITY
                      </div>
                      <div className="mt-2 font-display text-base font-semibold text-white">
                        Live Pipeline Telemetry
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-slate-300">
                        Executive visibility across conversion velocity, channel drop-offs, and rep
                        response latencies.
                      </p>
                    </div>
                  </div>
                ) : (
                  <div
                    key="drag-grid"
                    className="kv-reveal-up grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
                  >
                    <div className="min-w-0 rounded-xl border border-rose-500/30 bg-rose-500/5 p-5">
                      <div className="font-mono text-xs text-rose-400">01 · HOURS OF LATENCY</div>
                      <div className="mt-2 font-display text-base font-semibold text-white">
                        Form Inbox Choke Point
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-slate-400">
                        Inbound leads sit unread for 4–24 hours while prospects evaluate
                        competitors.
                      </p>
                    </div>

                    <div className="min-w-0 rounded-xl border border-rose-500/30 bg-rose-500/5 p-5">
                      <div className="font-mono text-xs text-rose-400">
                        02 · MANUAL RESEARCH TOIL
                      </div>
                      <div className="mt-2 font-display text-base font-semibold text-white">
                        Blind Discovery Calls
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-slate-400">
                        Reps waste 35% of their working hours googling company size and tech stack
                        manually.
                      </p>
                    </div>

                    <div className="min-w-0 rounded-xl border border-rose-500/30 bg-rose-500/5 p-5">
                      <div className="font-mono text-xs text-rose-400">03 · UNWEIGHTED QUEUES</div>
                      <div className="mt-2 font-display text-base font-semibold text-white">
                        First-In First-Out
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-slate-400">
                        Multi-million dollar enterprise inquiries wait behind student or spam
                        queries in the queue.
                      </p>
                    </div>

                    <div className="min-w-0 rounded-xl border border-rose-500/30 bg-rose-500/5 p-5">
                      <div className="font-mono text-xs text-rose-400">04 · ZERO VISIBILITY</div>
                      <div className="mt-2 font-display text-base font-semibold text-white">
                        Pipeline Leakage
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-slate-400">
                        Leadership discovers lost deals weeks after the event, unable to diagnose
                        where leads fell through.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </section>
        </Translate>

        {/* =========================================================================
            SECTION 03 — PINNED REVENUE INTELLIGENCE STORY (6 STAGES)
            ========================================================================= */}
        <section id="revenue-journey" className="w-full max-w-full overflow-x-clip scroll-mt-20">
          <ScrollScrubScene
            id="cognileads-scroll-journey"
            eyebrow="REVENUE INTELLIGENCE IN MOTION"
            title="The Six-Stage Autonomous Revenue Journey"
            intro="Scroll through the complete transformation lifecycle: from unstructured customer signal to executive sales dossier."
            steps={COGNILEADS_SCROLL_STEPS}
            renderVisual={renderPinnedVisual}
            renderMobileStep={(index) => (
              <div className="mt-4 w-full max-w-full overflow-hidden">
                {renderPinnedVisual(index)}
              </div>
            )}
            disclosure="SIMULATED REVENUE TELEMETRY · DEMO BENCHMARK DATA"
            durationPerStep={80}
            sectionClassName="bg-[#090d16]/55"
          />
        </section>

        {/* =========================================================================
            SECTION 04 — INTERACTIVE TELEMETRY CONSOLE (AUTONOMOUS SIMULATION HUD)
            ========================================================================= */}
        <Translate>
          <section
            ref={telemetryRunner.containerRef}
            className="w-full max-w-full overflow-x-clip border-b border-border bg-[#0a1120]/55 py-16 sm:py-20 lg:py-24"
          >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full min-w-0">
              <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
                {/* Left Description Column */}
                <div className="min-w-0 lg:col-span-5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-2 rounded-full border border-[#38bdf8]/30 bg-[#38bdf8]/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#38bdf8]">
                      <span
                        className={`h-2 w-2 rounded-full bg-[#38bdf8] ${telemetryRunner.isRunning ? "animate-ping" : ""}`}
                      />
                      6-STAGE TELEMETRY PROGRESSION
                    </span>
                  </div>

                  <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                    Inspect telemetry as signals transform into opportunities.
                  </h2>

                  <p className="mt-4 text-sm leading-relaxed text-slate-300">
                    Signals progress automatically upon entry from raw intake through firmographic
                    enrichment, semantic intent scoring, UDSC qualification, priority routing, and
                    final executive handover.
                  </p>

                  <div className="mt-5">
                    <AutonomousControlBar
                      runner={telemetryRunner}
                      accent="cyan"
                      label="JOURNEY ENGINE"
                    />
                  </div>

                  {/* Playback Controls & Bounded Granular Stepping */}
                  <div className="mt-5 flex flex-wrap items-center gap-2.5">
                    {!telemetryComplete && (
                      <button
                        type="button"
                        onClick={telemetryRunner.toggle}
                        className={`inline-flex min-h-[42px] items-center gap-2 rounded-lg px-4 text-xs font-semibold transition-all cursor-pointer ${
                          telemetryRunner.isStopped
                            ? "bg-[#5EEAD4] text-slate-950 hover:opacity-90"
                            : "border border-amber-400/40 bg-amber-400/15 text-amber-300 hover:bg-amber-400/25"
                        }`}
                      >
                        {telemetryRunner.isStopped ? (
                          <>
                            <Play className="h-4 w-4" />
                            <span>Resume</span>
                          </>
                        ) : (
                          <>
                            <Pause className="h-4 w-4" />
                            <span>Stop</span>
                          </>
                        )}
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={handlePreviousStage}
                      disabled={!canGoPreviousStage}
                      className={`inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border px-3 text-xs font-semibold transition-colors ${
                        canGoPreviousStage
                          ? "border-white/20 bg-white/5 text-white hover:bg-white/10 cursor-pointer"
                          : "border-white/5 bg-white/[0.02] text-slate-600 cursor-not-allowed opacity-50"
                      }`}
                    >
                      <ChevronLeft className="h-4 w-4" />
                      <span>Previous</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleNextStage}
                      disabled={!canGoNextStage}
                      className={`inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border px-3 text-xs font-semibold transition-colors ${
                        canGoNextStage
                          ? "border-white/20 bg-white/5 text-white hover:bg-white/10 cursor-pointer"
                          : "border-white/5 bg-white/[0.02] text-slate-600 cursor-not-allowed opacity-50"
                      }`}
                    >
                      <span>Next</span>
                      <ChevronRight className="h-4 w-4" />
                    </button>

                    <button
                      type="button"
                      onClick={handleResetStage}
                      className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-white/20 bg-white/5 px-3 text-xs font-semibold text-white transition-colors hover:bg-white/10 cursor-pointer"
                    >
                      <RotateCcw className="h-4 w-4" />
                      <span>Reset</span>
                    </button>

                    {telemetryComplete && (
                      <button
                        type="button"
                        onClick={handleReplayStage}
                        className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg bg-[#5EEAD4] px-4 text-xs font-semibold text-slate-950 transition-opacity hover:opacity-90 cursor-pointer"
                      >
                        <RotateCcw className="h-4 w-4" />
                        <span>Replay Stream</span>
                      </button>
                    )}
                  </div>
                </div>

                {/* Right Interactive Console */}
                <div className="min-w-0 lg:col-span-7">
                  <div className="rounded-2xl border border-white/15 bg-gradient-to-b from-[#0f172a]/95 to-[#090d16]/95 p-5 shadow-2xl backdrop-blur sm:p-7 min-w-0">
                    {/* Explicit Sample Data Disclosure Banner */}
                    <div
                      role="note"
                      aria-label="Simulation disclosure"
                      className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#818cf8]/30 bg-[#818cf8]/10 px-4 py-2.5 font-mono text-[11px] text-[#818cf8]"
                    >
                      <span className="font-semibold uppercase tracking-wider">
                        ILLUSTRATIVE TELEMETRY CONSOLE — SAMPLE DATA
                      </span>
                      <span className="text-slate-400">
                        STAGE {activeStage + 1} / {TELEMETRY_STAGES.length}
                      </span>
                    </div>

                    {/* Animated Progress Track */}
                    <div className="mb-4 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#38BDF8] via-[#A78BFA] to-[#5EEAD4] transition-all duration-500 ease-out"
                        style={{ width: `${((activeStage + 1) / TELEMETRY_STAGES.length) * 100}%` }}
                      />
                    </div>

                    {/* Stage Selector Grid */}
                    <div className="grid grid-cols-3 gap-2 sm:grid-cols-6 min-w-0">
                      {TELEMETRY_STAGES.map((st, idx) => {
                        const isActive = idx === activeStage;
                        const isPassed = idx < activeStage;
                        return (
                          <button
                            key={st.number}
                            type="button"
                            onClick={() => {
                              telemetryRunner.stop();
                              setActiveStage(idx);
                            }}
                            className={`min-w-0 rounded-lg border p-2 text-left transition-all cursor-pointer ${
                              isActive
                                ? "border-[#38bdf8] bg-[#38bdf8]/20 text-white shadow-[0_0_12px_rgba(56,189,248,0.28)]"
                                : isPassed
                                  ? "border-[#5EEAD4]/35 bg-[#5EEAD4]/10 text-teal-200 hover:border-[#5EEAD4]/60"
                                  : "border-white/10 bg-black/40 text-slate-400 hover:border-white/20 hover:text-white"
                            }`}
                          >
                            <div className="flex items-center justify-between">
                              <span className="font-mono text-[10px] text-[#38bdf8]">
                                {st.number}
                              </span>
                              {isPassed && <Check className="h-2.5 w-2.5 text-[#5EEAD4]" />}
                            </div>
                            <div className="font-display text-[11px] font-semibold truncate">
                              {st.name.split(" ")[0]}
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    {/* Active Stage Dossier & Telemetry Inspector */}
                    <div
                      key={currentStage.number}
                      className="kv-reveal-up mt-5 min-w-0 rounded-xl border border-white/10 bg-black/60 p-4 sm:p-5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                        <span className="font-mono text-xs font-semibold text-[#818cf8]">
                          STAGE {currentStage.number}: {currentStage.name} ({currentStage.phase})
                        </span>
                        <span className="font-mono text-[10px] text-slate-400">
                          LATENCY: {currentStage.simulationBenchmark}
                        </span>
                      </div>

                      <p className="mt-3 text-xs leading-relaxed text-slate-300">
                        {currentStage.detail}
                      </p>

                      {/* Payload Comparison Grid */}
                      <div className="mt-4 grid gap-3 sm:grid-cols-2 min-w-0">
                        <div className="min-w-0 overflow-hidden">
                          <div className="flex items-center justify-between font-mono text-[10px] uppercase text-slate-400">
                            <span>Input Telemetry:</span>
                            <button
                              type="button"
                              onClick={() => handleCopyPayload(currentStage.sampleInput)}
                              className="text-[9px] text-[#818cf8] hover:underline cursor-pointer"
                            >
                              {copiedPayload ? "Copied" : "Copy"}
                            </button>
                          </div>
                          <pre className="mt-1 max-h-44 w-full overflow-x-auto rounded border border-white/5 bg-black/80 p-3 font-mono text-[11px] text-slate-300">
                            {currentStage.sampleInput}
                          </pre>
                        </div>
                        <div className="min-w-0 overflow-hidden">
                          <div className="flex items-center justify-between font-mono text-[10px] uppercase text-[#818cf8]">
                            <span>Intelligence Output:</span>
                            <span className="text-[9px] text-teal-300">Validated</span>
                          </div>
                          <pre className="mt-1 max-h-44 w-full overflow-x-auto rounded border border-[#818cf8]/20 bg-black/80 p-3 font-mono text-[11px] text-[#818cf8]">
                            {currentStage.sampleOutput}
                          </pre>
                        </div>
                      </div>
                    </div>

                    {/* Explanatory Technical Footnote */}
                    <p className="mt-4 text-center font-mono text-[10px] text-slate-500">
                      Illustrative demonstration: The stage transitions, sample payloads,
                      firmographic scores, and latency benchmarks shown above represent
                      demonstration data for illustration purposes.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </Translate>

        {/* =========================================================================
            SECTION 05 — TANGIBLE REVENUE HANDOVER: CONCRETE LEAD DOSSIER INSPECTOR
            ========================================================================= */}
        <Translate>
          <section
            id="tangible-handover"
            ref={dossierRunner.containerRef}
            className="w-full max-w-full overflow-x-clip border-b border-border bg-[#090d16]/55 py-16 sm:py-20 lg:py-24"
          >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full min-w-0">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                <div className="max-w-2xl min-w-0">
                  <span className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-[#5EEAD4]">
                    TANGIBLE REVENUE HANDOVER
                  </span>
                  <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                    What your sales team actually receives.
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-slate-300">
                    CogniLeads OS does not output abstract data. It compiles complete, actionable
                    enterprise sales packages ready for immediate account executive execution.
                  </p>
                </div>

                {/* Lead Profile Selector Tabs with Autonomous Runner */}
                <div className="flex flex-wrap items-center gap-2">
                  <div className="flex flex-wrap gap-2">
                    {CONCRETE_DOSSIERS.map((dos) => {
                      const isSel = activeDossierId === dos.id;
                      return (
                        <button
                          key={dos.id}
                          type="button"
                          onClick={() => {
                            setActiveDossierId(dos.id);
                            dossierRunner.stop();
                          }}
                          className={`rounded-xl px-4 py-2 text-left font-mono text-xs transition-all cursor-pointer ${
                            isSel
                              ? "border border-[#5EEAD4] bg-[#5EEAD4]/15 text-white shadow-[0_0_15px_rgba(94,234,212,0.3)]"
                              : "border border-white/10 bg-black/40 text-slate-400 hover:border-white/20 hover:text-white"
                          }`}
                        >
                          <div className="font-semibold text-white">
                            {dos.companyName.split(" ")[0]}
                          </div>
                          <div className="text-[10px] text-[#5EEAD4]">{dos.opportunityValue}</div>
                        </button>
                      );
                    })}
                  </div>
                  <AutonomousControlBar runner={dossierRunner} accent="teal" compact />
                </div>
              </div>

              {/* Dossier Package Card */}
              <div
                key={activeDossier.id}
                className="kv-reveal-up mt-10 overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-b from-[#0e1626]/95 to-[#070b14]/95 p-5 shadow-2xl sm:p-8 min-w-0 backdrop-blur"
              >
                {/* Dossier Header */}
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded bg-teal-500/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-teal-300">
                        {activeDossier.priorityTier}
                      </span>
                      <span className="font-mono text-xs text-slate-400">
                        UDSC SCORE:{" "}
                        <strong className="text-white">{activeDossier.udscScore}/100</strong>
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-2xl font-bold text-white">
                      {activeDossier.companyName}
                    </h3>
                    <div className="mt-1 flex flex-wrap items-center gap-3 font-mono text-xs text-slate-400">
                      <span>{activeDossier.industry}</span>
                      <span>•</span>
                      <span>{activeDossier.companyScale}</span>
                      <span>•</span>
                      <span>{activeDossier.headquarters}</span>
                    </div>
                  </div>

                  <div className="rounded-xl border border-white/10 bg-black/60 p-3 text-right font-mono">
                    <div className="text-[10px] uppercase text-slate-500">Pipeline Value</div>
                    <div className="text-xl font-bold text-[#5EEAD4]">
                      {activeDossier.opportunityValue}
                    </div>
                    <div className="text-[10px] text-teal-300">{activeDossier.urgencyLabel}</div>
                  </div>
                </div>

                {/* Inbound Natural Language Message */}
                <div className="mt-6 rounded-xl border border-white/10 bg-black/40 p-4">
                  <span className="font-mono text-[10px] uppercase text-slate-500">
                    // Inbound Customer Inquiry Received:
                  </span>
                  <p className="mt-1.5 font-mono text-xs leading-relaxed text-slate-200">
                    "{activeDossier.rawInboundQuery}"
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-1.5">
                    <span className="font-mono text-[10px] text-slate-400">Detected Software:</span>
                    {activeDossier.detectedTechStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded bg-white/10 px-2 py-0.5 font-mono text-[10px] text-[#818cf8]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Handover Tabs */}
                <div className="mt-6 flex flex-wrap gap-2 border-b border-white/10 pb-4">
                  {(
                    [
                      { id: "briefing", label: "Executive Briefing Note", icon: FileText },
                      { id: "crm", label: "Automated CRM Record", icon: Database },
                      { id: "calendar", label: "Provisional Calendar Hold", icon: Calendar },
                      { id: "questions", label: "Strategic Discovery Questions", icon: HelpCircle },
                    ] as const
                  ).map((tab) => {
                    const isTab = activeDossierTab === tab.id;
                    const Icon = tab.icon;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveDossierTab(tab.id)}
                        className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-1.5 font-mono text-xs font-semibold transition-all cursor-pointer ${
                          isTab
                            ? "bg-[#5EEAD4] text-slate-950 shadow-[0_0_12px_rgba(94,234,212,0.4)]"
                            : "border border-white/10 bg-black/40 text-slate-400 hover:text-white"
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5" />
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Tab Content Display */}
                <div className="mt-6">
                  {activeDossierTab === "briefing" && (
                    <div className="space-y-4">
                      <div className="rounded-xl border border-teal-500/20 bg-teal-500/5 p-4">
                        <div className="font-mono text-xs font-bold uppercase text-teal-300">
                          Account Executive 15-Second Action Brief:
                        </div>
                        <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-200">
                          {activeDossier.executiveBriefing.map((point, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#5EEAD4]" />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-4 font-mono text-xs text-amber-300">
                        <span className="font-bold uppercase">Pre-Call Risk Guardrail:</span>{" "}
                        {activeDossier.objectionGuardrail}
                      </div>
                    </div>
                  )}

                  {activeDossierTab === "crm" && (
                    <div className="rounded-xl border border-white/10 bg-black/60 p-4 font-mono text-xs space-y-3">
                      <div className="flex flex-wrap items-center justify-between border-b border-white/10 pb-2 text-slate-400">
                        <span>
                          CRM Opportunity:{" "}
                          <strong className="text-white">{activeDossier.crmRecordId}</strong>
                        </span>
                        <span className="text-[#5EEAD4]">{activeDossier.crmStage}</span>
                      </div>
                      <div className="grid gap-3 sm:grid-cols-2">
                        <div>
                          <span className="text-slate-500">Target Entity:</span>{" "}
                          <span className="text-white">{activeDossier.companyName}</span>
                        </div>
                        <div>
                          <span className="text-slate-500">Pipeline Stage:</span>{" "}
                          <span className="text-teal-300">{activeDossier.crmStage}</span>
                        </div>
                        <div>
                          <span className="text-slate-500">Assigned Architect:</span>{" "}
                          <span className="text-white">{activeDossier.assignedOwner}</span>
                        </div>
                        <div>
                          <span className="text-slate-500">Contract Potential:</span>{" "}
                          <span className="text-[#5EEAD4] font-bold">
                            {activeDossier.opportunityValue}
                          </span>
                        </div>
                      </div>
                      <div className="border-t border-white/10 pt-2 text-[11px] text-slate-400">
                        ✓ Dispatched to Salesforce API Gateway via Scoped OAuth2. Status: HTTP 201
                        Created.
                      </div>
                    </div>
                  )}

                  {activeDossierTab === "calendar" && (
                    <div className="rounded-xl border border-white/10 bg-black/60 p-4 font-mono text-xs space-y-3">
                      <div className="flex flex-wrap items-center justify-between border-b border-white/10 pb-2 text-slate-400">
                        <span>Autonomous Calendar Hold:</span>
                        <span className="text-teal-300">Provisional Confirmed</span>
                      </div>
                      <div className="space-y-1.5 text-slate-300">
                        <div>
                          • Meeting Slot:{" "}
                          <strong className="text-white">
                            {activeDossier.calendarHoldTimestamp}
                          </strong>
                        </div>
                        <div>
                          • Lead Owner:{" "}
                          <strong className="text-white">{activeDossier.assignedOwner}</strong>
                        </div>
                        <div>
                          • Video Conference: Google Meet link generated and attached to invite
                        </div>
                        <div>
                          • Automated Notification: Slack alert dispatched to #deals-alpha channel
                        </div>
                      </div>
                    </div>
                  )}

                  {activeDossierTab === "questions" && (
                    <div className="rounded-xl border border-white/10 bg-black/60 p-4 space-y-3">
                      <div className="font-mono text-xs font-bold uppercase text-[#818cf8]">
                        AI-Curated Discovery Call Questions:
                      </div>
                      <ol className="space-y-2 text-xs leading-relaxed text-slate-300 list-decimal list-inside">
                        {activeDossier.strategicDiscoveryQuestions.map((q, idx) => (
                          <li key={idx} className="font-mono text-slate-200">
                            {q}
                          </li>
                        ))}
                      </ol>
                    </div>
                  )}
                </div>

                {/* Handover SLA Footer */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4 font-mono text-xs text-slate-400">
                  <span>
                    Assigned Rep:{" "}
                    <strong className="text-white">{activeDossier.assignedOwner}</strong>
                  </span>
                  <span>
                    Handover Latency:{" "}
                    <strong className="text-[#5EEAD4]">Sub-60 Seconds From Inbound Hit</strong>
                  </span>
                </div>
              </div>
            </div>
          </section>
        </Translate>

        {/* =========================================================================
            SECTION 06 — INTERACTIVE UDSC QUALIFICATION CALCULATOR
            ========================================================================= */}
        <Translate>
          <section
            ref={udscReveal.ref}
            className="w-full max-w-full overflow-x-clip border-b border-border bg-[#0a1120]/55 py-16 sm:py-20 lg:py-24"
          >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full min-w-0">
              <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
                <div className="min-w-0 lg:col-span-5">
                  <span className="inline-flex items-center gap-2 rounded-full border border-purple-400/30 bg-purple-400/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-purple-300">
                    <Sliders className="h-3.5 w-3.5" />
                    LIVE RUBRIC CALCULATOR
                  </span>

                  <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                    Configure and test the UDSC qualification model.
                  </h2>

                  <p className="mt-4 text-sm leading-relaxed text-slate-300">
                    CogniLeads filters incoming inquiries using four deterministic governance
                    pillars:
                    <strong> Urgency, Domain, Stack, and Capacity</strong>. Adjust the variables
                    below to observe real-time priority calibration and routing SLAs.
                  </p>

                  {/* Real-Time Calculated Score Card */}
                  <div className={`mt-8 rounded-2xl border ${udscBorder} ${udscBg} p-5 min-w-0`}>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-300">
                        CALCULATED PRIORITY TIER
                      </span>
                      <span className={`font-mono text-xs font-bold ${udscColor}`}>{udscTier}</span>
                    </div>

                    <div className="mt-3 flex items-baseline gap-2">
                      <div className="font-display text-4xl font-extrabold text-white">
                        {totalUdscScore}
                      </div>
                      <div className="font-mono text-sm text-slate-400">/ 100 PTS</div>
                    </div>

                    {/* Progress Bar */}
                    <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-white/10">
                      <div
                        className="h-full bg-gradient-to-r from-[#818cf8] via-[#5EEAD4] to-teal-300 transition-all duration-300"
                        style={{ width: `${totalUdscScore}%` }}
                      />
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3 font-mono text-xs text-slate-300">
                      <span>Routing SLA:</span>
                      <strong className="text-white">{udscSla}</strong>
                    </div>
                  </div>
                </div>

                {/* Right Interactive Controls */}
                <div className="min-w-0 lg:col-span-7">
                  <div className="rounded-2xl border border-white/15 bg-gradient-to-b from-[#0e1626] to-[#070b14] p-5 shadow-2xl backdrop-blur sm:p-7 space-y-5">
                    {/* One-Click Presets */}
                    <div>
                      <div className="flex items-center justify-between font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2">
                        <span>Load Enterprise Presets:</span>
                        <span className="text-[10px] text-teal-300">Instant Rubric Test</span>
                      </div>
                      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                        {(
                          [
                            {
                              id: "apex",
                              label: "Apex Logistics",
                              tier: "Tier Alpha · 100 pts",
                              color: "border-[#5EEAD4]/40 text-[#5EEAD4]",
                            },
                            {
                              id: "crestline",
                              label: "Crestline Wholesale",
                              tier: "Tier Beta · 69 pts",
                              color: "border-[#818cf8]/40 text-[#818cf8]",
                            },
                            {
                              id: "vanguard",
                              label: "Vanguard Care",
                              tier: "Tier Alpha · 100 pts",
                              color: "border-[#38bdf8]/40 text-[#38bdf8]",
                            },
                            {
                              id: "exploratory",
                              label: "Early Inbound",
                              tier: "Tier Gamma · 25 pts",
                              color: "border-slate-500/40 text-slate-400",
                            },
                          ] as const
                        ).map((pr) => (
                          <button
                            key={pr.id}
                            type="button"
                            onClick={() => handleApplyPreset(pr.id)}
                            className={`rounded-lg border bg-black/50 p-2 text-left font-mono text-[11px] transition-all hover:bg-white/10 cursor-pointer ${pr.color}`}
                          >
                            <div className="font-semibold truncate">{pr.label}</div>
                            <div className="text-[9px] text-slate-400 truncate">{pr.tier}</div>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Urgency Pillar */}
                    <div>
                      <div className="flex items-center justify-between font-mono text-xs text-slate-300 mb-2">
                        <span className="font-bold text-[#818cf8]">
                          U · Commercial Urgency (Max 30 pts)
                        </span>
                        <span className="text-slate-400">Selected: {scoreUrgency} pts</span>
                      </div>
                      <div className="grid grid-cols-3 gap-2">
                        {(
                          [
                            { id: "high", label: "Immediate (Q4)", pts: 30 },
                            { id: "medium", label: "1-3 Months", pts: 20 },
                            { id: "low", label: "Exploratory", pts: 10 },
                          ] as const
                        ).map((btn) => (
                          <button
                            key={btn.id}
                            type="button"
                            onClick={() => setCalcUrgency(btn.id)}
                            className={`rounded-lg border p-2.5 text-center font-mono text-xs transition-all cursor-pointer ${
                              calcUrgency === btn.id
                                ? "border-[#818cf8] bg-[#818cf8]/20 text-white font-bold"
                                : "border-white/10 bg-black/40 text-slate-400 hover:text-white"
                            }`}
                          >
                            <div>{btn.label}</div>
                            <div className="text-[10px] text-slate-500">{btn.pts} pts</div>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Domain Pillar */}
                    <div>
                      <div className="flex items-center justify-between font-mono text-xs text-slate-300 mb-2">
                        <span className="font-bold text-[#5EEAD4]">
                          D · Domain & ICP Match (Max 25 pts)
                        </span>
                        <span className="text-slate-400">Selected: {scoreDomain} pts</span>
                      </div>
                      <div className="grid grid-cols-3 gap-2">
                        {(
                          [
                            { id: "enterprise", label: "Core B2B Enterprise", pts: 25 },
                            { id: "adjacent", label: "Adjacent Commercial", pts: 18 },
                            { id: "consumer", label: "Non-ICP / Consumer", pts: 5 },
                          ] as const
                        ).map((btn) => (
                          <button
                            key={btn.id}
                            type="button"
                            onClick={() => setCalcDomain(btn.id)}
                            className={`rounded-lg border p-2.5 text-center font-mono text-xs transition-all cursor-pointer ${
                              calcDomain === btn.id
                                ? "border-[#5EEAD4] bg-[#5EEAD4]/20 text-white font-bold"
                                : "border-white/10 bg-black/40 text-slate-400 hover:text-white"
                            }`}
                          >
                            <div>{btn.label}</div>
                            <div className="text-[10px] text-slate-500">{btn.pts} pts</div>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Stack Pillar */}
                    <div>
                      <div className="flex items-center justify-between font-mono text-xs text-slate-300 mb-2">
                        <span className="font-bold text-[#38bdf8]">
                          S · Software Stack Readiness (Max 25 pts)
                        </span>
                        <span className="text-slate-400">Selected: {scoreStack} pts</span>
                      </div>
                      <div className="grid grid-cols-3 gap-2">
                        {(
                          [
                            { id: "modern", label: "Modern APIs Ready", pts: 25 },
                            { id: "semi", label: "REST Endpoints", pts: 15 },
                            { id: "legacy", label: "Legacy / No API", pts: 5 },
                          ] as const
                        ).map((btn) => (
                          <button
                            key={btn.id}
                            type="button"
                            onClick={() => setCalcStack(btn.id)}
                            className={`rounded-lg border p-2.5 text-center font-mono text-xs transition-all cursor-pointer ${
                              calcStack === btn.id
                                ? "border-[#38bdf8] bg-[#38bdf8]/20 text-white font-bold"
                                : "border-white/10 bg-black/40 text-slate-400 hover:text-white"
                            }`}
                          >
                            <div>{btn.label}</div>
                            <div className="text-[10px] text-slate-500">{btn.pts} pts</div>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Capacity Pillar */}
                    <div>
                      <div className="flex items-center justify-between font-mono text-xs text-slate-300 mb-2">
                        <span className="font-bold text-purple-400">
                          C · Capacity & Headcount Scale (Max 20 pts)
                        </span>
                        <span className="text-slate-400">Selected: {scoreCapacity} pts</span>
                      </div>
                      <div className="grid grid-cols-3 gap-2">
                        {(
                          [
                            { id: "enterprise", label: "Enterprise (100+ seats)", pts: 20 },
                            { id: "midmarket", label: "Mid-Market (20-100)", pts: 14 },
                            { id: "small", label: "Early-Stage (<20 seats)", pts: 5 },
                          ] as const
                        ).map((btn) => (
                          <button
                            key={btn.id}
                            type="button"
                            onClick={() => setCalcCapacity(btn.id)}
                            className={`rounded-lg border p-2.5 text-center font-mono text-xs transition-all cursor-pointer ${
                              calcCapacity === btn.id
                                ? "border-purple-400 bg-purple-400/20 text-white font-bold"
                                : "border-white/10 bg-black/40 text-slate-400 hover:text-white"
                            }`}
                          >
                            <div>{btn.label}</div>
                            <div className="text-[10px] text-slate-500">{btn.pts} pts</div>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </Translate>

        {/* =========================================================================
            SECTION 07 — VISUAL SYSTEM ARCHITECTURE BLUEPRINT (7-STAGE 3D SEQUENCE)
            ========================================================================= */}
        <Translate>
          <section
            ref={archRunner.containerRef}
            className="w-full max-w-full overflow-x-clip border-b border-border bg-[#090d16]/55 py-16 sm:py-20 lg:py-24"
          >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full min-w-0">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                <div className="max-w-3xl min-w-0">
                  <span className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-[#818cf8]">
                    TECHNICAL ARCHITECTURE BLUEPRINT
                  </span>
                  <h2 className="mt-4 font-display text-3xl leading-tight tracking-[-0.03em] text-white sm:text-4xl">
                    Stateful Intelligence Broker Architecture
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-[#b2afbd]">
                    CogniLeads OS decouples customer signal ingestion from sales execution through
                    modular, event-driven intelligence layers.
                  </p>
                </div>

                <AutonomousControlBar
                  runner={archRunner}
                  accent="violet"
                  compact
                  label="SIGNAL PATH"
                />
              </div>

              {/* Interactive Architecture Blueprint Schematic */}
              <div
                ref={archReveal.ref}
                className="relative mt-12 overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-b from-[#0e1626]/95 to-[#070b14]/95 p-5 sm:p-10 min-w-0 backdrop-blur"
              >
                {/* Animated Connecting Data Bus Line (Desktop 7-Column Track) */}
                <div className="hidden lg:block relative mb-6 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#38BDF8] via-[#A78BFA] to-[#5EEAD4] transition-all duration-500 ease-out"
                    style={{
                      width: `${((activeArchIdx + 1) / ARCH_BLUEPRINT_NODES.length) * 100}%`,
                    }}
                  />
                </div>

                <div className="kv-flip-stage grid gap-3 sm:grid-cols-2 lg:grid-cols-7 min-w-0 relative">
                  {ARCH_BLUEPRINT_NODES.map((node, idx) => {
                    const isActive = activeArchIdx === idx;
                    return (
                      <button
                        key={node.step}
                        type="button"
                        onClick={() => {
                          setActiveArchIdx(idx);
                          archRunner.stop();
                        }}
                        data-revealed={archReveal.hasEntered}
                        style={
                          {
                            "--kv-delay": `${idx * 85}ms`,
                            borderColor: isActive ? node.hex : `${node.hex}35`,
                            boxShadow: isActive ? `0 0 22px ${node.hex}33` : undefined,
                          } as React.CSSProperties
                        }
                        className={`kv-flip-card min-w-0 flex flex-col justify-between rounded-xl border p-4 text-left cursor-pointer ${
                          isActive ? "bg-white/[0.06]" : "bg-black/55 hover:bg-black/75"
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className="font-mono text-xs font-bold"
                              style={{ color: node.hex }}
                            >
                              {node.step}
                            </span>
                            <span
                              className={`h-2 w-2 rounded-full ${isActive && archRunner.isRunning ? "animate-ping" : ""}`}
                              style={{ backgroundColor: node.hex }}
                            />
                          </div>
                          <div className="mt-2 font-display text-sm font-semibold text-white truncate">
                            {node.name}
                          </div>
                          <div
                            className="mt-1 font-mono text-[9px] font-semibold tracking-wider uppercase truncate"
                            style={{ color: node.hex }}
                          >
                            {node.badge}
                          </div>
                        </div>
                        <div className="mt-4 border-t border-white/10 pt-2.5 font-mono text-[10px] text-slate-400">
                          {node.desc}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Active Architecture Stage Readout Bar */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-white/10 bg-black/50 px-4 py-3 font-mono text-xs">
                  <div className="flex items-center gap-2">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: ARCH_BLUEPRINT_NODES[activeArchIdx].hex }}
                    />
                    <span className="text-slate-300">
                      Active Stage{" "}
                      <strong className="text-white">
                        {ARCH_BLUEPRINT_NODES[activeArchIdx].step} ·{" "}
                        {ARCH_BLUEPRINT_NODES[activeArchIdx].name}
                      </strong>
                    </span>
                  </div>
                  <span className="text-[11px] text-slate-400">
                    Layer Function:{" "}
                    <strong className="text-white">
                      {ARCH_BLUEPRINT_NODES[activeArchIdx].role}
                    </strong>{" "}
                    · {ARCH_BLUEPRINT_NODES[activeArchIdx].desc}
                  </span>
                </div>

                <div className="mt-4 rounded-lg border border-white/10 bg-black/40 p-3.5 text-center font-mono text-xs text-slate-400">
                  Conceptual architecture visualization: Demonstrates event-driven decoupling. All
                  integration endpoints are custom-configured for existing client infrastructure.
                </div>
              </div>
            </div>
          </section>
        </Translate>

        {/* =========================================================================
            SECTION 08 — COMMERCIAL AUDIENCE & ICP (STAGGERED 3D CARDS)
            ========================================================================= */}
        <Translate>
          <section className="w-full max-w-full overflow-x-clip border-b border-border bg-[#0a1120]/50 py-16 sm:py-20 lg:py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full min-w-0">
              <div className="max-w-3xl min-w-0">
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-[#818cf8]">
                  COMMERCIAL AUDIENCE & ICP
                </span>
                <h2 className="mt-4 font-display text-3xl leading-tight tracking-[-0.03em] text-white sm:text-4xl">
                  Built for High Inbound Velocity Teams
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#b2afbd]">
                  CogniLeads OS delivers maximum ROI to commercial organizations where lead response
                  velocity directly determines enterprise deal win rates.
                </p>
              </div>

              <div
                ref={audienceReveal.ref}
                className="kv-flip-stage mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 min-w-0"
              >
                {COMMERCIAL_ICP_AUDIENCES.map((item, idx) => (
                  <div
                    key={item.title}
                    data-revealed={audienceReveal.hasEntered}
                    style={
                      {
                        "--kv-delay": `${idx * 100}ms`,
                        borderColor: `${item.hex}35`,
                      } as React.CSSProperties
                    }
                    className="kv-flip-card min-w-0 rounded-xl border bg-[#090d16]/85 p-5 shadow-lg backdrop-blur hover:-translate-y-0.5 hover:bg-[#0e1626]/90"
                  >
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span
                        className="rounded px-2 py-0.5 font-mono text-[9px] font-semibold tracking-wider uppercase"
                        style={{ backgroundColor: `${item.hex}18`, color: item.hex }}
                      >
                        {item.tag}
                      </span>
                      <span
                        className="h-1.5 w-8 rounded-full"
                        style={{ backgroundColor: `${item.hex}66` }}
                      />
                    </div>
                    <h3 className="font-display text-base font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#b5c2cf]">{item.desc}</p>
                  </div>
                ))}
              </div>

              <p className="mt-6 font-mono text-xs text-slate-400">
                CogniLeads OS is engineered for commercial organizations with real sales pipelines.
                It is not intended for non-commercial or hobbyist use cases.
              </p>
            </div>
          </section>
        </Translate>

        {/* =========================================================================
            SECTION 09 — FINAL CONVERSION CTA
            ========================================================================= */}
        <Translate>
          <section className="w-full max-w-full overflow-x-clip bg-gradient-to-b from-[#090d16]/60 to-[#050811]/85 py-20 lg:py-28">
            <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8 w-full min-w-0">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#818cf8]/30 bg-[#818cf8]/10 px-3.5 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-[#818cf8]">
                ACTIVATE REVENUE INTELLIGENCE
              </span>

              <h2 className="mt-6 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
                Your leads contain more intelligence than your systems reveal.
              </h2>

              <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
                Build a revenue intelligence infrastructure that helps your business identify,
                prioritize and act on opportunities.
              </p>

              <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row sm:items-center">
                <a
                  href={CONSULTATION_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#818cf8] px-8 text-sm font-semibold text-slate-950 transition-opacity hover:opacity-90 cursor-pointer shadow-[0_0_20px_rgba(129,140,248,0.3)]"
                >
                  <span>Book a Strategy Call</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href="/#contact"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/5 px-8 text-sm font-semibold text-white transition-colors hover:bg-white/15 cursor-pointer"
                >
                  <span>Contact Kavolith</span>
                </a>
              </div>
            </div>
          </section>
        </Translate>
      </main>

      {/* Global Route-Aware Footer */}
      <SiteFooter />
    </div>
  );
}

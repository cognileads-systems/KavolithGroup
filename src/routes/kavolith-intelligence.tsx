import { createFileRoute } from "@tanstack/react-router";
import {
  Activity,
  AlertCircle,
  AlertTriangle,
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
  Eye,
  FileText,
  Filter,
  Gauge,
  HelpCircle,
  Key,
  Layers,
  Lock,
  Network,
  Pause,
  Play,
  Radar,
  RefreshCw,
  RotateCcw,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Sliders,
  Sparkles,
  Target,
  Terminal,
  TrendingUp,
  UserCheck,
  Users,
  Workflow,
  Zap,
} from "lucide-react";
import { useState, type ReactNode } from "react";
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

export const Route = createFileRoute("/kavolith-intelligence")({
  component: KavolithIntelligencePage,
  head: () => ({
    meta: [
      {
        title: "Kavolith Intelligence // Enterprise AI Workforce & Digital Employees",
      },
      {
        name: "description",
        content:
          "We engineer digital employees that understand business context, execute operational responsibilities, interact with connected systems, and escalate decisions when human judgment is required.",
      },
      {
        property: "og:title",
        content: "Kavolith Intelligence // Enterprise AI Workforce & Digital Employees",
      },
      {
        property: "og:description",
        content:
          "We engineer digital employees that understand business context, execute operational responsibilities, interact with connected systems, and escalate decisions when human judgment is required.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://kavolith.com/kavolith-intelligence" },
      { property: "og:image", content: "https://kavolith.com/kavolith-og.png" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "Kavolith Intelligence // Enterprise AI Workforce & Digital Employees",
      },
      {
        name: "twitter:description",
        content:
          "Digital Employees. Defined Responsibilities. Controlled Execution. Autonomous operational infrastructure for modern enterprises.",
      },
    ],
    links: [{ rel: "canonical", href: "https://kavolith.com/kavolith-intelligence" }],
  }),
});

/* =========================================================================
   PINNED SCROLL ARCHITECTURE STEPS (7 LAYERS)
   ========================================================================= */

const ARCHITECTURE_SCROLL_STEPS: ScrollSceneStep[] = [
  {
    id: "layer-01-responsibility",
    eyebrow: "LAYER 01 · OPERATIONAL BOUNDARIES",
    title: "The Responsibility Layer",
    body: "Defines the digital employee's job title, functional scope, operational objectives, strict decision boundaries, and quantifiable success criteria.",
  },
  {
    id: "layer-02-context",
    eyebrow: "LAYER 02 · INSTITUTIONAL KNOWLEDGE",
    title: "The Business Context Layer",
    body: "Provides verified company knowledge bases, operating procedures, regulatory policies, service catalogues, and pricing logic.",
  },
  {
    id: "layer-03-memory",
    eyebrow: "LAYER 03 · STATEFUL CONTINUITY",
    title: "The Memory Layer",
    body: "Maintains persistent conversation context, longitudinal task history, customer account state, and cross-session audit logs.",
  },
  {
    id: "layer-04-intelligence",
    eyebrow: "LAYER 04 · REASONING & PLANNING",
    title: "The Intelligence Layer",
    body: "Executes semantic intent classification, multi-step task planning, dependency resolution, decision evaluation, and confidence scoring.",
  },
  {
    id: "layer-05-tools",
    eyebrow: "LAYER 05 · ENTERPRISE CONNECTORS",
    title: "The Tool Layer",
    body: "Interfaces directly with authorized business software via REST APIs, webhook listeners, database connectors, and messaging gateways.",
  },
  {
    id: "layer-06-execution",
    eyebrow: "LAYER 06 · CONTROLLED ACTIONS",
    title: "The Execution Layer",
    body: "Carries out approved operational actions: updating records, dispatching client messages, generating dossiers, and scheduling consultations.",
  },
  {
    id: "layer-07-governance",
    eyebrow: "LAYER 07 · GOVERNANCE & SAFETY",
    title: "The Governance Layer",
    body: "Enforces strict permission boundaries, approval gates, rate limiters, immutable audit logging, and automated human handover protocols.",
  },
];

/* =========================================================================
   AUTHORITATIVE SIMULATION STATE MACHINE
   ========================================================================= */

export type SimulationExecutionState =
  | "preview" // Browsing / initial state
  | "pending_approval" // Arrived at Phase 04 gate; human approval required
  | "approved" // Human clicked "Approve Action"
  | "revision_required" // Human clicked "Require Revision"
  | "executing" // In-flight tool execution
  | "executed" // Tool dispatch completed (Phase 05)
  | "verified" // State verified, audit sealed (Phase 06)
  | "blocked"; // Action execution blocked by revision

type SandboxRoleKey = "receptionist" | "operations" | "compliance";

interface SandboxPhase {
  number: string;
  name: string;
  status: string;
  latencyBenchmark: string;
  actionSummary: string;
  systemComponent: string;
  verificationStatus: string;
  requiresApproval?: boolean;
  riskLevel?: "LOW" | "MEDIUM" | "HIGH";
  payload: string;
}

interface SandboxScenario {
  id: string;
  name: string;
  description: string;
  inboundTrigger: string;
  phases: SandboxPhase[];
}

interface SandboxRoleConfig {
  key: SandboxRoleKey;
  title: string;
  badge: string;
  accentColor: string;
  scenarios: SandboxScenario[];
}

const SANDBOX_CONFIGS: Record<SandboxRoleKey, SandboxRoleConfig> = {
  receptionist: {
    key: "receptionist",
    title: "AI Business Receptionist",
    badge: "Commercial Inbound",
    accentColor: "#5EEAD4",
    scenarios: [
      {
        id: "apex-inbound",
        name: "Enterprise ERP Automation Inbound (Apex Systems Ltd)",
        description:
          "Intake inquiry requesting custom SAP S/4HANA ERP workflow sync and discovery call.",
        inboundTrigger:
          '{"source": "Web Consultation Form", "company": "Apex Systems Ltd", "inquiry": "We need to connect regional dispatch with SAP S/4HANA and set up sub-1-hour escalation alerts."}',
        phases: [
          {
            number: "01",
            name: "Ingestion & Validation",
            status: "VALIDATED",
            latencyBenchmark: "18ms",
            actionSummary: "Webhook event received and schema validated against RFC 8259.",
            systemComponent: "Inbound Gateway Bus",
            verificationStatus: "HMAC Signature Confirmed",
            payload: `{\n  "event_id": "evt_rec_91024",\n  "origin": "Corporate Web Inbound",\n  "sender": "a.morgan@apexsystems.demo",\n  "company_raw": "Apex Systems Ltd",\n  "schema_check": "PASSED"\n}`,
          },
          {
            number: "02",
            name: "Context Retrieval",
            status: "ENRICHED",
            latencyBenchmark: "36ms",
            actionSummary: "Semantic search queries company knowledge base and retrieves SOP V4.",
            systemComponent: "Knowledge Base RAG",
            verificationStatus: "SOP V4 Policy Bound",
            payload: `{\n  "resolved_domain": "apexsystems.demo",\n  "headcount": "120 seats",\n  "active_policies": ["Enterprise Automation SOP V4", "SLA: Sub-1-Hour"],\n  "detected_stack": ["SAP S/4HANA", "Salesforce Enterprise"]\n}`,
          },
          {
            number: "03",
            name: "Decision Planning",
            status: "PLANNED",
            latencyBenchmark: "24ms",
            actionSummary:
              "NLP parses high commercial intent (0.94); formulates CRM write & calendar hold.",
            systemComponent: "Operational Planner",
            verificationStatus: "Confidence 0.94 (High)",
            payload: `{\n  "intent_class": "Enterprise Architecture Inquiry",\n  "urgency": "High (Q4 Milestone)",\n  "formulated_actions": ["Create CRM Opportunity", "Provisional Calendar Hold"],\n  "risk_score": "LOW"\n}`,
          },
          {
            number: "04",
            name: "Governance Gate",
            status: "GATE_CHECK",
            latencyBenchmark: "12ms",
            actionSummary:
              "Evaluates action boundary: CRM opportunity write permitted; commercial pricing locked.",
            systemComponent: "Governance Enforcer",
            verificationStatus: "Pre-Sales Policy Approved",
            requiresApproval: true,
            riskLevel: "LOW",
            payload: `{\n  "policy_evaluated": "Standard Pre-Sales Boundary",\n  "requires_human_signoff": true,\n  "action_permitted": true,\n  "audit_checkpoint": "GATE_PASS_AUTONOMOUS"\n}`,
          },
          {
            number: "05",
            name: "Tool Execution",
            status: "EXECUTED",
            latencyBenchmark: "62ms",
            actionSummary: "Executes CRM record creation and dispatches calendar invite.",
            systemComponent: "Transactional Dispatcher",
            verificationStatus: "HTTP 201 Created",
            payload: `{\n  "crm_opp_id": "OPP-2026-8841",\n  "calendar_hold": "Thursday 14:00 GMT",\n  "recipient": "a.morgan@apexsystems.demo",\n  "idempotency_key": "idem_8841_apex_rec",\n  "operator_authorization": "CONFIRMED_HUMAN_SIGN_OFF"\n}`,
          },
          {
            number: "06",
            name: "Verification & Audit",
            status: "CONFIRMED",
            latencyBenchmark: "16ms",
            actionSummary: "Validates transaction state and writes tamper-proof audit journal.",
            systemComponent: "Audit Journal Ledger",
            verificationStatus: "100% Verified Match",
            payload: `{\n  "journal_id": "aud_rec_88201",\n  "hash": "sha256:7f99ab21...",\n  "notification_channel": "Slack #deals-alpha",\n  "handover_sla_met": true,\n  "governance_status": "CLOSED_COMPLETED"\n}`,
          },
        ],
      },
      {
        id: "vanguard-reschedule",
        name: "High-Priority Rescheduling (Vanguard Health Systems)",
        description:
          "Clinical director requests rescheduling executive briefing due to urgent board session.",
        inboundTrigger:
          '{"source": "Direct Email", "sender": "c.ross@vanguardhealth.demo", "subject": "Reschedule today\'s 14:00 discovery call to tomorrow 10:30"}',
        phases: [
          {
            number: "01",
            name: "Ingestion & Validation",
            status: "VALIDATED",
            latencyBenchmark: "14ms",
            actionSummary: "Inbound RFC 822 email parsed, DKIM/SPF verified.",
            systemComponent: "Mail Gateway",
            verificationStatus: "DKIM Verified",
            payload: `{\n  "email_id": "msg_99410",\n  "sender": "c.ross@vanguardhealth.demo",\n  "subject": "Reschedule today's 14:00 discovery call",\n  "security_tier": "CONFIRMED_TENANT"\n}`,
          },
          {
            number: "02",
            name: "Context Retrieval",
            status: "ENRICHED",
            latencyBenchmark: "28ms",
            actionSummary:
              "Retrieves active opportunity #OPP-2026-9104 and architect calendar availability.",
            systemComponent: "State Memory Bus",
            verificationStatus: "Calendar Synced",
            payload: `{\n  "opportunity_id": "OPP-2026-9104",\n  "account": "Vanguard Health Systems",\n  "assigned_architect": "Dr. Elena Rostova",\n  "requested_slot": "Tomorrow 10:30 GMT (Available)"\n}`,
          },
          {
            number: "03",
            name: "Decision Planning",
            status: "PLANNED",
            latencyBenchmark: "20ms",
            actionSummary:
              "Plans calendar mutation: cancel old slot, secure new slot, notify attendees.",
            systemComponent: "Calendar Planner",
            verificationStatus: "Conflict Zero Confirmed",
            payload: `{\n  "action": "RESCHEDULE_EVENT",\n  "old_slot": "Today 14:00 GMT",\n  "new_slot": "Tomorrow 10:30 GMT",\n  "attendees": ["c.ross@vanguardhealth.demo", "e.rostova@kavolith.com"]\n}`,
          },
          {
            number: "04",
            name: "Governance Gate",
            status: "GATE_CHECK",
            latencyBenchmark: "10ms",
            actionSummary:
              "Verifies reschedule boundary: calendar mutation requires operator sign-off for Tier-Alpha accounts.",
            systemComponent: "Policy Gate",
            verificationStatus: "Sign-Off Required",
            requiresApproval: true,
            riskLevel: "MEDIUM",
            payload: `{\n  "policy": "Tier Alpha Reschedule Clause",\n  "requires_operator_signoff": true,\n  "human_gate": "ARMED_AWAITING_DECISION"\n}`,
          },
          {
            number: "05",
            name: "Tool Execution",
            status: "EXECUTED",
            latencyBenchmark: "54ms",
            actionSummary: "Google Calendar API updated; updated invite and Meet link dispatched.",
            systemComponent: "Calendar API Hook",
            verificationStatus: "HTTP 200 OK",
            payload: `{\n  "event_id": "cal_evt_991204",\n  "status": "RESCHEDULED",\n  "new_timestamp": "Tomorrow 10:30 GMT",\n  "calendar_sync_id": "sync_ok_9410",\n  "signoff_by": "Human Operator Verified"\n}`,
          },
          {
            number: "06",
            name: "Verification & Audit",
            status: "CONFIRMED",
            latencyBenchmark: "14ms",
            actionSummary:
              "Audit ledger confirms both parties received update; CRM timestamp refreshed.",
            systemComponent: "Audit Journal",
            verificationStatus: "Ledger Stamped",
            payload: `{\n  "journal_id": "aud_cal_9180",\n  "hash": "sha256:3a180f9...",\n  "rep_notified": true,\n  "status": "SUCCESSFUL_DISPATCH"\n}`,
          },
        ],
      },
    ],
  },
  operations: {
    key: "operations",
    title: "AI Operations Assistant",
    badge: "Internal Runbook",
    accentColor: "#818cf8",
    scenarios: [
      {
        id: "incident-triage",
        name: "Production Incident Triage (Jira Ticket #INC-9482)",
        description:
          "API latency surge alert on customer integration endpoint triggers runbook execution.",
        inboundTrigger:
          '{"alert_source": "Datadog / PagerDuty", "incident_id": "INC-9482", "metric": "p99_latency > 850ms", "service": "partner-webhook-gateway"}',
        phases: [
          {
            number: "01",
            name: "Ingestion & Validation",
            status: "VALIDATED",
            latencyBenchmark: "12ms",
            actionSummary: "High-priority PagerDuty webhook received and authenticated.",
            systemComponent: "Alert Gateway",
            verificationStatus: "PagerDuty Key Validated",
            payload: `{\n  "alert_id": "pd_alert_8820",\n  "severity": "P2_HIGH",\n  "impacted_service": "partner-webhook-gateway",\n  "current_p99": "890ms (threshold: 400ms)"\n}`,
          },
          {
            number: "02",
            name: "Context Retrieval",
            status: "ENRICHED",
            latencyBenchmark: "32ms",
            actionSummary: "Retrieves Incident Response SOP V3 and recent deployment commit logs.",
            systemComponent: "Runbook Vector Store",
            verificationStatus: "SOP V3 Active",
            payload: `{\n  "matching_runbook": "RUNBOOK-NET-LATENCY-04",\n  "last_deploy": "Release v4.2.1 (45 mins ago)",\n  "active_oncall": "Lead DevOps Architect",\n  "safe_actions": ["Flush Redis Cache", "Scale Replicas +2"]\n}`,
          },
          {
            number: "03",
            name: "Decision Planning",
            status: "PLANNED",
            latencyBenchmark: "22ms",
            actionSummary:
              "Proposes mitigation: provision 2 standby worker pods and notify on-call channel.",
            systemComponent: "Operational Planner",
            verificationStatus: "Plan Formulated",
            payload: `{\n  "action_graph": [\n    {"step": 1, "action": "SCALE_DEPLOYMENT", "replicas": 4},\n    {"step": 2, "action": "POST_SLACK_INCIDENT_WAR_ROOM"}\n  ],\n  "risk_tier": "MEDIUM"\n}`,
          },
          {
            number: "04",
            name: "Governance Gate",
            status: "GATE_CHECK",
            latencyBenchmark: "15ms",
            actionSummary:
              "Kubernetes pod scaling requires operational sign-off: horizontal scale to 4 pods evaluated.",
            systemComponent: "Infrastructure Guardrail",
            verificationStatus: "Approval Required",
            requiresApproval: true,
            riskLevel: "MEDIUM",
            payload: `{\n  "guardrail": "Max 6 Pods Autonomy",\n  "current_replicas": 2,\n  "target_replicas": 4,\n  "status": "AWAITING_OPERATOR_SIGN_OFF"\n}`,
          },
          {
            number: "05",
            name: "Tool Execution",
            status: "EXECUTED",
            latencyBenchmark: "110ms",
            actionSummary:
              "Kubernetes API dispatches deployment scale; pods achieve healthy status.",
            systemComponent: "K8s API Connector",
            verificationStatus: "HTTP 200 Replicas Ready",
            payload: `{\n  "k8s_deployment": "webhook-worker",\n  "ready_replicas": 4,\n  "p99_latency_post": "142ms",\n  "incident_status": "MITIGATED",\n  "operator_auth": "GRANTED"\n}`,
          },
          {
            number: "06",
            name: "Verification & Audit",
            status: "CONFIRMED",
            latencyBenchmark: "18ms",
            actionSummary: "Jira ticket updated with post-mortem telemetry; incident resolved.",
            systemComponent: "Jira API & Audit",
            verificationStatus: "Ticket #INC-9482 Resolved",
            payload: `{\n  "jira_key": "INC-9482",\n  "resolution": "AUTO_MITIGATED_SCALING",\n  "audit_hash": "sha256:9c1044bb...",\n  "closed_by": "Digital Employee & Verified by DevOps"\n}`,
          },
        ],
      },
      {
        id: "batch-sync",
        name: "Scheduled Batch Data Sync & Cache Refresh",
        description:
          "Nightly synchronization between enterprise billing database and reporting warehouse.",
        inboundTrigger:
          '{"cron": "0 02 * * *", "job": "billing_warehouse_sync", "expected_rows": 12400}',
        phases: [
          {
            number: "01",
            name: "Ingestion & Validation",
            status: "VALIDATED",
            latencyBenchmark: "10ms",
            actionSummary: "Cron scheduler trigger parsed; database connection health verified.",
            systemComponent: "Cron Event Engine",
            verificationStatus: "DB Health 100%",
            payload: `{\n  "job_id": "cron_sync_0200",\n  "source_db": "Production Billing DB",\n  "target_dw": "Snowflake DW",\n  "expected_rows": 12400\n}`,
          },
          {
            number: "02",
            name: "Context Retrieval",
            status: "ENRICHED",
            latencyBenchmark: "24ms",
            actionSummary: "Checks schema version compatibility and table lock status.",
            systemComponent: "Schema Catalog",
            verificationStatus: "Schema V7 Match",
            payload: `{\n  "schema_version": "v7.12",\n  "active_locks": 0,\n  "maintenance_window": "OPEN (02:00 - 04:00 UTC)"\n}`,
          },
          {
            number: "03",
            name: "Decision Planning",
            status: "PLANNED",
            latencyBenchmark: "18ms",
            actionSummary:
              "Plans chunked batch sync with automatic rollback on row count mismatch.",
            systemComponent: "Sync Planner",
            verificationStatus: "Batch Strategy Ready",
            payload: `{\n  "batch_size": 2000,\n  "checksum_mode": "MD5_BLOCK",\n  "rollback_enabled": true\n}`,
          },
          {
            number: "04",
            name: "Governance Gate",
            status: "GATE_CHECK",
            latencyBenchmark: "8ms",
            actionSummary:
              "Nightly maintenance window: batch execution permitted under existing SOP authorization.",
            systemComponent: "IAM Governance",
            verificationStatus: "Least Privilege Verified",
            requiresApproval: false,
            riskLevel: "LOW",
            payload: `{\n  "source_scope": "READ_ONLY",\n  "target_scope": "APPEND_ONLY",\n  "gate": "AUTOMATED_PASS_SCHEDULED"\n}`,
          },
          {
            number: "05",
            name: "Tool Execution",
            status: "EXECUTED",
            latencyBenchmark: "420ms",
            actionSummary: "12,400 rows transferred, indexed, and analytics cache purged.",
            systemComponent: "ETL Tool Bus",
            verificationStatus: "12,400 / 12,400 Verified",
            payload: `{\n  "rows_synced": 12400,\n  "errors": 0,\n  "duration": "1.42s",\n  "cache_cleared": "billing_summary_cache"\n}`,
          },
          {
            number: "06",
            name: "Verification & Audit",
            status: "CONFIRMED",
            latencyBenchmark: "14ms",
            actionSummary:
              "Checksum match confirmed; job report published to operations dashboard.",
            systemComponent: "Audit Journal",
            verificationStatus: "Checksum 100% Match",
            payload: `{\n  "audit_journal_id": "aud_etl_9941",\n  "status": "COMPLETED_SUCCESS",\n  "next_run": "Tomorrow 02:00 UTC"\n}`,
          },
        ],
      },
    ],
  },
  compliance: {
    key: "compliance",
    title: "AI Compliance Officer",
    badge: "Risk & Privacy",
    accentColor: "#38bdf8",
    scenarios: [
      {
        id: "vendor-nda",
        name: "Cross-Border Vendor NDA & Data Privacy Assessment",
        description:
          "New SaaS vendor contract evaluated against GDPR, HIPAA, and ISO 27001 requirements.",
        inboundTrigger:
          '{"vendor": "CloudTelemetry Corp", "document": "DPA_Vendor_Agreement_v2.pdf", "data_transferred": ["User Analytics", "IP Addresses"]}',
        phases: [
          {
            number: "01",
            name: "Ingestion & Validation",
            status: "VALIDATED",
            latencyBenchmark: "22ms",
            actionSummary:
              "PDF document parsed into structured clauses; cryptographic hash computed.",
            systemComponent: "Document Ingestion",
            verificationStatus: "SHA-256 Stamped",
            payload: `{\n  "doc_id": "dpa_99120",\n  "vendor": "CloudTelemetry Corp",\n  "clause_count": 48,\n  "jurisdiction": "EU / UK"\n}`,
          },
          {
            number: "02",
            name: "Context Retrieval",
            status: "ENRICHED",
            latencyBenchmark: "45ms",
            actionSummary:
              "Cross-references clauses against company Information Security Policy & Standard Contractual Clauses (SCCs).",
            systemComponent: "Compliance Vector Store",
            verificationStatus: "SCC Rubric Bound",
            payload: `{\n  "required_standards": ["GDPR Art. 28", "ISO 27001 Annex A.15", "HIPAA BAA"],\n  "mandatory_clauses": ["Audit Right", "72h Breach Notification", "Zero Sub-Processor Delegation"]\n}`,
          },
          {
            number: "03",
            name: "Decision Planning",
            status: "PLANNED",
            latencyBenchmark: "38ms",
            actionSummary:
              "Detects missing clause: 72h breach notification specifies 5 business days instead of 72 hours.",
            systemComponent: "Legal NLP Engine",
            verificationStatus: "1 Exception Flagged",
            payload: `{\n  "compliance_score": "92%",\n  "identified_gap": "Clause 14.2 specifies 5-day breach notice (Standard requires 72h)",\n  "recommendation": "Redline Clause 14.2 before signature"\n}`,
          },
          {
            number: "04",
            name: "Governance Gate",
            status: "GATE_CHECK",
            latencyBenchmark: "14ms",
            actionSummary:
              "Contract execution boundary: AI cannot sign legal agreements; generates redline briefing for General Counsel sign-off.",
            systemComponent: "Executive Escalation Gate",
            verificationStatus: "Human Sign-off Mandatory",
            requiresApproval: true,
            riskLevel: "HIGH",
            payload: `{\n  "policy_rule": "Contract Execution Requires General Counsel Signature",\n  "autonomous_sign_permitted": false,\n  "handover_state": "DISPATCH_LEGAL_BRIEF",\n  "requires_human_signoff": true\n}`,
          },
          {
            number: "05",
            name: "Tool Execution",
            status: "EXECUTED",
            latencyBenchmark: "85ms",
            actionSummary:
              "Generates annotated DOCX redline and creates review task in Ironclad / DocuSign queue.",
            systemComponent: "Contract Lifecycle API",
            verificationStatus: "Review Task #LEG-410 Created",
            payload: `{\n  "task_created": "LEG-410",\n  "assigned_to": "General Counsel",\n  "redline_attached": "DPA_Vendor_Agreement_REDLINE.docx",\n  "operator_approval": "CONFIRMED"\n}`,
          },
          {
            number: "06",
            name: "Verification & Audit",
            status: "CONFIRMED",
            latencyBenchmark: "16ms",
            actionSummary: "Immutable audit ledger records clause diff and notification receipt.",
            systemComponent: "Audit Journal",
            verificationStatus: "Tamper-Proof Stamped",
            payload: `{\n  "journal_id": "aud_leg_8819",\n  "status": "AWAITING_HUMAN_SIGNATURE",\n  "audit_hash": "sha256:4d8a11bc..."\n}`,
          },
        ],
      },
      {
        id: "iam-elevation",
        name: "Privileged Access IAM Token Elevation Request",
        description:
          "Engineer requests temporary production database read access for incident investigation.",
        inboundTrigger:
          '{"requester": "engineer_mark", "resource": "prod-db-cluster", "duration": "2 hours", "justification": "Incident #INC-9482 root-cause trace"}',
        phases: [
          {
            number: "01",
            name: "Ingestion & Validation",
            status: "VALIDATED",
            latencyBenchmark: "12ms",
            actionSummary:
              "IAM elevation request received with MFA token and active incident link.",
            systemComponent: "IAM Gateway",
            verificationStatus: "MFA Validated",
            payload: `{\n  "request_id": "iam_req_4410",\n  "user": "mark.dev@kavolith.com",\n  "role_requested": "prod-read-temporary",\n  "linked_incident": "INC-9482"\n}`,
          },
          {
            number: "02",
            name: "Context Retrieval",
            status: "ENRICHED",
            latencyBenchmark: "26ms",
            actionSummary:
              "Validates incident state in Jira: confirms INC-9482 is currently open and assigned to user.",
            systemComponent: "Context Validator",
            verificationStatus: "Incident Correlation Verified",
            payload: `{\n  "incident_valid": true,\n  "engineer_assigned": true,\n  "max_allowed_ttl": "2 hours",\n  "masking_policy": "PII_FIELDS_MASKED"\n}`,
          },
          {
            number: "03",
            name: "Decision Planning",
            status: "PLANNED",
            latencyBenchmark: "18ms",
            actionSummary:
              "Plans scoped 2-hour read-only token with automatic revocation and PII data masking.",
            systemComponent: "Security Planner",
            verificationStatus: "Least Privilege Enforced",
            payload: `{\n  "token_type": "EPHEMERAL_SCOPED_JWT",\n  "ttl": "7200 seconds",\n  "pii_masking": "ACTIVE",\n  "export_blocked": true\n}`,
          },
          {
            number: "04",
            name: "Governance Gate",
            status: "GATE_CHECK",
            latencyBenchmark: "10ms",
            actionSummary:
              "Production access rule: requires Security Officer sign-off. High risk boundary enforced.",
            systemComponent: "Two-Person Gate",
            verificationStatus: "Approval Required",
            requiresApproval: true,
            riskLevel: "HIGH",
            payload: `{\n  "rule": "Two-Person Rule For Production DB Access",\n  "requires_approval": true,\n  "approver": "Security Operations Lead"\n}`,
          },
          {
            number: "05",
            name: "Tool Execution",
            status: "EXECUTED",
            latencyBenchmark: "45ms",
            actionSummary:
              "Upon approval, AWS STS generates temporary credentials with 2-hour TTL.",
            systemComponent: "AWS STS / Vault",
            verificationStatus: "Token Issued",
            payload: `{\n  "sts_token_id": "tok_ephem_9104",\n  "expires_at": "12:14:02 UTC",\n  "audit_logging": "FULL_SQL_RECORDING",\n  "signoff_confirmed": true\n}`,
          },
          {
            number: "06",
            name: "Verification & Audit",
            status: "CONFIRMED",
            latencyBenchmark: "12ms",
            actionSummary:
              "Audit ledger records token creation; scheduled revocation timer initiated.",
            systemComponent: "SIEM & Audit",
            verificationStatus: "Revocation Scheduled",
            payload: `{\n  "journal_id": "aud_iam_1044",\n  "hash": "sha256:1a884f...",\n  "auto_revoke_at": "12:14:02 UTC"\n}`,
          },
        ],
      },
    ],
  },
};

/* =========================================================================
   AUTONOMY MATRIX DETAILED ACTIONS
   ========================================================================= */

interface AutonomyActionDetail {
  action: string;
  level: string;
  oversight: string;
  guardrail: string;
  scopedTokens: string;
  rateLimit: string;
  idempotencyPolicy: string;
  escalationRule: string;
}

const AUTONOMY_MATRIX_DATA: AutonomyActionDetail[] = [
  {
    action: "Information retrieval",
    level: "Autonomous",
    oversight: "Audit Log Only",
    guardrail: "Read-Only Scopes",
    scopedTokens: "OAuth2: read:tenant:knowledge, read:company:sop",
    rateLimit: "120 requests/minute with exponential backoff",
    idempotencyPolicy: "Safe idempotent read. Cache TTL: 300 seconds.",
    escalationRule: "Zero escalation required on verified tenant documents.",
  },
  {
    action: "Data classification",
    level: "Autonomous",
    oversight: "Confidence Scoring",
    guardrail: "Threshold Guardrails",
    scopedTokens: "nlp:intent:classify, firmographics:resolve",
    rateLimit: "60 items/minute batch or stream",
    idempotencyPolicy: "Deterministic classification vector cached by hash.",
    escalationRule: "If semantic confidence drops below 0.85, escalate to human queue.",
  },
  {
    action: "Draft creation",
    level: "Autonomous",
    oversight: "Pre-Review Staging",
    guardrail: "No Auto-Send Flag",
    scopedTokens: "drafts:write:staged, email:prepare:template",
    rateLimit: "40 drafts/minute per tenant",
    idempotencyPolicy: "Drafts created with unique draft_uuid. No direct outbound dispatch.",
    escalationRule: "Review prompt delivered to human rep before any customer dispatch.",
  },
  {
    action: "Internal record updates",
    level: "Configurable",
    oversight: "Policy-Defined",
    guardrail: "Idempotency Checks",
    scopedTokens: "crm:records:write, jira:tickets:mutate",
    rateLimit: "30 mutations/minute with lock verification",
    idempotencyPolicy: "Strict RFC 7396 merge patch with idempotency key deduplication.",
    escalationRule: "Replay conflicts or field validation errors trigger operations alert.",
  },
  {
    action: "Customer communication",
    level: "Permission Controlled",
    oversight: "Active Review Optional",
    guardrail: "Template & SOP Bounds",
    scopedTokens: "messaging:send:verified_templates_only",
    rateLimit: "10 dispatches/minute per customer channel",
    idempotencyPolicy: "One outbound message per customer event ID. Replays rejected.",
    escalationRule: "Unrecognized intent or negative sentiment triggers human takeover.",
  },
  {
    action: "Financial actions",
    level: "Approval Required",
    oversight: "Human Sign-Off Mandatory",
    guardrail: "Zero Execution Without Approval",
    scopedTokens: "finance:propose:quote (no execute permission)",
    rateLimit: "Zero autonomous mutations permitted",
    idempotencyPolicy: "Two-person dual authorization cryptographically enforced.",
    escalationRule: "Hard stop. Requires human CFO or authorized Director MFA sign-off.",
  },
  {
    action: "High-impact decisions",
    level: "Human Controlled",
    oversight: "Executive Handover",
    guardrail: "Advisory Dossier Assembly Only",
    scopedTokens: "advisory:dossier:assemble, alert:escalate",
    rateLimit: "Immediate priority queue dispatch",
    idempotencyPolicy: "Dossier hash stamped in tamper-proof audit journal.",
    escalationRule:
      "System compiles structured briefing dossier and yields complete control to human leaders.",
  },
];

/* =========================================================================
   MAIN COMPONENT
   ========================================================================= */

function KavolithIntelligencePage() {
  // Hero interactive role switcher & progressive 5-stage highlight (Autonomous Engine)
  const [heroActiveRole, setHeroActiveRole] = useState<"receptionist" | "operations">(
    "receptionist",
  );
  const [heroCardStep, setHeroCardStep] = useState<number>(0);

  // Catalog interactive role (Autonomous Engine)
  const [catalogRole, setCatalogRole] = useState<
    "receptionist" | "operations" | "sales" | "research"
  >("receptionist");

  // Operational Lifecycle auto-pulse indicator (Autonomous Engine)
  const [activeLifecycleStage, setActiveLifecycleStage] = useState(0);

  // Interactive Multi-Role Sandbox State
  const [sandboxRole, setSandboxRole] = useState<SandboxRoleKey>("receptionist");
  const [sandboxScenarioIdx, setSandboxScenarioIdx] = useState<number>(0);
  const [sandboxPhaseIdx, setSandboxPhaseIdx] = useState<number>(0);

  // Central Authoritative State Machine
  const [simulationState, setSimulationState] = useState<SimulationExecutionState>("preview");
  const [revisionNote, setRevisionNote] = useState<string>("");
  const [copiedPayload, setCopiedPayload] = useState<boolean>(false);

  // Autonomy Matrix Interactive Selection (Autonomous Progressive Scan)
  const [selectedMatrixAction, setSelectedMatrixAction] = useState<number>(0);

  // Viewport reveals for staggered card grids
  const problemReveal = useInViewportReveal(0.14);
  const vsTableReveal = useInViewportReveal(0.14);

  // Active Sandbox Config & Phase
  const activeRoleConfig = SANDBOX_CONFIGS[sandboxRole];
  const activeScenario =
    activeRoleConfig.scenarios[sandboxScenarioIdx] || activeRoleConfig.scenarios[0];
  const basePhase = activeScenario.phases[sandboxPhaseIdx] || activeScenario.phases[0];

  // Gate & terminal hold state
  const canGoBack = sandboxPhaseIdx > 0;
  const isBlockedByApproval =
    sandboxPhaseIdx === 3 && Boolean(basePhase.requiresApproval) && simulationState !== "approved";
  const canAdvanceNext = sandboxPhaseIdx < activeScenario.phases.length - 1 && !isBlockedByApproval;
  const isSandboxAtReceipt = sandboxPhaseIdx >= activeScenario.phases.length - 1;
  const sandboxExternalHold =
    isBlockedByApproval || isSandboxAtReceipt || simulationState === "revision_required";
  const sandboxHoldLabel =
    simulationState === "revision_required"
      ? "REVISION REQUIRED"
      : isBlockedByApproval
        ? "APPROVAL GATE ARMED"
        : isSandboxAtReceipt
          ? "RECEIPT SEALED"
          : undefined;

  // 1. Hero Mission Control Autonomous Runner (left-to-right card pulse + role switch)
  const heroRunner = useAutonomousRunner({
    intervalMs: 1650,
    onTick: () => {
      setHeroCardStep((prev) => {
        const next = (prev + 1) % 5;
        if (next === 0) {
          setHeroActiveRole((r) => (r === "receptionist" ? "operations" : "receptionist"));
        }
        return next;
      });
    },
  });

  // 2. Operational Lifecycle 6-Stage Autonomous Runner (left-to-right progression)
  const lifecycleRunner = useAutonomousRunner({
    intervalMs: 2000,
    onTick: () => {
      setActiveLifecycleStage((prev) => (prev + 1) % 6);
    },
  });

  // 3. Workforce Portfolio Catalog Runner
  const catalogRunner = useAutonomousRunner({
    intervalMs: 5200,
    onTick: () => {
      const roles: Array<"receptionist" | "operations" | "sales" | "research"> = [
        "receptionist",
        "operations",
        "sales",
        "research",
      ];
      setCatalogRole((prev) => roles[(roles.indexOf(prev) + 1) % roles.length]);
    },
  });

  // 4. Authoritative Sandbox Runner (Automatically starts in view, strictly halts at Phase 04 Gate & Final Receipt!)
  const sandboxRunner = useAutonomousRunner({
    intervalMs: 2600,
    externalHold: sandboxExternalHold,
    holdLabel: sandboxHoldLabel,
    onTick: () => {
      const nextIdx = sandboxPhaseIdx + 1;
      if (nextIdx >= activeScenario.phases.length) return;

      // Never advance past an armed Phase 04 gate
      if (sandboxPhaseIdx === 3 && basePhase.requiresApproval && simulationState !== "approved") {
        return;
      }

      const nextPhaseObj = activeScenario.phases[nextIdx];
      if (
        nextIdx === 3 &&
        nextPhaseObj.requiresApproval &&
        simulationState !== "approved" &&
        simulationState !== "revision_required"
      ) {
        setSimulationState("pending_approval");
        setSandboxPhaseIdx(nextIdx);
        return;
      }

      if (
        nextIdx === 4 &&
        (simulationState === "approved" || !activeScenario.phases[3].requiresApproval)
      ) {
        setSimulationState("executed");
      } else if (
        nextIdx === 5 &&
        (simulationState === "approved" ||
          simulationState === "executed" ||
          !activeScenario.phases[3].requiresApproval)
      ) {
        setSimulationState("verified");
      }

      setSandboxPhaseIdx(nextIdx);
    },
  });

  // 5. Autonomy Matrix Progressive Policy Scanner
  const matrixRunner = useAutonomousRunner({
    intervalMs: 3600,
    onTick: () => {
      setSelectedMatrixAction((prev) => (prev + 1) % AUTONOMY_MATRIX_DATA.length);
    },
  });

  const handleNextPhase = () => {
    if (!canAdvanceNext) return;
    const nextIdx = sandboxPhaseIdx + 1;
    if (nextIdx >= activeScenario.phases.length) return; // Bounded, no wrap

    // If entering phase 4
    if (
      nextIdx === 3 &&
      activeScenario.phases[3].requiresApproval &&
      simulationState !== "approved" &&
      simulationState !== "revision_required"
    ) {
      setSimulationState("pending_approval");
    } else if (nextIdx === 4 && simulationState === "approved") {
      setSimulationState("executed");
    } else if (
      nextIdx === 5 &&
      (simulationState === "approved" || simulationState === "executed")
    ) {
      setSimulationState("verified");
    }
    setSandboxPhaseIdx(nextIdx);
  };

  const handleBackPhase = () => {
    if (!canGoBack) return;
    setSandboxPhaseIdx((prev) => prev - 1); // Bounded, no wrap
  };

  const handleSelectPhase = (targetIdx: number) => {
    sandboxRunner.stop();
    if (targetIdx <= 3) {
      if (
        targetIdx === 3 &&
        activeScenario.phases[3].requiresApproval &&
        simulationState !== "approved" &&
        simulationState !== "revision_required"
      ) {
        setSimulationState("pending_approval");
      }
      setSandboxPhaseIdx(targetIdx);
      return;
    }

    // Direct selection of Phase 05/06:
    // Permitted for inspection, but does NOT fabricate execution if not approved!
    if (
      simulationState === "approved" ||
      simulationState === "executed" ||
      simulationState === "verified"
    ) {
      if (targetIdx === 4) setSimulationState("executed");
      if (targetIdx === 5) setSimulationState("verified");
    }
    setSandboxPhaseIdx(targetIdx);
  };

  // Approval Gate Actions
  const handleApproveAction = () => {
    setSimulationState("approved");
    setRevisionNote("");
  };

  const handleRequireRevision = () => {
    sandboxRunner.stop(); // Stop automatic progression immediately!
    setSimulationState("revision_required");
    setRevisionNote(
      "Operator flagged: Parameters exceed operational risk tolerance. Scope re-draft and tightened credential limits required before API dispatch.",
    );
  };

  const handleResubmitRevisedProposal = () => {
    // Simulates the digital employee returning revised parameters for renewed sign-off
    setSimulationState("pending_approval");
    setRevisionNote(
      "Revised proposal generated with tightened permission bounds. Ready for renewed operator evaluation.",
    );
  };

  const handleReplayScenario = () => {
    setSandboxPhaseIdx(0);
    setSimulationState("preview");
    setRevisionNote("");
    sandboxRunner.resume();
  };

  const handleRoleSwitch = (newRole: SandboxRoleKey) => {
    setSandboxRole(newRole);
    setSandboxScenarioIdx(0);
    setSandboxPhaseIdx(0);
    setSimulationState("preview");
    setRevisionNote("");
    sandboxRunner.resume();
  };

  const handleScenarioSwitch = (idx: number) => {
    setSandboxScenarioIdx(idx);
    setSandboxPhaseIdx(0);
    setSimulationState("preview");
    setRevisionNote("");
    sandboxRunner.resume();
  };

  // Copy helper
  const handleCopyPayload = (text: string) => {
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(text);
      setCopiedPayload(true);
      setTimeout(() => setCopiedPayload(false), 2000);
    }
  };

  // Derive Truthful Phase Presentation based on Authoritative Simulation State
  const isPhase5or6 = sandboxPhaseIdx >= 4;
  const isPhaseHaltedByRevision = isPhase5or6 && simulationState === "revision_required";
  const isPhaseStagedAwaitingApproval =
    isPhase5or6 && (simulationState === "pending_approval" || simulationState === "preview");

  let displayStatus = basePhase.status;
  let displaySummary = basePhase.actionSummary;
  let displayVerification = basePhase.verificationStatus;
  let displayPayload = basePhase.payload;

  if (sandboxPhaseIdx === 3) {
    if (simulationState === "revision_required") {
      displayStatus = "REVISION_REQUIRED (HALTED)";
      displaySummary =
        "Action execution halted: Operator flagged parameters. Scope re-draft required.";
      displayVerification = "Escalation Flag Active";
    } else if (simulationState === "approved") {
      displayStatus = "APPROVED BY OPERATOR";
      displaySummary = "Human sign-off granted. Action cleared for transactional API execution.";
      displayVerification = "Human Sign-off Verified";
    } else if (simulationState === "pending_approval") {
      displayStatus = "AWAITING OPERATOR DECISION";
      displaySummary =
        "Governance checkpoint reached: Operator decision required before tool dispatch.";
      displayVerification = "Gate Armed";
    }
  } else if (sandboxPhaseIdx === 4) {
    if (isPhaseHaltedByRevision) {
      displayStatus = "BLOCKED (REVISION REQUIRED)";
      displaySummary =
        "Execution strictly blocked. No production mutations permitted while revision is pending.";
      displayVerification = "0 Calls Dispatched (Protected)";
      displayPayload = `{\n  "execution_status": "BLOCKED",\n  "reason": "OPERATOR_REVISION_REQUIRED",\n  "checkpoint": "GATE_04_FAILED_HUMAN_SIGN_OFF",\n  "mutations_dispatched": 0,\n  "api_calls_executed": 0,\n  "remediation": "Return to Phase 04 to re-evaluate revised parameters before execution can proceed."\n}`;
    } else if (isPhaseStagedAwaitingApproval) {
      displayStatus = "STAGED (AWAITING APPROVAL)";
      displaySummary =
        "Proposed tool execution staged in memory. Dispatches only upon Phase 04 human sign-off.";
      displayVerification = "Staged / Not Yet Dispatched";
      displayPayload = `{\n  "status": "STAGED_AWAITING_APPROVAL",\n  "target_service": "CRM & Calendar Gateway",\n  "dispatched": false,\n  "warning": "Inspection only. Execution takes place only after Phase 04 human approval."\n}`;
    }
  } else if (sandboxPhaseIdx === 5) {
    if (isPhaseHaltedByRevision) {
      displayStatus = "ESCALATION RECORDED";
      displaySummary = "Audit journal sealed operator revision request. Execution frozen.";
      displayVerification = "Escalation Journal Sealed";
      displayPayload = `{\n  "audit_journal_id": "aud_escalation_halt_8820",\n  "event_status": "EXECUTION_HALTED_BY_OPERATOR",\n  "governance_checkpoint": "REVISION_REQUIRED",\n  "tamper_proof_checksum": "sha256:e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",\n  "immutable_log": "No production mutations occurred. Execution was halted safely at governance gate."\n}`;
    } else if (isPhaseStagedAwaitingApproval) {
      displayStatus = "AWAITING VERIFICATION";
      displaySummary =
        "Dual-pass state verification executes only after Phase 04 approval and Phase 05 dispatch.";
      displayVerification = "Pending Prior Execution";
      displayPayload = `{\n  "audit_journal": "PENDING_EXECUTION",\n  "verification_status": "AWAITING_HUMAN_APPROVAL",\n  "note": "Final receipt sealed only after approved execution."\n}`;
    }
  }

  // Visual components rendered inside Pinned ScrollScrubScene
  function renderArchitectureVisual(index: number): ReactNode {
    switch (index) {
      case 0:
        return (
          <div className="relative w-full max-w-full overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-b from-[#0e1626] to-[#070b14] p-5 shadow-2xl backdrop-blur sm:p-8">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <span className="font-mono text-xs text-[#5EEAD4]">
                LAYER 01 · OPERATIONAL BOUNDARIES
              </span>
              <span className="rounded bg-teal-500/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-teal-300">
                ROLE ENFORCED
              </span>
            </div>

            <div className="mt-6 space-y-3">
              <div className="rounded-xl border border-white/10 bg-black/60 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-slate-400">
                  <span>
                    Job Scope: <strong className="text-white">AI Business Receptionist</strong>
                  </span>
                  <span className="text-teal-300">Active Perimeter</span>
                </div>
                <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  <div className="min-w-0 rounded border border-teal-500/20 bg-teal-500/5 p-2 text-slate-300">
                    <span className="text-teal-300 font-semibold font-mono text-[10px] block">
                      PERMITTED BOUNDARY
                    </span>
                    Inbound Lead Triage & Calendar Dispatch
                  </div>
                  <div className="min-w-0 rounded border border-rose-500/20 bg-rose-500/5 p-2 text-slate-300">
                    <span className="text-rose-300 font-semibold font-mono text-[10px] block">
                      HARD BOUNDARY
                    </span>
                    No Pricing Commitments or Contract Writes
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-white/10 bg-black/60 p-3.5 font-mono text-[11px] text-slate-400">
                ✓ Success Metric: Sub-60s Context Resolution & Zero Unauthorized Mutations
              </div>
            </div>
          </div>
        );

      case 1:
        return (
          <div className="relative w-full max-w-full overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-b from-[#0e1626] to-[#070b14] p-5 shadow-2xl backdrop-blur sm:p-8">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <span className="font-mono text-xs text-[#818cf8]">
                LAYER 02 · ENTERPRISE CONTEXT
              </span>
              <span className="rounded bg-[#818cf8]/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#818cf8]">
                DYNAMIC RAG
              </span>
            </div>

            <div className="mt-6 space-y-3 font-mono text-xs">
              <div className="rounded-xl border border-white/10 bg-black/60 p-4">
                <div className="text-[10px] uppercase text-slate-500 mb-2">
                  Authenticated Knowledge Graphs:
                </div>
                <div className="space-y-1.5 text-slate-300">
                  <div className="flex items-center gap-2">
                    <Check className="h-3.5 w-3.5 text-[#5EEAD4]" />
                    <span className="truncate">Enterprise Automation SOP V4 [Loaded]</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="h-3.5 w-3.5 text-[#5EEAD4]" />
                    <span className="truncate">Commercial Pricing Matrix 2026 [Loaded]</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="h-3.5 w-3.5 text-[#5EEAD4]" />
                    <span className="truncate">
                      Security & NDA Compliance Guidelines [Enforced]
                    </span>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-white/10 bg-black/60 p-3.5 text-[11px] text-[#818cf8]">
                ✓ Context Bound: Semantic retrieval constrained strictly to verified tenant
                documents.
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="relative w-full max-w-full overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-b from-[#0e1626] to-[#070b14] p-5 shadow-2xl backdrop-blur sm:p-8">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <span className="font-mono text-xs text-[#38bdf8]">LAYER 03 · STATEFUL MEMORY</span>
              <span className="rounded bg-[#38bdf8]/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#38bdf8]">
                ENCRYPTED RELATIONAL
              </span>
            </div>

            <div className="mt-6 space-y-3 font-mono text-xs">
              <div className="rounded-xl border border-white/10 bg-black/60 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2 text-slate-400">
                  <span>Customer: Apex Systems</span>
                  <span className="text-[#38bdf8]">Session #SES-8821</span>
                </div>
                <div className="mt-2.5 space-y-1 text-slate-300 text-[11px]">
                  <div>• Initial Inquiry: 10:14:02 UTC</div>
                  <div>• Extracted Constraints: Q4 Rollout Target</div>
                  <div>• Pending Variable: Timezone preference (Follow-Up Scheduled)</div>
                </div>
              </div>

              <div className="rounded-xl border border-white/10 bg-black/60 p-3.5 text-[11px] text-slate-400">
                ✓ State Persistence: Episodic dialogue + durable entity ledger partitioned by
                tenant.
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="relative w-full max-w-full overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-b from-[#0e1626] to-[#070b14] p-5 shadow-2xl backdrop-blur sm:p-8">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <span className="font-mono text-xs text-purple-400">
                LAYER 04 · REASONING & PLANNER
              </span>
              <span className="rounded bg-purple-500/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-purple-300">
                CONFIDENCE 0.94
              </span>
            </div>

            <div className="mt-6 space-y-3">
              <div className="rounded-xl border border-white/10 bg-black/60 p-4">
                <div className="font-mono text-[10px] uppercase text-slate-500 mb-2">
                  Deterministic Task Graph:
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between rounded border border-white/5 bg-white/5 p-2 font-mono text-xs text-slate-200">
                    <span>1. Ingest Inbound Enquiry</span>
                    <span className="text-[#5EEAD4]">✓ Completed</span>
                  </div>
                  <div className="flex items-center justify-between rounded border border-white/5 bg-white/5 p-2 font-mono text-xs text-slate-200">
                    <span>2. Validate Domain & Scale</span>
                    <span className="text-[#5EEAD4]">✓ Completed</span>
                  </div>
                  <div className="flex items-center justify-between rounded border border-white/5 bg-white/5 p-2 font-mono text-xs text-slate-200">
                    <span>3. Apply UDSC Matrix</span>
                    <span className="text-[#818cf8]">● Active</span>
                  </div>
                  <div className="flex items-center justify-between rounded border border-white/5 bg-white/5 p-2 font-mono text-xs text-slate-400">
                    <span>4. Execute CRM Dispatch</span>
                    <span>○ Queued</span>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-purple-500/20 bg-purple-500/5 p-3.5 font-mono text-[11px] text-purple-300">
                ✓ Safety Threshold: If confidence drops below 0.85, execution halts and escalates to
                human.
              </div>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="relative w-full max-w-full overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-b from-[#0e1626] to-[#070b14] p-5 shadow-2xl backdrop-blur sm:p-8">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <span className="font-mono text-xs text-[#5EEAD4]">
                LAYER 05 · AUTHENTICATED TOOL CONNECTORS
              </span>
              <span className="rounded bg-teal-500/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-teal-300">
                LEAST PRIVILEGE
              </span>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-2.5 font-mono text-xs sm:grid-cols-4">
              <div className="min-w-0 rounded-lg border border-teal-500/30 bg-teal-500/10 p-3 text-center">
                <Database className="mx-auto h-5 w-5 text-[#5EEAD4]" />
                <div className="mt-2 font-semibold text-white truncate">HubSpot CRM</div>
                <div className="text-[9px] text-teal-300">Scoped OAuth2</div>
              </div>
              <div className="min-w-0 rounded-lg border border-teal-500/30 bg-teal-500/10 p-3 text-center">
                <Clock className="mx-auto h-5 w-5 text-[#5EEAD4]" />
                <div className="mt-2 font-semibold text-white truncate">Calendar API</div>
                <div className="text-[9px] text-teal-300">Booking Permitted</div>
              </div>
              <div className="min-w-0 rounded-lg border border-teal-500/30 bg-teal-500/10 p-3 text-center">
                <Terminal className="mx-auto h-5 w-5 text-[#5EEAD4]" />
                <div className="mt-2 font-semibold text-white truncate">Slack Hook</div>
                <div className="text-[9px] text-teal-300">Alerts Channel</div>
              </div>
              <div className="min-w-0 rounded-lg border border-teal-500/30 bg-teal-500/10 p-3 text-center">
                <Network className="mx-auto h-5 w-5 text-[#5EEAD4]" />
                <div className="mt-2 font-semibold text-white truncate">SAP ERP</div>
                <div className="text-[9px] text-teal-300">Read-Only View</div>
              </div>
            </div>

            <div className="mt-5 rounded-xl border border-white/10 bg-black/60 p-3.5 font-mono text-[11px] text-slate-400">
              ✓ Scoped Tokens: Tools communicate over mutually authenticated TLS with per-action
              permission gates.
            </div>
          </div>
        );

      case 5:
        return (
          <div className="relative w-full max-w-full overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-b from-[#0e1626] to-[#070b14] p-5 shadow-2xl backdrop-blur sm:p-8">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <span className="font-mono text-xs text-[#818cf8]">
                LAYER 06 · TRANSACTIONAL EXECUTION
              </span>
              <span className="rounded bg-[#818cf8]/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#818cf8]">
                IDEMPOTENT
              </span>
            </div>

            <div className="mt-6 space-y-3 font-mono text-xs">
              <div className="rounded-xl border border-white/10 bg-black/60 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2 text-slate-400">
                  <span>Target API: CRM Pipeline</span>
                  <span className="text-[#5EEAD4]">HTTP 201 Created</span>
                </div>
                <div className="mt-2.5 space-y-1 text-slate-300 text-[11px]">
                  <div>• Mutation: Create Lead #CRM-9042</div>
                  <div>• Idempotency Key: idem_89210_apex_crm</div>
                  <div>• Execution Latency: 64ms (simulation benchmark)</div>
                </div>
              </div>

              <div className="rounded-xl border border-white/10 bg-black/60 p-3.5 text-[11px] text-slate-400">
                ✓ Replay Protection: Duplicate webhooks are rejected at the execution gateway.
              </div>
            </div>
          </div>
        );

      case 6:
      default:
        return (
          <div className="relative w-full max-w-full overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-b from-[#0e1626] to-[#070b14] p-5 shadow-2xl backdrop-blur sm:p-8">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <span className="font-mono text-xs text-purple-400">
                LAYER 07 · GOVERNANCE & AUDIT
              </span>
              <span className="rounded bg-purple-500/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-purple-300">
                FAIL-CLOSED
              </span>
            </div>

            <div className="mt-6 space-y-3 font-mono text-xs">
              <div className="rounded-xl border border-white/10 bg-black/60 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2 text-slate-400">
                  <span>Audit Journal: #AUD-449182</span>
                  <span className="text-teal-300">Tamper-Proof</span>
                </div>
                <div className="mt-2.5 space-y-1 text-slate-300 text-[11px]">
                  <div>• Checksum: sha256:4d8a11bc90f23...</div>
                  <div>• Reasoning Trace: Preserved for compliance inspection</div>
                  <div>• Escalation Trigger: Available on any policy anomaly</div>
                </div>
              </div>

              <div className="rounded-xl border border-teal-500/20 bg-teal-500/5 p-3.5 text-[11px] text-teal-300">
                ✓ Human Oversight: High-impact actions require explicit sign-off from human
                leadership.
              </div>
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
            SECTION 01 — HERO & ENTERPRISE WORKFORCE CONSOLE
            ========================================================================= */}
        <PageHero
          eyebrow="DIVISION 03 · KAVOLITH INTELLIGENCE"
          title="Digital Employees. Defined Responsibilities. Controlled Execution."
          highlightWord="Execution"
          description="Kavolith Intelligence engineers AI-powered digital employees that perform defined business responsibilities through connected systems, contextual reasoning, controlled workflows, and human oversight."
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Divisions", href: "/#divisions" },
            { label: "Kavolith Intelligence" },
          ]}
          primaryAction={{
            label: "Design Your Digital Workforce",
            href: CONSULTATION_URL,
            external: true,
          }}
          secondaryAction={{
            label: "Enter Operational Sandbox",
            href: "#operational-sandbox",
          }}
          transparentBg
        />

        {/* HERO INTERACTIVE CONSOLE — WORKFORCE MISSION CONTROL */}
        <Translate>
          <section
            ref={heroRunner.containerRef}
            className="relative -mt-10 w-full max-w-full overflow-x-clip border-b border-border bg-[#0a1120]/50 pb-16 pt-4 sm:-mt-12 sm:pb-20 lg:pb-24"
          >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full min-w-0">
              <div className="overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-b from-[#0e1626]/95 to-[#070b14]/95 p-5 shadow-2xl backdrop-blur sm:p-8">
                {/* Console Header Bar with Autonomous Runner */}
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#5EEAD4]/30 bg-[#5EEAD4]/10 text-[#5EEAD4]">
                      <Bot className={`h-5 w-5 ${heroRunner.isRunning ? "animate-pulse" : ""}`} />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs font-bold text-[#5EEAD4]">
                          DIGITAL WORKFORCE MISSION CONTROL
                        </span>
                        <span className="rounded bg-[#5EEAD4]/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#5EEAD4]">
                          SIMULATION CONSOLE
                        </span>
                      </div>
                      <p className="mt-0.5 font-display text-sm text-slate-300">
                        Live Autonomous Progression Across Digital Employee Subsystems
                      </p>
                    </div>
                  </div>

                  {/* Role Switcher Tabs + Standardised Stop/Resume */}
                  <div className="flex flex-wrap items-center gap-2.5">
                    <div className="flex items-center gap-1.5 rounded-xl border border-white/15 bg-black/60 p-1">
                      <button
                        type="button"
                        onClick={() => {
                          heroRunner.stop();
                          setHeroActiveRole("receptionist");
                        }}
                        className={`rounded-lg px-3.5 py-1.5 font-mono text-xs font-semibold transition-all cursor-pointer ${
                          heroActiveRole === "receptionist"
                            ? "bg-[#5EEAD4] text-slate-950 shadow-[0_0_15px_rgba(94,234,212,0.4)]"
                            : "text-slate-400 hover:text-white"
                        }`}
                      >
                        AI Receptionist
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          heroRunner.stop();
                          setHeroActiveRole("operations");
                        }}
                        className={`rounded-lg px-3.5 py-1.5 font-mono text-xs font-semibold transition-all cursor-pointer ${
                          heroActiveRole === "operations"
                            ? "bg-[#818cf8] text-slate-950 shadow-[0_0_15px_rgba(129,140,248,0.4)]"
                            : "text-slate-400 hover:text-white"
                        }`}
                      >
                        AI Operations
                      </button>
                    </div>

                    <AutonomousControlBar runner={heroRunner} accent="teal" compact />
                  </div>
                </div>

                {/* Left-to-Right Pipeline Flow Bar */}
                <div className="mt-5 h-1 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#38BDF8] via-[#A78BFA] to-[#5EEAD4] transition-all duration-500 ease-out"
                    style={{ width: `${((heroCardStep + 1) / 5) * 100}%` }}
                  />
                </div>

                {/* Active Role Dashboard Display (Left-to-Right Sequential Pulse) */}
                {heroActiveRole === "receptionist" ? (
                  <div
                    key="hero-rec"
                    className="kv-reveal-up mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-5 min-w-0"
                  >
                    {[
                      {
                        tag: "01 · CONTEXT",
                        title: "Context Acquired",
                        sub: "Verified Firmographics",
                        hex: "#5EEAD4",
                        icon: CheckCircle2,
                      },
                      {
                        tag: "02 · INTENT",
                        title: "Intent Detected",
                        sub: "Service Inquiry (High)",
                        hex: "#38BDF8",
                        icon: CheckCircle2,
                      },
                      {
                        tag: "03 · QUALIFICATION",
                        title: "UDSC Evaluation",
                        sub: "4 / 4 Thresholds Met",
                        hex: "#A78BFA",
                        icon: Activity,
                      },
                      {
                        tag: "04 · WORKFLOW",
                        title: "Execution Gate",
                        sub: "CRM Sync + Calendar",
                        hex: "#60A5FA",
                        icon: Workflow,
                      },
                      {
                        tag: "05 · GOVERNANCE",
                        title: "Human Handover",
                        sub: "Standby (Active)",
                        hex: "#FBBF24",
                        icon: ShieldCheck,
                      },
                    ].map((card, idx) => {
                      const isActive = heroCardStep === idx;
                      const Icon = card.icon;
                      return (
                        <div
                          key={card.tag}
                          className={`min-w-0 rounded-xl border p-4 transition-all duration-300 ${
                            isActive
                              ? "bg-white/[0.06] shadow-lg"
                              : "border-white/10 bg-black/50 opacity-80"
                          }`}
                          style={
                            isActive
                              ? {
                                  borderColor: `${card.hex}90`,
                                  boxShadow: `0 0 18px ${card.hex}25`,
                                }
                              : undefined
                          }
                        >
                          <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                            <span>{card.tag}</span>
                            <Icon
                              className={`h-3.5 w-3.5 ${isActive && heroRunner.isRunning ? "animate-pulse" : ""}`}
                              style={{ color: card.hex }}
                            />
                          </div>
                          <div className="mt-2 font-display text-xs font-semibold text-white">
                            {card.title}
                          </div>
                          <p
                            className="mt-1 font-mono text-[10px] truncate"
                            style={{ color: card.hex }}
                          >
                            {card.sub}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div
                    key="hero-ops"
                    className="kv-reveal-up mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-5 min-w-0"
                  >
                    {[
                      {
                        tag: "01 · TASK INTAKE",
                        title: "Event Logged",
                        sub: "Jira Ticket #ENG-441",
                        hex: "#38BDF8",
                        icon: CheckCircle2,
                      },
                      {
                        tag: "02 · SOP LOOKUP",
                        title: "Runbook Retrieved",
                        sub: "Deploy SOP V3",
                        hex: "#60A5FA",
                        icon: CheckCircle2,
                      },
                      {
                        tag: "03 · CLASSIFICATION",
                        title: "Planner Formulated",
                        sub: "3 Actions Formulated",
                        hex: "#A78BFA",
                        icon: Activity,
                      },
                      {
                        tag: "04 · TOOL DISPATCH",
                        title: "Status Updated",
                        sub: "Slack + Database",
                        hex: "#5EEAD4",
                        icon: Workflow,
                      },
                      {
                        tag: "05 · AUDIT VERIFIED",
                        title: "Verification 100%",
                        sub: "Ledger Stamped",
                        hex: "#FBBF24",
                        icon: ShieldCheck,
                      },
                    ].map((card, idx) => {
                      const isActive = heroCardStep === idx;
                      const Icon = card.icon;
                      return (
                        <div
                          key={card.tag}
                          className={`min-w-0 rounded-xl border p-4 transition-all duration-300 ${
                            isActive
                              ? "bg-white/[0.06] shadow-lg"
                              : "border-white/10 bg-black/50 opacity-80"
                          }`}
                          style={
                            isActive
                              ? {
                                  borderColor: `${card.hex}90`,
                                  boxShadow: `0 0 18px ${card.hex}25`,
                                }
                              : undefined
                          }
                        >
                          <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                            <span>{card.tag}</span>
                            <Icon
                              className={`h-3.5 w-3.5 ${isActive && heroRunner.isRunning ? "animate-pulse" : ""}`}
                              style={{ color: card.hex }}
                            />
                          </div>
                          <div className="mt-2 font-display text-xs font-semibold text-white">
                            {card.title}
                          </div>
                          <p
                            className="mt-1 font-mono text-[10px] truncate"
                            style={{ color: card.hex }}
                          >
                            {card.sub}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* Disclosure Banner with Auto-Rotation Status */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-teal-500/20 bg-teal-500/5 px-4 py-2.5 font-mono text-[11px] text-teal-300">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold uppercase tracking-wider">
                      SIMULATED ENTERPRISE CONSOLE
                    </span>
                    <span className="text-slate-400">·</span>
                    <span className="text-slate-300">
                      {heroRunner.isRunning
                        ? "AUTONOMOUS SHOWCASE ACTIVE"
                        : heroRunner.isStopped
                          ? "STOPPED BY VISITOR"
                          : "PAUSED"}
                    </span>
                  </div>
                  <span className="text-[10px] text-slate-400">
                    Demonstration environment only · No live business systems connected
                  </span>
                </div>
              </div>
            </div>
          </section>
        </Translate>

        {/* =========================================================================
            SECTION 02 — THE BUSINESS PROBLEM (STAGGERED 3D PROBLEM MATRIX)
            ========================================================================= */}
        <Translate>
          <section className="w-full max-w-full overflow-x-clip border-b border-border bg-[#090d16]/55 py-16 sm:py-20 lg:py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full min-w-0">
              <div className="max-w-3xl min-w-0">
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-[#5EEAD4]">
                  OPERATIONAL CAPACITY BOTTLENECK
                </span>
                <h2 className="mt-4 font-display text-3xl leading-tight tracking-[-0.03em] text-white sm:text-4xl">
                  Businesses do not need more AI chat boxes. They need operational capacity.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#b2afbd]">
                  Adding conversational chat interfaces does not resolve operational drag. Real
                  enterprise scale demands digital employees that understand company procedures,
                  interface directly with business software, execute defined tasks, and escalate to
                  human leadership.
                </p>
              </div>

              <div
                ref={problemReveal.ref}
                className="kv-flip-stage mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 min-w-0"
              >
                {[
                  {
                    tag: "01 · REPETITIVE TOIL",
                    title: "Manual Handoffs",
                    desc: "Knowledge workers lose 35–40% of their day copying information across disconnected tools, managing status checks, and answering repetitive inquiries.",
                    hex: "#5EEAD4",
                  },
                  {
                    tag: "02 · DISCONNECTED SYSTEMS",
                    title: "Fragmented Data",
                    desc: "Vital business knowledge remains isolated inside email mailboxes, CRMs, spreadsheets, and internal ticketing platforms with zero synchronized state.",
                    hex: "#FBBF24",
                  },
                  {
                    tag: "03 · INQUIRY LATENCY",
                    title: "Delayed Response",
                    desc: "Inbound leads and urgent operational events wait for human bandwidth, degrading client satisfaction and closing probability.",
                    hex: "#38BDF8",
                  },
                  {
                    tag: "04 · VARIABLE EXECUTION",
                    title: "Process Inconsistency",
                    desc: "Different team members execute standard operating procedures differently, causing data errors and uneven customer experiences.",
                    hex: "#A78BFA",
                  },
                  {
                    tag: "05 · LACK OF VISIBILITY",
                    title: "Zero Observability",
                    desc: "Leadership lacks real-time insight into task velocity, bottlenecked workflows, and where exceptions require human management intervention.",
                    hex: "#60A5FA",
                  },
                  {
                    tag: "06 · LINEAR HIRING DRAG",
                    title: "Capacity Constraints",
                    desc: "Scaling business throughput has historically required linear headcount growth, driving high recruitment overhead and operational drag.",
                    hex: "#818cf8",
                  },
                ].map((item, idx) => (
                  <div
                    key={item.tag}
                    data-revealed={problemReveal.hasEntered}
                    style={
                      {
                        "--kv-delay": `${idx * 90}ms`,
                        borderColor: `${item.hex}33`,
                      } as React.CSSProperties
                    }
                    className="kv-flip-card min-w-0 rounded-xl border bg-[#0a1120]/80 p-5 sm:p-7 backdrop-blur"
                  >
                    <span className="font-mono text-xs" style={{ color: item.hex }}>
                      {item.tag}
                    </span>
                    <h3 className="mt-3 font-display text-lg text-white">{item.title}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#b2c0cd]">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </Translate>

        {/* =========================================================================
            SECTION 03 — PINNED DIGITAL EMPLOYEE ARCHITECTURE (7 LAYERS)
            ========================================================================= */}
        <section
          id="architecture-journey"
          className="w-full max-w-full overflow-x-clip scroll-mt-20"
        >
          <ScrollScrubScene
            id="intelligence-scroll-architecture"
            eyebrow="ENGINEERED OPERATIONAL BLUEPRINT"
            title="The Seven Layers of an Engineered Digital Employee"
            intro="Scroll to inspect how a digital employee isolates responsibilities, retrieves authenticated context, interfaces with tools, and enforces governance."
            steps={ARCHITECTURE_SCROLL_STEPS}
            renderVisual={renderArchitectureVisual}
            renderMobileStep={(index) => (
              <div className="mt-4 w-full max-w-full overflow-hidden">
                {renderArchitectureVisual(index)}
              </div>
            )}
            disclosure="ENGINEERED WORKFORCE ARCHITECTURE · LEAST-PRIVILEGE PERMISSION GATES"
            durationPerStep={75}
            sectionClassName="bg-[#090d16]/55"
          />
        </section>

        {/* =========================================================================
            SECTION 04 — HOW A DIGITAL EMPLOYEE WORKS (LEFT-TO-RIGHT LIFECYCLE)
            ========================================================================= */}
        <Translate>
          <section
            ref={lifecycleRunner.containerRef}
            className="w-full max-w-full overflow-x-clip border-b border-border bg-[#090d16]/55 py-16 sm:py-20 lg:py-24"
          >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full min-w-0">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                <div className="max-w-3xl min-w-0">
                  <span className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-[#5EEAD4]">
                    OPERATIONAL LIFECYCLE · 6 STAGES
                  </span>
                  <h2 className="mt-4 font-display text-3xl leading-tight tracking-[-0.03em] text-white sm:text-4xl">
                    From signal to completed action.
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-[#b2afbd]">
                    Every operational item processed by a digital employee moves sequentially from
                    observation to audited completion or human escalation:
                  </p>
                </div>

                <AutonomousControlBar
                  runner={lifecycleRunner}
                  accent="teal"
                  compact
                  label="LIFECYCLE FLOW"
                />
              </div>

              {/* Left-to-Right Progress Beam */}
              <div className="mt-10 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#38BDF8] via-[#A78BFA] to-[#5EEAD4] transition-all duration-500 ease-out"
                  style={{ width: `${((activeLifecycleStage + 1) / 6) * 100}%` }}
                />
              </div>

              {/* Connected Visual Pipeline with Animated Pulsing Steps */}
              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-6 min-w-0">
                {[
                  {
                    stage: "01",
                    name: "OBSERVE",
                    desc: "Ingests inquiry, email, or webhook event.",
                    hex: "#38BDF8",
                  },
                  {
                    stage: "02",
                    name: "UNDERSTAND",
                    desc: "Extracts intent and retrieves verified SOP.",
                    hex: "#60A5FA",
                  },
                  {
                    stage: "03",
                    name: "PLAN",
                    desc: "Formulates actions & checks approval gates.",
                    hex: "#A78BFA",
                  },
                  {
                    stage: "04",
                    name: "EXECUTE",
                    desc: "Performs permitted action via API.",
                    hex: "#5EEAD4",
                  },
                  {
                    stage: "05",
                    name: "VERIFY",
                    desc: "Validates checksum & confirms mutation.",
                    hex: "#2DD4BF",
                  },
                  {
                    stage: "06",
                    name: "ESCALATE",
                    desc: "Transfers to human upon ambiguity.",
                    hex: "#FBBF24",
                  },
                ].map((item, idx) => {
                  const isPulse = activeLifecycleStage === idx;
                  return (
                    <button
                      key={item.stage}
                      type="button"
                      onClick={() => {
                        setActiveLifecycleStage(idx);
                        lifecycleRunner.stop();
                      }}
                      style={
                        isPulse
                          ? { borderColor: item.hex, boxShadow: `0 0 18px ${item.hex}33` }
                          : { borderColor: `${item.hex}30` }
                      }
                      className={`min-w-0 flex flex-col justify-between rounded-xl border p-5 text-left transition-all duration-300 cursor-pointer ${
                        isPulse ? "bg-white/[0.06]" : "bg-[#0a1120]/80 hover:bg-[#0e1626]"
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <span
                            className="font-mono text-xs font-bold"
                            style={{ color: isPulse ? item.hex : "#94a3b8" }}
                          >
                            STAGE {item.stage}
                          </span>
                          {isPulse && (
                            <span
                              className={`h-2 w-2 rounded-full ${lifecycleRunner.isRunning ? "animate-ping" : ""}`}
                              style={{ backgroundColor: item.hex }}
                            />
                          )}
                        </div>
                        <div className="mt-2 font-display text-lg font-semibold text-white truncate">
                          {item.name}
                        </div>
                      </div>
                      <p className="mt-3 text-xs leading-relaxed text-slate-400">{item.desc}</p>
                    </button>
                  );
                })}
              </div>
            </div>
          </section>
        </Translate>

        {/* =========================================================================
            SECTION 05 — DIGITAL EMPLOYEE CATALOG (INTERACTIVE WORKFORCE STUDIO)
            ========================================================================= */}
        <Translate>
          <section
            ref={catalogRunner.containerRef}
            className="w-full max-w-full overflow-x-clip border-b border-border bg-[#0a1120]/50 py-16 sm:py-20 lg:py-24"
          >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full min-w-0">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                <div className="max-w-2xl min-w-0">
                  <span className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-[#5EEAD4]">
                    WORKFORCE PORTFOLIO
                  </span>
                  <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                    Engineered Digital Employee Roles
                  </h2>
                </div>

                {/* Role Filter Tabs + Autonomous Control */}
                <div className="flex flex-wrap items-center gap-2">
                  <div className="flex flex-wrap gap-2">
                    {(
                      [
                        { id: "receptionist", label: "AI Business Receptionist" },
                        { id: "operations", label: "AI Operations Assistant" },
                        { id: "sales", label: "AI Sales Assistant" },
                        { id: "research", label: "AI Research Assistant" },
                      ] as const
                    ).map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => {
                          setCatalogRole(tab.id);
                          catalogRunner.stop();
                        }}
                        className={`rounded-lg px-3.5 py-1.5 font-mono text-xs font-semibold transition-all cursor-pointer ${
                          catalogRole === tab.id
                            ? "bg-[#5EEAD4] text-slate-950 shadow-[0_0_15px_rgba(94,234,212,0.3)]"
                            : "border border-white/15 bg-black/40 text-slate-400 hover:text-white"
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                  <AutonomousControlBar runner={catalogRunner} accent="cyan" compact />
                </div>
              </div>

              {/* Dynamic Role Showcase Container (Bottom-to-top animated reveal) */}
              <div
                key={catalogRole}
                className="kv-reveal-up mt-10 rounded-2xl border border-white/15 bg-gradient-to-b from-[#090d16]/95 to-[#060911]/95 p-5 sm:p-10 min-w-0 backdrop-blur"
              >
                {catalogRole === "receptionist" && (
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
                      <div>
                        <span className="font-mono text-xs text-[#5EEAD4]">PRODUCTION ROLE 01</span>
                        <h3 className="mt-1 font-display text-2xl font-bold text-white">
                          AI Business Receptionist
                        </h3>
                      </div>
                      <span className="rounded bg-[#5EEAD4]/10 px-3 py-1 font-mono text-xs text-[#5EEAD4]">
                        COMMERCIAL INTAKE
                      </span>
                    </div>

                    <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-300">
                      Primary Responsibility: Inbound communication intake, intent extraction,
                      multi-factor qualification, appointment coordination, and CRM pipeline
                      updates.
                    </p>

                    <div className="mt-6 grid gap-2 sm:grid-cols-3 text-xs text-slate-300 font-mono min-w-0">
                      {[
                        "24/7 inquiry intake",
                        "Intent classification",
                        "Firmographic enrichment",
                        "UDSC lead qualification",
                        "FAQ policy answers",
                        "Calendar scheduling",
                        "CRM record creation",
                        "Follow-up dispatch",
                        "Human escalation gate",
                      ].map((cap) => (
                        <div
                          key={cap}
                          className="min-w-0 flex items-center gap-2 rounded border border-white/10 bg-black/40 p-2.5 truncate"
                        >
                          <Check className="h-3.5 w-3.5 shrink-0 text-[#5EEAD4]" />
                          <span className="truncate">{cap}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {catalogRole === "operations" && (
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
                      <div>
                        <span className="font-mono text-xs text-[#818cf8]">PRODUCTION ROLE 02</span>
                        <h3 className="mt-1 font-display text-2xl font-bold text-white">
                          AI Operations Assistant
                        </h3>
                      </div>
                      <span className="rounded bg-[#818cf8]/10 px-3 py-1 font-mono text-xs text-[#818cf8]">
                        INTERNAL COORDINATION
                      </span>
                    </div>

                    <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-300">
                      Primary Responsibility: Internal coordination, Jira/Linear task management,
                      SOP retrieval, status monitoring, and cross-system automated reporting.
                    </p>

                    <div className="mt-6 grid gap-2 sm:grid-cols-3 text-xs text-slate-300 font-mono min-w-0">
                      {[
                        "Task parsing & intake",
                        "SOP retrieval",
                        "Internal knowledge lookup",
                        "Task triage & priority",
                        "Workflow initiation",
                        "Status monitoring",
                        "Executive reporting",
                        "Deadline tracking",
                        "Exception escalation",
                      ].map((cap) => (
                        <div
                          key={cap}
                          className="min-w-0 flex items-center gap-2 rounded border border-white/10 bg-black/40 p-2.5 truncate"
                        >
                          <Check className="h-3.5 w-3.5 shrink-0 text-[#818cf8]" />
                          <span className="truncate">{cap}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {catalogRole === "sales" && (
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
                      <div>
                        <span className="font-mono text-xs text-[#38bdf8]">
                          CONFIGURABLE ROLE 03
                        </span>
                        <h3 className="mt-1 font-display text-2xl font-bold text-white">
                          AI Sales Assistant
                        </h3>
                      </div>
                      <span className="rounded bg-[#38bdf8]/10 px-3 py-1 font-mono text-xs text-[#38bdf8]">
                        REVENUE ENABLEMENT
                      </span>
                    </div>

                    <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-300">
                      Primary Responsibility: Account intelligence research, prospect firmographics,
                      sales briefing preparation, and follow-up draft composition.
                    </p>
                  </div>
                )}

                {catalogRole === "research" && (
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
                      <div>
                        <span className="font-mono text-xs text-purple-400">
                          CONFIGURABLE ROLE 04
                        </span>
                        <h3 className="mt-1 font-display text-2xl font-bold text-white">
                          AI Research Assistant
                        </h3>
                      </div>
                      <span className="rounded bg-purple-500/10 px-3 py-1 font-mono text-xs text-purple-300">
                        INTELLIGENCE GATHERING
                      </span>
                    </div>

                    <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-300">
                      Primary Responsibility: Market data extraction, multi-document synthesis,
                      competitor analysis, and structured executive briefing generation.
                    </p>
                  </div>
                )}
              </div>

              {/* Scope Boundary Notice */}
              <div className="mt-8 rounded-lg border border-white/10 bg-black/40 p-4 font-mono text-xs text-slate-400">
                <span className="font-semibold text-white">Engineering Scope Note:</span> Kavolith
                Intelligence distinguishes between currently engineered core roles (such as the AI
                Business Receptionist and AI Operations Assistant), configurable specialized
                categories, and bespoke enterprise workforce systems built to custom operational
                specifications.
              </div>
            </div>
          </section>
        </Translate>

        {/* =========================================================================
            SECTION 06 — INTERACTIVE MULTI-ROLE DIGITAL EMPLOYEE OPERATIONAL SANDBOX
            ========================================================================= */}
        <Translate>
          <section
            id="operational-sandbox"
            ref={sandboxRunner.containerRef}
            className="w-full max-w-full overflow-x-clip border-b border-border bg-[#090d16]/55 py-16 sm:py-20 lg:py-24"
          >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full min-w-0">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                <div className="max-w-3xl min-w-0">
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#5EEAD4]/30 bg-[#5EEAD4]/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#5EEAD4]">
                    <span
                      className={`h-2 w-2 rounded-full bg-[#5EEAD4] ${sandboxRunner.isRunning ? "animate-ping" : ""}`}
                    />
                    AUTONOMOUS OPERATIONAL SANDBOX
                  </span>

                  <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                    Observe digital employee execution & governance gates live.
                  </h2>

                  <p className="mt-4 text-sm leading-relaxed text-slate-300">
                    The simulation unfolds automatically from signal intake to the{" "}
                    <strong>Human Approval Gate (Phase 04)</strong>, where execution cleanly pauses
                    until an operator signs off or requires revision.
                  </p>
                </div>

                <AutonomousControlBar runner={sandboxRunner} accent="teal" label="SANDBOX ENGINE" />
              </div>

              {/* Role Selection Bar */}
              <div className="mt-8 flex flex-wrap gap-2.5">
                {[
                  {
                    key: "receptionist",
                    label: "AI Business Receptionist",
                    role: "Commercial Lead Intake",
                  },
                  {
                    key: "operations",
                    label: "AI Operations Assistant",
                    role: "Incident & Runbook SOP",
                  },
                  {
                    key: "compliance",
                    label: "AI Compliance Officer",
                    role: "Risk & Privacy Gate",
                  },
                ].map((item) => {
                  const isSel = sandboxRole === item.key;
                  return (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => handleRoleSwitch(item.key as SandboxRoleKey)}
                      className={`min-w-0 rounded-xl px-4 py-3 text-left transition-all cursor-pointer ${
                        isSel
                          ? "border border-[#5EEAD4] bg-[#5EEAD4]/15 text-white shadow-[0_0_15px_rgba(94,234,212,0.3)]"
                          : "border border-white/10 bg-black/40 text-slate-400 hover:border-white/20 hover:text-white"
                      }`}
                    >
                      <div className="font-display text-xs font-bold text-white truncate">
                        {item.label}
                      </div>
                      <div className="font-mono text-[10px] text-teal-300">{item.role}</div>
                    </button>
                  );
                })}
              </div>

              {/* Task Scenario Switcher */}
              <div className="mt-4 flex flex-wrap items-center gap-2 border-b border-white/10 pb-4">
                <span className="font-mono text-xs text-slate-400">Select Task Scenario:</span>
                {activeRoleConfig.scenarios.map((scen, idx) => (
                  <button
                    key={scen.id}
                    type="button"
                    onClick={() => handleScenarioSwitch(idx)}
                    className={`rounded-lg px-3 py-1 font-mono text-xs transition-all cursor-pointer ${
                      sandboxScenarioIdx === idx
                        ? "bg-white/15 text-white font-semibold border border-white/30"
                        : "bg-white/5 text-slate-400 hover:text-white border border-transparent"
                    }`}
                  >
                    {scen.name.split(" ")[0]} Scenario {idx + 1}
                  </button>
                ))}
              </div>

              {/* Sandbox HUD Container */}
              <div className="mt-8 rounded-2xl border border-white/15 bg-gradient-to-b from-[#0e1626] to-[#070b14] p-5 shadow-2xl backdrop-blur sm:p-8 min-w-0">
                {/* Scenario Header */}
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[11px] font-semibold text-teal-300 uppercase">
                        ACTIVE SCENARIO: {activeScenario.name}
                      </span>
                      <span className="rounded bg-white/10 px-2 py-0.5 font-mono text-[9px] text-slate-300">
                        STATE: {simulationState.toUpperCase()}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-slate-300 leading-relaxed max-w-2xl">
                      {activeScenario.description}
                    </p>
                  </div>

                  {/* Authoritative Playback Controls (Stop / Resume + Bounded Stepping, Never Bypasses Gate) */}
                  <div className="flex flex-wrap items-center gap-2">
                    {!sandboxExternalHold && (
                      <button
                        type="button"
                        onClick={sandboxRunner.toggle}
                        className={`inline-flex min-h-[38px] items-center gap-2 rounded-lg px-4 text-xs font-semibold transition-opacity cursor-pointer ${
                          sandboxRunner.isStopped
                            ? "bg-[#5EEAD4] text-slate-950 hover:opacity-90"
                            : "border border-amber-400/40 bg-amber-400/15 text-amber-300 hover:bg-amber-400/25"
                        }`}
                      >
                        {sandboxRunner.isStopped ? (
                          <>
                            <Play className="h-3.5 w-3.5" />
                            <span>Resume</span>
                          </>
                        ) : (
                          <>
                            <Pause className="h-3.5 w-3.5" />
                            <span>Stop</span>
                          </>
                        )}
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={handleBackPhase}
                      disabled={!canGoBack}
                      className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border px-3 text-xs font-semibold transition-colors cursor-pointer ${
                        !canGoBack
                          ? "border-white/5 bg-white/5 text-slate-600 cursor-not-allowed opacity-50"
                          : "border-white/20 bg-white/5 text-white hover:bg-white/10"
                      }`}
                    >
                      <ChevronLeft className="h-3.5 w-3.5" />
                      <span>Back</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleNextPhase}
                      disabled={!canAdvanceNext}
                      className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border px-3 text-xs font-semibold transition-colors cursor-pointer ${
                        !canAdvanceNext
                          ? "border-white/5 bg-white/5 text-slate-600 cursor-not-allowed opacity-50"
                          : "border-white/20 bg-white/5 text-white hover:bg-white/10"
                      }`}
                    >
                      <span>Next</span>
                      <ChevronRight className="h-3.5 w-3.5" />
                    </button>

                    <button
                      type="button"
                      onClick={handleReplayScenario}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-white/20 bg-white/5 px-3 text-xs font-semibold text-white transition-colors hover:bg-white/10 cursor-pointer"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      <span>Replay</span>
                    </button>
                  </div>
                </div>

                {/* Progress Bar Across 6 Execution Phases */}
                <div className="mt-5 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ease-out ${
                      simulationState === "revision_required"
                        ? "bg-rose-500"
                        : isBlockedByApproval
                          ? "bg-amber-400"
                          : "bg-gradient-to-r from-[#38BDF8] via-[#A78BFA] to-[#5EEAD4]"
                    }`}
                    style={{
                      width: `${((sandboxPhaseIdx + 1) / activeScenario.phases.length) * 100}%`,
                    }}
                  />
                </div>

                {/* 6-Phase Lifecycle Progress Selector with Lock indicators */}
                <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-6 min-w-0">
                  {activeScenario.phases.map((ph, idx) => {
                    const isActive = idx === sandboxPhaseIdx;
                    const isPhaseLocked =
                      idx >= 4 &&
                      (simulationState === "pending_approval" ||
                        simulationState === "revision_required");
                    return (
                      <button
                        key={ph.number}
                        type="button"
                        onClick={() => handleSelectPhase(idx)}
                        className={`min-w-0 rounded-xl border p-2.5 text-left transition-all cursor-pointer ${
                          isActive
                            ? "border-[#5EEAD4] bg-[#5EEAD4]/20 text-white shadow-[0_0_12px_rgba(94,234,212,0.3)]"
                            : "border-white/10 bg-black/40 text-slate-400 hover:border-white/20 hover:text-white"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-[10px] text-[#5EEAD4]">
                            PHASE {ph.number}
                          </span>
                          {isPhaseLocked && (
                            <span title="Locked until Phase 04 human sign-off">
                              <Lock className="h-3 w-3 text-amber-400" />
                            </span>
                          )}
                        </div>
                        <div className="font-display text-[11px] font-semibold truncate text-white">
                          {ph.name}
                        </div>
                        <div className="mt-1 font-mono text-[9px] text-teal-300 truncate">
                          {idx === 3 && simulationState === "revision_required"
                            ? "REVISION_REQUIRED"
                            : idx === 3 && simulationState === "approved"
                              ? "APPROVED"
                              : idx >= 4 && isPhaseHaltedByRevision
                                ? "BLOCKED"
                                : ph.status}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Bounded Navigation Notice when Gate Armed */}
                {isBlockedByApproval && (
                  <div className="mt-3 flex items-center gap-2 rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-1.5 font-mono text-xs text-amber-300">
                    <ShieldAlert className="h-4 w-4 shrink-0" />
                    <span>
                      Approval gate armed: Next navigation is safely paused. A human decision
                      (Approve or Require Revision) is required before execution.
                    </span>
                  </div>
                )}

                {/* Phase Inspector Card (Bottom-to-top animated reveal) */}
                <div
                  key={`${sandboxRole}-${sandboxScenarioIdx}-${sandboxPhaseIdx}`}
                  className="kv-reveal-up mt-6 rounded-xl border border-white/10 bg-black/60 p-4 sm:p-6 min-w-0"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs text-[#5EEAD4] font-bold">
                          PHASE {basePhase.number}: {basePhase.name}
                        </span>
                        <span
                          className={`rounded px-2 py-0.5 font-mono text-[10px] font-semibold ${
                            isPhaseHaltedByRevision
                              ? "bg-rose-500/20 text-rose-300 border border-rose-500/30"
                              : simulationState === "approved"
                                ? "bg-teal-500/20 text-teal-300 border border-teal-500/30"
                                : "bg-white/10 text-slate-300 border border-white/10"
                          }`}
                        >
                          {displayStatus}
                        </span>
                      </div>
                      <h4 className="mt-1 font-display text-lg font-semibold text-white">
                        {displaySummary}
                      </h4>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
                      <span className="rounded border border-white/15 bg-white/5 px-2.5 py-1 text-slate-300">
                        LATENCY:{" "}
                        <strong className="text-white">{basePhase.latencyBenchmark}</strong>
                      </span>
                      <span
                        className={`rounded border px-2.5 py-1 font-semibold ${
                          isPhaseHaltedByRevision
                            ? "border-rose-500/30 bg-rose-500/10 text-rose-300"
                            : "border-teal-500/30 bg-teal-500/10 text-teal-300"
                        }`}
                      >
                        {displayVerification}
                      </span>
                    </div>
                  </div>

                  {/* Interactive Governance Approval Gate checkpoint (Phase 04) */}
                  {sandboxPhaseIdx === 3 && (
                    <div className="mt-5 rounded-xl border border-amber-500/40 bg-amber-500/10 p-4 sm:p-5">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5">
                          <ShieldAlert className="h-5 w-5 text-amber-300 shrink-0" />
                          <div>
                            <div className="font-mono text-xs font-bold uppercase text-amber-300">
                              HUMAN-IN-THE-LOOP APPROVAL CHECKPOINT (AUTHORITATIVE GATE)
                            </div>
                            <p className="mt-0.5 text-xs text-slate-300">
                              Risk Classification:{" "}
                              <strong>{basePhase.riskLevel || "MEDIUM"}</strong>. Decision required
                              to clear execution:
                            </p>
                          </div>
                        </div>

                        {/* Interactive Approval and Revision Buttons */}
                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={handleApproveAction}
                            className={`rounded-lg px-4 py-2 font-mono text-xs font-semibold transition-all cursor-pointer ${
                              simulationState === "approved"
                                ? "bg-teal-400 text-slate-950 font-bold shadow-[0_0_12px_rgba(94,234,212,0.4)]"
                                : "border border-white/20 bg-black/60 text-slate-300 hover:text-white"
                            }`}
                          >
                            ✓ Approve Action
                          </button>
                          <button
                            type="button"
                            onClick={handleRequireRevision}
                            className={`rounded-lg px-4 py-2 font-mono text-xs font-semibold transition-all cursor-pointer ${
                              simulationState === "revision_required"
                                ? "bg-rose-500 text-white font-bold shadow-[0_0_12px_rgba(244,63,94,0.4)]"
                                : "border border-white/20 bg-black/60 text-slate-300 hover:text-white"
                            }`}
                          >
                            ✕ Require Revision
                          </button>
                        </div>
                      </div>

                      {/* Explicit State & Revision Feedback */}
                      <div className="mt-3.5 border-t border-amber-500/20 pt-3 font-mono text-xs">
                        <div className="flex items-center justify-between">
                          <span className="text-slate-400">Authoritative State:</span>
                          <span
                            className={`font-bold ${
                              simulationState === "approved"
                                ? "text-teal-300"
                                : simulationState === "revision_required"
                                  ? "text-rose-400"
                                  : "text-amber-300"
                            }`}
                          >
                            {simulationState === "approved" &&
                              "APPROVED FOR AUTONOMOUS TOOL DISPATCH"}
                            {simulationState === "revision_required" &&
                              "EXECUTION HALTED — REVISION REQUIRED"}
                            {simulationState === "pending_approval" && "AWAITING HUMAN DECISION"}
                            {simulationState === "preview" && "PREVIEW MODE"}
                          </span>
                        </div>

                        {/* If Revision Requested, show note and Re-evaluate button */}
                        {simulationState === "revision_required" && (
                          <div className="mt-3 rounded-lg border border-rose-500/30 bg-black/50 p-3 text-slate-300">
                            <div className="text-[11px] font-semibold text-rose-300 uppercase">
                              Revision Request Active:
                            </div>
                            <p className="mt-1 text-xs text-slate-300">{revisionNote}</p>
                            <div className="mt-3 flex items-center justify-between">
                              <span className="text-[10px] text-slate-400">
                                Downstream phases (05 Tool Execution, 06 Receipt) are strictly
                                blocked.
                              </span>
                              <button
                                type="button"
                                onClick={handleResubmitRevisedProposal}
                                className="rounded bg-[#818cf8] px-3 py-1 font-mono text-xs font-semibold text-slate-950 transition-opacity hover:opacity-90 cursor-pointer"
                              >
                                Re-evaluate Revised Proposal
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Warning banner when inspecting locked future phase */}
                  {isPhaseHaltedByRevision && (
                    <div className="mt-4 flex items-center gap-2 rounded-lg border border-rose-500/30 bg-rose-500/10 p-3 font-mono text-xs text-rose-300">
                      <AlertCircle className="h-4 w-4 shrink-0" />
                      <span>
                        TRUTHFUL AUDIT GUARD: Execution was halted at Phase 04. No fabricated
                        success outcome is displayed.
                      </span>
                    </div>
                  )}

                  {isPhaseStagedAwaitingApproval && (
                    <div className="mt-4 flex items-center gap-2 rounded-lg border border-cyan-500/30 bg-cyan-500/10 p-3 font-mono text-xs text-cyan-300">
                      <Clock className="h-4 w-4 shrink-0" />
                      <span>
                        INSPECTION ONLY: Viewing proposed action. This action will NOT execute until
                        approved in Phase 04.
                      </span>
                    </div>
                  )}

                  {/* Telemetry Payload Box */}
                  <div className="mt-5 min-w-0">
                    <div className="flex items-center justify-between font-mono text-[11px] uppercase text-[#5EEAD4] mb-1.5">
                      <span>Live Telemetry Output & Verified Payload:</span>
                      <button
                        type="button"
                        onClick={() => handleCopyPayload(displayPayload)}
                        className="text-[10px] text-teal-300 hover:underline cursor-pointer"
                      >
                        {copiedPayload ? "Copied" : "Copy Payload"}
                      </button>
                    </div>
                    <pre className="mt-1 max-h-48 w-full min-w-0 max-w-full overflow-x-auto rounded-lg border border-teal-500/20 bg-black/90 p-3 font-mono text-[11px] text-teal-300">
                      {displayPayload}
                    </pre>
                  </div>
                </div>

                {/* Quantitative Benchmark Bar */}
                <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 font-mono text-xs border-t border-white/10 pt-4 text-slate-400">
                  <div>
                    <span className="text-[10px] text-slate-500 block">TOTAL EXECUTION TIME:</span>
                    <strong className="text-white text-sm">~640 ms</strong>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 block">VERIFICATION CHECKSUM:</span>
                    <strong className="text-teal-300 text-sm">SHA-256 Sealed</strong>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 block">TOOL MUTATION:</span>
                    <strong className="text-white text-sm">Idempotent API</strong>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 block">GOVERNANCE GATE:</span>
                    <strong className="text-[#818cf8] text-sm">Fail-Closed Active</strong>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </Translate>

        {/* =========================================================================
            SECTION 07 — HUMAN CONTROL & GOVERNANCE (ACCESSIBLE AUTONOMY MATRIX)
            ========================================================================= */}
        <Translate>
          <section
            ref={matrixRunner.containerRef}
            className="w-full max-w-full overflow-x-clip border-b border-border bg-[#0a1120]/50 py-16 sm:py-20 lg:py-24"
          >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full min-w-0">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                <div className="max-w-3xl min-w-0">
                  <span className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-[#5EEAD4]">
                    GOVERNANCE & SAFETY
                  </span>
                  <h2 className="mt-4 font-display text-3xl leading-tight tracking-[-0.03em] text-white sm:text-4xl">
                    Autonomy without uncontrolled execution.
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-[#b2afbd]">
                    Enterprise digital employees operate inside strict governance boundaries.
                    Autonomy is granularly permissioned across 5 control mechanisms and enforced via
                    an Autonomy Matrix.{" "}
                    <strong>
                      Click or keyboard-focus any row to inspect its exact security scope and token
                      policy:
                    </strong>
                  </p>
                </div>

                <AutonomousControlBar
                  runner={matrixRunner}
                  accent="violet"
                  compact
                  label="POLICY SCAN"
                />
              </div>

              {/* Accessible Autonomy Matrix */}
              <div className="mt-10 overflow-hidden rounded-xl border border-white/15 bg-black/65 min-w-0 backdrop-blur">
                <div className="border-b border-white/10 bg-white/5 px-6 py-4 flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-base font-semibold text-white">
                    Enterprise Autonomy & Control Matrix (Keyboard Accessible)
                  </h3>
                  <span className="font-mono text-xs text-[#5EEAD4]">
                    TIER {selectedMatrixAction + 1} / {AUTONOMY_MATRIX_DATA.length} ACTIVE
                  </span>
                </div>

                <div className="w-full max-w-full overflow-x-auto">
                  <table className="w-full text-left font-mono text-xs" role="table">
                    <thead>
                      <tr className="border-b border-white/10 text-slate-400">
                        <th className="px-5 py-3 font-semibold uppercase">Action Type</th>
                        <th className="px-5 py-3 font-semibold uppercase">Autonomy Level</th>
                        <th className="px-5 py-3 font-semibold uppercase">Human Oversight</th>
                        <th className="px-5 py-3 font-semibold uppercase">Guardrail Mechanism</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5 text-slate-300">
                      {AUTONOMY_MATRIX_DATA.map((row, idx) => {
                        const isSelected = selectedMatrixAction === idx;
                        return (
                          <tr
                            key={row.action}
                            tabIndex={0}
                            role="button"
                            aria-selected={isSelected}
                            onKeyDown={(e) => {
                              if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault();
                                matrixRunner.stop();
                                setSelectedMatrixAction(idx);
                              }
                            }}
                            onClick={() => {
                              matrixRunner.stop();
                              setSelectedMatrixAction(idx);
                            }}
                            className={`transition-colors cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-[#5EEAD4] focus-visible:ring-offset-2 focus-visible:ring-offset-black ${
                              isSelected
                                ? "bg-[#5EEAD4]/10 text-white font-medium"
                                : "hover:bg-white/5"
                            }`}
                          >
                            <td className="px-5 py-3.5 font-medium text-white flex items-center gap-2">
                              <span
                                className={`h-1.5 w-1.5 rounded-full ${isSelected ? "bg-[#5EEAD4]" : "bg-slate-600"}`}
                              />
                              <span>{row.action}</span>
                            </td>
                            <td className="px-5 py-3.5 text-[#5EEAD4]">{row.level}</td>
                            <td className="px-5 py-3.5 text-slate-300">{row.oversight}</td>
                            <td className="px-5 py-3.5 text-slate-400">{row.guardrail}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {/* Interactive Detail Drawer for Active Matrix Selection */}
                {AUTONOMY_MATRIX_DATA[selectedMatrixAction] && (
                  <div className="border-t border-white/10 bg-gradient-to-r from-black/90 to-[#0e1626]/90 p-5 sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3">
                      <div className="font-mono text-xs font-bold text-[#5EEAD4] uppercase">
                        GOVERNANCE SPECIFICATION:{" "}
                        {AUTONOMY_MATRIX_DATA[selectedMatrixAction].action}
                      </div>
                      <span className="rounded bg-[#5EEAD4]/15 px-2.5 py-0.5 font-mono text-[10px] text-teal-300">
                        {AUTONOMY_MATRIX_DATA[selectedMatrixAction].level}
                      </span>
                    </div>

                    <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 font-mono text-xs">
                      <div className="min-w-0 rounded border border-white/10 bg-black/40 p-3">
                        <span className="text-[10px] text-slate-500 uppercase block">
                          SCOPED TOKENS:
                        </span>
                        <div className="mt-1 text-slate-200 text-[11px]">
                          {AUTONOMY_MATRIX_DATA[selectedMatrixAction].scopedTokens}
                        </div>
                      </div>

                      <div className="min-w-0 rounded border border-white/10 bg-black/40 p-3">
                        <span className="text-[10px] text-slate-500 uppercase block">
                          RATE LIMITER:
                        </span>
                        <div className="mt-1 text-slate-200 text-[11px]">
                          {AUTONOMY_MATRIX_DATA[selectedMatrixAction].rateLimit}
                        </div>
                      </div>

                      <div className="min-w-0 rounded border border-white/10 bg-black/40 p-3">
                        <span className="text-[10px] text-slate-500 uppercase block">
                          IDEMPOTENCY POLICY:
                        </span>
                        <div className="mt-1 text-slate-200 text-[11px]">
                          {AUTONOMY_MATRIX_DATA[selectedMatrixAction].idempotencyPolicy}
                        </div>
                      </div>

                      <div className="min-w-0 rounded border border-white/10 bg-black/40 p-3">
                        <span className="text-[10px] text-slate-500 uppercase block">
                          ESCALATION RULE:
                        </span>
                        <div className="mt-1 text-teal-300 text-[11px]">
                          {AUTONOMY_MATRIX_DATA[selectedMatrixAction].escalationRule}
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                <div className="border-t border-white/10 bg-black/40 px-6 py-3 text-[11px] font-mono text-slate-500">
                  Illustrative governance model: Specific permission policies and escalation
                  thresholds are custom-engineered for each client's internal compliance and risk
                  requirements.
                </div>
              </div>
            </div>
          </section>
        </Translate>

        {/* =========================================================================
            SECTION 08 — DIGITAL EMPLOYEE VS CHATBOT (COMPARISON TABLE)
            ========================================================================= */}
        <Translate>
          <section
            ref={vsTableReveal.ref}
            className="w-full max-w-full overflow-x-clip border-b border-border bg-[#090d16]/55 py-16 sm:py-20 lg:py-24"
          >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full min-w-0">
              <div className="max-w-3xl min-w-0">
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.25em] text-[#5EEAD4]">
                  ARCHITECTURAL DISTINCTION
                </span>
                <h2 className="mt-4 font-display text-3xl leading-tight tracking-[-0.03em] text-white sm:text-4xl">
                  Digital Employee vs Conventional Chatbot
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#b2afbd]">
                  A chatbot generates conversational replies to prompts. A digital employee is an
                  engineered workforce system designed to execute defined operational
                  responsibilities across connected software.
                </p>
              </div>

              <div
                data-revealed={vsTableReveal.hasEntered}
                className="kv-flip-card mt-10 overflow-hidden rounded-xl border border-white/15 bg-black/65 min-w-0 backdrop-blur"
              >
                <div className="w-full max-w-full overflow-x-auto">
                  <table className="w-full text-left font-mono text-xs">
                    <thead>
                      <tr className="border-b border-white/10 bg-white/5 text-slate-400">
                        <th className="px-5 py-3.5 font-semibold uppercase">
                          Capability Dimension
                        </th>
                        <th className="px-5 py-3.5 font-semibold uppercase">
                          Conventional Chatbot
                        </th>
                        <th className="px-5 py-3.5 font-semibold uppercase text-[#5EEAD4]">
                          Kavolith Digital Employee
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5 text-slate-300">
                      {[
                        {
                          dim: "Conversational Response",
                          bot: "Yes (Prompt-driven text)",
                          emp: "Yes (Contextual natural dialogue)",
                        },
                        {
                          dim: "Business Context",
                          bot: "Limited (Session prompts or FAQ)",
                          emp: "Deep (Structured SOPs, policies, rules)",
                        },
                        {
                          dim: "Defined Responsibility",
                          bot: "No (Generic question answering)",
                          emp: "Yes (Codified job scope & objectives)",
                        },
                        {
                          dim: "Connected Tools",
                          bot: "Limited or absent",
                          emp: "Integrated (Authenticated APIs & databases)",
                        },
                        {
                          dim: "Workflow Execution",
                          bot: "Rarely (Outputs text for human action)",
                          emp: "Designed (Executes transactions in CRMs/ERPs)",
                        },
                        {
                          dim: "Verification",
                          bot: "Rare (No state check)",
                          emp: "Built into architecture (Dual-pass validation)",
                        },
                        {
                          dim: "Permissions",
                          bot: "Basic or global API key",
                          emp: "Granular (Autonomy matrix & least privilege)",
                        },
                        {
                          dim: "Human Escalation",
                          bot: "Basic (Drop to human queue)",
                          emp: "Structured (Confidence gating & context dossier)",
                        },
                        {
                          dim: "Operational Monitoring",
                          bot: "Limited (Token counts & latency)",
                          emp: "Designed (Task completion, latency, SLAs)",
                        },
                        {
                          dim: "Auditability",
                          bot: "Limited (Session chat logs)",
                          emp: "Designed (Immutable operational audit ledger)",
                        },
                      ].map((row) => (
                        <tr key={row.dim}>
                          <td className="px-5 py-3.5 font-medium text-white">{row.dim}</td>
                          <td className="px-5 py-3.5 text-slate-400">{row.bot}</td>
                          <td className="px-5 py-3.5 text-[#5EEAD4]">{row.emp}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </section>
        </Translate>

        {/* =========================================================================
            SECTION 09 — FINAL CONVERSION CTA
            ========================================================================= */}
        <Translate>
          <section className="w-full max-w-full overflow-x-clip bg-gradient-to-b from-[#090d16]/60 to-[#050811]/85 py-20 lg:py-28">
            <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8 w-full min-w-0">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#5EEAD4]/30 bg-[#5EEAD4]/10 px-3.5 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-[#5EEAD4]">
                DEPLOY YOUR DIGITAL WORKFORCE
              </span>

              <h2 className="mt-6 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
                Your next employee may be digital.
              </h2>

              <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
                Identify the responsibilities that consume your team's capacity. We engineer digital
                employees around your workflows, systems, and operating requirements.
              </p>

              <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row sm:items-center">
                <a
                  href={CONSULTATION_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#5EEAD4] px-8 text-sm font-semibold text-slate-950 transition-opacity hover:opacity-90 cursor-pointer shadow-[0_0_20px_rgba(94,234,212,0.3)]"
                >
                  <span>Design Your Digital Workforce</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href="/#contact"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/5 px-8 text-sm font-semibold text-white transition-colors hover:bg-white/15 cursor-pointer"
                >
                  <span>Discuss Your Operations</span>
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

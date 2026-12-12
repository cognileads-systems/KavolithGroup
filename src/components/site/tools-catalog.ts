export interface KavolithToolEntry {
  id: string;
  number: string;
  name: string;
  category: string;
  status: "live" | "upcoming";
  summary: string;
  capabilities: string[];
  accent: string;
  route?: "/tools/website-audit";
}

export const TOOLS_CATALOG: KavolithToolEntry[] = [
  {
    id: "website-audit",
    number: "01",
    name: "Website Audit Engine",
    category: "Technical SEO · Performance · A11y · Conversion",
    status: "live",
    summary:
      "Inspect any public HTTPS/HTTP webpage on demand. Performs SSRF-protected server retrieval, metadata and heading checks, image accessibility analysis, internal link sampling, and weighted scoring.",
    capabilities: [
      "Technical SEO & Canonical Inspection",
      "Accessibility & Viewport Checks",
      "Conversion Readiness Signals",
      "Prioritised Recommendations",
    ],
    accent: "#38BDF8",
    route: "/tools/website-audit",
  },
  {
    id: "seo-intelligence",
    number: "02",
    name: "SEO Intelligence",
    category: "Search & Answer Engine Architecture",
    status: "upcoming",
    summary:
      "Multi-page crawl topology, internal anchor equity mapping, Schema.org entity validation, and AI search citation readiness diagnostics.",
    capabilities: [
      "Sitemap vs Indexability Diff",
      "Entity Schema Auditing",
      "Content Overlap Detection",
    ],
    accent: "#A78BFA",
  },
  {
    id: "business-growth-assessment",
    number: "03",
    name: "Business Growth Assessment",
    category: "Commercial Bottleneck Diagnosis",
    status: "upcoming",
    summary:
      "Structured diagnostic evaluating lead velocity, pipeline handoff slippage, manual administrative load, and system fragmentation.",
    capabilities: [
      "Revenue Funnel Leakage Map",
      "Division Routing Matrix",
      "Executive Priority Brief",
    ],
    accent: "#818CF8",
  },
  {
    id: "automation-opportunity-assessment",
    number: "04",
    name: "Automation Opportunity Assessment",
    category: "Workflow & API Readiness",
    status: "upcoming",
    summary:
      "Quantify repetitive cross-system handoffs across CRM, billing, documents, and messaging to pinpoint reliable automation candidates.",
    capabilities: [
      "Process Repetition Scoring",
      "Integration Complexity Estimate",
      "API Schema Readiness Check",
    ],
    accent: "#5EEAD4",
  },
  {
    id: "ai-readiness-assessment",
    number: "05",
    name: "AI Readiness Assessment",
    category: "Enterprise AI Governance & Context",
    status: "upcoming",
    summary:
      "Evaluate knowledge base maturity, permission boundaries, approval gates, and escalation thresholds required before deploying AI employees.",
    capabilities: [
      "Knowledge Grounding Audit",
      "Approval Boundary Design",
      "Compliance Risk Framing",
    ],
    accent: "#38BDF8",
  },
  {
    id: "website-performance-checker",
    number: "06",
    name: "Website Performance Checker",
    category: "Delivery Timing & Asset Telemetry",
    status: "upcoming",
    summary:
      "Dedicated multi-region HTTP timing, render-blocking script profiler, compression header verifier, and Core Web Vitals budget monitor.",
    capabilities: [
      "Edge TTFB & Cache Inspection",
      "Render-Blocking Audit",
      "Mobile Payload Budgeting",
    ],
    accent: "#5EEAD4",
  },
];

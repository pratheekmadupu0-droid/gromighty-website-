export interface ProcessStep {
  number: string;
  title: string;
  summary: string;
  detail: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "DISCOVER",
    summary: "Understand the client's business and objectives.",
    detail:
      "We map your current digital presence, operational bottlenecks, customer touchpoints, and commercial goals before proposing any technology.",
  },
  {
    number: "02",
    title: "STRATEGISE",
    summary: "Develop the appropriate technical solution.",
    detail:
      "We define architecture, integrations, automation logic, AI guardrails, and clear phased deliverables tailored to your requirements.",
  },
  {
    number: "03",
    title: "DESIGN",
    summary: "Create the experience and system architecture.",
    detail:
      "Interfaces, interaction systems, data models, and conversation flows are designed cohesively so usability and visual craft work together.",
  },
  {
    number: "04",
    title: "ENGINEER",
    summary: "Build, integrate and test the solution.",
    detail:
      "Clean production engineering, API integrations, responsive QA, automation edge-case handling, and AI scenario verification.",
  },
  {
    number: "05",
    title: "LAUNCH",
    summary: "Deploy and introduce the solution.",
    detail:
      "Smooth production deployment, analytics validation, documentation, and practical handoff so your team feels confident from day one.",
  },
  {
    number: "06",
    title: "EVOLVE",
    summary: "Improve, maintain and support the solution.",
    detail:
      "Ongoing refinements, technical support, performance monitoring, and phased capability expansion as your organisation grows.",
  },
];

export interface TechGroup {
  index: string;
  category: string;
  items: string[];
}

export const TECH_CAPABILITIES: TechGroup[] = [
  {
    index: "01",
    category: "EXPERIENCE & INTERFACES",
    items: ["Next.js & React", "TypeScript", "Three.js / WebGL", "GSAP & Framer Motion", "Design Systems"],
  },
  {
    index: "02",
    category: "APPLICATION ENGINEERING",
    items: ["Full-Stack Web Apps", "Mobile App Architecture", "REST & Webhook APIs", "Ecommerce Systems", "Performance Engineering"],
  },
  {
    index: "03",
    category: "AUTOMATION & INTEGRATION",
    items: ["Workflow Orchestration", "Event-Driven Pipelines", "Custom Automation Logic", "Third-Party Sync", "Audit & Retry Systems"],
  },
  {
    index: "04",
    category: "AI & CONVERSATION",
    items: ["Intelligent AI Agents", "AI Voice Solutions", "Lead Qualification Flows", "Knowledge Grounding", "Human Escalation Paths"],
  },
  {
    index: "05",
    category: "CRM & OPERATIONS",
    items: ["Custom CRM Platforms", "CRM Implementation", "Pipeline Architecture", "Automated Follow-Ups", "Operational Reporting"],
  },
  {
    index: "06",
    category: "VISIBILITY & GROWTH",
    items: ["Technical SEO", "On-Page Architecture", "Schema & Indexing", "Google Business Profile", "B2B Prospect Research"],
  },
];

export const WHY_PILLARS = [
  {
    number: "01",
    title: "ENGINEERING RIGOUR",
    description:
      "We build maintainable, clean systems designed to perform reliably in real business environments — never fragile templates stitched together.",
  },
  {
    number: "02",
    title: "SYSTEMS THINKING",
    description:
      "Websites, CRM pipelines, automation, and AI agents are engineered as one connected ecosystem rather than isolated tools.",
  },
  {
    number: "03",
    title: "APPLIED, RESPONSIBLE AI",
    description:
      "We deploy AI where it creates genuine operational clarity — paired with guardrails, transparent logic, and human oversight.",
  },
  {
    number: "04",
    title: "HONEST PARTNERSHIP",
    description:
      "No inflated claims, fake urgency, or guaranteed-ranking promises. Clear scope, disciplined execution, and long-term technical stewardship.",
  },
];

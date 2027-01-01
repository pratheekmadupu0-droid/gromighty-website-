export interface Service3DItem {
  id:
    | "website"
    | "automation"
    | "ai-agent"
    | "crm"
    | "voice-ai"
    | "seo"
    | "mobile-app"
    | "lead-gen"
    | "gbp";
  index: string;
  shortLabel: string;
  title: string;
  category: string;
  tagline: string;
  description: string;
  interactionHint: string;
  highlights: string[];
  routeSlug: string;
  ctaService: string;
  disclaimer?: string;
}

export const SERVICE_3D_ITEMS: Service3DItem[] = [
  {
    id: "website",
    index: "01",
    shortLabel: "Websites",
    title: "Premium Website Development",
    category: "Digital Experiences",
    tagline: "Floating architecture engineered for speed and clarity.",
    description:
      "Bespoke, responsive flagship websites with layered interface craftsmanship, clean frontend engineering, smooth purposeful motion, and structured SEO readiness.",
    interactionHint: "Move cursor to orbit · Click the browser frame to cycle interface layers",
    highlights: [
      "Floating desktop & mobile responsive frames",
      "Modular UI systems and clean typography",
      "Performance & Core Web Vitals engineering",
      "Enquiry forms, analytics & WhatsApp integration",
    ],
    routeSlug: "digital-experiences",
    ctaService: "Premium Website Design & Development",
  },
  {
    id: "automation",
    index: "02",
    shortLabel: "Automation",
    title: "Business Automation",
    category: "Intelligent Automation",
    tagline: "Connected workflows that eliminate repetitive manual effort.",
    description:
      "Connect forms, CRM stages, messaging, calendars, and internal systems into reliable event-driven pipelines with clear triggers, routing, and error monitoring.",
    interactionHint: "Hover or click workflow nodes to inspect each automation stage",
    highlights: [
      "Trigger-to-action workflow orchestration",
      "API & webhook system integrations",
      "Automated notifications & follow-ups",
      "Transparent logging & retry handling",
    ],
    routeSlug: "intelligent-automation",
    ctaService: "Business Process Automation",
  },
  {
    id: "ai-agent",
    index: "03",
    shortLabel: "AI Agents",
    title: "AI Agent Development",
    category: "Intelligent Automation",
    tagline: "Purpose-built intelligence operating within defined guardrails.",
    description:
      "Custom AI agents connected to approved business knowledge and tools to assist with triage, drafting, enquiry qualification, and structured multi-step workflows.",
    interactionHint: "Move pointer to energise the neural core · Click to switch active mode",
    highlights: [
      "Knowledge-grounded business assistants",
      "Tool-using workflow execution",
      "Human-in-the-loop escalation boundaries",
      "Scenario-tested reliability before launch",
    ],
    routeSlug: "intelligent-automation",
    ctaService: "Intelligent AI Agent Development",
  },
  {
    id: "crm",
    index: "04",
    shortLabel: "CRM",
    title: "CRM Development",
    category: "AI Communication & CRM",
    tagline: "Unified customer pipelines shaped around how you work.",
    description:
      "Custom CRM platforms or tailored implementations that centralise enquiries, relationship timelines, team permissions, follow-ups, and operational reporting.",
    interactionHint: "Hover the pipeline to shift depth · Click to highlight active stage",
    highlights: [
      "Tailored customer cards & activity timelines",
      "Clear stage-by-stage sales pipelines",
      "Automated intake & status notifications",
      "Role-based access & structured reporting",
    ],
    routeSlug: "ai-communication-crm",
    ctaService: "Custom CRM Development",
  },
  {
    id: "voice-ai",
    index: "05",
    shortLabel: "Voice AI",
    title: "AI Voice Agents",
    category: "AI Communication & CRM",
    tagline: "Structured inbound & outbound voice communication.",
    description:
      "Conversational voice systems engineered for after-hours enquiry capture, common questions, appointment coordination, and consent-aware reminder workflows.",
    interactionHint: "Simulated audio waveform reacts live · Click to inspect Inbound / Outbound",
    highlights: [
      "Inbound enquiry & appointment handling",
      "Consent-aware outbound reminder workflows",
      "Structured call summaries logged to CRM",
      "Seamless live-staff fallback escalation",
    ],
    routeSlug: "ai-communication-crm",
    ctaService: "AI Voice Agent Development",
    disclaimer: "Visual waveform simulates voice activity for demonstration; no live microphone is accessed.",
  },
  {
    id: "seo",
    index: "06",
    shortLabel: "SEO",
    title: "SEO Solutions",
    category: "Digital Growth Solutions",
    tagline: "Technical search foundations built for lasting discoverability.",
    description:
      "Comprehensive technical SEO, crawl hygiene, structured schema, and intent-aligned on-page architecture designed to strengthen organic visibility cleanly over time.",
    interactionHint: "Move cursor to guide the lens across the search analytics model",
    highlights: [
      "Technical SEO audits & indexing hygiene",
      "On-page structure & internal linking",
      "Semantic metadata & schema readiness",
      "Core Web Vitals & mobile usability focus",
    ],
    routeSlug: "digital-growth",
    ctaService: "Search Engine Optimisation (SEO)",
    disclaimer: "Ethical search foundations only — we do not guarantee specific rankings.",
  },
  {
    id: "mobile-app",
    index: "07",
    shortLabel: "Mobile Apps",
    title: "Mobile Application Development",
    category: "Digital Experiences",
    tagline: "Layered mobile experiences built for everyday reliability.",
    description:
      "Cross-platform and native-feel iOS and Android applications featuring crisp interface hierarchy, real-time API syncing, and thoughtful touch ergonomics.",
    interactionHint: "Move cursor to tilt device · Click phone to cycle layered app screens",
    highlights: [
      "iOS & Android application engineering",
      "Cohesive screen & component systems",
      "Secure backend & push notification readiness",
      "Structured testing & release workflows",
    ],
    routeSlug: "digital-experiences",
    ctaService: "Mobile Application Development",
  },
  {
    id: "lead-gen",
    index: "08",
    shortLabel: "Lead Gen",
    title: "B2B Lead Generation",
    category: "Digital Growth Solutions",
    tagline: "Responsible prospect discovery and structured pipeline research.",
    description:
      "Methodical B2B research and segmented prospect datasets compiled from permitted public sources so sales teams focus on relevant organisations rather than spam.",
    interactionHint: "Radar scans active quadrants · Click to cycle abstract prospect tiers",
    highlights: [
      "Ideal customer profile alignment",
      "Permitted public business prospect research",
      "Clean, CRM-ready targeted lead lists",
      "Respectful, compliant outreach frameworks",
    ],
    routeSlug: "digital-growth",
    ctaService: "B2B Lead Generation",
    disclaimer: "Abstract nodes represent research methodology — no real personal data or fabricated leads shown.",
  },
  {
    id: "gbp",
    index: "09",
    shortLabel: "Business Profile",
    title: "Google Business Profile",
    category: "Digital Growth Solutions",
    tagline: "Accurate local presence across search and map discovery.",
    description:
      "Complete profile setup, accurate category and service architecture, consistent business information, and ongoing management to support local trust.",
    interactionHint: "Move cursor to shift the map perspective · Click pin to highlight details",
    highlights: [
      "Structured profile setup & optimisation",
      "Accurate categories, services & location signals",
      "Ongoing updates & listing hygiene",
      "Professional review-response guidance",
    ],
    routeSlug: "digital-growth",
    ctaService: "Google Business Profile Setup and Optimisation",
    disclaimer: "Independent optimisation service — not affiliated with or endorsed by Google.",
  },
];

export type Service3DId = Service3DItem["id"];

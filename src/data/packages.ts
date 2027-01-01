export interface SolutionPackage {
  id: string;
  number: string;
  name: string;
  tagline: string;
  audience: string;
  accentIntensity: "subtle" | "medium" | "strong" | "maximum";
  summary: string;
  features: string[];
  recommendedNote: string;
  ctaLabel: string;
}

export const SOLUTION_PACKAGES: SolutionPackage[] = [
  {
    id: "digital-presence",
    number: "01",
    name: "DIGITAL PRESENCE",
    tagline: "Professional digital identity engineered to earn trust.",
    audience: "For businesses establishing a credible, high-performance online flagship.",
    accentIntensity: "subtle",
    summary:
      "A clean, responsive digital foundation crafted with strong UI/UX, essential search structure, and seamless enquiry pathways.",
    features: [
      "Premium responsive website",
      "Professional UI/UX design",
      "Essential SEO foundation",
      "Contact and enquiry forms",
      "WhatsApp integration",
      "Analytics setup",
      "Basic performance optimisation",
    ],
    recommendedNote:
      "Ideal starting foundation before layering automation or AI communication workflows.",
    ctaLabel: "Request a Proposal",
  },
  {
    id: "business-growth",
    number: "02",
    name: "BUSINESS GROWTH",
    tagline: "Connected digital presence and streamlined operations.",
    audience: "For businesses ready to organise enquiries, reduce manual work, and scale operations.",
    accentIntensity: "medium",
    summary:
      "Extends your flagship digital presence with CRM structure, automated lead handling, follow-up workflows, and operational reporting.",
    features: [
      "Everything in Digital Presence, where applicable",
      "Business process automation",
      "CRM integration or suitable CRM implementation",
      "Lead capture and management",
      "Automated notifications",
      "Follow-up workflows",
      "Business reporting",
    ],
    recommendedNote:
      "Tailored around your existing software stack or a recommended CRM setup.",
    ctaLabel: "Request a Proposal",
  },
  {
    id: "intelligent-business",
    number: "03",
    name: "INTELLIGENT BUSINESS",
    tagline: "AI-augmented customer communication and workflows.",
    audience: "For ambitious businesses introducing practical AI into daily operations.",
    accentIntensity: "strong",
    summary:
      "Unites premium digital infrastructure with custom CRM flows, AI agent systems, voice agent solutions, and intelligent enquiry qualification.",
    features: [
      "Premium website",
      "Business automation",
      "Custom CRM or CRM implementation",
      "AI agent solutions",
      "AI voice agent solutions",
      "Lead qualification workflows",
      "Customer communication automation",
      "Appointment or enquiry workflows",
      "Business process integrations",
    ],
    recommendedNote:
      "Includes structured guardrails, testing scenarios, and human escalation design.",
    ctaLabel: "Get a Custom Quote",
  },
  {
    id: "complete-digital-transformation",
    number: "04",
    name: "COMPLETE DIGITAL TRANSFORMATION",
    tagline: "A unified, bespoke digital and AI ecosystem.",
    audience: "For organisations seeking end-to-end engineering, AI, and growth infrastructure.",
    accentIntensity: "maximum",
    summary:
      "A fully tailored multi-system engagement bringing together web, mobile, automation, CRM, AI agents, voice AI, search visibility, and ongoing evolution.",
    features: [
      "Premium website and web applications",
      "Mobile application development",
      "Custom automation platform integrations",
      "CRM development",
      "AI agent systems",
      "AI voice agents",
      "B2B lead generation",
      "SEO",
      "Google Business Profile management",
      "Advanced business integrations",
      "Analytics and reporting",
      "Ongoing technical support",
    ],
    recommendedNote:
      "Delivered in phased milestones aligned strictly to your agreed project scope.",
    ctaLabel: "Get a Custom Quote",
  },
];

export interface ComparisonRow {
  capability: string;
  presence: boolean | string;
  growth: boolean | string;
  intelligent: boolean | string;
  transformation: boolean | string;
}

export const PACKAGE_COMPARISON: ComparisonRow[] = [
  {
    capability: "Premium responsive website & UI/UX",
    presence: true,
    growth: "Where applicable",
    intelligent: true,
    transformation: "Web & web apps",
  },
  {
    capability: "Mobile application development",
    presence: false,
    growth: false,
    intelligent: false,
    transformation: "Scope-based",
  },
  {
    capability: "Essential SEO & analytics setup",
    presence: true,
    growth: true,
    intelligent: true,
    transformation: "Full SEO & GBP",
  },
  {
    capability: "Contact forms & WhatsApp integration",
    presence: true,
    growth: true,
    intelligent: true,
    transformation: true,
  },
  {
    capability: "Business process automation",
    presence: false,
    growth: true,
    intelligent: true,
    transformation: "Custom platform",
  },
  {
    capability: "CRM implementation / custom CRM",
    presence: false,
    growth: "Integration / setup",
    intelligent: "Custom or setup",
    transformation: "Custom development",
  },
  {
    capability: "Lead capture, follow-ups & reporting",
    presence: "Enquiry only",
    growth: true,
    intelligent: true,
    transformation: "Advanced reporting",
  },
  {
    capability: "AI agents & qualification workflows",
    presence: false,
    growth: false,
    intelligent: true,
    transformation: true,
  },
  {
    capability: "AI voice agent solutions",
    presence: false,
    growth: false,
    intelligent: true,
    transformation: true,
  },
  {
    capability: "B2B lead generation & prospect research",
    presence: false,
    growth: false,
    intelligent: false,
    transformation: "Scope-based",
  },
  {
    capability: "Ongoing technical support",
    presence: "Optional",
    growth: "Optional",
    intelligent: "Optional",
    transformation: true,
  },
];

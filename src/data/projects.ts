export type ProjectType = "client" | "internal_demo" | "concept";

export interface PortfolioProject {
  slug: string;
  index: string;
  type: ProjectType;
  typeLabel: string;
  title: string;
  sector: string;
  category: string;
  statusLabel: string;
  summary: string;
  overview: string;
  scopePlanned: string[];
  deliverablesTemplate: string[];
  visualMotif: "orbital" | "grid" | "wave" | "monolith";
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    slug: "real-estate-digital-ecosystem",
    index: "01",
    type: "concept",
    typeLabel: "Concept Architecture",
    title: "Real Estate Digital Flagship & Lead Pipeline",
    sector: "Real Estate",
    category: "Digital Experiences · CRM · Automation",
    statusLabel: "Concept Blueprint — Not a Completed Client Engagement",
    summary:
      "Reference architecture showing how a property discovery platform connects enquiry capture, CRM routing, and automated follow-up workflows.",
    overview:
      "This concept study illustrates GROMIGHTY's recommended system design for real estate organisations. It is clearly marked as a concept blueprint and does not represent a completed client engagement or fabricated performance results.",
    scopePlanned: [
      "Architectural flagship web experience with responsive property presentation",
      "Structured enquiry forms connected directly to CRM pipeline stages",
      "Automated follow-up notifications and site-visit scheduling workflows",
    ],
    deliverablesTemplate: [
      "Responsive Flagship Website",
      "CRM Pipeline Setup",
      "Automated Enquiry Routing",
      "Analytics Instrumentation",
    ],
    visualMotif: "monolith",
  },
  {
    slug: "clinic-patient-ai-workflow",
    index: "02",
    type: "internal_demo",
    typeLabel: "Internal Product Demo",
    title: "Clinic Appointment & AI Communication Flow",
    sector: "Clinics & Healthcare",
    category: "AI Voice · Conversational AI · Automation",
    statusLabel: "Internal Workflow Demonstration — Interactive Blueprint",
    summary:
      "Internal reference workflow demonstrating inbound enquiry handling, appointment coordination, and consent-aware reminder automation.",
    overview:
      "Built as an internal communication blueprint demonstrating how healthcare clinics can structure inbound AI call triage, WhatsApp coordination, and human escalation. No real patient data or fabricated metrics are displayed.",
    scopePlanned: [
      "Inbound AI calling workflow for common questions and callback capture",
      "WhatsApp and web conversational support with staff escalation",
      "Appointment confirmation and reminder automation",
    ],
    deliverablesTemplate: [
      "Website Experience",
      "AI Voice Workflow",
      "Conversational Intake",
      "Booking Integration",
    ],
    visualMotif: "wave",
  },
  {
    slug: "ecommerce-experience-architecture",
    index: "03",
    type: "concept",
    typeLabel: "Concept Architecture",
    title: "Modern Commerce Platform & Retention System",
    sector: "Ecommerce",
    category: "Ecommerce · UI/UX · Technical SEO",
    statusLabel: "Concept Blueprint — Not a Completed Client Engagement",
    summary:
      "Reference commerce architecture pairing a high-speed storefront with structured technical SEO foundations and post-order automation.",
    overview:
      "Prepared as a transparent concept blueprint to show how GROMIGHTY structures modern storefronts. Real client screenshots and approved case studies can be added under the Client Projects category when ready.",
    scopePlanned: [
      "Performance-focused storefront design with mobile-first navigation",
      "Clean product taxonomy, metadata, and technical SEO implementation",
      "Order status notifications and customer support workflow readiness",
    ],
    deliverablesTemplate: [
      "Custom Storefront",
      "UI/UX Component System",
      "Technical SEO Foundation",
      "Order Automation",
    ],
    visualMotif: "grid",
  },
  {
    slug: "education-institution-portal",
    index: "04",
    type: "internal_demo",
    typeLabel: "Internal Product Demo",
    title: "Educational Institution Portal & Admissions CRM",
    sector: "Educational Institutions",
    category: "Web App · CRM · Digital Growth",
    statusLabel: "Internal Workflow Demonstration — Interactive Blueprint",
    summary:
      "Reference admissions portal connecting prospective student enquiries, structured CRM tracking, and accurate local search presence.",
    overview:
      "An internal demonstration blueprint outlining how educational institutions can organise program discovery and admissions enquiries without fabricated statistics or invented testimonials.",
    scopePlanned: [
      "Clear program discovery website with accessible navigation",
      "Admissions enquiry capture integrated with structured CRM stages",
      "Google Business Profile optimisation and on-page search clarity",
    ],
    deliverablesTemplate: [
      "Institutional Web Portal",
      "Admissions CRM Flow",
      "Google Business Profile",
      "Enquiry Qualification",
    ],
    visualMotif: "orbital",
  },
];

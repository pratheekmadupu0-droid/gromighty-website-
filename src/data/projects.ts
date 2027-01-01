export interface PortfolioProject {
  slug: string;
  index: string;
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
    title: "Real Estate Digital Flagship & Lead Pipeline",
    sector: "Real Estate",
    category: "Digital Experiences · CRM · Automation",
    statusLabel: "Portfolio Placeholder — Awaiting Case Study Assets",
    summary:
      "Structured slot reserved for a property discovery website connected with enquiry capture, CRM routing, and automated follow-up workflows.",
    overview:
      "This case study template demonstrates how GROMIGHTY documents real estate digital engagements once approved client imagery, scope details, and verified outcomes are provided. No client data or performance metrics are displayed here.",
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
    title: "Clinic Appointment & AI Communication Flow",
    sector: "Clinics & Healthcare",
    category: "AI Voice · Conversational AI · Automation",
    statusLabel: "Portfolio Placeholder — Awaiting Case Study Assets",
    summary:
      "Structured slot reserved for an inbound enquiry handling, appointment coordination, and patient reminder ecosystem.",
    overview:
      "This placeholder outlines how healthcare communication architecture will be presented once client permissions and real assets are finalised. No fabricated results or patient statistics are included.",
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
    title: "Modern Commerce Platform & Retention System",
    sector: "Ecommerce",
    category: "Ecommerce · UI/UX · Technical SEO",
    statusLabel: "Portfolio Placeholder — Awaiting Case Study Assets",
    summary:
      "Structured slot reserved for a high-speed storefront paired with clean technical SEO foundations and post-order automation.",
    overview:
      "Prepared as a showcase slot for an ecommerce build. Replace this text and visual frame with authentic screenshots, architecture highlights, and verified client feedback when available.",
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
    title: "Educational Institution Portal & Admissions CRM",
    sector: "Educational Institutions",
    category: "Web App · CRM · Digital Growth",
    statusLabel: "Portfolio Placeholder — Awaiting Case Study Assets",
    summary:
      "Structured slot reserved for an institutional web platform connecting prospective student enquiries, CRM tracking, and local visibility.",
    overview:
      "A clean placeholder case study ready for final institution details and approved photography. GROMIGHTY never publishes invented testimonials or unverified metrics.",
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

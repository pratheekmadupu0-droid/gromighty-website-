export interface ServiceItem {
  id: string;
  title: string;
  shortDescription: string;
  details: string;
}

export interface ServiceCategory {
  number: string;
  slug: string;
  title: string;
  subtitle: string;
  summary: string;
  philosophy: string;
  idealFor: string[];
  services: ServiceItem[];
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    number: "01",
    slug: "digital-experiences",
    title: "DIGITAL EXPERIENCES",
    subtitle: "High-performance websites, software, apps & interface design",
    summary:
      "We design and engineer responsive, visually sophisticated digital products built for speed, clarity, accessibility, and lasting brand authority.",
    philosophy:
      "Every pixel, transition, and line of frontend architecture serves a single purpose: turning first impressions into lasting commercial trust.",
    idealFor: [
      "Ambitious brands upgrading their digital flagship",
      "Startups launching custom web or mobile products",
      "Ecommerce operators seeking faster, cleaner conversion journeys",
    ],
    services: [
      {
        id: "premium-websites",
        title: "Premium Website Design & Development",
        shortDescription:
          "Bespoke, responsive flagship websites engineered with cinematic aesthetics and clean technical foundations.",
        details:
          "Built from the ground up with modern frameworks, semantic HTML, smooth purposeful motion, strong mobile responsiveness, and structured SEO readiness.",
      },
      {
        id: "custom-web-apps",
        title: "Custom Web Application Development",
        shortDescription:
          "Tailored portals, dashboards, booking platforms, and operational web software built around your workflows.",
        details:
          "Secure, maintainable full-stack applications designed for clarity, role-based access, API interoperability, and future extensibility.",
      },
      {
        id: "ecommerce-websites",
        title: "Ecommerce Website Development",
        shortDescription:
          "Fast, intuitive online storefronts engineered for effortless browsing, checkout clarity, and mobile performance.",
        details:
          "Product architecture, structured collections, payment gateway integration readiness, order notifications, and analytics instrumentation.",
      },
      {
        id: "mobile-apps",
        title: "Mobile Application Development",
        shortDescription:
          "Cross-platform and native-feel mobile applications built for dependable daily customer or team use.",
        details:
          "Clean interface systems, API synchronization, push notification readiness, and structured release workflows for iOS and Android.",
      },
      {
        id: "ui-ux-design",
        title: "UI/UX Design",
        shortDescription:
          "Research-informed interface systems, user flows, wireframes, and interactive prototypes.",
        details:
          "We design cohesive component libraries and clear navigation hierarchies that reduce friction across desktop and mobile experiences.",
      },
    ],
  },
  {
    number: "02",
    slug: "intelligent-automation",
    title: "INTELLIGENT AUTOMATION",
    subtitle: "Connected systems, workflow orchestration & AI agents",
    summary:
      "We help businesses reduce repetitive manual work, connect disconnected software, and improve operational reliability through thoughtfully engineered automation.",
    philosophy:
      "Good automation removes administrative drag while preserving human judgment where nuance and relationships matter most.",
    idealFor: [
      "Growing teams managing repetitive handoffs across tools",
      "Service businesses handling high enquiry or scheduling volume",
      "Organisations consolidating spreadsheets, forms, and SaaS platforms",
    ],
    services: [
      {
        id: "business-process-automation",
        title: "Business Process Automation",
        shortDescription:
          "Streamline recurring internal tasks including intake, routing, document generation, and status tracking.",
        details:
          "We map bottlenecks first, then automate repeatable steps with reliable triggers, validation rules, and transparent error logging.",
      },
      {
        id: "workflow-automation",
        title: "Workflow Automation",
        shortDescription:
          "Orchestrate multi-step workflows across forms, email, messaging, calendars, and internal trackers.",
        details:
          "Reduce delayed follow-ups and manual copy-pasting with deterministic, monitored automation pipelines tailored to how your team operates.",
      },
      {
        id: "custom-automation-systems",
        title: "Custom Automation Systems",
        shortDescription:
          "Dedicated automation backends built when standard no-code tools reach performance or logic limits.",
        details:
          "Engineered with webhooks, queues, retry handling, and audit trails for businesses with custom rules or sensitive operational needs.",
      },
      {
        id: "api-integrations",
        title: "Application and API Integrations",
        shortDescription:
          "Connect your CRM, website, billing, calendar, communication, and internal tools into one cohesive stack.",
        details:
          "Bidirectional syncing, webhook listeners, and structured data mapping that keep teams working from consistent, up-to-date information.",
      },
      {
        id: "ai-business-workflows",
        title: "AI-Powered Business Workflows",
        shortDescription:
          "Augment operational flows with intelligent classification, summarization, drafting, and data extraction.",
        details:
          "Practical AI integration layered onto dependable software logic — with human-in-the-loop checkpoints wherever decisions require review.",
      },
      {
        id: "intelligent-ai-agents",
        title: "Intelligent AI Agent Development",
        shortDescription:
          "Purpose-built AI agents equipped with defined tools, business knowledge, and operational guardrails.",
        details:
          "Agents designed to assist with triage, information lookup, appointment coordination, and structured task execution within approved boundaries.",
      },
    ],
  },
  {
    number: "03",
    slug: "ai-communication-crm",
    title: "AI COMMUNICATION & CRM",
    subtitle: "Customer management, AI voice agents & conversational systems",
    summary:
      "We build connected CRM environments and conversational AI solutions that help businesses organise relationships, respond promptly, and qualify enquiries systematically.",
    philosophy:
      "Every enquiry deserves a timely, structured, respectful response — whether handled by your team or assisted by well-governed AI.",
    idealFor: [
      "Real estate teams, clinics, and educational institutions",
      "High-volume inbound service and sales operations",
      "Businesses replacing scattered spreadsheets with structured pipelines",
    ],
    services: [
      {
        id: "custom-crm-development",
        title: "Custom CRM Development",
        shortDescription:
          "Bespoke customer management platforms aligned with your exact stages, roles, and reporting needs.",
        details:
          "Built without unnecessary software bloat — featuring tailored pipelines, activity timelines, permission controls, and API connectivity.",
      },
      {
        id: "crm-implementation",
        title: "CRM Implementation",
        shortDescription:
          "Structured setup, configuration, pipeline design, and team onboarding for established CRM platforms.",
        details:
          "Clean data models, automated intake rules, lead tagging, and clear dashboards so your team actually adopts the system.",
      },
      {
        id: "ai-voice-agents",
        title: "AI Voice Agent Development",
        shortDescription:
          "Natural-sounding conversational voice systems designed for structured calls, FAQs, and scheduling.",
        details:
          "Configured with clear brand scripting, fallback escalation to live staff, call summaries, and CRM logging.",
      },
      {
        id: "inbound-ai-calling",
        title: "Inbound AI Calling Solutions",
        shortDescription:
          "Responsive voice handling for incoming enquiries, common questions, and appointment requests.",
        details:
          "Helps reduce missed calls outside business hours by capturing intent cleanly and routing urgent matters appropriately.",
      },
      {
        id: "outbound-ai-calling",
        title: "Outbound AI Calling Solutions",
        shortDescription:
          "Responsible, consent-aware outbound calling workflows for reminders, confirmations, and follow-ups.",
        details:
          "Structured around opted-in contacts and respectful scheduling for appointment reminders, enquiry callbacks, and status updates.",
      },
      {
        id: "conversational-ai",
        title: "Conversational AI",
        shortDescription:
          "Context-aware chat assistants across web and supported messaging channels grounded in your approved information.",
        details:
          "Designed to answer common questions accurately, gather structured context, and hand off seamlessly to human specialists.",
      },
      {
        id: "customer-support-automation",
        title: "Customer Support Automation",
        shortDescription:
          "Streamlined ticket routing, instant knowledge responses, and automated status communications.",
        details:
          "Shortens repetitive resolution steps so support teams can focus energy on complex customer needs.",
      },
      {
        id: "ai-lead-qualification",
        title: "AI-Powered Lead Qualification",
        shortDescription:
          "Structured enquiry scoring and context gathering before prospects reach your sales or advisory team.",
        details:
          "Captures project requirements, timelines, and fit signals consistently and logs summaries straight inside your CRM.",
      },
    ],
  },
  {
    number: "04",
    slug: "digital-growth",
    title: "DIGITAL GROWTH SOLUTIONS",
    subtitle: "Search visibility, local presence & responsible B2B research",
    summary:
      "We strengthen discoverability and pipeline foundations through sound technical SEO, accurate local profiles, and structured, compliant B2B prospect research.",
    philosophy:
      "Sustainable growth is built on technical integrity, useful content, accurate visibility, and respectful outreach — never shortcuts or spam.",
    idealFor: [
      "Local clinics, institutions, and service providers building search presence",
      "B2B firms structuring targeted prospect research workflows",
      "Websites needing stronger technical SEO foundations",
    ],
    services: [
      {
        id: "seo",
        title: "Search Engine Optimisation (SEO)",
        shortDescription:
          "Structured search visibility programs built around content relevance, site health, and user intent.",
        details:
          "Comprehensive audits, strategic roadmaps, and disciplined execution without unrealistic ranking guarantees.",
      },
      {
        id: "technical-seo",
        title: "Technical SEO",
        shortDescription:
          "Crawlability, site architecture, metadata, schema markup, indexing hygiene, and Core Web Vitals.",
        details:
          "Ensures search engines can interpret, index, and surface your website cleanly across desktop and mobile devices.",
      },
      {
        id: "on-page-seo",
        title: "On-Page SEO",
        shortDescription:
          "Intent-aligned page structure, headings, internal linking, copy clarity, and semantic relevance.",
        details:
          "Aligns each service and location page with the questions real prospective customers search for.",
      },
      {
        id: "gbp-setup",
        title: "Google Business Profile Setup and Optimisation",
        shortDescription:
          "Accurate, complete profile architecture covering categories, services, visuals, and location signals.",
        details:
          "Establishes a trustworthy, consistent local presence across search and maps without misleading tactics.",
      },
      {
        id: "gbp-management",
        title: "Google Business Profile Management",
        shortDescription:
          "Ongoing profile updates, accurate business details, post scheduling, and review-response guidance.",
        details:
          "Keeps your local listing active, credible, and aligned with your current offerings over time.",
      },
      {
        id: "b2b-lead-generation",
        title: "B2B Lead Generation",
        shortDescription:
          "Responsible outbound pipeline frameworks aligned with your ideal customer profile and market positioning.",
        details:
          "Focused on relevance, clean messaging, and compliance — never mass spam or unauthorised data practices.",
      },
      {
        id: "business-prospect-research",
        title: "Business Prospect Research",
        shortDescription:
          "Methodical market and company research using public and permitted sources to identify relevant organisations.",
        details:
          "Gives sales teams clear context on industry fit, offerings, and digital maturity before outreach begins.",
      },
      {
        id: "targeted-lead-lists",
        title: "Targeted Lead Lists",
        shortDescription:
          "Organised, curated prospect datasets segmented by industry, geography, and relevance criteria.",
        details:
          "Compiled ethically from appropriate business sources and formatted cleanly for CRM import without promising guaranteed conversions.",
      },
    ],
  },
];

export const ALL_SERVICE_TITLES = SERVICE_CATEGORIES.flatMap((cat) =>
  cat.services.map((s) => s.title)
);

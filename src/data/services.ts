export interface ServiceItem {
  id: string;
  title: string;
  summary: string;
  idealFor: string;
  includes: string[];
  ctaLabel: string;
  projectTypeValue: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export const servicesData: ServiceItem[] = [
  {
    id: "full-stack-applications",
    title: "Full-Stack Web Applications",
    summary:
      "Custom web software built around your actual workflow, from the interface people use every day to the APIs, database schema, and deployment behind it.",
    idealFor: "Startups, internal business tools, and custom SaaS products.",
    includes: [
      "React and Next.js frontend",
      "Backend APIs and business logic",
      "PostgreSQL, MongoDB, or Prisma data modeling",
      "Authentication and role-based access",
      "Cloud deployment and handover",
    ],
    ctaLabel: "Discuss an application",
    projectTypeValue: "Full-Stack Application",
  },
  {
    id: "business-websites",
    title: "Business Websites",
    summary:
      "Fast, well-structured company websites that explain what you do clearly, work smoothly on mobile, and bring in genuine enquiries.",
    idealFor: "Growing businesses, agencies, and independent consultants.",
    includes: [
      "Custom responsive layout",
      "Multi-page site structure",
      "Validated contact and lead forms",
      "Technical SEO and clean metadata",
      "Performance tuning and deployment",
    ],
    ctaLabel: "Plan a business website",
    projectTypeValue: "Business Website",
  },
  {
    id: "landing-pages",
    title: "Landing Pages",
    summary:
      "Focused single-page sites built for product launches, campaigns, or a specific service where visitors need a clear path to reach out.",
    idealFor: "Product launches, service offers, and early validation.",
    includes: [
      "Custom responsive design",
      "Clear content hierarchy and calls to action",
      "Lead capture form with email delivery",
      "Basic SEO and social sharing preview",
      "Fast static deployment",
    ],
    ctaLabel: "Start a landing page",
    projectTypeValue: "Landing Page",
  },
  {
    id: "api-integrations",
    title: "API Development & Integrations",
    summary:
      "Connecting your website or app with external services, payment tools, CRMs, or spreadsheets so data moves automatically instead of by hand.",
    idealFor: "Teams stitching together third-party platforms or automating workflows.",
    includes: [
      "REST API endpoints",
      "Third-party API and OAuth integrations",
      "Webhook ingestion and automation",
      "Data syncing between tools",
      "Reliable error handling and retries",
    ],
    ctaLabel: "Talk about an integration",
    projectTypeValue: "API Integration",
  },
  {
    id: "website-maintenance",
    title: "Ongoing Maintenance & Improvements",
    summary:
      "Steady engineering support for an existing website or web app when you need bugs fixed, pages updated, performance cleaned up, or small features added.",
    idealFor: "Teams without a full-time developer who want dependable upkeep.",
    includes: [
      "Bug fixes and dependency updates",
      "Content and layout updates",
      "Speed and Core Web Vitals fixes",
      "Small feature additions",
      "Routine technical checks",
    ],
    ctaLabel: "Ask about ongoing support",
    projectTypeValue: "Existing Website Improvements",
  },
];

export const workingProcessSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Discovery",
    description:
      "We talk through what you need, what is getting in the way today, and what a good outcome looks like.",
  },
  {
    number: "02",
    title: "Scope & Plan",
    description:
      "I break the work into clear deliverables, technical choices, and a realistic timeline before writing code.",
  },
  {
    number: "03",
    title: "Build",
    description:
      "Frontend, backend, database, and integrations come together in regular, reviewable milestones.",
  },
  {
    number: "04",
    title: "Test",
    description:
      "Every flow is checked across mobile and desktop screens, form edge cases, and real failure states.",
  },
  {
    number: "05",
    title: "Launch",
    description:
      "Your project goes live with clean hosting, domain setup, and straightforward documentation.",
  },
  {
    number: "06",
    title: "Follow-up Support",
    description:
      "Post-launch fixes and ongoing improvements as your business and requirements grow.",
  },
];

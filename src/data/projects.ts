export type ProjectCategory =
  | "Full-Stack Applications"
  | "Frontend Engineering"
  | "Backend & APIs"
  | "Integrations & Automation"
  | "SaaS & Experiments";

export const projectCategories: readonly ("All" | ProjectCategory)[] = [
  "All",
  "Full-Stack Applications",
  "Frontend Engineering",
  "Backend & APIs",
  "Integrations & Automation",
  "SaaS & Experiments",
] as const;

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption: string;
}

export interface ProjectItem {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  thumbnail: string;
  technologies: string[];
  category: ProjectCategory;
  featured: boolean;
  status: string;
  year: string;
  role: string;
  overview: string;
  problem: string;
  solution: string;
  architecture: string;
  keyImplementations: string[];
  screenshots: ProjectScreenshot[];
  challenges: string[];
  outcomes: string[];
  liveUrl?: string;
  repoUrl?: string;
}

export const projectsData: ProjectItem[] = [
  {
    slug: "flowbit",
    title: "Flowbit — Website Data to Google Sheets",
    shortTitle: "Flowbit",
    description:
      "Captures JSON payloads from any website via live webhooks and maps them straight into Google Sheets without heavy automation subscriptions.",
    thumbnail: "/images/projects/flowbit.svg",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Better Auth",
      "Neon Postgres",
      "Google APIs",
    ],
    category: "Integrations & Automation",
    featured: true,
    status: "Open Source",
    year: "2026",
    role: "Creator & Full-Stack Engineer",
    overview:
      "Flowbit connects website forms and backend events directly to Google Sheets. Every connection gets a CORS-enabled webhook URL and a visual mapper so incoming JSON keys land in the exact spreadsheet columns you expect.",
    problem:
      "Small teams often end up paying for bloated automation tools just to send form leads into a spreadsheet, or they lose an afternoon wrestling with Google Cloud permissions.",
    solution:
      "I built a lightweight Next.js app that generates instant webhook endpoints, auto-creates Row 1 headers on empty sheets, maps nested JSON fields with one-click Auto-Match, and works with either Google OAuth 2.0 or a simple Apps Script Web App bridge.",
    architecture:
      "Next.js App Router handles both the dashboard UI and the webhook ingestion routes (POST /api/webhooks/<id>). Connection settings and logged payloads live in serverless Neon PostgreSQL behind Better Auth sessions.",
    keyImplementations: [
      "CORS-enabled dynamic webhook endpoints that store incoming submissions and forward mapped rows immediately.",
      "Visual variable-to-column mapping supporting nested dot-paths like user.email, static fields, and Auto-Match.",
      "Two auth paths: full Google OAuth 2.0 Drive picker, or a zero-cloud Apps Script Web App script.",
      "Session management and database persistence via Better Auth and Neon Postgres.",
    ],
    screenshots: [
      {
        src: "/images/projects/flowbit.svg",
        alt: "Flowbit webhook to Google Sheets variable mapping overview",
        caption: "Incoming webhook payload mapped directly to Google Sheet columns.",
      },
    ],
    challenges: [
      "Making nested or changing JSON payloads easy to map for non-technical users.",
      "Supporting Google Sheets writes even when a user does not want to set up a Google Cloud project.",
    ],
    outcomes: [
      "Shipped a complete, self-hostable webhook-to-Sheets tool with live payload inspection.",
      "Built reusable patterns for Google OAuth 2.0, Apps Script bridges, and dynamic field mapping.",
    ],
    repoUrl: "https://github.com/ashokadvait/flowbit",
  },
  {
    slug: "marketingpulse",
    title: "MarketingPulse — Automated Client Reporting",
    shortTitle: "MarketingPulse",
    description:
      "Multi-tenant reporting platform that pulls data from GA4, Search Console, Google Ads, and Business Profile into scheduled client reports.",
    thumbnail: "/images/projects/marketingpulse.svg",
    technologies: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "Prisma",
      "PostgreSQL",
      "BullMQ",
      "Redis",
      "Zod",
    ],
    category: "SaaS & Experiments",
    featured: true,
    status: "Active Development",
    year: "2026",
    role: "Full-Stack Engineer",
    overview:
      "MarketingPulse pulls recurring metrics from Google Analytics 4, Search Console, Google Ads, and Google Business Profile into a single multi-tenant workspace with hosted client report portals and scheduled email delivery.",
    problem:
      "Agencies lose hours every week exporting CSVs from four different Google dashboards and pasting numbers into client reports by hand.",
    solution:
      "I separated the web app from the heavy lifting using a monorepo: Next.js serves the dashboard, /api/v1 endpoints, and client portals, while a standalone Node.js BullMQ worker handles scheduled syncing, normalization, rendering, and emails.",
    architecture:
      "Workspace monorepo (apps/web, apps/worker, packages/config, packages/database, packages/queue, packages/shared) connected over Redis queues and a shared Prisma PostgreSQL schema.",
    keyImplementations: [
      "Shared Zod validation and API contracts across the frontend, route handlers, and background workers.",
      "AES-256-GCM encryption (SecretCipher) for stored OAuth tokens, paired with structured JSON logging that redacts secrets.",
      "Redis-backed BullMQ queues for reliable scheduled syncing and report generation.",
      "Hosted report links so clients can inspect clean multi-channel summaries without logging into four tools.",
    ],
    screenshots: [
      {
        src: "/images/projects/marketingpulse.svg",
        alt: "MarketingPulse multi-channel analytics reporting overview",
        caption: "Unified reporting pipeline across GA4, Search Console, Google Ads, and GBP.",
      },
    ],
    challenges: [
      "Normalizing metrics and date-range quirks across four separate Google APIs into one consistent schema.",
      "Keeping multi-tenant OAuth credentials encrypted at rest and completely out of application logs.",
    ],
    outcomes: [
      "Built an end-to-end multi-tenant reporting architecture spanning UI, APIs, encrypted storage, and background workers.",
      "Solidified production patterns for BullMQ job processing and shared TypeScript packages.",
    ],
    repoUrl: "https://github.com/ashokadvait/marketingpulse",
  },
  {
    slug: "seopilot",
    title: "SEOPilot — Self-Hostable SEO Publishing Autopilot",
    shortTitle: "SEOPilot",
    description:
      "Open-source blogging and SEO publishing tool supporting bring-your-own AI keys and direct publishing to Sanity, WordPress, or webhooks.",
    thumbnail: "/images/projects/seopilot.svg",
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Drizzle ORM",
      "SQLite / Turso",
      "Zod",
    ],
    category: "SaaS & Experiments",
    featured: true,
    status: "Open Source",
    year: "2026",
    role: "Creator & Full-Stack Engineer",
    overview:
      "SEOPilot (OpenAutoSEO) is a free, self-hostable alternative to subscription SEO publishing tools. Site owners plug in their own AI provider key and publish structured articles directly to their CMS.",
    problem:
      "Most automated SEO publishing platforms lock teams into steep monthly fees and closed templates with little control over how content reaches their site.",
    solution:
      "Built a Next.js and Drizzle ORM app that runs locally on SQLite with zero setup (or scales to Turso), supports Gemini, OpenRouter, OpenAI, and Anthropic keys, and publishes straight to Sanity, WordPress, or HMAC-signed webhooks.",
    architecture:
      "Self-contained Next.js App Router codebase with a typed Drizzle schema (@libsql/client), a provider-agnostic AI adapter layer, and pluggable CMS publishers.",
    keyImplementations: [
      "Zero-config local SQLite storage with seamless switch to cloud Turso via @libsql/client.",
      "Automatic Markdown-to-Portable Text conversion and SVG cover uploads for Sanity CMS.",
      "WordPress REST API publishing and HMAC-signed webhooks for Ghost, Webflow, Next.js, Make, or n8n.",
      "Bring-your-own-key model switching across Gemini, OpenRouter, OpenAI, and Anthropic.",
    ],
    screenshots: [
      {
        src: "/images/projects/seopilot.svg",
        alt: "SEOPilot AI generation and multi-CMS publishing pipeline",
        caption: "BYOK content pipeline connected to Sanity, WordPress, and custom webhooks.",
      },
    ],
    challenges: [
      "Converting rich Markdown reliably into Sanity Portable Text blocks alongside generated cover assets.",
      "Keeping local setup effortless while still deploying cleanly to serverless environments.",
    ],
    outcomes: [
      "Published an open-source SEO publishing tool that runs with zero mandatory hosting cost.",
      "Created clean adapter patterns for multi-CMS publishing and signed webhook delivery.",
    ],
    repoUrl: "https://github.com/ashokadvait/SEOPilot",
  },
  {
    slug: "admanager",
    title: "AdManager — Multi-Org Google Ads Workspace",
    shortTitle: "AdManager",
    description:
      "Agency workspace for auditing and managing Google Ads campaigns with Gemini AI recommendations, approval queues, and encrypted credentials.",
    thumbnail: "/images/projects/admanager.svg",
    technologies: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "Prisma",
      "Google Gemini AI",
    ],
    category: "Full-Stack Applications",
    featured: false,
    status: "Active Development",
    year: "2026",
    role: "Full-Stack Engineer",
    overview:
      "AdManager gives marketing agencies one workspace to organize multiple client ad accounts, run AI-assisted campaign audits, and route changes through structured approval steps.",
    problem:
      "Managing Google Ads across several client organizations usually means jumping between tabs, losing track of client approvals, and handling sensitive API keys carelessly.",
    solution:
      "Built a Next.js 16 and React 19 application with multi-organization workspaces, Gemini AI audit suggestions, multi-tier approval queues, and AES-256 credential storage.",
    architecture:
      "Full-stack Next.js 16 app combining server-rendered views, interactive client review flows, Prisma ORM persistence, and server-side Google Ads and Gemini API calls.",
    keyImplementations: [
      "Multi-organization workspace modeling in Prisma for campaigns, audits, and approval states.",
      "Google Gemini AI integration for automated campaign review and optimization suggestions.",
      "Server-side AES-256 credential encryption keeping ad account keys away from the client.",
      "Clear status and review queues designed for agency teams.",
    ],
    screenshots: [
      {
        src: "/images/projects/admanager.svg",
        alt: "AdManager multi-organization Google Ads dashboard overview",
        caption: "Multi-organization campaign workspace with AI audits and approval queues.",
      },
    ],
    challenges: [
      "Designing multi-step approval flows that stay fast to review without cluttering the interface.",
      "Isolating sensitive third-party ad credentials strictly on the server.",
    ],
    outcomes: [
      "Built a complete agency-oriented Google Ads workspace on Next.js 16, React 19, and Prisma.",
      "Refined multi-tenant role modeling and encrypted third-party token handling.",
    ],
    repoUrl: "https://github.com/ashokadvait/AdManager",
  },
  {
    slug: "syncspace",
    title: "SyncSpace — Real-Time Team Communication",
    shortTitle: "SyncSpace",
    description:
      "Fast team messaging app built in a Turborepo monorepo with Next.js 15, Drizzle ORM, PostgreSQL, and Supabase Realtime channels.",
    thumbnail: "/images/projects/syncspace.svg",
    technologies: [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "Turborepo",
      "Drizzle ORM",
      "PostgreSQL",
      "Supabase Realtime",
    ],
    category: "Backend & APIs",
    featured: false,
    status: "Active Development",
    year: "2026",
    role: "Full-Stack Engineer",
    overview:
      "SyncSpace (Relay) is a lightweight messaging platform for developer teams who want fast channels and reliable message delivery without heavy desktop clients.",
    problem:
      "Heavy chat apps eat memory, slow down on large workspaces, and can silently drop messages when connections blip.",
    solution:
      "Structured a Turborepo monorepo (apps/web, packages/db, packages/ui) pairing Next.js 15 Server Components with private Supabase Realtime channels, PgBouncer pooling, and a save-first Transactional Outbox.",
    architecture:
      "Monorepo separating the Next.js 15 frontend from shared Drizzle PostgreSQL schemas and UI primitives, using PgBouncer for serverless connection pooling and authorized Supabase Realtime channels.",
    keyImplementations: [
      "Turborepo + pnpm workspace isolating web app, database layer, and shared UI components.",
      "Drizzle ORM on PostgreSQL with PgBouncer transaction pooling tuned for serverless scale.",
      "Private Supabase Realtime channels gated by authorization policies.",
      "Save-first persistence and Transactional Outbox pattern so messages are never lost.",
    ],
    screenshots: [
      {
        src: "/images/projects/syncspace.svg",
        alt: "SyncSpace real-time developer chat interface overview",
        caption: "Channel-based team chat built with Next.js 15 and Supabase Realtime.",
      },
    ],
    challenges: [
      "Keeping optimistic UI updates instant while preserving strict save-first delivery guarantees.",
      "Organizing shared UI and database packages cleanly across a Turborepo workspace.",
    ],
    outcomes: [
      "Built a resilient real-time messaging architecture ready for serverless deployment.",
      "Applied Transactional Outbox and connection pooling patterns under serverless constraints.",
    ],
    repoUrl: "https://github.com/ashokadvait/syncspace",
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projectsData.find((project) => project.slug === slug);
}

export function getNextProject(currentSlug: string): ProjectItem {
  const index = projectsData.findIndex((p) => p.slug === currentSlug);
  const nextIndex = (index + 1) % projectsData.length;
  return projectsData[nextIndex];
}

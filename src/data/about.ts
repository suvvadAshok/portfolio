export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  summary: string;
  highlights?: string[];
  isPlaceholder?: boolean;
}

export interface ExpertiseGroup {
  category: string;
  skills: string[];
}

export interface PrincipleItem {
  title: string;
  description: string;
}

export const aboutData = {
  introduction: {
    heading: "I like knowing how the whole system fits together.",
    paragraphs: [
      "I'm Ashok Kumar Suvvada, a full-stack engineer based in India. Before software, I studied Mechanical Engineering, which left me with a habit of taking systems apart to see how they work and why they break.",
      "That same curiosity pulled me into web development. I started on the frontend, then moved steadily into backend services, databases, third-party APIs, and cloud infrastructure.",
      "Working across the full stack helps me make calmer, better decisions. When you understand the database query, the API boundary, and the screen the user sees, you avoid a lot of avoidable complexity.",
    ],
  },
  engineeringJourney: {
    heading: "From mechanical engineering to building web software.",
    paragraphs: [
      "Mechanical engineering trained me to think in systems, constraints, and root causes. When I moved into software, those habits carried straight over.",
      "Early on I focused on React and frontend architecture. Over time, real projects pushed me deeper into Node.js APIs, PostgreSQL and MongoDB schemas, OAuth flows, webhooks, and AWS deployments. Today I build complete web applications from start to finish.",
    ],
  },
  technicalExpertise: [
    {
      category: "Frontend",
      skills: [
        "React",
        "Next.js",
        "TypeScript",
        "JavaScript",
        "Tailwind CSS",
        "Material UI",
      ],
    },
    {
      category: "Backend",
      skills: [
        "Node.js",
        "REST APIs",
        "Authentication & Authorization",
        "Server-side Logic",
        "Webhooks & Integrations",
      ],
    },
    {
      category: "Databases",
      skills: ["PostgreSQL", "MongoDB", "Prisma ORM", "Drizzle ORM"],
    },
    {
      category: "Cloud & Delivery",
      skills: [
        "AWS Lambda",
        "AWS EventBridge",
        "AWS Amplify",
        "Docker",
        "Git & GitHub",
        "Vercel",
      ],
    },
  ] as ExpertiseGroup[],
  workExperience: [
    {
      role: "Independent Full-Stack Engineer",
      organization: "Suvvada (ashok.dev)",
      period: "Present",
      summary:
        "Working directly with businesses, founders, and teams to build web applications, integrations, and company websites.",
      highlights: [
        "End-to-end development with Next.js, TypeScript, Node.js, and PostgreSQL.",
        "Integrations with Google APIs, OAuth 2.0, webhooks, and headless CMS tools.",
        "Focus on clean architecture, reliability, and maintainable handovers.",
      ],
      isPlaceholder: false,
    },
    {
      role: "[Add Verified Employment Role]",
      organization: "[Company Name]",
      period: "[Start Date – End Date]",
      summary:
        "Add your verified work experience in src/data/about.ts (roles, dates, and public responsibilities without confidential details).",
      isPlaceholder: true,
    },
  ] as ExperienceItem[],
  principles: [
    {
      title: "Understand the problem first",
      description:
        "I start by getting clear on what needs to happen for the business before reaching for a framework or library.",
    },
    {
      title: "Fix root causes, not symptoms",
      description:
        "Quick patches usually come back twice as hard later. I prefer finding out why something broke and fixing it properly.",
    },
    {
      title: "Write code another person can read",
      description:
        "Simple structure, clear naming, and predictable data flow matter more than clever abstractions.",
    },
    {
      title: "Keep learning",
      description:
        "Tools change quickly. I spend time building side projects and testing new patterns so I know what holds up in practice.",
    },
  ] as PrincipleItem[],
  beyondDevelopment: [
    "Away from the keyboard, I spend time drawing, exploring new tech, and taking an interest in how everyday things are designed and put together.",
    "Sketching and engineering use different parts of the brain, and switching between them keeps my work sharper.",
  ],
};

import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/site";
import { projectsData } from "@/data/projects";
import { servicesData } from "@/data/services";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { buttonVariants } from "@/components/ui/button";
import { ProjectCard } from "@/components/projects/project-card";
import { ContactCta } from "@/components/sections/contact-cta";
import { FadeIn } from "@/components/motion/fade-in";

const techLedger = [
  {
    group: "Frontend",
    items: "React, Next.js, TypeScript, JavaScript, Tailwind CSS, Material UI",
  },
  {
    group: "Backend & APIs",
    items: "Node.js, REST APIs, Authentication, Webhooks, Third-party Integrations",
  },
  {
    group: "Databases",
    items: "PostgreSQL, MongoDB, Prisma ORM, Drizzle ORM, SQLite / Turso",
  },
  {
    group: "Cloud & Delivery",
    items: "AWS Lambda, AWS EventBridge, AWS Amplify, Docker, GitHub, Vercel",
  },
];

const workingPrinciples = [
  "Start with the business requirement, not the framework.",
  "Break complicated workflows into clear, testable pieces.",
  "Keep architecture simple enough for the next engineer to follow.",
  "Test edge cases across real screens and network states before launch.",
  "Stay available after shipping when real users start using the product.",
];

export default function HomePage() {
  const featured = projectsData.filter((project) => project.featured);
  const [leadProject, ...secondaryProjects] = featured;

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.name,
    alternateName: siteConfig.brandName,
    url: siteConfig.url,
    jobTitle: siteConfig.role,
    description: siteConfig.description,
    sameAs: [siteConfig.socials.github],
    knowsAbout: [
      "Full-Stack Engineering",
      "React",
      "Next.js",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "MongoDB",
      "Prisma ORM",
      "AWS Lambda",
      "Docker",
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />

      {/* Hero */}
      <section className="border-b border-border bg-background pt-20 pb-24 sm:pt-28 sm:pb-32">
        <Container>
          <FadeIn className="max-w-3xl">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-medium text-muted-foreground">
              <span
                className="h-2 w-2 rounded-full bg-emerald-600"
                aria-hidden="true"
              />
              <span>{siteConfig.availability.label}</span>
            </div>

            <h1 className="mt-7 font-serif text-4xl font-medium tracking-[-0.025em] text-foreground sm:text-6xl sm:leading-[1.08]">
              Web software built{" "}
              <span className="italic text-accent">end to end</span>, from
              interface to infrastructure.
            </h1>

            <div className="mt-7 max-w-2xl space-y-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              <p>
                I&apos;m {siteConfig.name} — founder of{" "}
                <strong className="font-medium text-foreground">
                  {siteConfig.brandName}
                </strong>
                . I design and build full-stack web applications, integrations,
                and dependable websites for businesses and founders.
              </p>
              <p className="text-base">
                You work directly with the engineer writing the code across
                frontend UI, backend APIs, database design, and cloud
                deployment.
              </p>
            </div>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/contact"
                className={buttonVariants({ variant: "primary", size: "lg" })}
              >
                <span>Start a conversation</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                href="/projects"
                className={buttonVariants({ variant: "outline", size: "lg" })}
              >
                Explore selected work
              </Link>
            </div>
          </FadeIn>
        </Container>
      </section>

      {/* Selected Work */}
      <section className="border-b border-border bg-background py-20 sm:py-28">
        <Container>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              title="Selected work"
              description="Recent applications, tools, and integrations built to solve real workflow problems."
            />

            <Link
              href="/projects"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-accent"
            >
              <span>All projects</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 space-y-6">
            {leadProject && (
              <ProjectCard project={leadProject} layout="spotlight" />
            )}

            {secondaryProjects.length > 0 && (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {secondaryProjects.slice(0, 2).map((project) => (
                  <ProjectCard key={project.slug} project={project} />
                ))}
              </div>
            )}
          </div>
        </Container>
      </section>

      {/* Services Overview (No Pricing) */}
      <section className="border-b border-border bg-surface/60 py-20 sm:py-28">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <SectionHeading
                  title="What I can help you build"
                  description="From a sharp company website to a custom full-stack application or API integration, scoped around what your team actually needs."
                />

                <div className="mt-7">
                  <Link
                    href="/services"
                    className={buttonVariants({ variant: "outline", size: "md" })}
                  >
                    <span>Explore all services</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="divide-y divide-border border-t border-b border-border lg:col-span-8">
              {servicesData.map((service) => (
                <div
                  key={service.id}
                  className="group flex flex-col justify-between gap-4 py-7 sm:flex-row sm:items-start"
                >
                  <div className="max-w-xl">
                    <h3 className="text-lg font-semibold tracking-tight text-foreground">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {service.summary}
                    </p>
                  </div>

                  <Link
                    href={`/services#${service.id}`}
                    className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-foreground transition-colors hover:text-accent sm:mt-1"
                  >
                    <span>Details</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Technology Ledger + Approach */}
      <section className="border-b border-border bg-background py-20 sm:py-28">
        <Container>
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <SectionHeading
                title="Tools I work with daily"
                description="A steady full-stack toolkit chosen for reliability and speed."
              />

              <dl className="mt-9 divide-y divide-border border-t border-b border-border">
                {techLedger.map((row) => (
                  <div
                    key={row.group}
                    className="grid grid-cols-1 gap-1.5 py-4 sm:grid-cols-12 sm:gap-4"
                  >
                    <dt className="text-sm font-semibold text-foreground sm:col-span-4">
                      {row.group}
                    </dt>
                    <dd className="text-sm leading-relaxed text-muted-foreground sm:col-span-8">
                      {row.items}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="lg:col-span-6">
              <SectionHeading
                title="How I approach a project"
                description="Writing code is only half the job. Most bugs and delays come from rushing past the problem."
              />

              <ol className="mt-9 space-y-4">
                {workingPrinciples.map((point, index) => (
                  <li
                    key={point}
                    className="flex items-start gap-4 rounded-xl border border-border bg-card px-5 py-4"
                  >
                    <span className="mt-0.5 font-mono text-xs font-medium text-accent">
                      0{index + 1}
                    </span>
                    <span className="text-sm leading-relaxed text-foreground">
                      {point}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Container>
      </section>

      <ContactCta />
    </>
  );
}

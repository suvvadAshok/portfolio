import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { GitHubIcon } from "@/components/ui/brand-icons";
import {
  getNextProject,
  getProjectBySlug,
  projectsData,
} from "@/data/projects";
import { siteConfig } from "@/data/site";
import { Container } from "@/components/ui/container";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { ContactCta } from "@/components/sections/contact-cta";

export function generateStaticParams() {
  return projectsData.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: project.shortTitle,
    description: project.description,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} · ${siteConfig.brandName}`,
      description: project.description,
      url: `${siteConfig.url}/projects/${project.slug}`,
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const nextProject = getNextProject(project.slug);

  return (
    <>
      <article className="border-b border-border bg-background pt-12 pb-20 sm:pt-16 sm:pb-24">
        <Container>
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to work</span>
          </Link>

          <header className="mt-8 max-w-3xl">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
              <span className="font-medium text-accent">{project.category}</span>
              <span aria-hidden="true">·</span>
              <span>{project.status}</span>
              <span aria-hidden="true">·</span>
              <span>{project.year}</span>
            </div>

            <h1 className="mt-4 font-serif text-3xl font-medium tracking-[-0.025em] text-foreground sm:text-5xl">
              {project.title}
            </h1>

            <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
              {project.description}
            </p>

            {(project.liveUrl || project.repoUrl) && (
              <div className="mt-7 flex flex-wrap items-center gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonVariants({ variant: "primary", size: "md" })}
                  >
                    <span>Live preview</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}

                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonVariants({ variant: "outline", size: "md" })}
                  >
                    <GitHubIcon className="h-4 w-4" aria-hidden="true" />
                    <span>View source on GitHub</span>
                  </a>
                )}
              </div>
            )}
          </header>

          <div className="mt-10 overflow-hidden rounded-2xl border border-border bg-surface">
            <div className="relative aspect-[16/10] w-full">
              <Image
                src={project.thumbnail}
                alt={project.title}
                fill
                priority
                sizes="(max-width: 1200px) 100vw, 1152px"
                className="object-cover"
              />
            </div>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="space-y-12 lg:col-span-8">
              <section aria-labelledby="overview-heading">
                <h2
                  id="overview-heading"
                  className="font-serif text-2xl font-medium tracking-[-0.02em] text-foreground"
                >
                  Overview
                </h2>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                  {project.overview}
                </p>
              </section>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <Card className="p-6">
                  <h2 className="text-base font-semibold text-foreground">
                    The problem
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                    {project.problem}
                  </p>
                </Card>

                <Card className="p-6">
                  <h2 className="text-base font-semibold text-foreground">
                    The solution
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                    {project.solution}
                  </p>
                </Card>
              </div>

              <section aria-labelledby="architecture-heading">
                <h2
                  id="architecture-heading"
                  className="font-serif text-2xl font-medium tracking-[-0.02em] text-foreground"
                >
                  Architecture
                </h2>
                <div className="mt-3 rounded-2xl border border-border bg-surface/70 p-6 text-sm leading-relaxed text-muted-foreground">
                  {project.architecture}
                </div>
              </section>

              <section aria-labelledby="implementations-heading">
                <h2
                  id="implementations-heading"
                  className="font-serif text-2xl font-medium tracking-[-0.02em] text-foreground"
                >
                  Key implementation details
                </h2>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground">
                  {project.keyImplementations.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section aria-labelledby="challenges-heading">
                <h2
                  id="challenges-heading"
                  className="font-serif text-2xl font-medium tracking-[-0.02em] text-foreground"
                >
                  Challenges
                </h2>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground">
                  {project.challenges.map((challenge) => (
                    <li key={challenge} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-neutral-400"
                        aria-hidden="true"
                      />
                      <span>{challenge}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section aria-labelledby="outcomes-heading">
                <h2
                  id="outcomes-heading"
                  className="font-serif text-2xl font-medium tracking-[-0.02em] text-foreground"
                >
                  Results &amp; takeaways
                </h2>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground">
                  {project.outcomes.map((outcome) => (
                    <li key={outcome} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600"
                        aria-hidden="true"
                      />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            <aside className="lg:col-span-4">
              <div className="sticky top-24 space-y-6">
                <Card className="p-6">
                  <h2 className="text-sm font-semibold text-foreground">
                    Project details
                  </h2>
                  <dl className="mt-4 divide-y divide-border text-sm">
                    <div className="py-3">
                      <dt className="text-muted-foreground">Role</dt>
                      <dd className="mt-0.5 font-medium text-foreground">
                        {project.role}
                      </dd>
                    </div>
                    <div className="py-3">
                      <dt className="text-muted-foreground">Category</dt>
                      <dd className="mt-0.5 font-medium text-foreground">
                        {project.category}
                      </dd>
                    </div>
                    <div className="py-3">
                      <dt className="text-muted-foreground">Status</dt>
                      <dd className="mt-0.5 font-medium text-foreground">
                        {project.status} ({project.year})
                      </dd>
                    </div>
                  </dl>
                </Card>

                <Card className="p-6">
                  <h2 className="text-sm font-semibold text-foreground">
                    Technology stack
                  </h2>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <Badge key={tech} variant="default">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </Card>
              </div>
            </aside>
          </div>

          <div className="mt-16 border-t border-border pt-10">
            <p className="text-xs font-medium text-muted-foreground">
              Next case study
            </p>
            <Link
              href={`/projects/${nextProject.slug}`}
              className="group mt-3 flex items-center justify-between rounded-2xl border border-border bg-card p-6 transition-colors hover:border-neutral-300"
            >
              <div>
                <p className="text-xs font-medium text-accent">
                  {nextProject.category}
                </p>
                <h3 className="mt-1 text-lg font-semibold text-foreground transition-colors group-hover:text-accent">
                  {nextProject.title}
                </h3>
              </div>
              <ArrowRight
                className="h-5 w-5 text-muted-foreground transition-all group-hover:translate-x-1 group-hover:text-accent"
                aria-hidden="true"
              />
            </Link>
          </div>
        </Container>
      </article>

      <ContactCta />
    </>
  );
}

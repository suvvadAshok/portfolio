import type { Metadata } from "next";
import { projectsData } from "@/data/projects";
import { siteConfig } from "@/data/site";
import { Container } from "@/components/ui/container";
import { ProjectsGrid } from "@/components/projects/projects-grid";
import { ContactCta } from "@/components/sections/contact-cta";

export const metadata: Metadata = {
  title: "Work",
  description: `Projects and case studies built by ${siteConfig.name} (${siteConfig.brandName}) across full-stack applications, APIs, integrations, and SaaS tools.`,
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    title: `Work · ${siteConfig.brandName}`,
    description:
      "Web applications, integrations, and engineering case studies.",
    url: `${siteConfig.url}/projects`,
  },
};

export default function ProjectsPage() {
  return (
    <>
      <section className="border-b border-border bg-background pt-16 pb-24 sm:pt-24">
        <Container>
          <div className="max-w-3xl">
            <h1 className="font-serif text-4xl font-medium tracking-[-0.025em] text-foreground sm:text-5xl">
              Things I&apos;ve built and problems I&apos;ve solved.
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              A selection of applications, integrations, and technical tools
              spanning frontend interfaces, backend APIs, and databases.
            </p>
          </div>

          <div className="mt-12">
            <ProjectsGrid projects={projectsData} />
          </div>
        </Container>
      </section>

      <ContactCta />
    </>
  );
}

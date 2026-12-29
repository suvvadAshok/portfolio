import type { Metadata } from "next";
import { aboutData } from "@/data/about";
import { siteConfig } from "@/data/site";
import { Container } from "@/components/ui/container";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import { ContactCta } from "@/components/sections/contact-cta";

export const metadata: Metadata = {
  title: "About",
  description: `About ${siteConfig.name} (${siteConfig.brandName}) — Full-Stack Engineer with a Mechanical Engineering background building web applications end to end.`,
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: `About · ${siteConfig.brandName}`,
    description: `Background, technical stack, and engineering principles of ${siteConfig.name}.`,
    url: `${siteConfig.url}/about`,
  },
};

export default function AboutPage() {
  return (
    <>
      {/* Editorial Intro + Quick Profile Rail */}
      <section className="border-b border-border bg-background pt-16 pb-20 sm:pt-24 sm:pb-28">
        <Container>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h1 className="font-serif text-4xl font-medium tracking-[-0.025em] text-foreground sm:text-5xl">
                {aboutData.introduction.heading}
              </h1>

              <div className="mt-7 max-w-[65ch] space-y-5 text-base leading-relaxed text-muted-foreground">
                {aboutData.introduction.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>

            <aside className="lg:col-span-5">
              <Card className="p-6 sm:p-7">
                <h2 className="text-sm font-semibold text-foreground">
                  Quick profile
                </h2>

                <dl className="mt-5 divide-y divide-border text-sm">
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="text-muted-foreground">Name</dt>
                    <dd className="font-medium text-foreground">
                      {siteConfig.name}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="text-muted-foreground">Brand</dt>
                    <dd className="font-medium text-foreground">
                      {siteConfig.brandName}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="text-muted-foreground">Focus</dt>
                    <dd className="font-medium text-foreground">
                      Full-Stack Web Engineering
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="text-muted-foreground">Background</dt>
                    <dd className="font-medium text-foreground">
                      Mechanical Engineering
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="text-muted-foreground">Location</dt>
                    <dd className="font-medium text-foreground">
                      {siteConfig.location}
                    </dd>
                  </div>
                </dl>
              </Card>
            </aside>
          </div>
        </Container>
      </section>

      {/* Journey */}
      <section className="border-b border-border bg-surface/60 py-20 sm:py-24">
        <Container>
          <div className="max-w-[65ch]">
            <SectionHeading title={aboutData.engineeringJourney.heading} />

            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted-foreground">
              {aboutData.engineeringJourney.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Technical Expertise */}
      <section className="border-b border-border bg-background py-20 sm:py-24">
        <Container>
          <SectionHeading
            title="Technical stack"
            description="Technologies I use across frontend interfaces, backend APIs, databases, and deployment."
          />

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {aboutData.technicalExpertise.map((group) => (
              <Card key={group.category} className="p-6">
                <h3 className="text-base font-semibold text-foreground">
                  {group.category}
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <Badge key={skill} variant="default">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* Experience */}
      <section className="border-b border-border bg-surface/60 py-20 sm:py-24">
        <Container>
          <SectionHeading
            title="Experience"
            description="Roles and engineering responsibilities across web applications, APIs, and integrations."
          />

          <div className="mt-10 max-w-3xl space-y-5">
            {aboutData.workExperience.map((item) => (
              <Card key={`${item.role}-${item.organization}`} className="p-6">
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                  <div>
                    <h3 className="text-base font-semibold text-foreground">
                      {item.role}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {item.organization}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium text-muted-foreground">
                      {item.period}
                    </span>
                    {item.isPlaceholder && (
                      <Badge variant="warning">Update in src/data/about.ts</Badge>
                    )}
                  </div>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {item.summary}
                </p>

                {item.highlights && item.highlights.length > 0 && (
                  <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                    {item.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                          aria-hidden="true"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* Engineering Principles & Beyond */}
      <section className="border-b border-border bg-background py-20 sm:py-24">
        <Container>
          <SectionHeading title="How I think about engineering" />

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {aboutData.principles.map((point) => (
              <div
                key={point.title}
                className="rounded-2xl border border-border bg-card p-6"
              >
                <h3 className="text-base font-semibold text-foreground">
                  {point.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {point.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-16 max-w-[65ch] border-t border-border pt-14">
            <h2 className="font-serif text-2xl font-medium tracking-[-0.02em] text-foreground sm:text-3xl">
              Outside of work
            </h2>
            <div className="mt-4 space-y-4 text-base leading-relaxed text-muted-foreground">
              {aboutData.beyondDevelopment.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <ContactCta />
    </>
  );
}

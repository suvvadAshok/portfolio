import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { servicesData, workingProcessSteps } from "@/data/services";
import { siteConfig } from "@/data/site";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { buttonVariants } from "@/components/ui/button";
import { ContactCta } from "@/components/sections/contact-cta";

export const metadata: Metadata = {
  title: "Services",
  description: `Full-stack web applications, business websites, landing pages, API integrations, and ongoing maintenance by ${siteConfig.name} (${siteConfig.brandName}).`,
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: `Services · ${siteConfig.brandName}`,
    description:
      "Practical full-stack engineering services scoped around your product and business goals.",
    url: `${siteConfig.url}/services`,
  },
};

export default function ServicesPage() {
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: `${siteConfig.brandName} — ${siteConfig.name}`,
    url: `${siteConfig.url}/services`,
    provider: {
      "@type": "Person",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    areaServed: ["IN", "Worldwide"],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Engineering Services",
      itemListElement: servicesData.map((service) => ({
        "@type": "Offer",
        name: service.title,
        description: service.summary,
      })),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />

      {/* Intro */}
      <section className="border-b border-border bg-background pt-16 pb-20 sm:pt-24 sm:pb-24">
        <Container>
          <div className="max-w-3xl">
            <h1 className="font-serif text-4xl font-medium tracking-[-0.025em] text-foreground sm:text-5xl">
              Practical engineering for businesses and ideas.
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Every project is scoped directly around your goals, timeline, and
              technical requirements. No rigid packages or hidden layers — you
              work directly with me from planning through launch.
            </p>
          </div>
        </Container>
      </section>

      {/* Services List (No Pricing) */}
      <section className="border-b border-border bg-card py-16 sm:py-24">
        <Container>
          <div className="divide-y divide-border">
            {servicesData.map((service) => (
              <div
                key={service.id}
                id={service.id}
                className="grid grid-cols-1 gap-8 py-12 first:pt-0 last:pb-0 lg:grid-cols-12"
              >
                <div className="lg:col-span-5">
                  <h2 className="font-serif text-2xl font-medium tracking-[-0.02em] text-foreground sm:text-3xl">
                    {service.title}
                  </h2>

                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    <span className="font-medium text-foreground">Best for:</span>{" "}
                    {service.idealFor}
                  </p>

                  <div className="mt-6">
                    <Link
                      href={`/contact?service=${encodeURIComponent(service.projectTypeValue)}`}
                      className={buttonVariants({
                        variant: "outline",
                        size: "md",
                      })}
                    >
                      <span>{service.ctaLabel}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <p className="text-base leading-relaxed text-muted-foreground">
                    {service.summary}
                  </p>

                  <ul className="mt-6 grid grid-cols-1 gap-3 border-t border-border pt-6 text-sm text-foreground sm:grid-cols-2">
                    {service.includes.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Working Process */}
      <section className="border-b border-border bg-surface/60 py-20 sm:py-28">
        <Container>
          <SectionHeading
            title="How we work together"
            description="A clear, low-friction process so you always know what is being built and what happens next."
          />

          <ol className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {workingProcessSteps.map((step) => (
              <li
                key={step.number}
                className="rounded-2xl border border-border bg-card p-6"
              >
                <span className="font-mono text-xs font-medium text-accent">
                  {step.number}
                </span>
                <h3 className="mt-3 text-base font-semibold text-foreground">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <ContactCta
        title="Not sure where to start?"
        description="Send a short note about what you're trying to build or fix. I'll reply with honest feedback and a sensible way forward."
        secondaryLabel="View recent work"
        secondaryHref="/projects"
      />
    </>
  );
}

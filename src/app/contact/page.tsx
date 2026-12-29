import type { Metadata } from "next";
import { Suspense } from "react";
import { Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/brand-icons";
import { siteConfig } from "@/data/site";
import { Container } from "@/components/ui/container";
import { Card } from "@/components/ui/card";
import { ContactForm } from "@/components/contact/contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${siteConfig.name} (${siteConfig.brandName}) to discuss a web application, business website, or API integration.`,
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: `Contact · ${siteConfig.brandName}`,
    description:
      "Have a project, an idea, or a technical problem? Tell me a little about it.",
    url: `${siteConfig.url}/contact`,
  },
};

export default function ContactPage() {
  return (
    <section className="bg-background pt-16 pb-24 sm:pt-24">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h1 className="font-serif text-4xl font-medium tracking-[-0.025em] text-foreground sm:text-5xl">
              Let&apos;s discuss what you&apos;re building.
            </h1>

            <p className="mt-5 text-base leading-relaxed text-muted-foreground">
              Have a project, an idea, or a tricky technical problem? Send over
              a few lines about what you&apos;re working on. I&apos;ll review
              it and reply with clear next steps.
            </p>

            <div className="mt-10 space-y-5 border-t border-border pt-8">
              <div className="flex items-start gap-3">
                <Mail
                  className="mt-0.5 h-5 w-5 shrink-0 text-accent"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-medium text-foreground">Email</p>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {siteConfig.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <GitHubIcon
                  className="mt-0.5 h-5 w-5 shrink-0 text-accent"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-medium text-foreground">GitHub</p>
                  <a
                    href={siteConfig.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    github.com/ashokadvait
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <LinkedInIcon
                  className="mt-0.5 h-5 w-5 shrink-0 text-accent"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-medium text-foreground">
                    LinkedIn
                  </p>
                  <a
                    href={siteConfig.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  >
                    Connect on LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <Card className="p-6 sm:p-8">
              <Suspense
                fallback={
                  <div className="h-[420px] animate-pulse rounded-xl bg-surface" />
                }
              >
                <ContactForm />
              </Suspense>
            </Card>
          </div>
        </div>
      </Container>
    </section>
  );
}

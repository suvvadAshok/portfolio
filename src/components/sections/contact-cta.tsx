import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/data/site";
import { Container } from "@/components/ui/container";
import { buttonVariants } from "@/components/ui/button";

interface ContactCtaProps {
  title?: string;
  description?: string;
  primaryLabel?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export function ContactCta({
  title = "Have something in mind? Let's talk it through.",
  description = "Whether you need a business website, a custom web application, or help untangling a technical problem, send a short note and we'll take it from there.",
  primaryLabel = "Start a conversation",
  secondaryLabel = "See services",
  secondaryHref = "/services",
}: ContactCtaProps) {
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <div className="rounded-2xl border border-border bg-card px-7 py-12 shadow-[0_8px_30px_rgb(20,20,19,0.04)] sm:px-12 sm:py-16">
          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <h2 className="font-serif text-3xl font-medium tracking-[-0.02em] text-foreground sm:text-4xl">
                {title}
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
                {description}
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col lg:items-end">
              <Link
                href="/contact"
                className={buttonVariants({
                  variant: "primary",
                  size: "lg",
                  className: "w-full sm:w-auto lg:w-full",
                })}
              >
                <span>{primaryLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                href={secondaryHref}
                className={buttonVariants({
                  variant: "outline",
                  size: "lg",
                  className: "w-full sm:w-auto lg:w-full",
                })}
              >
                {secondaryLabel}
              </Link>
            </div>
          </div>

          <div className="mt-8 border-t border-border pt-5 text-sm text-muted-foreground">
            Prefer email? Write directly to{" "}
            <a
              href={`mailto:${siteConfig.email}`}
              className="font-medium text-foreground underline decoration-border hover:decoration-foreground"
            >
              {siteConfig.email}
            </a>
            .
          </div>
        </div>
      </Container>
    </section>
  );
}

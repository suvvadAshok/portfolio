import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/data/site";
import { Container } from "@/components/ui/container";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${siteConfig.brandName} (${siteConfig.domainLabel}) handles contact form submissions and visitor information.`,
  alternates: {
    canonical: "/privacy-policy",
  },
  openGraph: {
    title: `Privacy Policy · ${siteConfig.brandName}`,
    description: `How ${siteConfig.brandName} collects, uses, and protects enquiry details.`,
    url: `${siteConfig.url}/privacy-policy`,
  },
};

export default function PrivacyPolicyPage() {
  return (
    <section className="bg-background py-16 sm:py-24">
      <Container>
        <div className="max-w-[65ch]">
          <h1 className="font-serif text-4xl font-medium tracking-[-0.025em] text-foreground">
            Privacy Policy
          </h1>
          <p className="mt-3 text-sm text-muted-foreground">
            Effective December 2026
          </p>

          <div className="mt-10 space-y-8 text-sm leading-relaxed text-muted-foreground">
            <section>
              <h2 className="text-base font-semibold text-foreground">
                1. Information you share
              </h2>
              <p className="mt-2">
                When you send a message through the contact form on{" "}
                {siteConfig.domainLabel}, we collect only what you type into the
                form: your name, email address, optional company name, project
                type, timeline, and project notes.
              </p>
            </section>

            <section>
              <h2 className="text-base font-semibold text-foreground">
                2. How it is used
              </h2>
              <p className="mt-2">
                Your details are used only to read your enquiry, send a
                confirmation reply, and follow up on your project. Nothing is
                sold, rented, or added to marketing lists.
              </p>
            </section>

            <section>
              <h2 className="text-base font-semibold text-foreground">
                3. Delivery &amp; hosting
              </h2>
              <p className="mt-2">
                Form emails are sent through Resend and the site is hosted on
                Vercel. Request IP addresses are checked briefly in memory for
                spam and rate-limit protection and are not saved to a database.
              </p>
            </section>

            <section>
              <h2 className="text-base font-semibold text-foreground">
                4. Deleting your correspondence
              </h2>
              <p className="mt-2">
                If you want past email correspondence removed, write to{" "}
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="font-medium text-foreground underline decoration-border hover:decoration-foreground"
                >
                  {siteConfig.email}
                </a>{" "}
                or reach out via the{" "}
                <Link
                  href="/contact"
                  className="font-medium text-foreground underline decoration-border hover:decoration-foreground"
                >
                  Contact page
                </Link>
                .
              </p>
            </section>
          </div>
        </div>
      </Container>
    </section>
  );
}

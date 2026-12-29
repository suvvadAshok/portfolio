import Link from "next/link";
import { Container } from "@/components/ui/container";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="bg-background py-24 sm:py-32">
      <Container>
        <div className="max-w-lg">
          <h1 className="font-serif text-4xl font-medium tracking-[-0.025em] text-foreground">
            Page not found
          </h1>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            The link you followed may be broken, or the page may have been
            moved.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/"
              className={buttonVariants({ variant: "primary", size: "md" })}
            >
              Back to home
            </Link>
            <Link
              href="/contact"
              className={buttonVariants({ variant: "outline", size: "md" })}
            >
              Get in touch
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}

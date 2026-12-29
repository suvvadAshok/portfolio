import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ProjectItem } from "@/data/projects";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: ProjectItem;
  layout?: "default" | "spotlight";
}

export function ProjectCard({
  project,
  layout = "default",
}: ProjectCardProps) {
  const isSpotlight = layout === "spotlight";

  return (
    <article
      className={cn(
        "group overflow-hidden rounded-2xl border border-border bg-card transition-all duration-200 hover:border-neutral-300 hover:shadow-[0_12px_32px_rgb(20,20,19,0.06)]",
        isSpotlight
          ? "grid grid-cols-1 lg:grid-cols-12"
          : "flex flex-col"
      )}
    >
      <Link
        href={`/projects/${project.slug}`}
        className={cn(
          "relative block overflow-hidden bg-surface",
          isSpotlight
            ? "aspect-[16/10] border-b border-border lg:col-span-7 lg:aspect-auto lg:min-h-[340px] lg:border-r lg:border-b-0"
            : "aspect-[16/10] w-full border-b border-border"
        )}
      >
        <Image
          src={project.thumbnail}
          alt={project.title}
          fill
          sizes={
            isSpotlight
              ? "(max-width: 1024px) 100vw, 60vw"
              : "(max-width: 768px) 100vw, 50vw"
          }
          className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </Link>

      <div
        className={cn(
          "flex flex-1 flex-col justify-between p-6 sm:p-7",
          isSpotlight && "lg:col-span-5 lg:p-8"
        )}
      >
        <div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
            <span className="font-medium text-accent">{project.category}</span>
            <span aria-hidden="true">·</span>
            <span>{project.year}</span>
          </div>

          <h3
            className={cn(
              "mt-2.5 font-semibold tracking-tight text-foreground",
              isSpotlight ? "text-xl sm:text-2xl" : "text-lg"
            )}
          >
            <Link
              href={`/projects/${project.slug}`}
              className="transition-colors hover:text-accent"
            >
              {project.title}
            </Link>
          </h3>

          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            {project.description}
          </p>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {project.technologies.slice(0, isSpotlight ? 6 : 4).map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-border/80 bg-background px-2.5 py-1 text-xs text-muted-foreground"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-6 border-t border-border pt-4">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-accent"
          >
            <span>Read case study</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}

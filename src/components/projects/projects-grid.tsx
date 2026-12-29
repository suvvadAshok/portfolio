"use client";

import * as React from "react";
import {
  projectCategories,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/projects";
import { ProjectCard } from "@/components/projects/project-card";
import { cn } from "@/lib/utils";

interface ProjectsGridProps {
  projects: ProjectItem[];
}

export function ProjectsGrid({ projects }: ProjectsGridProps) {
  const [selectedCategory, setSelectedCategory] = React.useState<
    "All" | ProjectCategory
  >("All");

  const filteredProjects = React.useMemo(() => {
    if (selectedCategory === "All") return projects;
    return projects.filter((project) => project.category === selectedCategory);
  }, [projects, selectedCategory]);

  return (
    <div>
      {/* Category Filters */}
      <div
        role="tablist"
        aria-label="Filter projects by category"
        className="flex flex-wrap gap-2"
      >
        {projectCategories.map((category) => {
          const isActive = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSelectedCategory(category)}
              className={cn(
                "rounded-lg px-4 py-2 text-sm font-medium transition-colors cursor-pointer",
                isActive
                  ? "bg-foreground text-background"
                  : "border border-border bg-card text-muted-foreground hover:bg-surface hover:text-foreground"
              )}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Results Grid */}
      {filteredProjects.length === 0 ? (
        <div className="mt-10 rounded-xl border border-border bg-surface p-10 text-center">
          <p className="text-sm text-muted-foreground">
            No projects in the &ldquo;{selectedCategory}&rdquo; category yet.
          </p>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      )}
    </div>
  );
}


"use client";

import { useMemo, useState } from "react";
import type { Project, ProjectCategory } from "@/types/project";
import { PROJECT_CATEGORIES } from "@/lib/constants";
import { ProjectCard } from "./ProjectCard";
import { EmptyState } from "../shared/EmptyState";
import { cn } from "@/lib/utils";

interface ProjectGridProps {
  projects: Project[];
}

export function ProjectGrid({ projects }: ProjectGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    ProjectCategory | "all"
  >("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesCategory =
        selectedCategory === "all" || project.category === selectedCategory;
      const matchesQuery =
        !q ||
        project.title.toLowerCase().includes(q) ||
        project.summary.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [projects, selectedCategory, query]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 border-b border-[var(--color-border)] pb-6 lg:flex-row lg:items-center lg:justify-between">
        <div
          className="flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter projects by category"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === "all"}
            onClick={() => setSelectedCategory("all")}
            className={cn(
              "border px-3.5 py-1.5 text-xs font-medium uppercase tracking-wider transition-colors",
              selectedCategory === "all"
                ? "border-[var(--color-heritage-red)] bg-[var(--color-heritage-red)] text-white"
                : "border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-charcoal)] hover:border-[var(--color-heritage-red)]"
            )}
          >
            All Work
          </button>
          {PROJECT_CATEGORIES.map((cat) => (
            <button
              key={cat.value}
              type="button"
              role="tab"
              aria-selected={selectedCategory === cat.value}
              onClick={() => setSelectedCategory(cat.value)}
              className={cn(
                "border px-3.5 py-1.5 text-xs font-medium uppercase tracking-wider transition-colors",
                selectedCategory === cat.value
                  ? "border-[var(--color-heritage-red)] bg-[var(--color-heritage-red)] text-white"
                  : "border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-charcoal)] hover:border-[var(--color-heritage-red)]"
              )}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="w-full lg:w-64">
          <label htmlFor="project-search" className="sr-only">
            Search projects
          </label>
          <input
            id="project-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search archive..."
            className="w-full border border-[var(--color-border)] bg-[var(--color-surface)] px-3.5 py-2 text-sm text-[var(--color-charcoal)] placeholder:text-[var(--color-charcoal-muted)] focus:border-[var(--color-heritage-red)] focus:outline-none"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          title="No projects match this filter"
          description="Try selecting a different category or clearing your search query, or publish new documentary work in Sanity Studio."
        />
      ) : (
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <ProjectCard key={project._id} project={project} />
          ))}
        </div>
      )}
    </div>
  );
}

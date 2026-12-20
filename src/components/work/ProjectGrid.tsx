"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import type { Project, ProjectCategory } from "@/types/project";
import { PROJECT_CATEGORIES } from "@/lib/constants";
import { useDebounce } from "@/hooks/useDebounce";
import { ProjectCard } from "./ProjectCard";
import { EmptyState } from "../shared/EmptyState";
import { cn } from "@/lib/utils";

interface ProjectGridProps {
  projects: Project[];
  totalCount: number;
  availableCategories: ProjectCategory[];
  activeCategory?: string;
  activeQuery?: string;
}

export function ProjectGrid({
  projects,
  totalCount,
  availableCategories,
  activeCategory,
  activeQuery = "",
}: ProjectGridProps) {
  const router = useRouter();
  const [query, setQuery] = useState(activeQuery);
  const debouncedQuery = useDebounce(query, 350);

  useEffect(() => {
    setQuery(activeQuery);
  }, [activeQuery]);

  useEffect(() => {
    const trimmed = debouncedQuery.trim();
    const current = (activeQuery || "").trim();
    if (trimmed === current) return;

    const params = new URLSearchParams();
    if (activeCategory) params.set("category", activeCategory);
    if (trimmed) params.set("q", trimmed);
    const qs = params.toString();
    router.push(qs ? `/work?${qs}` : "/work");
  }, [debouncedQuery, activeCategory, activeQuery, router]);

  function handleCategoryChange(category: ProjectCategory | "all") {
    const params = new URLSearchParams();
    if (category !== "all") {
      params.set("category", category);
    }
    if (query.trim()) {
      params.set("q", query.trim());
    }
    const qs = params.toString();
    router.push(qs ? `/work?${qs}` : "/work");
  }

  const selectedCategory = activeCategory || "all";

  const activeCategoryTabs = PROJECT_CATEGORIES.filter((cat) =>
    availableCategories.includes(cat.value)
  );

  return (
    <div className="space-y-6 sm:space-y-8">
      <div className="flex flex-col gap-4 border-b border-[var(--color-border)] pb-5 sm:pb-6 lg:flex-row lg:items-center lg:justify-between">
        {activeCategoryTabs.length > 0 && (
          <div
            className="-mx-4 flex flex-nowrap gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0"
            role="tablist"
            aria-label="Filter projects by category"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === "all"}
              onClick={() => handleCategoryChange("all")}
              className={cn(
                "shrink-0 whitespace-nowrap border px-3.5 py-2 text-xs font-medium uppercase tracking-wider transition-colors",
                selectedCategory === "all"
                  ? "border-[var(--color-heritage-red)] bg-[var(--color-heritage-red)] text-white"
                  : "border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-charcoal)] hover:border-[var(--color-heritage-red)]"
              )}
            >
              All Work
            </button>
            {activeCategoryTabs.map((cat) => (
              <button
                key={cat.value}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat.value}
                onClick={() => handleCategoryChange(cat.value)}
                className={cn(
                  "shrink-0 whitespace-nowrap border px-3.5 py-2 text-xs font-medium uppercase tracking-wider transition-colors",
                  selectedCategory === cat.value
                    ? "border-[var(--color-heritage-red)] bg-[var(--color-heritage-red)] text-white"
                    : "border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-charcoal)] hover:border-[var(--color-heritage-red)]"
                )}
              >
                {cat.label}
              </button>
            ))}
          </div>
        )}

        <div className="flex w-full flex-col gap-2 sm:flex-row sm:items-center sm:justify-between lg:w-auto lg:justify-end">
          <div className="relative w-full sm:w-72 lg:w-64">
            <label htmlFor="project-search" className="sr-only">
              Search projects
            </label>
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-charcoal-muted)]"
              aria-hidden="true"
            />
            <input
              id="project-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search archive..."
              className="w-full border border-[var(--color-border)] bg-[var(--color-surface)] py-2 pl-9 pr-9 text-sm text-[var(--color-charcoal)] placeholder:text-[var(--color-charcoal-muted)] focus:border-[var(--color-heritage-red)] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--color-charcoal-muted)] hover:text-[var(--color-charcoal)]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
          <p className="text-xs text-[var(--color-charcoal-muted)]">
            {totalCount} {totalCount === 1 ? "project" : "projects"}
          </p>
        </div>
      </div>

      {projects.length === 0 ? (
        <EmptyState
          title="No projects match this filter"
          description="Try selecting a different category or clearing your search query, or publish new documentary work in Sanity Studio."
        />
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-8">
          {projects.map((project) => (
            <ProjectCard key={project._id} project={project} />
          ))}
        </div>
      )}
    </div>
  );
}

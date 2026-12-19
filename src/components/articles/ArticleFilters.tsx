import Link from "next/link";
import type { Category, Tag } from "@/types/sanity";
import { ARTICLE_CATEGORIES } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface ArticleFiltersProps {
  categories: Category[];
  tags: Tag[];
  activeCategorySlug?: string;
  activeTagSlug?: string;
}

export function ArticleFilters({
  categories,
  tags,
  activeCategorySlug,
  activeTagSlug,
}: ArticleFiltersProps) {
  const displayCategories =
    categories.length > 0
      ? categories
      : ARTICLE_CATEGORIES.map((c) => ({
          _id: c.slug,
          name: c.name,
          slug: c.slug,
        }));

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <Link
          href="/articles"
          className={cn(
            "border px-3.5 py-1.5 text-xs font-medium uppercase tracking-wider transition-colors",
            !activeCategorySlug
              ? "border-[var(--color-heritage-red)] bg-[var(--color-heritage-red)] text-white"
              : "border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-charcoal)] hover:border-[var(--color-heritage-red)]"
          )}
        >
          All Categories
        </Link>
        {displayCategories.map((category) => {
          const isActive = activeCategorySlug === category.slug;
          return (
            <Link
              key={category._id}
              href={`/articles/category/${category.slug}`}
              className={cn(
                "border px-3.5 py-1.5 text-xs font-medium uppercase tracking-wider transition-colors",
                isActive
                  ? "border-[var(--color-heritage-red)] bg-[var(--color-heritage-red)] text-white"
                  : "border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-charcoal)] hover:border-[var(--color-heritage-red)]"
              )}
            >
              {category.name}
            </Link>
          );
        })}
      </div>

      {tags.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="font-semibold uppercase tracking-wider text-[var(--color-charcoal-muted)]">
            Topics:
          </span>
          {tags.map((tag) => {
            const isActive = activeTagSlug === tag.slug;
            return (
              <Link
                key={tag._id}
                href={isActive ? "/articles" : `/articles?tag=${tag.slug}`}
                className={cn(
                  "px-2.5 py-1 transition-colors",
                  isActive
                    ? "bg-[var(--color-charcoal)] text-white"
                    : "bg-[var(--color-ivory-muted)] text-[var(--color-charcoal-muted)] hover:text-[var(--color-heritage-red)]"
                )}
              >
                #{tag.name}
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}

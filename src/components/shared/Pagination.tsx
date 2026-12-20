import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { getPageNumbers, type PaginationMeta } from "@/lib/pagination";

interface PaginationProps {
  pagination: PaginationMeta;
  basePath: string;
  queryParams?: Record<string, string | undefined>;
  itemLabel?: string;
}

function buildPageHref(
  basePath: string,
  page: number,
  queryParams?: Record<string, string | undefined>
): string {
  const params = new URLSearchParams();
  if (queryParams) {
    for (const [key, value] of Object.entries(queryParams)) {
      if (value && value.trim()) {
        params.set(key, value.trim());
      }
    }
  }
  if (page > 1) {
    params.set("page", String(page));
  }
  const qs = params.toString();
  return qs ? `${basePath}?${qs}` : basePath;
}

export function Pagination({
  pagination,
  basePath,
  queryParams,
  itemLabel = "items",
}: PaginationProps) {
  const { currentPage, totalPages, total, pageSize } = pagination;

  if (totalPages <= 1) {
    return null;
  }

  const pageNumbers = getPageNumbers(currentPage, totalPages);
  const startItem = (currentPage - 1) * pageSize + 1;
  const endItem = Math.min(currentPage * pageSize, total);

  return (
    <nav
      aria-label="Pagination"
      className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-[var(--color-border)] pt-6 sm:mt-12 sm:flex-row sm:pt-8"
    >
      <p className="text-xs text-[var(--color-charcoal-muted)]">
        Showing <span className="font-semibold text-[var(--color-charcoal)]">{startItem}</span>
        –<span className="font-semibold text-[var(--color-charcoal)]">{endItem}</span> of{" "}
        <span className="font-semibold text-[var(--color-charcoal)]">{total}</span> {itemLabel}
      </p>

      <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
        {currentPage > 1 ? (
          <Link
            href={buildPageHref(basePath, currentPage - 1, queryParams)}
            className="inline-flex items-center gap-1 border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2 text-xs font-semibold uppercase tracking-wider text-[var(--color-charcoal)] transition-colors hover:border-[var(--color-heritage-red)] hover:text-[var(--color-heritage-red)]"
            aria-label="Previous page"
          >
            <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Previous</span>
          </Link>
        ) : (
          <span
            aria-disabled="true"
            className="inline-flex cursor-not-allowed items-center gap-1 border border-[var(--color-border)] bg-[var(--color-ivory-muted)] px-3 py-2 text-xs font-semibold uppercase tracking-wider text-[var(--color-charcoal-muted)] opacity-50"
          >
            <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Previous</span>
          </span>
        )}

        <div className="flex items-center gap-1">
          {pageNumbers.map((entry, idx) =>
            entry === "ellipsis" ? (
              <span
                key={`ellipsis-${idx}`}
                className="px-2 py-1 text-xs text-[var(--color-charcoal-muted)]"
                aria-hidden="true"
              >
                &hellip;
              </span>
            ) : (
              <Link
                key={entry}
                href={buildPageHref(basePath, entry, queryParams)}
                aria-current={entry === currentPage ? "page" : undefined}
                className={cn(
                  "inline-flex min-w-[2.25rem] items-center justify-center border px-2.5 py-2 text-xs font-semibold transition-colors",
                  entry === currentPage
                    ? "border-[var(--color-heritage-red)] bg-[var(--color-heritage-red)] text-white"
                    : "border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-charcoal)] hover:border-[var(--color-heritage-red)] hover:text-[var(--color-heritage-red)]"
                )}
              >
                {entry}
              </Link>
            )
          )}
        </div>

        {currentPage < totalPages ? (
          <Link
            href={buildPageHref(basePath, currentPage + 1, queryParams)}
            className="inline-flex items-center gap-1 border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2 text-xs font-semibold uppercase tracking-wider text-[var(--color-charcoal)] transition-colors hover:border-[var(--color-heritage-red)] hover:text-[var(--color-heritage-red)]"
            aria-label="Next page"
          >
            <span className="hidden sm:inline">Next</span>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        ) : (
          <span
            aria-disabled="true"
            className="inline-flex cursor-not-allowed items-center gap-1 border border-[var(--color-border)] bg-[var(--color-ivory-muted)] px-3 py-2 text-xs font-semibold uppercase tracking-wider text-[var(--color-charcoal-muted)] opacity-50"
          >
            <span className="hidden sm:inline">Next</span>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        )}
      </div>
    </nav>
  );
}

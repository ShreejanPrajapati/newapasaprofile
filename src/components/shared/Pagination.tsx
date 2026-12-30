import Link from "next/link";
import {
  buildPageHref,
  getPageNumbers,
  type PaginationMeta,
} from "@/lib/pagination";
import { cn } from "@/lib/utils";

interface PaginationProps {
  pagination: PaginationMeta;
  basePath: string;
  queryParams?: Record<string, string | undefined>;
  itemLabel?: string;
}

const CELL =
  "inline-flex min-h-11 min-w-11 rounded-control items-center justify-center px-2 font-medium transition-colors";

export function Pagination({
  pagination,
  basePath,
  queryParams,
  itemLabel = "items",
}: PaginationProps) {
  const { currentPage, totalPages, total, pageSize } = pagination;
  if (totalPages <= 1) return null;

  const first = (currentPage - 1) * pageSize + 1;
  const last = Math.min(currentPage * pageSize, total);
  const href = (page: number) => buildPageHref(basePath, page, queryParams);

  return (
    <nav
      aria-label="Pagination"
      className="mt-16 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between"
    >
      <p className="text-ink-soft">
        {first}–{last} of {total} {itemLabel}
      </p>
      <ul className="-mx-2 flex flex-wrap items-center">
        {currentPage > 1 && (
          <li>
            <Link href={href(currentPage - 1)} rel="prev" className={cn(CELL, "hover:text-brick")}>
              Previous
            </Link>
          </li>
        )}
        {getPageNumbers(currentPage, totalPages).map((entry, index) =>
          entry === "ellipsis" ? (
            <li key={`gap-${index}`} aria-hidden="true" className={CELL}>
              …
            </li>
          ) : (
            <li key={entry} className="max-sm:hidden">
              <Link
                href={href(entry)}
                aria-label={`Page ${entry}`}
                aria-current={entry === currentPage ? "page" : undefined}
                className={cn(
                  CELL,
                  entry === currentPage ? "bg-brick text-paper" : "hover:text-brick"
                )}
              >
                {entry}
              </Link>
            </li>
          )
        )}
        {currentPage < totalPages && (
          <li>
            <Link href={href(currentPage + 1)} rel="next" className={cn(CELL, "hover:text-brick")}>
              Next
            </Link>
          </li>
        )}
      </ul>
    </nav>
  );
}

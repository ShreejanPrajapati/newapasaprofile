export interface PaginationMeta {
  total: number;
  currentPage: number;
  totalPages: number;
  pageSize: number;
}

export interface PaginatedResult<T> {
  items: T[];
  pagination: PaginationMeta;
}

export function buildPaginationMeta(
  total: number,
  requestedPage: number,
  pageSize: number
): PaginationMeta {
  const safePageSize = Math.max(1, pageSize);
  const totalPages = Math.max(1, Math.ceil(total / safePageSize));
  const currentPage = Math.min(Math.max(1, requestedPage), totalPages);

  return {
    total,
    currentPage,
    totalPages,
    pageSize: safePageSize,
  };
}

/** Reads a `?page=` value; anything that is not a positive integer is page 1. */
export function parsePageParam(value?: string | string[]): number {
  const page = Number(value);
  return Number.isInteger(page) && page > 0 ? page : 1;
}

export function buildPageHref(
  basePath: string,
  page: number,
  queryParams: Record<string, string | undefined> = {}
): string {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(queryParams)) {
    const trimmed = value?.trim();
    if (trimmed) params.set(key, trimmed);
  }
  if (page > 1) params.set("page", String(page));
  const query = params.toString();
  return query ? `${basePath}?${query}` : basePath;
}

export function getPageNumbers(
  currentPage: number,
  totalPages: number
): (number | "ellipsis")[] {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  const pages: (number | "ellipsis")[] = [1];

  const start = Math.max(2, currentPage - 1);
  const end = Math.min(totalPages - 1, currentPage + 1);

  if (start > 2) {
    pages.push("ellipsis");
  }

  for (let i = start; i <= end; i++) {
    pages.push(i);
  }

  if (end < totalPages - 1) {
    pages.push("ellipsis");
  }

  pages.push(totalPages);
  return pages;
}

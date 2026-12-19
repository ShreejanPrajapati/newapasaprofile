"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, X } from "lucide-react";
import { useDebounce } from "@/hooks/useDebounce";

export function ArticleSearch({ basePath = "/articles" }: { basePath?: string }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") || "";
  const [query, setQuery] = useState(initialQuery);
  const debouncedQuery = useDebounce(query, 350);

  useEffect(() => {
    const currentQ = searchParams.get("q") || "";
    if (debouncedQuery === currentQ) return;

    const params = new URLSearchParams(searchParams.toString());
    if (debouncedQuery.trim()) {
      params.set("q", debouncedQuery.trim());
    } else {
      params.delete("q");
    }
    params.delete("page");
    const qs = params.toString();
    router.push(qs ? `${basePath}?${qs}` : basePath);
  }, [debouncedQuery, basePath, router, searchParams]);

  return (
    <div className="relative w-full sm:w-72">
      <label htmlFor="article-search-input" className="sr-only">
        Search cultural articles
      </label>
      <Search
        className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-charcoal-muted)]"
        aria-hidden="true"
      />
      <input
        id="article-search-input"
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search articles..."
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
  );
}

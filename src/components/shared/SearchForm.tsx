"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";

const DEBOUNCE_MS = 350;

interface SearchFormProps {
  action: string;
  label: string;
  /** Current `q` from the URL. */
  query?: string;
  /** Other filters to keep while searching. */
  params?: Record<string, string | undefined>;
}

/**
 * Searches as you type. Navigation starts only from input events, never from
 * an effect watching the URL, so Back works and typing is never overwritten.
 * Results replace the history entry. Without JavaScript it is a plain GET form.
 */
export function SearchForm({
  action,
  label,
  query = "",
  params = {},
}: SearchFormProps) {
  const router = useRouter();
  const id = useId();
  const [value, setValue] = useState(query);
  const inputRef = useRef<HTMLInputElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const lastSearched = useRef(query);

  useEffect(() => () => clearTimeout(timer.current), []);

  // Adopt a query that came from elsewhere (a filter link, Back), but not the
  // echo of our own navigation, which may already be behind what was typed.
  useEffect(() => {
    if (query !== lastSearched.current) {
      lastSearched.current = query;
      setValue(query);
    }
  }, [query]);

  function search(next: string) {
    clearTimeout(timer.current);
    const trimmed = next.trim();
    if (trimmed === lastSearched.current) return;
    lastSearched.current = trimmed;

    const search = new URLSearchParams();
    for (const [key, param] of Object.entries(params)) {
      if (param) search.set(key, param);
    }
    if (trimmed) search.set("q", trimmed);
    const qs = search.toString();
    router.replace(qs ? `${action}?${qs}` : action, { scroll: false });
  }

  function handleChange(next: string) {
    setValue(next);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => search(next), DEBOUNCE_MS);
  }

  return (
    <form
      role="search"
      action={action}
      method="get"
      onSubmit={(event) => {
        event.preventDefault();
        search(value);
      }}
      className="relative w-full sm:w-80"
    >
      {Object.entries(params).map(([key, param]) =>
        param ? <input key={key} type="hidden" name={key} value={param} /> : null
      )}
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <Search
        className="pointer-events-none absolute left-3.5 top-1/2 size-5 -translate-y-1/2 text-ink-soft"
        aria-hidden="true"
      />
      <input
        ref={inputRef}
        id={id}
        name="q"
        type="search"
        value={value}
        onChange={(event) => handleChange(event.target.value)}
        placeholder={label}
        autoComplete="off"
        enterKeyHint="search"
        className="field px-11 [&::-webkit-search-cancel-button]:hidden"
      />
      {value && (
        <button
          type="button"
          aria-label="Clear search"
          onClick={() => {
            setValue("");
            search("");
            inputRef.current?.focus();
          }}
          className="absolute right-0 top-0 flex size-12 items-center justify-center text-ink-soft hover:text-ink"
        >
          <X className="size-5" aria-hidden="true" />
        </button>
      )}
    </form>
  );
}

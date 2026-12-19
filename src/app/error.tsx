"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Container } from "@/components/layout/Container";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[Application Error]:", error);
  }, [error]);

  return (
    <Container className="py-24 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-heritage-red)]">
        Something Went Wrong
      </p>
      <h1 className="mt-3 font-editorial text-3xl font-semibold text-[var(--color-charcoal)]">
        Unable to load this page
      </h1>
      <p className="mx-auto mt-3 max-w-md text-sm text-[var(--color-charcoal-muted)]">
        An unexpected error occurred while loading content. Please try again.
      </p>
      <div className="mt-8 flex justify-center gap-4">
        <button
          type="button"
          onClick={() => reset()}
          className="bg-[var(--color-heritage-red)] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[var(--color-heritage-red-hover)]"
        >
          Try Again
        </button>
        <Link
          href="/"
          className="border border-[var(--color-border-strong)] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-charcoal)]"
        >
          Return Home
        </Link>
      </div>
    </Container>
  );
}

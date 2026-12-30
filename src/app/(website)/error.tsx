"use client";

import { useEffect } from "react";
import { Container } from "@/components/layout/Container";
import { BUTTON_BASE, ButtonLink } from "@/components/shared/ButtonLink";

export default function WebsiteError({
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
    <Container className="py-24 sm:py-32">
      <h1 className="type-display text-title">This page did not load</h1>
      <p className="mt-4 max-w-[52ch] text-lede text-ink-soft">
        Something went wrong on our side. Try again, or go back to the home
        page.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={reset}
          className={`${BUTTON_BASE} bg-red text-white hover:bg-red-dark`}
        >
          Try again
        </button>
        <ButtonLink href="/" variant="outline">
          Go to the home page
        </ButtonLink>
      </div>
    </Container>
  );
}

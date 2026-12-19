import Link from "next/link";
import { Container } from "@/components/layout/Container";

export default function NotFound() {
  return (
    <Container className="py-24 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-heritage-red)]">
        404 — Archive Entry Not Found
      </p>
      <h1 className="mt-3 font-editorial text-4xl font-semibold text-[var(--color-charcoal)]">
        This page could not be found
      </h1>
      <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-[var(--color-charcoal-muted)]">
        The article, documentary, or archive record you are looking for may have
        been moved or has not been published yet.
      </p>
      <div className="mt-8 flex justify-center gap-4">
        <Link
          href="/"
          className="bg-[var(--color-heritage-red)] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[var(--color-heritage-red-hover)]"
        >
          Return Home
        </Link>
        <Link
          href="/articles"
          className="border border-[var(--color-border-strong)] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-charcoal)] transition-colors hover:border-[var(--color-heritage-red)]"
        >
          Browse Articles
        </Link>
      </div>
    </Container>
  );
}

import Link from "next/link";
import { Container } from "@/components/layout/Container";

export default function CollaborationNotFound() {
  return (
    <Container size="narrow" className="py-20 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-heritage-red)]">
        Not Found
      </p>
      <h1 className="mt-2 font-editorial text-3xl font-semibold text-[var(--color-charcoal)] sm:text-4xl">
        Collaboration Not Found
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-[var(--color-charcoal-muted)] sm:text-base">
        The collaboration you are looking for could not be found or may have
        been removed.
      </p>
      <div className="mt-8">
        <Link
          href="/collaborations"
          className="inline-block bg-[var(--color-heritage-red)] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[var(--color-heritage-red-hover)]"
        >
          Back to Collaborations
        </Link>
      </div>
    </Container>
  );
}

import Link from "next/link";
import { BookOpen } from "lucide-react";

interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  actionHref?: string;
}

export function EmptyState({
  title,
  description,
  actionLabel,
  actionHref,
}: EmptyStateProps) {
  return (
    <div className="border border-[var(--color-border)] bg-[var(--color-surface)] px-6 py-14 text-center">
      <BookOpen
        className="mx-auto mb-4 h-8 w-8 text-[var(--color-muted-gold)]"
        aria-hidden="true"
      />
      <h3 className="font-editorial text-xl font-semibold text-[var(--color-charcoal)]">
        {title}
      </h3>
      <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[var(--color-charcoal-muted)]">
        {description}
      </p>
      {actionLabel && actionHref && (
        <Link
          href={actionHref}
          className="mt-6 inline-block border border-[var(--color-heritage-red)] px-5 py-2 text-xs font-semibold uppercase tracking-wider text-[var(--color-heritage-red)] transition-colors hover:bg-[var(--color-heritage-red)] hover:text-white"
        >
          {actionLabel}
        </Link>
      )}
    </div>
  );
}

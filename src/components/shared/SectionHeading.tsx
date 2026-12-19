import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  actionLabel?: string;
  actionHref?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  actionLabel,
  actionHref,
}: SectionHeadingProps) {
  return (
    <div className="flex flex-col gap-4 border-b border-[var(--color-border)] pb-6 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl space-y-2">
        {eyebrow && (
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-heritage-red)]">
            {eyebrow}
          </p>
        )}
        <h2 className="font-editorial text-3xl font-semibold tracking-tight text-[var(--color-charcoal)] sm:text-4xl">
          {title}
        </h2>
        {description && (
          <p className="text-base leading-relaxed text-[var(--color-charcoal-muted)]">
            {description}
          </p>
        )}
      </div>

      {actionLabel && actionHref && (
        <Link
          href={actionHref}
          className="inline-flex items-center gap-2 text-sm font-medium text-[var(--color-heritage-red)] transition-colors hover:text-[var(--color-heritage-red-hover)]"
        >
          <span>{actionLabel}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}

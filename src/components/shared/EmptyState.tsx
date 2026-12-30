import { ButtonLink } from "./ButtonLink";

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
    <div className="rounded-card bg-parchment px-6 py-12 sm:px-10">
      <h2 className="text-heading">{title}</h2>
      <p className="mt-2 max-w-[56ch] text-ink-soft">{description}</p>
      {actionLabel && actionHref && (
        <ButtonLink href={actionHref} variant="outline" className="mt-6">
          {actionLabel}
        </ButtonLink>
      )}
    </div>
  );
}

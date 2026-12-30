import { ButtonLink } from "./ButtonLink";

interface SectionHeadingProps {
  title: string;
  description?: string;
  actionLabel?: string;
  actionHref?: string;
}

export function SectionHeading({
  title,
  description,
  actionLabel,
  actionHref,
}: SectionHeadingProps) {
  return (
    <div className="reveal flex flex-col gap-x-12 gap-y-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h2 className="text-title">{title}</h2>
        {description && (
          <p className="mt-2 max-w-[60ch] text-ink-soft">
            {description}
          </p>
        )}
      </div>
      {actionLabel && actionHref && (
        <ButtonLink
          href={actionHref}
          variant="outline"
          className="shrink-0 self-start sm:self-auto"
        >
          {actionLabel}
        </ButtonLink>
      )}
    </div>
  );
}

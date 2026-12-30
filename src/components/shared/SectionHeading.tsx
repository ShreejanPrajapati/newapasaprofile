import Link from "next/link";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  description?: string;
  actionLabel?: string;
  actionHref?: string;
  invert?: boolean;
}

export function SectionHeading({
  title,
  description,
  actionLabel,
  actionHref,
  invert = false,
}: SectionHeadingProps) {
  return (
    <div className="flex flex-col gap-x-12 gap-y-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h2 className="type-display text-title">{title}</h2>
        {description && (
          <p
            className={cn(
              "mt-3 max-w-[60ch]",
              invert ? "text-ink-invert-soft" : "text-ink-soft"
            )}
          >
            {description}
          </p>
        )}
      </div>
      {actionLabel && actionHref && (
        <Link href={actionHref} className="link shrink-0 self-start sm:self-auto">
          {actionLabel}
        </Link>
      )}
    </div>
  );
}

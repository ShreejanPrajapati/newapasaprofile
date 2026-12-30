import Link from "next/link";
import { cn } from "@/lib/utils";

export interface FilterOption {
  label: string;
  href: string;
  active: boolean;
}

export function FilterLinks({
  label,
  options,
}: {
  label: string;
  options: FilterOption[];
}) {
  if (options.length < 2) return null;

  return (
    <nav aria-label={label}>
      <ul className="flex gap-2 whitespace-nowrap max-sm:-mx-5 max-sm:overflow-x-auto max-sm:px-5 max-sm:py-1 sm:flex-wrap">
        {options.map((option) => (
          <li key={option.href}>
            <Link
              href={option.href}
              scroll={false}
              aria-current={option.active ? "page" : undefined}
              className={cn(
                "inline-flex min-h-11 items-center rounded-full border px-4 font-medium transition-colors",
                option.active
                  ? "border-brick bg-brick text-paper"
                  : "border-line text-ink-soft hover:border-brick hover:text-brick"
              )}
            >
              {option.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

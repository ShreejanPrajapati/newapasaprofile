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
      <ul className="flex gap-x-6 gap-y-1 whitespace-nowrap max-sm:-mx-5 max-sm:overflow-x-auto max-sm:px-5 max-sm:pt-1 sm:flex-wrap">
        {options.map((option) => (
          <li key={option.href}>
            <Link
              href={option.href}
              scroll={false}
              aria-current={option.active ? "page" : undefined}
              className={cn(
                "inline-flex min-h-11 items-center border-b-[3px] border-t-[3px] border-t-transparent font-semibold transition-colors",
                option.active
                  ? "border-b-red text-ink"
                  : "border-b-transparent text-ink-soft hover:border-b-line-strong hover:text-ink"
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

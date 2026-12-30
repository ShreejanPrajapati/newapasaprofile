import Link from "next/link";
import type { BreadcrumbItem } from "@/lib/seo";
import { cn } from "@/lib/utils";

/** Trail to the parent pages. The current page is left to the h1 below it. */
export function Breadcrumbs({
  items,
  invert = false,
}: {
  items: BreadcrumbItem[];
  invert?: boolean;
}) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className={cn(
          "flex flex-wrap items-center gap-x-2 text-[0.9375rem]",
          invert ? "text-ink-invert-soft" : "text-ink-soft"
        )}>
        {items.slice(0, -1).map((item, index) => (
          <li key={item.href} className="flex items-center gap-2">
            {index > 0 && <span aria-hidden="true">/</span>}
            <Link
              href={item.href}
              className="inline-block py-1 underline-offset-4 hover:underline"
            >
              {item.name}
            </Link>
          </li>
        ))}
      </ol>
    </nav>
  );
}

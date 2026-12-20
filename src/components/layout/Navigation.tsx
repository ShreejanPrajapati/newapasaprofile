"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MAIN_NAV_LINKS } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function Navigation({ hasWork = true }: { hasWork?: boolean }) {
  const pathname = usePathname();
  const links = hasWork
    ? MAIN_NAV_LINKS
    : MAIN_NAV_LINKS.filter((link) => link.href !== "/work");

  return (
    <nav aria-label="Main navigation" className="hidden md:block">
      <ul className="flex items-center gap-7">
        {links.map((link) => {
          const isActive =
            link.href === "/"
              ? pathname === "/"
              : pathname === link.href || pathname.startsWith(`${link.href}/`);

          return (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "relative py-1 text-sm font-medium transition-colors",
                  isActive
                    ? "text-[var(--color-heritage-red)]"
                    : "text-[var(--color-charcoal)] hover:text-[var(--color-heritage-red)]"
                )}
              >
                {link.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-[var(--color-heritage-red)]"
                  />
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

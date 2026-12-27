"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { MAIN_NAV_LINKS } from "@/lib/constants";
import type { HeaderNavItem } from "@/types/page";
import { cn } from "@/lib/utils";

export function MobileNavigation({
  hasWork = true,
  items,
}: {
  hasWork?: boolean;
  items?: HeaderNavItem[];
}) {
  const [open, setOpen] = useState(false);
  const [expandedGroupId, setExpandedGroupId] = useState<string | null>(null);
  const pathname = usePathname();

  const navItems: HeaderNavItem[] =
    items ??
    MAIN_NAV_LINKS.filter((link) => hasWork || link.href !== "/work").map(
      (link) => ({
        id: `static-${link.href}`,
        label: link.label,
        href: link.href,
      })
    );

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls="mobile-nav-menu"
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        className="inline-flex h-10 w-10 items-center justify-center border border-[var(--color-border)] text-[var(--color-charcoal)] transition-colors hover:border-[var(--color-heritage-red)] hover:text-[var(--color-heritage-red)]"
      >
        {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      {open && (
        <div
          id="mobile-nav-menu"
          className="absolute inset-x-0 top-full z-50 border-b border-[var(--color-border)] bg-[var(--color-ivory)] px-5 py-6"
        >
          <nav aria-label="Mobile navigation">
            <ul className="flex flex-col divide-y divide-[var(--color-border)]">
              {navItems.map((item) => {
                const hasChildren =
                  Boolean(item.isDropdown) && (item.children?.length ?? 0) > 0;
                const isChildActive = Boolean(
                  item.children?.some(
                    (c) =>
                      pathname === c.href || pathname.startsWith(`${c.href}/`)
                  )
                );
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname === item.href ||
                      pathname.startsWith(`${item.href}/`) ||
                      isChildActive;
                const isExpanded = expandedGroupId === item.id;

                if (hasChildren) {
                  return (
                    <li key={item.id} className="py-1">
                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        onClick={() =>
                          setExpandedGroupId((prev) =>
                            prev === item.id ? null : item.id
                          )
                        }
                        className={cn(
                          "flex w-full items-center justify-between py-3 text-base font-medium transition-colors",
                          isActive
                            ? "text-[var(--color-heritage-red)]"
                            : "text-[var(--color-charcoal)]"
                        )}
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          className={cn(
                            "h-4 w-4 transition-transform",
                            isExpanded && "rotate-180"
                          )}
                          aria-hidden="true"
                        />
                      </button>

                      {isExpanded && (
                        <ul className="mb-2 space-y-1 border-l-2 border-[var(--color-border)] pl-4">
                          {item.href && item.href !== "#" && (
                            <li>
                              <Link
                                href={item.href}
                                target={item.openInNewTab ? "_blank" : undefined}
                                rel={
                                  item.openInNewTab
                                    ? "noopener noreferrer"
                                    : undefined
                                }
                                onClick={() => setOpen(false)}
                                className="block py-2 text-xs font-semibold uppercase tracking-wider text-[var(--color-charcoal-muted)] hover:text-[var(--color-heritage-red)]"
                              >
                                {item.label} Overview
                              </Link>
                            </li>
                          )}
                          {item.children?.map((child) => (
                            <li key={child.id}>
                              <Link
                                href={child.href}
                                target={
                                  child.openInNewTab ? "_blank" : undefined
                                }
                                rel={
                                  child.openInNewTab
                                    ? "noopener noreferrer"
                                    : undefined
                                }
                                onClick={() => setOpen(false)}
                                className="block py-2 text-sm text-[var(--color-charcoal)] hover:text-[var(--color-heritage-red)]"
                              >
                                {child.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  );
                }

                return (
                  <li key={item.id}>
                    <Link
                      href={item.href}
                      target={item.openInNewTab ? "_blank" : undefined}
                      rel={item.openInNewTab ? "noopener noreferrer" : undefined}
                      onClick={() => setOpen(false)}
                      aria-current={isActive ? "page" : undefined}
                      className={cn(
                        "block py-3.5 text-base font-medium transition-colors",
                        isActive
                          ? "text-[var(--color-heritage-red)]"
                          : "text-[var(--color-charcoal)] hover:text-[var(--color-heritage-red)]"
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      )}
    </div>
  );
}

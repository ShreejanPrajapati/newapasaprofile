"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { MAIN_NAV_LINKS } from "@/lib/constants";
import type { HeaderNavItem } from "@/types/page";
import { cn } from "@/lib/utils";

export function Navigation({
  hasWork = true,
  items,
}: {
  hasWork?: boolean;
  items?: HeaderNavItem[];
}) {
  const pathname = usePathname();
  const [openDropdownId, setOpenDropdownId] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);

  const navItems: HeaderNavItem[] =
    items ??
    MAIN_NAV_LINKS.filter((link) => hasWork || link.href !== "/work").map(
      (link) => ({
        id: `static-${link.href}`,
        label: link.label,
        href: link.href,
      })
    );

  useEffect(() => {
    setOpenDropdownId(null);
  }, [pathname]);

  useEffect(() => {
    function handleOutside(event: MouseEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdownId(null);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenDropdownId(null);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <nav ref={navRef} aria-label="Main navigation" className="hidden md:block">
      <ul className="flex items-center gap-7">
        {navItems.map((item) => {
          const hasChildren =
            Boolean(item.isDropdown) && (item.children?.length ?? 0) > 0;
          const isChildActive = Boolean(
            item.children?.some(
              (c) => pathname === c.href || pathname.startsWith(`${c.href}/`)
            )
          );
          const isActive =
            item.href === "/"
              ? pathname === "/"
              : pathname === item.href ||
                pathname.startsWith(`${item.href}/`) ||
                isChildActive;
          const isOpen = openDropdownId === item.id;

          if (hasChildren) {
            return (
              <li
                key={item.id}
                className="relative"
                onMouseEnter={() => setOpenDropdownId(item.id)}
                onMouseLeave={() => setOpenDropdownId(null)}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-haspopup="menu"
                  onClick={() =>
                    setOpenDropdownId((prev) =>
                      prev === item.id ? null : item.id
                    )
                  }
                  className={cn(
                    "relative inline-flex items-center gap-1 py-1 text-sm font-medium transition-colors",
                    isActive
                      ? "text-[var(--color-heritage-red)]"
                      : "text-[var(--color-charcoal)] hover:text-[var(--color-heritage-red)]"
                  )}
                >
                  <span>{item.label}</span>
                  <ChevronDown
                    className={cn(
                      "h-3.5 w-3.5 transition-transform",
                      isOpen && "rotate-180"
                    )}
                    aria-hidden="true"
                  />
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-0.5 h-[2px] bg-[var(--color-heritage-red)]"
                    />
                  )}
                </button>

                {isOpen && (
                  <div
                    role="menu"
                    className="absolute left-0 top-full z-50 min-w-[220px] pt-2"
                  >
                    <ul className="border border-[var(--color-border)] bg-[var(--color-ivory)] py-2 shadow-sm">
                      {item.href && item.href !== "#" && (
                        <li role="none">
                          <Link
                            role="menuitem"
                            href={item.href}
                            target={item.openInNewTab ? "_blank" : undefined}
                            rel={
                              item.openInNewTab
                                ? "noopener noreferrer"
                                : undefined
                            }
                            onClick={() => setOpenDropdownId(null)}
                            className="block border-b border-[var(--color-border)] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[var(--color-charcoal-muted)] transition-colors hover:bg-[var(--color-ivory-muted)] hover:text-[var(--color-heritage-red)]"
                          >
                            {item.label} Overview
                          </Link>
                        </li>
                      )}
                      {item.children?.map((child) => {
                        const childActive =
                          pathname === child.href ||
                          pathname.startsWith(`${child.href}/`);
                        return (
                          <li key={child.id} role="none">
                            <Link
                              role="menuitem"
                              href={child.href}
                              target={child.openInNewTab ? "_blank" : undefined}
                              rel={
                                child.openInNewTab
                                  ? "noopener noreferrer"
                                  : undefined
                              }
                              onClick={() => setOpenDropdownId(null)}
                              className={cn(
                                "block px-4 py-2 text-sm transition-colors hover:bg-[var(--color-ivory-muted)]",
                                childActive
                                  ? "font-medium text-[var(--color-heritage-red)]"
                                  : "text-[var(--color-charcoal)] hover:text-[var(--color-heritage-red)]"
                              )}
                            >
                              {child.label}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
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
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "relative py-1 text-sm font-medium transition-colors",
                  isActive
                    ? "text-[var(--color-heritage-red)]"
                    : "text-[var(--color-charcoal)] hover:text-[var(--color-heritage-red)]"
                )}
              >
                {item.label}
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

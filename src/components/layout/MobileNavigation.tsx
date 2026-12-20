"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { MAIN_NAV_LINKS } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function MobileNavigation({ hasWork = true }: { hasWork?: boolean }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const links = hasWork
    ? MAIN_NAV_LINKS
    : MAIN_NAV_LINKS.filter((link) => link.href !== "/work");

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
              {links.map((link) => {
                const isActive =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname === link.href ||
                      pathname.startsWith(`${link.href}/`);

                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      aria-current={isActive ? "page" : undefined}
                      className={cn(
                        "block py-3.5 text-base font-medium transition-colors",
                        isActive
                          ? "text-[var(--color-heritage-red)]"
                          : "text-[var(--color-charcoal)] hover:text-[var(--color-heritage-red)]"
                      )}
                    >
                      {link.label}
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

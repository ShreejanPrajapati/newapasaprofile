"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import type { HeaderNavItem } from "@/types/page";
import { isNavItemActive } from "@/lib/navigation";
import { NavLink } from "./NavLink";

export function MobileNavigation({ items }: { items: HeaderNavItem[] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    }
    // The menu covers the page, so leaving it with Tab closes it.
    function handleFocusIn(event: FocusEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }
    // Rotating a tablet can reveal the desktop navigation.
    const desktop = window.matchMedia("(min-width: 64rem)");
    const handleDesktop = () => desktop.matches && setOpen(false);

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("focusin", handleFocusIn);
    desktop.addEventListener("change", handleDesktop);
    return () => {
      document.body.style.overflow = overflow;
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("focusin", handleFocusIn);
      desktop.removeEventListener("change", handleDesktop);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <div ref={rootRef} className="lg:hidden">
      <button
        ref={toggleRef}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-nav-menu"
        onClick={() => setOpen((value) => !value)}
        className="-mr-2 inline-flex min-h-12 items-center gap-2 px-2 font-medium"
      >
        {open ? (
          <X className="size-6" aria-hidden="true" />
        ) : (
          <Menu className="size-6" aria-hidden="true" />
        )}
        {open ? "Close" : "Menu"}
      </button>

      <nav
        id="mobile-nav-menu"
        aria-label="Main"
        hidden={!open}
        className="animate-open absolute inset-x-0 top-full h-[calc(100dvh-4.5rem)] overflow-y-auto overscroll-contain border-t border-line bg-paper px-5 pb-12 pt-4 sm:px-8"
      >
        <ul className="menu-cascade">
          {items.map((item) => (
            <li key={item.id} className="border-b border-line">
              <NavLink
                href={item.href}
                openInNewTab={item.openInNewTab}
                current={isNavItemActive(item, pathname)}
                onClick={close}
                className="block py-3.5 font-heading text-heading font-semibold aria-[current=page]:text-brick"
              >
                {item.label}
              </NavLink>
              {item.children && item.children.length > 0 && (
                <ul className="pb-4">
                  {item.children.map((child) => (
                    <li key={child.id}>
                      <NavLink
                        href={child.href}
                        openInNewTab={child.openInNewTab}
                        current={pathname === child.href}
                        onClick={close}
                        className="block py-2.5 text-lg text-ink-soft aria-[current=page]:text-brick"
                      >
                        {child.label}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}

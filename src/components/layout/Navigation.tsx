"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
import type { HeaderNavItem } from "@/types/page";
import { isNavItemActive } from "@/lib/navigation";
import { cn } from "@/lib/utils";
import { NavLink } from "./NavLink";

const ITEM =
  "inline-flex min-h-11 items-center gap-1 rounded-control px-3 text-base transition-colors";

function itemClass(active: boolean) {
  return cn(
    ITEM,
    active
      ? "bg-brick-tint font-medium text-brick"
      : "text-ink hover:bg-parchment"
  );
}

export function Navigation({ items }: { items: HeaderNavItem[] }) {
  const pathname = usePathname();
  const [openId, setOpenId] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => setOpenId(null), [pathname]);

  useEffect(() => {
    if (!openId) return;
    function handlePointerDown(event: PointerEvent) {
      if (!navRef.current?.contains(event.target as Node)) setOpenId(null);
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpenId(null);
      document.getElementById(`nav-toggle-${openId}`)?.focus();
    }
    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [openId]);

  return (
    <nav ref={navRef} aria-label="Main" className="hidden lg:block">
      <ul className="flex flex-wrap items-center justify-end gap-x-1">
        {items.map((item) => {
          const active = isNavItemActive(item, pathname);

          if (!item.isDropdown || !item.children?.length) {
            return (
              <li key={item.id}>
                <NavLink
                  href={item.href}
                  openInNewTab={item.openInNewTab}
                  current={active}
                  className={itemClass(active)}
                >
                  {item.label}
                </NavLink>
              </li>
            );
          }

          const isOpen = openId === item.id;
          return (
            <li
              key={item.id}
              className="relative"
              // Mouse only: a tap also fires pointerenter, and the click that
              // follows would close the menu again.
              onPointerEnter={(e) =>
                e.pointerType === "mouse" && setOpenId(item.id)
              }
              onPointerLeave={(e) =>
                e.pointerType === "mouse" && setOpenId(null)
              }
            >
              <button
                id={`nav-toggle-${item.id}`}
                type="button"
                aria-expanded={isOpen}
                aria-controls={`nav-list-${item.id}`}
                onClick={(e) => {
                  // Hover has already opened it for a mouse; keep it open.
                  const byMouse =
                    (e.nativeEvent as PointerEvent).pointerType === "mouse";
                  setOpenId(isOpen && !byMouse ? null : item.id);
                }}
                className={itemClass(active)}
              >
                {item.label}
                <ChevronDown
                  className={cn("size-4 transition-transform", isOpen && "rotate-180")}
                  aria-hidden="true"
                />
              </button>
              <ul
                id={`nav-list-${item.id}`}
                hidden={!isOpen}
                className="absolute right-0 top-full min-w-60 animate-open rounded-card border border-line bg-paper py-2"
              >
                {[
                  { ...item, id: `${item.id}-self`, label: `About ${item.label}` },
                  ...item.children,
                ].map((child) => (
                  <li key={child.id}>
                    <NavLink
                      href={child.href}
                      openInNewTab={child.openInNewTab}
                      current={pathname === child.href}
                      onClick={() => setOpenId(null)}
                      className="block px-5 py-2.5 hover:bg-parchment hover:text-brick aria-[current=page]:font-medium"
                    >
                      {child.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

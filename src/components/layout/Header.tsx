import Link from "next/link";
import Image from "next/image";
import type { SiteSettings } from "@/types/global";
import type { HeaderNavItem } from "@/types/page";
import { SITE_NAME, SITE_TAGLINE } from "@/lib/constants";
import { getImageUrl } from "@/sanity/image";
import { Container } from "./Container";
import { Navigation } from "./Navigation";
import { MobileNavigation } from "./MobileNavigation";

interface HeaderProps {
  settings?: SiteSettings | null;
  hasWork?: boolean;
  navItems?: HeaderNavItem[];
}

export function Header({ settings, hasWork = true, navItems }: HeaderProps) {
  const siteName = settings?.siteName || SITE_NAME;
  const tagline = settings?.tagline || SITE_TAGLINE;
  const hasCustomLogo = Boolean(settings?.logo?.asset);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--color-border)] bg-[var(--color-ivory)]/95 backdrop-blur-xs">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-[var(--color-heritage-red)] focus:px-4 focus:py-2 focus:text-sm focus:text-white"
      >
        Skip to content
      </a>

      <Container>
        <div className="relative flex h-20 items-center justify-between gap-6">
          <Link
            href="/"
            className="group flex items-center gap-3"
            aria-label={`${siteName} — Home`}
          >
            {hasCustomLogo ? (
              <Image
                src={getImageUrl(settings?.logo, { width: 240 })}
                alt={settings?.logo?.alt || siteName}
                width={150}
                height={40}
                className="h-9 w-auto object-contain"
                priority
              />
            ) : (
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="flex h-9 w-9 items-center justify-center border border-[var(--color-heritage-red)] font-editorial text-lg font-semibold text-[var(--color-heritage-red)]"
                >
                  न
                </span>
                <div className="flex flex-col">
                  <span className="font-editorial text-xl font-semibold tracking-tight text-[var(--color-charcoal)] transition-colors group-hover:text-[var(--color-heritage-red)]">
                    {siteName}
                  </span>
                  <span className="hidden text-[10px] uppercase tracking-[0.14em] text-[var(--color-charcoal-muted)] sm:block">
                    {tagline}
                  </span>
                </div>
              </div>
            )}
          </Link>

          <Navigation hasWork={hasWork} items={navItems} />
          <MobileNavigation hasWork={hasWork} items={navItems} />
        </div>
      </Container>
    </header>
  );
}

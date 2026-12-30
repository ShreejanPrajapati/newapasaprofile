import Link from "next/link";
import type { SiteSettings } from "@/types/global";
import type { HeaderNavItem } from "@/types/page";
import { SITE_NAME } from "@/lib/constants";
import { ButtonLink } from "../shared/ButtonLink";
import { CmsImage } from "../shared/CmsImage";
import { Container } from "./Container";
import { Navigation } from "./Navigation";
import { MobileNavigation } from "./MobileNavigation";

interface HeaderProps {
  settings?: SiteSettings | null;
  navItems: HeaderNavItem[];
}

export function Header({ settings, navItems }: HeaderProps) {
  const siteName = settings?.siteName || SITE_NAME;

  return (
    <header className="site-header sticky top-0 z-40 border-b border-line bg-paper">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-ink focus:px-4 focus:py-3 focus:font-medium focus:text-paper"
      >
        Skip to content
      </a>
      <Container className="flex h-[4.5rem] items-center justify-between gap-6 lg:h-20">
        <Link
          href="/"
          aria-label={`${siteName}, home`}
          className="flex shrink-0 items-center gap-3"
        >
          <CmsImage
            image={settings?.logo && { ...settings.logo, alt: "" }}
            fallbackAlt=""
            width={112}
            sizes="56px"
            priority
            className="site-logo size-12 lg:size-14"
          />
          <span className="font-heading text-xl font-semibold leading-none">
            {siteName}
          </span>
        </Link>
        <Navigation items={navItems} />
        <MobileNavigation items={navItems} />
        {settings?.socialLinks?.youtube && (
          <div className="hidden xl:block">
            <ButtonLink href={settings.socialLinks.youtube}>
              Watch on YouTube
            </ButtonLink>
          </div>
        )}
      </Container>
    </header>
  );
}

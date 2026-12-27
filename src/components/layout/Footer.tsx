import Link from "next/link";
import type { SiteSettings } from "@/types/global";
import type { FooterNavGroup } from "@/types/page";
import {
  ARTICLE_CATEGORIES,
  MAIN_NAV_LINKS,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TAGLINE,
} from "@/lib/constants";
import { Container } from "./Container";
import { SocialLinks } from "../shared/SocialLinks";

interface FooterProps {
  settings?: SiteSettings | null;
  hasWork?: boolean;
  footerGroups?: FooterNavGroup[];
}

export function Footer({
  settings,
  hasWork = true,
  footerGroups = [],
}: FooterProps) {
  const siteName = settings?.siteName || SITE_NAME;
  const tagline = settings?.tagline || SITE_TAGLINE;
  const statement = settings?.footerDescription || SITE_DESCRIPTION;
  const currentYear = new Date().getFullYear();
  const navLinks = hasWork
    ? MAIN_NAV_LINKS
    : MAIN_NAV_LINKS.filter((link) => link.href !== "/work");

  return (
    <footer className="mt-24 border-t border-[var(--color-border)] bg-[var(--color-ivory-muted)]">
      <Container>
        <div className="grid gap-12 py-16 md:grid-cols-12">
          <div className="space-y-4 md:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-heritage-red)]">
              {tagline}
            </p>
            <h2 className="font-editorial text-2xl font-semibold text-[var(--color-charcoal)]">
              {siteName}
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-[var(--color-charcoal-muted)]">
              {statement}
            </p>
            {settings?.location && (
              <p className="text-xs uppercase tracking-wider text-[var(--color-charcoal-muted)]">
                {settings.location}
              </p>
            )}
          </div>

          <div className="space-y-4 md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-charcoal)]">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[var(--color-charcoal-muted)] transition-colors hover:text-[var(--color-heritage-red)]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4 md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-charcoal)]">
              Editorial Sections
            </h3>
            <ul className="grid grid-cols-1 gap-2 text-sm sm:grid-cols-2">
              {ARTICLE_CATEGORIES.map((category) => (
                <li key={category.slug}>
                  <Link
                    href={`/articles/category/${category.slug}`}
                    className="text-[var(--color-charcoal-muted)] transition-colors hover:text-[var(--color-heritage-red)]"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="pt-4">
              {settings?.contactEmail && (
                <p className="mb-3 text-sm text-[var(--color-charcoal-muted)]">
                  <a
                    href={`mailto:${settings.contactEmail}`}
                    className="underline underline-offset-4 hover:text-[var(--color-heritage-red)]"
                  >
                    {settings.contactEmail}
                  </a>
                </p>
              )}
              <SocialLinks links={settings?.socialLinks} showLabels />
            </div>
          </div>
        </div>

        {footerGroups.length > 0 && (
          <div className="grid gap-8 border-t border-[var(--color-border)] py-10 sm:grid-cols-2 md:grid-cols-4">
            {footerGroups.map((group) => (
              <div key={group.section} className="space-y-3">
                <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-charcoal)]">
                  {group.section}
                </h3>
                <ul className="space-y-2 text-sm">
                  {group.links.map((link) => (
                    <li key={link.id}>
                      <Link
                        href={link.href}
                        target={link.openInNewTab ? "_blank" : undefined}
                        rel={
                          link.openInNewTab ? "noopener noreferrer" : undefined
                        }
                        className="text-[var(--color-charcoal-muted)] transition-colors hover:text-[var(--color-heritage-red)]"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}

        <div className="flex flex-col items-start justify-between gap-4 border-t border-[var(--color-border)] py-6 text-xs text-[var(--color-charcoal-muted)] sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {siteName}. Independent Cultural Documentation
            Initiative.
          </p>
          <p>Preserving Newa Heritage Across Generations</p>
        </div>
      </Container>
    </footer>
  );
}

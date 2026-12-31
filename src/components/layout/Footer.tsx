import type { SiteSettings } from "@/types/global";
import type { FooterNavGroup } from "@/types/page";
import type { Category } from "@/types/sanity";
import {
  MAIN_NAV_LINKS,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TAGLINE,
  SOCIAL_LINKS,
} from "@/lib/constants";
import { Container } from "./Container";
import { NavLink } from "./NavLink";
import { SocialIcons } from "../shared/SocialIcons";

interface FooterProps {
  settings?: SiteSettings | null;
  hasWork: boolean;
  categories: Category[];
  footerGroups: FooterNavGroup[];
}

export function Footer({
  settings,
  hasWork,
  categories,
  footerGroups,
}: FooterProps) {
  const siteName = settings?.siteName || SITE_NAME;

  const groups: FooterNavGroup[] = [
    {
      section: "Explore",
      links: MAIN_NAV_LINKS.filter((l) => hasWork || l.href !== "/work").map(
        (link) => ({ ...link, id: link.href })
      ),
    },
    {
      section: "Article topics",
      links: categories.map((category) => ({
        id: category._id,
        label: category.name,
        href: `/articles/category/${category.slug}`,
      })),
    },
    ...footerGroups,
  ].filter((group) => group.links.length > 0);

  return (
    <footer className="on-dark bg-timber text-ink-invert">
      <Container className="py-16 sm:py-20">
        <div className="grid gap-x-12 gap-y-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="max-w-[24ch] text-balance font-heading text-heading font-semibold">
              {settings?.tagline || SITE_TAGLINE}
            </p>
            <p className="mt-5 max-w-[52ch] text-ink-invert-soft">
              {settings?.footerDescription || SITE_DESCRIPTION}
            </p>
            {settings?.contactEmail && (
              <a
                href={`mailto:${settings.contactEmail}`}
                className="link mt-6 break-all text-lg"
              >
                {settings.contactEmail}
              </a>
            )}
          </div>

          <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:flex sm:flex-wrap sm:justify-between lg:col-span-6">
            {groups.map((group) => (
              <nav key={group.section} aria-label={group.section}>
                <h2 className="font-sans text-meta tracking-normal text-ink-invert-soft">
                  {group.section}
                </h2>
                <ul className="mt-2">
                  {group.links.map((link) => (
                    <li key={link.id}>
                      <NavLink
                        href={link.href}
                        openInNewTab={link.openInNewTab}
                        className="inline-block py-1.5 underline-offset-4 hover:underline"
                      >
                        {link.label}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
            <SocialIcons
              links={settings ? settings.socialLinks : SOCIAL_LINKS}
              owner={siteName}
              title="Follow us"
            />
          </div>
        </div>

        <p className="mt-16 border-t border-timber-line pt-6 text-meta text-ink-invert-soft">
          © {new Date().getFullYear()} {siteName}
          {settings?.location ? `, ${settings.location}` : ""}
        </p>
      </Container>
    </footer>
  );
}

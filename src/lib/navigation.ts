import { MAIN_NAV_LINKS } from "@/lib/constants";
import type {
  CustomPage,
  FooterNavGroup,
  HeaderNavItem,
} from "@/types/page";

export const RESERVED_PAGE_SLUGS = new Set([
  "about",
  "work",
  "articles",
  "collaborations",
  "team",
  "contact",
  "studio",
  "api",
  "admin",
  "login",
  "robots.txt",
  "sitemap.xml",
  "manifest.webmanifest",
]);

export function isReservedPageSlug(slug?: string | null): boolean {
  const normalized = (slug || "").trim().toLowerCase().replace(/^\/+|\/+$/g, "");
  return RESERVED_PAGE_SLUGS.has(normalized);
}

function getPageLabel(page: Pick<CustomPage, "menuLabel" | "title">): string {
  return page.menuLabel?.trim() || page.title;
}

function getPageHref(slug: string): string {
  const clean = slug.replace(/^\/+/, "");
  return `/${clean}`;
}

export function buildHeaderNavigation(
  pages: CustomPage[],
  hasWork: boolean = true
): HeaderNavItem[] {
  const staticItems: HeaderNavItem[] = MAIN_NAV_LINKS.filter(
    (link) => hasWork || link.href !== "/work"
  ).map((link) => ({
    id: `static-${link.href}`,
    label: link.label,
    href: link.href,
  }));

  const publishedHeaderPages = pages
    .filter((p) => p.status === "published" && p.showInHeader && p.slug)
    .slice()
    .sort((a, b) => {
      const orderDiff = (a.menuOrder ?? 0) - (b.menuOrder ?? 0);
      if (orderDiff !== 0) return orderDiff;
      return getPageLabel(a).localeCompare(getPageLabel(b));
    });

  const childrenByParent = new Map<string, CustomPage[]>();
  for (const page of publishedHeaderPages) {
    if (page.headerPlacement === "submenu_item" && page.parentPageId) {
      const list = childrenByParent.get(page.parentPageId) ?? [];
      list.push(page);
      childrenByParent.set(page.parentPageId, list);
    }
  }

  const dynamicItems: HeaderNavItem[] = [];

  for (const page of publishedHeaderPages) {
    if (page.headerPlacement === "submenu_item") {
      // Rendered under its dropdown_parent; orphaned items are safely hidden
      continue;
    }

    if (page.headerPlacement === "dropdown_parent") {
      const children = (childrenByParent.get(page._id) ?? []).map((child) => ({
        id: child._id,
        label: getPageLabel(child),
        href: getPageHref(child.slug),
        openInNewTab: Boolean(child.openInNewTab),
      }));

      dynamicItems.push({
        id: page._id,
        label: getPageLabel(page),
        href: getPageHref(page.slug),
        openInNewTab: Boolean(page.openInNewTab),
        isDropdown: true,
        children,
      });
      continue;
    }

    dynamicItems.push({
      id: page._id,
      label: getPageLabel(page),
      href: getPageHref(page.slug),
      openInNewTab: Boolean(page.openInNewTab),
    });
  }

  return [...staticItems, ...dynamicItems];
}

export function buildFooterNavigation(pages: CustomPage[]): FooterNavGroup[] {
  const publishedFooterPages = pages
    .filter((p) => p.status === "published" && p.showInFooter && p.slug)
    .slice()
    .sort((a, b) => {
      const orderDiff = (a.menuOrder ?? 0) - (b.menuOrder ?? 0);
      if (orderDiff !== 0) return orderDiff;
      return getPageLabel(a).localeCompare(getPageLabel(b));
    });

  const groups = new Map<string, FooterNavGroup["links"]>();

  for (const page of publishedFooterPages) {
    const section = page.footerSection?.trim() || "Pages";
    const list = groups.get(section) ?? [];
    list.push({
      id: page._id,
      label: getPageLabel(page),
      href: getPageHref(page.slug),
      openInNewTab: Boolean(page.openInNewTab),
    });
    groups.set(section, list);
  }

  return Array.from(groups.entries()).map(([section, links]) => ({
    section,
    links,
  }));
}

export function isNavItemActive(
  item: Pick<HeaderNavItem, "href" | "children">,
  pathname: string
): boolean {
  if (item.href === "/") return pathname === "/";
  return (
    pathname === item.href ||
    pathname.startsWith(`${item.href}/`) ||
    Boolean(item.children?.some((child) => isNavItemActive(child, pathname)))
  );
}

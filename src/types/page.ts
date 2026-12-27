import type { PortableTextBlock } from "@portabletext/types";
import type { SanityImage, SeoFields } from "./sanity";

export type PageStatus = "draft" | "published";
export type HeaderPlacement = "top_level" | "dropdown_parent" | "submenu_item";
export type FooterSectionName = "Company" | "Resources" | "Legal" | "Community";

export interface CustomPage {
  _id: string;
  _createdAt: string;
  _updatedAt: string;
  title: string;
  slug: string;
  subtitle?: string;
  coverImage?: SanityImage;
  content: PortableTextBlock[];
  status: PageStatus;
  showInHeader: boolean;
  showInFooter: boolean;
  headerPlacement: HeaderPlacement;
  parentPageId?: string | null;
  footerSection?: string;
  menuOrder: number;
  menuLabel?: string;
  openInNewTab: boolean;
  seo?: SeoFields;
}

export interface HeaderNavChild {
  id: string;
  label: string;
  href: string;
  openInNewTab?: boolean;
}

export interface HeaderNavItem {
  id: string;
  label: string;
  href: string;
  openInNewTab?: boolean;
  isDropdown?: boolean;
  children?: HeaderNavChild[];
}

export interface FooterNavGroup {
  section: string;
  links: {
    id: string;
    label: string;
    href: string;
    openInNewTab?: boolean;
  }[];
}

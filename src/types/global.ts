import type { PortableTextBlock } from "@portabletext/types";
import type { ArticleListItem } from "./article";
import type { Project } from "./project";
import type { SanityImage, SeoFields } from "./sanity";

export interface SocialLinksData {
  instagram?: string;
  facebook?: string;
  youtube?: string;
  twitter?: string;
  tiktok?: string;
}

export interface TeamMember {
  _id: string;
  name: string;
  role?: string;
  bio: string;
  image?: SanityImage;
  socialLinks?: SocialLinksData;
  order: number;
  visible: boolean;
}

export interface Collaboration {
  _id: string;
  partnerName: string;
  partnerType?: "cultural" | "brand" | "community" | "academic";
  logo?: SanityImage;
  featuredImage?: SanityImage;
  projectTitle: string;
  slug?: string;
  description: string;
  images?: SanityImage[];
  date?: string;
  externalUrl?: string;
  socialLinks?: SocialLinksData;
  featured?: boolean;
  isIndexable?: boolean;
  seo?: SeoFields;
}

export interface HomepageData {
  heroHeading: string;
  heroSubheading?: string;
  heroDescription: string;
  heroBackground?: SanityImage;
  heroImage?: SanityImage;
  introHeading?: string;
  introBody?: string;
  featuredProjects?: Project[];
  featuredArticles?: ArticleListItem[];
  collaborationHeading?: string;
  collaborationDescription?: string;
  ctaHeading?: string;
  ctaDescription?: string;
  ctaButtonText?: string;
  ctaButtonHref?: string;
  isIndexable?: boolean;
  seo?: SeoFields;
}

export interface AboutPageData {
  heroTitle?: string;
  heroSubtitle?: string;
  storyHeading?: string;
  ourStory?: PortableTextBlock[];
  mission?: string;
  vision?: string;
  whatWeDo?: {
    title: string;
    description: string;
  }[];
  approach?: PortableTextBlock[];
  values?: {
    title: string;
    description: string;
  }[];
  isIndexable?: boolean;
  seo?: SeoFields;
}

export interface PageIndexingSettings {
  workIndexable?: boolean;
  articlesIndexable?: boolean;
  collaborationsIndexable?: boolean;
  teamIndexable?: boolean;
  contactIndexable?: boolean;
}

export interface PageSeoSettings {
  workSeo?: SeoFields;
  articlesSeo?: SeoFields;
  collaborationsSeo?: SeoFields;
  teamSeo?: SeoFields;
  contactSeo?: SeoFields;
}

export interface SiteSettings {
  siteName: string;
  tagline?: string;
  logo?: SanityImage;
  favicon?: SanityImage;
  contactEmail?: string;
  location?: string;
  socialLinks?: SocialLinksData;
  defaultSeoTitle?: string;
  defaultSeoDescription?: string;
  defaultOgImage?: SanityImage;
  footerDescription?: string;
  pageIndexing?: PageIndexingSettings;
  pageSeo?: PageSeoSettings;
}

export interface SanitySlug {
  _type: "slug";
  current: string;
}

export interface SanityImageAsset {
  _id?: string;
  _ref?: string;
  url?: string;
  metadata?: {
    lqip?: string;
    dimensions?: {
      width: number;
      height: number;
      aspectRatio: number;
    };
  };
}

export interface SanityImage {
  _type?: "image";
  asset: SanityImageAsset;
  alt?: string;
  caption?: string;
  credit?: string;
  hotspot?: {
    x: number;
    y: number;
    height: number;
    width: number;
  };
  crop?: {
    top: number;
    bottom: number;
    left: number;
    right: number;
  };
}

export interface SeoFields {
  isIndexable?: boolean;
  isFollowable?: boolean;
  metaTitle?: string;
  metaDescription?: string;
  canonicalUrl?: string;
  focusKeyword?: string;
  keywords?: string[];
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: SanityImage;
  twitterCard?: "summary_large_image" | "summary";
  twitterImage?: SanityImage;
  structuredData?: string;
  noIndex?: boolean;
  noFollow?: boolean;
}

export type PublishingStatus = "draft" | "in_review" | "published" | "archived";

export interface Category {
  _id: string;
  name: string;
  slug: string;
  description?: string;
  image?: SanityImage;
  isIndexable?: boolean;
  articleCount?: number;
  seo?: SeoFields;
}

export interface Tag {
  _id: string;
  name: string;
  slug: string;
}

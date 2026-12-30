import type { PortableTextBlock } from "@portabletext/types";
import type {
  Category,
  PublishingStatus,
  SanityImage,
  SeoFields,
  Tag,
} from "./sanity";

export interface ArticleReference {
  _key?: string;
  title: string;
  source?: string;
  url?: string;
  notes?: string;
}

export interface ArticleAuthor {
  _id: string;
  name: string;
  role?: string;
  image?: SanityImage;
  bio?: string;
}

export interface Article {
  _id: string;
  _createdAt: string;
  _updatedAt: string;
  title: string;
  slug: string;
  excerpt: string;
  coverImage?: SanityImage;
  author?: ArticleAuthor;
  category?: Category;
  tags?: Tag[];
  featured?: boolean;
  status: PublishingStatus;
  publishedAt?: string;
  updatedAt?: string;
  estimatedReadingTime?: number;
  body?: PortableTextBlock[];
  references?: ArticleReference[];
  seo?: SeoFields;
}

export interface ArticleListItem {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  coverImage?: SanityImage;
  author?: {
    name: string;
    role?: string;
  };
  category?: {
    _id: string;
    name: string;
    slug: string;
  };
  tags?: {
    _id: string;
    name: string;
    slug: string;
  }[];
  featured?: boolean;
  publishedAt?: string;
  updatedAt?: string;
  estimatedReadingTime?: number;
}

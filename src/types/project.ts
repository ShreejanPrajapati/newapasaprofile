import type { PortableTextBlock } from "@portabletext/types";
import type { PublishingStatus, SanityImage, SeoFields } from "./sanity";

export type ProjectCategory =
  | "documentaries"
  | "festivals-traditions"
  | "architecture-heritage"
  | "photography"
  | "promotional-projects"
  | "heritage-walks";

export interface Project {
  _id: string;
  _createdAt: string;
  _updatedAt: string;
  title: string;
  slug: string;
  category: ProjectCategory;
  summary: string;
  description?: PortableTextBlock[];
  coverImage?: SanityImage;
  gallery?: SanityImage[];
  youtubeUrl?: string;
  projectDate?: string;
  /** Running time in seconds; known for the YouTube archive. */
  durationSeconds?: number;
  collaborators?: string[];
  credits?: string;
  featured?: boolean;
  status: PublishingStatus;
  seo?: SeoFields;
}

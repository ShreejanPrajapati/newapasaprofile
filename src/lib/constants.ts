import type { SocialLinksData } from "@/types/global";
import type { ProjectCategory } from "@/types/project";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://newapasa.vercel.app";

export const SITE_NAME = "Newa Pasa";
export const SITE_TAGLINE = "Documenting Culture. Connecting Generations.";
export const SITE_DESCRIPTION =
  "An independent cultural media and documentation initiative dedicated to preserving and promoting Newa heritage through research, documentaries, photography, and visual storytelling.";

/** Used only when Site Settings cannot be read from Sanity. */
export const SOCIAL_LINKS: SocialLinksData = {
  youtube: "https://www.youtube.com/@newa-pasa",
  instagram: "https://www.instagram.com/newapasaofficial/",
  facebook: "https://www.facebook.com/newapasaofficial",
  tiktok: "https://www.tiktok.com/@newapasaofficial",
};

export const MAIN_NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Our Work", href: "/work" },
  { label: "Articles", href: "/articles" },
  { label: "Collaborations", href: "/collaborations" },
  { label: "Team", href: "/team" },
  { label: "Contact", href: "/contact" },
] as const;

export const ARTICLE_CATEGORIES = [
  { name: "Festivals & Traditions", slug: "festivals-traditions" },
  { name: "Architecture & Heritage", slug: "architecture-heritage" },
  { name: "History", slug: "history" },
  { name: "Food & Lifestyle", slug: "food-lifestyle" },
  { name: "People & Community", slug: "people-community" },
  { name: "Language & Literature", slug: "language-literature" },
] as const;

export const PROJECT_CATEGORIES: { label: string; value: ProjectCategory }[] = [
  { label: "Documentaries", value: "documentaries" },
  { label: "Festivals & Traditions", value: "festivals-traditions" },
  { label: "Architecture & Heritage", value: "architecture-heritage" },
  { label: "Photography", value: "photography" },
  { label: "Promotional Projects", value: "promotional-projects" },
  { label: "Heritage Walks", value: "heritage-walks" },
];

export const PROJECT_CATEGORY_LABELS: Record<ProjectCategory, string> = {
  documentaries: "Documentaries",
  "festivals-traditions": "Festivals & Traditions",
  "architecture-heritage": "Architecture & Heritage",
  photography: "Photography",
  "promotional-projects": "Promotional Projects",
  "heritage-walks": "Heritage Walks",
};

export const ARTICLES_PER_PAGE = 9;
export const PROJECTS_PER_PAGE = 9;
export const COLLABORATIONS_PER_PAGE = 6;
export const TEAM_PER_PAGE = 9;

import type { Article } from "@/types/article";
import type { SiteSettings } from "@/types/global";
import type { Project } from "@/types/project";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "./constants";
import { getImageUrl } from "@/sanity/image";
import { extractYouTubeId } from "./utils";

export interface BreadcrumbItem {
  name: string;
  href: string;
}

export function buildOrganizationJsonLd(settings?: SiteSettings | null) {
  const sameAs = [
    settings?.socialLinks?.instagram,
    settings?.socialLinks?.facebook,
    settings?.socialLinks?.youtube,
    settings?.socialLinks?.twitter,
    settings?.socialLinks?.tiktok,
  ].filter(Boolean);

  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: settings?.siteName || SITE_NAME,
    url: SITE_URL,
    description: settings?.defaultSeoDescription || SITE_DESCRIPTION,
    logo: settings?.logo
      ? getImageUrl(settings.logo, { width: 512 })
      : `${SITE_URL}/logo.svg`,
    ...(settings?.contactEmail ? { email: settings.contactEmail } : {}),
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

export function buildBreadcrumbJsonLd(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.href.startsWith("http")
        ? item.href
        : `${SITE_URL}${item.href}`,
    })),
  };
}

export function buildArticleJsonLd(article: Article) {
  const url = article.seo?.canonicalUrl || `${SITE_URL}/articles/${article.slug}`;
  const imageUrl = article.seo?.ogImage
    ? getImageUrl(article.seo.ogImage, { width: 1200, height: 630 })
    : article.coverImage
      ? getImageUrl(article.coverImage, { width: 1200, height: 630 })
      : undefined;

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.seo?.metaTitle || article.title,
    description: article.seo?.metaDescription || article.excerpt,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    ...(imageUrl ? { image: [imageUrl] } : {}),
    datePublished: article.publishedAt || article._createdAt,
    dateModified: article.updatedAt || article._updatedAt,
    author: article.author?.name
      ? {
          "@type": "Person",
          name: article.author.name,
        }
      : {
          "@type": "Organization",
          name: SITE_NAME,
        },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/logo.svg`,
      },
    },
    ...(article.category?.name
      ? { articleSection: article.category.name }
      : {}),
  };
}

export function buildVideoJsonLd(project: Project) {
  const videoId = project.youtubeUrl
    ? extractYouTubeId(project.youtubeUrl)
    : null;
  const pageUrl = project.seo?.canonicalUrl || `${SITE_URL}/work/${project.slug}`;
  const thumbnailUrl = project.coverImage
    ? getImageUrl(project.coverImage, { width: 1200, height: 630 })
    : videoId
      ? `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`
      : undefined;

  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: project.seo?.metaTitle || project.title,
    description: project.seo?.metaDescription || project.summary,
    url: pageUrl,
    ...(thumbnailUrl ? { thumbnailUrl: [thumbnailUrl] } : {}),
    uploadDate: project.projectDate || project._createdAt,
    ...(project.durationSeconds
      ? { duration: `PT${project.durationSeconds}S` }
      : {}),
    ...(videoId
      ? { embedUrl: `https://www.youtube-nocookie.com/embed/${videoId}` }
      : {}),
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
  };
}

export function parseStructuredData(
  raw?: string | null
): Record<string, unknown> | null {
  if (!raw || typeof raw !== "string" || !raw.trim()) {
    return null;
  }

  try {
    const parsed = JSON.parse(raw);
    if (typeof parsed === "object" && parsed !== null) {
      return parsed as Record<string, unknown>;
    }
    return null;
  } catch {
    return null;
  }
}

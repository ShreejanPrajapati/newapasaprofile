import type { Metadata } from "next";
import type { SanityImage, SeoFields } from "@/types/sanity";
import { getImageUrl } from "@/sanity/image";
import { buildPageHref } from "./pagination";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "./constants";
import { truncateText } from "./utils";

interface BuildMetadataParams {
  title: string;
  description?: string;
  pathname: string;
  seo?: SeoFields;
  isIndexable?: boolean;
  fallbackImage?: SanityImage;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  /** Current page of a paginated list; pages after the first are canonical to themselves. */
  page?: number;
}

export function resolveIsIndexable(
  isIndexable?: boolean | null,
  seo?: Pick<SeoFields, "isIndexable" | "noIndex"> | null
): boolean {
  if (isIndexable === false) return false;
  if (seo?.isIndexable === false) return false;
  if (seo?.noIndex === true) return false;
  return true;
}

export function resolveIsFollowable(
  seo?: Pick<SeoFields, "isFollowable" | "noFollow"> | null
): boolean {
  if (seo?.isFollowable === false) return false;
  if (seo?.noFollow === true) return false;
  return true;
}

export function buildMetadata({
  title,
  description,
  pathname,
  seo,
  isIndexable,
  fallbackImage,
  type = "website",
  publishedTime,
  modifiedTime,
  page = 1,
}: BuildMetadataParams): Metadata {
  const baseTitle = seo?.metaTitle || title || SITE_NAME;
  const effectiveTitle = page > 1 ? `${baseTitle} | Page ${page}` : baseTitle;
  const effectiveDescription =
    seo?.metaDescription || truncateText(description || SITE_DESCRIPTION);

  const ogTitle = seo?.ogTitle || effectiveTitle;
  const ogDescription = seo?.ogDescription || effectiveDescription;

  const ogImageSource = seo?.ogImage || fallbackImage;
  const ogImageUrl = ogImageSource
    ? getImageUrl(ogImageSource, { width: 1200, height: 630 })
    : undefined;

  // Only Sanity resizes to the requested size; YouTube stills keep their own.
  const isResized = ogImageUrl?.startsWith("https://cdn.sanity.io/");

  const twitterImageSource = seo?.twitterImage || ogImageSource;
  const twitterImageUrl = twitterImageSource
    ? getImageUrl(twitterImageSource, { width: 1200, height: 630 })
    : undefined;

  const canonicalUrl =
    page > 1
      ? `${SITE_URL}${buildPageHref(pathname, page)}`
      : seo?.canonicalUrl || `${SITE_URL}${pathname}`;

  const indexable = resolveIsIndexable(isIndexable, seo);
  const followable = resolveIsFollowable(seo);
  const keywords = seo?.keywords?.map((k) => k.trim()).filter(Boolean);
  const twitterCard =
    seo?.twitterCard === "summary" ? "summary" : "summary_large_image";
  const hasBrandPrefix = effectiveTitle
    .toLowerCase()
    .startsWith(`${SITE_NAME.toLowerCase()} |`);

  return {
    title: hasBrandPrefix ? { absolute: effectiveTitle } : effectiveTitle,
    description: effectiveDescription,
    ...(keywords && keywords.length > 0 ? { keywords } : {}),
    alternates: {
      canonical: canonicalUrl,
    },
    robots: {
      index: indexable,
      follow: followable,
      googleBot: {
        index: indexable,
        follow: followable,
        ...(indexable
          ? {
              "max-video-preview": -1,
              "max-image-preview": "large",
              "max-snippet": -1,
            }
          : {}),
      },
    },
    openGraph: {
      title: ogTitle,
      description: ogDescription,
      url: canonicalUrl,
      siteName: SITE_NAME,
      type,
      ...(publishedTime ? { publishedTime } : {}),
      ...(modifiedTime ? { modifiedTime } : {}),
      ...(ogImageUrl
        ? {
            images: [
              {
                url: ogImageUrl,
                ...(isResized ? { width: 1200, height: 630 } : {}),
                alt: ogImageSource?.alt || ogTitle,
              },
            ],
          }
        : {}),
    },
    twitter: {
      card: twitterCard,
      title: ogTitle,
      description: ogDescription,
      ...(twitterImageUrl ? { images: [twitterImageUrl] } : {}),
    },
  };
}

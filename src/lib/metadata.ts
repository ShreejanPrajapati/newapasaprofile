import type { Metadata } from "next";
import type { SanityImage, SeoFields } from "@/types/sanity";
import { getImageUrl } from "@/sanity/image";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "./constants";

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
}: BuildMetadataParams): Metadata {
  const effectiveTitle = seo?.metaTitle || title;
  const effectiveDescription =
    seo?.metaDescription || description || SITE_DESCRIPTION;

  const ogTitle = seo?.ogTitle || effectiveTitle;
  const ogDescription = seo?.ogDescription || effectiveDescription;

  const ogImageSource = seo?.ogImage || fallbackImage;
  const ogImageUrl = ogImageSource
    ? getImageUrl(ogImageSource, { width: 1200, height: 630 })
    : undefined;

  const twitterImageSource = seo?.twitterImage || ogImageSource;
  const twitterImageUrl = twitterImageSource
    ? getImageUrl(twitterImageSource, { width: 1200, height: 630 })
    : undefined;

  const canonicalUrl =
    seo?.canonicalUrl ||
    `${SITE_URL}${pathname.startsWith("/") ? pathname : `/${pathname}`}`;

  const indexable = resolveIsIndexable(isIndexable, seo);
  const followable = indexable ? !seo?.noFollow : false;

  return {
    title: effectiveTitle,
    description: effectiveDescription,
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
                width: 1200,
                height: 630,
                alt: ogImageSource?.alt || ogTitle,
              },
            ],
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: ogDescription,
      ...(twitterImageUrl ? { images: [twitterImageUrl] } : {}),
    },
  };
}

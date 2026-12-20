import createImageUrlBuilder from "@sanity/image-url";
import { dataset, isSanityConfigured, projectId } from "./env";
import type { SanityImage } from "@/types/sanity";

const builder = isSanityConfigured
  ? createImageUrlBuilder({ projectId, dataset })
  : null;

export function urlFor(source?: SanityImage | null) {
  if (!builder || !source?.asset) {
    return null;
  }
  const assetId = source.asset._id || "";
  if (assetId && !assetId.startsWith("image-")) {
    return null;
  }
  return builder.image(source);
}

export function getImageUrl(
  source?: SanityImage | null,
  options?: { width?: number; height?: number; quality?: number }
): string {
  const imageBuilder = urlFor(source);
  if (!imageBuilder) {
    return source?.asset?.url || "/images/placeholders/archive-placeholder.svg";
  }

  let configured = imageBuilder.auto("format").fit("max");
  if (options?.width) configured = configured.width(options.width);
  if (options?.height) configured = configured.height(options.height);
  if (options?.quality) configured = configured.quality(options.quality);

  return configured.url();
}

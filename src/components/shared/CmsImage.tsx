import Image from "next/image";
import { getImageUrl } from "@/sanity/image";
import type { SanityImage } from "@/types/sanity";

interface CmsImageProps {
  image?: SanityImage | null;
  /** Used when the editor has not written alt text. */
  fallbackAlt: string;
  /** Largest width requested, in pixels. */
  width: number;
  /** Crop to width / height. Leave out to show the whole picture. */
  ratio?: number;
  sizes: string;
  priority?: boolean;
  className?: string;
}

export function CmsImage({
  image,
  fallbackAlt,
  width,
  ratio,
  sizes,
  priority = false,
  className,
}: CmsImageProps) {
  if (!image?.asset) return null;

  const { lqip, dimensions } = image.asset.metadata ?? {};
  const height = Math.round(width / (ratio ?? dimensions?.aspectRatio ?? 3 / 2));

  return (
    <Image
      src={getImageUrl(image, ratio ? { width, height } : { width })}
      alt={image.alt || fallbackAlt}
      width={width}
      height={height}
      sizes={sizes}
      priority={priority}
      placeholder={lqip ? "blur" : "empty"}
      blurDataURL={lqip}
      className={className}
    />
  );
}

export function Caption({
  image,
  className = "mt-3 text-meta text-ink-soft",
}: {
  image?: SanityImage | null;
  className?: string;
}) {
  if (!image?.caption && !image?.credit) return null;
  return (
    <figcaption className={className}>
      {[image.caption, image.credit && `Photo: ${image.credit}`]
        .filter(Boolean)
        .join(" ")}
    </figcaption>
  );
}

"use client";

import { useState } from "react";
import Image from "next/image";

const FALLBACK_THUMBNAIL = "/images/placeholders/archive-placeholder.svg";

interface ProjectThumbnailProps {
  src: string;
  fallbackSrc?: string | null;
  alt: string;
}

export function ProjectThumbnail({
  src,
  fallbackSrc,
  alt,
}: ProjectThumbnailProps) {
  const [imgSrc, setImgSrc] = useState(src || fallbackSrc || FALLBACK_THUMBNAIL);

  function handleError() {
    if (fallbackSrc && imgSrc !== fallbackSrc) {
      setImgSrc(fallbackSrc);
      return;
    }
    if (imgSrc !== FALLBACK_THUMBNAIL) {
      setImgSrc(FALLBACK_THUMBNAIL);
    }
  }

  return (
    <Image
      src={imgSrc}
      alt={alt}
      fill
      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
      onError={handleError}
    />
  );
}

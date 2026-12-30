"use client";

import { useState } from "react";
import Image from "next/image";

interface ProjectThumbnailProps {
  /** Tried in order; YouTube does not have every size for every film. */
  sources: string[];
  alt: string;
  sizes: string;
  priority?: boolean;
  blurDataURL?: string;
}

export function ProjectThumbnail({
  sources,
  alt,
  sizes,
  priority = false,
  blurDataURL,
}: ProjectThumbnailProps) {
  const [index, setIndex] = useState(0);

  return (
    <Image
      src={sources[index]}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      placeholder={blurDataURL ? "blur" : "empty"}
      blurDataURL={blurDataURL}
      onError={() => setIndex((i) => Math.min(i + 1, sources.length - 1))}
      className="card-image object-cover"
    />
  );
}

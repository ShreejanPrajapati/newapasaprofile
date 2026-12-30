import Image from "next/image";
import type { Still } from "@/data/stills";
import { cn } from "@/lib/utils";

interface StillImageProps {
  still: Still;
  sizes: string;
  /** The picture only repeats what nearby text says. */
  decorative?: boolean;
  priority?: boolean;
  className?: string;
}

/** Fills its positioned, overflow-hidden parent with a frame from a film. */
export function StillImage({
  still,
  sizes,
  decorative = false,
  priority = false,
  className,
}: StillImageProps) {
  return (
    <Image
      src={`https://i.ytimg.com/vi/${still.videoId}/maxres${still.frame}.jpg`}
      alt={decorative ? "" : still.alt}
      fill
      sizes={sizes}
      priority={priority}
      // `scale` is separate from `transform`, which the card hover uses.
      style={{ scale: still.zoom, objectPosition: still.position }}
      className={cn("object-cover", className)}
    />
  );
}

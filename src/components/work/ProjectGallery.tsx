import Image from "next/image";
import type { SanityImage } from "@/types/sanity";
import { getImageUrl } from "@/sanity/image";

interface ProjectGalleryProps {
  images?: SanityImage[];
  projectTitle: string;
}

export function ProjectGallery({ images, projectTitle }: ProjectGalleryProps) {
  if (!images || images.length === 0) return null;

  return (
    <section className="mt-14 space-y-6" aria-label="Project photograph gallery">
      <h2 className="font-editorial text-2xl font-semibold text-[var(--color-charcoal)]">
        Visual Documentation Gallery
      </h2>
      <div className="grid gap-6 sm:grid-cols-2">
        {images.map((image, index) => (
          <figure
            key={image.asset?._id || image.asset?._ref || index}
            className="border border-[var(--color-border)] bg-[var(--color-surface)]"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--color-ivory-muted)]">
              <Image
                src={getImageUrl(image, { width: 1000, height: 750 })}
                alt={image.alt || `${projectTitle} — photograph ${index + 1}`}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            {(image.caption || image.credit) && (
              <figcaption className="space-y-1 p-4 text-xs text-[var(--color-charcoal-muted)]">
                {image.caption && <p>{image.caption}</p>}
                {image.credit && (
                  <p className="italic">Credit: {image.credit}</p>
                )}
              </figcaption>
            )}
          </figure>
        ))}
      </div>
    </section>
  );
}

import type { SanityImage } from "@/types/sanity";
import { Caption, CmsImage } from "../shared/CmsImage";

interface ProjectGalleryProps {
  images?: SanityImage[];
  projectTitle: string;
}

/** Photographs keep their own proportions; columns absorb the difference. */
export function ProjectGallery({ images, projectTitle }: ProjectGalleryProps) {
  const photos = images?.filter((image) => image?.asset) ?? [];
  if (photos.length === 0) return null;

  return (
    <section className="mt-16" aria-labelledby="gallery-heading">
      <h2 id="gallery-heading" className="text-heading">
        Photographs
      </h2>
      <div className={photos.length > 1 ? "mt-6 gap-6 sm:columns-2" : "mt-6"}>
        {photos.map((image, index) => (
          <figure
            key={image.asset._id || image.asset._ref || index}
            className="mb-6 break-inside-avoid"
          >
            <CmsImage
              image={image}
              fallbackAlt={`${projectTitle}, photograph ${index + 1}`}
              width={1400}
              sizes={
                photos.length > 1
                  ? "(min-width: 52rem) 356px, (min-width: 40rem) 46vw, 92vw"
                  : "(min-width: 52rem) 736px, 92vw"
              }
              className="h-auto w-full rounded-card"
            />
            <Caption image={image} />
          </figure>
        ))}
      </div>
    </section>
  );
}

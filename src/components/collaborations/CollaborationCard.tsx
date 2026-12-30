import Link from "next/link";
import type { Collaboration } from "@/types/global";
import { PARTNER_TYPE_LABELS } from "@/lib/collaborations";
import { formatDate, textLang } from "@/lib/utils";
import { CmsImage } from "../shared/CmsImage";

interface CollaborationCardProps {
  collab: Collaboration;
  headingLevel?: "h2" | "h3";
}

export function CollaborationCard({
  collab,
  headingLevel: Heading = "h2",
}: CollaborationCardProps) {
  const photo = collab.featuredImage?.asset
    ? collab.featuredImage
    : collab.images?.find((image) => image?.asset);
  const type =
    collab.partnerType &&
    (PARTNER_TYPE_LABELS[collab.partnerType] || collab.partnerType);

  return (
    <article className="reveal group relative flex flex-col overflow-hidden rounded-card border border-line bg-field transition-colors hover:border-line-strong">
      {photo ? (
        <div className="overflow-hidden">
          <CmsImage
            image={photo}
            fallbackAlt=""
            width={1200}
            ratio={3 / 2}
            sizes="(min-width: 82rem) 590px, (min-width: 48rem) 46vw, 92vw"
            className="card-image h-auto w-full"
          />
        </div>
      ) : (
        collab.logo?.asset && (
          <div className="flex aspect-[3/2] items-center justify-center border-b border-line p-10">
            <CmsImage
              image={collab.logo}
              fallbackAlt=""
              width={480}
              sizes="240px"
              className="max-h-full w-auto max-w-[60%] object-contain"
            />
          </div>
        )
      )}
      <div className="p-6">
        <p className="text-meta text-ink-soft">
          {[collab.partnerName, type, formatDate(collab.date)]
            .filter(Boolean)
            .join(", ")}
        </p>
        <Heading
          lang={textLang(collab.projectTitle)}
          className="mt-1.5 text-heading"
        >
          <Link
            href={`/collaborations/${encodeURIComponent(collab.slug || collab._id)}`}
            className="card-link transition-colors group-hover:text-brick"
          >
            {collab.projectTitle}
          </Link>
        </Heading>
        <p className="mt-2 line-clamp-3 max-w-[64ch] text-ink-soft">
          {collab.description}
        </p>
      </div>
    </article>
  );
}

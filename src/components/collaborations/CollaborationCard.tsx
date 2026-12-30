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
    <article className="group relative">
      {photo ? (
        <CmsImage
          image={photo}
          fallbackAlt=""
          width={1200}
          ratio={3 / 2}
          sizes="(min-width: 88rem) 640px, (min-width: 48rem) 46vw, 92vw"
          className="h-auto w-full"
        />
      ) : (
        collab.logo?.asset && (
          <div className="flex aspect-[3/2] items-center justify-center border border-line bg-paper p-10">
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
      <p className="mt-5 text-[0.9375rem] text-ink-soft">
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
          className="card-link underline-offset-4 group-hover:underline"
        >
          {collab.projectTitle}
        </Link>
      </Heading>
      <p className="mt-2 line-clamp-3 max-w-[64ch] text-ink-soft">
        {collab.description}
      </p>
    </article>
  );
}

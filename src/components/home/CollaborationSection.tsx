import Link from "next/link";
import Image from "next/image";
import { ExternalLink } from "lucide-react";
import type { Collaboration, HomepageData } from "@/types/global";
import { getImageUrl } from "@/sanity/image";
import { resolveCollaborationExternalLink } from "@/lib/collaborations";
import { Container } from "../layout/Container";
import { SectionHeading } from "../shared/SectionHeading";

interface CollaborationSectionProps {
  homepage?: HomepageData | null;
  collaborations: Collaboration[];
}

export function CollaborationSection({
  homepage,
  collaborations,
}: CollaborationSectionProps) {
  const heading = homepage?.collaborationHeading || "Selected Collaborations";
  const description =
    homepage?.collaborationDescription ||
    "Working alongside cultural institutions, local communities, researchers, and aligned partners to document and sustain Newa heritage.";
  const ctaHeading =
    homepage?.ctaHeading || "Collaborate With Newa Pasa";
  const ctaDescription =
    homepage?.ctaDescription ||
    "Interested in co-producing a cultural documentary, heritage walk, or research project?";
  const ctaButtonText = homepage?.ctaButtonText || "Start a Conversation";
  const ctaButtonHref = homepage?.ctaButtonHref || "/contact";

  return (
    <section className="border-t border-[var(--color-border)] py-16 sm:py-20">
      <Container>
        <SectionHeading
          eyebrow="Partnerships"
          title={heading}
          description={description}
          actionLabel="All Collaborations"
          actionHref="/collaborations"
        />

        {collaborations.length > 0 && (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {collaborations.slice(0, 3).map((collab) => {
              const externalLink = resolveCollaborationExternalLink(collab);
              const hasDetailContent =
                (collab.description || "").trim().length > 140 ||
                Boolean(collab.featuredImage?.asset) ||
                Boolean(collab.images && collab.images.length > 0);
              const detailHref = `/collaborations/${encodeURIComponent(collab.slug || collab._id)}`;

              return (
                <article
                  key={collab._id}
                  className="flex h-full flex-col border border-[var(--color-border)] bg-[var(--color-surface)] p-6"
                >
                  <div className="flex-1">
                    {collab.logo?.asset && (
                      <div className="relative mb-4 h-12 w-32">
                        <Image
                          src={getImageUrl(collab.logo, { width: 256 })}
                          alt={collab.logo.alt || collab.partnerName}
                          fill
                          className="object-contain object-left"
                        />
                      </div>
                    )}
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-heritage-red)]">
                      {collab.partnerName}
                    </p>
                    <h3 className="mt-1 font-editorial text-xl font-semibold text-[var(--color-charcoal)]">
                      {hasDetailContent ? (
                        <Link
                          href={detailHref}
                          className="transition-colors hover:text-[var(--color-heritage-red)]"
                        >
                          {collab.projectTitle}
                        </Link>
                      ) : externalLink ? (
                        <a
                          href={externalLink.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="transition-colors hover:text-[var(--color-heritage-red)]"
                        >
                          {collab.projectTitle}
                        </a>
                      ) : (
                        collab.projectTitle
                      )}
                    </h3>
                    <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[var(--color-charcoal-muted)]">
                      {collab.description}
                    </p>
                  </div>

                  {(externalLink || hasDetailContent) && (
                    <div className="mt-5 flex min-h-[2.25rem] flex-wrap items-center justify-between gap-3 border-t border-[var(--color-border)] pt-4">
                      {externalLink ? (
                        <a
                          href={externalLink.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-heritage-red)] hover:underline"
                        >
                          <span>{externalLink.label}</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ) : (
                        <span />
                      )}

                      {hasDetailContent && (
                        <Link
                          href={detailHref}
                          className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-charcoal)] transition-colors hover:text-[var(--color-heritage-red)]"
                        >
                          View More &rarr;
                        </Link>
                      )}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}

        <div className="mt-14 flex flex-col items-start justify-between gap-6 border border-[var(--color-border)] bg-[var(--color-ivory-muted)] p-8 sm:flex-row sm:items-center sm:p-10">
          <div className="max-w-xl space-y-2">
            <h3 className="font-editorial text-2xl font-semibold text-[var(--color-charcoal)]">
              {ctaHeading}
            </h3>
            <p className="text-sm leading-relaxed text-[var(--color-charcoal-muted)]">
              {ctaDescription}
            </p>
          </div>
          <Link
            href={ctaButtonHref}
            className="shrink-0 bg-[var(--color-heritage-red)] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[var(--color-heritage-red-hover)]"
          >
            {ctaButtonText}
          </Link>
        </div>
      </Container>
    </section>
  );
}

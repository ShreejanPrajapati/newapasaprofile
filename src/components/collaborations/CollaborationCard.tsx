"use client";

import Link from "next/link";
import Image from "next/image";
import type { Collaboration } from "@/types/global";
import { getImageUrl } from "@/sanity/image";
import { formatDate } from "@/lib/utils";

const PARTNER_TYPE_LABELS: Record<string, string> = {
  cultural: "Cultural Organization",
  brand: "Brand Collaboration",
  community: "Community Project",
  academic: "Academic & Research",
};

interface CollaborationCardProps {
  collab: Collaboration;
}

export function CollaborationCard({ collab }: CollaborationCardProps) {
  const detailHref = `/collaborations/${encodeURIComponent(collab.slug || collab._id)}`;

  return (
    <article className="flex h-full flex-col border border-[var(--color-border)] bg-[var(--color-surface)] p-6 sm:p-8">
      <div className="flex-1">
        <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
          {collab.logo?.asset ? (
            <div className="relative h-12 w-36 shrink-0">
              <Image
                src={getImageUrl(collab.logo, { width: 280 })}
                alt={collab.logo.alt || collab.partnerName}
                fill
                className="object-contain object-left"
              />
            </div>
          ) : (
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-heritage-red)]">
              {collab.partnerName}
            </span>
          )}
          {collab.partnerType && (
            <span className="border border-[var(--color-border)] px-2.5 py-1 text-[11px] uppercase tracking-wider text-[var(--color-charcoal-muted)]">
              {PARTNER_TYPE_LABELS[collab.partnerType] || collab.partnerType}
            </span>
          )}
        </div>

        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-charcoal-muted)]">
          {collab.partnerName}
          {collab.date ? ` · ${formatDate(collab.date)}` : ""}
        </p>

        <h2 className="mt-1.5 font-editorial text-2xl font-semibold text-[var(--color-charcoal)]">
          <Link
            href={detailHref}
            className="transition-colors hover:text-[var(--color-heritage-red)]"
          >
            {collab.projectTitle}
          </Link>
        </h2>

        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[var(--color-charcoal-muted)]">
          {collab.description}
        </p>
      </div>

      <div className="mt-6 border-t border-[var(--color-border)] pt-4">
        <Link
          href={detailHref}
          className="inline-flex items-center text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-charcoal)] transition-colors hover:text-[var(--color-heritage-red)]"
        >
          View More &rarr;
        </Link>
      </div>
    </article>
  );
}

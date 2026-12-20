"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ExternalLink } from "lucide-react";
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
  const descRef = useRef<HTMLParagraphElement>(null);
  const [hasOverflow, setHasOverflow] = useState(
    () => (collab.description || "").trim().length > 140
  );

  useEffect(() => {
    const el = descRef.current;
    if (!el) return;

    const checkOverflow = () => {
      setHasOverflow(el.scrollHeight > el.clientHeight + 1);
    };

    checkOverflow();

    if (typeof ResizeObserver !== "undefined") {
      const observer = new ResizeObserver(checkOverflow);
      observer.observe(el);
      return () => observer.disconnect();
    }
  }, [collab.description]);

  const detailHref = `/collaborations/${encodeURIComponent(collab.slug || collab._id)}`;

  return (
    <article className="flex h-full flex-col justify-between border border-[var(--color-border)] bg-[var(--color-surface)] p-6 sm:p-8">
      <div>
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

        <p
          ref={descRef}
          className="mt-3 line-clamp-3 text-sm leading-relaxed text-[var(--color-charcoal-muted)]"
        >
          {collab.description}
        </p>

        {hasOverflow && (
          <div className="mt-2">
            <Link
              href={detailHref}
              className="inline-flex items-center text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-heritage-red)] transition-colors hover:underline"
            >
              View More &rarr;
            </Link>
          </div>
        )}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--color-border)] pt-4">
        <Link
          href={detailHref}
          className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-charcoal)] transition-colors hover:text-[var(--color-heritage-red)]"
        >
          View Details &rarr;
        </Link>

        {collab.externalUrl && (
          <a
            href={collab.externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-heritage-red)] hover:underline"
          >
            <span>Visit Project</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        )}
      </div>
    </article>
  );
}

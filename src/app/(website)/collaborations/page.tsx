import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { getCollaborations } from "@/sanity/queries";
import { getImageUrl } from "@/sanity/image";
import { buildMetadata } from "@/lib/metadata";
import { buildBreadcrumbJsonLd } from "@/lib/seo";
import { formatDate } from "@/lib/utils";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { EmptyState } from "@/components/shared/EmptyState";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = buildMetadata({
  title: "Collaborations & Partnerships",
  description:
    "Partner organizations, cultural institutions, brand collaborations, and community projects with Newa Pasa.",
  pathname: "/collaborations",
});

const PARTNER_TYPE_LABELS: Record<string, string> = {
  cultural: "Cultural Organization",
  brand: "Brand Collaboration",
  community: "Community Project",
  academic: "Academic & Research",
};

export default async function CollaborationsPage() {
  const collaborations = await getCollaborations();
  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: "Collaborations", href: "/collaborations" },
  ];

  return (
    <Container className="py-12 sm:py-16">
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <header className="mb-12 max-w-3xl space-y-3 border-b border-[var(--color-border)] pb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-heritage-red)]">
          Partnerships &amp; Community
        </p>
        <h1 className="font-editorial text-4xl font-semibold tracking-tight text-[var(--color-charcoal)] sm:text-5xl">
          Collaborations
        </h1>
        <p className="text-base leading-relaxed text-[var(--color-charcoal-muted)] sm:text-lg">
          Newa Pasa partners with cultural organizations, local communities,
          researchers, and aligned brands to document and celebrate Newa
          heritage.
        </p>
      </header>

      {collaborations.length === 0 ? (
        <EmptyState
          title="No collaborations listed yet"
          description="Add partner organizations and cultural collaborations in Sanity Studio."
          actionLabel="Open Studio"
          actionHref="/studio"
        />
      ) : (
        <div className="grid gap-8 md:grid-cols-2">
          {collaborations.map((collab) => (
            <article
              key={collab._id}
              className="flex flex-col justify-between border border-[var(--color-border)] bg-[var(--color-surface)] p-6 sm:p-8"
            >
              <div>
                <div className="mb-5 flex items-start justify-between gap-4">
                  {collab.logo?.asset ? (
                    <div className="relative h-12 w-36">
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
                      {PARTNER_TYPE_LABELS[collab.partnerType] ||
                        collab.partnerType}
                    </span>
                  )}
                </div>

                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-charcoal-muted)]">
                  {collab.partnerName}
                  {collab.date ? ` · ${formatDate(collab.date)}` : ""}
                </p>
                <h2 className="mt-1.5 font-editorial text-2xl font-semibold text-[var(--color-charcoal)]">
                  {collab.projectTitle}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[var(--color-charcoal-muted)]">
                  {collab.description}
                </p>
              </div>

              {collab.externalUrl && (
                <div className="mt-6 border-t border-[var(--color-border)] pt-4">
                  <a
                    href={collab.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-heritage-red)] hover:underline"
                  >
                    <span>Visit Project</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              )}
            </article>
          ))}
        </div>
      )}

      <section className="mt-16 border border-[var(--color-border)] bg-[var(--color-ivory-muted)] p-8 sm:p-10">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div className="max-w-xl space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-heritage-red)]">
              Work With Us
            </p>
            <h2 className="font-editorial text-2xl font-semibold text-[var(--color-charcoal)] sm:text-3xl">
              Propose a Cultural Collaboration
            </h2>
            <p className="text-sm leading-relaxed text-[var(--color-charcoal-muted)]">
              Have a documentary, heritage walk, exhibition, or community
              documentation project in mind? Reach out to our editorial team.
            </p>
          </div>
          <Link
            href="/contact?type=collaboration"
            className="shrink-0 bg-[var(--color-heritage-red)] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[var(--color-heritage-red-hover)]"
          >
            Collaboration Inquiry
          </Link>
        </div>
      </section>
    </Container>
  );
}

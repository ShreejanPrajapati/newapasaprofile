import type { Metadata } from "next";
import Link from "next/link";
import { getPaginatedCollaborations, getSiteSettings } from "@/sanity/queries";
import { COLLABORATIONS_PER_PAGE } from "@/lib/constants";
import { buildMetadata } from "@/lib/metadata";
import { buildBreadcrumbJsonLd } from "@/lib/seo";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { Pagination } from "@/components/shared/Pagination";
import { EmptyState } from "@/components/shared/EmptyState";
import { CollaborationCard } from "@/components/collaborations/CollaborationCard";
import { JsonLd } from "@/components/seo/JsonLd";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  return buildMetadata({
    title: "Collaborations & Partnerships",
    description:
      "Partner organizations, cultural institutions, brand collaborations, and community projects with Newa Pasa.",
    pathname: "/collaborations",
    seo: settings?.pageSeo?.collaborationsSeo,
    isIndexable: settings?.pageIndexing?.collaborationsIndexable,
    fallbackImage: settings?.defaultOgImage,
  });
}

interface CollaborationsPageProps {
  searchParams: Promise<{ page?: string }>;
}

export default async function CollaborationsPage({
  searchParams,
}: CollaborationsPageProps) {
  const resolvedParams = await searchParams;
  const currentPage = Math.max(1, Number(resolvedParams.page) || 1);
  const { items: collaborations, pagination } =
    await getPaginatedCollaborations({
      page: currentPage,
      pageSize: COLLABORATIONS_PER_PAGE,
    });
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
        <>
          <div className="grid gap-8 md:grid-cols-2">
            {collaborations.map((collab) => (
              <CollaborationCard key={collab._id} collab={collab} />
            ))}
          </div>

          <Pagination
            pagination={pagination}
            basePath="/collaborations"
            itemLabel="collaborations"
          />
        </>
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

import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { STILLS } from "@/data/stills";
import { getPaginatedCollaborations, getSiteSettings } from "@/sanity/queries";
import { buildMetadata } from "@/lib/metadata";
import { buildPageHref, parsePageParam } from "@/lib/pagination";
import { buildBreadcrumbJsonLd } from "@/lib/seo";
import { CollaborationCard } from "@/components/collaborations/CollaborationCard";
import { Container } from "@/components/layout/Container";
import { CallToAction } from "@/components/shared/CallToAction";
import { PageHeader } from "@/components/shared/PageHeader";
import { Pagination } from "@/components/shared/Pagination";
import { JsonLd } from "@/components/seo/JsonLd";

interface CollaborationsPageProps {
  searchParams: Promise<{ page?: string | string[] }>;
}

export async function generateMetadata({
  searchParams,
}: CollaborationsPageProps): Promise<Metadata> {
  const [settings, params] = await Promise.all([getSiteSettings(), searchParams]);
  return buildMetadata({
    title: "Collaborations & Partnerships",
    description:
      "Partner organizations, cultural institutions, brand collaborations, and community projects with Newa Pasa.",
    pathname: "/collaborations",
    seo: settings?.pageSeo?.collaborationsSeo,
    isIndexable: settings?.pageIndexing?.collaborationsIndexable,
    fallbackImage: settings?.defaultOgImage,
    page: parsePageParam(params.page),
  });
}

export default async function CollaborationsPage({
  searchParams,
}: CollaborationsPageProps) {
  const page = parsePageParam((await searchParams).page);
  const { items: collaborations, pagination } =
    await getPaginatedCollaborations({ page });
  if (page > pagination.totalPages) {
    redirect(buildPageHref("/collaborations", pagination.totalPages));
  }

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", href: "/" },
          { name: "Collaborations", href: "/collaborations" },
        ])}
      />
      <PageHeader
        title="Collaborations"
        intro="Newa Pasa partners with cultural organizations, local communities, researchers, and aligned brands to document and celebrate Newa heritage."
        still={STILLS.maskedDancer}
      />
      <Container className="py-section">
        <div className="grid gap-6 md:grid-cols-2">
          {collaborations.map((collab) => (
            <CollaborationCard key={collab._id} collab={collab} />
          ))}
        </div>
        <Pagination
          pagination={pagination}
          basePath="/collaborations"
          itemLabel="collaborations"
        />
        <CallToAction
          title="Propose a cultural collaboration"
          description="Have a documentary, heritage walk, exhibition, or community documentation project in mind? Tell us about it."
          buttonLabel="Write to us"
          buttonHref="/contact?type=collaboration"
        />
      </Container>
    </>
  );
}

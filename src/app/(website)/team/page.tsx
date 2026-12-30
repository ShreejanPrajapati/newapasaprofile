import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { STILLS } from "@/data/stills";
import { getPaginatedTeamMembers, getSiteSettings } from "@/sanity/queries";
import { buildMetadata } from "@/lib/metadata";
import { buildPageHref, parsePageParam } from "@/lib/pagination";
import { buildBreadcrumbJsonLd } from "@/lib/seo";
import { Container } from "@/components/layout/Container";
import { EmptyState } from "@/components/shared/EmptyState";
import { PageHeader } from "@/components/shared/PageHeader";
import { Pagination } from "@/components/shared/Pagination";
import { TeamGrid } from "@/components/team/TeamGrid";
import { JsonLd } from "@/components/seo/JsonLd";

interface TeamPageProps {
  searchParams: Promise<{ page?: string | string[] }>;
}

export async function generateMetadata({
  searchParams,
}: TeamPageProps): Promise<Metadata> {
  const [settings, params] = await Promise.all([getSiteSettings(), searchParams]);
  return buildMetadata({
    title: "Team | Researchers, Filmmakers & Storytellers",
    description:
      "Meet the researchers, documentary filmmakers, photographers, and cultural archivists behind Newa Pasa.",
    pathname: "/team",
    seo: settings?.pageSeo?.teamSeo,
    isIndexable: settings?.pageIndexing?.teamIndexable,
    fallbackImage: settings?.defaultOgImage,
    page: parsePageParam(params.page),
  });
}

export default async function TeamPage({ searchParams }: TeamPageProps) {
  const page = parsePageParam((await searchParams).page);
  const { items: members, pagination } = await getPaginatedTeamMembers({ page });
  if (page > pagination.totalPages) {
    redirect(buildPageHref("/team", pagination.totalPages));
  }

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", href: "/" },
          { name: "Team", href: "/team" },
        ])}
      />
      <PageHeader
        title="Our team"
        intro="The writers, filmmakers, photographers, and researchers documenting Newa heritage across the Kathmandu Valley."
        still={STILLS.courtyard}
      />
      <Container className="py-section">
        {members.length === 0 ? (
          <EmptyState
            title="Team profiles are on their way"
            description="In the meantime, write to us and we will put you in touch with the right person."
            actionLabel="Contact us"
            actionHref="/contact"
          />
        ) : (
          <TeamGrid members={members} />
        )}
        <Pagination
          pagination={pagination}
          basePath="/team"
          itemLabel="team members"
        />
      </Container>
    </>
  );
}

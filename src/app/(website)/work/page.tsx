import type { Metadata } from "next";
import {
  getActiveProjectCategories,
  getPaginatedProjects,
  getSiteSettings,
} from "@/sanity/queries";
import { PROJECTS_PER_PAGE } from "@/lib/constants";
import { buildMetadata } from "@/lib/metadata";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { Pagination } from "@/components/shared/Pagination";
import { ProjectGrid } from "@/components/work/ProjectGrid";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildBreadcrumbJsonLd, parseStructuredData } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  return buildMetadata({
    title: "Our Work — Newa Heritage Documentaries & Video Archive",
    description:
      "Watch Newa Pasa documentaries, Biska Jatra & Bhaila Naach films, architectural heritage studies, photography, and cultural storytelling from the Kathmandu Valley.",
    pathname: "/work",
    seo: settings?.pageSeo?.workSeo,
    isIndexable: settings?.pageIndexing?.workIndexable,
    fallbackImage: settings?.defaultOgImage,
  });
}

interface WorkPageProps {
  searchParams: Promise<{ category?: string; q?: string; page?: string }>;
}

export default async function WorkPage({ searchParams }: WorkPageProps) {
  const resolvedParams = await searchParams;
  const category = resolvedParams.category?.trim() || undefined;
  const search = resolvedParams.q?.trim() || undefined;
  const currentPage = Math.max(1, Number(resolvedParams.page) || 1);

  const [{ items: projects, pagination }, availableCategories, settings] =
    await Promise.all([
      getPaginatedProjects({
        category,
        search,
        page: currentPage,
        pageSize: PROJECTS_PER_PAGE,
      }),
      getActiveProjectCategories(),
      getSiteSettings(),
    ]);

  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: "Our Work", href: "/work" },
  ];

  const customJsonLd = parseStructuredData(settings?.pageSeo?.workSeo?.structuredData);

  return (
    <Container className="py-8 sm:py-12 lg:py-16">
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      {customJsonLd && <JsonLd data={customJsonLd} />}
      <Breadcrumbs items={breadcrumbs} />

      <header className="mb-6 max-w-3xl space-y-2.5 sm:mb-10 sm:space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-heritage-red)]">
          Visual Archive
        </p>
        <h1 className="font-editorial text-3xl font-semibold tracking-tight text-[var(--color-charcoal)] sm:text-4xl lg:text-5xl">
          Our Work
        </h1>
        <p className="text-sm leading-relaxed text-[var(--color-charcoal-muted)] sm:text-base lg:text-lg">
          Documentaries, photographic essays, architectural surveys, and
          community-led heritage walks across the Kathmandu Valley.
        </p>
      </header>

      <ProjectGrid
        projects={projects}
        totalCount={pagination.total}
        availableCategories={availableCategories}
        activeCategory={category}
        activeQuery={search}
      />

      <Pagination
        pagination={pagination}
        basePath="/work"
        queryParams={{ category, q: search }}
        itemLabel="projects"
      />
    </Container>
  );
}

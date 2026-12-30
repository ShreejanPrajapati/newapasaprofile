import type { Metadata } from "next";
import { redirect } from "next/navigation";
import {
  getActiveProjectCategories,
  getPaginatedProjects,
  getSiteSettings,
} from "@/sanity/queries";
import { PROJECT_CATEGORY_LABELS } from "@/lib/constants";
import { buildMetadata } from "@/lib/metadata";
import { buildPageHref, parsePageParam } from "@/lib/pagination";
import { buildBreadcrumbJsonLd, parseStructuredData } from "@/lib/seo";
import { getParam } from "@/lib/utils";
import { Container } from "@/components/layout/Container";
import { EmptyState } from "@/components/shared/EmptyState";
import { FilterLinks } from "@/components/shared/FilterLinks";
import { PageHeader } from "@/components/shared/PageHeader";
import { Pagination } from "@/components/shared/Pagination";
import { SearchForm } from "@/components/shared/SearchForm";
import { ProjectCard } from "@/components/work/ProjectCard";
import { JsonLd } from "@/components/seo/JsonLd";

interface WorkPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export async function generateMetadata({
  searchParams,
}: WorkPageProps): Promise<Metadata> {
  const [settings, params] = await Promise.all([getSiteSettings(), searchParams]);
  const isFiltered = Boolean(getParam(params.q) || getParam(params.category));
  return buildMetadata({
    title: "Our Work | Newa Heritage Documentaries & Video Archive",
    description:
      "Watch Newa Pasa documentaries, Biska Jatra & Bhaila Naach films, architectural heritage studies, photography, and cultural storytelling from the Kathmandu Valley.",
    pathname: "/work",
    seo: settings?.pageSeo?.workSeo,
    isIndexable: isFiltered ? false : settings?.pageIndexing?.workIndexable,
    fallbackImage: settings?.defaultOgImage,
    page: isFiltered ? 1 : parsePageParam(params.page),
  });
}

export default async function WorkPage({ searchParams }: WorkPageProps) {
  const params = await searchParams;
  const search = getParam(params.q);
  const page = parsePageParam(params.page);
  const [categories, settings] = await Promise.all([
    getActiveProjectCategories(),
    getSiteSettings(),
  ]);
  // An unknown category shows everything rather than an empty page.
  const category = categories.find((c) => c === getParam(params.category));

  const { items: projects, pagination } = await getPaginatedProjects({
    category,
    search,
    page,
  });
  if (page > pagination.totalPages) {
    redirect(
      buildPageHref("/work", pagination.totalPages, { category, q: search })
    );
  }

  const hasLead = page === 1 && !search && !category && projects.length > 4;
  const customJsonLd = parseStructuredData(
    settings?.pageSeo?.workSeo?.structuredData
  );

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", href: "/" },
          { name: "Our Work", href: "/work" },
        ])}
      />
      {customJsonLd && <JsonLd data={customJsonLd} />}
      <PageHeader
        title="Our work"
        intro="Documentaries, photographic essays, architectural surveys, and community-led heritage walks across the Kathmandu Valley."
      />

      <Container className="pb-20 pt-8 sm:pb-28">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <FilterLinks
            label="Filter by type"
            options={[
              {
                label: "All work",
                href: buildPageHref("/work", 1, { q: search }),
                active: !category,
              },
              ...categories.map((value) => ({
                label: PROJECT_CATEGORY_LABELS[value],
                href: buildPageHref("/work", 1, { category: value, q: search }),
                active: category === value,
              })),
            ]}
          />
          <SearchForm
            action="/work"
            label="Search our work"
            query={search}
            params={{ category }}
          />
        </div>

        <p role="status" className="mt-6 text-ink-soft">
          {search &&
            `${pagination.total} ${pagination.total === 1 ? "result" : "results"} for “${search}”`}
        </p>

        {projects.length === 0 ? (
          <div className="mt-6">
            <EmptyState
              title="Nothing matches that search"
              description="Try a festival, place, or person's name, or browse everything we have made."
              actionLabel="See all work"
              actionHref="/work"
            />
          </div>
        ) : (
          <div className="mt-6 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, index) => {
              const isLead = hasLead && index === 0;
              return (
                <div
                  key={project._id}
                  className={isLead ? "sm:col-span-2 lg:row-span-2" : undefined}
                >
                  <ProjectCard
                    project={project}
                    size={isLead ? "lead" : "default"}
                    priority={index === 0}
                  />
                </div>
              );
            })}
          </div>
        )}

        <Pagination
          pagination={pagination}
          basePath="/work"
          queryParams={{ category, q: search }}
          itemLabel="works"
        />
      </Container>
    </>
  );
}

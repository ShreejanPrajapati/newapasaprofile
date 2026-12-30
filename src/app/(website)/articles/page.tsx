import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { STILLS } from "@/data/stills";
import {
  getArticles,
  getCategories,
  getSiteSettings,
  getTags,
} from "@/sanity/queries";
import { ARTICLES_PER_PAGE } from "@/lib/constants";
import { buildMetadata } from "@/lib/metadata";
import {
  buildPageHref,
  buildPaginationMeta,
  parsePageParam,
} from "@/lib/pagination";
import { buildBreadcrumbJsonLd } from "@/lib/seo";
import { getParam } from "@/lib/utils";
import { ArticleIndex } from "@/components/articles/ArticleIndex";
import { PageHeader } from "@/components/shared/PageHeader";
import { JsonLd } from "@/components/seo/JsonLd";

interface ArticlesPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export async function generateMetadata({
  searchParams,
}: ArticlesPageProps): Promise<Metadata> {
  const [settings, params] = await Promise.all([getSiteSettings(), searchParams]);
  const isFiltered = Boolean(getParam(params.q) || getParam(params.tag));
  return buildMetadata({
    title: "Articles | Cultural Research & Documentation",
    description:
      "Read research-based cultural articles on Newa festivals, architecture, history, food, language, and community.",
    pathname: "/articles",
    seo: settings?.pageSeo?.articlesSeo,
    isIndexable: isFiltered ? false : settings?.pageIndexing?.articlesIndexable,
    fallbackImage: settings?.defaultOgImage,
    page: isFiltered ? 1 : parsePageParam(params.page),
  });
}

export default async function ArticlesPage({ searchParams }: ArticlesPageProps) {
  const params = await searchParams;
  const search = getParam(params.q);
  const requestedTag = getParam(params.tag);
  const page = parsePageParam(params.page);

  const [categories, tags] = await Promise.all([getCategories(), getTags()]);
  const tagSlug = tags.find((tag) => tag.slug === requestedTag)?.slug;
  const { articles, total } = await getArticles({
    search,
    tagSlug,
    limit: ARTICLES_PER_PAGE,
    offset: (page - 1) * ARTICLES_PER_PAGE,
    featuredFirst: true,
  });
  const pagination = buildPaginationMeta(total, page, ARTICLES_PER_PAGE);
  if (page > pagination.totalPages) {
    redirect(
      buildPageHref("/articles", pagination.totalPages, {
        q: search,
        tag: tagSlug,
      })
    );
  }

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", href: "/" },
          { name: "Articles", href: "/articles" },
        ])}
      />
      <PageHeader
        title="Articles"
        intro="Research-driven documentation of Newa festivals, architecture, history, culinary traditions, language, and living communities."
        still={STILLS.yomari}
      />
      <ArticleIndex
        articles={articles}
        pagination={pagination}
        basePath="/articles"
        categories={categories}
        tags={tags}
        tagSlug={tagSlug}
        search={search}
      />
    </>
  );
}

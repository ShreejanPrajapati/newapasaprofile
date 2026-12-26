import { Suspense } from "react";
import type { Metadata } from "next";
import {
  getArticles,
  getCategories,
  getFeaturedArticles,
  getSiteSettings,
  getTags,
} from "@/sanity/queries";
import { ARTICLES_PER_PAGE } from "@/lib/constants";
import { buildPaginationMeta } from "@/lib/pagination";
import { buildMetadata } from "@/lib/metadata";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { Pagination } from "@/components/shared/Pagination";
import { ArticleCard } from "@/components/articles/ArticleCard";
import { ArticleGrid } from "@/components/articles/ArticleGrid";
import { ArticleSearch } from "@/components/articles/ArticleSearch";
import { ArticleFilters } from "@/components/articles/ArticleFilters";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildBreadcrumbJsonLd } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  return buildMetadata({
    title: "Articles | Cultural Research & Documentation",
    description:
      "Read research-based cultural articles on Newa festivals, architecture, history, food, language, and community.",
    pathname: "/articles",
    seo: settings?.pageSeo?.articlesSeo,
    isIndexable: settings?.pageIndexing?.articlesIndexable,
    fallbackImage: settings?.defaultOgImage,
  });
}

interface ArticlesPageProps {
  searchParams: Promise<{ q?: string; tag?: string; page?: string }>;
}

export default async function ArticlesPage({ searchParams }: ArticlesPageProps) {
  const resolvedParams = await searchParams;
  const search = resolvedParams.q?.trim() || undefined;
  const tagSlug = resolvedParams.tag?.trim() || undefined;
  const currentPage = Math.max(1, Number(resolvedParams.page) || 1);
  const offset = (currentPage - 1) * ARTICLES_PER_PAGE;

  const [{ articles, total }, featuredArticles, categories, tags] =
    await Promise.all([
      getArticles({
        search,
        tagSlug,
        limit: ARTICLES_PER_PAGE,
        offset,
      }),
      !search && !tagSlug && currentPage === 1
        ? getFeaturedArticles()
        : Promise.resolve([]),
      getCategories(),
      getTags(),
    ]);

  const featuredArticle = featuredArticles[0];
  const gridArticles = featuredArticle
    ? articles.filter((a) => a._id !== featuredArticle._id)
    : articles;

  const pagination = buildPaginationMeta(total, currentPage, ARTICLES_PER_PAGE);

  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: "Articles", href: "/articles" },
  ];

  return (
    <Container className="py-12 sm:py-16">
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <header className="mb-10 flex flex-col gap-6 border-b border-[var(--color-border)] pb-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-heritage-red)]">
            Editorial Publication
          </p>
          <h1 className="font-editorial text-4xl font-semibold tracking-tight text-[var(--color-charcoal)] sm:text-5xl">
            Cultural Articles
          </h1>
          <p className="text-base leading-relaxed text-[var(--color-charcoal-muted)] sm:text-lg">
            Research-driven documentation of Newa festivals, architecture,
            history, culinary traditions, language, and living communities.
          </p>
        </div>

        <Suspense fallback={null}>
          <ArticleSearch basePath="/articles" />
        </Suspense>
      </header>

      <div className="mb-10">
        <ArticleFilters
          categories={categories}
          tags={tags}
          activeTagSlug={tagSlug}
        />
      </div>

      {featuredArticle && (
        <section className="mb-14" aria-label="Featured article">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-heritage-red)]">
            Featured Story
          </p>
          <ArticleCard article={featuredArticle} featured />
        </section>
      )}

      <section aria-label="Latest articles">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="font-editorial text-2xl font-semibold text-[var(--color-charcoal)]">
            {search
              ? `Search results for "${search}"`
              : tagSlug
                ? `Tagged: #${tagSlug}`
                : "Latest Publications"}
          </h2>
          <span className="text-xs text-[var(--color-charcoal-muted)]">
            {total} {total === 1 ? "article" : "articles"}
          </span>
        </div>

        <ArticleGrid articles={gridArticles} />
      </section>

      <Pagination
        pagination={pagination}
        basePath="/articles"
        queryParams={{ q: search, tag: tagSlug }}
        itemLabel="articles"
      />
    </Container>
  );
}

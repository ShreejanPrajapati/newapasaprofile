import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getArticles, getCategories, getTags } from "@/sanity/queries";
import { ARTICLE_CATEGORIES, ARTICLES_PER_PAGE } from "@/lib/constants";
import { buildPaginationMeta } from "@/lib/pagination";
import { buildMetadata } from "@/lib/metadata";
import { buildBreadcrumbJsonLd } from "@/lib/seo";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { Pagination } from "@/components/shared/Pagination";
import { ArticleFilters } from "@/components/articles/ArticleFilters";
import { ArticleGrid } from "@/components/articles/ArticleGrid";
import { JsonLd } from "@/components/seo/JsonLd";

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ page?: string }>;
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const categories = await getCategories();
  const matched =
    categories.find((c) => c.slug === slug) ||
    ARTICLE_CATEGORIES.find((c) => c.slug === slug);

  if (!matched) {
    return buildMetadata({
      title: "Category Not Found",
      pathname: `/articles/category/${slug}`,
    });
  }

  return buildMetadata({
    title: `${matched.name} — Newa Pasa Articles`,
    description:
      ("description" in matched && matched.description) ||
      `Explore cultural research and documentation in ${matched.name}.`,
    pathname: `/articles/category/${slug}`,
    seo: "seo" in matched ? matched.seo : undefined,
    isIndexable: "isIndexable" in matched ? matched.isIndexable : true,
    fallbackImage: "image" in matched ? matched.image : undefined,
  });
}

export default async function CategoryPage({
  params,
  searchParams,
}: CategoryPageProps) {
  const { slug } = await params;
  const resolvedSearchParams = await searchParams;
  const currentPage = Math.max(1, Number(resolvedSearchParams.page) || 1);
  const offset = (currentPage - 1) * ARTICLES_PER_PAGE;

  const [{ articles, total }, categories, tags] = await Promise.all([
    getArticles({ categorySlug: slug, limit: ARTICLES_PER_PAGE, offset }),
    getCategories(),
    getTags(),
  ]);

  const pagination = buildPaginationMeta(total, currentPage, ARTICLES_PER_PAGE);

  const category =
    categories.find((c) => c.slug === slug) ||
    ARTICLE_CATEGORIES.find((c) => c.slug === slug);

  if (!category) {
    notFound();
  }

  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: "Articles", href: "/articles" },
    { name: category.name, href: `/articles/category/${slug}` },
  ];

  return (
    <Container className="py-12 sm:py-16">
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <header className="mb-10 max-w-2xl space-y-3 border-b border-[var(--color-border)] pb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-heritage-red)]">
          Editorial Category
        </p>
        <h1 className="font-editorial text-4xl font-semibold tracking-tight text-[var(--color-charcoal)] sm:text-5xl">
          {category.name}
        </h1>
        {"description" in category && category.description && (
          <p className="text-base leading-relaxed text-[var(--color-charcoal-muted)]">
            {category.description}
          </p>
        )}
      </header>

      <div className="mb-10">
        <ArticleFilters
          categories={categories}
          tags={tags}
          activeCategorySlug={slug}
        />
      </div>

      <ArticleGrid
        articles={articles}
        emptyTitle={`No articles in ${category.name} yet`}
        emptyDescription="Publish articles assigned to this category in Sanity Studio to see them here."
      />

      <Pagination
        pagination={pagination}
        basePath={`/articles/category/${slug}`}
        itemLabel="articles"
      />
    </Container>
  );
}

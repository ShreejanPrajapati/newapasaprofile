import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import {
  getArticles,
  getCategories,
  getSiteSettings,
  getTags,
} from "@/sanity/queries";
import { ARTICLE_CATEGORIES, ARTICLES_PER_PAGE } from "@/lib/constants";
import { buildMetadata } from "@/lib/metadata";
import {
  buildPageHref,
  buildPaginationMeta,
  parsePageParam,
} from "@/lib/pagination";
import { buildBreadcrumbJsonLd } from "@/lib/seo";
import { decodeSlug } from "@/lib/utils";
import type { Category } from "@/types/sanity";
import { ArticleIndex } from "@/components/articles/ArticleIndex";
import { PageHeader } from "@/components/shared/PageHeader";
import { JsonLd } from "@/components/seo/JsonLd";

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ page?: string | string[] }>;
}

/** CMS categories, plus the built-in topics that have been linked before. */
function findCategory(categories: Category[], slug: string) {
  const fallback = ARTICLE_CATEGORIES.find((c) => c.slug === slug);
  return (
    categories.find((c) => c.slug === slug) ??
    (fallback && ({ _id: slug, ...fallback } as Category))
  );
}

export async function generateMetadata({
  params,
  searchParams,
}: CategoryPageProps): Promise<Metadata> {
  const slug = decodeSlug((await params).slug);
  const category = findCategory(await getCategories(), slug);
  if (!category) return { title: "Page not found" };

  return buildMetadata({
    title: `${category.name} | Articles`,
    description:
      category.description ||
      `Explore cultural research and documentation in ${category.name}.`,
    pathname: `/articles/category/${slug}`,
    seo: category.seo,
    isIndexable: category.articleCount ? category.isIndexable : false,
    fallbackImage: category.image || (await getSiteSettings())?.defaultOgImage,
    page: parsePageParam((await searchParams).page),
  });
}

export default async function CategoryPage({
  params,
  searchParams,
}: CategoryPageProps) {
  const slug = decodeSlug((await params).slug);
  const page = parsePageParam((await searchParams).page);
  const basePath = `/articles/category/${slug}`;

  const [{ articles, total }, categories, tags] = await Promise.all([
    getArticles({
      categorySlug: slug,
      limit: ARTICLES_PER_PAGE,
      offset: (page - 1) * ARTICLES_PER_PAGE,
    }),
    getCategories(),
    getTags(),
  ]);

  const category = findCategory(categories, slug);
  if (!category) notFound();

  const pagination = buildPaginationMeta(total, page, ARTICLES_PER_PAGE);
  if (page > pagination.totalPages) {
    redirect(buildPageHref(basePath, pagination.totalPages));
  }

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", href: "/" },
          { name: "Articles", href: "/articles" },
          { name: category.name, href: basePath },
        ])}
      />
      <PageHeader title={category.name} intro={category.description} />
      <ArticleIndex
        articles={articles}
        pagination={pagination}
        basePath={basePath}
        categories={categories}
        tags={tags}
        categorySlug={slug}
      />
    </>
  );
}

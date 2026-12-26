import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ExternalLink } from "lucide-react";
import { getArticleBySlug, getRelatedArticles } from "@/sanity/queries";
import { buildMetadata } from "@/lib/metadata";
import { calculateReadingTime } from "@/lib/readingTime";
import {
  buildArticleJsonLd,
  buildBreadcrumbJsonLd,
  parseStructuredData,
} from "@/lib/seo";
import { SITE_URL } from "@/lib/constants";
import { Container } from "@/components/layout/Container";
import { ArticleHeader } from "@/components/articles/ArticleHeader";
import { ArticleBody } from "@/components/articles/ArticleBody";
import { ArticleTOC } from "@/components/articles/ArticleTOC";
import { RelatedArticles } from "@/components/articles/RelatedArticles";
import { ShareButtons } from "@/components/shared/ShareButtons";
import { JsonLd } from "@/components/seo/JsonLd";

interface ArticleDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: ArticleDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) {
    return buildMetadata({
      title: "Article Not Found",
      pathname: `/articles/${slug}`,
    });
  }

  return buildMetadata({
    title: article.title,
    description: article.excerpt,
    pathname: `/articles/${article.slug}`,
    seo: article.seo,
    fallbackImage: article.coverImage,
    type: "article",
    publishedTime: article.publishedAt || article._createdAt,
    modifiedTime: article.updatedAt || article._updatedAt,
  });
}

export default async function ArticleDetailPage({
  params,
}: ArticleDetailPageProps) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const related = await getRelatedArticles(
    article._id,
    article.category?._id
  );
  const readingTimeMinutes = calculateReadingTime(article.body);
  const shareUrl =
    article.seo?.canonicalUrl || `${SITE_URL}/articles/${article.slug}`;

  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: "Articles", href: "/articles" },
    ...(article.category
      ? [
          {
            name: article.category.name,
            href: `/articles/category/${article.category.slug}`,
          },
        ]
      : []),
    { name: article.title, href: `/articles/${article.slug}` },
  ];

  const customJsonLd = parseStructuredData(article.seo?.structuredData);

  return (
    <Container className="py-12 sm:py-16">
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <JsonLd data={buildArticleJsonLd(article)} />
      {customJsonLd && <JsonLd data={customJsonLd} />}

      <article className="mx-auto max-w-4xl">
        <ArticleHeader
          article={article}
          readingTimeMinutes={readingTimeMinutes}
        />

        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <ArticleBody body={article.body} />

            {/* References Section */}
            {article.references && article.references.length > 0 && (
              <section
                aria-label="References and Sources"
                className="mt-14 border-t border-[var(--color-border)] pt-8"
              >
                <h2 className="font-editorial text-2xl font-semibold text-[var(--color-charcoal)]">
                  References &amp; Sources
                </h2>
                <ol className="mt-4 space-y-3 text-sm">
                  {article.references.map((ref, idx) => (
                    <li
                      key={ref._key || idx}
                      className="border-l-2 border-[var(--color-border-strong)] pl-4"
                    >
                      <p className="font-medium text-[var(--color-charcoal)]">
                        {ref.url ? (
                          <a
                            href={ref.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-[var(--color-heritage-red)] hover:underline"
                          >
                            <span>{ref.title}</span>
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        ) : (
                          ref.title
                        )}
                      </p>
                      {ref.source && (
                        <p className="text-xs text-[var(--color-charcoal-muted)]">
                          Source: {ref.source}
                        </p>
                      )}
                      {ref.notes && (
                        <p className="mt-1 text-xs text-[var(--color-charcoal-muted)]">
                          {ref.notes}
                        </p>
                      )}
                    </li>
                  ))}
                </ol>
              </section>
            )}

            {/* Tags */}
            {article.tags && article.tags.length > 0 && (
              <div className="mt-10 flex flex-wrap items-center gap-2">
                {article.tags.map((tag) => (
                  <Link
                    key={tag._id}
                    href={`/articles?tag=${tag.slug}`}
                    className="bg-[var(--color-ivory-muted)] px-3 py-1 text-xs text-[var(--color-charcoal-muted)] hover:text-[var(--color-heritage-red)]"
                  >
                    #{tag.name}
                  </Link>
                ))}
              </div>
            )}

            {/* Social Sharing & Back Link */}
            <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--color-border)] pt-8">
              <ShareButtons url={shareUrl} title={article.title} />
              <Link
                href="/articles"
                className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-heritage-red)] hover:underline"
              >
                &larr; Back to Articles
              </Link>
            </div>
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <div className="sticky top-28 space-y-6">
              <ArticleTOC body={article.body} />

              {article.author?.bio && (
                <div className="border border-[var(--color-border)] bg-[var(--color-ivory-muted)] p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-heritage-red)]">
                    About The Author
                  </p>
                  <p className="mt-2 font-editorial text-lg font-semibold text-[var(--color-charcoal)]">
                    {article.author.name}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--color-charcoal-muted)]">
                    {article.author.bio}
                  </p>
                </div>
              )}
            </div>
          </aside>
        </div>
      </article>

      <RelatedArticles articles={related} />
    </Container>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getArticleBySlug,
  getPublishedSlugsForSitemap,
  getRelatedArticles,
  getSiteSettings,
} from "@/sanity/queries";
import { SITE_URL } from "@/lib/constants";
import { buildMetadata } from "@/lib/metadata";
import { formatReadingTime } from "@/lib/readingTime";
import {
  buildArticleJsonLd,
  buildBreadcrumbJsonLd,
  parseStructuredData,
} from "@/lib/seo";
import {
  cn,
  decodeSlug,
  formatDate,
  formatTitle,
  textLang,
} from "@/lib/utils";
import { ArticleBody } from "@/components/articles/ArticleBody";
import { ArticleTOC } from "@/components/articles/ArticleTOC";
import { RelatedArticles } from "@/components/articles/RelatedArticles";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { Caption, CmsImage } from "@/components/shared/CmsImage";
import { ShareButtons } from "@/components/shared/ShareButtons";
import { JsonLd } from "@/components/seo/JsonLd";

interface ArticleDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const { articles } = await getPublishedSlugsForSitemap();
  return articles.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ArticleDetailPageProps): Promise<Metadata> {
  const article = await getArticleBySlug(decodeSlug((await params).slug));
  if (!article) return { title: "Page not found" };

  return buildMetadata({
    title: article.title,
    description: article.excerpt,
    pathname: `/articles/${article.slug}`,
    seo: article.seo,
    fallbackImage:
      article.coverImage || (await getSiteSettings())?.defaultOgImage,
    type: "article",
    publishedTime: article.publishedAt || article._createdAt,
    modifiedTime: article.updatedAt || article._updatedAt,
  });
}

export default async function ArticleDetailPage({
  params,
}: ArticleDetailPageProps) {
  const article = await getArticleBySlug(decodeSlug((await params).slug));
  if (!article) notFound();

  const related = await getRelatedArticles(article._id, article.category?._id);
  const published = article.publishedAt || article._createdAt;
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

  const hasCover = Boolean(article.coverImage?.asset);
  // Portrait covers sit beside the title; landscape ones run underneath it.
  const aspectRatio =
    article.coverImage?.asset?.metadata?.dimensions?.aspectRatio ?? 1.5;
  const isPortrait = hasCover && aspectRatio < 1;

  return (
    <>
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <JsonLd data={buildArticleJsonLd(article)} />
      {customJsonLd && <JsonLd data={customJsonLd} />}

      <article className="read-track">
        <div aria-hidden="true" className="read-progress" />
        <Container className="pb-section pt-8">
          <Breadcrumbs items={breadcrumbs} />
          <header
            className={cn(
              "mt-6 grid gap-x-12 gap-y-10 sm:mt-10",
              isPortrait && "md:grid-cols-12 md:items-center"
            )}
          >
            <div className={isPortrait ? "md:col-span-7" : "max-w-[60rem]"}>
              <h1
                lang={textLang(article.title)}
                className="text-title"
              >
                {formatTitle(article.title)}
              </h1>
              {article.excerpt && (
                <p className="mt-5 max-w-[56ch] text-lede text-ink-soft">
                  {article.excerpt}
                </p>
              )}
              <p className="mt-6">
                {article.author?.name && (
                  <span className="font-medium">
                    By {article.author.name}
                  </span>
                )}
                <span className="block text-ink-soft">
                  <time dateTime={published}>{formatDate(published)}</time>
                  {article.updatedAt && (
                    <>
                      , updated{" "}
                      <time dateTime={article.updatedAt}>
                        {formatDate(article.updatedAt)}
                      </time>
                    </>
                  )}
                  , {formatReadingTime(Math.max(1, article.estimatedReadingTime || 1))}
                </span>
              </p>
            </div>
            {hasCover && (
              <figure
                className={isPortrait ? "w-full md:col-span-5 md:ml-auto" : ""}
                // A width, not a max-height, so the space is known up front.
                style={
                  isPortrait
                    ? { maxWidth: `calc(80svh * ${aspectRatio})` }
                    : undefined
                }
              >
                <div className="frame">
                  <CmsImage
                    image={article.coverImage}
                    fallbackAlt={article.title}
                    width={isPortrait ? 1000 : 1800}
                    sizes={
                      isPortrait
                        ? "(min-width: 48rem) 460px, 92vw"
                        : "(min-width: 82rem) 1216px, 92vw"
                    }
                    priority
                    className="h-auto w-full"
                  />
                </div>
                <Caption image={article.coverImage} />
              </figure>
            )}
          </header>

          <div className="mt-14 grid gap-x-12 gap-y-10 border-t border-line pt-10 sm:mt-section lg:grid-cols-12">
            <aside className="lg:col-span-4">
              <div className="lg:sticky lg:top-28 lg:max-w-xs">
                <ArticleTOC body={article.body} />
              </div>
            </aside>
            <div className="min-w-0 max-w-measure lg:col-span-8">
              <ArticleBody body={article.body} />

              {article.references && article.references.length > 0 && (
                <section
                  aria-labelledby="references-heading"
                  className="mt-16 border-t border-line pt-8"
                >
                  <h2 id="references-heading" className="text-heading">
                    References and sources
                  </h2>
                  <ol className="mt-4 list-decimal space-y-3 pl-5">
                    {article.references.map((ref, index) => (
                      <li key={ref._key || index} className="break-words">
                        {ref.url ? (
                          <a
                            href={ref.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-brick underline underline-offset-4 hover:text-brick-dark"
                          >
                            {ref.title}
                          </a>
                        ) : (
                          ref.title
                        )}
                        {ref.source && (
                          <span className="text-ink-soft">, {ref.source}</span>
                        )}
                        {ref.notes && (
                          <p className="text-ink-soft">{ref.notes}</p>
                        )}
                      </li>
                    ))}
                  </ol>
                </section>
              )}

              {article.tags && article.tags.length > 0 && (
                <p className="mt-10 flex flex-wrap gap-x-5">
                  <span className="py-1 text-ink-soft">Tagged</span>
                  {article.tags.map((tag) => (
                    <Link
                      key={tag._id}
                      href={`/articles?tag=${encodeURIComponent(tag.slug)}`}
                      className="link"
                    >
                      {tag.name}
                    </Link>
                  ))}
                </p>
              )}

              {article.author?.bio && (
                <section className="mt-12 border-t border-line pt-6">
                  <h2 className="text-subhead">About {article.author.name}</h2>
                  <p className="mt-2 text-ink-soft">{article.author.bio}</p>
                </section>
              )}

              <div className="mt-12 border-t border-line pt-6">
                <ShareButtons
                  url={
                    article.seo?.canonicalUrl ||
                    `${SITE_URL}/articles/${article.slug}`
                  }
                  title={article.title}
                />
              </div>
            </div>
          </div>
        </Container>
      </article>

      <RelatedArticles articles={related} />
    </>
  );
}

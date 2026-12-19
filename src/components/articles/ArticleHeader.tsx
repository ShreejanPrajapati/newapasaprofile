import Link from "next/link";
import Image from "next/image";
import type { Article } from "@/types/article";
import { getImageUrl } from "@/sanity/image";
import { Breadcrumbs } from "../shared/Breadcrumbs";
import { ArticleMetadata } from "./ArticleMetadata";

interface ArticleHeaderProps {
  article: Article;
  readingTimeMinutes: number;
}

export function ArticleHeader({
  article,
  readingTimeMinutes,
}: ArticleHeaderProps) {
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

  return (
    <header className="space-y-6">
      <Breadcrumbs items={breadcrumbs} />

      {article.category && (
        <div>
          <Link
            href={`/articles/category/${article.category.slug}`}
            className="inline-block text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-heritage-red)] hover:underline"
          >
            {article.category.name}
          </Link>
        </div>
      )}

      <h1 className="font-editorial text-3xl font-semibold leading-[1.15] tracking-tight text-[var(--color-charcoal)] sm:text-4xl lg:text-5xl">
        {article.title}
      </h1>

      <p className="font-editorial text-lg leading-relaxed text-[var(--color-charcoal-muted)] sm:text-xl">
        {article.excerpt}
      </p>

      <ArticleMetadata
        author={article.author}
        publishedAt={article.publishedAt || article._createdAt}
        updatedAt={article.updatedAt || article._updatedAt}
        readingTimeMinutes={readingTimeMinutes}
      />

      {article.coverImage?.asset && (
        <figure className="pt-2">
          <div className="relative aspect-[16/9] w-full overflow-hidden border border-[var(--color-border)] bg-[var(--color-ivory-muted)]">
            <Image
              src={getImageUrl(article.coverImage, {
                width: 1400,
                height: 788,
              })}
              alt={article.coverImage.alt || article.title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 896px"
              className="object-cover"
            />
          </div>
          {(article.coverImage.caption || article.coverImage.credit) && (
            <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--color-charcoal-muted)]">
              <span>{article.coverImage.caption}</span>
              {article.coverImage.credit && (
                <span className="italic">Photo: {article.coverImage.credit}</span>
              )}
            </figcaption>
          )}
        </figure>
      )}
    </header>
  );
}

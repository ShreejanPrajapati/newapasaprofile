import Link from "next/link";
import Image from "next/image";
import type { ArticleListItem } from "@/types/article";
import { getImageUrl } from "@/sanity/image";
import { formatDate } from "@/lib/utils";
import { formatReadingTime } from "@/lib/readingTime";

interface ArticleCardProps {
  article: ArticleListItem;
  featured?: boolean;
}

export function ArticleCard({ article, featured = false }: ArticleCardProps) {
  const imageUrl = getImageUrl(article.coverImage, {
    width: featured ? 1200 : 800,
    height: featured ? 720 : 520,
  });
  const readingTime = Math.max(1, article.estimatedReadingTime || 3);

  return (
    <article
      className={`group flex flex-col border border-[var(--color-border)] bg-[var(--color-surface)] transition-colors hover:border-[var(--color-border-strong)] ${
        featured ? "lg:grid lg:grid-cols-12" : ""
      }`}
    >
      <Link
        href={`/articles/${article.slug}`}
        className={`relative block overflow-hidden bg-[var(--color-ivory-muted)] ${
          featured
            ? "aspect-[16/10] lg:col-span-7 lg:aspect-auto lg:min-h-[360px]"
            : "aspect-[16/10] w-full"
        }`}
      >
        <Image
          src={imageUrl}
          alt={article.coverImage?.alt || article.title}
          fill
          sizes={
            featured
              ? "(max-width: 1024px) 100vw, 58vw"
              : "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          }
          className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
        />
      </Link>

      <div
        className={`flex flex-1 flex-col justify-between p-6 ${
          featured ? "lg:col-span-5 lg:p-8" : ""
        }`}
      >
        <div>
          <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs uppercase tracking-[0.12em]">
            {article.category && (
              <Link
                href={`/articles/category/${article.category.slug}`}
                className="font-semibold text-[var(--color-heritage-red)] hover:underline"
              >
                {article.category.name}
              </Link>
            )}
            <span className="text-[var(--color-charcoal-muted)]">
              {formatReadingTime(readingTime)}
            </span>
          </div>

          <h3
            className={`font-editorial font-semibold leading-snug text-[var(--color-charcoal)] group-hover:text-[var(--color-heritage-red)] ${
              featured ? "text-2xl sm:text-3xl" : "text-xl"
            }`}
          >
            <Link href={`/articles/${article.slug}`}>{article.title}</Link>
          </h3>

          <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[var(--color-charcoal-muted)]">
            {article.excerpt}
          </p>
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-[var(--color-border)] pt-4 text-xs text-[var(--color-charcoal-muted)]">
          <span>
            {article.author?.name ? `By ${article.author.name}` : "Newa Pasa Editorial"}
          </span>
          {article.publishedAt && (
            <time dateTime={article.publishedAt}>
              {formatDate(article.publishedAt)}
            </time>
          )}
        </div>
      </div>
    </article>
  );
}

import Link from "next/link";
import type { ArticleListItem } from "@/types/article";
import { formatReadingTime } from "@/lib/readingTime";
import { cn, formatDate, formatTitle, textLang } from "@/lib/utils";
import { CmsImage } from "../shared/CmsImage";

interface ArticleCardProps {
  article: ArticleListItem;
  size?: "default" | "lead";
  headingLevel?: "h2" | "h3";
  priority?: boolean;
}

export function ArticleCard({
  article,
  size = "default",
  headingLevel: Heading = "h2",
  priority = false,
}: ArticleCardProps) {
  const isLead = size === "lead";

  return (
    <article
      className={cn(
        "reveal group relative overflow-hidden rounded-card border border-line bg-field transition-colors hover:border-line-strong",
        isLead && "grid lg:grid-cols-12 lg:items-center"
      )}
    >
      {article.coverImage?.asset && (
        <div className={cn("overflow-hidden", isLead && "lg:col-span-7")}>
          <CmsImage
            image={article.coverImage}
            fallbackAlt=""
            width={isLead ? 1600 : 900}
            ratio={3 / 2}
            sizes={
              isLead
                ? "(min-width: 82rem) 690px, (min-width: 64rem) 56vw, 100vw"
                : "(min-width: 82rem) 390px, (min-width: 64rem) 31vw, (min-width: 40rem) 48vw, 100vw"
            }
            priority={priority}
            className="card-image h-auto w-full"
          />
        </div>
      )}
      <div className={isLead ? "p-6 sm:p-8 lg:col-span-5 lg:p-10" : "p-5"}>
        <p className="text-meta text-ink-soft">
          {[
            article.category?.name,
            formatReadingTime(Math.max(1, article.estimatedReadingTime || 1)),
          ]
            .filter(Boolean)
            .join(", ")}
        </p>
        <Heading
          lang={textLang(article.title)}
          className={cn(
            "mt-2",
            isLead ? "text-title" : "text-subhead"
          )}
        >
          <Link
            href={`/articles/${article.slug}`}
            className="card-link transition-colors group-hover:text-brick"
          >
            {formatTitle(article.title)}
          </Link>
        </Heading>
        {article.excerpt && (
          <p
            className={cn(
              "mt-3 text-ink-soft",
              isLead ? "text-lede" : "line-clamp-3"
            )}
          >
            {article.excerpt}
          </p>
        )}
        {(article.author?.name || article.publishedAt) && (
          <p className="mt-4 text-meta">
            {[
              article.author?.name && `By ${article.author.name}`,
              formatDate(article.publishedAt),
            ]
              .filter(Boolean)
              .join(", ")}
          </p>
        )}
      </div>
    </article>
  );
}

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
        "group relative",
        isLead && "grid gap-x-12 gap-y-6 lg:grid-cols-12 lg:items-center"
      )}
    >
      {article.coverImage?.asset && (
        <CmsImage
          image={article.coverImage}
          fallbackAlt=""
          width={isLead ? 1600 : 900}
          ratio={isLead ? 4 / 3 : 3 / 2}
          sizes={
            isLead
              ? "(min-width: 88rem) 740px, (min-width: 64rem) 56vw, 100vw"
              : "(min-width: 88rem) 420px, (min-width: 64rem) 31vw, (min-width: 40rem) 48vw, 100vw"
          }
          priority={priority}
          className={cn("h-auto w-full", isLead && "lg:col-span-7")}
        />
      )}
      <div className={isLead ? "lg:col-span-5" : "mt-4"}>
        <p className="text-[0.9375rem] text-ink-soft">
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
            "mt-1.5",
            isLead ? "text-title" : "text-2xl leading-tight"
          )}
        >
          <Link
            href={`/articles/${article.slug}`}
            className="card-link underline-offset-4 group-hover:underline"
          >
            {formatTitle(article.title)}
          </Link>
        </Heading>
        {article.excerpt && (
          <p
            className={cn(
              "mt-3 font-serif text-ink-soft",
              isLead ? "text-lede" : "line-clamp-3 text-lg leading-normal"
            )}
          >
            {article.excerpt}
          </p>
        )}
        {(article.author?.name || article.publishedAt) && (
          <p className="mt-4 text-[0.9375rem]">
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

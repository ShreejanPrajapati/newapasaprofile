import type { ArticleListItem } from "@/types/article";
import { ArticleCard } from "./ArticleCard";

interface RelatedArticlesProps {
  articles: ArticleListItem[];
}

export function RelatedArticles({ articles }: RelatedArticlesProps) {
  if (articles.length === 0) return null;

  return (
    <section className="mt-20 border-t border-[var(--color-border)] pt-14">
      <div className="mb-8 space-y-1">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-heritage-red)]">
          Continue Reading
        </p>
        <h2 className="font-editorial text-2xl font-semibold text-[var(--color-charcoal)] sm:text-3xl">
          Related Cultural Documentation
        </h2>
      </div>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {articles.map((article) => (
          <ArticleCard key={article._id} article={article} />
        ))}
      </div>
    </section>
  );
}

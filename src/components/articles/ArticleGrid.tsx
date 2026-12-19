import type { ArticleListItem } from "@/types/article";
import { ArticleCard } from "./ArticleCard";
import { EmptyState } from "../shared/EmptyState";

interface ArticleGridProps {
  articles: ArticleListItem[];
  emptyTitle?: string;
  emptyDescription?: string;
}

export function ArticleGrid({
  articles,
  emptyTitle = "No articles published yet",
  emptyDescription = "Cultural documentation and research articles published in Sanity Studio will appear here.",
}: ArticleGridProps) {
  if (articles.length === 0) {
    return <EmptyState title={emptyTitle} description={emptyDescription} />;
  }

  return (
    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {articles.map((article) => (
        <ArticleCard key={article._id} article={article} />
      ))}
    </div>
  );
}

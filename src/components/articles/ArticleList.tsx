import type { ArticleListItem } from "@/types/article";
import { ArticleCard } from "./ArticleCard";

interface ArticleListProps {
  articles: ArticleListItem[];
  /** Give the first article a large feature treatment. */
  withLead?: boolean;
  headingLevel?: "h2" | "h3";
}

export function ArticleList({
  articles,
  withLead = false,
  headingLevel,
}: ArticleListProps) {
  const lead = withLead ? articles[0] : undefined;
  const rest = lead ? articles.slice(1) : articles;

  return (
    <div className="space-y-16">
      {lead && (
        <ArticleCard article={lead} size="lead" headingLevel={headingLevel} priority />
      )}
      {rest.length > 0 && (
        <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((article) => (
            <ArticleCard
              key={article._id}
              article={article}
              headingLevel={headingLevel}
            />
          ))}
        </div>
      )}
    </div>
  );
}

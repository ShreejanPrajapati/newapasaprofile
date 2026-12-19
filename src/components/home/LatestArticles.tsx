import type { ArticleListItem } from "@/types/article";
import { Container } from "../layout/Container";
import { SectionHeading } from "../shared/SectionHeading";
import { ArticleCard } from "../articles/ArticleCard";
import { EmptyState } from "../shared/EmptyState";

interface LatestArticlesProps {
  articles: ArticleListItem[];
}

export function LatestArticles({ articles }: LatestArticlesProps) {
  return (
    <section className="border-t border-[var(--color-border)] bg-[var(--color-ivory-muted)] py-16 sm:py-20">
      <Container>
        <SectionHeading
          eyebrow="Editorial & Research"
          title="Latest Cultural Articles"
          description="In-depth research on festivals, architecture, history, food, language, and community."
          actionLabel="Browse All Articles"
          actionHref="/articles"
        />

        <div className="mt-10">
          {articles.length === 0 ? (
            <EmptyState
              title="No published articles yet"
              description="Create and publish research articles in Sanity Studio to populate the editorial archive."
              actionLabel="Open Studio"
              actionHref="/studio"
            />
          ) : (
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {articles.slice(0, 3).map((article) => (
                <ArticleCard key={article._id} article={article} />
              ))}
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}

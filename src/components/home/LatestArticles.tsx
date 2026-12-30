import type { ArticleListItem } from "@/types/article";
import { ArticleList } from "../articles/ArticleList";
import { Container } from "../layout/Container";
import { SectionHeading } from "../shared/SectionHeading";

export function LatestArticles({ articles }: { articles: ArticleListItem[] }) {
  if (articles.length === 0) return null;

  return (
    <section className="bg-parchment py-section">
      <Container className="space-y-10">
        <SectionHeading
          title="Articles"
          description="Research on festivals, architecture, history, food, language, and community."
          actionLabel="All articles"
          actionHref="/articles"
        />
        <ArticleList
          articles={articles.slice(0, 4)}
          withLead={articles.length !== 3}
          headingLevel="h3"
        />
      </Container>
    </section>
  );
}

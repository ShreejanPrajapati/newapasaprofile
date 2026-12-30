import type { ArticleListItem } from "@/types/article";
import { Container } from "../layout/Container";
import { SectionHeading } from "../shared/SectionHeading";
import { ArticleList } from "./ArticleList";

export function RelatedArticles({ articles }: { articles: ArticleListItem[] }) {
  if (articles.length === 0) return null;

  return (
    <section className="bg-parchment py-section">
      <Container className="space-y-10">
        <SectionHeading
          title="Related articles"
          actionLabel="All articles"
          actionHref="/articles"
        />
        <ArticleList articles={articles} headingLevel="h3" />
      </Container>
    </section>
  );
}

import type { ArticleListItem } from "@/types/article";
import type { Category, Tag } from "@/types/sanity";
import { buildPageHref, type PaginationMeta } from "@/lib/pagination";
import { Container } from "../layout/Container";
import { EmptyState } from "../shared/EmptyState";
import { FilterLinks } from "../shared/FilterLinks";
import { Pagination } from "../shared/Pagination";
import { SearchForm } from "../shared/SearchForm";
import { ArticleList } from "./ArticleList";

interface ArticleIndexProps {
  articles: ArticleListItem[];
  pagination: PaginationMeta;
  basePath: string;
  categories: Category[];
  tags: Tag[];
  categorySlug?: string;
  tagSlug?: string;
  search?: string;
}

/** Filters, search, results and paging shared by /articles and its categories. */
export function ArticleIndex({
  articles,
  pagination,
  basePath,
  categories,
  tags,
  categorySlug,
  tagSlug,
  search,
}: ArticleIndexProps) {
  const isFiltered = Boolean(search || tagSlug || categorySlug);
  const { total, currentPage } = pagination;

  return (
    <Container className="pb-20 pt-8 sm:pb-28">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="space-y-1">
          <FilterLinks
            label="Filter by topic"
            options={[
              {
                label: "All articles",
                href: buildPageHref("/articles", 1, { q: search }),
                active: !categorySlug && !tagSlug,
              },
              ...categories
                .filter((c) => c.articleCount || c.slug === categorySlug)
                .map((c) => ({
                  label: c.name,
                  href: `/articles/category/${c.slug}`,
                  active: c.slug === categorySlug,
                })),
            ]}
          />
          {tags.length > 0 && (
            <FilterLinks
              label="Filter by tag"
              options={[
                {
                  label: "Any tag",
                  href: buildPageHref("/articles", 1, { q: search }),
                  active: !tagSlug,
                },
                ...tags.map((tag) => ({
                  label: tag.name,
                  href: buildPageHref("/articles", 1, {
                    q: search,
                    tag: tag.slug,
                  }),
                  active: tag.slug === tagSlug,
                })),
              ]}
            />
          )}
        </div>
        <SearchForm
          action="/articles"
          label="Search articles"
          query={search}
          params={{ tag: tagSlug }}
        />
      </div>

      <p role="status" className="mt-6 text-ink-soft">
        {search &&
          `${total} ${total === 1 ? "result" : "results"} for “${search}”`}
      </p>

      <div className="mt-6">
        {articles.length > 0 ? (
          <ArticleList
            articles={articles}
            withLead={!isFiltered && currentPage === 1}
          />
        ) : isFiltered ? (
          <EmptyState
            title={
              search ? "Nothing matches that search" : "No articles here yet"
            }
            description="Try another word or topic, or browse everything we have published."
            actionLabel="See all articles"
            actionHref="/articles"
          />
        ) : (
          <EmptyState
            title="Our first articles are on their way"
            description="Until then, our films cover festivals, places, and people across the Valley."
            actionLabel="See our work"
            actionHref="/work"
          />
        )}
      </div>

      <Pagination
        pagination={pagination}
        basePath={basePath}
        queryParams={{ q: search, tag: tagSlug }}
        itemLabel="articles"
      />
    </Container>
  );
}

import type { MetadataRoute } from "next";
import { SITE_URL, ARTICLE_CATEGORIES } from "@/lib/constants";
import { getPublishedSlugsForSitemap } from "@/sanity/queries";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const {
    articles,
    projects,
    categories,
    collaborations,
    pages,
    excludedStaticRoutes,
  } = await getPublishedSlugsForSitemap();

  const excludedSet = new Set(excludedStaticRoutes);
  const staticRoutes = [
    "",
    "/about",
    "/work",
    "/articles",
    "/collaborations",
    "/team",
    "/contact",
  ]
    .filter((route) => !excludedSet.has(route))
    .map((route) => ({
      url: `${SITE_URL}${route}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: route === "" ? 1 : 0.8,
    }));

  const articleEntries = articles.map((article) => ({
    url: `${SITE_URL}/articles/${article.slug}`,
    lastModified: new Date(article.updatedAt),
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  const projectEntries = projects.map((project) => ({
    url: `${SITE_URL}/work/${project.slug}`,
    lastModified: new Date(project.updatedAt),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const categorySlugs =
    categories.length > 0
      ? categories.map((c) => c.slug)
      : ARTICLE_CATEGORIES.map((c) => c.slug);

  const categoryEntries = categorySlugs.map((slug) => ({
    url: `${SITE_URL}/articles/category/${slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const collaborationEntries = collaborations.map((collab) => ({
    url: `${SITE_URL}/collaborations/${encodeURIComponent(collab.slug)}`,
    lastModified: new Date(collab.updatedAt),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const pageEntries = pages.map((page) => ({
    url: `${SITE_URL}/${encodeURIComponent(page.slug)}`,
    lastModified: new Date(page.updatedAt),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [
    ...staticRoutes,
    ...articleEntries,
    ...projectEntries,
    ...categoryEntries,
    ...collaborationEntries,
    ...pageEntries,
  ];
}

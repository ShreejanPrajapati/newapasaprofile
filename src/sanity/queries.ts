import { groq } from "next-sanity";
import { sanityFetch } from "./client";
import type { Article, ArticleListItem } from "@/types/article";
import type { Project } from "@/types/project";
import type { Category, Tag } from "@/types/sanity";
import type {
  AboutPageData,
  Collaboration,
  HomepageData,
  SiteSettings,
  TeamMember,
} from "@/types/global";

const IMAGE_PROJECTION = `{
  ...,
  asset->{
    _id,
    url,
    metadata {
      lqip,
      dimensions
    }
  }
}`;

const ARTICLE_LIST_PROJECTION = `{
  _id,
  title,
  "slug": slug.current,
  excerpt,
  coverImage ${IMAGE_PROJECTION},
  author->{
    name,
    role
  },
  category->{
    _id,
    name,
    "slug": slug.current
  },
  tags[]->{
    _id,
    name,
    "slug": slug.current
  },
  featured,
  publishedAt,
  updatedAt,
  "estimatedReadingTime": round(length(pt::text(body)) / 5 / 200)
}`;

const PROJECT_PROJECTION = `{
  _id,
  _createdAt,
  _updatedAt,
  title,
  "slug": slug.current,
  category,
  summary,
  description,
  coverImage ${IMAGE_PROJECTION},
  gallery[] ${IMAGE_PROJECTION},
  youtubeUrl,
  projectDate,
  collaborators,
  credits,
  featured,
  status,
  seo {
    ...,
    ogImage ${IMAGE_PROJECTION},
    twitterImage ${IMAGE_PROJECTION}
  }
}`;

export async function getSiteSettings(): Promise<SiteSettings | null> {
  return sanityFetch<SiteSettings>({
    query: groq`*[_type == "siteSettings"][0]{
      siteName,
      tagline,
      logo ${IMAGE_PROJECTION},
      favicon ${IMAGE_PROJECTION},
      contactEmail,
      location,
      socialLinks,
      footerDescription,
      defaultSeoTitle,
      defaultSeoDescription,
      defaultOgImage ${IMAGE_PROJECTION}
    }`,
    tags: ["siteSettings"],
  });
}

export async function getHomepage(): Promise<HomepageData | null> {
  return sanityFetch<HomepageData>({
    query: groq`*[_type == "homepage"][0]{
      heroSubheading,
      heroHeading,
      heroDescription,
      heroImage ${IMAGE_PROJECTION},
      introHeading,
      introBody,
      featuredProjects[]->[status == "published" && !(_id in path("drafts.**"))] ${PROJECT_PROJECTION},
      featuredArticles[]->[status == "published" && !(_id in path("drafts.**"))] ${ARTICLE_LIST_PROJECTION},
      collaborationHeading,
      collaborationDescription,
      ctaHeading,
      ctaDescription,
      ctaButtonText,
      ctaButtonHref
    }`,
    tags: ["homepage", "article", "project"],
  });
}

export async function getAboutPage(): Promise<AboutPageData | null> {
  return sanityFetch<AboutPageData>({
    query: groq`*[_type == "aboutPage"][0]{
      heroTitle,
      heroSubtitle,
      storyHeading,
      ourStory,
      mission,
      vision,
      whatWeDo,
      approach,
      values
    }`,
    tags: ["aboutPage"],
  });
}

export async function getArticles(options?: {
  categorySlug?: string;
  tagSlug?: string;
  search?: string;
  limit?: number;
  offset?: number;
}): Promise<{ articles: ArticleListItem[]; total: number }> {
  const filters = [
    '_type == "article"',
    'status == "published"',
    '!(_id in path("drafts.**"))',
  ];

  const params: Record<string, unknown> = {};

  if (options?.categorySlug) {
    filters.push("category->slug.current == $categorySlug");
    params.categorySlug = options.categorySlug;
  }

  if (options?.tagSlug) {
    filters.push("$tagSlug in tags[]->slug.current");
    params.tagSlug = options.tagSlug;
  }

  if (options?.search) {
    filters.push("(title match $search || excerpt match $search)");
    params.search = `*${options.search}*`;
  }

  const filterClause = filters.join(" && ");
  const start = options?.offset ?? 0;
  const end = options?.limit ? start + options.limit : start + 50;

  const result = await sanityFetch<{
    articles: ArticleListItem[];
    total: number;
  }>({
    query: groq`{
      "articles": *[${filterClause}] | order(coalesce(publishedAt, _createdAt) desc) [${start}...${end}] ${ARTICLE_LIST_PROJECTION},
      "total": count(*[${filterClause}])
    }`,
    params,
    tags: ["article"],
  });

  return result ?? { articles: [], total: 0 };
}

export async function getFeaturedArticles(): Promise<ArticleListItem[]> {
  const result = await sanityFetch<ArticleListItem[]>({
    query: groq`*[_type == "article" && status == "published" && featured == true && !(_id in path("drafts.**"))] | order(coalesce(publishedAt, _createdAt) desc) [0...3] ${ARTICLE_LIST_PROJECTION}`,
    tags: ["article"],
  });
  return result ?? [];
}

export async function getArticleBySlug(slug: string): Promise<Article | null> {
  return sanityFetch<Article>({
    query: groq`*[_type == "article" && slug.current == $slug && status == "published" && !(_id in path("drafts.**"))][0]{
      _id,
      _createdAt,
      _updatedAt,
      title,
      "slug": slug.current,
      excerpt,
      coverImage ${IMAGE_PROJECTION},
      author->{
        _id,
        name,
        role,
        bio,
        image ${IMAGE_PROJECTION}
      },
      category->{
        _id,
        name,
        "slug": slug.current,
        description
      },
      tags[]->{
        _id,
        name,
        "slug": slug.current
      },
      featured,
      status,
      publishedAt,
      updatedAt,
      body[]{
        ...,
        _type == "image" => {
          ...,
          asset->{
            _id,
            url,
            metadata { lqip, dimensions }
          }
        }
      },
      references,
      seo {
        ...,
        ogImage ${IMAGE_PROJECTION},
        twitterImage ${IMAGE_PROJECTION}
      }
    }`,
    params: { slug },
    tags: ["article", `article:${slug}`],
  });
}

export async function getRelatedArticles(
  articleId: string,
  categoryId?: string
): Promise<ArticleListItem[]> {
  const result = await sanityFetch<ArticleListItem[]>({
    query: groq`*[
      _type == "article" &&
      status == "published" &&
      !(_id in path("drafts.**")) &&
      _id != $articleId &&
      ($categoryId == "" || category._ref == $categoryId)
    ] | order(coalesce(publishedAt, _createdAt) desc) [0...3] ${ARTICLE_LIST_PROJECTION}`,
    params: { articleId, categoryId: categoryId || "" },
    tags: ["article"],
  });
  return result ?? [];
}

export async function getCategories(): Promise<Category[]> {
  const result = await sanityFetch<Category[]>({
    query: groq`*[_type == "category"] | order(name asc) {
      _id,
      name,
      "slug": slug.current,
      description,
      image ${IMAGE_PROJECTION}
    }`,
    tags: ["category"],
  });
  return result ?? [];
}

export async function getTags(): Promise<Tag[]> {
  const result = await sanityFetch<Tag[]>({
    query: groq`*[_type == "tag"] | order(name asc) {
      _id,
      name,
      "slug": slug.current
    }`,
    tags: ["tag"],
  });
  return result ?? [];
}

export async function getProjects(category?: string): Promise<Project[]> {
  const filterClause = category
    ? `_type == "project" && status == "published" && !(_id in path("drafts.**")) && category == $category`
    : `_type == "project" && status == "published" && !(_id in path("drafts.**"))`;

  const result = await sanityFetch<Project[]>({
    query: groq`*[${filterClause}] | order(coalesce(projectDate, _createdAt) desc) ${PROJECT_PROJECTION}`,
    params: category ? { category } : {},
    tags: ["project"],
  });
  return result ?? [];
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  return sanityFetch<Project>({
    query: groq`*[_type == "project" && slug.current == $slug && status == "published" && !(_id in path("drafts.**"))][0] ${PROJECT_PROJECTION}`,
    params: { slug },
    tags: ["project", `project:${slug}`],
  });
}

export async function getTeamMembers(): Promise<TeamMember[]> {
  const result = await sanityFetch<TeamMember[]>({
    query: groq`*[_type == "teamMember" && visible != false] | order(order asc, name asc) {
      _id,
      name,
      role,
      bio,
      image ${IMAGE_PROJECTION},
      socialLinks,
      order,
      visible
    }`,
    tags: ["teamMember"],
  });
  return result ?? [];
}

export async function getCollaborations(): Promise<Collaboration[]> {
  const result = await sanityFetch<Collaboration[]>({
    query: groq`*[_type == "collaboration"] | order(featured desc, date desc) {
      _id,
      partnerName,
      partnerType,
      logo ${IMAGE_PROJECTION},
      projectTitle,
      description,
      images[] ${IMAGE_PROJECTION},
      date,
      externalUrl,
      featured
    }`,
    tags: ["collaboration"],
  });
  return result ?? [];
}

export async function getPublishedSlugsForSitemap(): Promise<{
  articles: { slug: string; updatedAt: string }[];
  projects: { slug: string; updatedAt: string }[];
  categories: { slug: string }[];
}> {
  const result = await sanityFetch<{
    articles: { slug: string; updatedAt: string }[];
    projects: { slug: string; updatedAt: string }[];
    categories: { slug: string }[];
  }>({
    query: groq`{
      "articles": *[_type == "article" && status == "published" && seo.noIndex != true && !(_id in path("drafts.**")) && defined(slug.current)] {
        "slug": slug.current,
        "updatedAt": coalesce(updatedAt, _updatedAt)
      },
      "projects": *[_type == "project" && status == "published" && seo.noIndex != true && !(_id in path("drafts.**")) && defined(slug.current)] {
        "slug": slug.current,
        "updatedAt": _updatedAt
      },
      "categories": *[_type == "category" && defined(slug.current)] {
        "slug": slug.current
      }
    }`,
    tags: ["article", "project", "category"],
  });

  return result ?? { articles: [], projects: [], categories: [] };
}

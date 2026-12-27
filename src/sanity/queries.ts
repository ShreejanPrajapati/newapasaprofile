import { groq } from "next-sanity";
import { sanityFetch } from "./client";
import { YOUTUBE_PROJECTS } from "@/data/youtubeProjects";
import { buildPaginationMeta, type PaginatedResult } from "@/lib/pagination";
import {
  COLLABORATIONS_PER_PAGE,
  PROJECT_CATEGORIES,
  PROJECTS_PER_PAGE,
  TEAM_PER_PAGE,
} from "@/lib/constants";
import type { Article, ArticleListItem } from "@/types/article";
import type { Project, ProjectCategory } from "@/types/project";
import type { CustomPage } from "@/types/page";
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

const SEO_PROJECTION = `{
  ...,
  ogImage ${IMAGE_PROJECTION},
  twitterImage ${IMAGE_PROJECTION}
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
      defaultOgImage ${IMAGE_PROJECTION},
      pageIndexing,
      pageSeo {
        workSeo ${SEO_PROJECTION},
        articlesSeo ${SEO_PROJECTION},
        collaborationsSeo ${SEO_PROJECTION},
        teamSeo ${SEO_PROJECTION},
        contactSeo ${SEO_PROJECTION}
      }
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
      ctaButtonHref,
      isIndexable,
      seo ${SEO_PROJECTION}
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
      values,
      isIndexable,
      seo ${SEO_PROJECTION}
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
      image ${IMAGE_PROJECTION},
      isIndexable,
      seo ${SEO_PROJECTION}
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

  const result =
    (await sanityFetch<Project[]>({
      query: groq`*[${filterClause}] | order(coalesce(projectDate, _createdAt) desc) ${PROJECT_PROJECTION}`,
      params: category ? { category } : {},
      tags: ["project"],
    })) ?? [];

  const existingSlugs = new Set(result.map((p) => p.slug));
  const existingUrls = new Set(
    result.map((p) => p.youtubeUrl).filter(Boolean)
  );

  const youtubeExtras = YOUTUBE_PROJECTS.filter((project) => {
    if (category && project.category !== category) return false;
    if (existingSlugs.has(project.slug)) return false;
    if (project.youtubeUrl && existingUrls.has(project.youtubeUrl)) return false;
    return true;
  });

  return [...result, ...youtubeExtras];
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  const project = await sanityFetch<Project>({
    query: groq`*[_type == "project" && slug.current == $slug && status == "published" && !(_id in path("drafts.**"))][0] ${PROJECT_PROJECTION}`,
    params: { slug },
    tags: ["project", `project:${slug}`],
  });

  if (project) {
    return project;
  }

  return YOUTUBE_PROJECTS.find((p) => p.slug === slug) ?? null;
}

export async function getPaginatedProjects(options?: {
  category?: string;
  search?: string;
  page?: number;
  pageSize?: number;
}): Promise<PaginatedResult<Project>> {
  const pageSize = Math.max(1, options?.pageSize ?? PROJECTS_PER_PAGE);
  const requestedPage = Math.max(1, options?.page ?? 1);
  const category = options?.category?.trim() || undefined;
  const search = options?.search?.trim() || undefined;

  const filters = [
    '_type == "project"',
    'status == "published"',
    '!(_id in path("drafts.**"))',
  ];
  const params: Record<string, unknown> = {};

  if (category) {
    filters.push("category == $category");
    params.category = category;
  }

  if (search) {
    filters.push("(title match $search || summary match $search)");
    params.search = `*${search}*`;
  }

  const filterClause = filters.join(" && ");
  const start = (requestedPage - 1) * pageSize;
  const end = start + pageSize;

  const sanityResult = await sanityFetch<{
    items: Project[];
    total: number;
    existingKeys: { slug?: string; youtubeUrl?: string }[];
  }>({
    query: groq`{
      "items": *[${filterClause}] | order(coalesce(projectDate, _createdAt) desc) [${start}...${end}] ${PROJECT_PROJECTION},
      "total": count(*[${filterClause}]),
      "existingKeys": *[${filterClause}] { "slug": slug.current, youtubeUrl }
    }`,
    params,
    tags: ["project"],
  });

  const sanityItems = sanityResult?.items ?? [];
  const sanityTotal = sanityResult?.total ?? 0;
  const existingSlugs = new Set(
    (sanityResult?.existingKeys ?? []).map((k) => k.slug).filter(Boolean)
  );
  const existingUrls = new Set(
    (sanityResult?.existingKeys ?? []).map((k) => k.youtubeUrl).filter(Boolean)
  );

  const searchLower = search?.toLowerCase();
  const filteredYoutube = YOUTUBE_PROJECTS.filter((project) => {
    if (category && project.category !== category) return false;
    if (existingSlugs.has(project.slug)) return false;
    if (project.youtubeUrl && existingUrls.has(project.youtubeUrl)) return false;
    if (
      searchLower &&
      !project.title.toLowerCase().includes(searchLower) &&
      !project.summary.toLowerCase().includes(searchLower)
    ) {
      return false;
    }
    return true;
  });

  const total = sanityTotal + filteredYoutube.length;
  const pagination = buildPaginationMeta(total, requestedPage, pageSize);

  const remainingSlots = Math.max(0, pageSize - sanityItems.length);
  const ytStart = Math.max(0, start - sanityTotal);
  const ytSlice =
    remainingSlots > 0
      ? filteredYoutube.slice(ytStart, ytStart + remainingSlots)
      : [];

  return {
    items: [...sanityItems, ...ytSlice],
    pagination,
  };
}

export async function getActiveProjectCategories(): Promise<ProjectCategory[]> {
  const sanityCategories = await sanityFetch<string[]>({
    query: groq`array::unique(*[_type == "project" && status == "published" && !(_id in path("drafts.**")) && defined(category)].category)`,
    tags: ["project"],
  });

  const activeSet = new Set<string>([
    ...(sanityCategories ?? []),
    ...YOUTUBE_PROJECTS.map((p) => p.category),
  ]);

  return PROJECT_CATEGORIES.map((c) => c.value).filter((value) =>
    activeSet.has(value)
  );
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

export async function getPaginatedTeamMembers(options?: {
  page?: number;
  pageSize?: number;
}): Promise<PaginatedResult<TeamMember>> {
  const pageSize = Math.max(1, options?.pageSize ?? TEAM_PER_PAGE);
  const requestedPage = Math.max(1, options?.page ?? 1);
  const start = (requestedPage - 1) * pageSize;
  const end = start + pageSize;

  const result = await sanityFetch<{
    items: TeamMember[];
    total: number;
  }>({
    query: groq`{
      "items": *[_type == "teamMember" && visible != false] | order(
        select(
          lower(coalesce(role, "")) match "*director*" || lower(coalesce(role, "")) match "*founder*" => 1,
          lower(coalesce(role, "")) match "*manager*" => 2,
          lower(coalesce(role, "")) match "*creator*" => 3,
          lower(coalesce(role, "")) match "*videographer*" => 4,
          lower(coalesce(role, "")) match "*researcher*" => 5,
          lower(coalesce(role, "")) match "*graphic*designer*" => 6,
          7
        ) asc,
        coalesce(order, 9999) asc,
        name asc
      ) [${start}...${end}] {
        _id,
        name,
        role,
        bio,
        image ${IMAGE_PROJECTION},
        socialLinks,
        order,
        visible
      },
      "total": count(*[_type == "teamMember" && visible != false])
    }`,
    tags: ["teamMember"],
  });

  const items = result?.items ?? [];
  const total = result?.total ?? 0;

  return {
    items,
    pagination: buildPaginationMeta(total, requestedPage, pageSize),
  };
}

const COLLABORATION_PROJECTION = `{
  _id,
  partnerName,
  partnerType,
  logo ${IMAGE_PROJECTION},
  featuredImage ${IMAGE_PROJECTION},
  projectTitle,
  "slug": coalesce(slug.current, _id),
  description,
  images[] ${IMAGE_PROJECTION},
  date,
  externalUrl,
  socialLinks,
  featured,
  seo {
    ...,
    ogImage ${IMAGE_PROJECTION},
    twitterImage ${IMAGE_PROJECTION}
  }
}`;

export async function getCollaborations(): Promise<Collaboration[]> {
  const result = await sanityFetch<Collaboration[]>({
    query: groq`*[_type == "collaboration"] | order(featured desc, date desc) ${COLLABORATION_PROJECTION}`,
    tags: ["collaboration"],
  });
  return result ?? [];
}

export async function getPaginatedCollaborations(options?: {
  page?: number;
  pageSize?: number;
}): Promise<PaginatedResult<Collaboration>> {
  const pageSize = Math.max(1, options?.pageSize ?? COLLABORATIONS_PER_PAGE);
  const requestedPage = Math.max(1, options?.page ?? 1);
  const start = (requestedPage - 1) * pageSize;
  const end = start + pageSize;

  const result = await sanityFetch<{
    items: Collaboration[];
    total: number;
  }>({
    query: groq`{
      "items": *[_type == "collaboration"] | order(featured desc, date desc, _createdAt desc) [${start}...${end}] ${COLLABORATION_PROJECTION},
      "total": count(*[_type == "collaboration"])
    }`,
    tags: ["collaboration"],
  });

  const items = result?.items ?? [];
  const total = result?.total ?? 0;

  return {
    items,
    pagination: buildPaginationMeta(total, requestedPage, pageSize),
  };
}

export async function getCollaborationByIdOrSlug(
  idOrSlug: string
): Promise<Collaboration | null> {
  return sanityFetch<Collaboration>({
    query: groq`*[_type == "collaboration" && (slug.current == $idOrSlug || _id == $idOrSlug)][0] ${COLLABORATION_PROJECTION}`,
    params: { idOrSlug },
    tags: ["collaboration", `collaboration:${idOrSlug}`],
  });
}

const PAGE_PROJECTION = `{
  _id,
  _createdAt,
  _updatedAt,
  title,
  "slug": slug.current,
  subtitle,
  coverImage ${IMAGE_PROJECTION},
  content[]{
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
  status,
  showInHeader,
  showInFooter,
  "headerPlacement": coalesce(headerPlacement, "top_level"),
  "parentPageId": parentPage._ref,
  footerSection,
  "menuOrder": coalesce(menuOrder, 0),
  menuLabel,
  "openInNewTab": coalesce(openInNewTab, false),
  seo ${SEO_PROJECTION}
}`;

export async function getPublishedNavigationPages(): Promise<CustomPage[]> {
  const result = await sanityFetch<CustomPage[]>({
    query: groq`*[_type == "page" && status == "published" && !(_id in path("drafts.**")) && (showInHeader == true || showInFooter == true)] | order(coalesce(menuOrder, 0) asc, title asc) {
      _id,
      _createdAt,
      _updatedAt,
      title,
      "slug": slug.current,
      status,
      showInHeader,
      showInFooter,
      "headerPlacement": coalesce(headerPlacement, "top_level"),
      "parentPageId": parentPage._ref,
      footerSection,
      "menuOrder": coalesce(menuOrder, 0),
      menuLabel,
      "openInNewTab": coalesce(openInNewTab, false)
    }`,
    tags: ["page"],
  });
  return result ?? [];
}

export async function getCustomPageBySlug(
  slug: string
): Promise<CustomPage | null> {
  return sanityFetch<CustomPage>({
    query: groq`*[_type == "page" && slug.current == $slug && status == "published" && !(_id in path("drafts.**"))][0] ${PAGE_PROJECTION}`,
    params: { slug },
    tags: ["page", `page:${slug}`],
  });
}

export async function getPublishedSlugsForSitemap(): Promise<{
  articles: { slug: string; updatedAt: string }[];
  projects: { slug: string; updatedAt: string }[];
  categories: { slug: string }[];
  collaborations: { slug: string; updatedAt: string }[];
  pages: { slug: string; updatedAt: string }[];
  excludedStaticRoutes: string[];
}> {
  const result = await sanityFetch<{
    articles: { slug: string; updatedAt: string }[];
    projects: { slug: string; updatedAt: string }[];
    categories: { slug: string }[];
    collaborations: { slug: string; updatedAt: string }[];
    pages: { slug: string; updatedAt: string }[];
    homepageIndexable?: boolean;
    homepageSeoIndexable?: boolean;
    aboutIndexable?: boolean;
    aboutSeoIndexable?: boolean;
    pageIndexing?: {
      workIndexable?: boolean;
      articlesIndexable?: boolean;
      collaborationsIndexable?: boolean;
      teamIndexable?: boolean;
      contactIndexable?: boolean;
    };
    pageSeo?: {
      workIndexable?: boolean;
      articlesIndexable?: boolean;
      collaborationsIndexable?: boolean;
      teamIndexable?: boolean;
      contactIndexable?: boolean;
    };
  }>({
    query: groq`{
      "articles": *[_type == "article" && status == "published" && seo.isIndexable != false && seo.noIndex != true && !(_id in path("drafts.**")) && defined(slug.current)] {
        "slug": slug.current,
        "updatedAt": coalesce(updatedAt, _updatedAt)
      },
      "projects": *[_type == "project" && status == "published" && seo.isIndexable != false && seo.noIndex != true && !(_id in path("drafts.**")) && defined(slug.current)] {
        "slug": slug.current,
        "updatedAt": _updatedAt
      },
      "categories": *[_type == "category" && isIndexable != false && seo.isIndexable != false && seo.noIndex != true && defined(slug.current)] {
        "slug": slug.current
      },
      "collaborations": *[_type == "collaboration" && seo.isIndexable != false && seo.noIndex != true && !(_id in path("drafts.**"))] {
        "slug": coalesce(slug.current, _id),
        "updatedAt": _updatedAt
      },
      "pages": *[_type == "page" && status == "published" && seo.isIndexable != false && seo.noIndex != true && !(_id in path("drafts.**")) && defined(slug.current)] {
        "slug": slug.current,
        "updatedAt": _updatedAt
      },
      "homepageIndexable": *[_type == "homepage"][0].isIndexable,
      "homepageSeoIndexable": *[_type == "homepage"][0].seo.isIndexable,
      "aboutIndexable": *[_type == "aboutPage"][0].isIndexable,
      "aboutSeoIndexable": *[_type == "aboutPage"][0].seo.isIndexable,
      "pageIndexing": *[_type == "siteSettings"][0].pageIndexing,
      "pageSeo": *[_type == "siteSettings"][0].pageSeo {
        "workIndexable": coalesce(workSeo.isIndexable, true) && workSeo.noIndex != true,
        "articlesIndexable": coalesce(articlesSeo.isIndexable, true) && articlesSeo.noIndex != true,
        "collaborationsIndexable": coalesce(collaborationsSeo.isIndexable, true) && collaborationsSeo.noIndex != true,
        "teamIndexable": coalesce(teamSeo.isIndexable, true) && teamSeo.noIndex != true,
        "contactIndexable": coalesce(contactSeo.isIndexable, true) && contactSeo.noIndex != true
      }
    }`,
    tags: [
      "article",
      "project",
      "category",
      "collaboration",
      "homepage",
      "aboutPage",
      "siteSettings",
    ],
  });

  const excludedStaticRoutes: string[] = [];
  if (result?.homepageIndexable === false || result?.homepageSeoIndexable === false)
    excludedStaticRoutes.push("");
  if (result?.aboutIndexable === false || result?.aboutSeoIndexable === false)
    excludedStaticRoutes.push("/about");
  if (
    result?.pageIndexing?.workIndexable === false ||
    result?.pageSeo?.workIndexable === false
  )
    excludedStaticRoutes.push("/work");
  if (
    result?.pageIndexing?.articlesIndexable === false ||
    result?.pageSeo?.articlesIndexable === false
  )
    excludedStaticRoutes.push("/articles");
  if (
    result?.pageIndexing?.collaborationsIndexable === false ||
    result?.pageSeo?.collaborationsIndexable === false
  )
    excludedStaticRoutes.push("/collaborations");
  if (
    result?.pageIndexing?.teamIndexable === false ||
    result?.pageSeo?.teamIndexable === false
  )
    excludedStaticRoutes.push("/team");
  if (
    result?.pageIndexing?.contactIndexable === false ||
    result?.pageSeo?.contactIndexable === false
  )
    excludedStaticRoutes.push("/contact");

  const data = {
    articles: result?.articles ?? [],
    projects: result?.projects ?? [],
    categories: result?.categories ?? [],
    collaborations: result?.collaborations ?? [],
    pages: result?.pages ?? [],
    excludedStaticRoutes,
  };

  const existingSlugs = new Set(data.projects.map((p) => p.slug));
  const youtubeProjectEntries = YOUTUBE_PROJECTS.filter(
    (p) =>
      p.seo?.isIndexable !== false &&
      !p.seo?.noIndex &&
      !existingSlugs.has(p.slug)
  ).map((p) => ({
    slug: p.slug,
    updatedAt: p._updatedAt,
  }));

  return {
    ...data,
    projects: [...data.projects, ...youtubeProjectEntries],
  };
}

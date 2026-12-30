import { groq } from "next-sanity";
import { sanityFetch } from "./client";
import { YOUTUBE_PROJECTS } from "@/data/youtubeProjects";
import { buildPaginationMeta, type PaginatedResult } from "@/lib/pagination";
import { extractYouTubeId } from "@/lib/utils";
import { resolveIsIndexable } from "@/lib/metadata";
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

/** Minutes at 200 words a minute, rounded up. */
const READING_TIME = `"estimatedReadingTime": round(count(string::split(pt::text(body), " ")) / 200 + 0.49)`;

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
  ${READING_TIME}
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

/** Everything a listing needs, without the long-form body and gallery. */
const PROJECT_LIST_PROJECTION = `{
  _id,
  _createdAt,
  _updatedAt,
  title,
  "slug": slug.current,
  category,
  summary,
  coverImage ${IMAGE_PROJECTION},
  youtubeUrl,
  projectDate,
  featured,
  status,
  seo { isIndexable, noIndex }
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
  const homepage = await sanityFetch<HomepageData>({
    query: groq`*[_type == "homepage"][0]{
      heroSubheading,
      heroHeading,
      heroDescription,
      heroBackground ${IMAGE_PROJECTION},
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
  return (
    homepage && {
      ...homepage,
      featuredProjects: homepage.featuredProjects?.map(withArchiveDetails),
    }
  );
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
  featuredFirst?: boolean;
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
  const order = options?.featuredFirst
    ? "coalesce(featured, false) desc, coalesce(publishedAt, _createdAt) desc"
    : "coalesce(publishedAt, _createdAt) desc";
  const start = options?.offset ?? 0;
  const end = options?.limit ? start + options.limit : start + 50;

  const result = await sanityFetch<{
    articles: ArticleListItem[];
    total: number;
  }>({
    query: groq`{
      "articles": *[${filterClause}] | order(${order}) [${start}...${end}] ${ARTICLE_LIST_PROJECTION},
      "total": count(*[${filterClause}])
    }`,
    params,
    tags: ["article"],
  });

  return result ?? { articles: [], total: 0 };
}

export async function getArticleBySlug(slug: string): Promise<Article | null> {
  return sanityFetch<Article>({
    query: groq`*[_type == "article" && slug.current == $slug && status == "published" && !(_id in path("drafts.**"))][0]{
      _id,
      _createdAt,
      _updatedAt,
      title,
      "slug": slug.current,
      ${READING_TIME},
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
      "articleCount": count(*[_type == "article" && status == "published" && category._ref == ^._id]),
      seo ${SEO_PROJECTION}
    }`,
    tags: ["category", "article"],
  });
  return result ?? [];
}

export async function getTags(): Promise<Tag[]> {
  const result = await sanityFetch<Tag[]>({
    query: groq`*[_type == "tag" && count(*[_type == "article" && status == "published" && references(^._id)]) > 0] | order(name asc) {
      _id,
      name,
      "slug": slug.current
    }`,
    tags: ["tag", "article"],
  });
  return result ?? [];
}

const archiveByVideoId = new Map(
  YOUTUBE_PROJECTS.map((project) => [
    extractYouTubeId(project.youtubeUrl),
    project,
  ])
);

/** Fills in the date and running time that a CMS entry may leave blank. */
function withArchiveDetails(project: Project): Project {
  const archived = archiveByVideoId.get(extractYouTubeId(project.youtubeUrl));
  if (!archived) return project;
  return {
    ...project,
    projectDate: project.projectDate || archived.projectDate,
    durationSeconds: project.durationSeconds || archived.durationSeconds,
  };
}

function projectTime(project: Project): number {
  return new Date(project.projectDate || project._createdAt).getTime() || 0;
}

/**
 * CMS projects merged with the static YouTube archive, newest first. A film
 * present in both is identified by its video ID, because the same video can
 * be written as youtu.be/ID or youtube.com/watch?v=ID. The CMS entry wins.
 */
export async function getProjects(): Promise<Project[]> {
  const cmsProjects =
    (await sanityFetch<Project[]>({
      query: groq`*[_type == "project" && status == "published" && !(_id in path("drafts.**")) && defined(slug.current)] ${PROJECT_LIST_PROJECTION}`,
      tags: ["project"],
    })) ?? [];

  const cmsSlugs = new Set(cmsProjects.map((p) => p.slug));
  const cmsVideoIds = new Set(
    cmsProjects.map((p) => extractYouTubeId(p.youtubeUrl)).filter(Boolean)
  );
  const archiveOnly = YOUTUBE_PROJECTS.filter(
    (p) =>
      !cmsSlugs.has(p.slug) && !cmsVideoIds.has(extractYouTubeId(p.youtubeUrl))
  );

  return [...cmsProjects.map(withArchiveDetails), ...archiveOnly].sort(
    (a, b) => projectTime(b) - projectTime(a)
  );
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  const project = await sanityFetch<Project>({
    query: groq`*[_type == "project" && slug.current == $slug && status == "published" && !(_id in path("drafts.**"))][0] ${PROJECT_PROJECTION}`,
    params: { slug },
    tags: ["project", `project:${slug}`],
  });

  if (project) {
    return withArchiveDetails(project);
  }

  const archived = YOUTUBE_PROJECTS.find((p) => p.slug === slug);
  if (!archived) return null;

  // Superseded by a CMS entry for the same film: return that one, so the page
  // can redirect to its canonical address.
  const videoId = extractYouTubeId(archived.youtubeUrl);
  const replacement = (await getProjects()).find(
    (p) => p.slug !== slug && extractYouTubeId(p.youtubeUrl) === videoId
  );
  return replacement ?? archived;
}

export async function getPaginatedProjects(options?: {
  category?: string;
  search?: string;
  page?: number;
  pageSize?: number;
}): Promise<PaginatedResult<Project>> {
  const pageSize = Math.max(1, options?.pageSize ?? PROJECTS_PER_PAGE);
  const search = options?.search?.trim().toLowerCase();

  const matches = (await getProjects()).filter((project) => {
    if (options?.category && project.category !== options.category) return false;
    if (!search) return true;
    return `${project.title} ${project.summary ?? ""}`
      .toLowerCase()
      .includes(search);
  });

  const pagination = buildPaginationMeta(
    matches.length,
    options?.page ?? 1,
    pageSize
  );
  const start = (pagination.currentPage - 1) * pageSize;

  return { items: matches.slice(start, start + pageSize), pagination };
}

export async function getActiveProjectCategories(): Promise<ProjectCategory[]> {
  const active = new Set((await getProjects()).map((p) => p.category));
  return PROJECT_CATEGORIES.map((c) => c.value).filter((value) =>
    active.has(value)
  );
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
      "categories": *[_type == "category" && isIndexable != false && seo.isIndexable != false && seo.noIndex != true && defined(slug.current) && count(*[_type == "article" && status == "published" && category._ref == ^._id]) > 0] {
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
      "category",
      "page",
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

  const projects = (await getProjects())
    .filter((project) => resolveIsIndexable(undefined, project.seo))
    .map((project) => ({ slug: project.slug, updatedAt: project._updatedAt }));

  return {
    articles: result?.articles ?? [],
    projects,
    categories: result?.categories ?? [],
    collaborations: result?.collaborations ?? [],
    pages: result?.pages ?? [],
    excludedStaticRoutes,
  };
}

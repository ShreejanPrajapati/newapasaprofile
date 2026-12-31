import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { getProjectBySlug, getProjects } from "@/sanity/queries";
import { PROJECT_CATEGORY_LABELS, SITE_URL } from "@/lib/constants";
import { buildMetadata } from "@/lib/metadata";
import { getProjectImageSources } from "@/lib/projects";
import {
  buildBreadcrumbJsonLd,
  buildVideoJsonLd,
  parseStructuredData,
} from "@/lib/seo";
import {
  decodeSlug,
  formatDate,
  formatDuration,
  formatTitle,
  getYouTubeThumbnailUrl,
  textLang,
} from "@/lib/utils";
import { getBlockText } from "@/lib/headings";
import { ArticleBody } from "@/components/articles/ArticleBody";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { Caption, CmsImage } from "@/components/shared/CmsImage";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ShareButtons } from "@/components/shared/ShareButtons";
import { ProjectCard } from "@/components/work/ProjectCard";
import { ProjectGallery } from "@/components/work/ProjectGallery";
import { VideoEmbed } from "@/components/work/VideoEmbed";
import { JsonLd } from "@/components/seo/JsonLd";

interface ProjectDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return (await getProjects()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ProjectDetailPageProps): Promise<Metadata> {
  const project = await getProjectBySlug(decodeSlug((await params).slug));
  if (!project) return { title: "Page not found" };

  const thumbnail = getYouTubeThumbnailUrl(project.youtubeUrl);

  return buildMetadata({
    title: project.title,
    description: project.summary,
    pathname: `/work/${project.slug}`,
    seo: project.seo,
    fallbackImage:
      project.coverImage ||
      (thumbnail
        ? {
            asset: { _id: "youtube-thumbnail", url: thumbnail },
            alt: project.title,
          }
        : undefined),
  });
}

export default async function ProjectDetailPage({
  params,
}: ProjectDetailPageProps) {
  const slug = decodeSlug((await params).slug);
  const project = await getProjectBySlug(slug);
  if (!project) notFound();
  if (project.slug !== slug) {
    permanentRedirect(`/work/${encodeURIComponent(project.slug)}`);
  }

  const others = (await getProjects()).filter((p) => p._id !== project._id);
  const related = [
    ...others.filter((p) => p.category === project.category),
    ...others.filter((p) => p.category !== project.category),
  ].slice(0, 3);

  const title = project.title.trim();
  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: "Our work", href: "/work" },
    { name: title, href: `/work/${project.slug}` },
  ];
  // Many entries open their description with the summary; show it only once.
  const opening = project.description?.map(getBlockText).join(" ").trim() ?? "";
  const summary = project.summary?.trim() ?? "";
  const showSummary = summary && !opening.startsWith(summary.slice(0, 60));
  const customJsonLd = parseStructuredData(project.seo?.structuredData);

  return (
    <article>
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      {project.youtubeUrl && <JsonLd data={buildVideoJsonLd(project)} />}
      {customJsonLd && <JsonLd data={customJsonLd} />}

      <header className="on-dark bg-timber text-ink-invert">
        <Container className="max-w-film pb-16 pt-8 sm:pb-24">
          <Breadcrumbs items={breadcrumbs} invert />
          <h1 lang={textLang(title)} className="mt-5 max-w-[26ch] text-title">
            {formatTitle(title)}
          </h1>
          <p className="mt-4 text-ink-invert-soft">
            {[
              PROJECT_CATEGORY_LABELS[project.category] || project.category,
              formatDate(project.projectDate),
              formatDuration(project.durationSeconds),
            ]
              .filter(Boolean)
              .join(", ")}
          </p>
          <div className="frame mt-10">
            {project.youtubeUrl ? (
              <VideoEmbed
                url={project.youtubeUrl}
                title={title}
                posters={getProjectImageSources(project)}
                priority
              />
            ) : (
              project.coverImage?.asset && (
                <figure>
                  <CmsImage
                    image={project.coverImage}
                    fallbackAlt={title}
                    width={1600}
                    sizes="(min-width: 68rem) 992px, 92vw"
                    priority
                    className="h-auto max-h-[85vh] w-full object-contain object-left"
                  />
                  <Caption
                    image={project.coverImage}
                    className="mt-3 text-meta text-ink-invert-soft"
                  />
                </figure>
              )
            )}
          </div>
        </Container>
      </header>

      <Container size="reading" className="py-section">
        {showSummary && (
          <p
            lang={textLang(summary)}
            className="mb-8 whitespace-pre-line text-lede"
          >
            {summary}
          </p>
        )}
        {project.description && project.description.length > 0 && (
          <ArticleBody body={project.description} />
        )}

        <ProjectGallery images={project.gallery} projectTitle={title} />

        {(project.collaborators?.length || project.credits) && (
          <dl className="mt-14 grid gap-8 border-t border-line pt-8 sm:grid-cols-2">
            {project.collaborators && project.collaborators.length > 0 && (
              <div>
                <dt className="font-medium">With</dt>
                <dd className="mt-1 text-ink-soft">
                  {project.collaborators.join(", ")}
                </dd>
              </div>
            )}
            {project.credits && (
              <div>
                <dt className="font-medium">Credits</dt>
                <dd className="mt-1 whitespace-pre-line text-ink-soft">
                  {project.credits}
                </dd>
              </div>
            )}
          </dl>
        )}

        <div className="mt-14 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-line pt-6">
          <ShareButtons
            url={
              project.seo?.canonicalUrl || `${SITE_URL}/work/${project.slug}`
            }
            title={title}
          />
          {project.youtubeUrl && (
            <a
              href={project.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="link"
            >
              Watch on YouTube
            </a>
          )}
        </div>
      </Container>

      {related.length > 0 && (
        <section className="bg-parchment py-section">
          <Container>
            <SectionHeading
              title="More of our work"
              actionLabel="All work"
              actionHref="/work"
            />
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <ProjectCard key={item._id} project={item} headingLevel="h3" />
              ))}
            </div>
          </Container>
        </section>
      )}
    </article>
  );
}

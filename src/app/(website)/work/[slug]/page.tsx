import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getProjectBySlug } from "@/sanity/queries";
import { buildMetadata } from "@/lib/metadata";
import { PROJECT_CATEGORY_LABELS } from "@/lib/constants";
import { getImageUrl } from "@/sanity/image";
import { formatDate } from "@/lib/utils";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { ArticleBody } from "@/components/articles/ArticleBody";
import { VideoEmbed } from "@/components/work/VideoEmbed";
import { ProjectGallery } from "@/components/work/ProjectGallery";
import { ShareButtons } from "@/components/shared/ShareButtons";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  buildBreadcrumbJsonLd,
  buildVideoJsonLd,
  parseStructuredData,
} from "@/lib/seo";
import { SITE_URL } from "@/lib/constants";

interface ProjectDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: ProjectDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) {
    return buildMetadata({
      title: "Project Not Found",
      pathname: `/work/${slug}`,
    });
  }

  return buildMetadata({
    title: project.title,
    description: project.summary,
    pathname: `/work/${project.slug}`,
    seo: project.seo,
    fallbackImage: project.coverImage,
  });
}

export default async function ProjectDetailPage({
  params,
}: ProjectDetailPageProps) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: "Our Work", href: "/work" },
    { name: project.title, href: `/work/${project.slug}` },
  ];

  const shareUrl =
    project.seo?.canonicalUrl || `${SITE_URL}/work/${project.slug}`;

  const customJsonLd = parseStructuredData(project.seo?.structuredData);

  return (
    <Container size="narrow" className="py-8 sm:py-12 lg:py-16">
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      {project.youtubeUrl && <JsonLd data={buildVideoJsonLd(project)} />}
      {customJsonLd && <JsonLd data={customJsonLd} />}
      <Breadcrumbs items={breadcrumbs} />

      <header className="space-y-4 sm:space-y-5">
        <div className="flex flex-wrap items-center gap-2.5 text-xs uppercase tracking-[0.14em] sm:gap-3">
          <span className="font-semibold text-[var(--color-heritage-red)]">
            {PROJECT_CATEGORY_LABELS[project.category] || project.category}
          </span>
          {project.projectDate && (
            <time
              dateTime={project.projectDate}
              className="text-[var(--color-charcoal-muted)]"
            >
              &middot; {formatDate(project.projectDate)}
            </time>
          )}
        </div>

        <h1 className="font-editorial break-words text-2xl font-semibold leading-tight text-[var(--color-charcoal)] sm:text-4xl lg:text-5xl">
          {project.title}
        </h1>

        <p className="font-editorial text-base leading-relaxed text-[var(--color-charcoal-muted)] sm:text-lg lg:text-xl">
          {project.summary}
        </p>
      </header>

      {project.youtubeUrl ? (
        <div className="mt-6 space-y-3 sm:mt-8">
          <VideoEmbed url={project.youtubeUrl} title={project.title} />
          <div className="flex justify-end">
            <a
              href={project.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-heritage-red)] hover:underline"
            >
              Watch on YouTube &rarr;
            </a>
          </div>
        </div>
      ) : (
        project.coverImage?.asset && (
          <figure className="mt-8">
            <div className="relative aspect-[16/9] w-full overflow-hidden border border-[var(--color-border)] bg-[var(--color-ivory-muted)]">
              <Image
                src={getImageUrl(project.coverImage, {
                  width: 1400,
                  height: 788,
                })}
                alt={project.coverImage.alt || project.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 768px"
                className="object-cover"
              />
            </div>
            {(project.coverImage.caption || project.coverImage.credit) && (
              <figcaption className="mt-2.5 flex flex-wrap justify-between gap-2 text-xs text-[var(--color-charcoal-muted)]">
                <span>{project.coverImage.caption}</span>
                {project.coverImage.credit && (
                  <span className="italic">
                    Credit: {project.coverImage.credit}
                  </span>
                )}
              </figcaption>
            )}
          </figure>
        )
      )}

      {project.description && project.description.length > 0 && (
        <div className="mt-10">
          <ArticleBody body={project.description} />
        </div>
      )}

      <ProjectGallery images={project.gallery} projectTitle={project.title} />

      {(project.collaborators?.length || project.credits) && (
        <aside className="mt-12 space-y-4 border border-[var(--color-border)] bg-[var(--color-ivory-muted)] p-6">
          {project.collaborators && project.collaborators.length > 0 && (
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-heritage-red)]">
                Collaborators &amp; Partners
              </h2>
              <p className="mt-1 text-sm text-[var(--color-charcoal)]">
                {project.collaborators.join(" · ")}
              </p>
            </div>
          )}
          {project.credits && (
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-heritage-red)]">
                Production Credits
              </h2>
              <p className="mt-1 whitespace-pre-line text-sm text-[var(--color-charcoal-muted)]">
                {project.credits}
              </p>
            </div>
          )}
        </aside>
      )}

      <div className="mt-10 flex flex-col gap-4 border-t border-[var(--color-border)] pt-6 sm:mt-12 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:pt-8">
        <ShareButtons url={shareUrl} title={project.title} />
        <Link
          href="/work"
          className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-heritage-red)] hover:underline"
        >
          &larr; Back to Our Work
        </Link>
      </div>
    </Container>
  );
}

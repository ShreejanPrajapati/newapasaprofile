import Link from "next/link";
import { PlayCircle } from "lucide-react";
import type { Project } from "@/types/project";
import { PROJECT_CATEGORY_LABELS } from "@/lib/constants";
import { getImageUrl } from "@/sanity/image";
import { formatDate, getYouTubeThumbnailUrl } from "@/lib/utils";
import { ProjectThumbnail } from "./ProjectThumbnail";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const youtubeThumb = getYouTubeThumbnailUrl(project.youtubeUrl, "hqdefault");
  const hasSanityCover = Boolean(project.coverImage?.asset);
  const imageUrl = hasSanityCover
    ? getImageUrl(project.coverImage, { width: 900, height: 600 })
    : youtubeThumb || "/images/placeholders/archive-placeholder.svg";

  return (
    <article className="group flex flex-col border border-[var(--color-border)] bg-[var(--color-surface)] transition-colors hover:border-[var(--color-border-strong)]">
      <Link
        href={`/work/${project.slug}`}
        className="relative aspect-video w-full overflow-hidden bg-[var(--color-ivory-muted)]"
      >
        <ProjectThumbnail
          src={imageUrl}
          fallbackSrc={youtubeThumb}
          alt={project.coverImage?.alt || project.title}
        />
        {project.youtubeUrl && (
          <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 bg-[var(--color-charcoal)]/85 px-2.5 py-1 text-[11px] font-medium uppercase tracking-wider text-white backdrop-blur-xs">
            <PlayCircle className="h-3.5 w-3.5" aria-hidden="true" />
            Video
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-4 sm:p-6">
        <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px] uppercase tracking-[0.12em] sm:mb-3 sm:text-xs">
          <span className="font-semibold text-[var(--color-heritage-red)]">
            {PROJECT_CATEGORY_LABELS[project.category] || project.category}
          </span>
          {project.projectDate && (
            <time
              dateTime={project.projectDate}
              className="text-[var(--color-charcoal-muted)]"
            >
              {formatDate(project.projectDate)}
            </time>
          )}
        </div>

        <h3 className="font-editorial break-words text-lg font-semibold leading-snug text-[var(--color-charcoal)] group-hover:text-[var(--color-heritage-red)] sm:text-xl">
          <Link href={`/work/${project.slug}`}>{project.title}</Link>
        </h3>

        <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-[var(--color-charcoal-muted)] sm:mt-2.5 sm:line-clamp-3">
          {project.summary}
        </p>

        <div className="mt-4 border-t border-[var(--color-border)] pt-3.5 sm:mt-5 sm:pt-4">
          <Link
            href={`/work/${project.slug}`}
            className="inline-flex items-center text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-charcoal)] transition-colors hover:text-[var(--color-heritage-red)]"
          >
            {project.youtubeUrl ? "Watch Video" : "View Documentation"} &rarr;
          </Link>
        </div>
      </div>
    </article>
  );
}

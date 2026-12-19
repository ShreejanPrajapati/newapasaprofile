import Link from "next/link";
import Image from "next/image";
import { PlayCircle } from "lucide-react";
import type { Project } from "@/types/project";
import { PROJECT_CATEGORY_LABELS } from "@/lib/constants";
import { getImageUrl } from "@/sanity/image";
import { formatDate } from "@/lib/utils";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const imageUrl = getImageUrl(project.coverImage, {
    width: 900,
    height: 600,
  });

  return (
    <article className="group flex flex-col border border-[var(--color-border)] bg-[var(--color-surface)] transition-colors hover:border-[var(--color-border-strong)]">
      <Link
        href={`/work/${project.slug}`}
        className="relative aspect-[3/2] w-full overflow-hidden bg-[var(--color-ivory-muted)]"
      >
        <Image
          src={imageUrl}
          alt={project.coverImage?.alt || project.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
        />
        {project.youtubeUrl && (
          <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 bg-[var(--color-charcoal)]/85 px-2.5 py-1 text-[11px] font-medium uppercase tracking-wider text-white">
            <PlayCircle className="h-3.5 w-3.5" aria-hidden="true" />
            Film
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-6">
        <div className="mb-3 flex items-center justify-between gap-2 text-xs uppercase tracking-[0.12em]">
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

        <h3 className="font-editorial text-xl font-semibold leading-snug text-[var(--color-charcoal)] group-hover:text-[var(--color-heritage-red)]">
          <Link href={`/work/${project.slug}`}>{project.title}</Link>
        </h3>

        <p className="mt-2.5 line-clamp-3 flex-1 text-sm leading-relaxed text-[var(--color-charcoal-muted)]">
          {project.summary}
        </p>

        <div className="mt-5 border-t border-[var(--color-border)] pt-4">
          <Link
            href={`/work/${project.slug}`}
            className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-charcoal)] transition-colors hover:text-[var(--color-heritage-red)]"
          >
            View Documentation &rarr;
          </Link>
        </div>
      </div>
    </article>
  );
}

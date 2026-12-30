import Link from "next/link";
import { Play } from "lucide-react";
import type { Project } from "@/types/project";
import { PROJECT_CATEGORY_LABELS } from "@/lib/constants";
import { getProjectImageSources } from "@/lib/projects";
import { formatDate, formatDuration, formatTitle, textLang } from "@/lib/utils";
import { ProjectThumbnail } from "./ProjectThumbnail";

interface ProjectCardProps {
  project: Project;
  headingLevel?: "h2" | "h3";
  priority?: boolean;
}

export function ProjectCard({
  project,
  headingLevel: Heading = "h2",
  priority = false,
}: ProjectCardProps) {
  const title = formatTitle(project.title);

  return (
    <article className="reveal group relative flex flex-col overflow-hidden rounded-card border border-line bg-field transition-colors hover:border-line-strong">
      <div className="relative aspect-video overflow-hidden bg-timber">
        <ProjectThumbnail
          sources={getProjectImageSources(project)}
          alt=""
          sizes="(min-width: 82rem) 390px, (min-width: 64rem) 31vw, (min-width: 40rem) 48vw, 92vw"
          priority={priority}
          blurDataURL={project.coverImage?.asset?.metadata?.lqip}
        />
        {project.youtubeUrl && (
          <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-control bg-timber px-2.5 py-1 text-meta leading-tight text-ink-invert transition-colors group-hover:bg-brick">
            <Play className="size-3.5 fill-current" aria-hidden="true" />
            <span className="sr-only">Video, </span>
            {formatDuration(project.durationSeconds) || "Video"}
          </span>
        )}
      </div>
      <div className="p-5">
        <Heading lang={textLang(title)} className="text-subhead">
          <Link
            href={`/work/${project.slug}`}
            className="card-link transition-colors group-hover:text-brick"
          >
            {title}
          </Link>
        </Heading>
        <p className="mt-2 text-meta text-ink-soft">
          {[
            PROJECT_CATEGORY_LABELS[project.category] || project.category,
            formatDate(project.projectDate),
          ]
            .filter(Boolean)
            .join(", ")}
        </p>
      </div>
    </article>
  );
}

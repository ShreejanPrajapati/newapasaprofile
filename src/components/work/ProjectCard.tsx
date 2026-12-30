import Link from "next/link";
import type { Project } from "@/types/project";
import { PROJECT_CATEGORY_LABELS } from "@/lib/constants";
import { getProjectImageSources } from "@/lib/projects";
import { cn, formatDate, formatDuration, formatTitle, textLang } from "@/lib/utils";
import { ProjectThumbnail } from "./ProjectThumbnail";

interface ProjectCardProps {
  project: Project;
  size?: "default" | "lead";
  headingLevel?: "h2" | "h3";
  invert?: boolean;
  priority?: boolean;
}

export function ProjectCard({
  project,
  size = "default",
  headingLevel: Heading = "h2",
  invert = false,
  priority = false,
}: ProjectCardProps) {
  const isLead = size === "lead";
  const title = formatTitle(project.title);

  return (
    <article className="reveal group relative">
      <div className="relative aspect-video overflow-hidden bg-timber">
        <ProjectThumbnail
          sources={getProjectImageSources(project)}
          alt=""
          sizes={
            isLead
              ? "(min-width: 82rem) 800px, (min-width: 64rem) 64vw, 100vw"
              : "(min-width: 82rem) 390px, (min-width: 64rem) 31vw, (min-width: 40rem) 48vw, 100vw"
          }
          priority={priority}
          blurDataURL={project.coverImage?.asset?.metadata?.lqip}
        />
        {project.youtubeUrl && (
          <span className="absolute bottom-0 right-0 bg-timber px-2.5 py-1 text-meta leading-tight text-ink-invert transition-colors group-hover:bg-brick">
            <span className="sr-only">Video, </span>
            {formatDuration(project.durationSeconds) || "Video"}
          </span>
        )}
      </div>
      <Heading
        lang={textLang(title)}
        className={cn(
          "mt-5",
          isLead ? "text-heading" : "text-subhead"
        )}
      >
        <Link
          href={`/work/${project.slug}`}
          className="card-link decoration-1 underline-offset-[0.2em] group-hover:underline"
        >
          {title}
        </Link>
      </Heading>
      <p
        className={cn(
          "mt-1.5 text-meta",
          invert ? "text-ink-invert-soft" : "text-ink-soft"
        )}
      >
        {[
          PROJECT_CATEGORY_LABELS[project.category] || project.category,
          formatDate(project.projectDate),
        ]
          .filter(Boolean)
          .join(", ")}
      </p>
    </article>
  );
}

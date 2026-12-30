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
    <article className="group relative">
      <div className="relative aspect-video overflow-hidden bg-haku">
        <ProjectThumbnail
          sources={getProjectImageSources(project)}
          alt=""
          sizes={
            isLead
              ? "(min-width: 88rem) 860px, (min-width: 64rem) 64vw, 100vw"
              : "(min-width: 88rem) 420px, (min-width: 64rem) 31vw, (min-width: 40rem) 48vw, 100vw"
          }
          priority={priority}
          blurDataURL={project.coverImage?.asset?.metadata?.lqip}
        />
        {project.youtubeUrl && (
          <span className="absolute bottom-0 right-0 bg-haku px-2.5 py-1 text-[0.9375rem] font-semibold leading-tight text-white transition-colors group-hover:bg-red">
            <span aria-hidden="true">▶ </span>
            <span className="sr-only">Video, </span>
            {formatDuration(project.durationSeconds) || "Video"}
          </span>
        )}
      </div>
      <Heading
        lang={textLang(title)}
        className={cn(
          "mt-4 leading-tight",
          isLead ? "text-heading" : "text-xl"
        )}
      >
        <Link
          href={`/work/${project.slug}`}
          className="card-link underline-offset-4 group-hover:underline"
        >
          {title}
        </Link>
      </Heading>
      <p
        className={cn(
          "mt-1.5 text-[0.9375rem]",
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

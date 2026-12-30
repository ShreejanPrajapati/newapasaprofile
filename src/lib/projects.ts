import { getImageUrl } from "@/sanity/image";
import type { Project } from "@/types/project";
import { getYouTubeThumbnailUrl } from "./utils";

const PLACEHOLDER = "/images/placeholders/archive-placeholder.svg";

/** 16:9 cover candidates for a project, best first. */
export function getProjectImageSources(project: Project): string[] {
  const cover = project.coverImage?.asset
    ? getImageUrl(project.coverImage, { width: 1600, height: 900 })
    : null;

  return [
    ...new Set([
      cover,
      getYouTubeThumbnailUrl(project.youtubeUrl, "maxresdefault"),
      getYouTubeThumbnailUrl(project.youtubeUrl, "hqdefault"),
      PLACEHOLDER,
    ]),
  ].filter((source): source is string => Boolean(source));
}

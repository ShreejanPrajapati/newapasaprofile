"use client";

import { useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";
import { extractYouTubeId } from "@/lib/utils";
import { ProjectThumbnail } from "./ProjectThumbnail";

interface VideoEmbedProps {
  url: string;
  title?: string;
  caption?: string;
  /** Stills for the poster, best first. Defaults to YouTube's own. */
  posters?: string[];
  priority?: boolean;
}

/** Shows a still and loads the YouTube player only when someone presses play. */
export function VideoEmbed({
  url,
  title = "Documentary film",
  caption,
  posters,
  priority = false,
}: VideoEmbedProps) {
  const [playing, setPlaying] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const videoId = extractYouTubeId(url);

  useEffect(() => {
    if (playing) iframeRef.current?.focus();
  }, [playing]);

  if (!videoId) {
    return (
      <p>
        <a href={url} target="_blank" rel="noopener noreferrer" className="link">
          Watch the video
        </a>
      </p>
    );
  }

  return (
    <figure>
      <div className="on-dark relative aspect-video overflow-hidden bg-timber">
        {playing ? (
          <iframe
            ref={iframeRef}
            src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="absolute inset-0 size-full"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={`Play video: ${title}`}
            className="group absolute inset-0 size-full after:absolute after:inset-2 after:rounded-control after:border-2 after:border-transparent focus-visible:outline-none focus-visible:after:border-paper focus-visible:after:shadow-[0_0_0_2px_var(--color-timber)]"
          >
            <ProjectThumbnail
              sources={
                posters ?? [
                  `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`,
                  `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
                ]
              }
              alt=""
              sizes="(min-width: 68rem) 992px, 100vw"
              priority={priority}
            />
            <span className="absolute bottom-4 left-4 flex min-h-12 items-center gap-2.5 rounded-control bg-brick px-5 text-lg font-medium text-paper transition-colors group-hover:bg-brick-dark sm:bottom-6 sm:left-6 sm:min-h-14 sm:px-7">
              <Play className="size-5 fill-current" aria-hidden="true" />
              Play
            </span>
          </button>
        )}
      </div>
      {caption && (
        <figcaption className="mt-3 text-meta text-ink-soft">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

import { extractYouTubeId } from "@/lib/utils";

interface VideoEmbedProps {
  url: string;
  title?: string;
  caption?: string;
}

export function VideoEmbed({ url, title = "Documentary film", caption }: VideoEmbedProps) {
  const videoId = extractYouTubeId(url);

  if (!videoId) {
    return (
      <div className="border border-[var(--color-border)] bg-[var(--color-ivory-muted)] p-6 text-sm text-[var(--color-charcoal-muted)]">
        Video reference:{" "}
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[var(--color-heritage-red)] underline underline-offset-4"
        >
          {url}
        </a>
      </div>
    );
  }

  return (
    <figure className="my-8">
      <div className="aspect-video w-full overflow-hidden border border-[var(--color-border)] bg-black">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${videoId}`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          loading="lazy"
          className="h-full w-full"
        />
      </div>
      {caption && (
        <figcaption className="mt-2.5 text-xs text-[var(--color-charcoal-muted)]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

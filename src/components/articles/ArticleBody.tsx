import Image from "next/image";
import { PortableText, type PortableTextComponents } from "@portabletext/react";
import type { PortableTextBlock } from "@portabletext/types";
import { ExternalLink } from "lucide-react";
import { getImageUrl } from "@/sanity/image";
import { slugify } from "@/lib/utils";
import { VideoEmbed } from "../work/VideoEmbed";
import type { SanityImage } from "@/types/sanity";

function isSafeHref(href?: string): boolean {
  if (!href) return false;
  if (href.startsWith("/") || href.startsWith("#")) return true;
  try {
    const parsed = new URL(href);
    return ["http:", "https:", "mailto:"].includes(parsed.protocol);
  } catch {
    return false;
  }
}

function getHeadingText(children: React.ReactNode): string {
  if (typeof children === "string") return children;
  if (Array.isArray(children)) {
    return children.map((c) => (typeof c === "string" ? c : "")).join(" ");
  }
  return "";
}

const portableTextComponents: PortableTextComponents = {
  block: {
    h1: ({ children }) => (
      <h2 className="font-editorial text-3xl font-semibold tracking-tight text-[var(--color-charcoal)] mt-10 mb-4">
        {children}
      </h2>
    ),
    h2: ({ children }) => {
      const id = slugify(getHeadingText(children));
      return (
        <h2 id={id || undefined} className="scroll-mt-24">
          {children}
        </h2>
      );
    },
    h3: ({ children }) => {
      const id = slugify(getHeadingText(children));
      return (
        <h3 id={id || undefined} className="scroll-mt-24">
          {children}
        </h3>
      );
    },
    blockquote: ({ children }) => <blockquote>{children}</blockquote>,
  },
  marks: {
    link: ({ value, children }) => {
      const href = value?.href as string | undefined;
      if (!isSafeHref(href)) {
        return <span>{children}</span>;
      }
      const openInNewTab = value?.openInNewTab !== false && !href?.startsWith("/") && !href?.startsWith("#");
      return (
        <a
          href={href}
          target={openInNewTab ? "_blank" : undefined}
          rel={openInNewTab ? "noopener noreferrer" : undefined}
        >
          {children}
        </a>
      );
    },
  },
  types: {
    image: ({ value }) => {
      const img = value as SanityImage;
      if (!img?.asset) return null;
      return (
        <figure className="my-10">
          <div className="relative aspect-[16/10] w-full overflow-hidden border border-[var(--color-border)] bg-[var(--color-ivory-muted)]">
            <Image
              src={getImageUrl(img, { width: 1200 })}
              alt={img.alt || "Cultural documentation photograph"}
              fill
              sizes="(max-width: 768px) 100vw, 768px"
              className="object-cover"
            />
          </div>
          {(img.caption || img.credit) && (
            <figcaption className="mt-2.5 flex flex-wrap justify-between gap-2 font-sans text-xs text-[var(--color-charcoal-muted)]">
              <span>{img.caption}</span>
              {img.credit && <span className="italic">Credit: {img.credit}</span>}
            </figcaption>
          )}
        </figure>
      );
    },
    youtubeEmbed: ({ value }) => {
      if (!value?.url) return null;
      return (
        <VideoEmbed
          url={value.url}
          caption={value.caption}
          title={value.caption || "Embedded documentary video"}
        />
      );
    },
    referenceLink: ({ value }) => {
      if (!value?.url || !isSafeHref(value.url)) return null;
      return (
        <div className="my-6 border-l-2 border-[var(--color-muted-gold)] bg-[var(--color-ivory-muted)] px-5 py-4 font-sans">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-charcoal-muted)]">
            {value.source || "Archival Reference"}
          </p>
          <a
            href={value.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-1 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-heritage-red)] hover:underline"
          >
            <span>{value.title}</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      );
    },
    callout: ({ value }) => {
      const borderColor =
        value?.tone === "context"
          ? "border-[var(--color-muted-gold)]"
          : value?.tone === "note"
            ? "border-[var(--color-border-strong)]"
            : "border-[var(--color-heritage-red)]";

      return (
        <aside
          className={`my-8 border-l-4 ${borderColor} bg-[var(--color-ivory-muted)] px-6 py-5 font-sans`}
        >
          {value?.title && (
            <p className="mb-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-heritage-red)]">
              {value.title}
            </p>
          )}
          <p className="text-sm leading-relaxed text-[var(--color-charcoal)]">
            {value?.content}
          </p>
        </aside>
      );
    },
  },
};

interface ArticleBodyProps {
  body?: PortableTextBlock[];
}

export function ArticleBody({ body }: ArticleBodyProps) {
  if (!body || body.length === 0) {
    return null;
  }

  return (
    <div className="editorial-prose">
      <PortableText value={body} components={portableTextComponents} />
    </div>
  );
}

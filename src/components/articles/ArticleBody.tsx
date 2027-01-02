import { PortableText, type PortableTextComponents } from "@portabletext/react";
import type { PortableTextBlock } from "@portabletext/types";
import { extractHeadings } from "@/lib/headings";
import { cn } from "@/lib/utils";
import type { SanityImage } from "@/types/sanity";
import { Caption, CmsImage } from "../shared/CmsImage";
import { VideoEmbed } from "../work/VideoEmbed";

function isSafeHref(href?: string): href is string {
  if (!href) return false;
  if (/^(\/(?!\/)|#)/.test(href)) return true;
  try {
    return ["http:", "https:", "mailto:", "tel:"].includes(
      new URL(href).protocol
    );
  } catch {
    return false;
  }
}

function createComponents(headingIds: Map<string, string>): PortableTextComponents {
  return {
    block: {
      h1: ({ children }) => <h2>{children}</h2>,
      h2: ({ children, value }) => (
        <h2 id={headingIds.get(value._key ?? "")}>{children}</h2>
      ),
      h3: ({ children, value }) => (
        <h3 id={headingIds.get(value._key ?? "")}>{children}</h3>
      ),
    },
    marks: {
      link: ({ value, children }) => {
        const href = value?.href as string | undefined;
        if (!isSafeHref(href)) return <>{children}</>;
        const newTab = /^https?:/.test(href) && value?.openInNewTab !== false;
        return (
          <a
            href={href}
            target={newTab ? "_blank" : undefined}
            rel={newTab ? "noopener noreferrer" : undefined}
          >
            {children}
          </a>
        );
      },
    },
    types: {
      image: ({ value }) => {
        const image = value as SanityImage;
        if (!image?.asset) return null;
        return (
          <figure>
            <CmsImage
              image={image}
              fallbackAlt=""
              width={1400}
              sizes="(min-width: 48rem) 680px, 92vw"
              className="unveil h-auto max-h-[85vh] w-full object-contain object-left"
            />
            <Caption
              image={image}
              className="mt-3 font-sans text-meta text-ink-soft"
            />
          </figure>
        );
      },
      youtubeEmbed: ({ value }) =>
        value?.url && isSafeHref(value.url) ? (
          <VideoEmbed
            url={value.url}
            caption={value.caption}
            title={value.caption || "Embedded film"}
          />
        ) : null,
      referenceLink: ({ value }) =>
        isSafeHref(value?.url) ? (
          <p className="border-y border-line py-4 font-sans text-base">
            {value.source && (
              <span className="block text-ink-soft">{value.source}</span>
            )}
            <a href={value.url} target="_blank" rel="noopener noreferrer">
              {value.title || value.url}
            </a>
          </p>
        ) : null,
      callout: ({ value }) => (
        <aside
          className={cn(
            "bg-parchment px-6 py-5 font-sans text-base",
            value?.tone !== "note" &&
              value?.tone !== "context" &&
              "border-t-2 border-brick"
          )}
        >
          {value?.title && <p className="font-medium">{value.title}</p>}
          <p>{value?.content}</p>
        </aside>
      ),
    },
  };
}

export function ArticleBody({ body }: { body?: PortableTextBlock[] }) {
  if (!body || body.length === 0) return null;

  const headingIds = new Map(extractHeadings(body).map((h) => [h.key, h.id]));
  return (
    <div className="prose">
      <PortableText value={body} components={createComponents(headingIds)} />
    </div>
  );
}

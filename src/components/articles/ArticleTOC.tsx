import type { PortableTextBlock } from "@portabletext/types";
import { slugify } from "@/lib/utils";

interface TocItem {
  id: string;
  text: string;
  level: "h2" | "h3";
}

function extractHeadings(blocks?: PortableTextBlock[]): TocItem[] {
  if (!blocks) return [];
  const items: TocItem[] = [];

  for (const block of blocks) {
    if (
      block._type === "block" &&
      (block.style === "h2" || block.style === "h3") &&
      Array.isArray(block.children)
    ) {
      const text = block.children
        .map((c) => ("text" in c && typeof c.text === "string" ? c.text : ""))
        .join("")
        .trim();
      if (text) {
        items.push({
          id: slugify(text),
          text,
          level: block.style,
        });
      }
    }
  }
  return items;
}

export function ArticleTOC({ body }: { body?: PortableTextBlock[] }) {
  const headings = extractHeadings(body);
  if (headings.length < 2) return null;

  return (
    <nav
      aria-label="Table of contents"
      className="border border-[var(--color-border)] bg-[var(--color-surface)] p-5"
    >
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-heritage-red)]">
        In This Article
      </p>
      <ol className="space-y-2 text-sm">
        {headings.map((item, idx) => (
          <li
            key={`${item.id}-${idx}`}
            className={item.level === "h3" ? "pl-4" : ""}
          >
            <a
              href={`#${item.id}`}
              className="text-[var(--color-charcoal-muted)] transition-colors hover:text-[var(--color-heritage-red)]"
            >
              {item.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

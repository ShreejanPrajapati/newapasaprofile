import type { PortableTextBlock } from "@portabletext/types";
import { slugify } from "./utils";

export interface Heading {
  key: string;
  id: string;
  text: string;
  level: "h2" | "h3";
}

export function getBlockText(block: PortableTextBlock): string {
  return (block.children ?? [])
    .map((child) =>
      "text" in child && typeof child.text === "string" ? child.text : ""
    )
    .join("")
    .trim();
}

/**
 * The single source of heading anchors: the article body and its table of
 * contents both read from here, so a link always has a target. Repeated
 * headings get a numbered suffix.
 */
export function extractHeadings(blocks?: PortableTextBlock[]): Heading[] {
  const used = new Map<string, number>();

  return (blocks ?? []).flatMap((block) => {
    if (block._type !== "block") return [];
    if (block.style !== "h2" && block.style !== "h3") return [];
    const text = getBlockText(block);
    if (!text) return [];

    const base = slugify(text) || "section";
    const seen = used.get(base) ?? 0;
    used.set(base, seen + 1);

    return [
      {
        key: block._key ?? text,
        id: seen ? `${base}-${seen + 1}` : base,
        text,
        level: block.style,
      },
    ];
  });
}

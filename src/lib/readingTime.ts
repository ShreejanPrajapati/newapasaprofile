import type { PortableTextBlock } from "@portabletext/types";

function extractTextFromBlocks(blocks?: PortableTextBlock[]): string {
  if (!blocks || !Array.isArray(blocks)) return "";

  return blocks
    .map((block) => {
      if (block._type !== "block" || !Array.isArray(block.children)) {
        return "";
      }
      return block.children
        .map((child) => ("text" in child && typeof child.text === "string" ? child.text : ""))
        .join(" ");
    })
    .join(" ");
}

export function calculateReadingTime(
  blocks?: PortableTextBlock[],
  wordsPerMinute = 200
): number {
  const text = extractTextFromBlocks(blocks);
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  if (words === 0) return 1;
  return Math.max(1, Math.ceil(words / wordsPerMinute));
}

export function formatReadingTime(minutes: number): string {
  return `${minutes} min read`;
}

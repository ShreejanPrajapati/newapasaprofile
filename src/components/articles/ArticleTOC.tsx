import type { PortableTextBlock } from "@portabletext/types";
import { extractHeadings } from "@/lib/headings";
import { cn, textLang } from "@/lib/utils";

export function ArticleTOC({ body }: { body?: PortableTextBlock[] }) {
  const headings = extractHeadings(body);
  if (headings.length < 2) return null;

  return (
    <nav aria-labelledby="toc-heading">
      <h2 id="toc-heading" className="text-lg tracking-normal">
        In this article
      </h2>
      <ol className="mt-2 border-t border-line pt-2">
        {headings.map((heading) => (
          <li
            key={heading.key}
            className={cn(heading.level === "h3" && "pl-4 text-ink-soft")}
          >
            <a
              href={`#${heading.id}`}
              lang={textLang(heading.text)}
              className="block py-1 leading-snug underline-offset-4 hover:text-red hover:underline"
            >
              {heading.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

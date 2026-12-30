import type { ReactNode } from "react";
import { Container } from "../layout/Container";
import { textLang } from "@/lib/utils";

interface PageHeaderProps {
  title: string;
  intro?: string;
  children?: ReactNode;
}

/** Opening of every top-level page, centred like the title page of a book. */
export function PageHeader({ title, intro, children }: PageHeaderProps) {
  return (
    <header>
      <Container className="pb-12 pt-14 text-center sm:pb-16 sm:pt-20">
        <h1
          lang={textLang(title)}
          className="mx-auto max-w-[20ch] text-display"
        >
          {title}
        </h1>
        {intro && (
          <p className="mx-auto mt-5 max-w-[56ch] text-balance text-lede text-ink-soft">
            {intro}
          </p>
        )}
        {children}
      </Container>
    </header>
  );
}

import type { ReactNode } from "react";
import { Container } from "../layout/Container";
import { textLang } from "@/lib/utils";

interface PageHeaderProps {
  title: string;
  intro?: string;
  children?: ReactNode;
}

/** Black opening band shared by every top-level page. */
export function PageHeader({ title, intro, children }: PageHeaderProps) {
  return (
    <header className="on-dark patasi-edge bg-haku text-ink-invert">
      <Container className="grid gap-x-12 gap-y-6 pb-12 pt-16 sm:pb-16 sm:pt-24 lg:grid-cols-12 lg:items-end">
        <h1
          lang={textLang(title)}
          className="type-display text-display lg:col-span-7"
        >
          {title}
        </h1>
        {intro && (
          <p className="max-w-[52ch] text-lede text-ink-invert-soft lg:col-span-5">
            {intro}
          </p>
        )}
        {children}
      </Container>
    </header>
  );
}

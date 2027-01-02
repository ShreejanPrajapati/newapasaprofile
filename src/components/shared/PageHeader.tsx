import { Container } from "../layout/Container";
import { textLang } from "@/lib/utils";
import type { Still } from "@/data/stills";
import { StillImage } from "./StillImage";

interface PageHeaderProps {
  title: string;
  intro?: string;
  /** Wide picture behind the title. Without one the header is plain. */
  still?: Still;
}

export function PageHeader({ title, intro, still }: PageHeaderProps) {
  const text = (
    <>
      <h1 lang={textLang(title)} className="max-w-[20ch] text-display">
        {title}
      </h1>
      {intro && (
        <p
          className={`mt-4 max-w-[56ch] text-lede ${still ? "text-ink-invert" : "text-ink-soft"}`}
        >
          {intro}
        </p>
      )}
    </>
  );

  if (!still) {
    return (
      <header className="bg-parchment">
        <Container className="py-14 sm:py-20">{text}</Container>
      </header>
    );
  }

  return (
    <header className="on-dark relative isolate flex min-h-80 items-end overflow-hidden bg-timber text-ink-invert sm:min-h-[27rem]">
      <div className="banner-photo absolute inset-0 -z-20">
        <StillImage still={still} sizes="100vw" priority />
      </div>
      <div className="photo-shade absolute inset-0 -z-10" />
      <Container className="pb-10 pt-24 sm:pb-14">{text}</Container>
    </header>
  );
}

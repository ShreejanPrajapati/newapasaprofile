import type { HomepageData } from "@/types/global";
import { SITE_DESCRIPTION, SITE_TAGLINE } from "@/lib/constants";
import { textLang } from "@/lib/utils";
import { Container } from "../layout/Container";
import { ButtonLink } from "../shared/ButtonLink";
import Link from "next/link";
import { Caption, CmsImage } from "../shared/CmsImage";

export function Hero({ data }: { data?: HomepageData | null }) {
  const heading =
    data?.heroHeading ||
    "Preserving the Living Heritage of the Kathmandu Valley";

  return (
    <section>
      <Container className="pb-section pt-14 text-center sm:pt-20">
        <h1
          lang={textLang(heading)}
          className="mx-auto max-w-[19ch] text-display"
        >
          {heading}
        </h1>
        <p className="mx-auto mt-5 max-w-[40ch] text-balance font-serif text-subhead">
          {data?.heroSubheading || SITE_TAGLINE}
        </p>
        <p className="mx-auto mt-4 max-w-[60ch] text-balance text-ink-soft">
          {data?.heroDescription || SITE_DESCRIPTION}
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
          <ButtonLink href="/work">Watch our films</ButtonLink>
          <Link href="/articles" className="link">
            Read articles
          </Link>
        </div>
        {data?.heroImage?.asset && (
          <figure className="mx-auto mt-14 max-w-film sm:mt-16">
            <div className="window">
              <CmsImage
                image={data.heroImage}
                fallbackAlt=""
                width={1800}
                sizes="(min-width: 68rem) 1088px, 92vw"
                priority
                className="h-auto w-full"
              />
            </div>
            <Caption image={data.heroImage} />
          </figure>
        )}
      </Container>
    </section>
  );
}

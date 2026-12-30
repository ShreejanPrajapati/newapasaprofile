import type { HomepageData } from "@/types/global";
import { SITE_DESCRIPTION, SITE_TAGLINE } from "@/lib/constants";
import { textLang } from "@/lib/utils";
import { Container } from "../layout/Container";
import { ButtonLink } from "../shared/ButtonLink";
import { Caption, CmsImage } from "../shared/CmsImage";

export function Hero({ data }: { data?: HomepageData | null }) {
  const heading =
    data?.heroHeading ||
    "Preserving the Living Heritage of the Kathmandu Valley";

  return (
    <section className="on-dark patasi-edge bg-haku text-ink-invert">
      <Container className="pb-14 pt-12 sm:pb-20 sm:pt-20">
        <h1
          lang={textLang(heading)}
          className="type-display max-w-[17ch] text-display"
        >
          {heading}
        </h1>
        <div className="mt-10 grid gap-x-12 gap-y-10 sm:mt-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-xl font-semibold">
              {data?.heroSubheading || SITE_TAGLINE}
            </p>
            <p className="mt-3 max-w-[52ch] text-lg leading-relaxed text-ink-invert-soft">
              {data?.heroDescription || SITE_DESCRIPTION}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/work">Watch our films</ButtonLink>
              <ButtonLink href="/articles" variant="outlineInvert">
                Read articles
              </ButtonLink>
            </div>
          </div>
          {data?.heroImage?.asset && (
            <figure className="lg:col-span-8">
              <CmsImage
                image={data.heroImage}
                fallbackAlt=""
                width={1600}
                sizes="(min-width: 88rem) 840px, (min-width: 64rem) 62vw, 92vw"
                priority
                className="h-auto w-full"
              />
              <Caption
                image={data.heroImage}
                className="mt-3 text-sm text-ink-invert-soft"
              />
            </figure>
          )}
        </div>
      </Container>
    </section>
  );
}

import type { HomepageData } from "@/types/global";
import { STILLS } from "@/data/stills";
import { SITE_DESCRIPTION, SITE_TAGLINE } from "@/lib/constants";
import { textLang } from "@/lib/utils";
import { Container } from "../layout/Container";
import { ButtonLink } from "../shared/ButtonLink";
import { CmsImage } from "../shared/CmsImage";
import { StillImage } from "../shared/StillImage";
import { Lamplight } from "./Lamplight";

export function Hero({ data }: { data?: HomepageData | null }) {
  const heading =
    data?.heroHeading ||
    "Preserving the Living Heritage of the Kathmandu Valley";

  const ownPhoto = Boolean(data?.heroBackground?.asset);

  return (
    <section className="on-dark relative isolate flex min-h-[34rem] items-center overflow-hidden bg-timber text-ink-invert lg:min-h-[min(44rem,calc(100svh-5rem))]">
      <div className="banner-photo banner-settle absolute inset-0 -z-20">
        {ownPhoto ? (
          <CmsImage
            image={data?.heroBackground}
            fallbackAlt=""
            width={2000}
            ratio={16 / 9}
            sizes="100vw"
            priority
            className="absolute inset-0 size-full object-cover"
          />
        ) : (
          <StillImage still={STILLS.flame} sizes="100vw" priority />
        )}
      </div>
      <div className="photo-shade absolute inset-0 -z-10" />
      {/* Only for the film still, which has a flame in it. */}
      {!ownPhoto && <Lamplight />}
      <Container className="hero-rise py-16 sm:py-20">
        <p className="font-medium">{data?.heroSubheading || SITE_TAGLINE}</p>
        <h1
          lang={textLang(heading)}
          className="mt-4 max-w-[17ch] text-display"
        >
          {heading}
        </h1>
        <p className="mt-5 max-w-[54ch] text-lede">
          {data?.heroDescription || SITE_DESCRIPTION}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href="/work">Watch our films</ButtonLink>
          <ButtonLink href="/articles" variant="outlineInvert">
            Read articles
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}

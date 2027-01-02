import type { HomepageData } from "@/types/global";
import { cn } from "@/lib/utils";
import { Container } from "../layout/Container";
import { ButtonLink } from "../shared/ButtonLink";
import { Caption, CmsImage } from "../shared/CmsImage";

export function Introduction({ data }: { data?: HomepageData | null }) {
  const hasImage = Boolean(data?.heroImage?.asset);

  return (
    <section className="py-section">
      <Container className="grid items-center gap-x-12 gap-y-10 lg:grid-cols-2">
        <div className={cn(!hasImage && "lg:col-span-2")}>
          <h2 className="max-w-[22ch] text-title">
            {data?.introHeading ||
              "An Independent Cultural Archive & Editorial Platform"}
          </h2>
          <p className="mt-5 max-w-[58ch] text-lede text-ink-soft">
            {data?.introBody ||
              "Newa Pasa documents the architectural heritage, seasonal jatras, oral histories, culinary traditions, and living communities of the Newa people through long-form research and documentary filmmaking."}
          </p>
          <ButtonLink href="/about" variant="outline" className="mt-7">
            About Newa Pasa
          </ButtonLink>
        </div>
        {hasImage && (
          <figure>
            <CmsImage
              image={data?.heroImage}
              fallbackAlt=""
              width={1200}
              sizes="(min-width: 82rem) 584px, (min-width: 64rem) 46vw, 92vw"
              className="unveil h-auto w-full rounded-card"
            />
            <Caption image={data?.heroImage} />
          </figure>
        )}
      </Container>
    </section>
  );
}

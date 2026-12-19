import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { HomepageData } from "@/types/global";
import { getImageUrl } from "@/sanity/image";
import { Container } from "../layout/Container";
import { SITE_DESCRIPTION, SITE_TAGLINE } from "@/lib/constants";

interface HeroProps {
  data?: HomepageData | null;
}

export function Hero({ data }: HeroProps) {
  const eyebrow = data?.heroSubheading || SITE_TAGLINE;
  const heading =
    data?.heroHeading ||
    "Preserving the Living Heritage of the Kathmandu Valley";
  const description = data?.heroDescription || SITE_DESCRIPTION;
  const imageUrl = getImageUrl(data?.heroImage, { width: 1400, height: 960 });

  return (
    <section className="border-b border-[var(--color-border)] py-12 sm:py-16 lg:py-20">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-6 lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-heritage-red)]">
              {eyebrow}
            </p>
            <h1 className="font-editorial text-4xl font-semibold leading-[1.12] tracking-tight text-[var(--color-charcoal)] sm:text-5xl lg:text-[3.25rem]">
              {heading}
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-[var(--color-charcoal-muted)] sm:text-lg">
              {description}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/articles"
                className="inline-flex items-center gap-2 bg-[var(--color-heritage-red)] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[var(--color-heritage-red-hover)]"
              >
                <span>Explore Articles</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/work"
                className="inline-flex items-center gap-2 border border-[var(--color-border-strong)] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-charcoal)] transition-colors hover:border-[var(--color-heritage-red)] hover:text-[var(--color-heritage-red)]"
              >
                <span>View Documentaries</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <figure>
              <div className="relative aspect-[4/3] w-full overflow-hidden border border-[var(--color-border)] bg-[var(--color-ivory-muted)]">
                <Image
                  src={imageUrl}
                  alt={
                    data?.heroImage?.alt ||
                    "Newa Pasa cultural documentary archive"
                  }
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              {(data?.heroImage?.caption || data?.heroImage?.credit) && (
                <figcaption className="mt-2.5 flex flex-wrap justify-between gap-2 text-xs text-[var(--color-charcoal-muted)]">
                  <span>{data.heroImage.caption}</span>
                  {data.heroImage.credit && (
                    <span className="italic">
                      Photo: {data.heroImage.credit}
                    </span>
                  )}
                </figcaption>
              )}
            </figure>
          </div>
        </div>
      </Container>
    </section>
  );
}

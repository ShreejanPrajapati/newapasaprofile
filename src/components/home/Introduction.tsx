import Link from "next/link";
import type { HomepageData } from "@/types/global";
import { Container } from "../layout/Container";

interface IntroductionProps {
  data?: HomepageData | null;
}

export function Introduction({ data }: IntroductionProps) {
  const heading =
    data?.introHeading || "An Independent Cultural Archive & Editorial Platform";
  const body =
    data?.introBody ||
    "Newa Pasa documents the architectural heritage, seasonal jatras, oral histories, culinary traditions, and living communities of the Newa people through long-form research and documentary filmmaking.";

  return (
    <section className="border-b border-[var(--color-border)] bg-[var(--color-ivory-muted)] py-16 sm:py-20">
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-heritage-red)]">
              About The Initiative
            </p>
            <h2 className="mt-2 font-editorial text-2xl font-semibold leading-snug text-[var(--color-charcoal)] sm:text-3xl">
              {heading}
            </h2>
          </div>

          <div className="space-y-5 lg:col-span-8">
            <p className="font-editorial text-lg leading-relaxed text-[var(--color-charcoal)] sm:text-xl">
              {body}
            </p>
            <div>
              <Link
                href="/about"
                className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-heritage-red)] underline underline-offset-4 hover:text-[var(--color-heritage-red-hover)]"
              >
                Read Our Story &amp; Methodology &rarr;
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

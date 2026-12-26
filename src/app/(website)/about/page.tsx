import type { Metadata } from "next";
import { getAboutPage } from "@/sanity/queries";
import { buildMetadata } from "@/lib/metadata";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { ArticleBody } from "@/components/articles/ArticleBody";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildBreadcrumbJsonLd, parseStructuredData } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const about = await getAboutPage();
  return buildMetadata({
    title: about?.heroTitle || "About Newa Pasa",
    description:
      about?.heroSubtitle ||
      "Our story, mission, vision, documentation approach, and values in preserving Newa heritage and cultural memory.",
    pathname: "/about",
    seo: about?.seo,
    isIndexable: about?.isIndexable,
  });
}

export default async function AboutPage() {
  const about = await getAboutPage();

  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
  ];

  const customJsonLd = parseStructuredData(about?.seo?.structuredData);

  return (
    <Container className="py-12 sm:py-16">
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      {customJsonLd && <JsonLd data={customJsonLd} />}
      <Breadcrumbs items={breadcrumbs} />

      <header className="max-w-3xl space-y-4 border-b border-[var(--color-border)] pb-10">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-heritage-red)]">
          About The Initiative
        </p>
        <h1 className="font-editorial text-4xl font-semibold tracking-tight text-[var(--color-charcoal)] sm:text-5xl">
          {about?.heroTitle || "About Newa Pasa"}
        </h1>
        <p className="font-editorial text-xl leading-relaxed text-[var(--color-charcoal-muted)]">
          {about?.heroSubtitle ||
            "An independent cultural media and documentation initiative dedicated to preserving and promoting Newa heritage."}
        </p>
      </header>

      <div className="mt-12 grid gap-12 lg:grid-cols-12">
        <div className="space-y-12 lg:col-span-8">
          <section className="space-y-4">
            <h2 className="font-editorial text-2xl font-semibold text-[var(--color-charcoal)] sm:text-3xl">
              {about?.storyHeading || "Our Story"}
            </h2>
            {about?.ourStory && about.ourStory.length > 0 ? (
              <ArticleBody body={about.ourStory} />
            ) : (
              <p className="editorial-prose">
                Newa Pasa was established to document the living heritage of the
                Kathmandu Valley — its architecture, festivals, language,
                culinary traditions, and community histories — with editorial
                rigor and visual sensitivity. Edit this story in Sanity Studio
                under Website Management &rarr; About Page.
              </p>
            )}
          </section>

          {about?.whatWeDo && about.whatWeDo.length > 0 && (
            <section className="space-y-6 border-t border-[var(--color-border)] pt-10">
              <h2 className="font-editorial text-2xl font-semibold text-[var(--color-charcoal)] sm:text-3xl">
                What We Do
              </h2>
              <div className="grid gap-6 sm:grid-cols-2">
                {about.whatWeDo.map((item, idx) => (
                  <div
                    key={idx}
                    className="border border-[var(--color-border)] bg-[var(--color-surface)] p-6"
                  >
                    <h3 className="font-editorial text-xl font-semibold text-[var(--color-charcoal)]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--color-charcoal-muted)]">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {about?.approach && about.approach.length > 0 && (
            <section className="space-y-4 border-t border-[var(--color-border)] pt-10">
              <h2 className="font-editorial text-2xl font-semibold text-[var(--color-charcoal)] sm:text-3xl">
                Our Documentation Approach
              </h2>
              <ArticleBody body={about.approach} />
            </section>
          )}
        </div>

        <aside className="space-y-6 lg:col-span-4">
          <div className="border border-[var(--color-border)] bg-[var(--color-ivory-muted)] p-6 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-heritage-red)]">
              Mission
            </p>
            <p className="text-sm leading-relaxed text-[var(--color-charcoal)]">
              {about?.mission ||
                "To research, document, and archive Newa cultural practices, oral histories, and heritage spaces for present and future generations."}
            </p>
          </div>

          <div className="border border-[var(--color-border)] bg-[var(--color-surface)] p-6 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-heritage-red)]">
              Vision
            </p>
            <p className="text-sm leading-relaxed text-[var(--color-charcoal)]">
              {about?.vision ||
                "A living, accessible digital archive where Newa heritage is understood, respected, and carried forward across generations."}
            </p>
          </div>

          {about?.values && about.values.length > 0 && (
            <div className="border border-[var(--color-border)] bg-[var(--color-surface)] p-6 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-heritage-red)]">
                Our Values
              </p>
              <ul className="space-y-4 divide-y divide-[var(--color-border)]">
                {about.values.map((val, idx) => (
                  <li key={idx} className={idx > 0 ? "pt-4" : ""}>
                    <h3 className="font-editorial text-lg font-semibold text-[var(--color-charcoal)]">
                      {val.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--color-charcoal-muted)]">
                      {val.description}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>
    </Container>
  );
}

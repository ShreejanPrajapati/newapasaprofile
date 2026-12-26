import type { Metadata } from "next";
import {
  getArticles,
  getCollaborations,
  getHomepage,
  getProjects,
  getSiteSettings,
} from "@/sanity/queries";
import { buildMetadata } from "@/lib/metadata";
import { SITE_DESCRIPTION, SITE_NAME, SITE_TAGLINE } from "@/lib/constants";
import { Hero } from "@/components/home/Hero";
import { Introduction } from "@/components/home/Introduction";
import { FeaturedWork } from "@/components/home/FeaturedWork";
import { LatestArticles } from "@/components/home/LatestArticles";
import { CollaborationSection } from "@/components/home/CollaborationSection";
import { Container } from "@/components/layout/Container";
import { SocialLinks } from "@/components/shared/SocialLinks";
import { JsonLd } from "@/components/seo/JsonLd";
import { parseStructuredData } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const [settings, homepage] = await Promise.all([
    getSiteSettings(),
    getHomepage(),
  ]);
  return buildMetadata({
    title:
      settings?.defaultSeoTitle || `${SITE_NAME} | ${SITE_TAGLINE}`,
    description: settings?.defaultSeoDescription || SITE_DESCRIPTION,
    pathname: "/",
    seo: homepage?.seo,
    isIndexable: homepage?.isIndexable,
    fallbackImage: homepage?.heroImage || settings?.defaultOgImage,
  });
}

export default async function HomePage() {
  const [homepage, articlesData, allProjects, collaborations, settings] =
    await Promise.all([
      getHomepage(),
      getArticles({ limit: 3 }),
      getProjects(),
      getCollaborations(),
      getSiteSettings(),
    ]);

  const featuredProjects =
    homepage?.featuredProjects && homepage.featuredProjects.length > 0
      ? homepage.featuredProjects
      : allProjects.filter((p) => p.featured).length > 0
        ? allProjects.filter((p) => p.featured)
        : allProjects.slice(0, 3);

  const latestArticles =
    homepage?.featuredArticles && homepage.featuredArticles.length > 0
      ? homepage.featuredArticles
      : articlesData.articles;

  const featuredCollabs =
    collaborations.filter((c) => c.featured).length > 0
      ? collaborations.filter((c) => c.featured)
      : collaborations;

  const customJsonLd = parseStructuredData(homepage?.seo?.structuredData);

  return (
    <>
      {customJsonLd && <JsonLd data={customJsonLd} />}
      <Hero data={homepage} />
      <Introduction data={homepage} />
      <FeaturedWork projects={featuredProjects} />
      <LatestArticles articles={latestArticles} />
      <CollaborationSection
        homepage={homepage}
        collaborations={featuredCollabs}
      />

      {settings?.socialLinks && (
        <section className="border-t border-[var(--color-border)] bg-[var(--color-ivory-muted)] py-12">
          <Container>
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-heritage-red)]">
                  Follow The Archive
                </p>
                <p className="mt-1 font-editorial text-xl font-semibold text-[var(--color-charcoal)]">
                  Connect with Newa Pasa across social platforms
                </p>
              </div>
              <SocialLinks links={settings.socialLinks} showLabels />
            </div>
          </Container>
        </section>
      )}
    </>
  );
}

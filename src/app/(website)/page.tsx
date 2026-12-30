import type { Metadata } from "next";
import {
  getArticles,
  getCategories,
  getCollaborations,
  getHomepage,
  getProjects,
  getSiteSettings,
} from "@/sanity/queries";
import { buildMetadata } from "@/lib/metadata";
import { SITE_DESCRIPTION, SITE_NAME, SITE_TAGLINE } from "@/lib/constants";
import { Hero } from "@/components/home/Hero";
import { Introduction } from "@/components/home/Introduction";
import { Interests } from "@/components/home/Interests";
import { FeaturedWork } from "@/components/home/FeaturedWork";
import { LatestArticles } from "@/components/home/LatestArticles";
import { CollaborationSection } from "@/components/home/CollaborationSection";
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
  const [homepage, latest, projects, collaborations, categories] = await Promise.all([
    getHomepage(),
    getArticles({ limit: 4 }),
    getProjects(),
    getCollaborations(),
    getCategories(),
  ]);

  // Editors' picks first, then the newest films until the section is full.
  const picks = homepage?.featuredProjects?.length
    ? homepage.featuredProjects
    : projects.filter((project) => project.featured);
  const featuredProjects = [
    ...picks,
    ...projects.filter((p) => !picks.some((pick) => pick._id === p._id)),
  ].slice(0, 3);

  const articles = homepage?.featuredArticles?.length
    ? homepage.featuredArticles
    : latest.articles;

  const featuredCollabs = collaborations.filter((c) => c.featured);

  const customJsonLd = parseStructuredData(homepage?.seo?.structuredData);

  return (
    <>
      {customJsonLd && <JsonLd data={customJsonLd} />}
      <Hero data={homepage} />
      <Introduction data={homepage} />
      <Interests
        projects={projects}
        categories={categories}
      />
      <FeaturedWork projects={featuredProjects} />
      <LatestArticles articles={articles} />
      <CollaborationSection
        homepage={homepage}
        collaborations={
          featuredCollabs.length > 0 ? featuredCollabs : collaborations
        }
      />
    </>
  );
}

import type { Metadata } from "next";
import { getAboutPage, getPaginatedTeamMembers } from "@/sanity/queries";
import { buildMetadata } from "@/lib/metadata";
import { buildBreadcrumbJsonLd, parseStructuredData } from "@/lib/seo";
import { Container } from "@/components/layout/Container";
import { ArticleBody } from "@/components/articles/ArticleBody";
import { CallToAction } from "@/components/shared/CallToAction";
import { PageHeader } from "@/components/shared/PageHeader";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { TeamGrid } from "@/components/team/TeamGrid";
import { JsonLd } from "@/components/seo/JsonLd";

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

function TitledList({
  title,
  items,
}: {
  title: string;
  items?: { title: string; description: string }[];
}) {
  if (!items?.length) return null;
  return (
    <section className="mt-20 grid gap-x-12 gap-y-6 border-t border-ink pt-8 lg:grid-cols-12">
      <h2 className="text-heading lg:col-span-4">{title}</h2>
      <dl className="grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:col-span-8">
        {items.map((item) => (
          <div key={item.title}>
            <dt className="text-xl font-semibold">{item.title}</dt>
            <dd className="mt-1.5 text-ink-soft">{item.description}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export default async function AboutPage() {
  const [about, { items: team }] = await Promise.all([
    getAboutPage(),
    getPaginatedTeamMembers({ pageSize: 4 }),
  ]);
  const customJsonLd = parseStructuredData(about?.seo?.structuredData);

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", href: "/" },
          { name: "About", href: "/about" },
        ])}
      />
      {customJsonLd && <JsonLd data={customJsonLd} />}

      <PageHeader
        title={about?.heroTitle || "About Newa Pasa"}
        intro={
          about?.heroSubtitle ||
          "An independent cultural media and documentation initiative dedicated to preserving and promoting Newa heritage."
        }
      />

      <Container className="py-20 sm:py-28">
        <section className="grid gap-x-12 gap-y-6 lg:grid-cols-12">
          <h2 className="text-heading lg:col-span-4">
            {about?.storyHeading || "Our story"}
          </h2>
          <div className="max-w-[42.5rem] lg:col-span-8">
            {about?.ourStory?.length ? (
              <ArticleBody body={about.ourStory} />
            ) : (
              <p className="font-serif text-2xl leading-snug sm:text-3xl sm:leading-snug">
                Newa Pasa was established to document the living heritage of the
                Kathmandu Valley, its architecture, festivals, language,
                culinary traditions, and community histories, with editorial
                rigor and visual sensitivity.
              </p>
            )}
          </div>
        </section>

        <div className="mt-20 grid gap-x-12 gap-y-10 border-t border-ink pt-8 md:grid-cols-2">
          <section>
            <h2 className="text-heading">Mission</h2>
            <p className="mt-3 max-w-[56ch] text-lede">
              {about?.mission ||
                "To research, document, and archive Newa cultural practices, oral histories, and heritage spaces for present and future generations."}
            </p>
          </section>
          <section>
            <h2 className="text-heading">Vision</h2>
            <p className="mt-3 max-w-[56ch] text-lede">
              {about?.vision ||
                "A living, accessible digital archive where Newa heritage is understood, respected, and carried forward across generations."}
            </p>
          </section>
        </div>

        <TitledList title="What we do" items={about?.whatWeDo} />

        {about?.approach && about.approach.length > 0 && (
          <section className="mt-20 grid gap-x-12 gap-y-6 border-t border-ink pt-8 lg:grid-cols-12">
            <h2 className="text-heading lg:col-span-4">How we document</h2>
            <div className="max-w-[42.5rem] lg:col-span-8">
              <ArticleBody body={about.approach} />
            </div>
          </section>
        )}

        <TitledList title="Our values" items={about?.values} />
      </Container>

      <section className="bg-tint py-20 sm:py-28">
        <Container>
          {team.length > 0 && (
            <>
              <SectionHeading
                title="The team"
                actionLabel="Meet everyone"
                actionHref="/team"
              />
              <div className="mt-10">
                <TeamGrid members={team} headingLevel="h3" compact />
              </div>
            </>
          )}
          <CallToAction
            title="Have a story, photograph, or tradition to share?"
            description="Write to us about story leads, archival contributions, or cultural collaborations."
            buttonLabel="Contact us"
            buttonHref="/contact"
          />
        </Container>
      </section>
    </>
  );
}

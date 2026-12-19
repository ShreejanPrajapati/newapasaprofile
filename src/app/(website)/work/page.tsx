import type { Metadata } from "next";
import { getProjects } from "@/sanity/queries";
import { buildMetadata } from "@/lib/metadata";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { ProjectGrid } from "@/components/work/ProjectGrid";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildBreadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Our Work — Documentaries & Heritage Projects",
  description:
    "Explore Newa Pasa documentaries, festivals and traditions documentation, architectural heritage studies, photography, and heritage walks.",
  pathname: "/work",
});

export default async function WorkPage() {
  const projects = await getProjects();
  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: "Our Work", href: "/work" },
  ];

  return (
    <Container className="py-12 sm:py-16">
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <header className="mb-10 max-w-3xl space-y-3">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-heritage-red)]">
          Visual Archive
        </p>
        <h1 className="font-editorial text-4xl font-semibold tracking-tight text-[var(--color-charcoal)] sm:text-5xl">
          Our Work
        </h1>
        <p className="text-base leading-relaxed text-[var(--color-charcoal-muted)] sm:text-lg">
          Documentaries, photographic essays, architectural surveys, and
          community-led heritage walks across the Kathmandu Valley.
        </p>
      </header>

      <ProjectGrid projects={projects} />
    </Container>
  );
}

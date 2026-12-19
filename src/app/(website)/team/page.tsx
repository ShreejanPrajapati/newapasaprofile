import type { Metadata } from "next";
import Image from "next/image";
import { getTeamMembers } from "@/sanity/queries";
import { getImageUrl } from "@/sanity/image";
import { buildMetadata } from "@/lib/metadata";
import { buildBreadcrumbJsonLd } from "@/lib/seo";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { SocialLinks } from "@/components/shared/SocialLinks";
import { EmptyState } from "@/components/shared/EmptyState";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = buildMetadata({
  title: "Team — Researchers, Filmmakers & Storytellers",
  description:
    "Meet the researchers, documentary filmmakers, photographers, and cultural archivists behind Newa Pasa.",
  pathname: "/team",
});

export default async function TeamPage() {
  const members = await getTeamMembers();
  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: "Team", href: "/team" },
  ];

  return (
    <Container className="py-12 sm:py-16">
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <header className="mb-12 max-w-3xl space-y-3 border-b border-[var(--color-border)] pb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-heritage-red)]">
          Editorial &amp; Documentary Collective
        </p>
        <h1 className="font-editorial text-4xl font-semibold tracking-tight text-[var(--color-charcoal)] sm:text-5xl">
          Our Team
        </h1>
        <p className="text-base leading-relaxed text-[var(--color-charcoal-muted)] sm:text-lg">
          The writers, filmmakers, photographers, and researchers documenting
          Newa heritage across the Kathmandu Valley.
        </p>
      </header>

      {members.length === 0 ? (
        <EmptyState
          title="No team members published yet"
          description="Add team profiles and set their visibility and order in Sanity Studio."
          actionLabel="Open Studio"
          actionHref="/studio"
        />
      ) : (
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {members.map((member) => (
            <article
              key={member._id}
              className="flex flex-col border border-[var(--color-border)] bg-[var(--color-surface)]"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-[var(--color-ivory-muted)]">
                <Image
                  src={getImageUrl(member.image, { width: 800, height: 1000 })}
                  alt={member.image?.alt || member.name}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-heritage-red)]">
                    {member.role}
                  </p>
                  <h2 className="mt-1 font-editorial text-2xl font-semibold text-[var(--color-charcoal)]">
                    {member.name}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--color-charcoal-muted)]">
                    {member.bio}
                  </p>
                </div>

                {member.socialLinks && (
                  <div className="mt-5 border-t border-[var(--color-border)] pt-4">
                    <SocialLinks links={member.socialLinks} />
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </Container>
  );
}

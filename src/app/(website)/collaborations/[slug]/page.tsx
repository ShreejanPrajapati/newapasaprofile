import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ExternalLink } from "lucide-react";
import { getCollaborationByIdOrSlug } from "@/sanity/queries";
import { getImageUrl } from "@/sanity/image";
import { buildMetadata } from "@/lib/metadata";
import { buildBreadcrumbJsonLd, parseStructuredData } from "@/lib/seo";
import { formatDate } from "@/lib/utils";
import { resolveCollaborationExternalLink } from "@/lib/collaborations";
import { SITE_URL } from "@/lib/constants";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { ProjectGallery } from "@/components/work/ProjectGallery";
import { ShareButtons } from "@/components/shared/ShareButtons";
import { SocialLinks } from "@/components/shared/SocialLinks";
import { JsonLd } from "@/components/seo/JsonLd";

const PARTNER_TYPE_LABELS: Record<string, string> = {
  cultural: "Cultural Organization",
  brand: "Brand Collaboration",
  community: "Community Project",
  academic: "Academic & Research",
};

interface CollaborationDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: CollaborationDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const collab = await getCollaborationByIdOrSlug(decodeURIComponent(slug));

  if (!collab) {
    return buildMetadata({
      title: "Collaboration Not Found",
      pathname: `/collaborations/${slug}`,
    });
  }

  return buildMetadata({
    title: `${collab.projectTitle} — ${collab.partnerName}`,
    description: collab.description.slice(0, 160),
    pathname: `/collaborations/${collab.slug || collab._id}`,
    seo: collab.seo,
    isIndexable: collab.isIndexable,
    fallbackImage: collab.featuredImage || collab.images?.[0] || collab.logo,
  });
}

export default async function CollaborationDetailPage({
  params,
}: CollaborationDetailPageProps) {
  const { slug } = await params;
  const collab = await getCollaborationByIdOrSlug(decodeURIComponent(slug));

  if (!collab) {
    notFound();
  }

  const canonicalPath = `/collaborations/${encodeURIComponent(collab.slug || collab._id)}`;
  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: "Collaborations", href: "/collaborations" },
    { name: collab.projectTitle, href: canonicalPath },
  ];

  const shareUrl = `${SITE_URL}${canonicalPath}`;
  const externalLink = resolveCollaborationExternalLink(collab);
  const hasSocialLinks = Boolean(
    collab.socialLinks &&
      Object.values(collab.socialLinks).some(
        (v) => typeof v === "string" && v.trim().length > 0
      )
  );

  const customJsonLd = parseStructuredData(collab.seo?.structuredData);

  return (
    <Container size="narrow" className="py-8 sm:py-12 lg:py-16">
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      {customJsonLd && <JsonLd data={customJsonLd} />}
      <Breadcrumbs items={breadcrumbs} />

      <header className="space-y-5 border-b border-[var(--color-border)] pb-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          {collab.logo?.asset ? (
            <div className="relative h-14 w-44">
              <Image
                src={getImageUrl(collab.logo, { width: 320 })}
                alt={collab.logo.alt || collab.partnerName}
                fill
                className="object-contain object-left"
              />
            </div>
          ) : (
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-heritage-red)]">
              {collab.partnerName}
            </span>
          )}

          {collab.partnerType && (
            <span className="border border-[var(--color-border)] px-3 py-1 text-xs uppercase tracking-wider text-[var(--color-charcoal-muted)]">
              {PARTNER_TYPE_LABELS[collab.partnerType] || collab.partnerType}
            </span>
          )}
        </div>

        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-charcoal-muted)]">
          {collab.partnerName}
          {collab.date ? ` · ${formatDate(collab.date)}` : ""}
        </p>

        <h1 className="font-editorial break-words text-3xl font-semibold leading-tight text-[var(--color-charcoal)] sm:text-4xl lg:text-5xl">
          {collab.projectTitle}
        </h1>
      </header>

      {collab.featuredImage?.asset && (
        <figure className="mt-8">
          <div className="relative aspect-[16/9] w-full overflow-hidden border border-[var(--color-border)] bg-[var(--color-ivory-muted)]">
            <Image
              src={getImageUrl(collab.featuredImage, {
                width: 1400,
                height: 788,
              })}
              alt={collab.featuredImage.alt || collab.projectTitle}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 768px"
              className="object-cover"
            />
          </div>
          {collab.featuredImage.caption && (
            <figcaption className="mt-2.5 text-xs text-[var(--color-charcoal-muted)]">
              {collab.featuredImage.caption}
            </figcaption>
          )}
        </figure>
      )}

      <div className="mt-8 space-y-6">
        <p className="whitespace-pre-line text-base leading-relaxed text-[var(--color-charcoal)] sm:text-lg">
          {collab.description}
        </p>

        {(externalLink || hasSocialLinks) && (
          <div className="flex flex-wrap items-center gap-4 pt-2">
            {externalLink && (
              <a
                href={externalLink.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[var(--color-heritage-red)] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[var(--color-heritage-red-hover)]"
              >
                <span>Brand Profile</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
            {hasSocialLinks && collab.socialLinks && (
              <SocialLinks links={collab.socialLinks} />
            )}
          </div>
        )}
      </div>

      <ProjectGallery images={collab.images} projectTitle={collab.projectTitle} />

      <div className="mt-10 flex flex-col gap-4 border-t border-[var(--color-border)] pt-6 sm:mt-12 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:pt-8">
        <ShareButtons url={shareUrl} title={collab.projectTitle} />
        <Link
          href="/collaborations"
          className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-heritage-red)] hover:underline"
        >
          &larr; Back to Collaborations
        </Link>
      </div>
    </Container>
  );
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getCollaborationByIdOrSlug,
  getCollaborations,
} from "@/sanity/queries";
import {
  PARTNER_TYPE_LABELS,
  resolveCollaborationExternalLink,
} from "@/lib/collaborations";
import { SITE_URL } from "@/lib/constants";
import { buildMetadata } from "@/lib/metadata";
import { buildBreadcrumbJsonLd, parseStructuredData } from "@/lib/seo";
import { decodeSlug, formatDate, textLang } from "@/lib/utils";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { ButtonLink } from "@/components/shared/ButtonLink";
import { Caption, CmsImage } from "@/components/shared/CmsImage";
import { ShareButtons } from "@/components/shared/ShareButtons";
import { SocialLinks } from "@/components/shared/SocialLinks";
import { ProjectGallery } from "@/components/work/ProjectGallery";
import { JsonLd } from "@/components/seo/JsonLd";

interface CollaborationDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return (await getCollaborations()).map((c) => ({ slug: c.slug || c._id }));
}

export async function generateMetadata({
  params,
}: CollaborationDetailPageProps): Promise<Metadata> {
  const collab = await getCollaborationByIdOrSlug(
    decodeSlug((await params).slug)
  );
  if (!collab) return { title: "Page not found" };

  return buildMetadata({
    title: `${collab.projectTitle} | ${collab.partnerName}`,
    description: collab.description?.slice(0, 160),
    pathname: `/collaborations/${encodeURIComponent(collab.slug || collab._id)}`,
    seo: collab.seo,
    isIndexable: collab.isIndexable,
    fallbackImage: collab.featuredImage || collab.images?.[0] || collab.logo,
  });
}

export default async function CollaborationDetailPage({
  params,
}: CollaborationDetailPageProps) {
  const collab = await getCollaborationByIdOrSlug(
    decodeSlug((await params).slug)
  );
  if (!collab) notFound();

  const path = `/collaborations/${encodeURIComponent(collab.slug || collab._id)}`;
  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: "Collaborations", href: "/collaborations" },
    { name: collab.projectTitle, href: path },
  ];
  const website = resolveCollaborationExternalLink({
    externalUrl: collab.externalUrl,
  });
  const customJsonLd = parseStructuredData(collab.seo?.structuredData);

  return (
    <Container size="reading" className="pb-section pt-8">
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      {customJsonLd && <JsonLd data={customJsonLd} />}
      <Breadcrumbs items={breadcrumbs} />

      <article>
        <header className="mt-6 sm:mt-10">
          <CmsImage
            image={collab.logo}
            fallbackAlt={`${collab.partnerName} logo`}
            width={360}
            sizes="180px"
            className="mb-6 h-auto max-h-24 w-auto max-w-44 object-contain object-left"
          />
          <h1
            lang={textLang(collab.projectTitle)}
            className="text-title"
          >
            {collab.projectTitle}
          </h1>
          <p className="mt-4 text-ink-soft">
            {[
              collab.partnerName,
              collab.partnerType &&
                (PARTNER_TYPE_LABELS[collab.partnerType] || collab.partnerType),
              formatDate(collab.date),
            ]
              .filter(Boolean)
              .join(", ")}
          </p>
        </header>

        {collab.featuredImage?.asset && (
          <figure className="mt-10">
            <div className="window">
              <CmsImage
                image={collab.featuredImage}
                fallbackAlt={collab.projectTitle}
                width={1600}
                sizes="(min-width: 52rem) 736px, 92vw"
                priority
                className="h-auto w-full"
              />
            </div>
            <Caption image={collab.featuredImage} />
          </figure>
        )}

        <p
          lang={textLang(collab.description)}
          className="mt-10 max-w-measure whitespace-pre-line text-lede"
        >
          {collab.description}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          {website && (
            <ButtonLink href={website.url}>
              Visit {collab.partnerName}
            </ButtonLink>
          )}
          <SocialLinks links={collab.socialLinks} owner={collab.partnerName} />
        </div>

        <ProjectGallery
          images={collab.images}
          projectTitle={collab.projectTitle}
        />

        <div className="mt-14 border-t border-line pt-6">
          <ShareButtons
            url={`${SITE_URL}${path}`}
            title={collab.projectTitle}
          />
        </div>
      </article>
    </Container>
  );
}

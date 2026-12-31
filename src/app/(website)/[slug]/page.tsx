import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getCustomPageBySlug,
  getPublishedSlugsForSitemap,
  getSiteSettings,
} from "@/sanity/queries";
import { isReservedPageSlug } from "@/lib/navigation";
import { buildMetadata } from "@/lib/metadata";
import { buildBreadcrumbJsonLd, parseStructuredData } from "@/lib/seo";
import { decodeSlug } from "@/lib/utils";
import { ArticleBody } from "@/components/articles/ArticleBody";
import { Container } from "@/components/layout/Container";
import { Caption, CmsImage } from "@/components/shared/CmsImage";
import { PageHeader } from "@/components/shared/PageHeader";
import { JsonLd } from "@/components/seo/JsonLd";

interface CustomPageRouteProps {
  params: Promise<{ slug: string }>;
}

async function getPage(params: CustomPageRouteProps["params"]) {
  const slug = decodeSlug((await params).slug);
  return isReservedPageSlug(slug) ? null : getCustomPageBySlug(slug);
}

export async function generateStaticParams() {
  const { pages } = await getPublishedSlugsForSitemap();
  return pages
    .filter(({ slug }) => !isReservedPageSlug(slug))
    .map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: CustomPageRouteProps): Promise<Metadata> {
  const page = await getPage(params);
  if (!page) return { title: "Page not found" };

  return buildMetadata({
    title: page.title,
    description: page.subtitle,
    pathname: `/${page.slug}`,
    seo: page.seo,
    fallbackImage:
      page.coverImage || (await getSiteSettings())?.defaultOgImage,
  });
}

export default async function CustomPageRoute({
  params,
}: CustomPageRouteProps) {
  const page = await getPage(params);
  if (!page) notFound();

  const customJsonLd = parseStructuredData(page.seo?.structuredData);

  return (
    <article>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", href: "/" },
          { name: page.title, href: `/${page.slug}` },
        ])}
      />
      {customJsonLd && <JsonLd data={customJsonLd} />}
      <PageHeader title={page.title} intro={page.subtitle} />
      <Container size="reading" className="py-section">
        {page.coverImage?.asset && (
          <figure className="mb-12">
            <div className="frame">
              <CmsImage
                image={page.coverImage}
                fallbackAlt={page.title}
                width={1600}
                sizes="(min-width: 52rem) 736px, 92vw"
                priority
                className="h-auto w-full"
              />
            </div>
            <Caption image={page.coverImage} />
          </figure>
        )}
        <div className="max-w-measure">
          <ArticleBody body={page.content} />
        </div>
      </Container>
    </article>
  );
}

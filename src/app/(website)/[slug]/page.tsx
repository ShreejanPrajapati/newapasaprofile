import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getCustomPageBySlug,
  getPublishedSlugsForSitemap,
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
    fallbackImage: page.coverImage,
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
      <Container size="reading" className="py-16 sm:py-24">
        {page.coverImage?.asset && (
          <figure className="mb-12">
            <CmsImage
              image={page.coverImage}
              fallbackAlt={page.title}
              width={1600}
              sizes="(min-width: 56rem) 800px, 92vw"
              priority
              className="h-auto max-h-[85vh] w-full object-contain object-left"
            />
            <Caption image={page.coverImage} />
          </figure>
        )}
        <div className="max-w-[42.5rem]">
          <ArticleBody body={page.content} />
        </div>
      </Container>
    </article>
  );
}

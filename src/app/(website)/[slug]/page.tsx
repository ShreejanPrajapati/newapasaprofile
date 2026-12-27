import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getCustomPageBySlug } from "@/sanity/queries";
import { getImageUrl } from "@/sanity/image";
import { isReservedPageSlug } from "@/lib/navigation";
import { buildMetadata } from "@/lib/metadata";
import { buildBreadcrumbJsonLd, parseStructuredData } from "@/lib/seo";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { ArticleBody } from "@/components/articles/ArticleBody";
import { JsonLd } from "@/components/seo/JsonLd";

interface CustomPageRouteProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: CustomPageRouteProps): Promise<Metadata> {
  const { slug } = await params;
  if (isReservedPageSlug(slug)) {
    return buildMetadata({
      title: "Page Not Found",
      pathname: `/${slug}`,
    });
  }

  const page = await getCustomPageBySlug(slug);
  if (!page) {
    return buildMetadata({
      title: "Page Not Found",
      pathname: `/${slug}`,
    });
  }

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
  const { slug } = await params;
  if (isReservedPageSlug(slug)) {
    notFound();
  }

  const page = await getCustomPageBySlug(slug);
  if (!page) {
    notFound();
  }

  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: page.title, href: `/${page.slug}` },
  ];

  const customJsonLd = parseStructuredData(page.seo?.structuredData);

  return (
    <Container size="narrow" className="py-12 sm:py-16">
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      {customJsonLd && <JsonLd data={customJsonLd} />}
      <Breadcrumbs items={breadcrumbs} />

      <header className="max-w-3xl space-y-4 border-b border-[var(--color-border)] pb-8">
        <h1 className="font-editorial break-words text-4xl font-semibold tracking-tight text-[var(--color-charcoal)] sm:text-5xl">
          {page.title}
        </h1>
        {page.subtitle && (
          <p className="font-editorial text-lg leading-relaxed text-[var(--color-charcoal-muted)] sm:text-xl">
            {page.subtitle}
          </p>
        )}
      </header>

      {page.coverImage?.asset && (
        <figure className="mt-8">
          <div className="relative aspect-[16/9] w-full overflow-hidden border border-[var(--color-border)] bg-[var(--color-ivory-muted)]">
            <Image
              src={getImageUrl(page.coverImage, { width: 1400, height: 788 })}
              alt={page.coverImage.alt || page.title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 768px"
              className="object-cover"
            />
          </div>
          {page.coverImage.caption && (
            <figcaption className="mt-2.5 text-xs text-[var(--color-charcoal-muted)]">
              {page.coverImage.caption}
            </figcaption>
          )}
        </figure>
      )}

      <div className="mt-10">
        <ArticleBody body={page.content} />
      </div>
    </Container>
  );
}

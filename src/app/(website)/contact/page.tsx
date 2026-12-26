import type { Metadata } from "next";
import { Mail, MapPin } from "lucide-react";
import { getSiteSettings } from "@/sanity/queries";
import { buildMetadata } from "@/lib/metadata";
import { buildBreadcrumbJsonLd } from "@/lib/seo";
import { Container } from "@/components/layout/Container";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { SocialLinks } from "@/components/shared/SocialLinks";
import { ContactForm } from "@/components/contact/ContactForm";
import { JsonLd } from "@/components/seo/JsonLd";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  return buildMetadata({
    title: "Contact Newa Pasa",
    description:
      "Reach out to Newa Pasa for general inquiries, archival tips, research collaborations, or documentary partnerships.",
    pathname: "/contact",
    seo: settings?.pageSeo?.contactSeo,
    isIndexable: settings?.pageIndexing?.contactIndexable,
    fallbackImage: settings?.defaultOgImage,
  });
}

interface ContactPageProps {
  searchParams: Promise<{ type?: string }>;
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const [settings, resolvedParams] = await Promise.all([
    getSiteSettings(),
    searchParams,
  ]);

  const defaultType =
    resolvedParams.type === "collaboration" ? "collaboration" : "general";

  const breadcrumbs = [
    { name: "Home", href: "/" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <Container className="py-12 sm:py-16">
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <Breadcrumbs items={breadcrumbs} />

      <header className="mb-12 max-w-3xl space-y-3 border-b border-[var(--color-border)] pb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-heritage-red)]">
          Get In Touch
        </p>
        <h1 className="font-editorial text-4xl font-semibold tracking-tight text-[var(--color-charcoal)] sm:text-5xl">
          Contact Us
        </h1>
        <p className="text-base leading-relaxed text-[var(--color-charcoal-muted)] sm:text-lg">
          Reach our editorial desk for story leads, archival contributions,
          heritage walk inquiries, or cultural collaborations.
        </p>
      </header>

      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <ContactForm defaultType={defaultType} />
        </div>

        <aside className="space-y-6 lg:col-span-5">
          <div className="border border-[var(--color-border)] bg-[var(--color-ivory-muted)] p-6 sm:p-8 space-y-5">
            <h2 className="font-editorial text-2xl font-semibold text-[var(--color-charcoal)]">
              Direct Channels
            </h2>

            {settings?.contactEmail && (
              <div className="flex items-start gap-3 text-sm">
                <Mail
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-heritage-red)]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-charcoal-muted)]">
                    Email
                  </p>
                  <a
                    href={`mailto:${settings.contactEmail}`}
                    className="mt-0.5 block font-medium text-[var(--color-charcoal)] hover:text-[var(--color-heritage-red)]"
                  >
                    {settings.contactEmail}
                  </a>
                </div>
              </div>
            )}

            <div className="flex items-start gap-3 text-sm">
              <MapPin
                className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-heritage-red)]"
                aria-hidden="true"
              />
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-charcoal-muted)]">
                  Location
                </p>
                <p className="mt-0.5 text-[var(--color-charcoal)]">
                  {settings?.location || "Kathmandu Valley, Nepal"}
                </p>
              </div>
            </div>

            {settings?.socialLinks && (
              <div className="border-t border-[var(--color-border)] pt-5">
                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[var(--color-charcoal-muted)]">
                  Social Platforms
                </p>
                <SocialLinks links={settings.socialLinks} showLabels />
              </div>
            )}
          </div>
        </aside>
      </div>
    </Container>
  );
}

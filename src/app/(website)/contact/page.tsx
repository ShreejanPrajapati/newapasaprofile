import type { Metadata } from "next";
import { STILLS } from "@/data/stills";
import { getSiteSettings } from "@/sanity/queries";
import { DEFAULT_CONTACT_EMAIL } from "@/lib/contact";
import { SITE_NAME } from "@/lib/constants";
import { buildMetadata } from "@/lib/metadata";
import { buildBreadcrumbJsonLd } from "@/lib/seo";
import { getParam } from "@/lib/utils";
import { ContactForm } from "@/components/contact/ContactForm";
import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/shared/PageHeader";
import { SocialLinks } from "@/components/shared/SocialLinks";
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
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const [settings, params] = await Promise.all([
    getSiteSettings(),
    searchParams,
  ]);
  const email = settings?.contactEmail || DEFAULT_CONTACT_EMAIL;
  // Set by the API route when the form was posted without JavaScript.
  const result = getParam(params.result);

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", href: "/" },
          { name: "Contact", href: "/contact" },
        ])}
      />
      <PageHeader
        title="Contact us"
        intro="Write to us with story leads, archival contributions, heritage walk inquiries, or ideas for a cultural collaboration."
        still={STILLS.shrine}
      />
      <Container className="grid gap-x-12 gap-y-16 py-section lg:grid-cols-12">
        <div className="lg:col-span-7">
          <ContactForm
            defaultType={
              getParam(params.type) === "collaboration"
                ? "collaboration"
                : "general"
            }
            email={email}
            initialResult={
              result === "sent" || result === "failed" ? result : undefined
            }
          />
        </div>
        <aside className="lg:col-span-4 lg:col-start-9">
          <h2 className="text-heading">Reach us directly</h2>
          <dl className="mt-6 space-y-6">
            <div>
              <dt className="text-ink-soft">Email</dt>
              <dd>
                <a href={`mailto:${email}`} className="link break-all text-lg">
                  {email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-ink-soft">Location</dt>
              <dd className="text-lg font-medium">
                {settings?.location || "Kathmandu Valley, Nepal"}
              </dd>
            </div>
            {settings?.socialLinks && (
              <div>
                <dt className="text-ink-soft">Follow our work</dt>
                <dd>
                  <SocialLinks
                    links={settings.socialLinks}
                    owner={settings.siteName || SITE_NAME}
                  />
                </dd>
              </div>
            )}
          </dl>
        </aside>
      </Container>
    </>
  );
}

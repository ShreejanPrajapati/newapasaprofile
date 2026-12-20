import type { ReactNode } from "react";
import { getActiveProjectCategories, getSiteSettings } from "@/sanity/queries";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildOrganizationJsonLd } from "@/lib/seo";

export default async function WebsiteLayout({
  children,
}: {
  children: ReactNode;
}) {
  const [settings, activeWorkCategories] = await Promise.all([
    getSiteSettings(),
    getActiveProjectCategories(),
  ]);
  const hasWork = activeWorkCategories.length > 0;
  const orgJsonLd = buildOrganizationJsonLd(settings);

  return (
    <div className="flex min-h-screen flex-col">
      <JsonLd data={orgJsonLd} />
      <Header settings={settings} hasWork={hasWork} />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer settings={settings} hasWork={hasWork} />
    </div>
  );
}

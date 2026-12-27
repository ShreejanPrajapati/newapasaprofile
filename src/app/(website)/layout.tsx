import type { ReactNode } from "react";
import {
  getActiveProjectCategories,
  getPublishedNavigationPages,
  getSiteSettings,
} from "@/sanity/queries";
import {
  buildFooterNavigation,
  buildHeaderNavigation,
} from "@/lib/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildOrganizationJsonLd } from "@/lib/seo";

export default async function WebsiteLayout({
  children,
}: {
  children: ReactNode;
}) {
  const [settings, activeWorkCategories, navPages] = await Promise.all([
    getSiteSettings(),
    getActiveProjectCategories(),
    getPublishedNavigationPages(),
  ]);
  const hasWork = activeWorkCategories.length > 0;
  const headerNavItems = buildHeaderNavigation(navPages, hasWork);
  const footerGroups = buildFooterNavigation(navPages);
  const orgJsonLd = buildOrganizationJsonLd(settings);

  return (
    <div className="flex min-h-screen flex-col">
      <JsonLd data={orgJsonLd} />
      <Header
        settings={settings}
        hasWork={hasWork}
        navItems={headerNavItems}
      />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer
        settings={settings}
        hasWork={hasWork}
        footerGroups={footerGroups}
      />
    </div>
  );
}

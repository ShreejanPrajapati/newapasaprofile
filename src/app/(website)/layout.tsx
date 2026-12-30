import type { ReactNode } from "react";
import {
  getActiveProjectCategories,
  getCategories,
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
  const [settings, activeWorkCategories, navPages, categories] =
    await Promise.all([
      getSiteSettings(),
      getActiveProjectCategories(),
      getPublishedNavigationPages(),
      getCategories(),
    ]);
  const hasWork = activeWorkCategories.length > 0;

  return (
    <div className="flex min-h-screen flex-col">
      <JsonLd data={buildOrganizationJsonLd(settings)} />
      <Header
        settings={settings}
        navItems={buildHeaderNavigation(navPages, hasWork)}
      />
      <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
        {children}
      </main>
      <Footer
        settings={settings}
        hasWork={hasWork}
        categories={categories.filter((category) => category.articleCount)}
        footerGroups={buildFooterNavigation(navPages)}
      />
    </div>
  );
}

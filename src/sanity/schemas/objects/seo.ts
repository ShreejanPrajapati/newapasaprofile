import { defineField, defineType } from "sanity";
import { SeoPreviewInput } from "../../components/SeoPreviewInput";

export const seoObject = defineType({
  name: "seo",
  title: "SEO Settings",
  type: "object",
  options: {
    collapsible: true,
    collapsed: true,
  },
  components: {
    input: SeoPreviewInput,
  },
  fields: [
    defineField({
      name: "isIndexable",
      title: "Allow search engines to index this page",
      type: "boolean",
      initialValue: true,
      description:
        "When turned off, outputs `noindex` and excludes this page from sitemap.xml.",
    }),
    defineField({
      name: "isFollowable",
      title: "Allow search engines to follow links",
      type: "boolean",
      initialValue: true,
      description:
        "When turned off, outputs `nofollow` so search engines do not follow links on this page.",
    }),
    defineField({
      name: "metaTitle",
      title: "SEO Meta Title",
      type: "string",
      description:
        "Recommended: 50–60 characters. Falls back to the page title if left empty.",
    }),
    defineField({
      name: "metaDescription",
      title: "SEO Meta Description",
      type: "text",
      rows: 3,
      description:
        "Recommended: 150–160 characters. Falls back to the excerpt/summary if left empty.",
    }),
    defineField({
      name: "canonicalUrl",
      title: "Canonical URL",
      type: "url",
      description:
        "Optional absolute canonical URL (https://...). Defaults to the generated page URL.",
      validation: (rule) =>
        rule.uri({
          scheme: ["http", "https"],
          allowRelative: false,
        }),
    }),
    defineField({
      name: "focusKeyword",
      title: "Focus Keyword",
      type: "string",
      description: "Primary topic or keyword for editorial reference.",
    }),
    defineField({
      name: "keywords",
      title: "Meta Keywords",
      type: "array",
      of: [{ type: "string" }],
      options: { layout: "tags" },
      description: "Optional keywords associated with this page.",
    }),
    defineField({
      name: "ogTitle",
      title: "Open Graph Title",
      type: "string",
      description: "Falls back to SEO Meta Title or document title.",
    }),
    defineField({
      name: "ogDescription",
      title: "Open Graph Description",
      type: "text",
      rows: 2,
      description: "Falls back to SEO Meta Description or excerpt.",
    }),
    defineField({
      name: "ogImage",
      title: "Open Graph Image",
      type: "image",
      options: { hotspot: true },
      description:
        "Recommended 1200×630px. Falls back to the cover image if omitted.",
      fields: [
        defineField({
          name: "alt",
          title: "Alt Text",
          type: "string",
        }),
      ],
    }),
    defineField({
      name: "twitterCard",
      title: "Twitter / X Card Type",
      type: "string",
      options: {
        list: [
          { title: "Summary Large Image", value: "summary_large_image" },
          { title: "Summary", value: "summary" },
        ],
        layout: "radio",
      },
      initialValue: "summary_large_image",
    }),
    defineField({
      name: "twitterImage",
      title: "Twitter / X Card Image",
      type: "image",
      options: { hotspot: true },
      description: "Optional override for Twitter/X social cards.",
      fields: [
        defineField({
          name: "alt",
          title: "Alt Text",
          type: "string",
        }),
      ],
    }),
    defineField({
      name: "structuredData",
      title: "Custom Structured Data (JSON-LD)",
      type: "text",
      rows: 6,
      description:
        "Optional valid JSON-LD object injected into <script type=\"application/ld+json\">.",
      validation: (rule) =>
        rule.custom((value) => {
          if (!value || !value.trim()) return true;
          try {
            const parsed = JSON.parse(value);
            if (typeof parsed !== "object" || parsed === null) {
              return "Structured Data must be a valid JSON object or array.";
            }
            return true;
          } catch {
            return "Invalid JSON syntax in Structured Data.";
          }
        }),
    }),
    defineField({
      name: "noIndex",
      title: "Robots: No Index (Legacy)",
      type: "boolean",
      initialValue: false,
      hidden: true,
      description: "Legacy override to prevent search engines from indexing this page.",
    }),
    defineField({
      name: "noFollow",
      title: "Robots: No Follow (Legacy)",
      type: "boolean",
      initialValue: false,
      hidden: true,
      description: "Prevent search engines from following links on this page.",
    }),
  ],
});

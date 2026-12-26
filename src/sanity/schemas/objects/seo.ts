import { defineField, defineType } from "sanity";
import { SeoPreviewInput } from "../../components/SeoPreviewInput";

export const seoObject = defineType({
  name: "seo",
  title: "SEO & Social Metadata",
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
        "When turned off, outputs `noindex, nofollow` and excludes this page from sitemap.xml.",
    }),
    defineField({
      name: "metaTitle",
      title: "SEO Meta Title",
      type: "string",
      description:
        "Recommended: 50–60 characters. Falls back to the document title if left empty.",
    }),
    defineField({
      name: "metaDescription",
      title: "SEO Meta Description",
      type: "text",
      rows: 3,
      description:
        "Recommended: 140–160 characters. Falls back to the excerpt/summary if left empty.",
    }),
    defineField({
      name: "canonicalUrl",
      title: "Canonical URL",
      type: "url",
      description:
        "Optional custom canonical URL. Defaults to the generated Newa Pasa URL.",
    }),
    defineField({
      name: "focusKeyword",
      title: "Focus Keyword",
      type: "string",
      description: "Primary topic or keyword for editorial reference.",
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
      name: "noIndex",
      title: "Robots: No Index (Legacy)",
      type: "boolean",
      initialValue: false,
      hidden: true,
      description: "Legacy override to prevent search engines from indexing this page.",
    }),
    defineField({
      name: "noFollow",
      title: "Robots: No Follow",
      type: "boolean",
      initialValue: false,
      description: "Prevent search engines from following links on this page.",
    }),
  ],
});

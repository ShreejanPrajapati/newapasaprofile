import { defineField, defineType } from "sanity";
import { CogIcon } from "@sanity/icons";

export const siteSettingsSchema = defineType({
  name: "siteSettings",
  title: "Global Site Settings",
  type: "document",
  icon: CogIcon,
  fields: [
    defineField({
      name: "siteName",
      title: "Website Name",
      type: "string",
      initialValue: "Newa Pasa",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "tagline",
      title: "Core Tagline",
      type: "string",
      initialValue: "Documenting Culture. Connecting Generations.",
    }),
    defineField({
      name: "logo",
      title: "Site Logo",
      type: "image",
      fields: [
        defineField({ name: "alt", title: "Alt Text", type: "string" }),
      ],
    }),
    defineField({
      name: "favicon",
      title: "Favicon",
      type: "image",
    }),
    defineField({
      name: "contactEmail",
      title: "Contact Email",
      type: "string",
      validation: (rule) => rule.email(),
    }),
    defineField({
      name: "location",
      title: "Location",
      type: "string",
      initialValue: "Kathmandu Valley, Nepal",
    }),
    defineField({
      name: "socialLinks",
      title: "Social Media URLs",
      type: "object",
      fields: [
        defineField({ name: "instagram", title: "Instagram", type: "url" }),
        defineField({ name: "facebook", title: "Facebook", type: "url" }),
        defineField({ name: "youtube", title: "YouTube", type: "url" }),
        defineField({ name: "twitter", title: "X / Twitter", type: "url" }),
        defineField({ name: "tiktok", title: "TikTok", type: "url" }),
      ],
    }),
    defineField({
      name: "footerDescription",
      title: "Footer Editorial Statement",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "defaultSeoTitle",
      title: "Default SEO Title",
      type: "string",
    }),
    defineField({
      name: "defaultSeoDescription",
      title: "Default SEO Description",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "defaultOgImage",
      title: "Default Open Graph Image",
      type: "image",
      options: { hotspot: true },
      fields: [
        defineField({ name: "alt", title: "Alt Text", type: "string" }),
      ],
    }),
    defineField({
      name: "pageIndexing",
      title: "Page Indexing Controls",
      type: "object",
      description:
        "Control whether search engines can index listing and static pages. Turning a toggle off outputs `noindex, nofollow` and excludes the page from sitemap.xml.",
      options: { collapsible: true, collapsed: false },
      fields: [
        defineField({
          name: "workIndexable",
          title: "Allow search engines to index Our Work (/work)",
          type: "boolean",
          initialValue: true,
        }),
        defineField({
          name: "articlesIndexable",
          title: "Allow search engines to index Articles (/articles)",
          type: "boolean",
          initialValue: true,
        }),
        defineField({
          name: "collaborationsIndexable",
          title: "Allow search engines to index Collaborations (/collaborations)",
          type: "boolean",
          initialValue: true,
        }),
        defineField({
          name: "teamIndexable",
          title: "Allow search engines to index Team (/team)",
          type: "boolean",
          initialValue: true,
        }),
        defineField({
          name: "contactIndexable",
          title: "Allow search engines to index Contact (/contact)",
          type: "boolean",
          initialValue: true,
        }),
      ],
    }),
  ],
  preview: {
    prepare() {
      return { title: "Global Site Settings" };
    },
  },
});

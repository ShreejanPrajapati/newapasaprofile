import { defineField, defineType } from "sanity";
import { HomeIcon } from "@sanity/icons";

export const homepageSchema = defineType({
  name: "homepage",
  title: "Homepage",
  type: "document",
  icon: HomeIcon,
  fields: [
    defineField({
      name: "heroSubheading",
      title: "Hero Eyebrow / Tagline",
      type: "string",
      initialValue: "Documenting Culture. Connecting Generations.",
    }),
    defineField({
      name: "heroHeading",
      title: "Hero Heading",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "heroDescription",
      title: "Hero Description",
      type: "text",
      rows: 3,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "heroBackground",
      title: "Hero Background Photograph",
      description:
        "Wide photograph behind the heading, at least 2000 px across and without lettering. Left empty, a still from a Newa Pasa film is shown.",
      type: "image",
      options: { hotspot: true },
      fields: [defineField({ name: "alt", title: "Alt Text", type: "string" })],
    }),
    defineField({
      name: "heroImage",
      title: "Introduction Picture",
      description: "Shown beside the introduction, below the hero.",
      type: "image",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "Alt Text",
          type: "string",
          validation: (rule) => rule.required(),
        }),
        defineField({ name: "caption", title: "Caption", type: "string" }),
        defineField({ name: "credit", title: "Credit", type: "string" }),
      ],
    }),
    defineField({
      name: "introHeading",
      title: "Introduction Heading",
      type: "string",
    }),
    defineField({
      name: "introBody",
      title: "Newa Pasa Introduction",
      type: "text",
      rows: 5,
    }),
    defineField({
      name: "featuredProjects",
      title: "Featured Documentaries & Projects",
      type: "array",
      of: [{ type: "reference", to: [{ type: "project" }] }],
      description: "Manually select projects to highlight on the homepage.",
    }),
    defineField({
      name: "featuredArticles",
      title: "Featured Cultural Articles",
      type: "array",
      of: [{ type: "reference", to: [{ type: "article" }] }],
      description: "Manually select articles to highlight on the homepage.",
    }),
    defineField({
      name: "collaborationHeading",
      title: "Collaboration Section Heading",
      type: "string",
    }),
    defineField({
      name: "collaborationDescription",
      title: "Collaboration Section Description",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "ctaHeading",
      title: "CTA Heading",
      type: "string",
    }),
    defineField({
      name: "ctaDescription",
      title: "CTA Description",
      type: "text",
      rows: 2,
    }),
    defineField({
      name: "ctaButtonText",
      title: "CTA Button Text",
      type: "string",
      initialValue: "Start a Collaboration",
    }),
    defineField({
      name: "ctaButtonHref",
      title: "CTA Button Link",
      type: "string",
      initialValue: "/contact",
    }),
    defineField({
      name: "isIndexable",
      title: "Allow search engines to index this page",
      type: "boolean",
      initialValue: true,
      hidden: true,
      description:
        "Legacy toggle. Use SEO & Social Metadata below for full SEO controls.",
    }),
    defineField({
      name: "seo",
      title: "SEO & Social Metadata",
      type: "seo",
    }),
  ],
  preview: {
    prepare() {
      return { title: "Homepage Configuration" };
    },
  },
});

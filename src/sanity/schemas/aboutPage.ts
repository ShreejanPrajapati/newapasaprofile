import { defineArrayMember, defineField, defineType } from "sanity";
import { InfoOutlineIcon } from "@sanity/icons";

export const aboutPageSchema = defineType({
  name: "aboutPage",
  title: "About Page",
  type: "document",
  icon: InfoOutlineIcon,
  fields: [
    defineField({
      name: "heroTitle",
      title: "Page Heading",
      type: "string",
      initialValue: "About Newa Pasa",
    }),
    defineField({
      name: "heroSubtitle",
      title: "Page Subtitle",
      type: "text",
      rows: 2,
    }),
    defineField({
      name: "storyHeading",
      title: "Our Story Heading",
      type: "string",
      initialValue: "Our Story",
    }),
    defineField({
      name: "ourStory",
      title: "Our Story",
      type: "array",
      of: [defineArrayMember({ type: "block" })],
    }),
    defineField({
      name: "mission",
      title: "Mission",
      type: "text",
      rows: 4,
    }),
    defineField({
      name: "vision",
      title: "Vision",
      type: "text",
      rows: 4,
    }),
    defineField({
      name: "whatWeDo",
      title: "What We Do",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "title", title: "Title", type: "string" }),
            defineField({
              name: "description",
              title: "Description",
              type: "text",
              rows: 3,
            }),
          ],
        }),
      ],
    }),
    defineField({
      name: "approach",
      title: "Our Documentation Approach",
      type: "array",
      of: [defineArrayMember({ type: "block" })],
    }),
    defineField({
      name: "values",
      title: "Our Values",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "title", title: "Value", type: "string" }),
            defineField({
              name: "description",
              title: "Description",
              type: "text",
              rows: 3,
            }),
          ],
        }),
      ],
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
      return { title: "About Page" };
    },
  },
});

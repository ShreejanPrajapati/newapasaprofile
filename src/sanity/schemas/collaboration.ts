import { defineArrayMember, defineField, defineType } from "sanity";
import { EarthGlobeIcon } from "@sanity/icons";

export const collaborationSchema = defineType({
  name: "collaboration",
  title: "Collaboration",
  type: "document",
  icon: EarthGlobeIcon,
  fields: [
    defineField({
      name: "partnerName",
      title: "Partner / Organization Name",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "partnerType",
      title: "Collaboration Type",
      type: "string",
      options: {
        list: [
          { title: "Cultural Organization", value: "cultural" },
          { title: "Brand Collaboration", value: "brand" },
          { title: "Community Project", value: "community" },
          { title: "Academic / Research", value: "academic" },
        ],
      },
      initialValue: "cultural",
    }),
    defineField({
      name: "logo",
      title: "Partner Logo",
      type: "image",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "Alt Text",
          type: "string",
        }),
      ],
    }),
    defineField({
      name: "projectTitle",
      title: "Project Title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      rows: 4,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "images",
      title: "Project Images",
      type: "array",
      of: [
        defineArrayMember({
          type: "image",
          options: { hotspot: true },
          fields: [
            defineField({ name: "alt", title: "Alt Text", type: "string" }),
            defineField({ name: "caption", title: "Caption", type: "string" }),
          ],
        }),
      ],
    }),
    defineField({
      name: "date",
      title: "Collaboration Date",
      type: "date",
    }),
    defineField({
      name: "externalUrl",
      title: "External URL",
      type: "url",
    }),
    defineField({
      name: "featured",
      title: "Featured on Homepage",
      type: "boolean",
      initialValue: false,
    }),
  ],
  preview: {
    select: {
      title: "partnerName",
      subtitle: "projectTitle",
      media: "logo",
    },
  },
});

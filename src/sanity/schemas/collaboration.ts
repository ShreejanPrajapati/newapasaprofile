import { defineArrayMember, defineField, defineType } from "sanity";
import { EarthGlobeIcon } from "@sanity/icons";
import { CollaborationDescriptionInput } from "../components/CollaborationDescriptionInput";
import {
  COLLABORATION_DESCRIPTION_MAX_LENGTH,
  validateCollaborationDescription,
} from "@/lib/collaborations";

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
      name: "featuredImage",
      title: "Featured Image",
      type: "image",
      options: { hotspot: true },
      fields: [
        defineField({ name: "alt", title: "Alt Text", type: "string" }),
        defineField({ name: "caption", title: "Caption", type: "string" }),
      ],
    }),
    defineField({
      name: "projectTitle",
      title: "Project Title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "URL Slug",
      type: "slug",
      options: { source: "projectTitle", maxLength: 96 },
      description: "Optional custom URL slug for the collaboration detail page.",
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      rows: 4,
      components: {
        input: CollaborationDescriptionInput,
      },
      validation: (rule) =>
        rule
          .required()
          .max(COLLABORATION_DESCRIPTION_MAX_LENGTH)
          .custom((value) => {
            const result = validateCollaborationDescription(value);
            return result.valid ? true : result.message || "Invalid description.";
          }),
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
      name: "socialLinks",
      title: "Social Media Links",
      type: "object",
      fields: [
        defineField({ name: "instagram", title: "Instagram URL", type: "url" }),
        defineField({ name: "facebook", title: "Facebook URL", type: "url" }),
        defineField({ name: "youtube", title: "YouTube URL", type: "url" }),
        defineField({ name: "twitter", title: "X / Twitter URL", type: "url" }),
      ],
    }),
    defineField({
      name: "featured",
      title: "Featured on Homepage",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "seo",
      title: "SEO & Social Metadata",
      type: "seo",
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

import { defineArrayMember, defineField, defineType } from "sanity";
import { VideoIcon } from "@sanity/icons";

export const projectSchema = defineType({
  name: "project",
  title: "Project / Documentary",
  type: "document",
  icon: VideoIcon,
  groups: [
    { name: "content", title: "Project Details", default: true },
    { name: "media", title: "Media & Gallery" },
    { name: "publishing", title: "Publishing" },
    { name: "seo", title: "SEO & Social" },
  ],
  fields: [
    defineField({
      name: "title",
      title: "Project Title",
      type: "string",
      group: "content",
      validation: (rule) => rule.required().min(3).max(160),
    }),
    defineField({
      name: "slug",
      title: "URL Slug",
      type: "slug",
      group: "content",
      options: { source: "title", maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      group: "content",
      options: {
        list: [
          { title: "Documentaries", value: "documentaries" },
          { title: "Festivals & Traditions", value: "festivals-traditions" },
          { title: "Architecture & Heritage", value: "architecture-heritage" },
          { title: "Photography", value: "photography" },
          { title: "Promotional Projects", value: "promotional-projects" },
          { title: "Heritage Walks", value: "heritage-walks" },
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "summary",
      title: "Summary",
      type: "text",
      rows: 3,
      group: "content",
      validation: (rule) => rule.required().min(20).max(400),
    }),
    defineField({
      name: "description",
      title: "Detailed Description",
      type: "array",
      group: "content",
      of: [
        defineArrayMember({ type: "block" }),
        defineArrayMember({
          type: "image",
          options: { hotspot: true },
          fields: [
            defineField({ name: "alt", title: "Alt Text", type: "string" }),
            defineField({ name: "caption", title: "Caption", type: "string" }),
            defineField({ name: "credit", title: "Credit", type: "string" }),
          ],
        }),
      ],
    }),
    defineField({
      name: "projectDate",
      title: "Project Date",
      type: "date",
      group: "content",
    }),
    defineField({
      name: "collaborators",
      title: "Collaborators",
      type: "array",
      of: [{ type: "string" }],
      group: "content",
    }),
    defineField({
      name: "credits",
      title: "Credits",
      type: "text",
      rows: 3,
      group: "content",
    }),
    defineField({
      name: "coverImage",
      title: "Cover Image",
      type: "image",
      group: "media",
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
      name: "youtubeUrl",
      title: "YouTube Video URL",
      type: "url",
      group: "media",
      description: "Optional documentary or visual film hosted on YouTube.",
    }),
    defineField({
      name: "gallery",
      title: "Image Gallery",
      type: "array",
      group: "media",
      of: [
        defineArrayMember({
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
      ],
    }),
    defineField({
      name: "featured",
      title: "Featured Project",
      type: "boolean",
      initialValue: false,
      group: "publishing",
    }),
    defineField({
      name: "status",
      title: "Publishing Status",
      type: "string",
      group: "publishing",
      options: {
        list: [
          { title: "Draft", value: "draft" },
          { title: "In Review", value: "in_review" },
          { title: "Published", value: "published" },
          { title: "Archived", value: "archived" },
        ],
        layout: "radio",
      },
      initialValue: "draft",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "seo",
      title: "SEO Settings",
      type: "seo",
      group: "seo",
    }),
  ],
  preview: {
    select: {
      title: "title",
      category: "category",
      status: "status",
      media: "coverImage",
    },
    prepare({ title, category, status, media }) {
      return {
        title: title || "Untitled Project",
        subtitle: `${(status || "draft").toUpperCase()} · ${category || "Uncategorized"}`,
        media,
      };
    },
  },
});

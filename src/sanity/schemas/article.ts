import { defineArrayMember, defineField, defineType } from "sanity";
import { DocumentTextIcon } from "@sanity/icons";

export const articleSchema = defineType({
  name: "article",
  title: "Article",
  type: "document",
  icon: DocumentTextIcon,
  groups: [
    { name: "editorial", title: "Editorial Content", default: true },
    { name: "metadata", title: "Classification & Credits" },
    { name: "publishing", title: "Publishing Workflow" },
    { name: "seo", title: "SEO & Social" },
  ],
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      group: "editorial",
      validation: (rule) => rule.required().min(5).max(180),
    }),
    defineField({
      name: "slug",
      title: "URL Slug",
      type: "slug",
      group: "editorial",
      options: {
        source: "title",
        maxLength: 96,
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "excerpt",
      title: "Short Description / Excerpt",
      type: "text",
      rows: 3,
      group: "editorial",
      description:
        "Concise summary shown on article cards, introductions, and as the default SEO description.",
      validation: (rule) => rule.required().min(20).max(400),
    }),
    defineField({
      name: "coverImage",
      title: "Cover Image",
      type: "image",
      group: "editorial",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "Alt Text",
          type: "string",
          description: "Required for accessibility and SEO.",
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: "caption",
          title: "Image Caption",
          type: "string",
        }),
        defineField({
          name: "credit",
          title: "Photographer / Archive Credit",
          type: "string",
        }),
      ],
    }),
    defineField({
      name: "body",
      title: "Article Content",
      type: "array",
      group: "editorial",
      description:
        "Supports English, Nepali Devanagari, and Nepal Bhasa Unicode long-form documentation.",
      of: [
        defineArrayMember({
          type: "block",
          styles: [
            { title: "Normal", value: "normal" },
            { title: "Heading 1", value: "h1" },
            { title: "Heading 2", value: "h2" },
            { title: "Heading 3", value: "h3" },
            { title: "Quote", value: "blockquote" },
          ],
          lists: [
            { title: "Bullet", value: "bullet" },
            { title: "Numbered", value: "number" },
          ],
          marks: {
            decorators: [
              { title: "Bold", value: "strong" },
              { title: "Italic", value: "em" },
            ],
            annotations: [
              {
                name: "link",
                type: "object",
                title: "Hyperlink",
                fields: [
                  defineField({
                    name: "href",
                    type: "url",
                    title: "URL",
                    validation: (rule) =>
                      rule.uri({
                        allowRelative: true,
                        scheme: ["http", "https", "mailto"],
                      }),
                  }),
                  defineField({
                    name: "openInNewTab",
                    type: "boolean",
                    title: "Open in new tab",
                    initialValue: true,
                  }),
                ],
              },
            ],
          },
        }),
        defineArrayMember({
          type: "image",
          title: "Image",
          options: { hotspot: true },
          fields: [
            defineField({
              name: "alt",
              title: "Alt Text",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "caption",
              title: "Caption",
              type: "string",
            }),
            defineField({
              name: "credit",
              title: "Photo Credit",
              type: "string",
            }),
          ],
        }),
        defineArrayMember({
          name: "youtubeEmbed",
          title: "YouTube Embed",
          type: "object",
          fields: [
            defineField({
              name: "url",
              title: "YouTube Video URL",
              type: "url",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "caption",
              title: "Video Caption",
              type: "string",
            }),
          ],
          preview: {
            select: { title: "caption", subtitle: "url" },
            prepare({ title, subtitle }) {
              return {
                title: title || "YouTube Documentary / Clip",
                subtitle: subtitle || "",
              };
            },
          },
        }),
        defineArrayMember({
          name: "referenceLink",
          title: "Inline Reference Link",
          type: "object",
          fields: [
            defineField({
              name: "title",
              title: "Title",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "source",
              title: "Source / Archive",
              type: "string",
            }),
            defineField({
              name: "url",
              title: "URL",
              type: "url",
              validation: (rule) => rule.required(),
            }),
          ],
        }),
        defineArrayMember({
          name: "callout",
          title: "Editorial Callout",
          type: "object",
          fields: [
            defineField({
              name: "tone",
              title: "Style",
              type: "string",
              options: {
                list: [
                  { title: "Cultural Note", value: "heritage" },
                  { title: "Historical Context", value: "context" },
                  { title: "Editorial Note", value: "note" },
                ],
              },
              initialValue: "heritage",
            }),
            defineField({
              name: "title",
              title: "Heading",
              type: "string",
            }),
            defineField({
              name: "content",
              title: "Content",
              type: "text",
              rows: 3,
              validation: (rule) => rule.required(),
            }),
          ],
        }),
      ],
    }),
    defineField({
      name: "references",
      title: "Article References & Sources",
      type: "array",
      group: "editorial",
      description:
        "Sources, archival citations, and further reading displayed at the bottom of the article.",
      of: [
        defineArrayMember({
          type: "object",
          name: "referenceItem",
          fields: [
            defineField({
              name: "title",
              title: "Reference Title",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "source",
              title: "Source or Publication Name",
              type: "string",
            }),
            defineField({
              name: "url",
              title: "External URL",
              type: "url",
            }),
            defineField({
              name: "notes",
              title: "Notes",
              type: "text",
              rows: 2,
            }),
          ],
          preview: {
            select: { title: "title", subtitle: "source" },
          },
        }),
      ],
    }),
    defineField({
      name: "author",
      title: "Author",
      type: "reference",
      to: [{ type: "teamMember" }],
      group: "metadata",
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "reference",
      to: [{ type: "category" }],
      group: "metadata",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "tags",
      title: "Tags",
      type: "array",
      of: [{ type: "reference", to: [{ type: "tag" }] }],
      group: "metadata",
    }),
    defineField({
      name: "featured",
      title: "Featured Article",
      type: "boolean",
      initialValue: false,
      group: "metadata",
    }),
    defineField({
      name: "status",
      title: "Editorial Status",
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
      name: "publishedAt",
      title: "Publication Date",
      type: "datetime",
      group: "publishing",
    }),
    defineField({
      name: "updatedAt",
      title: "Last Updated Date",
      type: "datetime",
      group: "publishing",
    }),
    defineField({
      name: "seo",
      title: "SEO Settings",
      type: "seo",
      group: "seo",
    }),
  ],
  orderings: [
    {
      title: "Publication Date (Newest)",
      name: "publishedAtDesc",
      by: [{ field: "publishedAt", direction: "desc" }],
    },
  ],
  preview: {
    select: {
      title: "title",
      author: "author.name",
      status: "status",
      media: "coverImage",
    },
    prepare({ title, author, status, media }) {
      const statusLabel = status ? status.replace("_", " ").toUpperCase() : "DRAFT";
      return {
        title: title || "Untitled Article",
        subtitle: `${statusLabel}${author ? ` · ${author}` : ""}`,
        media,
      };
    },
  },
});

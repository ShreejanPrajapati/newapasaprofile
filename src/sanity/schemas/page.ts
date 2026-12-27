import { defineArrayMember, defineField, defineType } from "sanity";
import { DocumentIcon } from "@sanity/icons";
import { isReservedPageSlug } from "@/lib/navigation";

export const pageSchema = defineType({
  name: "page",
  title: "Page",
  type: "document",
  icon: DocumentIcon,
  groups: [
    { name: "content", title: "Page Content", default: true },
    { name: "navigation", title: "Navigation & Placement" },
    { name: "seo", title: "SEO Settings" },
  ],
  fields: [
    defineField({
      name: "title",
      title: "Page Title",
      type: "string",
      group: "content",
      validation: (rule) => rule.required().min(2).max(160),
    }),
    defineField({
      name: "slug",
      title: "URL Slug",
      type: "slug",
      group: "content",
      options: { source: "title", maxLength: 96 },
      description:
        "URL path for this page (e.g. /privacy-policy). Reserved routes (about, work, articles, studio, api, etc.) cannot be used.",
      validation: (rule) =>
        rule.required().custom((slugValue) => {
          const current = slugValue?.current?.trim();
          if (!current) return "URL Slug is required.";
          if (isReservedPageSlug(current)) {
            return `"${current}" is a reserved route. Choose a different slug.`;
          }
          if (!/^[a-z0-9-]+$/.test(current)) {
            return "Slug may only contain lowercase letters, numbers, and hyphens.";
          }
          return true;
        }),
    }),
    defineField({
      name: "subtitle",
      title: "Subtitle / Summary",
      type: "text",
      rows: 2,
      group: "content",
      description: "Optional lead summary shown below the page heading.",
    }),
    defineField({
      name: "coverImage",
      title: "Featured Image (Optional)",
      type: "image",
      group: "content",
      options: { hotspot: true },
      fields: [
        defineField({ name: "alt", title: "Alt Text", type: "string" }),
        defineField({ name: "caption", title: "Caption", type: "string" }),
      ],
    }),
    defineField({
      name: "content",
      title: "Page Content",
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
          ],
        }),
      ],
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: "status",
      title: "Status",
      type: "string",
      group: "navigation",
      options: {
        list: [
          { title: "Draft", value: "draft" },
          { title: "Published", value: "published" },
        ],
        layout: "radio",
      },
      initialValue: "draft",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "showInHeader",
      title: "Show in Header Menu",
      type: "boolean",
      group: "navigation",
      initialValue: false,
    }),
    defineField({
      name: "headerPlacement",
      title: "Header Menu Placement",
      type: "string",
      group: "navigation",
      options: {
        list: [
          { title: "Top-level link", value: "top_level" },
          { title: "Dropdown parent (holds child items)", value: "dropdown_parent" },
          { title: "Submenu / Dropdown item", value: "submenu_item" },
        ],
        layout: "radio",
      },
      initialValue: "top_level",
      hidden: ({ document }) => !document?.showInHeader,
    }),
    defineField({
      name: "parentPage",
      title: "Parent Dropdown Menu",
      type: "reference",
      group: "navigation",
      to: [{ type: "page" }],
      options: {
        filter: ({ document }) => {
          const cleanId = (document?._id || "").replace(/^drafts\./, "");
          return {
            filter:
              'headerPlacement == "dropdown_parent" && _id != $id && _id != $draftId',
            params: {
              id: cleanId,
              draftId: `drafts.${cleanId}`,
            },
          };
        },
      },
      hidden: ({ document }) =>
        !document?.showInHeader || document?.headerPlacement !== "submenu_item",
      validation: (rule) =>
        rule.custom((value, context) => {
          const doc = context.document as {
            _id?: string;
            showInHeader?: boolean;
            headerPlacement?: string;
          };
          if (!doc?.showInHeader || doc?.headerPlacement !== "submenu_item") {
            return true;
          }
          if (!value?._ref) {
            return "Select a parent dropdown page for this submenu item.";
          }
          const selfId = (doc._id || "").replace(/^drafts\./, "");
          const refId = value._ref.replace(/^drafts\./, "");
          if (selfId && refId === selfId) {
            return "A page cannot be its own parent.";
          }
          return true;
        }),
    }),
    defineField({
      name: "showInFooter",
      title: "Show in Footer",
      type: "boolean",
      group: "navigation",
      initialValue: false,
    }),
    defineField({
      name: "footerSection",
      title: "Footer Section / Group",
      type: "string",
      group: "navigation",
      options: {
        list: [
          { title: "Company", value: "Company" },
          { title: "Resources", value: "Resources" },
          { title: "Legal", value: "Legal" },
          { title: "Community", value: "Community" },
        ],
      },
      initialValue: "Company",
      hidden: ({ document }) => !document?.showInFooter,
    }),
    defineField({
      name: "menuOrder",
      title: "Menu Order",
      type: "number",
      group: "navigation",
      initialValue: 0,
      description: "Lower numbers appear first in header, dropdowns, and footer.",
      validation: (rule) => rule.integer(),
    }),
    defineField({
      name: "menuLabel",
      title: "Menu Label Override (Optional)",
      type: "string",
      group: "navigation",
      description: "Overrides the page title in navigation menus if provided.",
    }),
    defineField({
      name: "openInNewTab",
      title: "Open in New Tab",
      type: "boolean",
      group: "navigation",
      initialValue: false,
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
      title: "Menu Order",
      name: "menuOrderAsc",
      by: [{ field: "menuOrder", direction: "asc" }],
    },
  ],
  preview: {
    select: {
      title: "title",
      slug: "slug.current",
      status: "status",
      showInHeader: "showInHeader",
      showInFooter: "showInFooter",
    },
    prepare({ title, slug, status, showInHeader, showInFooter }) {
      const placements = [
        showInHeader ? "Header" : null,
        showInFooter ? "Footer" : null,
      ]
        .filter(Boolean)
        .join(" & ");
      return {
        title: title || "Untitled Page",
        subtitle: `/${slug || ""} · ${(status || "draft").toUpperCase()}${placements ? ` · ${placements}` : ""}`,
      };
    },
  },
});

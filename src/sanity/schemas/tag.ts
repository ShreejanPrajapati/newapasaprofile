import { defineField, defineType } from "sanity";
import { HashIcon } from "@sanity/icons";

export const tagSchema = defineType({
  name: "tag",
  title: "Tag",
  type: "document",
  icon: HashIcon,
  fields: [
    defineField({
      name: "name",
      title: "Tag Name",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "name", maxLength: 64 },
      validation: (rule) => rule.required(),
    }),
  ],
});

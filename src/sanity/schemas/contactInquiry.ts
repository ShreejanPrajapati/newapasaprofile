import { defineField, defineType } from "sanity";
import { EnvelopeIcon } from "@sanity/icons";

export const contactInquirySchema = defineType({
  name: "contactInquiry",
  title: "Contact Inquiry",
  type: "document",
  icon: EnvelopeIcon,
  fields: [
    defineField({
      name: "inquiryType",
      title: "Inquiry Type",
      type: "string",
      options: {
        list: [
          { title: "General Inquiry", value: "general" },
          { title: "Collaboration Proposal", value: "collaboration" },
        ],
      },
      readOnly: true,
    }),
    defineField({
      name: "name",
      title: "Sender Name",
      type: "string",
      readOnly: true,
    }),
    defineField({
      name: "email",
      title: "Sender Email",
      type: "string",
      readOnly: true,
    }),
    defineField({
      name: "organization",
      title: "Organization",
      type: "string",
      readOnly: true,
    }),
    defineField({
      name: "subject",
      title: "Subject",
      type: "string",
      readOnly: true,
    }),
    defineField({
      name: "message",
      title: "Message",
      type: "text",
      rows: 6,
      readOnly: true,
    }),
    defineField({
      name: "status",
      title: "Status",
      type: "string",
      options: {
        list: [
          { title: "New", value: "new" },
          { title: "Replied", value: "replied" },
          { title: "Archived", value: "archived" },
        ],
      },
      initialValue: "new",
    }),
    defineField({
      name: "submittedAt",
      title: "Submitted At",
      type: "datetime",
      readOnly: true,
    }),
  ],
  orderings: [
    {
      title: "Newest First",
      name: "submittedAtDesc",
      by: [{ field: "submittedAt", direction: "desc" }],
    },
  ],
  preview: {
    select: {
      title: "name",
      subtitle: "subject",
      email: "email",
      inquiryType: "inquiryType",
    },
    prepare({ title, subtitle, email, inquiryType }) {
      return {
        title: `${title || "Unknown"} (${inquiryType || "general"})`,
        subtitle: subtitle || email || "",
      };
    },
  },
});

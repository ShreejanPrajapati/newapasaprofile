import { type SchemaTypeDefinition } from "sanity";
import { seoObject } from "./objects/seo";
import { articleSchema } from "./article";
import { projectSchema } from "./project";
import { teamMemberSchema } from "./teamMember";
import { collaborationSchema } from "./collaboration";
import { categorySchema } from "./category";
import { tagSchema } from "./tag";
import { homepageSchema } from "./homepage";
import { aboutPageSchema } from "./aboutPage";
import { siteSettingsSchema } from "./siteSettings";
import { contactInquirySchema } from "./contactInquiry";
import { pageSchema } from "./page";

export const schemaTypes: SchemaTypeDefinition[] = [
  // Objects
  seoObject,

  // Editorial & Content Documents
  articleSchema,
  projectSchema,
  teamMemberSchema,
  collaborationSchema,
  pageSchema,
  contactInquirySchema,
  categorySchema,
  tagSchema,

  // Singleton Website Management Documents
  homepageSchema,
  aboutPageSchema,
  siteSettingsSchema,
];

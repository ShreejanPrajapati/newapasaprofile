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

export const schemaTypes: SchemaTypeDefinition[] = [
  // Objects
  seoObject,

  // Editorial & Content Documents
  articleSchema,
  projectSchema,
  teamMemberSchema,
  collaborationSchema,
  categorySchema,
  tagSchema,

  // Singleton Website Management Documents
  homepageSchema,
  aboutPageSchema,
  siteSettingsSchema,
];

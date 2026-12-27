import type { StructureResolver } from "sanity/structure";
import {
  CogIcon,
  DocumentIcon,
  DocumentTextIcon,
  EarthGlobeIcon,
  EnvelopeIcon,
  HashIcon,
  HomeIcon,
  ImageIcon,
  InfoOutlineIcon,
  TagIcon,
  UsersIcon,
  VideoIcon,
} from "@sanity/icons";

const SINGLETON_TYPES = new Set(["homepage", "aboutPage", "siteSettings"]);

export const structure: StructureResolver = (S) =>
  S.list()
    .title("Newa Pasa Studio")
    .items([
      // 1. Content Management
      S.listItem()
        .title("Articles")
        .icon(DocumentTextIcon)
        .child(
          S.list()
            .title("Editorial Articles")
            .items([
              S.listItem()
                .title("All Articles")
                .child(S.documentTypeList("article").title("All Articles")),
              S.listItem()
                .title("Drafts")
                .child(
                  S.documentList()
                    .title("Draft Articles")
                    .filter('_type == "article" && status == "draft"')
                ),
              S.listItem()
                .title("In Review")
                .child(
                  S.documentList()
                    .title("Articles In Review")
                    .filter('_type == "article" && status == "in_review"')
                ),
              S.listItem()
                .title("Published")
                .child(
                  S.documentList()
                    .title("Published Articles")
                    .filter('_type == "article" && status == "published"')
                ),
              S.listItem()
                .title("Archived")
                .child(
                  S.documentList()
                    .title("Archived Articles")
                    .filter('_type == "article" && status == "archived"')
                ),
            ])
        ),

      S.documentTypeListItem("project")
        .title("Projects / Our Work")
        .icon(VideoIcon),

      S.documentTypeListItem("teamMember")
        .title("Team Members")
        .icon(UsersIcon),

      S.documentTypeListItem("collaboration")
        .title("Collaborations")
        .icon(EarthGlobeIcon),

      S.documentTypeListItem("page")
        .title("Pages & Navigation")
        .icon(DocumentIcon),

      S.documentTypeListItem("contactInquiry")
        .title("Contact Inquiries")
        .icon(EnvelopeIcon),

      S.documentTypeListItem("category")
        .title("Categories")
        .icon(TagIcon),

      S.documentTypeListItem("tag")
        .title("Tags")
        .icon(HashIcon),

      S.divider(),

      // 2. Website Management (Singletons)
      S.listItem()
        .title("Homepage")
        .icon(HomeIcon)
        .child(
          S.document()
            .schemaType("homepage")
            .documentId("homepage")
            .title("Homepage")
        ),

      S.listItem()
        .title("About Page")
        .icon(InfoOutlineIcon)
        .child(
          S.document()
            .schemaType("aboutPage")
            .documentId("aboutPage")
            .title("About Page")
        ),

      S.listItem()
        .title("Global Site & Contact Settings")
        .icon(CogIcon)
        .child(
          S.document()
            .schemaType("siteSettings")
            .documentId("siteSettings")
            .title("Global Site Settings")
        ),

      S.divider(),

      // 3. Media
      S.listItem()
        .title("Media Library")
        .icon(ImageIcon)
        .child(
          S.list()
            .title("Media & References")
            .items([
              S.listItem()
                .title("Image Assets")
                .icon(ImageIcon)
                .child(
                  S.documentList()
                    .title("Uploaded Images")
                    .filter('_type == "sanity.imageAsset"')
                ),
              S.listItem()
                .title("Video References (YouTube)")
                .icon(VideoIcon)
                .child(
                  S.documentList()
                    .title("Projects with Video")
                    .filter('_type == "project" && defined(youtubeUrl)')
                ),
            ])
        ),

      // Filter out singletons from default fallback
      ...S.documentTypeListItems().filter(
        (listItem) =>
          !SINGLETON_TYPES.has(listItem.getId() || "") &&
          ![
            "article",
            "project",
            "teamMember",
            "collaboration",
            "page",
            "contactInquiry",
            "category",
            "tag",
          ].includes(listItem.getId() || "")
      ),
    ]);

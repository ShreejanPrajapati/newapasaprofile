"use client";

import React from "react";
import { ObjectInputProps, useFormValue } from "sanity";
import { Card, Stack, Text, Box, Flex, Badge } from "@sanity/ui";

import { resolveIsFollowable, resolveIsIndexable } from "@/lib/metadata";

export function SeoPreviewInput(props: ObjectInputProps) {
  const docTitle = (useFormValue(["title"]) as string) || "";
  const docProjectTitle = (useFormValue(["projectTitle"]) as string) || "";
  const docName = (useFormValue(["name"]) as string) || "";
  const docHeroHeading = (useFormValue(["heroHeading"]) as string) || "";
  const docHeroTitle = (useFormValue(["heroTitle"]) as string) || "";
  const rawExcerpt = useFormValue(["excerpt"]) as string | undefined;
  const rawSummary = useFormValue(["summary"]) as string | undefined;
  const rawDescription = useFormValue(["description"]) as string | undefined;
  const rawHeroDesc = useFormValue(["heroDescription"]) as string | undefined;
  const rawHeroSubtitle = useFormValue(["heroSubtitle"]) as string | undefined;
  const docExcerpt =
    rawExcerpt || rawSummary || rawDescription || rawHeroDesc || rawHeroSubtitle || "";
  const docSlugObj = useFormValue(["slug"]) as { current?: string } | undefined;
  const docType = (useFormValue(["_type"]) as string) || "article";

  const seoValue = (props.value || {}) as {
    isIndexable?: boolean;
    isFollowable?: boolean;
    metaTitle?: string;
    metaDescription?: string;
    canonicalUrl?: string;
    ogTitle?: string;
    ogDescription?: string;
    noIndex?: boolean;
    noFollow?: boolean;
  };
  const isIndexable = resolveIsIndexable(undefined, seoValue);
  const isFollowable = resolveIsFollowable(seoValue);

  const slug = docSlugObj?.current || "your-slug";
  const generatedUrlByType: Record<string, string> = {
    article: `https://newapasa.vercel.app/articles/${slug}`,
    project: `https://newapasa.vercel.app/work/${slug}`,
    collaboration: `https://newapasa.vercel.app/collaborations/${slug}`,
    category: `https://newapasa.vercel.app/articles/category/${slug}`,
    homepage: "https://newapasa.vercel.app/",
    aboutPage: "https://newapasa.vercel.app/about",
    siteSettings: "https://newapasa.vercel.app/",
  };
  const generatedUrl =
    generatedUrlByType[docType] || `https://newapasa.vercel.app/${slug}`;

  const fallbackDocTitle =
    docTitle ||
    docProjectTitle ||
    docName ||
    docHeroTitle ||
    docHeroHeading ||
    "Untitled Document";

  const effectiveTitle = seoValue.metaTitle || fallbackDocTitle;
  const effectiveDescription =
    seoValue.metaDescription ||
    docExcerpt ||
    "Add a meta description or excerpt to preview how this page appears in search results.";
  const effectiveUrl = seoValue.canonicalUrl || generatedUrl;

  const ogTitle = seoValue.ogTitle || effectiveTitle;
  const ogDescription = seoValue.ogDescription || effectiveDescription;

  const titleLen = effectiveTitle.length;
  const descLen = effectiveDescription.length;

  const titleTone =
    titleLen === 0
      ? "default"
      : titleLen <= 60
        ? "positive"
        : "caution";
  const descTone =
    descLen === 0
      ? "default"
      : descLen >= 120 && descLen <= 160
        ? "positive"
        : "caution";

  return (
    <Stack space={4}>
      {props.renderDefault(props)}

      <Card padding={4} radius={2} border tone="transparent">
        <Stack space={4}>
          <Flex align="center" justify="space-between" wrap="wrap" gap={2}>
            <Text size={1} weight="semibold">
              Search & Social Preview
            </Text>
            <Flex gap={2}>
              <Badge tone={titleTone}>
                Title: {titleLen}/60 rec.
              </Badge>
              <Badge tone={descTone}>
                Description: {descLen}/160 rec.
              </Badge>
              <Badge tone={isIndexable ? "positive" : "critical"}>
                {isIndexable ? "index" : "noindex"},{" "}
                {isFollowable ? "follow" : "nofollow"}
              </Badge>
            </Flex>
          </Flex>

          {/* Google Search Preview */}
          <Card padding={3} radius={2} border style={{ backgroundColor: "#ffffff" }}>
            <Stack space={2}>
              <Text size={0} muted>
                Google Search Result Preview
              </Text>
              <Box>
                <div
                  style={{
                    fontSize: "12px",
                    color: "#202124",
                    marginBottom: "2px",
                    wordBreak: "break-all",
                  }}
                >
                  {effectiveUrl}
                </div>
                <div
                  style={{
                    fontSize: "18px",
                    lineHeight: "1.3",
                    color: "#1a0dab",
                    fontWeight: 500,
                    marginBottom: "4px",
                  }}
                >
                  {effectiveTitle}
                </div>
                <div
                  style={{
                    fontSize: "13px",
                    lineHeight: "1.5",
                    color: "#4d5156",
                  }}
                >
                  {effectiveDescription.slice(0, 165)}
                  {effectiveDescription.length > 165 ? "…" : ""}
                </div>
              </Box>
            </Stack>
          </Card>

          {/* Social Sharing Preview */}
          <Card padding={3} radius={2} border style={{ backgroundColor: "#fbf8f3" }}>
            <Stack space={2}>
              <Text size={0} muted>
                Social Sharing Card Preview (Open Graph)
              </Text>
              <Box>
                <div
                  style={{
                    fontSize: "11px",
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                    color: "#8c2318",
                    marginBottom: "4px",
                  }}
                >
                  newapasa.vercel.app
                </div>
                <div
                  style={{
                    fontSize: "15px",
                    fontWeight: 600,
                    color: "#1c1b19",
                    marginBottom: "4px",
                  }}
                >
                  {ogTitle}
                </div>
                <div
                  style={{
                    fontSize: "13px",
                    color: "#57534e",
                    lineHeight: "1.45",
                  }}
                >
                  {ogDescription.slice(0, 140)}
                  {ogDescription.length > 140 ? "…" : ""}
                </div>
              </Box>
            </Stack>
          </Card>
        </Stack>
      </Card>
    </Stack>
  );
}

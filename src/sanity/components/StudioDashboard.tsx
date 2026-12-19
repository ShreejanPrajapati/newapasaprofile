"use client";

import React, { useEffect, useState } from "react";
import { useClient } from "sanity";
import { IntentLink } from "sanity/router";
import {
  Badge,
  Box,
  Button,
  Card,
  Container,
  Flex,
  Grid,
  Heading,
  Spinner,
  Stack,
  Text,
} from "@sanity/ui";
import { AddIcon, DocumentTextIcon, VideoIcon, UsersIcon } from "@sanity/icons";
import { apiVersion } from "../env";

interface DashboardStats {
  totalArticles: number;
  publishedArticles: number;
  draftArticles: number;
  totalProjects: number;
  recentItems: {
    _id: string;
    _type: string;
    title: string;
    status?: string;
    _updatedAt: string;
  }[];
}

export function StudioDashboard() {
  const client = useClient({ apiVersion });
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    async function loadStats() {
      try {
        const result = await client.fetch<DashboardStats>(`{
          "totalArticles": count(*[_type == "article" && !(_id in path("drafts.**"))]),
          "publishedArticles": count(*[_type == "article" && status == "published" && !(_id in path("drafts.**"))]),
          "draftArticles": count(*[_type == "article" && (status in ["draft", "in_review"] || _id in path("drafts.**"))]),
          "totalProjects": count(*[_type == "project" && !(_id in path("drafts.**"))]),
          "recentItems": *[_type in ["article", "project"]] | order(_updatedAt desc)[0...6] {
            _id,
            _type,
            title,
            status,
            _updatedAt
          }
        }`);
        if (active) {
          setStats(result);
          setLoading(false);
        }
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error ? err.message : "Failed to load CMS statistics."
          );
          setLoading(false);
        }
      }
    }
    loadStats();
    return () => {
      active = false;
    };
  }, [client]);

  return (
    <Box padding={5} style={{ minHeight: "100%", backgroundColor: "#fbf8f3" }}>
      <Container width={3}>
        <Stack space={5}>
          {/* Brand Header */}
          <Card padding={4} radius={2} border style={{ backgroundColor: "#ffffff" }}>
            <Flex
              align="center"
              justify="space-between"
              wrap="wrap"
              gap={3}
            >
              <Stack space={2}>
                <Text
                  size={1}
                  weight="semibold"
                  style={{ color: "#8c2318", letterSpacing: "0.08em" }}
                >
                  NEWA PASA EDITORIAL CMS
                </Text>
                <Heading size={3}>Cultural Archive Dashboard</Heading>
                <Text size={1} muted>
                  Documenting Culture. Connecting Generations. Manage research
                  articles, documentaries, and site pages.
                </Text>
              </Stack>
              <Flex gap={2} wrap="wrap">
                <IntentLink intent="create" params={{ type: "article" }}>
                  <Button
                    icon={AddIcon}
                    text="New Article"
                    tone="primary"
                    style={{ backgroundColor: "#8c2318" }}
                  />
                </IntentLink>
                <IntentLink intent="create" params={{ type: "project" }}>
                  <Button
                    icon={VideoIcon}
                    text="New Project"
                    mode="ghost"
                  />
                </IntentLink>
                <IntentLink intent="create" params={{ type: "teamMember" }}>
                  <Button
                    icon={UsersIcon}
                    text="New Team Member"
                    mode="ghost"
                  />
                </IntentLink>
              </Flex>
            </Flex>
          </Card>

          {/* Live CMS Statistics */}
          {loading ? (
            <Flex align="center" justify="center" padding={6}>
              <Spinner />
            </Flex>
          ) : error ? (
            <Card padding={4} tone="critical" border radius={2}>
              <Text size={1}>Unable to load live statistics: {error}</Text>
            </Card>
          ) : (
            <>
              <Grid columns={[1, 2, 4]} gap={3}>
                <Card padding={4} radius={2} border style={{ backgroundColor: "#ffffff" }}>
                  <Stack space={2}>
                    <Text size={1} muted>
                      Total Articles
                    </Text>
                    <Heading size={3}>{stats?.totalArticles ?? 0}</Heading>
                  </Stack>
                </Card>
                <Card padding={4} radius={2} border style={{ backgroundColor: "#ffffff" }}>
                  <Stack space={2}>
                    <Text size={1} muted>
                      Published Articles
                    </Text>
                    <Heading size={3} style={{ color: "#15803d" }}>
                      {stats?.publishedArticles ?? 0}
                    </Heading>
                  </Stack>
                </Card>
                <Card padding={4} radius={2} border style={{ backgroundColor: "#ffffff" }}>
                  <Stack space={2}>
                    <Text size={1} muted>
                      Drafts & In Review
                    </Text>
                    <Heading size={3} style={{ color: "#b08836" }}>
                      {stats?.draftArticles ?? 0}
                    </Heading>
                  </Stack>
                </Card>
                <Card padding={4} radius={2} border style={{ backgroundColor: "#ffffff" }}>
                  <Stack space={2}>
                    <Text size={1} muted>
                      Projects & Documentaries
                    </Text>
                    <Heading size={3}>{stats?.totalProjects ?? 0}</Heading>
                  </Stack>
                </Card>
              </Grid>

              {/* Recent Content */}
              <Card padding={4} radius={2} border style={{ backgroundColor: "#ffffff" }}>
                <Stack space={4}>
                  <Flex align="center" justify="space-between">
                    <Heading size={1}>Recent Content</Heading>
                    <Text size={1} muted>
                      Latest updates across Articles & Projects
                    </Text>
                  </Flex>

                  {stats?.recentItems && stats.recentItems.length > 0 ? (
                    <Stack space={2}>
                      {stats.recentItems.map((item) => {
                        const cleanId = item._id.replace(/^drafts\./, "");
                        return (
                          <IntentLink
                            key={item._id}
                            intent="edit"
                            params={{ id: cleanId, type: item._type }}
                            style={{ textDecoration: "none", color: "inherit" }}
                          >
                            <Card
                              padding={3}
                              radius={1}
                              border
                              tone="transparent"
                            >
                              <Flex
                                align="center"
                                justify="space-between"
                                gap={3}
                              >
                                <Flex align="center" gap={3}>
                                  {item._type === "project" ? (
                                    <VideoIcon />
                                  ) : (
                                    <DocumentTextIcon />
                                  )}
                                  <Stack space={1}>
                                    <Text size={1} weight="semibold">
                                      {item.title || "Untitled"}
                                    </Text>
                                    <Text size={0} muted>
                                      {item._type.toUpperCase()} · Updated{" "}
                                      {new Date(
                                        item._updatedAt
                                      ).toLocaleDateString()}
                                    </Text>
                                  </Stack>
                                </Flex>
                                <Badge
                                  tone={
                                    item.status === "published"
                                      ? "positive"
                                      : item.status === "in_review"
                                        ? "caution"
                                        : "default"
                                  }
                                >
                                  {(item.status || "draft")
                                    .replace("_", " ")
                                    .toUpperCase()}
                                </Badge>
                              </Flex>
                            </Card>
                          </IntentLink>
                        );
                      })}
                    </Stack>
                  ) : (
                    <Text size={1} muted>
                      No articles or projects yet. Use the quick-create buttons
                      above to publish your first cultural story.
                    </Text>
                  )}
                </Stack>
              </Card>
            </>
          )}
        </Stack>
      </Container>
    </Box>
  );
}

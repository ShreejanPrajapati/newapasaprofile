"use client";

import React, { useCallback, useEffect, useState } from "react";
import { useClient } from "sanity";
import { IntentLink } from "sanity/router";
import {
  Badge,
  Box,
  Button,
  Card,
  Container,
  Dialog,
  Flex,
  Grid,
  Heading,
  Select,
  Spinner,
  Stack,
  Tab,
  TabList,
  TabPanel,
  Text,
  TextInput,
} from "@sanity/ui";
import {
  AddIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CopyIcon,
  DocumentIcon,
  DocumentTextIcon,
  EarthGlobeIcon,
  EditIcon,
  PublishIcon,
  SearchIcon,
  TrashIcon,
  UnpublishIcon,
  UsersIcon,
  VideoIcon,
} from "@sanity/icons";
import { apiVersion } from "../env";
import { useDebounce } from "@/hooks/useDebounce";
import { buildPaginationMeta, getPageNumbers } from "@/lib/pagination";

type AdminSection =
  | "article"
  | "project"
  | "collaboration"
  | "page"
  | "teamMember";

interface DashboardStats {
  totalArticles: number;
  publishedArticles: number;
  draftArticles: number;
  totalProjects: number;
  totalCollaborations: number;
  totalPages: number;
  totalTeamMembers: number;
}

interface AdminRecord {
  _id: string;
  _type: AdminSection;
  _updatedAt: string;
  title: string;
  subtitle?: string;
  status?: string;
  headerPlacement?: string;
  isIndexable?: boolean;
  badgeText?: string;
  badgeTone?: "default" | "positive" | "caution" | "critical";
  imageUrl?: string;
}

const SECTION_CONFIG: Record<
  AdminSection,
  {
    label: string;
    createLabel: string;
    searchPlaceholder: string;
    filterLabel: string;
    filterOptions: { value: string; label: string }[];
  }
> = {
  article: {
    label: "Blogs",
    createLabel: "New Article",
    searchPlaceholder: "Search articles by title or excerpt...",
    filterLabel: "Status",
    filterOptions: [
      { value: "all", label: "All Statuses" },
      { value: "published", label: "Published" },
      { value: "in_review", label: "In Review" },
      { value: "draft", label: "Draft" },
      { value: "archived", label: "Archived" },
    ],
  },
  project: {
    label: "Projects",
    createLabel: "New Project",
    searchPlaceholder: "Search projects by title or summary...",
    filterLabel: "Status",
    filterOptions: [
      { value: "all", label: "All Statuses" },
      { value: "published", label: "Published" },
      { value: "draft", label: "Draft" },
      { value: "archived", label: "Archived" },
    ],
  },
  collaboration: {
    label: "Collaborations",
    createLabel: "New Collaboration",
    searchPlaceholder: "Search collaborations by partner or project...",
    filterLabel: "Partner Type",
    filterOptions: [
      { value: "all", label: "All Types" },
      { value: "cultural", label: "Cultural Organization" },
      { value: "brand", label: "Brand Collaboration" },
      { value: "community", label: "Community Project" },
      { value: "academic", label: "Academic & Research" },
    ],
  },
  page: {
    label: "Pages",
    createLabel: "New Page",
    searchPlaceholder: "Search pages by title, slug, or menu label...",
    filterLabel: "Status",
    filterOptions: [
      { value: "all", label: "All Statuses" },
      { value: "published", label: "Published" },
      { value: "draft", label: "Draft" },
    ],
  },
  teamMember: {
    label: "Team Members",
    createLabel: "New Team Member",
    searchPlaceholder: "Search team members by name or role...",
    filterLabel: "Visibility",
    filterOptions: [
      { value: "all", label: "All Members" },
      { value: "visible", label: "Visible on Website" },
      { value: "hidden", label: "Hidden" },
    ],
  },
};

const ADMIN_PAGE_SIZE = 8;

function getSectionIcon(section: AdminSection) {
  switch (section) {
    case "article":
      return DocumentTextIcon;
    case "project":
      return VideoIcon;
    case "collaboration":
      return EarthGlobeIcon;
    case "page":
      return DocumentIcon;
    case "teamMember":
      return UsersIcon;
  }
}

export function StudioDashboard() {
  const client = useClient({ apiVersion });

  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [statsLoading, setStatsLoading] = useState(true);
  const [statsError, setStatsError] = useState<string | null>(null);

  const [activeTab, setActiveTab] = useState<AdminSection>("article");
  const [searchInput, setSearchInput] = useState("");
  const debouncedSearch = useDebounce(searchInput, 300);
  const [filterValue, setFilterValue] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);

  const [records, setRecords] = useState<AdminRecord[]>([]);
  const [totalRecords, setTotalRecords] = useState(0);
  const [listLoading, setListLoading] = useState(true);
  const [listError, setListError] = useState<string | null>(null);

  const [deleteTarget, setDeleteTarget] = useState<AdminRecord | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [feedback, setFeedback] = useState<{
    tone: "positive" | "critical";
    message: string;
  } | null>(null);

  const loadStats = useCallback(async () => {
    setStatsLoading(true);
    setStatsError(null);
    try {
      const result = await client.fetch<DashboardStats>(`{
        "totalArticles": count(*[_type == "article" && !(_id in path("drafts.**"))]),
        "publishedArticles": count(*[_type == "article" && status == "published" && !(_id in path("drafts.**"))]),
        "draftArticles": count(*[_type == "article" && (status in ["draft", "in_review"] || _id in path("drafts.**"))]),
        "totalProjects": count(*[_type == "project" && !(_id in path("drafts.**"))]),
        "totalCollaborations": count(*[_type == "collaboration" && !(_id in path("drafts.**"))]),
        "totalPages": count(*[_type == "page" && !(_id in path("drafts.**"))]),
        "totalTeamMembers": count(*[_type == "teamMember" && !(_id in path("drafts.**"))])
      }`);
      setStats(result);
    } catch (err) {
      setStatsError(
        err instanceof Error ? err.message : "Failed to load CMS statistics."
      );
    } finally {
      setStatsLoading(false);
    }
  }, [client]);

  const loadRecords = useCallback(async () => {
    setListLoading(true);
    setListError(null);

    const start = (currentPage - 1) * ADMIN_PAGE_SIZE;
    const end = start + ADMIN_PAGE_SIZE;
    const searchTrimmed = debouncedSearch.trim();
    const params: Record<string, string> = {};
    const filters: string[] = [
      `_type == "${activeTab}"`,
      '!(_id in path("drafts.**"))',
    ];

    if (activeTab === "article") {
      if (filterValue !== "all") {
        filters.push("status == $filterValue");
        params.filterValue = filterValue;
      }
      if (searchTrimmed) {
        filters.push("(title match $search || excerpt match $search)");
        params.search = `*${searchTrimmed}*`;
      }
    } else if (activeTab === "project") {
      if (filterValue !== "all") {
        filters.push("status == $filterValue");
        params.filterValue = filterValue;
      }
      if (searchTrimmed) {
        filters.push("(title match $search || summary match $search)");
        params.search = `*${searchTrimmed}*`;
      }
    } else if (activeTab === "collaboration") {
      if (filterValue !== "all") {
        filters.push("partnerType == $filterValue");
        params.filterValue = filterValue;
      }
      if (searchTrimmed) {
        filters.push(
          "(projectTitle match $search || partnerName match $search || description match $search)"
        );
        params.search = `*${searchTrimmed}*`;
      }
    } else if (activeTab === "page") {
      if (filterValue !== "all") {
        filters.push("status == $filterValue");
        params.filterValue = filterValue;
      }
      if (searchTrimmed) {
        filters.push(
          "(title match $search || slug.current match $search || menuLabel match $search)"
        );
        params.search = `*${searchTrimmed}*`;
      }
    } else if (activeTab === "teamMember") {
      if (filterValue === "visible") {
        filters.push("visible != false");
      } else if (filterValue === "hidden") {
        filters.push("visible == false");
      }
      if (searchTrimmed) {
        filters.push("(name match $search || role match $search)");
        params.search = `*${searchTrimmed}*`;
      }
    }

    const filterClause = filters.join(" && ");

    const projectionByType: Record<AdminSection, string> = {
      article: `{
        _id,
        _type,
        _updatedAt,
        "title": coalesce(title, "Untitled Article"),
        "subtitle": coalesce(category->name, "Uncategorized"),
        "status": coalesce(status, "draft"),
        "isIndexable": coalesce(seo.isIndexable, true) && seo.noIndex != true,
        "imageUrl": coverImage.asset->url
      }`,
      project: `{
        _id,
        _type,
        _updatedAt,
        "title": coalesce(title, "Untitled Project"),
        "subtitle": coalesce(category, "Project"),
        "status": coalesce(status, "draft"),
        "isIndexable": coalesce(seo.isIndexable, true) && seo.noIndex != true,
        "imageUrl": coverImage.asset->url
      }`,
      collaboration: `{
        _id,
        _type,
        _updatedAt,
        "title": coalesce(projectTitle, "Untitled Collaboration"),
        "subtitle": partnerName,
        "status": coalesce(partnerType, "cultural"),
        "isIndexable": coalesce(seo.isIndexable, true) && seo.noIndex != true,
        "imageUrl": coalesce(logo.asset->url, images[0].asset->url)
      }`,
      page: `{
        _id,
        _type,
        _updatedAt,
        "title": coalesce(title, "Untitled Page"),
        "subtitle": "/" + coalesce(slug.current, "") + select(showInHeader == true => " · Header", "") + select(showInFooter == true => " · Footer", ""),
        "status": coalesce(status, "draft"),
        headerPlacement,
        "isIndexable": coalesce(seo.isIndexable, true) && seo.noIndex != true,
        "imageUrl": coverImage.asset->url
      }`,
      teamMember: `{
        _id,
        _type,
        _updatedAt,
        "title": coalesce(name, "Unnamed Member"),
        "subtitle": coalesce(role, "Member"),
        "status": select(visible == false => "hidden", "visible"),
        "imageUrl": image.asset->url
      }`,
    };

    try {
      const result = await client.fetch<{
        items: AdminRecord[];
        total: number;
      }>(
        `{
          "items": *[${filterClause}] | order(_updatedAt desc) [${start}...${end}] ${projectionByType[activeTab]},
          "total": count(*[${filterClause}])
        }`,
        params
      );

      const mapped = (result?.items ?? []).map((item) => {
        const status = item.status || "draft";
        let badgeTone: AdminRecord["badgeTone"] = "default";
        if (status === "published" || status === "visible") {
          badgeTone = "positive";
        } else if (status === "in_review" || status === "brand") {
          badgeTone = "caution";
        } else if (status === "archived" || status === "hidden") {
          badgeTone = "critical";
        }

        return {
          ...item,
          badgeText: status.replace("_", " ").toUpperCase(),
          badgeTone,
        };
      });

      setRecords(mapped);
      setTotalRecords(result?.total ?? 0);
    } catch (err) {
      setListError(
        err instanceof Error ? err.message : "Failed to load records."
      );
    } finally {
      setListLoading(false);
    }
  }, [client, activeTab, currentPage, debouncedSearch, filterValue]);

  useEffect(() => {
    loadStats();
  }, [loadStats]);

  useEffect(() => {
    loadRecords();
  }, [loadRecords]);

  function handleTabChange(nextTab: AdminSection) {
    setActiveTab(nextTab);
    setSearchInput("");
    setFilterValue("all");
    setCurrentPage(1);
    setFeedback(null);
  }

  function handleFilterChange(nextFilter: string) {
    setFilterValue(nextFilter);
    setCurrentPage(1);
  }

  function handleSearchChange(nextQuery: string) {
    setSearchInput(nextQuery);
    setCurrentPage(1);
  }

  async function handleTogglePageStatus(item: AdminRecord) {
    if (item._type !== "page") return;
    const cleanId = item._id.replace(/^drafts\./, "");
    const nextStatus = item.status === "published" ? "draft" : "published";

    try {
      if (nextStatus === "draft") {
        // Reassign any submenu children to top_level when unpublishing a dropdown_parent
        const childPages = await client.fetch<{ _id: string }[]>(
          `*[_type == "page" && parentPage._ref == $id]{ _id }`,
          { id: cleanId }
        );
        for (const child of childPages) {
          await client
            .patch(child._id)
            .set({ headerPlacement: "top_level" })
            .unset(["parentPage"])
            .commit();
        }
      }

      await client.patch(cleanId).set({ status: nextStatus }).commit();
      setFeedback({
        tone: "positive",
        message: `"${item.title}" is now ${nextStatus}.`,
      });
      await Promise.all([loadStats(), loadRecords()]);
    } catch (err) {
      setFeedback({
        tone: "critical",
        message:
          err instanceof Error ? err.message : "Failed to update page status.",
      });
    }
  }

  async function handleDuplicatePage(item: AdminRecord) {
    if (item._type !== "page") return;
    const cleanId = item._id.replace(/^drafts\./, "");
    try {
      const source = await client.fetch<Record<string, unknown> | null>(
        `*[_type == "page" && _id == $id][0]`,
        { id: cleanId }
      );
      if (!source) return;

      const currentSlug =
        (source.slug as { current?: string } | undefined)?.current || "page";
      const suffix = Math.floor(100 + Math.random() * 900);
      const { _id: _omitId, _rev: _omitRev, _createdAt: _omitC, _updatedAt: _omitU, ...rest } = source;
      void _omitId;
      void _omitRev;
      void _omitC;
      void _omitU;

      await client.create({
        ...rest,
        _type: "page",
        title: `${source.title || "Untitled Page"} (Copy)`,
        slug: { _type: "slug", current: `${currentSlug}-copy-${suffix}` },
        status: "draft",
      });

      setFeedback({
        tone: "positive",
        message: `Duplicated "${item.title}" as a draft.`,
      });
      await Promise.all([loadStats(), loadRecords()]);
    } catch (err) {
      setFeedback({
        tone: "critical",
        message:
          err instanceof Error ? err.message : "Failed to duplicate page.",
      });
    }
  }

  async function handleConfirmDelete() {
    if (!deleteTarget) return;
    setDeleting(true);
    setFeedback(null);

    try {
      const cleanId = deleteTarget._id.replace(/^drafts\./, "");
      if (deleteTarget._type === "page") {
        // Reassign any submenu children to top_level before deleting a parent page
        const childPages = await client.fetch<{ _id: string }[]>(
          `*[_type == "page" && parentPage._ref == $id]{ _id }`,
          { id: cleanId }
        );
        for (const child of childPages) {
          await client
            .patch(child._id)
            .set({ headerPlacement: "top_level" })
            .unset(["parentPage"])
            .commit();
        }
      }

      await client.delete(cleanId).catch(() => null);
      await client.delete(`drafts.${cleanId}`).catch(() => null);

      setFeedback({
        tone: "positive",
        message: `"${deleteTarget.title}" was deleted successfully.`,
      });
      setDeleteTarget(null);
      await Promise.all([loadStats(), loadRecords()]);
    } catch (err) {
      setFeedback({
        tone: "critical",
        message:
          err instanceof Error ? err.message : "Failed to delete record.",
      });
    } finally {
      setDeleting(false);
    }
  }

  const pagination = buildPaginationMeta(
    totalRecords,
    currentPage,
    ADMIN_PAGE_SIZE
  );
  const pageNumbers = getPageNumbers(
    pagination.currentPage,
    pagination.totalPages
  );
  const activeConfig = SECTION_CONFIG[activeTab];

  return (
    <Box padding={[3, 4, 5]} style={{ minHeight: "100%", backgroundColor: "#fbf8f3" }}>
      <Container width={3}>
        <Stack space={5}>
          {/* Brand Header */}
          <Card padding={[4, 4, 5]} radius={2} border style={{ backgroundColor: "#ffffff" }}>
            <Flex align="center" justify="space-between" wrap="wrap" gap={4}>
              <Stack space={2}>
                <Text
                  size={1}
                  weight="semibold"
                  style={{ color: "#8c2318", letterSpacing: "0.08em" }}
                >
                  NEWA PASA EDITORIAL CMS
                </Text>
                <Heading size={3}>Cultural Archive Management Console</Heading>
                <Text size={1} muted>
                  Manage Blogs, Projects, Collaborations, and Team Members with
                  consistent search, filtering, and pagination.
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
                  <Button icon={VideoIcon} text="New Project" mode="ghost" />
                </IntentLink>
                <IntentLink intent="create" params={{ type: "collaboration" }}>
                  <Button
                    icon={EarthGlobeIcon}
                    text="New Collaboration"
                    mode="ghost"
                  />
                </IntentLink>
                <IntentLink intent="create" params={{ type: "teamMember" }}>
                  <Button icon={UsersIcon} text="New Member" mode="ghost" />
                </IntentLink>
              </Flex>
            </Flex>
          </Card>

          {/* Live CMS Statistics */}
          {statsLoading ? (
            <Flex align="center" justify="center" padding={5}>
              <Spinner />
            </Flex>
          ) : statsError ? (
            <Card padding={4} tone="critical" border radius={2}>
              <Text size={1}>Unable to load live statistics: {statsError}</Text>
            </Card>
          ) : (
            <Grid columns={[1, 2, 4]} gap={3}>
              <Card padding={4} radius={2} border style={{ backgroundColor: "#ffffff" }}>
                <Stack space={2}>
                  <Text size={1} muted>
                    Blogs / Articles
                  </Text>
                  <Heading size={3}>{stats?.totalArticles ?? 0}</Heading>
                  <Text size={0} muted>
                    {stats?.publishedArticles ?? 0} published ·{" "}
                    {stats?.draftArticles ?? 0} drafts
                  </Text>
                </Stack>
              </Card>
              <Card padding={4} radius={2} border style={{ backgroundColor: "#ffffff" }}>
                <Stack space={2}>
                  <Text size={1} muted>
                    Projects &amp; Documentaries
                  </Text>
                  <Heading size={3}>{stats?.totalProjects ?? 0}</Heading>
                  <Text size={0} muted>
                    CMS archive entries
                  </Text>
                </Stack>
              </Card>
              <Card padding={4} radius={2} border style={{ backgroundColor: "#ffffff" }}>
                <Stack space={2}>
                  <Text size={1} muted>
                    Collaborations
                  </Text>
                  <Heading size={3}>{stats?.totalCollaborations ?? 0}</Heading>
                  <Text size={0} muted>
                    Partner initiatives
                  </Text>
                </Stack>
              </Card>
              <Card padding={4} radius={2} border style={{ backgroundColor: "#ffffff" }}>
                <Stack space={2}>
                  <Text size={1} muted>
                    Team Members
                  </Text>
                  <Heading size={3}>{stats?.totalTeamMembers ?? 0}</Heading>
                  <Text size={0} muted>
                    Collective profiles
                  </Text>
                </Stack>
              </Card>
            </Grid>
          )}

          {/* Feedback Banner */}
          {feedback && (
            <Card padding={3} radius={2} border tone={feedback.tone}>
              <Flex align="center" justify="space-between" gap={3}>
                <Text size={1} weight="medium">
                  {feedback.message}
                </Text>
                <Button
                  text="Dismiss"
                  mode="bleed"
                  fontSize={1}
                  padding={2}
                  onClick={() => setFeedback(null)}
                />
              </Flex>
            </Card>
          )}

          {/* Unified Content Management Console */}
          <Card padding={[3, 4]} radius={2} border style={{ backgroundColor: "#ffffff" }}>
            <Stack space={4}>
              <Flex
                align="center"
                justify="space-between"
                wrap="wrap"
                gap={3}
                style={{ borderBottom: "1px solid #e5e0d8", paddingBottom: "12px" }}
              >
                <TabList space={2}>
                  {(Object.keys(SECTION_CONFIG) as AdminSection[]).map((key) => (
                    <Tab
                      key={key}
                      id={`tab-${key}`}
                      aria-controls={`panel-${key}`}
                      label={SECTION_CONFIG[key].label}
                      icon={getSectionIcon(key)}
                      selected={activeTab === key}
                      onClick={() => handleTabChange(key)}
                    />
                  ))}
                </TabList>

                <IntentLink intent="create" params={{ type: activeTab }}>
                  <Button
                    icon={AddIcon}
                    text={activeConfig.createLabel}
                    tone="primary"
                    fontSize={1}
                    style={{ backgroundColor: "#8c2318" }}
                  />
                </IntentLink>
              </Flex>

              <TabPanel id={`panel-${activeTab}`} aria-labelledby={`tab-${activeTab}`}>
                <Stack space={4}>
                  {/* Search & Filter Toolbar */}
                  <Flex align="center" justify="space-between" wrap="wrap" gap={3}>
                    <Box flex={1} style={{ minWidth: "220px", maxWidth: "420px" }}>
                      <TextInput
                        icon={SearchIcon}
                        value={searchInput}
                        onChange={(e) => handleSearchChange(e.currentTarget.value)}
                        placeholder={activeConfig.searchPlaceholder}
                        aria-label={activeConfig.searchPlaceholder}
                      />
                    </Box>

                    <Flex align="center" gap={2}>
                      <Text size={1} muted>
                        {activeConfig.filterLabel}:
                      </Text>
                      <Select
                        value={filterValue}
                        onChange={(e) => handleFilterChange(e.currentTarget.value)}
                        aria-label={activeConfig.filterLabel}
                      >
                        {activeConfig.filterOptions.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </Select>
                    </Flex>
                  </Flex>

                  {/* Listing Table / Rows */}
                  {listLoading ? (
                    <Flex align="center" justify="center" padding={6}>
                      <Spinner />
                    </Flex>
                  ) : listError ? (
                    <Card padding={4} radius={2} border tone="critical">
                      <Text size={1}>{listError}</Text>
                    </Card>
                  ) : records.length === 0 ? (
                    <Card padding={5} radius={2} border tone="transparent">
                      <Stack space={3} style={{ textAlign: "center" }}>
                        <Text size={2} weight="semibold">
                          No {activeConfig.label.toLowerCase()} found
                        </Text>
                        <Text size={1} muted>
                          Try adjusting your search or filter, or create a new
                          entry.
                        </Text>
                      </Stack>
                    </Card>
                  ) : (
                    <Stack space={2}>
                      {records.map((item) => {
                        const cleanId = item._id.replace(/^drafts\./, "");
                        const SectionIcon = getSectionIcon(item._type);
                        return (
                          <Card
                            key={item._id}
                            padding={3}
                            radius={2}
                            border
                            tone="transparent"
                          >
                            <Flex
                              align="center"
                              justify="space-between"
                              wrap="wrap"
                              gap={3}
                            >
                              <Flex align="center" gap={3} flex={1} style={{ minWidth: "240px" }}>
                                {item.imageUrl ? (
                                  <Box
                                    style={{
                                      width: "48px",
                                      height: "48px",
                                      borderRadius: "4px",
                                      overflow: "hidden",
                                      border: "1px solid #e5e0d8",
                                      flexShrink: 0,
                                      backgroundColor: "#f3efe7",
                                    }}
                                  >
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img
                                      src={`${item.imageUrl}?w=96&h=96&fit=crop`}
                                      alt={item.title}
                                      style={{
                                        width: "100%",
                                        height: "100%",
                                        objectFit: "cover",
                                      }}
                                    />
                                  </Box>
                                ) : (
                                  <Flex
                                    align="center"
                                    justify="center"
                                    style={{
                                      width: "48px",
                                      height: "48px",
                                      borderRadius: "4px",
                                      border: "1px solid #e5e0d8",
                                      flexShrink: 0,
                                      backgroundColor: "#f3efe7",
                                    }}
                                  >
                                    <SectionIcon />
                                  </Flex>
                                )}

                                <Stack space={2}>
                                  <Text size={1} weight="semibold">
                                    {item.title}
                                  </Text>
                                  <Text size={0} muted>
                                    {item.subtitle ? `${item.subtitle} · ` : ""}
                                    Updated{" "}
                                    {new Date(item._updatedAt).toLocaleDateString()}
                                  </Text>
                                </Stack>
                              </Flex>

                              <Flex align="center" gap={2} wrap="wrap">
                                {item._type !== "teamMember" && (
                                  <Badge
                                    tone={
                                      item.isIndexable === false
                                        ? "critical"
                                        : "default"
                                    }
                                  >
                                    {item.isIndexable === false
                                      ? "NOINDEX"
                                      : "INDEXABLE"}
                                  </Badge>
                                )}
                                {item.badgeText && (
                                  <Badge tone={item.badgeTone || "default"}>
                                    {item.badgeText}
                                  </Badge>
                                )}

                                {item._type === "page" && (
                                  <>
                                    <Button
                                      icon={
                                        item.status === "published"
                                          ? UnpublishIcon
                                          : PublishIcon
                                      }
                                      text={
                                        item.status === "published"
                                          ? "Unpublish"
                                          : "Publish"
                                      }
                                      mode="ghost"
                                      fontSize={1}
                                      padding={2}
                                      onClick={() =>
                                        handleTogglePageStatus(item)
                                      }
                                    />
                                    <Button
                                      icon={CopyIcon}
                                      text="Duplicate"
                                      mode="ghost"
                                      fontSize={1}
                                      padding={2}
                                      onClick={() =>
                                        handleDuplicatePage(item)
                                      }
                                    />
                                  </>
                                )}

                                <IntentLink
                                  intent="edit"
                                  params={{ id: cleanId, type: item._type }}
                                  style={{ textDecoration: "none" }}
                                >
                                  <Button
                                    icon={EditIcon}
                                    text="Edit"
                                    mode="ghost"
                                    fontSize={1}
                                    padding={2}
                                  />
                                </IntentLink>

                                <Button
                                  icon={TrashIcon}
                                  text="Delete"
                                  tone="critical"
                                  mode="ghost"
                                  fontSize={1}
                                  padding={2}
                                  onClick={() => setDeleteTarget(item)}
                                />
                              </Flex>
                            </Flex>
                          </Card>
                        );
                      })}
                    </Stack>
                  )}

                  {/* Server-side Pagination Controls */}
                  {pagination.totalPages > 1 && (
                    <Flex
                      align="center"
                      justify="space-between"
                      wrap="wrap"
                      gap={3}
                      paddingTop={3}
                      style={{ borderTop: "1px solid #e5e0d8" }}
                    >
                      <Text size={1} muted>
                        Page {pagination.currentPage} of {pagination.totalPages} (
                        {pagination.total} total)
                      </Text>

                      <Flex align="center" gap={1} wrap="wrap">
                        <Button
                          icon={ChevronLeftIcon}
                          text="Previous"
                          mode="ghost"
                          fontSize={1}
                          padding={2}
                          disabled={pagination.currentPage <= 1}
                          onClick={() =>
                            setCurrentPage((p) => Math.max(1, p - 1))
                          }
                        />

                        {pageNumbers.map((entry, idx) =>
                          entry === "ellipsis" ? (
                            <Box key={`ellipsis-${idx}`} paddingX={2}>
                              <Text size={1} muted>
                                …
                              </Text>
                            </Box>
                          ) : (
                            <Button
                              key={entry}
                              text={String(entry)}
                              mode={
                                entry === pagination.currentPage
                                  ? "default"
                                  : "ghost"
                              }
                              tone={
                                entry === pagination.currentPage
                                  ? "primary"
                                  : "default"
                              }
                              fontSize={1}
                              padding={2}
                              onClick={() => setCurrentPage(entry)}
                            />
                          )
                        )}

                        <Button
                          iconRight={ChevronRightIcon}
                          text="Next"
                          mode="ghost"
                          fontSize={1}
                          padding={2}
                          disabled={
                            pagination.currentPage >= pagination.totalPages
                          }
                          onClick={() =>
                            setCurrentPage((p) =>
                              Math.min(pagination.totalPages, p + 1)
                            )
                          }
                        />
                      </Flex>
                    </Flex>
                  )}
                </Stack>
              </TabPanel>
            </Stack>
          </Card>
        </Stack>
      </Container>

      {/* Confirmation Dialog for Destructive Delete */}
      {deleteTarget && (
        <Dialog
          id="confirm-delete-dialog"
          header="Confirm Deletion"
          onClose={() => !deleting && setDeleteTarget(null)}
          zOffset={1000}
          width={1}
          footer={
            <Flex justify="flex-end" gap={2} padding={3}>
              <Button
                text="Cancel"
                mode="ghost"
                disabled={deleting}
                onClick={() => setDeleteTarget(null)}
              />
              <Button
                text={deleting ? "Deleting..." : "Delete Record"}
                tone="critical"
                disabled={deleting}
                onClick={handleConfirmDelete}
              />
            </Flex>
          }
        >
          <Box padding={4}>
            <Stack space={3}>
              <Text size={1}>
                Are you sure you want to permanently delete{" "}
                <strong>{deleteTarget.title}</strong>?
              </Text>
              <Text size={1} muted>
                This action removes both published and draft versions from
                Sanity and cannot be undone.
              </Text>
            </Stack>
          </Box>
        </Dialog>
      )}
    </Box>
  );
}

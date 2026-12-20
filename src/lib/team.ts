import type { TeamMember } from "@/types/global";

export const TEAM_ROLE_HIERARCHY = [
  "Director / Founder",
  "Manager",
  "Creator",
  "Videographer",
  "Researcher",
  "Graphic Designer",
  "Members",
] as const;

export type TeamRoleSectionTitle = (typeof TEAM_ROLE_HIERARCHY)[number];

export interface TeamRoleGroup {
  title: TeamRoleSectionTitle;
  members: TeamMember[];
}

const ROLE_MATCHERS: {
  title: Exclude<TeamRoleSectionTitle, "Members">;
  matches: (normalizedRole: string) => boolean;
}[] = [
  {
    title: "Director / Founder",
    matches: (role) => role.includes("director") || role.includes("founder"),
  },
  {
    title: "Manager",
    matches: (role) => role.includes("manager"),
  },
  {
    title: "Creator",
    matches: (role) => role.includes("creator"),
  },
  {
    title: "Videographer",
    matches: (role) => role.includes("videographer"),
  },
  {
    title: "Researcher",
    matches: (role) => role.includes("researcher"),
  },
  {
    title: "Graphic Designer",
    matches: (role) =>
      role.includes("graphic designer") ||
      (role.includes("graphic") && role.includes("designer")),
  },
];

export function resolveTeamRoleSection(role?: string | null): TeamRoleSectionTitle {
  const normalized = (role || "").trim().toLowerCase();
  if (!normalized) {
    return "Members";
  }

  for (const matcher of ROLE_MATCHERS) {
    if (matcher.matches(normalized)) {
      return matcher.title;
    }
  }

  return "Members";
}

export function groupTeamMembersByRole(members: TeamMember[]): TeamRoleGroup[] {
  const buckets = new Map<TeamRoleSectionTitle, TeamMember[]>(
    TEAM_ROLE_HIERARCHY.map((title) => [title, []])
  );

  for (const member of members) {
    const section = resolveTeamRoleSection(member.role);
    buckets.get(section)?.push(member);
  }

  return TEAM_ROLE_HIERARCHY.map((title) => {
    const groupMembers = (buckets.get(title) ?? []).slice().sort((a, b) => {
      const orderA = typeof a.order === "number" ? a.order : Number.MAX_SAFE_INTEGER;
      const orderB = typeof b.order === "number" ? b.order : Number.MAX_SAFE_INTEGER;
      if (orderA !== orderB) {
        return orderA - orderB;
      }
      return a.name.localeCompare(b.name);
    });

    return {
      title,
      members: groupMembers,
    };
  }).filter((group) => group.members.length > 0);
}

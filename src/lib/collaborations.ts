import type { Collaboration } from "@/types/global";

export const COLLABORATION_DESCRIPTION_MAX_LENGTH = 500;

export const PARTNER_TYPE_LABELS: Record<string, string> = {
  cultural: "Cultural organization",
  brand: "Brand collaboration",
  community: "Community project",
  academic: "Academic and research",
};

export function resolveCollaborationExternalLink(
  collab: Pick<Collaboration, "externalUrl" | "socialLinks">
): { url: string; label: "Visit Partner Site" | "Visit Profile" } | null {
  const websiteUrl = collab.externalUrl?.trim();
  if (websiteUrl) {
    return { url: websiteUrl, label: "Visit Partner Site" };
  }

  const socialCandidates = [
    collab.socialLinks?.instagram,
    collab.socialLinks?.facebook,
    collab.socialLinks?.youtube,
    collab.socialLinks?.twitter,
  ];
  const socialUrl = socialCandidates.find(
    (entry) => typeof entry === "string" && entry.trim().length > 0
  );

  if (socialUrl) {
    return { url: socialUrl.trim(), label: "Visit Profile" };
  }

  return null;
}

export function validateCollaborationDescription(value?: string | null): {
  valid: boolean;
  length: number;
  message?: string;
} {
  const text = typeof value === "string" ? value : "";
  const length = text.length;

  if (text.trim().length === 0) {
    return {
      valid: false,
      length,
      message: "Description is required.",
    };
  }

  if (length > COLLABORATION_DESCRIPTION_MAX_LENGTH) {
    const excess = length - COLLABORATION_DESCRIPTION_MAX_LENGTH;
    return {
      valid: false,
      length,
      message: `Description must be ${COLLABORATION_DESCRIPTION_MAX_LENGTH} characters or fewer (${excess} over limit).`,
    };
  }

  return { valid: true, length };
}


export const apiVersion =
  process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2025-03-01";

export const dataset =
  process.env.NEXT_PUBLIC_SANITY_DATASET || "production";

export const projectId =
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "";

export const isSanityConfigured = Boolean(
  projectId && /^[a-z0-9-]+$/.test(projectId)
);

export function assertSanityEnv(): void {
  if (!isSanityConfigured) {
    throw new Error(
      "Missing or invalid NEXT_PUBLIC_SANITY_PROJECT_ID. Add it to your .env.local file."
    );
  }
}

import { sanityFetch } from "./client";

/**
 * Wrapper around sanityFetch with tag-based cache invalidation support.
 * Paired with /api/revalidate webhook for instant updates when content is published.
 */
export async function fetchLiveContent<T>(
  query: string,
  params: Record<string, unknown> = {},
  tags: string[] = ["sanity"]
): Promise<T | null> {
  return sanityFetch<T>({
    query,
    params,
    tags,
    revalidate: 60,
  });
}

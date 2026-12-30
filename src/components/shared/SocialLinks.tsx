import type { SocialLinksData } from "@/types/global";
import { cn } from "@/lib/utils";

const NETWORKS: { key: keyof SocialLinksData; name: string }[] = [
  { key: "youtube", name: "YouTube" },
  { key: "instagram", name: "Instagram" },
  { key: "facebook", name: "Facebook" },
  { key: "tiktok", name: "TikTok" },
  { key: "twitter", name: "X" },
];

interface SocialLinksProps {
  links?: SocialLinksData | null;
  /** Whose profiles these are, for screen readers. */
  owner: string;
  className?: string;
}

export function SocialLinks({ links, owner, className }: SocialLinksProps) {
  const items = NETWORKS.filter(({ key }) => links?.[key]?.trim());
  if (items.length === 0) return null;

  return (
    <ul className={cn("flex flex-wrap gap-x-5 gap-y-1", className)}>
      {items.map(({ key, name }) => (
        <li key={key}>
          <a
            href={links?.[key]}
            target="_blank"
            rel="noopener noreferrer"
            className="link"
          >
            {name}
            <span className="sr-only"> profile of {owner}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

import type { ReactNode } from "react";
import type { SocialLinksData } from "@/types/global";

interface Network {
  key: keyof SocialLinksData;
  name: string;
  icon: ReactNode;
}

/** Drawn on a 24-unit grid. */
const NETWORKS: Network[] = [
  {
    key: "youtube",
    name: "YouTube",
    icon: (
      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.3 31.3 0 0 0 0 12a31.3 31.3 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.3 31.3 0 0 0 24 12a31.3 31.3 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.2 3.6-6.2 3.6Z" />
    ),
  },
  {
    key: "instagram",
    name: "Instagram",
    icon: (
      <>
        <g fill="none" stroke="currentColor" strokeWidth="2.1">
          <rect x="1.8" y="1.8" width="20.4" height="20.4" rx="5.8" />
          <circle cx="12" cy="12" r="4.9" />
        </g>
        <circle cx="18.1" cy="5.9" r="1.4" />
      </>
    ),
  },
  {
    key: "facebook",
    name: "Facebook",
    icon: (
      <path d="M24 12a12 12 0 1 0-13.9 11.9v-8.4h-3V12h3V9.4c0-3 1.8-4.7 4.5-4.7 1.3 0 2.7.2 2.7.2v3h-1.5c-1.5 0-2 .9-2 1.9V12h3.4l-.5 3.5h-2.8v8.4A12 12 0 0 0 24 12Z" />
    ),
  },
  {
    key: "tiktok",
    name: "TikTok",
    icon: (
      <path d="M12.5 0h3.9c.1 1.5.6 3.1 1.8 4.2 1.1 1.1 2.7 1.6 4.2 1.8v4c-1.4 0-2.9-.4-4.2-1-.6-.2-1.1-.6-1.6-.9v8.7c-.1 1.4-.6 2.8-1.4 3.9a7.5 7.5 0 0 1-5.9 3.2 7.3 7.3 0 0 1-4.1-1 7.6 7.6 0 0 1-3.7-5.7v-1.5a7.6 7.6 0 0 1 8.8-6.6v4.4c-1-.3-2.1-.2-3 .4a3.5 3.5 0 0 0-1.3 1.7 3.4 3.4 0 0 0 3.5 4.3 3.4 3.4 0 0 0 2.8-1.6c.2-.3.4-.7.4-1.1.1-1.8.1-3.5.1-5.3V0Z" />
    ),
  },
  {
    key: "twitter",
    name: "X",
    icon: (
      <path d="M18.9 1.2h3.7l-8 9.1L24 22.8h-7.4l-5.8-7.5-6.6 7.5H.5l8.6-9.8L0 1.2h7.6l5.2 6.9 6.1-6.9Zm-1.3 19.5h2L6.5 3.2H4.3l13.3 17.5Z" />
    ),
  },
];

interface SocialIconsProps {
  links?: SocialLinksData | null;
  /** Whose profiles these are, for screen readers. */
  owner: string;
  title: string;
}

/** Icon links for dark backgrounds. Networks without an address are left out. */
export function SocialIcons({ links, owner, title }: SocialIconsProps) {
  const items = NETWORKS.filter(({ key }) => links?.[key]?.trim());
  if (items.length === 0) return null;

  return (
    <div>
      <h2 className="font-sans text-meta tracking-normal text-ink-invert-soft">
        {title}
      </h2>
      <ul className="mt-3 flex flex-wrap gap-2">
        {items.map(({ key, name, icon }) => (
          <li key={key}>
            <a
              href={links?.[key]}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${owner} on ${name}`}
              title={name}
              className="flex size-11 items-center justify-center rounded-control border border-timber-line transition-colors hover:border-brick hover:bg-brick"
            >
              <svg
                viewBox="0 0 24 24"
                className="size-5 fill-current"
                aria-hidden="true"
              >
                {icon}
              </svg>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

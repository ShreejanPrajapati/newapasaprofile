import { Instagram, Facebook, Youtube, Globe } from "lucide-react";
import type { SocialLinksData } from "@/types/global";
import { cn } from "@/lib/utils";

interface SocialLinksProps {
  links?: SocialLinksData | null;
  className?: string;
  showLabels?: boolean;
}

export function SocialLinks({
  links,
  className,
  showLabels = false,
}: SocialLinksProps) {
  const items = [
    {
      name: "Instagram",
      href: links?.instagram,
      icon: Instagram,
    },
    {
      name: "Facebook",
      href: links?.facebook,
      icon: Facebook,
    },
    {
      name: "YouTube",
      href: links?.youtube,
      icon: Youtube,
    },
    {
      name: "X / Twitter",
      href: links?.twitter,
      icon: Globe,
    },
  ].filter((item): item is { name: string; href: string; icon: typeof Instagram } =>
    Boolean(item.href)
  );

  if (items.length === 0) return null;

  return (
    <ul className={cn("flex flex-wrap items-center gap-4", className)}>
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <li key={item.name}>
            <a
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={item.name}
              className="inline-flex items-center gap-2 text-sm text-[var(--color-charcoal-muted)] transition-colors hover:text-[var(--color-heritage-red)]"
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              {showLabels && <span>{item.name}</span>}
            </a>
          </li>
        );
      })}
    </ul>
  );
}

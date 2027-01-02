import type { ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export const BUTTON_BASE =
  "inline-flex min-h-12 items-center justify-center rounded-control px-6 py-2.5 text-center text-base font-medium leading-tight transition-[color,background-color,border-color,scale] active:scale-[0.97]";

const VARIANTS = {
  primary: "bg-brick text-paper hover:bg-brick-dark",
  outline: "border border-brick text-brick hover:bg-brick hover:text-paper",
  outlineInvert:
    "border border-ink-invert text-ink-invert hover:bg-ink-invert hover:text-timber",
} as const;

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: keyof typeof VARIANTS;
  className?: string;
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className,
}: ButtonLinkProps) {
  const classes = cn(BUTTON_BASE, VARIANTS[variant], className);
  if (/^https?:/.test(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}

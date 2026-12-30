import type { ReactNode } from "react";
import Link from "next/link";

interface NavLinkProps {
  href: string;
  children: ReactNode;
  openInNewTab?: boolean;
  current?: boolean;
  className?: string;
  onClick?: () => void;
}

export function NavLink({
  href,
  children,
  openInNewTab,
  current,
  className,
  onClick,
}: NavLinkProps) {
  return (
    <Link
      href={href}
      target={openInNewTab ? "_blank" : undefined}
      rel={openInNewTab ? "noopener noreferrer" : undefined}
      aria-current={current ? "page" : undefined}
      onClick={onClick}
      className={className}
    >
      {children}
    </Link>
  );
}

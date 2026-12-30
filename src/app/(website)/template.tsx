import type { ReactNode } from "react";

/** Remounts on every navigation, which replays the page transition. */
export default function WebsiteTemplate({ children }: { children: ReactNode }) {
  return <div className="page-enter">{children}</div>;
}

import type { Metadata } from "next";
import { isSanityConfigured } from "@/sanity/env";
import { StudioClient } from "./StudioClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Newa Pasa CMS Studio",
  robots: {
    index: false,
    follow: false,
  },
};

export default function StudioPage() {
  if (!isSanityConfigured) {
    return (
      <div className="mx-auto max-w-2xl px-6 py-20">
        <div className="border border-[var(--color-border)] bg-[var(--color-surface)] p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-heritage-red)]">
            Sanity Studio Setup Required
          </p>
          <h1 className="mt-2 font-editorial text-3xl font-semibold text-[var(--color-charcoal)]">
            Connect Your Sanity Project
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-[var(--color-charcoal-muted)]">
            Set{" "}
            <code className="bg-[var(--color-ivory-muted)] px-1.5 py-0.5">
              NEXT_PUBLIC_SANITY_PROJECT_ID
            </code>{" "}
            and{" "}
            <code className="bg-[var(--color-ivory-muted)] px-1.5 py-0.5">
              NEXT_PUBLIC_SANITY_DATASET
            </code>{" "}
            in{" "}
            <code className="bg-[var(--color-ivory-muted)] px-1.5 py-0.5">
              .env.local
            </code>{" "}
            to launch the Newa Pasa CMS Studio.
          </p>
        </div>
      </div>
    );
  }

  return <StudioClient />;
}

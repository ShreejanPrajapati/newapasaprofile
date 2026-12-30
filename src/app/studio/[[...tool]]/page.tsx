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
      <main className="mx-auto max-w-2xl px-6 py-20">
        <h1 className="text-heading">Connect your Sanity project</h1>
        <p className="mt-4">
          Set <code>NEXT_PUBLIC_SANITY_PROJECT_ID</code> and{" "}
          <code>NEXT_PUBLIC_SANITY_DATASET</code> in <code>.env.local</code> to
          open the Newa Pasa Studio.
        </p>
      </main>
    );
  }

  return <StudioClient />;
}

"use client";

import { useState } from "react";
import { Check, Copy, Share2 } from "lucide-react";

interface ShareButtonsProps {
  url: string;
  title: string;
}

export function ShareButtons({ url, title }: ShareButtonsProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  }

  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  return (
    <div className="flex flex-wrap items-center gap-3">
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--color-charcoal-muted)]">
        <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
        Share
      </span>
      <a
        href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className="border border-[var(--color-border)] px-3 py-1.5 text-xs font-medium text-[var(--color-charcoal)] transition-colors hover:border-[var(--color-heritage-red)] hover:text-[var(--color-heritage-red)]"
      >
        Facebook
      </a>
      <a
        href={`https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`}
        target="_blank"
        rel="noopener noreferrer"
        className="border border-[var(--color-border)] px-3 py-1.5 text-xs font-medium text-[var(--color-charcoal)] transition-colors hover:border-[var(--color-heritage-red)] hover:text-[var(--color-heritage-red)]"
      >
        X / Twitter
      </a>
      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex items-center gap-1.5 border border-[var(--color-border)] px-3 py-1.5 text-xs font-medium text-[var(--color-charcoal)] transition-colors hover:border-[var(--color-heritage-red)] hover:text-[var(--color-heritage-red)]"
      >
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5 text-green-700" aria-hidden="true" />
            <span>Copied</span>
          </>
        ) : (
          <>
            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Copy Link</span>
          </>
        )}
      </button>
    </div>
  );
}

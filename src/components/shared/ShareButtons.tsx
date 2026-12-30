"use client";

import { useEffect, useRef, useState } from "react";

interface ShareButtonsProps {
  url: string;
  title: string;
}

export function ShareButtons({ url, title }: ShareButtonsProps) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  async function handleCopy() {
    clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(url);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
    timer.current = setTimeout(() => setStatus("idle"), 4000);
  }

  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);

  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
      <span className="text-ink-soft">Share</span>
      <a
        href={`https://www.facebook.com/sharer/sharer.php?u=${u}`}
        target="_blank"
        rel="noopener noreferrer"
        className="link"
      >
        Facebook
      </a>
      <a
        href={`https://twitter.com/intent/tweet?url=${u}&text=${t}`}
        target="_blank"
        rel="noopener noreferrer"
        className="link"
      >
        X
      </a>
      <button type="button" onClick={handleCopy} className="link">
        Copy link
      </button>
      <span role="status" className="text-ink-soft">
        {status === "copied" && "Link copied"}
        {status === "failed" && "Could not copy. Use the address bar."}
      </span>
    </div>
  );
}

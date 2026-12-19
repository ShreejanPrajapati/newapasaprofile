import Image from "next/image";
import { Calendar, Clock, RefreshCw } from "lucide-react";
import type { ArticleAuthor } from "@/types/article";
import { formatDate } from "@/lib/utils";
import { formatReadingTime } from "@/lib/readingTime";
import { getImageUrl } from "@/sanity/image";

interface ArticleMetadataProps {
  author?: ArticleAuthor;
  publishedAt?: string;
  updatedAt?: string;
  readingTimeMinutes: number;
}

export function ArticleMetadata({
  author,
  publishedAt,
  updatedAt,
  readingTimeMinutes,
}: ArticleMetadataProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 border-y border-[var(--color-border)] py-4 text-sm text-[var(--color-charcoal-muted)]">
      <div className="flex items-center gap-3">
        {author?.image?.asset && (
          <Image
            src={getImageUrl(author.image, { width: 96, height: 96 })}
            alt={author.image.alt || author.name}
            width={40}
            height={40}
            className="h-10 w-10 rounded-full object-cover border border-[var(--color-border)]"
          />
        )}
        <div>
          <p className="font-medium text-[var(--color-charcoal)]">
            {author?.name || "Newa Pasa Editorial"}
          </p>
          {author?.role && (
            <p className="text-xs text-[var(--color-charcoal-muted)]">
              {author.role}
            </p>
          )}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs uppercase tracking-wider">
        {publishedAt && (
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5 text-[var(--color-muted-gold)]" aria-hidden="true" />
            <time dateTime={publishedAt}>{formatDate(publishedAt)}</time>
          </span>
        )}
        {updatedAt && updatedAt !== publishedAt && (
          <span className="inline-flex items-center gap-1.5">
            <RefreshCw className="h-3.5 w-3.5 text-[var(--color-muted-gold)]" aria-hidden="true" />
            <span>Updated {formatDate(updatedAt)}</span>
          </span>
        )}
        <span className="inline-flex items-center gap-1.5">
          <Clock className="h-3.5 w-3.5 text-[var(--color-muted-gold)]" aria-hidden="true" />
          <span>{formatReadingTime(readingTimeMinutes)}</span>
        </span>
      </div>
    </div>
  );
}

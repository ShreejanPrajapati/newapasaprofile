import { createHash, timingSafeEqual } from "node:crypto";
import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";

function matchesSecret(candidate: string | null, secret: string): boolean {
  if (!candidate) return false;
  const digest = (value: string) => createHash("sha256").update(value).digest();
  return timingSafeEqual(digest(candidate), digest(secret));
}

export async function POST(request: Request) {
  try {
    const secret = process.env.SANITY_REVALIDATE_SECRET;
    const headerSecret = request.headers.get("x-sanity-webhook-secret");
    const url = new URL(request.url);
    const querySecret = url.searchParams.get("secret");

    if (
      !secret ||
      !(matchesSecret(headerSecret, secret) || matchesSecret(querySecret, secret))
    ) {
      return NextResponse.json(
        { revalidated: false, error: "Unauthorized" },
        { status: 401 }
      );
    }

    const body = (await request.json().catch(() => ({}))) as {
      _type?: string;
      slug?: { current?: string } | string;
    };

    const docType = body._type;
    const slug =
      typeof body.slug === "string" ? body.slug : body.slug?.current;

    if (docType) {
      revalidateTag(docType);
    }

    if (docType === "article") {
      if (slug) revalidateTag(`article:${slug}`);
      revalidatePath("/articles");
      revalidatePath("/");
      revalidatePath("/sitemap.xml");
    } else if (docType === "project") {
      if (slug) revalidateTag(`project:${slug}`);
      revalidatePath("/work");
      revalidatePath("/");
      revalidatePath("/sitemap.xml");
    } else if (docType === "page") {
      if (slug) {
        revalidateTag(`page:${slug}`);
        revalidatePath(`/${slug}`);
      }
      revalidatePath("/", "layout");
      revalidatePath("/sitemap.xml");
    } else {
      revalidatePath("/", "layout");
    }

    return NextResponse.json({
      revalidated: true,
      type: docType || "all",
      slug: slug || null,
    });
  } catch {
    return NextResponse.json(
      { revalidated: false, error: "Invalid webhook payload" },
      { status: 400 }
    );
  }
}

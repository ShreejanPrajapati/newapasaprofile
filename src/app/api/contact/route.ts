import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { createClient } from "next-sanity";
import {
  contactSchema,
  DEFAULT_CONTACT_EMAIL,
  type ContactInput,
} from "@/lib/contact";
import { createRateLimiter } from "@/lib/rateLimit";
import { apiVersion, dataset, isSanityConfigured, projectId } from "@/sanity/env";

const MAX_BODY_BYTES = 32_000;
const DELIVERY_TIMEOUT_MS = 10_000;
const isAllowed = createRateLimiter(5, 10 * 60 * 1000);

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function isFormPost(request: Request): boolean {
  return Boolean(
    request.headers
      .get("content-type")
      ?.startsWith("application/x-www-form-urlencoded")
  );
}

/** Without JavaScript the browser posts the form itself and needs a page back. */
export async function POST(request: Request) {
  const response = await handleInquiry(request);
  if (!isFormPost(request)) return response;
  const result = response.ok ? "sent" : "failed";
  return new NextResponse(null, {
    status: 303,
    headers: { Location: `/contact?result=${result}` },
  });
}

function fail(error: string, status: number) {
  return NextResponse.json({ success: false, error }, { status });
}

async function saveToSanity(inquiry: ContactInput, submittedAt: string) {
  const token = process.env.SANITY_API_WRITE_TOKEN;
  if (!isSanityConfigured || !token) return false;

  const client = createClient({
    projectId,
    dataset,
    apiVersion,
    useCdn: false,
    token,
  });
  await client.create({
    // The dot matters: Sanity never returns documents whose ID contains one to
    // unauthenticated requests, even in a public dataset. Without it, anyone
    // could read the sender's name, email and message.
    _id: `contactInquiry.${randomUUID()}`,
    _type: "contactInquiry",
    inquiryType: inquiry.inquiryType,
    name: inquiry.name,
    email: inquiry.email,
    organization: inquiry.organization || undefined,
    subject: inquiry.subject || undefined,
    message: inquiry.message,
    status: "new",
    submittedAt,
  });
  return true;
}

async function sendEmail(inquiry: ContactInput, submittedAt: string) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return false;

  const typeLabel =
    inquiry.inquiryType === "collaboration"
      ? "Collaboration Proposal"
      : "General Inquiry";
  const row = (label: string, value: string) =>
    value
      ? `<p><strong>${label}:</strong> ${escapeHtml(value)}</p>`
      : "";

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    signal: AbortSignal.timeout(DELIVERY_TIMEOUT_MS),
    body: JSON.stringify({
      from:
        process.env.RESEND_FROM_EMAIL || "Newa Pasa <onboarding@resend.dev>",
      to: [process.env.CONTACT_EMAIL || DEFAULT_CONTACT_EMAIL],
      reply_to: inquiry.email,
      subject: `[Newa Pasa ${typeLabel}] ${inquiry.subject || `Message from ${inquiry.name}`}`,
      html: `
        <h2>New ${typeLabel}</h2>
        ${row("Name", inquiry.name)}
        ${row("Email", inquiry.email)}
        ${row("Organization", inquiry.organization)}
        ${row("Subject", inquiry.subject)}
        <p><strong>Message:</strong></p>
        <p style="white-space: pre-line;">${escapeHtml(inquiry.message)}</p>
        <hr />
        <p style="font-size: 12px; color: #666;">Submitted at ${submittedAt}</p>
      `,
    }),
  });
  if (!response.ok) {
    throw new Error(`Resend ${response.status}: ${await response.text()}`);
  }
  return true;
}

async function sendWebhook(inquiry: ContactInput, submittedAt: string) {
  const url = process.env.CONTACT_WEBHOOK_URL;
  if (!url) return false;

  const secret = process.env.CONTACT_FORM_SECRET;
  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(secret ? { "X-Contact-Secret": secret } : {}),
    },
    signal: AbortSignal.timeout(DELIVERY_TIMEOUT_MS),
    body: JSON.stringify({
      to: process.env.CONTACT_EMAIL || DEFAULT_CONTACT_EMAIL,
      ...inquiry,
      submittedAt,
    }),
  });
  if (!response.ok) throw new Error(`Webhook ${response.status}`);
  return true;
}

async function handleInquiry(request: Request) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (!isAllowed(ip)) {
    return fail(
      "You have sent several messages in a short time. Please wait ten minutes and try again.",
      429
    );
  }

  let body: unknown;
  try {
    const raw = await request.text();
    if (Buffer.byteLength(raw) > MAX_BODY_BYTES) {
      return fail("Your message is too long.", 413);
    }
    body = isFormPost(request)
      ? Object.fromEntries(new URLSearchParams(raw))
      : JSON.parse(raw);
  } catch {
    return fail("Malformed request payload.", 400);
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return fail(
      parsed.error.issues[0]?.message || "Invalid form submission.",
      400
    );
  }

  // Honeypot: answer as if it worked so bots do not adapt.
  if (parsed.data.website.trim()) {
    return NextResponse.json({
      success: true,
      message: "Thank you for your inquiry.",
    });
  }

  // Every configured channel is tried; one success is enough.
  const submittedAt = new Date().toISOString();
  const results = await Promise.allSettled([
    saveToSanity(parsed.data, submittedAt),
    sendEmail(parsed.data, submittedAt),
    sendWebhook(parsed.data, submittedAt),
  ]);

  const failures = results.filter((r) => r.status === "rejected");
  for (const failure of failures) {
    console.error("[Contact delivery error]:", failure.reason);
  }

  if (results.some((r) => r.status === "fulfilled" && r.value)) {
    return NextResponse.json({
      success: true,
      message:
        "Thank you for writing to Newa Pasa. We have received your message.",
    });
  }

  if (failures.length === 0) {
    console.error("[Contact delivery error]: no delivery channel is configured");
  }
  return fail(
    `We could not send your message. Please email ${DEFAULT_CONTACT_EMAIL} instead.`,
    failures.length > 0 ? 502 : 503
  );
}

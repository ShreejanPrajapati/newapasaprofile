import { NextResponse } from "next/server";
import { createClient } from "next-sanity";
import { z } from "zod";
import { apiVersion, dataset, isSanityConfigured, projectId } from "@/sanity/env";

const DEFAULT_CONTACT_EMAIL = "newapasaofficial@gmail.com";

const contactSchema = z.object({
  inquiryType: z.enum(["general", "collaboration"]),
  name: z.string().trim().min(2, "Name is required").max(120),
  email: z.string().trim().email("Valid email address is required").max(160),
  organization: z.string().trim().max(160).optional().default(""),
  subject: z.string().trim().max(200).optional().default(""),
  message: z
    .string()
    .trim()
    .min(15, "Message must be at least 15 characters")
    .max(5000),
  website: z.string().optional().default(""),
});

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      const firstError =
        parsed.error.issues[0]?.message || "Invalid form submission.";
      return NextResponse.json(
        { success: false, error: firstError },
        { status: 400 }
      );
    }

    // Honeypot spam check: silently accept without forwarding
    if (parsed.data.website && parsed.data.website.trim().length > 0) {
      return NextResponse.json({
        success: true,
        message: "Thank you for your inquiry.",
      });
    }

    const contactEmail = process.env.CONTACT_EMAIL || DEFAULT_CONTACT_EMAIL;
    const resendApiKey = process.env.RESEND_API_KEY;
    const resendFromEmail =
      process.env.RESEND_FROM_EMAIL || "Newa Pasa <onboarding@resend.dev>";
    const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
    const sanityWriteToken = process.env.SANITY_API_WRITE_TOKEN;
    const submittedAt = new Date().toISOString();

    let savedToSanity = false;
    let deliveredByEmailOrWebhook = false;

    // 1. Persist inquiry in Sanity CMS when write token is available
    if (isSanityConfigured && sanityWriteToken) {
      try {
        const writeClient = createClient({
          projectId,
          dataset,
          apiVersion,
          useCdn: false,
          token: sanityWriteToken,
        });
        await writeClient.create({
          _type: "contactInquiry",
          inquiryType: parsed.data.inquiryType,
          name: parsed.data.name,
          email: parsed.data.email,
          organization: parsed.data.organization || undefined,
          subject: parsed.data.subject || undefined,
          message: parsed.data.message,
          status: "new",
          submittedAt,
        });
        savedToSanity = true;
      } catch (err) {
        console.error("[Contact Sanity Save Error]:", err);
      }
    }

    // 2. Send email via Resend API when RESEND_API_KEY is configured
    if (resendApiKey) {
      const typeLabel =
        parsed.data.inquiryType === "collaboration"
          ? "Collaboration Proposal"
          : "General Inquiry";
      const emailSubject = parsed.data.subject
        ? `[Newa Pasa ${typeLabel}] ${parsed.data.subject}`
        : `[Newa Pasa ${typeLabel}] Message from ${parsed.data.name}`;

      const htmlBody = `
        <h2>New ${escapeHtml(typeLabel)}</h2>
        <p><strong>Name:</strong> ${escapeHtml(parsed.data.name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(parsed.data.email)}</p>
        ${parsed.data.organization ? `<p><strong>Organization:</strong> ${escapeHtml(parsed.data.organization)}</p>` : ""}
        ${parsed.data.subject ? `<p><strong>Subject:</strong> ${escapeHtml(parsed.data.subject)}</p>` : ""}
        <p><strong>Message:</strong></p>
        <p style="white-space: pre-line;">${escapeHtml(parsed.data.message)}</p>
        <hr />
        <p style="font-size: 12px; color: #666;">Submitted at ${escapeHtml(submittedAt)}</p>
      `;

      const resendResponse = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: resendFromEmail,
          to: [contactEmail],
          reply_to: parsed.data.email,
          subject: emailSubject,
          html: htmlBody,
        }),
      });

      if (!resendResponse.ok) {
        const errText = await resendResponse.text();
        console.error("[Contact Resend Error]:", errText);
        if (!savedToSanity) {
          return NextResponse.json(
            {
              success: false,
              error: "Failed to deliver inquiry email. Please try again later.",
            },
            { status: 502 }
          );
        }
      } else {
        deliveredByEmailOrWebhook = true;
      }
    }

    // 3. Optional external webhook delivery (e.g. Formspree, Make, or Slack)
    if (webhookUrl) {
      const webhookResponse = await fetch(webhookUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(process.env.CONTACT_FORM_SECRET
            ? { "X-Contact-Secret": process.env.CONTACT_FORM_SECRET }
            : {}),
        },
        body: JSON.stringify({
          to: contactEmail,
          ...parsed.data,
          submittedAt,
        }),
      });

      if (!webhookResponse.ok) {
        if (!savedToSanity && !deliveredByEmailOrWebhook) {
          return NextResponse.json(
            {
              success: false,
              error: "Failed to deliver inquiry. Please try again later.",
            },
            { status: 502 }
          );
        }
      } else {
        deliveredByEmailOrWebhook = true;
      }
    }

    if (!savedToSanity && !deliveredByEmailOrWebhook) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Contact delivery is not configured yet. Please email newapasaofficial@gmail.com directly.",
        },
        { status: 503 }
      );
    }

    return NextResponse.json({
      success: true,
      message:
        "Thank you for reaching out to Newa Pasa. Our team has received your inquiry.",
    });
  } catch {
    return NextResponse.json(
      { success: false, error: "Malformed request payload." },
      { status: 400 }
    );
  }
}

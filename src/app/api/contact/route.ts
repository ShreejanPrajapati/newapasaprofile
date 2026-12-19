import { NextResponse } from "next/server";
import { z } from "zod";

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

    const contactEmail = process.env.CONTACT_EMAIL;
    const webhookUrl = process.env.CONTACT_WEBHOOK_URL;

    // Optional external webhook delivery (e.g. Formspree, Resend, or Slack)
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
          submittedAt: new Date().toISOString(),
        }),
      });

      if (!webhookResponse.ok) {
        return NextResponse.json(
          {
            success: false,
            error: "Failed to deliver inquiry. Please try again later.",
          },
          { status: 502 }
        );
      }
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

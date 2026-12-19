"use client";

import { useState } from "react";
import { CheckCircle2, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

type InquiryType = "general" | "collaboration";

interface ContactFormProps {
  defaultType?: InquiryType;
}

export function ContactForm({ defaultType = "general" }: ContactFormProps) {
  const [inquiryType, setInquiryType] = useState<InquiryType>(defaultType);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus(null);

    if (name.trim().length < 2) {
      setStatus({ type: "error", text: "Please enter your full name." });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus({ type: "error", text: "Please enter a valid email address." });
      return;
    }
    if (message.trim().length < 15) {
      setStatus({
        type: "error",
        text: "Please provide a message of at least 15 characters.",
      });
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          inquiryType,
          name: name.trim(),
          email: email.trim(),
          organization: organization.trim(),
          subject: subject.trim(),
          message: message.trim(),
          website: honeypot,
        }),
      });

      const data = (await response.json()) as {
        success?: boolean;
        message?: string;
        error?: string;
      };

      if (!response.ok || !data.success) {
        setStatus({
          type: "error",
          text:
            data.error || "Unable to send your inquiry. Please try again later.",
        });
      } else {
        setStatus({
          type: "success",
          text:
            data.message ||
            "Thank you for reaching out. Our editorial team will respond soon.",
        });
        setName("");
        setEmail("");
        setOrganization("");
        setSubject("");
        setMessage("");
      }
    } catch {
      setStatus({
        type: "error",
        text: "Network error while submitting your inquiry. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="border border-[var(--color-border)] bg-[var(--color-surface)] p-6 sm:p-8">
      <div
        className="mb-6 flex border-b border-[var(--color-border)]"
        role="tablist"
        aria-label="Inquiry type"
      >
        <button
          type="button"
          role="tab"
          aria-selected={inquiryType === "general"}
          onClick={() => setInquiryType("general")}
          className={cn(
            "border-b-2 px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] transition-colors",
            inquiryType === "general"
              ? "border-[var(--color-heritage-red)] text-[var(--color-heritage-red)]"
              : "border-transparent text-[var(--color-charcoal-muted)] hover:text-[var(--color-charcoal)]"
          )}
        >
          General Inquiry
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={inquiryType === "collaboration"}
          onClick={() => setInquiryType("collaboration")}
          className={cn(
            "border-b-2 px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] transition-colors",
            inquiryType === "collaboration"
              ? "border-[var(--color-heritage-red)] text-[var(--color-heritage-red)]"
              : "border-transparent text-[var(--color-charcoal-muted)] hover:text-[var(--color-charcoal)]"
          )}
        >
          Collaboration Inquiry
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5" noValidate>
        {/* Honeypot anti-spam field */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="contact-website">Website</label>
          <input
            id="contact-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-name"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[var(--color-charcoal)]"
            >
              Full Name <span className="text-[var(--color-heritage-red)]">*</span>
            </label>
            <input
              id="contact-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="w-full border border-[var(--color-border)] bg-[var(--color-ivory)] px-3.5 py-2.5 text-sm text-[var(--color-charcoal)] focus:border-[var(--color-heritage-red)] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[var(--color-charcoal)]"
            >
              Email Address <span className="text-[var(--color-heritage-red)]">*</span>
            </label>
            <input
              id="contact-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full border border-[var(--color-border)] bg-[var(--color-ivory)] px-3.5 py-2.5 text-sm text-[var(--color-charcoal)] focus:border-[var(--color-heritage-red)] focus:outline-none"
            />
          </div>
        </div>

        {inquiryType === "collaboration" && (
          <div>
            <label
              htmlFor="contact-org"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[var(--color-charcoal)]"
            >
              Organization / Community / Brand
            </label>
            <input
              id="contact-org"
              type="text"
              value={organization}
              onChange={(e) => setOrganization(e.target.value)}
              placeholder="Organization or collective name"
              className="w-full border border-[var(--color-border)] bg-[var(--color-ivory)] px-3.5 py-2.5 text-sm text-[var(--color-charcoal)] focus:border-[var(--color-heritage-red)] focus:outline-none"
            />
          </div>
        )}

        <div>
          <label
            htmlFor="contact-subject"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[var(--color-charcoal)]"
          >
            Subject
          </label>
          <input
            id="contact-subject"
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder={
              inquiryType === "collaboration"
                ? "Documentary, heritage walk, or research proposal"
                : "How can we help?"
            }
            className="w-full border border-[var(--color-border)] bg-[var(--color-ivory)] px-3.5 py-2.5 text-sm text-[var(--color-charcoal)] focus:border-[var(--color-heritage-red)] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[var(--color-charcoal)]"
          >
            Message <span className="text-[var(--color-heritage-red)]">*</span>
          </label>
          <textarea
            id="contact-message"
            required
            rows={5}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={
              inquiryType === "collaboration"
                ? "Share details about your cultural project, timeline, and goals..."
                : "Write your message to the Newa Pasa editorial team..."
            }
            className="w-full border border-[var(--color-border)] bg-[var(--color-ivory)] px-3.5 py-2.5 text-sm text-[var(--color-charcoal)] focus:border-[var(--color-heritage-red)] focus:outline-none"
          />
        </div>

        {status && (
          <div
            role="status"
            aria-live="polite"
            className={cn(
              "flex items-start gap-2.5 border p-4 text-sm",
              status.type === "success"
                ? "border-green-300 bg-green-50 text-green-900"
                : "border-red-300 bg-red-50 text-red-900"
            )}
          >
            {status.type === "success" ? (
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
            ) : (
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            )}
            <span>{status.text}</span>
          </div>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="bg-[var(--color-heritage-red)] px-7 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[var(--color-heritage-red-hover)] disabled:opacity-60"
        >
          {submitting
            ? "Sending..."
            : inquiryType === "collaboration"
              ? "Submit Collaboration Inquiry"
              : "Send Message"}
        </button>
      </form>
    </div>
  );
}

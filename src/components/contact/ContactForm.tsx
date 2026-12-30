"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import type { ContactInput } from "@/lib/contact";
import { BUTTON_BASE } from "../shared/ButtonLink";

type InquiryType = ContactInput["inquiryType"];
type FieldName = "name" | "email" | "organization" | "subject" | "message";
type FieldErrors = Partial<Record<FieldName, string>>;

const FIELD_ORDER: FieldName[] = [
  "name",
  "email",
  "organization",
  "subject",
  "message",
];

interface ContactFormProps {
  defaultType?: InquiryType;
  /** Shown when sending fails. */
  email: string;
  /** Outcome of a submission made without JavaScript. */
  initialResult?: "sent" | "failed";
}

export function ContactForm({
  defaultType = "general",
  email,
  initialResult,
}: ContactFormProps) {
  const [inquiryType, setInquiryType] = useState<InquiryType>(defaultType);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState(
    initialResult === "failed"
      ? `Your message was not sent. Check each field and try again, or email ${email}.`
      : ""
  );
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(initialResult === "sent");
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (sent) successRef.current?.focus();
  }, [sent]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;
    const values = Object.fromEntries(new FormData(event.currentTarget));
    setSubmitting(true);
    setFormError("");

    try {
      // Loaded on submit so the validator does not weigh on the first load.
      const { contactSchema } = await import("@/lib/contact");
      const parsed = contactSchema.safeParse(values);
      if (!parsed.success) {
        const next: FieldErrors = {};
        for (const issue of parsed.error.issues) {
          const field = issue.path[0] as FieldName;
          next[field] ??= issue.message;
        }
        setErrors(next);
        const first = FIELD_ORDER.find((field) => next[field]);
        if (first) {
          formRef.current
            ?.querySelector<HTMLElement>(`[name="${first}"]`)
            ?.focus();
        }
        return;
      }
      setErrors({});

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const data = (await response.json().catch(() => ({}))) as {
        success?: boolean;
        error?: string;
      };
      if (response.ok && data.success) {
        setSent(true);
      } else {
        setFormError(
          data.error ||
            `We could not send your message. Please email ${email} instead.`
        );
      }
    } catch {
      setFormError(
        "Your message was not sent because the connection failed. Check your internet and try again."
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (sent) {
    return (
      <div className="border-t-2 border-brick pt-6">
        <h2
          ref={successRef}
          tabIndex={-1}
          className="text-heading outline-none"
        >
          Message sent
        </h2>
        <p className="mt-3 max-w-[52ch] text-lede text-ink-soft">
          Thank you for writing to Newa Pasa. We have received your message and
          will reply by email.
        </p>
        <button
          type="button"
          onClick={() => setSent(false)}
          className="link mt-6"
        >
          Send another message
        </button>
      </div>
    );
  }

  const field = (name: FieldName, hint?: string) => ({
    id: `contact-${name}`,
    name,
    className: "field mt-1.5",
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby":
      [errors[name] && `contact-${name}-error`, hint && `contact-${name}-hint`]
        .filter(Boolean)
        .join(" ") || undefined,
  });

  const error = (name: FieldName) =>
    errors[name] && (
      <p id={`contact-${name}-error`} className="mt-1.5 font-medium text-brick">
        {errors[name]}
      </p>
    );

  return (
    <form
      ref={formRef}
      action="/api/contact"
      method="post"
      onSubmit={handleSubmit}
      noValidate
      className="space-y-6"
    >
      <fieldset>
        <legend className="font-medium">What is this about?</legend>
        <div className="mt-1 flex flex-wrap gap-x-8">
          {(
            [
              ["general", "A general question"],
              ["collaboration", "A collaboration"],
            ] as const
          ).map(([value, label]) => (
            <label key={value} className="flex min-h-11 items-center gap-2.5">
              <input
                type="radio"
                name="inquiryType"
                value={value}
                checked={inquiryType === value}
                onChange={() => setInquiryType(value)}
                className="size-5 accent-brick"
              />
              {label}
            </label>
          ))}
        </div>
      </fieldset>

      {/* Honeypot: people never see it, form-filling bots do. */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="font-medium">
            Your name
          </label>
          <input {...field("name")} type="text" required autoComplete="name" />
          {error("name")}
        </div>
        <div>
          <label htmlFor="contact-email" className="font-medium">
            Email
          </label>
          <input
            {...field("email")}
            type="email"
            required
            autoComplete="email"
          />
          {error("email")}
        </div>
      </div>

      {inquiryType === "collaboration" && (
        <div>
          <label htmlFor="contact-organization" className="font-medium">
            Organization{" "}
            <span className="font-normal text-ink-soft">(optional)</span>
          </label>
          <input
            {...field("organization")}
            type="text"
            autoComplete="organization"
          />
          {error("organization")}
        </div>
      )}

      <div>
        <label htmlFor="contact-subject" className="font-medium">
          Subject <span className="font-normal text-ink-soft">(optional)</span>
        </label>
        <input {...field("subject")} type="text" />
        {error("subject")}
      </div>

      <div>
        <label htmlFor="contact-message" className="font-medium">
          Message
        </label>
        <p id="contact-message-hint" className="text-ink-soft">
          {inquiryType === "collaboration"
            ? "Tell us about the project, its timeline, and what you hope to make."
            : "At least 15 characters."}
        </p>
        <textarea {...field("message", "hint")} rows={7} required />
        {error("message")}
      </div>

      <div role="alert">
        {formError && (
          <p className="border-l-2 border-brick bg-parchment px-4 py-3">{formError}</p>
        )}
      </div>

      <button
        type="submit"
        aria-disabled={submitting}
        className={`${BUTTON_BASE} bg-brick text-paper hover:bg-brick-dark aria-disabled:opacity-60`}
      >
        {submitting ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}

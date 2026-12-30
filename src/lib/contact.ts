import { z } from "zod";

export const DEFAULT_CONTACT_EMAIL = "newapasaofficial@gmail.com";

/** Shared by the form and the API route so both report the same errors. */
export const contactSchema = z.object({
  inquiryType: z.enum(["general", "collaboration"]),
  name: z.string().trim().min(2, "Enter your name.").max(120, "Use 120 characters or fewer."),
  email: z
    .string()
    .trim()
    .max(160, "Use 160 characters or fewer.")
    .email("Enter an email address like name@example.com."),
  organization: z.string().trim().max(160, "Use 160 characters or fewer.").default(""),
  subject: z.string().trim().max(200, "Use 200 characters or fewer.").default(""),
  message: z
    .string()
    .trim()
    .min(15, "Write at least 15 characters.")
    .max(5000, "Use 5,000 characters or fewer."),
  website: z.string().max(500).default(""),
});

export type ContactInput = z.infer<typeof contactSchema>;

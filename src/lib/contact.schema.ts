import { z } from "zod";

// Shared by the contact form (browser) and the server function that stores the message.
export const contactSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(100, "Name must be 100 characters or fewer."),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email address.")
    .max(255, "Email must be 255 characters or fewer.")
    .email("Please enter a valid email address."),
  phone: z
    .string()
    .trim()
    .max(30, "Phone number must be 30 characters or fewer.")
    .regex(/^[0-9+()\-\s]*$/, "Use digits, spaces and + ( ) - only."),
  subject: z
    .string()
    .trim()
    .min(3, "Please add a subject.")
    .max(150, "Subject must be 150 characters or fewer."),
  message: z
    .string()
    .trim()
    .min(10, "Please write at least 10 characters.")
    .max(3000, "Message must be 3000 characters or fewer."),
});

export type ContactInput = z.infer<typeof contactSchema>;

// Extra fields the form sends for spam protection. People never fill `website`.
export const contactSubmissionSchema = contactSchema.extend({
  website: z.string().max(200).default(""),
  elapsedMs: z.number().int().min(0).max(86_400_000),
});

export type ContactSubmission = z.infer<typeof contactSubmissionSchema>;

/** A real person leaves the hidden field empty and takes a moment to fill the form. */
export const MIN_FILL_TIME_MS = 3000;

export function looksAutomated(input: { website: string; elapsedMs: number }): boolean {
  return input.website.trim().length > 0 || input.elapsedMs < MIN_FILL_TIME_MS;
}

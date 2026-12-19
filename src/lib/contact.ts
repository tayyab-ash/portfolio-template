import { z } from "zod";
import { email as contactEmail } from "../data/socials";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100, "Keep the name under 100 characters."),
  email: z
    .string()
    .trim()
    .min(1, "Enter your email address so I can reply.")
    .pipe(z.email("That doesn't look like a valid email address.")),
  subject: z.string().trim().min(3, "Add a short subject.").max(150, "Keep the subject under 150 characters."),
  message: z
    .string()
    .trim()
    .min(20, "A bit more detail helps — at least 20 characters.")
    .max(5000, "Keep the message under 5,000 characters."),
});

export type ContactValues = z.infer<typeof contactSchema>;

const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT?.trim() || null;

/**
 * - "endpoint": POSTs JSON to VITE_CONTACT_ENDPOINT (Formspree, Getform, your own API).
 * - "mailto":   no endpoint configured; opens the visitor's email app with the message filled in.
 * - "unconfigured": neither an endpoint nor an email address is set.
 */
export type DeliveryMode = "endpoint" | "mailto" | "unconfigured";

export const deliveryMode: DeliveryMode = endpoint ? "endpoint" : contactEmail ? "mailto" : "unconfigured";

export async function sendToEndpoint(values: ContactValues): Promise<void> {
  if (!endpoint) throw new Error("No contact endpoint configured.");

  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    // `_subject` sets the subject of Formspree's notification email; other services ignore it.
    body: JSON.stringify({ ...values, _subject: `Portfolio: ${values.subject}` }),
  });

  if (!response.ok) {
    // Formspree explains failures as { errors: [{ message }] }; fall back to the status code.
    let detail = `The server responded with ${response.status}.`;
    try {
      const body = (await response.json()) as { errors?: { message?: string }[] };
      const messages = body.errors?.map((e) => e.message).filter(Boolean);
      if (messages?.length) detail = `${messages.join(" ")}.`.replace(/\.\.$/, ".");
    } catch {
      // Not JSON: keep the status-code message.
    }
    throw new Error(detail);
  }
}

export function buildMailto(values: ContactValues): string {
  const body = `${values.message}\n\n— ${values.name}\n${values.email}`;
  const params = new URLSearchParams({ subject: values.subject, body });
  // URLSearchParams encodes spaces as "+", which most mail clients show literally.
  return `mailto:${contactEmail}?${params.toString().replace(/\+/g, "%20")}`;
}

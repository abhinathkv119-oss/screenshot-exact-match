import { createServerFn } from "@tanstack/react-start";
import { notifyOwner } from "@lovable.dev/email-js";

import { contactSubmissionSchema, looksAutomated } from "./contact.schema";

export type ContactResult = { ok: true } | { ok: false; error: string };

export const submitContactMessage = createServerFn({ method: "POST" })
  .inputValidator((data) => contactSubmissionSchema.parse(data))
  .handler(async ({ data }): Promise<ContactResult> => {
    const id = crypto.randomUUID();
    const automated = looksAutomated(data);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    const { error } = await supabaseAdmin.from("contact_messages").insert({
      id,
      full_name: data.fullName,
      email: data.email,
      phone: data.phone.length > 0 ? data.phone : null,
      subject: data.subject,
      message: data.message,
      flagged_spam: automated,
    });

    if (error) {
      console.error("[contact] could not store message:", error.message);
      return { ok: false, error: "Your message could not be saved. Please try again in a moment." };
    }

    // Likely bots are stored (flagged) but never emailed.
    if (!automated) {
      const result = await notifyOwner(
        {
          subject: "New message from your portfolio contact form",
          text: [
            `Name: ${data.fullName}`,
            `Email: ${data.email}`,
            `Phone: ${data.phone.length > 0 ? data.phone : "Not provided"}`,
            `Subject: ${data.subject}`,
            "",
            data.message,
          ].join("\n"),
          replyTo: data.email,
        },
        { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `contact-${id}` },
      );
      console.log("owner notification", JSON.stringify(result));
    }

    return { ok: true };
  });

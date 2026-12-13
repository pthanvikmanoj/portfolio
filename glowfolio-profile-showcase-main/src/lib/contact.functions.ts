import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const contactInput = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().email().max(255),
  company: z.string().trim().max(120),
  message: z.string().trim().min(1).max(2000),
  trap: z.string().max(200).optional().default(""),
});

export const sendContactMessage = createServerFn({ method: "POST" })
  .inputValidator((d) => contactInput.parse(d))
  .handler(async ({ data }) => {
    const { name, email, company, message, trap } = data;
    const id = crypto.randomUUID();
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin
      .from("contact_messages")
      .insert({ id, name, email, company: company || null, message });
    if (error) {
      console.error("contact insert failed", error.message);
      return { ok: false };
    }
    if (trap) return { ok: true }; // a bot: stored, not emailed
    const { notifyOwner } = await import("@lovable.dev/email-js");
    await notifyOwner(
      {
        subject: "New recruiter message from your portfolio",
        text: `Name: ${name}\nEmail: ${email}\nCompany: ${company || "—"}\n\n${message}`,
        replyTo: email,
      },
      { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `contact-${id}` },
    );
    return { ok: true };
  });

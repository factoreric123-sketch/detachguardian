import { createClient } from "npm:@supabase/supabase-js@2";
import { corsHeaders } from "npm:@supabase/supabase-js@2/cors";
import { contactSchema } from "./validation.ts";
import { sendTemplateEmail } from "../_shared/transactional-email-templates/send-email.ts";

const respond = (body: object, status = 200) => new Response(JSON.stringify(body), {
  status,
  headers: { ...corsHeaders, "Content-Type": "application/json" },
});

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  if (req.method !== "POST") return respond({ error: "Method not allowed" }, 405);

  try {
    const input = await req.json().catch(() => null);
    const parsed = contactSchema.safeParse(input);
    if (!parsed.success) return respond({ error: "Please provide a valid name, email and message." }, 400);

    const url = Deno.env.get("SUPABASE_URL");
    const key = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    if (!url || !key) return respond({ error: "Contact service is unavailable." }, 503);
    const db = createClient(url, key);
    const { data, error } = await db.from("contact_submissions")
      .insert(parsed.data).select("id").single();
    if (error || !data) {
      console.error("Unable to save contact submission", error?.code);
      return respond({ error: "Your message could not be saved. Please try again." }, 500);
    }

    let notificationStatus = "pending";
    try {
      const sent = await sendTemplateEmail("contact-notification", "getdetach@gmail.com", {
        templateData: parsed.data,
        replyTo: parsed.data.email,
        idempotencyKey: `contact-notification-${data.id}`,
      });
      notificationStatus = sent.sent ? "sent" : "suppressed";
    } catch (error) {
      console.error("Contact notification failed", error instanceof Error ? error.message : "Unknown email error");
      notificationStatus = "failed";
    }
    await db.from("contact_submissions").update({ notification_status: notificationStatus }).eq("id", data.id);
    return respond({ success: true, submissionId: data.id, notificationStatus });
  } catch {
    return respond({ error: "Contact service is unavailable. Please try again." }, 500);
  }
});

import { sendEmailAndLog } from '../_shared/transactional-email-templates/send-and-log.ts'
import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import Stripe from "https://esm.sh/stripe@18.5.0";
import { createClient } from "npm:@supabase/supabase-js@2";
import { isGuardianOrder } from "../_shared/guardian-order.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { sessionId } = await req.json();

    if (typeof sessionId !== "string" || !/^cs_[A-Za-z0-9_]{10,200}$/.test(sessionId)) {
      return new Response(JSON.stringify({ error: "Missing sessionId" }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 400,
      });
    }

    const stripe = new Stripe(Deno.env.get("STRIPE_SECRET_KEY") || "", {
      apiVersion: "2025-08-27.basil",
    });

    const session = await stripe.checkout.sessions.retrieve(sessionId, {
      expand: ["line_items"],
    });

    if (session.payment_status !== "paid" && session.payment_status !== "no_payment_required") {
      return new Response(JSON.stringify({ error: "Payment not completed" }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 400,
      });
    }

    // The Stripe account is shared with Detach: only confirm Guardian card orders.
    if (!isGuardianOrder(session.line_items?.data as any)) {
      return new Response(JSON.stringify({ error: "Not a Detach Guardian order" }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 400,
      });
    }

    const customerEmail = session.customer_details?.email;
    const customerName = session.customer_details?.name || "";
    // Stripe moved shipping details to collected_information on newer API versions;
    // fall back to the legacy field and finally to the billing address.
    const shippingDetails =
      (session as any).collected_information?.shipping_details ||
      (session as any).shipping_details ||
      null;
    const shippingAddress = shippingDetails?.address || session.customer_details?.address;
    const shippingName = shippingDetails?.name || customerName;
    const quantity = session.line_items?.data?.[0]?.quantity || 1;
    const total = session.amount_total ? (session.amount_total / 100).toFixed(2) : "9.99";

    if (!customerEmail) {
      return new Response(JSON.stringify({ error: "No customer email found" }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
        status: 400,
      });
    }

    const addressLines = shippingAddress
      ? [
          shippingName,
          shippingAddress.line1,
          shippingAddress.line2,
          `${shippingAddress.city || ""}${shippingAddress.city ? ", " : ""}${shippingAddress.state || ""} ${shippingAddress.postal_code || ""}`.trim(),
          shippingAddress.country,
        ]
          .filter(Boolean)
          .join("\n")
      : "";

    // Send order confirmation via Lovable's transactional email system
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    const { data: orderNumber, error: orderNumberError } = await supabase.rpc("get_or_create_order_number", {
      _session_id: sessionId,
    });
    if (orderNumberError || typeof orderNumber !== "string") {
      throw orderNumberError || new Error("Could not assign an order number");
    }

    // Send the same order confirmation email to both the customer and the Detach team
    const recipients = [customerEmail, "getdetach@gmail.com"];
    for (const recipient of recipients) {
      // Deduplicate: a unique row per (session, recipient) means repeated calls to
      // this endpoint can never send the same confirmation email twice.
      const { error: dedupeError } = await supabase
        .from("order_confirmation_sends")
        .insert({ stripe_session_id: sessionId, recipient_email: recipient });
      if (dedupeError) {
        if (dedupeError.code === "23505") {
          console.log(`Order confirmation already sent for ${sessionId}`);
        } else {
          console.error("Dedupe insert failed:", dedupeError.message);
        }
        continue;
      }

      const { error: emailError } = await sendEmailAndLog(supabase, {
        body: {
          templateName: "order-confirmation",
          recipientEmail: recipient,
          idempotencyKey: `order-confirm-${sessionId}-${recipient}`,
          templateData: {
            orderNumber,
            customerName,
            customerEmail,
            quantity,
            total,
            addressLines,
          },
        },
      });
      if (emailError) {
        console.error("Failed to send order confirmation:", emailError);
      }
    }

    return new Response(JSON.stringify({ success: true }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 200,
    });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : "Unknown error";
    console.error("Order confirmation error:", msg);
    return new Response(JSON.stringify({ error: msg }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 500,
    });
  }
});

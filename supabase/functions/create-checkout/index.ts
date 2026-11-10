import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import Stripe from "https://esm.sh/stripe@18.5.0";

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
    const stripe = new Stripe(Deno.env.get("STRIPE_SECRET_KEY") || "", {
      apiVersion: "2025-08-27.basil",
    });

    // Redirect targets are never derived from the request (Origin/Referer can be
    // spoofed by a third-party site calling this function).
    const SITE_URL = (Deno.env.get("SITE_URL") || "https://detachguardian.com").replace(/\/+$/, "");

    const body = await req.json();
    const { affiliateCode } = body;
    const cleanRef = typeof affiliateCode === "string"
      ? affiliateCode.toLowerCase().trim().slice(0, 64)
      : "";

    const cardQty = Math.min(Math.max(parseInt(String(body.quantity ?? 1), 10) || 1, 1), 50);
    // Magnet is an add-on: it can never exceed the number of cards, and it
    // cannot be purchased on its own.
    const requestedMagnets = parseInt(String(body.magnetQuantity ?? 0), 10) || 0;
    const magnetQty = Math.min(Math.max(requestedMagnets, 0), cardQty);

    const line_items: Array<{ price: string; quantity: number }> = [
      { price: "price_1UaNJUIZGOywGX0dB8NTNcDd", quantity: cardQty },
    ];
    if (magnetQty > 0) {
      line_items.push({ price: "price_1U2JKxIZGOywGX0d16zufVPi", quantity: magnetQty });
    }

    const session = await stripe.checkout.sessions.create({
      line_items,
      mode: "payment",
      allow_promotion_codes: true,
      shipping_address_collection: {
        allowed_countries: [
          "US", "CA", "GB", "AU", "NZ", "IE",
          "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR", "HU", "IS", "IT", "LV", "LI", "LT", "LU", "MT", "NL", "NO", "PL", "PT", "RO", "SK", "SI", "ES", "SE", "CH",
          "JP", "HK", "SG", "KR", "TW", "IL", "AE", "QA", "SA", "KW", "BH", "OM",
          "MX", "BR", "AR", "CL", "CO", "PE", "UY", "CR", "PA", "PR", "TT", "BS", "BB", "JM", "GY", "SR", "DO", "EC", "BO", "PY", "GT", "SV", "HN", "NI",
          "ZA", "EG", "MA", "KE", "NG", "GH",
          "IN", "TH", "MY", "PH", "ID", "VN", "PK", "BD", "LK", "NP", "CN", "KH",
          "RU", "BY", "TR", "GE", "AM", "AZ", "KZ", "UZ", "MN", "AL", "BA", "RS", "ME", "MK", "MD", "UA", "SM", "MC", "AD", "GI",
          "DZ", "TN",
        ],
      },
      metadata: cleanRef ? { affiliate_code: cleanRef } : undefined,
      success_url: `${SITE_URL}/shop?success=true&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${SITE_URL}/shop`,
    });

    return new Response(JSON.stringify({ url: session.url }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 200,
    });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : "Unknown error";
    return new Response(JSON.stringify({ error: msg }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 500,
    });
  }
});

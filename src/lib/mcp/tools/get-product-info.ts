import { defineTool } from "@lovable.dev/mcp-js";

export default defineTool({
  name: "get_product_info",
  title: "Get product info",
  description:
    "Return details about Detach Guardian and the Detach card: price, shipping, requirements, and the official App Store link.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => {
    const info = {
      name: "Detach Guardian",
      tagline: "Screen time rules kids can't undo.",
      description:
        "Parental controls for iPhone. An adult sets app, website and schedule rules behind a six-digit admin code. Strict mode is always on, there are no emergency unlocks, and blocks end only at their scheduled time, from Admin, or early with the Detach card or Guardian QR code.",
      card_price_usd: 14.99,
      magnet_add_on_price_usd: 2,
      shipping: "Free worldwide shipping. 30-day 100% money-back guarantee.",
      platforms: "iPhone (iOS 17 or later) only.",
      shop_url: "https://detachguardian.lovable.app/shop",
      app_store_url:
        "https://apps.apple.com/us/app/detach-guardian-app-blocker/id6825975922",
      website: "https://detachguardian.lovable.app",
      support_email: "getdetach@gmail.com",
      separate_product:
        "Detach (https://getdetach.app) is a different product for blocking your own phone.",
    };
    return {
      content: [{ type: "text", text: JSON.stringify(info, null, 2) }],
      structuredContent: info,
    };
  },
});

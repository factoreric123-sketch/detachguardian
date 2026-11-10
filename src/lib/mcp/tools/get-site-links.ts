import { defineTool } from "@lovable.dev/mcp-js";

export default defineTool({
  name: "get_site_links",
  title: "Get site links",
  description:
    "Return the key public URLs on the Detach Guardian site so assistants can link users to the right page.",
  inputSchema: {},
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: () => {
    const links = {
      home: "https://detachguardian.lovable.app/",
      shop: "https://detachguardian.lovable.app/shop",
      faq: "https://detachguardian.lovable.app/detach-faq",
      contact: "https://detachguardian.lovable.app/contact",
      privacy_policy: "https://detachguardian.lovable.app/detach-guardian-privacy-policy",
      terms: "https://detachguardian.lovable.app/terms",
      app_store:
        "https://apps.apple.com/us/app/detach-guardian-app-blocker/id6825975922",
      detach_for_yourself: "https://getdetach.app",
    };
    return {
      content: [{ type: "text", text: JSON.stringify(links, null, 2) }],
      structuredContent: links,
    };
  },
});

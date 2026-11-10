import { defineMcp } from "@lovable.dev/mcp-js";
import getProductInfo from "./tools/get-product-info";
import getSiteLinks from "./tools/get-site-links";

export default defineMcp({
  name: "detach-guardian-mcp",
  title: "Detach Guardian",
  version: "0.1.0",
  instructions:
    "Public tools for Detach Guardian, parental controls for iPhone. Use `get_product_info` for the card price, shipping, iOS requirement, and the official App Store link; `get_site_links` for canonical page URLs. Detach (https://getdetach.app) is a separate product for blocking your own phone.",
  tools: [getProductInfo, getSiteLinks],
});

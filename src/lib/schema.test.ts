import { describe, expect, it } from "vitest";
import { cardProductSchema, softwareApplicationSchema } from "./schema";

describe("Guardian product constraints", () => {
  it("supports only iOS 17 or later", () => {
    expect(softwareApplicationSchema("/").operatingSystem).toEqual(["iOS 17 or later"]);
  });

  it("does not publish an unconfirmed app price", () => {
    expect(softwareApplicationSchema("/")).not.toHaveProperty("offers");
  });

  it("always uses the www homepage as the software application URL", () => {
    expect(softwareApplicationSchema("/detach-faq").url).toBe("https://www.detachguardian.com/");
  });

  it("includes the unchanged software application on the homepage without commerce or review fields", () => {
    const app = homepageSchemas("/logo.png").find((schema) => schema["@type"] === "SoftwareApplication");
    expect(app).toEqual(softwareApplicationSchema("/"));
    for (const field of ["offers", "price", "rating", "aggregateRating", "review"]) {
      expect(app).not.toHaveProperty(field);
    }
  });

  it("publishes the confirmed $14.99 card price in USD", () => {
    expect(cardProductSchema().offers.price).toBe("14.99");
    expect(cardProductSchema().offers.priceCurrency).toBe("USD");
  });

  it("points downloads at the Detach Guardian App Store listing", () => {
    expect(softwareApplicationSchema("/").downloadUrl).toBe(
      "https://apps.apple.com/us/app/detach-guardian-app-blocker/id6825975922",
    );
  });

  it("never directs downloads to the original Detach app", () => {
    expect(softwareApplicationSchema("/").downloadUrl).not.toContain("6759267252");
  });
});
import { homepageSchemas } from "./schema";
describe("homepage and shop schema", () => {
  it("MobileApplication has no offers and targets iOS 17", () => {
    const app = homepageSchemas("/logo.png").find((schema) => schema["@type"] === "MobileApplication");
    expect(app?.operatingSystem).toBe("iOS 17 or later");
    expect(app).not.toHaveProperty("offers");
  });
  it("card offer has free shipping and 30-day returns", () => {
    const o = cardProductSchema("/card.jpg").offers;
    expect(o.shippingDetails.shippingRate.value).toBe(0);
    expect(o.hasMerchantReturnPolicy.merchantReturnDays).toBe(30);
  });
});

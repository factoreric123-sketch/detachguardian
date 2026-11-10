import { describe, expect, it } from "vitest";
import { cardProductSchema, softwareApplicationSchema } from "./schema";

describe("Guardian product constraints", () => {
  it("supports only iOS 17 or later", () => {
    expect(softwareApplicationSchema("/").operatingSystem).toEqual(["iOS 17 or later"]);
  });

  it("does not publish an unconfirmed app price", () => {
    expect(softwareApplicationSchema("/")).not.toHaveProperty("offers");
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
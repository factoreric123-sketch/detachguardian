import { describe, expect, it } from "vitest";
import { cardProductSchema, softwareApplicationSchema } from "./schema";

describe("Guardian product constraints", () => {
  it("supports only iOS 17 or later", () => {
    expect(softwareApplicationSchema("/").operatingSystem).toEqual(["iOS 17 or later"]);
  });

  it("does not publish an unconfirmed app price", () => {
    expect(softwareApplicationSchema("/")).not.toHaveProperty("offers");
  });

  it("does not publish an unconfirmed card price", () => {
    expect(cardProductSchema()).not.toHaveProperty("offers");
  });

  it("does not direct downloads to the original Detach app", () => {
    expect(softwareApplicationSchema("/")).not.toHaveProperty("downloadUrl");
  });
});
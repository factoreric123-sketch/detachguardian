import { describe, expect, it } from "vitest";
import { CARD_PRICE_CENTS, orderTotal } from "./commerce";

describe("Guardian card price", () => {
  it("charges $14.99 per card", () => {
    expect(CARD_PRICE_CENTS).toBe(1499);
    expect(orderTotal(1)).toBe("14.99");
    expect(orderTotal(2)).toBe("29.98");
  });
});

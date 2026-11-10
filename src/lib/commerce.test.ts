import { describe, expect, it } from "vitest";
import { CARD_PRICE_CENTS, MAGNET_PRICE_CENTS, orderTotal } from "./commerce";

describe("Guardian card and magnet prices", () => {
  it("charges $14.99 per card", () => {
    expect(CARD_PRICE_CENTS).toBe(1499);
    expect(orderTotal(1, false)).toBe("14.99");
    expect(orderTotal(2, false)).toBe("29.98");
  });

  it("adds an optional $2 magnet per card", () => {
    expect(MAGNET_PRICE_CENTS).toBe(200);
    expect(orderTotal(1, true)).toBe("16.99");
    expect(orderTotal(2, true)).toBe("33.98");
  });
});

import { describe, expect, it } from "vitest";
import { CARD_PRICE_CENTS, MAGNET_PRICE_CENTS, orderTotal } from "./commerce";

describe("Guardian card and magnet prices", () => {
  it("charges $9.99 per card", () => {
    expect(CARD_PRICE_CENTS).toBe(999);
    expect(orderTotal(1, false)).toBe("9.99");
    expect(orderTotal(2, false)).toBe("19.98");
  });

  it("adds an optional $2 magnet per card", () => {
    expect(MAGNET_PRICE_CENTS).toBe(200);
    expect(orderTotal(1, true)).toBe("11.99");
    expect(orderTotal(2, true)).toBe("23.98");
  });
});
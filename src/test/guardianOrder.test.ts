import { describe, expect, it } from "vitest";
import { isGuardianOrder } from "../../supabase/functions/_shared/guardian-order";

describe("isGuardianOrder", () => {
  it("accepts an order for the Guardian card", () => {
    expect(isGuardianOrder([{ price: { product: "prod_VbaUE0ERSnL5Lg" } }])).toBe(true);
    expect(isGuardianOrder([{ price: { product: { id: "prod_VbaUE0ERSnL5Lg" } } }])).toBe(true);
  });
  it("ignores orders for the separate Detach product", () => {
    expect(isGuardianOrder([{ price: { product: "prod_someDetachCard" } }])).toBe(false);
    expect(isGuardianOrder([])).toBe(false);
    expect(isGuardianOrder(undefined)).toBe(false);
  });
});

export const CARD_PRICE_CENTS = 1499;

export const orderTotal = (quantity: number) =>
  ((CARD_PRICE_CENTS * quantity) / 100).toFixed(2);

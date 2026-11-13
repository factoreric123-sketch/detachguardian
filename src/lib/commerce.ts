export const CARD_PRICE_CENTS = 1499;

export const orderTotal = (quantity: number) =>
  ((CARD_PRICE_CENTS * quantity) / 100).toFixed(2);

// Shown on the FAQ page. Update once the App Store pricing is confirmed.
export const APP_PRICING = "see the App Store listing";

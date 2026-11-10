export const CARD_PRICE_CENTS = 1499;
export const MAGNET_PRICE_CENTS = 200;

export const orderTotal = (quantity: number, addMagnet: boolean) =>
  ((CARD_PRICE_CENTS + (addMagnet ? MAGNET_PRICE_CENTS : 0)) * quantity / 100).toFixed(2);
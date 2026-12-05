// The Stripe account is shared with the separate Detach site, so every Stripe
// event reaches both backends. Guardian only acts on orders for its own card.
export const GUARDIAN_PRODUCT_ID = "prod_VbaUE0ERSnL5Lg";

// Shared Guardian unlock QR image in the public email-assets bucket.
// Detach has a different QR code; never use the Detach image here.
export const GUARDIAN_QR_IMAGE_PATH = "guardian-unlock-qr.png";

type LineItem = { price?: { product?: string | { id?: string } | null } | null };

export function isGuardianOrder(lineItems: LineItem[] | null | undefined): boolean {
  return (lineItems ?? []).some((li) => {
    const product = li?.price?.product;
    const id = typeof product === "string" ? product : product?.id;
    return id === GUARDIAN_PRODUCT_ID;
  });
}

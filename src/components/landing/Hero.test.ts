import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { CARD_PRICE_CENTS } from "@/lib/commerce";

const hero = readFileSync(resolve(process.cwd(), "src/components/landing/Hero.tsx"), "utf8");

describe("Hero pricing note", () => {
  const line = "Free to download. The Detach card is $14.99, one time.";

  it("shows the exact muted line under the hero buttons", () => {
    expect(hero).toContain(line);
  });

  it("states the same card price the checkout charges", () => {
    const stated = hero.match(/The Detach card is \$([0-9]+\.[0-9]{2})/);
    expect(stated).not.toBeNull();
    expect(Number(stated![1]) * 100).toBe(CARD_PRICE_CENTS);
  });
});

describe("Hero privacy note", () => {
  it("sits under the pricing line with the full sentence", () => {
    const priceAt = hero.indexOf("one time.");
    const privacyAt = hero.indexOf("Your app choices stay on the device.");
    expect(privacyAt).toBeGreaterThan(priceAt);
    expect(hero).toContain("No accounts, no ads, no");
  });

  it("links the word tracking to the Guardian privacy policy route", () => {
    expect(hero).toMatch(/href="\/detach-guardian-privacy-policy"/);
    expect(hero).toMatch(/>\s*tracking\s*<\/a>/);
  });
});

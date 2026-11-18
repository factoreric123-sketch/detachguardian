import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const section = readFileSync(
  resolve(process.cwd(), "src/components/landing/CommonQuestions.tsx"),
  "utf8",
);
const index = readFileSync(resolve(process.cwd(), "src/pages/Index.tsx"), "utf8");

const QUESTIONS = [
  "What is Detach Guardian?",
  "Do I need to install anything on my own phone?",
  "Can my child delete the app?",
  "What if I lose the Detach card?",
  "How much does it cost?",
];

const ANSWERS = [
  "Detach Guardian is an iPhone parental control app. It blocks apps and websites on your child's iPhone, and only an adult can end a block, using a physical Detach card or a 6-digit admin code.",
  "No. Detach Guardian is set up on your child's iPhone. You don't need to install an app on your phone or use Family Sharing.",
  "Not while a block is running. Detach Guardian can't be deleted mid-block.",
  "Adults can still end blocks from the Admin area with the 6-digit admin code while you order a replacement.",
  "The app is free to download. The Detach card is $14.99, one time, with free worldwide shipping and a 30-day money-back guarantee.",
];

describe("Homepage Common questions section", () => {
  it("lists the five supplied questions as H3 triggers", () => {
    for (const q of QUESTIONS) expect(section).toContain(q);
    expect(section).toMatch(/headingLevel="h3"/);
  });

  it("keeps the supplied answers word for word", () => {
    for (const a of ANSWERS) expect(section).toContain(a);
  });

  it("keeps collapsed answers mounted in the DOM instead of unmounting them", () => {
    expect(section).toMatch(/<AccordionContent\s+forceMount/);
  });

  it("does not add FAQPage schema to the homepage", () => {
    expect(section).not.toContain("FAQPage");
    expect(section).not.toContain("application/ld+json");
  });

  it("links to the full FAQ page", () => {
    expect(section).toContain('to="/detach-faq"');
    expect(section).toContain("See all questions");
  });

  it("renders after the last content section and before the footer", () => {
    const at = index.indexOf("<CommonQuestions />");
    expect(at).toBeGreaterThan(index.indexOf("<HowItWorks />"));
    expect(at).toBeLessThan(index.indexOf("<Footer />"));
  });
});

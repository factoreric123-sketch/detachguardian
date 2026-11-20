import { describe, expect, it } from "vitest";
import { guideFaqs, GUIDE_PATH } from "./parentalControlsContent";
import { breadcrumbSchema, faqPageSchema } from "@/lib/schema";

describe("parental-controls guide metadata", () => {
  it("includes exactly five FAQs from the visible content source", () => {
    const schema = faqPageSchema(guideFaqs);
    expect(schema.mainEntity).toHaveLength(5);
    expect(schema.mainEntity.map((item) => ({ question: item.name, answer: item.acceptedAnswer.text }))).toEqual(guideFaqs);
  });
  it("uses the specified www homepage and guide breadcrumb URLs", () => {
    const schema = breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Parental Controls for iPhone", path: GUIDE_PATH }]);
    expect(schema.itemListElement.map((item) => item.item)).toEqual(["https://www.detachguardian.com/", "https://www.detachguardian.com/parental-controls-iphone"]);
  });
});
import { describe, expect, it } from "vitest";
import { COMPARISON_PATH, comparisonFaqs, comparisonSchemas } from "./appleScreenTimeContent";
import { breadcrumbSchema, faqPageSchema } from "@/lib/schema";

describe("Apple Screen Time comparison metadata", () => {
  it("uses exactly four FAQs from the visible answer source", () => {
    const schema = faqPageSchema(comparisonFaqs);
    expect(schema.mainEntity).toHaveLength(4);
    expect(schema.mainEntity.map((item) => ({ question: item.name, answer: item.acceptedAnswer.text }))).toEqual(comparisonFaqs);
  });
  it("uses only Home and the self-referencing comparison URL in breadcrumbs", () => {
    const schema = breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Detach Guardian vs Apple Screen Time", path: COMPARISON_PATH }]);
    expect(schema.itemListElement.map((item) => item.item)).toEqual(["https://www.detachguardian.com/", "https://www.detachguardian.com/vs/apple-screen-time"]);
  });
  it("mounts only the two page-owned breadcrumb and FAQ schemas", () => {
    expect(comparisonSchemas.map(({ id, data }) => [id, data["@type"]])).toEqual([
      ["vs-apple-breadcrumb-schema", "BreadcrumbList"],
      ["vs-apple-faq-schema", "FAQPage"],
    ]);
  });
});
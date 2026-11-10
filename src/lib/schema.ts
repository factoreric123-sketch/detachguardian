import { CARD_PRICE_CENTS } from "./commerce";

export const SITE = "https://detach-focus-guardian.lovable.app";
export const APP_STORE_URL =
  "https://apps.apple.com/us/app/detach-guardian-app-blocker/id6825975922";
export const APP_STORE_ID = "6825975922";
export const GOOGLE_PLAY_URL = "";

export const abs = (path: string) => (path.startsWith("http") ? path : `${SITE}${path}`);

export const softwareApplicationSchema = (path: string) => ({
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Detach Guardian",
  operatingSystem: ["iOS 17 or later"],
  applicationCategory: "UtilitiesApplication",
  applicationSubCategory: "Parental Controls",
  description:
    "Detach Guardian lets adults set screen-time rules on a child’s or student’s iPhone. Rules are behind a six-digit admin code, strict mode is always on, and schedules start blocks automatically.",
  url: abs(path),
  downloadUrl: APP_STORE_URL,
  sameAs: [APP_STORE_URL],
  brand: { "@type": "Brand", name: "Detach" },
});

export const cardProductSchema = () => ({
  "@context": "https://schema.org",
  "@type": "Product",
  name: "Detach Card",
  description:
    "The physical key that ends a Detach Guardian block early. Keep the Detach card with the adult.",
  brand: { "@type": "Brand", name: "Detach" },
  category: "App Blocker",
  url: `${SITE}/shop`,
  offers: {
    "@type": "Offer",
    price: (CARD_PRICE_CENTS / 100).toFixed(2),
    priceCurrency: "USD",
    url: `${SITE}/shop`,
  },
});

export const breadcrumbSchema = (items: Array<{ name: string; path: string }>) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: item.name,
    item: abs(item.path),
  })),
});

export const faqPageSchema = (faqs: Array<{ question: string; answer: string }>) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.answer },
  })),
});

export const howToSchema = ({
  name,
  description,
  steps,
}: {
  name: string;
  description: string;
  steps: Array<{ name: string; text: string }>;
}) => ({
  "@context": "https://schema.org",
  "@type": "HowTo",
  name,
  description,
  totalTime: "PT5M",
  supply: [{ "@type": "HowToSupply", name: "Detach card" }],
  tool: [{ "@type": "HowToTool", name: "iPhone running iOS 17 or later" }],
  step: steps.map((s, i) => ({
    "@type": "HowToStep",
    position: i + 1,
    name: s.name,
    text: s.text,
  })),
});

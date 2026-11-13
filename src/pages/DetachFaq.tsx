import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import StoreBadges from "@/components/StoreBadges";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { setCanonical, resetCanonical, setSocialMeta, resetSocialMeta } from "@/lib/canonical";
import { JsonLd, Breadcrumbs } from "@/components/geo/GeoBlocks";
import { APP_PRICING } from "@/lib/commerce";
import { breadcrumbSchema, faqPageSchema, softwareApplicationSchema } from "@/lib/schema";

const PATH = "/detach-faq";

const faqs = [
  {
    "question": "What is Detach Guardian?",
    "answer": "Parental controls for iPhone. An adult sets which apps and websites are blocked and when, and the child can't change it."
  },
  {
    "question": "Who is it for?",
    "answer": "Parents, guardians and schools."
  },
  {
    "question": "Can my child delete the app or turn it off?",
    "answer": "Not during a block: strict mode is on by default, so the app can't be deleted while a block is running. All settings are behind the admin code."
  },
  {
    "question": "How does a block end?",
    "answer": "When its schedule ends, when an adult ends it in the Admin area, or early with the Detach card or the Detach Guardian QR code. There are no emergency unlocks."
  },
  {
    "question": "What can I block?",
    "answer": "Any apps or app categories through Apple's Screen Time, plus websites. Social media, YouTube and game websites are pre-selected, and adult content is blocked by default."
  },
  {
    "question": "Is my phone compatible?",
    "answer": "iPhone with iOS 17 or later. Requires Screen Time permission."
  },
  {
    "question": "What if the card is lost?",
    "answer": "Adults can still end blocks from the Admin area, and you can order a replacement card."
  },
  {
    "question": "Does it work for a whole class or school?",
    "answer": "[YOUR ANSWER / BULK OPTIONS]."
  },
  {
    "question": "Does Detach Guardian collect data?",
    "answer": "No accounts, no ads, no tracking. App choices stay on the device. See the Privacy Policy."
  },
  {
    "question": "How much is it?",
    "answer": "App: [APP PRICE]. Card: $14.99."
  },
  {
    "question": "Is it the same as Detach?",
    "answer": "Same card, different purpose: Detach is for blocking your own phone. Guardian is for adults setting rules on a child's or student's phone."
  }
];

const DetachFaq = () => {
  useEffect(() => {
    setCanonical(PATH);
    setSocialMeta({
      title: "Detach Guardian FAQ | Setup, Rules and Compatibility",
      description:
      "Answers for parents and schools about Detach Guardian, admin rules, schedules, iPhone compatibility and the Detach card.",
      path: PATH,
      type: "website",
    });
    const faqScript = document.createElement("script");
    faqScript.type = "application/ld+json";
    faqScript.id = "faq-page-schema";
    faqScript.textContent = JSON.stringify(faqPageSchema(faqs));
    document.head.appendChild(faqScript);
    return () => {
      faqScript.remove();
      resetCanonical();
      resetSocialMeta();
    };
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <JsonLd
        data={[
          softwareApplicationSchema(PATH),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "FAQ", path: PATH },
          ]),
        ]}
      />

      <main className="pt-24 pb-16 px-6">
        <div className="max-w-3xl mx-auto">
          <Breadcrumbs current="FAQ" />

          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Detach Guardian FAQ</h1>
          <p className="text-lg text-muted-foreground leading-relaxed mb-10">
            Quick answers about setting screen-time rules on a child’s or student’s iPhone.
          </p>

          <section className="mb-12">
            <Accordion type="single" collapsible className="space-y-3">
              {faqs.map((faq, i) => (
                <AccordionItem key={i} value={`faq-${i}`} className="glass-card px-6 border-none">
                  <AccordionTrigger className="text-left font-semibold hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent forceMount className="text-muted-foreground">
                    {faq.answer}
                    {faq.question === "Does Detach Guardian collect data?" && (
                      <Link to="/detach-guardian-privacy-policy" className="text-foreground underline ml-1">Privacy Policy</Link>
                    )}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-semibold mb-3">Still have questions?</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Contact us for help with Detach Guardian or school orders.
            </p>
            <Link to="/contact" className="text-foreground underline underline-offset-2">Contact support</Link>
          </section>

          <section className="text-center glass-card p-10">
            <h2 className="text-2xl font-bold mb-3">Ready to set up Detach Guardian?</h2>
            <p className="text-muted-foreground mb-6">
              App: {APP_PRICING}. Card: $14.99, one-time purchase.
            </p>
            <div className="flex flex-col items-center justify-center gap-4">
              <StoreBadges className="justify-center" />
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 text-foreground font-semibold hover:underline"
              >
                Buy the card
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default DetachFaq;

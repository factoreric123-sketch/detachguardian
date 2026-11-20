import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import StoreBadges from "@/components/StoreBadges";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { setCanonical, resetCanonical, setSocialMeta, resetSocialMeta } from "@/lib/canonical";
import { Breadcrumbs } from "@/components/geo/GeoBlocks";
import { APP_PRICING } from "@/lib/commerce";
import { APP_STORE_URL, breadcrumbSchema, faqPageSchema } from "@/lib/schema";

const PATH = "/detach-faq";

const faqs = [
  {
    "question": "What is Detach Guardian?",
    "answer": "Detach Guardian is an iPhone parental control app that blocks apps, games and websites on a child's iPhone. Only an adult can end a block early, using a physical Detach card or a 6-digit admin code. Detach Guardian runs on the child's iPhone and uses Apple's Screen Time to choose what gets blocked."
  },
  {
    "question": "How is Detach Guardian different from Apple Screen Time?",
    "answer": "With Apple Screen Time alone, a child can often ask for more time. Detach Guardian puts the rules behind an admin code and ends a block early only with the Detach card or the code, so there is no way to ask for more time. Detach Guardian is built on Screen Time rather than replacing it."
  },
  {
    "question": "Who is Detach Guardian for?",
    "answer": "Detach Guardian is for parents and guardians who want bedtime, homework and weekend rules their child can't switch off. It is also for schools that want school-hours blocking on student iPhones, run by staff."
  },
  {
    "question": "Can my child delete Detach Guardian or turn it off?",
    "answer": "Not during a block. Detach Guardian can't be deleted mid-block, and the rules, schedules and modes sit behind a 6-digit admin code that only adults hold. Keep the admin code private, because anyone who knows it can change the rules."
  },
  {
    "question": "How does a block end?",
    "answer": "A block ends at its scheduled time, or earlier when an adult taps the Detach card on the back of the iPhone or enters the admin code. The child cannot ask for more time."
  },
  {
    "question": "Can my child use another Detach card to end a block?",
    "answer": "No. Each Detach card is linked to one phone through Card Lock in the Admin area, so another Detach card can't unlock that phone."
  },
  {
    "question": "What if the Detach card is lost?",
    "answer": "An adult can still end blocks from the Admin area using the admin code while you order a replacement. The Detach card is $14.99 with free worldwide shipping."
  },
  {
    "question": "Do I need Family Sharing or an app on my own phone?",
    "answer": "No. Detach Guardian needs no app on your own phone and no Family Sharing. Everything is set up on the child's iPhone."
  },
  {
    "question": "Which iPhones does Detach Guardian work with?",
    "answer": "Detach Guardian works with iPhone running iOS 17 or later. The Detach card needs no battery and no charging."
  },
  {
    "question": "How do I set up Detach Guardian?",
    "answer": "Install Detach Guardian on the child's iPhone and allow Screen Time access. Then choose what to block, set your schedules, link your Detach card in the Admin area, and keep the card with you. Setup takes a few minutes."
  },
  {
    "question": "What can Detach Guardian block?",
    "answer": "Social media apps, YouTube and game sites are pre-selected from day one, and adult content is blocked by default. You can also add any app or category using Apple's Screen Time."
  },
  {
    "question": "Can I schedule school hours and bedtime?",
    "answer": "Yes. Set school hours, homework time or bedtime once, and blocks start automatically every day."
  },
  {
    "question": "Can schools use Detach Guardian?",
    "answer": "Yes. Detach Guardian offers school-hours blocking on student iPhones, run by staff. If you are ordering for a class or a whole school, contact us."
  },
  {
    "question": "How much does Detach Guardian cost?",
    "answer": "The Detach card is $14.99 as a one-time purchase, with free worldwide shipping and a 30-day money-back guarantee. For the app price, see the App Store listing."
  },
  {
    "question": "Does Detach Guardian collect data?",
    "answer": "No. Detach Guardian has no accounts, no ads and no tracking, and your app choices stay on the device. Read the Privacy Policy for details."
  },
  {
    "question": "Is Detach Guardian the same as Detach?",
    "answer": "No, but they use the same Detach card. Detach is for blocking your own phone. Detach Guardian is for adults setting rules on a child's or student's iPhone."
  }
];

const renderAnswer = (answer: string) =>
  answer.split(/(Detach card|contact us|App Store listing|Privacy Policy|Detach(?= is for blocking your own phone))/g).map((part, i) => {
    const className = "text-foreground underline underline-offset-2";
    if (part === "Detach card") return <Link key={i} to="/shop" className={className}>{part}</Link>;
    if (part === "contact us") return <Link key={i} to="/contact" className={className}>{part}</Link>;
    if (part === "App Store listing") return <a key={i} href={APP_STORE_URL} className={className}>{part}</a>;
    if (part === "Privacy Policy") return <Link key={i} to="/detach-guardian-privacy-policy" className={className}>{part}</Link>;
    if (part === "Detach") return <a key={i} href="https://getdetach.app" className={className}>{part}</a>;
    return part;
  });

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
    const breadcrumbScript = document.createElement("script");
    breadcrumbScript.type = "application/ld+json";
    breadcrumbScript.id = "faq-breadcrumb-schema";
    breadcrumbScript.textContent = JSON.stringify(breadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "FAQ", path: PATH },
    ]));
    document.head.appendChild(breadcrumbScript);
    return () => {
      faqScript.remove();
      breadcrumbScript.remove();
      resetCanonical();
      resetSocialMeta();
    };
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-24 pb-16 px-6">
        <div className="max-w-3xl mx-auto">
          <Breadcrumbs current="FAQ" />

          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-center">Detach Guardian FAQ</h1>
          <p className="text-lg text-muted-foreground leading-relaxed mb-10 text-center">
            Quick answers about setting screen-time rules on a child’s or student’s iPhone.
          </p>

          <section className="mb-12">
            <Accordion type="single" collapsible className="space-y-3">
              {faqs.map((faq, i) => (
                <AccordionItem key={i} value={`faq-${i}`} className="glass-card px-6 border-none">
                  <AccordionTrigger headingLevel="h2" className="text-left font-semibold hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent forceMount className="text-muted-foreground">
                    {renderAnswer(faq.answer)}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </section>

          <section className="mb-10 text-center">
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

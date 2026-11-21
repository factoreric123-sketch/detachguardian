import { useEffect } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import { Button } from "@/components/ui/button";
import { setCanonical, resetCanonical, setSocialMeta, resetSocialMeta } from "@/lib/canonical";
import { APP_STORE_URL } from "@/lib/schema";
import { COMPARISON_PATH, comparisonFaqs, comparisonRows, comparisonSchemas } from "./appleScreenTimeContent";

const heading = "text-2xl md:text-3xl font-bold mb-4 text-center !leading-snug";
const paragraph = "text-muted-foreground leading-relaxed";
const textLink = "text-foreground underline underline-offset-4";

export default function AppleScreenTimeComparison() {
  useEffect(() => {
    setCanonical(COMPARISON_PATH);
    setSocialMeta({
      title: "Detach Guardian vs Apple Screen Time | Comparison",
      description: "Compare Detach Guardian and Apple Screen Time: price, setup, passcodes, asking for more time and schedules. See which fits your family or school.",
      path: COMPARISON_PATH,
    });
    const scripts = comparisonSchemas.map(({ id, data }) => {
      const script = document.createElement("script");
      script.id = id;
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(data);
      document.head.appendChild(script);
      return script;
    });
    return () => {
      scripts.forEach((script) => script.remove());
      resetCanonical();
      resetSocialMeta();
    };
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-28 pb-16 px-6">
        <article className="max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-center !leading-[1.18]">Detach Guardian vs Apple Screen Time</h1>
          <p className={paragraph}>Apple Screen Time is free, built into iPhone and managed through Family Sharing. Detach Guardian uses Apple's Screen Time to choose what to block, then changes who can end a block: only an adult, with a physical Detach card or a 6-digit admin code. Which is better depends on whether your family needs a stricter lock.</p>
          <p className="text-sm text-muted-foreground leading-relaxed mt-4 mb-12">Last updated November 20, 2026. Apple features checked against <a href="https://support.apple.com/108806" target="_blank" rel="noopener" className={textLink}>Apple's published Screen Time documentation</a>.</p>
          <div className="space-y-12">
            <section>
              <h2 className={heading}>Quick comparison</h2>
              <div className="overflow-x-auto">
                <table className="w-full table-fixed text-sm leading-relaxed">
                  <thead>
                    <tr className="border-b border-border/40">
                      {["Feature", "Apple Screen Time", "Detach Guardian"].map((label) => <th key={label} scope="col" className="w-1/3 text-left align-top py-4 px-2 sm:px-3 font-semibold break-words">{label}</th>)}
                    </tr>
                  </thead>
                  <tbody>
                    {comparisonRows.map(([feature, apple, guardian]) => (
                      <tr key={feature} className="border-b border-border/20">
                        <th scope="row" className="text-left align-top py-4 px-2 sm:px-3 font-medium text-muted-foreground break-words">{feature}</th>
                        <td className="align-top py-4 px-2 sm:px-3 text-muted-foreground break-words">{apple}</td>
                        <td className="align-top py-4 px-2 sm:px-3 text-muted-foreground break-words">{guardian}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
            <section>
              <h2 className={heading}>What Apple Screen Time does well</h2>
              <p className={paragraph}>Apple Screen Time is free, built in and works across Apple devices. Parents can manage a child's device from their own iPhone through Family Sharing, set Downtime and app limits, restrict content and privacy settings, limit who a child can communicate with and see activity summaries. If you need those features, Apple Screen Time is the better fit, and Detach Guardian does not replace them.</p>
            </section>
            <section>
              <h2 className={heading}>Where a physical key changes things</h2>
              <p className={paragraph}>Detach Guardian is built around who can end a block. A child can't ask for more time because there is no request to send. The admin code is 6 digits, and a physical Detach card kept by the adult can end a block by tapping it on the back of the iPhone, so the code never has to be typed where it can be overheard. Detach Guardian also can't be deleted while a block is running.</p>
            </section>
            <section>
              <h2 className={heading}>Which one should you choose?</h2>
              <ul className="list-disc pl-6 text-muted-foreground leading-relaxed mb-5">
                <li>Choose Apple Screen Time if you want a free, built-in option, you already use Family Sharing, or you need activity summaries, communication limits or to manage the phone from your own iPhone.</li>
              </ul>
              <ul className="list-disc pl-6 text-muted-foreground leading-relaxed">
                <li>Choose Detach Guardian if you want to stop "one more minute" requests, you want rules that only a card or code can lift, you don't want to use Family Sharing, or you run school-hours blocking on student iPhones.</li>
              </ul>
            </section>
            <section>
              <h2 className={heading}>Frequently asked questions</h2>
              <div className="space-y-6">
                {comparisonFaqs.map(({ question, answer }) => <div key={question}><h3 className="text-lg font-semibold mb-2">{question}</h3><p className={paragraph}>{answer}</p></div>)}
              </div>
            </section>
            <section className="border-t border-border/50 pt-10 text-center">
              <h2 className={heading}>Try Detach Guardian</h2>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <Button asChild variant="secondary"><a href={APP_STORE_URL}>Download on the App Store</a></Button>
                <Button asChild variant="secondary"><Link to="/shop">Order the card</Link></Button>
              </div>
              <Link to="/parental-controls-iphone" className={`${textLink} inline-block mt-6`}>Read the iPhone parental controls guide</Link>
            </section>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}
import { useEffect } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import { Button } from "@/components/ui/button";
import { setCanonical, resetCanonical, setSocialMeta, resetSocialMeta } from "@/lib/canonical";
import { APP_STORE_URL, breadcrumbSchema, faqPageSchema } from "@/lib/schema";
import { GUIDE_PATH, guideFaqs } from "./parentalControlsContent";

const heading = "text-2xl md:text-3xl font-bold mb-4 text-center tracking-tight !leading-snug";
const paragraph = "text-muted-foreground leading-relaxed";
const textLink = "text-foreground underline underline-offset-4";

export default function ParentalControlsIphone() {
  useEffect(() => {
    setCanonical(GUIDE_PATH);
    setSocialMeta({
      title: "iPhone Parental Controls Guide | Detach Guardian",
      description: "How iPhone parental controls work, what Apple Screen Time covers, and how Detach Guardian adds a physical card only adults hold.",
      path: GUIDE_PATH,
    });
    const scripts = [
      { id: "parental-controls-breadcrumb-schema", data: breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Parental Controls for iPhone", path: GUIDE_PATH }]) },
      { id: "parental-controls-faq-schema", data: faqPageSchema(guideFaqs) },
    ].map(({ id, data }) => {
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
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-center tracking-tight !leading-[1.18]">Parental Controls for iPhone: What Apple Offers and What Detach Guardian Adds</h1>
          <p className={paragraph}>Parental controls for iPhone let an adult choose which apps and websites a child can use and when. Apple builds them into iPhone as Screen Time. Detach Guardian is an iPhone parental control app that uses Apple's Screen Time to choose what to block, then adds a physical Detach card and a 6-digit admin code so only an adults can end a block.</p>
          <p className="text-sm text-muted-foreground leading-relaxed mt-4 mb-12">Last updated November 20, 2026. Apple features checked against <a href="https://support.apple.com/108806" target="_blank" rel="noopener" className={textLink}>Apple's published Screen Time documentation</a>.</p>

          <div className="space-y-12">
            <section>
              <h2 className={heading}>What parental controls does iPhone have built in?</h2>
              <p className={paragraph}>Apple's parental controls are part of Screen Time. They let a parent schedule Downtime, set app limits, restrict content and privacy settings, limit who a child can communicate with, and view activity summaries. They are free and built into iPhone. Apple is also rolling out an updated Screen Time experience, so menu names can differ between iOS versions.</p>
            </section>
            <section>
              <h2 className={heading}>How to set up Apple's parental controls</h2>
              <ol className="list-decimal pl-6 space-y-2 text-muted-foreground leading-relaxed">
                <li>Set up Family Sharing and add your child's Apple Account to the group.</li>
                <li>On your iPhone, open Settings, tap Screen Time, and under Family tap your child's name.</li>
                <li>Turn on Content &amp; Privacy Restrictions and choose what to allow.</li>
                <li>Set Downtime and app limits.</li>
                <li>Create a Screen Time passcode so your child can't change the settings.</li>
              </ol>
              <p className={`${paragraph} mt-4`}>Apple's standard setup uses Family Sharing and a child account. Detach Guardian does not need either.</p>
            </section>
            <section>
              <h2 className={heading}>Where Apple's built-in controls can leave gaps</h2>
              <p className={paragraph}>Apple's controls work well for many families. Some parents still run into the same problems. When a time limit ends, a child can ask a parent for more time, which turns rules into negotiations. The Screen Time passcode is 4 digits, and any passcode can be overheard or guessed. Setup also depends on Family Sharing and a child account.</p>
            </section>
            <section>
              <h2 className={heading}>How Detach Guardian adds to iPhone parental controls</h2>
              <p className={paragraph}>Detach Guardian is set up on your child's iPhone. You choose what to block with Apple's Screen Time, then rules sit behind a 6-digit admin code and a block ends early only when an adult taps the Detach card on the back of the iPhone or enters the code. There is no way to ask for more time, and the app can't be deleted while a block is running.</p>
              <ul className="list-disc pl-6 space-y-2 mt-4 text-muted-foreground leading-relaxed">
                <li>Blocks apps, games, websites and whole categories</li>
                <li>Social media, YouTube and games pre-selected from day one</li>
                <li>Adult content blocked by default</li>
                <li>Schedules for school hours, homework and bedtime that start automatically</li>
              </ul>
            </section>
            <section>
              <h2 className={heading}>Apple Screen Time vs Detach Guardian at a glance</h2>
              <p className={paragraph}>Apple Screen Time is free and built in. Detach Guardian adds a physical key and a stricter lock. For a side-by-side comparison, see <Link to="/vs/apple-screen-time" className={textLink}>Detach Guardian vs Apple Screen Time</Link>.</p>
            </section>
            <section>
              <h2 className={heading}>Is Detach Guardian right for your family?</h2>
              <p className={`${paragraph} mb-2`}>Good fit if you want to:</p>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground leading-relaxed">
                <li>stop "one more minute" arguments</li>
                <li>keep rules on the child's iPhone without Family Sharing</li>
                <li>run school-hours blocking on student iPhones</li>
              </ul>
              <p className={`${paragraph} mt-5 mb-2`}>Not the right fit if you need:</p>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground leading-relaxed">
                <li>Android phones (iPhone with iOS 17 or later only)</li>
                <li>to read messages or see your child's location</li>
                <li>or to change rules from your own phone</li>
              </ul>
            </section>
            <section>
              <h2 className={heading}>What does it cost?</h2>
              <p className={paragraph}>The Detach Guardian app is free to download. The <Link to="/shop" className={textLink}>Detach card</Link> is $14.99, one time, with free worldwide shipping and a 30-day money-back guarantee.</p>
            </section>
            <section>
              <h2 className={heading}>Frequently asked questions</h2>
              <div className="space-y-6">
                {guideFaqs.map(({ question, answer }) => <div key={question}><h3 className="text-lg font-semibold mb-2">{question}</h3><p className={paragraph}>{answer}</p></div>)}
              </div>
            </section>
            <section className="border-t border-border/50 pt-10 text-center">
              <h2 className={heading}>Try Detach Guardian</h2>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <Button asChild variant="secondary"><a href={APP_STORE_URL}>Download on the App Store</a></Button>
                <Button asChild variant="secondary"><Link to="/shop">Order the card</Link></Button>
              </div>
              <Link to="/detach-faq" className={`${textLink} inline-block mt-6`}>Questions? Read the full FAQ</Link>
            </section>
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}
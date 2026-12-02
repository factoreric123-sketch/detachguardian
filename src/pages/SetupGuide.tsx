import { useEffect, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { Check, Download } from "lucide-react";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { setCanonical, resetCanonical, setSocialMeta, resetSocialMeta } from "@/lib/canonical";
import { cn } from "@/lib/utils";
import {
  SETUP_CHECKLIST_STORAGE_KEY,
  SETUP_PATH,
  checklistCounter,
  parseChecklistProgress,
  setupChecklist,
  toggleChecklistItem,
} from "./setupGuideContent";
import guidePdf from "@/assets/setup/detach-guardian-setup-guide.pdf.asset.json";
import chooseParent from "@/assets/setup/01-choose-parent.jpg.asset.json";
import adminCode from "@/assets/setup/02-admin-code.jpg.asset.json";
import allowScreenTime from "@/assets/setup/03-allow-screen-time.jpg.asset.json";
import strictMode from "@/assets/setup/04-strict-mode.jpg.asset.json";
import linkCard from "@/assets/setup/05-link-card.jpg.asset.json";
import screenTimePasscode from "@/assets/setup/06-screen-time-passcode.jpg.asset.json";
import startTapButton from "@/assets/setup/07-start-tap-button.jpg.asset.json";
import startScanCard from "@/assets/setup/08-start-scan-card.jpg.asset.json";
import startPressAndHold from "@/assets/setup/09-start-press-and-hold.jpg.asset.json";
import endScanCard from "@/assets/setup/10-end-scan-card.jpg.asset.json";
import endAdminCode from "@/assets/setup/11-end-admin-code.jpg.asset.json";
import schedules from "@/assets/setup/12-schedules.jpg.asset.json";
import modes from "@/assets/setup/13-modes.jpg.asset.json";
import timer from "@/assets/setup/14-timer.jpg.asset.json";

const body = "text-base md:text-[17px] text-muted-foreground leading-relaxed";
const textLink = "text-foreground underline underline-offset-4 hover:text-foreground/80";
const card = "rounded-2xl border border-border bg-card p-5 md:p-7";

const B = ({ children }: { children: ReactNode }) => <strong className="font-semibold text-foreground">{children}</strong>;

type LabelKind = "must" | "recommended" | "optional";
const labelStyles: Record<LabelKind, string> = {
  must: "bg-destructive/15 text-destructive border-destructive/30",
  recommended: "bg-accent/15 text-accent border-accent/30",
  optional: "bg-muted text-muted-foreground border-border",
};
const labelText: Record<LabelKind, string> = { must: "Must do", recommended: "Recommended", optional: "Optional" };
const Label = ({ kind }: { kind: LabelKind }) => (
  <span className={cn("inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider align-middle", labelStyles[kind])}>
    {labelText[kind]}
  </span>
);

const Screenshot = ({ src, alt, className }: { src: string; alt: string; className?: string }) => (
  <img
    src={src}
    alt={alt}
    loading="lazy"
    className={cn("block w-full h-auto rounded-xl border border-border bg-white", className)}
  />
);

const PartHeading = ({ id, part, title, intro, label }: { id: string; part: string; title: string; intro: ReactNode; label?: LabelKind }) => (
  <header id={id} className="scroll-mt-20 text-center mb-6 md:mb-8">
    <p className="text-sm font-bold uppercase tracking-widest text-primary mb-2">
      {part} {label && <span className="ml-1"><Label kind={label} /></span>}
    </p>
    <h2 className="text-3xl md:text-4xl font-bold tracking-tight !leading-snug mb-3">{title}</h2>
    <p className={cn(body, "max-w-2xl mx-auto")}>{intro}</p>
  </header>
);

type StepProps = { id?: string; number: number; title: string; label?: LabelKind; children: ReactNode; image?: ReactNode };
const Step = ({ id, number, title, label, children, image }: StepProps) => (
  <section id={id} className={cn(card, "scroll-mt-20", image && "md:grid md:grid-cols-[minmax(0,1fr)_minmax(0,280px)] md:gap-8 md:items-start")}>
    <div>
      <div className="flex items-start gap-3 mb-3">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-foreground text-background text-base font-bold" aria-hidden="true">{number}</span>
        <h3 className="text-xl md:text-2xl font-bold leading-snug pt-0.5">
          <span className="sr-only">Step {number}. </span>{title}{label && <> <Label kind={label} /></>}
        </h3>
      </div>
      <div className={cn(body, "space-y-3")}>{children}</div>
    </div>
    {image && <div className="mt-5 md:mt-0 max-w-[340px] mx-auto w-full md:max-w-none">{image}</div>}
  </section>
);

const useChecklist = () => {
  const [done, setDone] = useState<string[]>(() => {
    try {
      return parseChecklistProgress(window.localStorage.getItem(SETUP_CHECKLIST_STORAGE_KEY));
    } catch {
      return [];
    }
  });
  const toggle = (id: string) => {
    setDone((current) => {
      const next = toggleChecklistItem(current, id);
      try {
        window.localStorage.setItem(SETUP_CHECKLIST_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Storage can be unavailable (private mode); the checklist still works for this visit.
      }
      return next;
    });
  };
  return { done, toggle };
};

export default function SetupGuide() {
  const { done, toggle } = useChecklist();

  useEffect(() => {
    setCanonical(SETUP_PATH);
    setSocialMeta({
      title: "Detach Guardian Setup Guide",
      description: "Set up Detach Guardian on your child's iPhone or iPad in about 15 minutes, with pictures for the main steps.",
      path: SETUP_PATH,
    });
    return () => {
      resetCanonical();
      resetSocialMeta();
    };
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-28 pb-16 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          {/* Top of page */}
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight !leading-[1.15]">Set up Detach Guardian</h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-xl mx-auto mb-6">Take control of your child's screen time in a few simple steps.</p>
            <a
              href={guidePdf.url}
              download="detach-guardian-setup-guide.pdf"
              className="inline-flex items-center justify-center gap-2 border border-black/10 bg-white px-5 py-3 rounded-xl font-semibold text-base text-black no-underline transition-all duration-200 hover:-translate-y-0.5 hover:border-black/20 hover:bg-white/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <Download className="h-5 w-5" aria-hidden="true" />
              Download the PDF
            </a>
          </div>

          <div className="grid gap-4 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] mb-6">
            <section className={card}>
              <h2 className="text-xl font-bold mb-3 !leading-snug">Before you begin</h2>
              <ul className={cn(body, "space-y-2")}>
                {["Have your child's iPhone or iPad with you", "Know its passcode", "Have your Detach Guardian Card nearby"].map((item) => (
                  <li key={item} className="flex gap-3"><Check className="h-5 w-5 mt-1 shrink-0 text-accent" aria-hidden="true" />{item}</li>
                ))}
              </ul>
            </section>
            <section className={card}>
              <h2 className="text-xl font-bold mb-2 !leading-snug">Time needed</h2>
              <p className="text-3xl font-bold text-foreground mb-2">15 minutes</p>
              <p className={body}>Do every step on your child's device, not yours.</p>
            </section>
          </div>

          {/* Checklist */}
          <section className={cn(card, "mb-16")} aria-labelledby="checklist-heading">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <h2 id="checklist-heading" className="text-2xl font-bold !leading-snug">Your setup checklist</h2>
              <p className="text-sm font-semibold text-foreground bg-muted rounded-full px-3 py-1" aria-live="polite" data-testid="checklist-counter">{checklistCounter(done)}</p>
            </div>
            <ol className="divide-y divide-border">
              {setupChecklist.map((item, index) => {
                const checked = done.includes(item.id);
                return (
                  <li key={item.id} className="flex items-center gap-3 py-2">
                    <label className="relative flex flex-1 items-center gap-3 min-h-[48px] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggle(item.id)}
                        className="peer sr-only"
                      />
                      <span
                        aria-hidden="true"
                        className={cn(
                          "flex h-7 w-7 shrink-0 items-center justify-center rounded-md border-2 transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-background",
                          checked ? "border-accent bg-accent text-accent-foreground" : "border-muted-foreground/50",
                        )}
                      >
                        {checked && <Check className="h-5 w-5" strokeWidth={3} />}
                      </span>
                      <span className={cn("text-base md:text-[17px] leading-snug", checked ? "text-muted-foreground line-through" : "text-foreground")}>
                        {index + 1}. {item.label}
                      </span>
                    </label>
                    <a href={`#${item.target}`} className="shrink-0 rounded-full border border-border px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-colors">
                      {item.part}
                    </a>
                  </li>
                );
              })}
            </ol>
            <p className={cn(body, "mt-4")}>Finish all seven before you give the device back. Everything in Part 4 is optional and can wait.</p>
          </section>

          {/* Part 1 */}
          <div className="mb-16">
            <PartHeading id="part-1" part="Part 1" title="Set up the app" intro={<>Download <B>Detach Guardian</B> from the App Store on your child's device and open it.</>} />
            <div className="space-y-4">
              <Step number={1} title="Choose Parent or guardian" image={<Screenshot src={chooseParent.url} alt="Detach Guardian setup screen asking Who's setting this up?, with Parent or guardian and School options" />}>
                <p>Tap <B>Get Started</B>. Select <B>Parent or guardian</B> and tap <B>Continue</B>. Read the next screen and tap <B>Continue</B> again.</p>
              </Step>
              <Step number={2} title="Create your admin code" image={<Screenshot src={adminCode.url} alt="Create an Admin Code screen with a number keypad for entering 6 digits" />}>
                <p>Choose 6 numbers, then enter them again. This code unlocks every setting.</p>
                <p>Don't use a birthday or the iPhone passcode, and don't let your child see it.</p>
              </Step>
              <Step id="part-1-step-3" number={3} title="Allow Screen Time access" image={<Screenshot src={allowScreenTime.url} alt="Allow Access to Screen Time screen with an Allow button and a Don't Allow link" />}>
                <p>Tap <B>Allow</B>. When Apple's message appears, tap <B>Continue</B>, then <B>Allow with Passcode</B>, and enter the device's passcode.</p>
                <p>The app needs this to block anything.</p>
              </Step>
              <Step id="part-1-step-4" number={4} title="Pick the apps to block">
                <p>Tap <B>Choose Apps</B>. Tick <B>Social</B>, <B>Games</B> and <B>Entertainment</B>, or tap the arrow next to one to pick single apps. Tap <B>Done</B>, then <B>Continue</B>. You can change this later.</p>
              </Step>
              <Step number={5} title="Finish">
                <p>When it asks about a schedule, tap <B>Skip for now</B>. Then tap <B>Start Using Guardian</B>.</p>
              </Step>
            </div>
          </div>

          {/* Part 2 */}
          <div className="mb-16">
            <PartHeading id="part-2" part="Part 2" title="Lock it down" intro={<>This stops your child getting around the rules. For steps 1 and 2, tap <B>Admin</B>, enter your admin code and tap <B>Settings</B>.</>} />
            <div className="space-y-4">
              <Step id="part-2-step-1" number={1} title="Turn on Strict Mode Always On" label="must" image={<Screenshot src={strictMode.url} alt="Always On settings with Block Adult Content, Strict Mode Always On and Block App Installs switches turned on" />}>
                <p>It's under <B>Always On</B>. It stops your child deleting the app. Green means on.</p>
                <p className="pt-1"><B>Also turn on</B> <Label kind="recommended" /></p>
                <p><B>Block Adult Content</B> blocks adult websites all the time.</p>
                <p><B>Block App Installs</B> stops new downloads. Turn it off for a moment when you want to add an app.</p>
              </Step>
              <Step
                id="part-2-step-2"
                number={2}
                title="Link your card"
                label="must"
                image={
                  <figure>
                    <Screenshot src={linkCard.url} alt="Detach Card settings showing Only Works With This Card turned on and a Replace Linked Card option" />
                    <figcaption className="mt-2 text-center text-sm text-muted-foreground">After your card is linked</figcaption>
                  </figure>
                }
              >
                <p>Scroll down to <B>Detach Card</B> and tap <B>Scan Card to Link</B>. Hold the card flat against the <B>top back</B> of the iPhone until it scans.</p>
                <p>Check that <B>Only Works With This Card</B> is green, so other Detach cards won't work.</p>
                <p>Using an iPad? See <a href="#need-help" className={textLink}>Need help?</a> at the bottom of the page.</p>
              </Step>
              <Step id="part-2-step-3" number={3} title="Set a Screen Time passcode" label="must" image={<Screenshot src={screenTimePasscode.url} alt="iPhone Screen Time settings with Detach Guardian switched on and Lock Screen Time Settings circled" />}>
                <p>Leave the app and open the iPhone's own <B>Settings</B>. Tap <B>Screen Time</B>, scroll down and tap <B>Lock Screen Time Settings</B>.</p>
                <p>Choose 4 numbers your child doesn't know. Without this, your child could turn off Detach Guardian's access.</p>
                <p>On older iPhones it's called <B>Use Screen Time Passcode</B>.</p>
              </Step>
              <Step number={4} title="Use your own Apple Account for recovery" label="must">
                <p>The iPhone then asks for an Apple Account in case you forget the passcode. Enter <B>yours</B>, not your child's. With theirs, your child could reset it.</p>
              </Step>
            </div>
          </div>

          {/* Part 3 */}
          <div className="mb-16">
            <PartHeading id="part-3" part="Part 3" title="Everyday use" intro="Your card controls when the apps are open. Your child only sees the Home screen." />
            <div className="space-y-4">
              <section className={card}>
                <div className="flex items-start gap-3 mb-5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-foreground text-background text-base font-bold" aria-hidden="true">1</span>
                  <h3 className="text-xl md:text-2xl font-bold leading-snug pt-0.5"><span className="sr-only">Step 1. </span>Start a block</h3>
                </div>
                <div className="grid gap-6 md:grid-cols-3">
                  {[
                    { src: startTapButton.url, alt: "Detach Guardian Home screen showing a 0h 0m 0s timer and the black Tap or Hold to Detach button", title: "Tap the black button", text: "It's on the Home screen." },
                    { src: startScanCard.url, alt: "Ready to Scan message asking you to hold the card to the upper back of your phone", title: "Scan your card", text: "Hold it flat against the top back of the iPhone. The apps lock right away." },
                    { src: startPressAndHold.url, alt: "Detach button filling up with a Keep holding message while it is pressed and held", title: "Or press and hold", text: "No card needed. Your child can do this too, but can't end the block." },
                  ].map((shot) => (
                    <div key={shot.title} className="max-w-[340px] mx-auto w-full md:max-w-none">
                      <Screenshot src={shot.src} alt={shot.alt} />
                      <h4 className="mt-3 text-lg font-bold text-foreground">{shot.title}</h4>
                      <p className={body}>{shot.text}</p>
                    </div>
                  ))}
                </div>
              </section>

              <section className={card}>
                <div className="flex items-start gap-3 mb-5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-foreground text-background text-base font-bold" aria-hidden="true">2</span>
                  <h3 className="text-xl md:text-2xl font-bold leading-snug pt-0.5"><span className="sr-only">Step 2. </span>End a block</h3>
                </div>
                <div className="grid gap-6 sm:grid-cols-2">
                  <div className="max-w-[300px] mx-auto w-full">
                    <Screenshot src={endScanCard.url} alt="Ready to Scan message shown over a running block timer, ready for the card to end the block" />
                    <p className={cn(body, "mt-3")}><B>With your card:</B> tap the button and scan your card again.</p>
                  </div>
                  <div className="max-w-[300px] mx-auto w-full">
                    <Screenshot src={endAdminCode.url} alt="Admin Access screen with a number keypad for entering the 6-digit admin code" />
                    <p className={cn(body, "mt-3")}><B>No card with you?</B> Tap <B>Admin</B>, enter your admin code and tap <B>End Session</B>.</p>
                  </div>
                </div>
              </section>

              <aside className="rounded-2xl border border-primary/30 bg-primary/10 p-5 md:p-7">
                <p className={cn(body, "text-foreground/90")}><B>Keep these private:</B> your card, your admin code and your Screen Time passcode. Anyone who has them can change the rules. To change the admin code, go to <B>Admin › Settings › Change Admin Code</B>.</p>
              </aside>

              <section id="quick-test" className="scroll-mt-20 rounded-2xl border border-accent/30 bg-accent/10 p-5 md:p-7">
                <h3 className="text-xl font-bold text-accent mb-2 !leading-snug">Quick test before you hand it back</h3>
                <p className={cn(body, "text-foreground/90")}>Start a block and open a blocked app. It should be locked. Then end the block with your card.</p>
              </section>
            </div>
          </div>

          {/* Part 4 */}
          <div className="mb-16">
            <PartHeading id="part-4" part="Part 4" label="optional" title="Extras" intro={<>You're already set up. Add these whenever you like. They're all in the <B>Admin</B> tab.</>} />
            <div className="grid gap-4 md:grid-cols-3">
              {[
                { title: "Schedules", src: schedules.url, alt: "Schedules screen listing Focus Time on weekdays and Bedtime every day, with a plus button to create a new schedule", text: [<>Block apps at set times, like school or bedtime.</>, <>Tap <B>+</B>, set the start time and days, and pick a mode. Turn on <B>Timed end</B> to stop at a set time, or leave it off to end with your card.</>] },
                { title: "More modes", src: modes.url, alt: "Modes screen listing Focus and School modes, with a blue tick on Focus and a plus button to create a new mode", text: [<>A mode is a list of apps and websites to block, like Homework or Weekend.</>, <>Tap <B>+</B> to make one or the pencil to change one. The blue tick shows which one the Home screen uses.</>] },
                { title: "Timer", src: timer.url, alt: "Timer screen with a mode picker, a time wheel set to 30 minutes and a Start Timer button", text: [<>Give free time that ends on its own.</>, <>Pick a mode and a time, like 30 minutes, and tap <B>Start Timer</B>. When time is up, the apps lock until you end the block.</>] },
              ].map((extra) => (
                <section key={extra.title} className={cn(card, "flex flex-col")}>
                  <h3 className="text-xl font-bold mb-2 !leading-snug">{extra.title}</h3>
                  <div className={cn(body, "space-y-3 mb-5")}>{extra.text.map((t, i) => <p key={i}>{t}</p>)}</div>
                  <div className="mt-auto max-w-[340px] mx-auto w-full md:max-w-none">
                    <Screenshot src={extra.src} alt={extra.alt} />
                  </div>
                </section>
              ))}
            </div>
          </div>

          {/* Need help */}
          <section id="need-help" className="scroll-mt-20" aria-labelledby="need-help-heading">
            <h2 id="need-help-heading" className="text-3xl md:text-4xl font-bold tracking-tight !leading-snug text-center mb-6">Need help?</h2>
            <Accordion type="multiple" className={cn(card, "py-1 md:py-2")}>
              {[
                { q: "Apps didn't lock", a: <>Check that your mode has apps in it, and that Detach Guardian is on in the iPhone's <B>Settings › Screen Time</B>.</> },
                { q: "The card won't scan", a: <>Hold it flat and still against the top back of the iPhone. Take off a thick case.</> },
                { q: "I'm using an iPad", a: <>iPads can't scan cards. They use a Detach QR code instead. <Link to="/contact" className={textLink}>Contact us</Link> for help.</> },
                { q: "I can't download an app", a: <>End the block, or turn off <B>Block App Installs</B> for a moment.</> },
                { q: "Block Adult Content won't turn on", a: <>A mode has too many websites. Tap the switch to see which one.</> },
                { q: "I forgot my code or lost my card", a: <><Link to="/contact" className={textLink}>Contact us</Link>.</> },
              ].map(({ q, a }, index, list) => (
                <AccordionItem key={q} value={q} className={index === list.length - 1 ? "border-b-0" : "border-border"}>
                  <AccordionTrigger className="text-left text-base md:text-lg font-semibold py-5 hover:no-underline">{q}</AccordionTrigger>
                  <AccordionContent className={cn(body, "pb-5")}>{a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}

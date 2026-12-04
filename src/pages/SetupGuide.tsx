import { useEffect, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import StoreBadges from "@/components/StoreBadges";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { setCanonical, resetCanonical, setSocialMeta, resetSocialMeta } from "@/lib/canonical";
import { cn } from "@/lib/utils";
import { SETUP_PATH, setupSections } from "./setupGuideContent";
import chooseParent from "@/assets/setup/choose-parent.jpg";
import adminCode from "@/assets/setup/admin-code.jpg";
import allowScreenTime from "@/assets/setup/allow-screen-time.jpg";
import pickApps from "@/assets/setup/pick-apps.jpg";
import strictMode from "@/assets/setup/strict-mode.jpg";
import linkCard from "@/assets/setup/link-card.jpg";
import screenTimePasscode from "@/assets/setup/screen-time-passcode.jpg";
import startTapButton from "@/assets/setup/start-tap-button.jpg";
import startScanCard from "@/assets/setup/start-scan-card.jpg";
import startPressAndHold from "@/assets/setup/start-press-and-hold.jpg";
import endScanCard from "@/assets/setup/end-scan-card.jpg";
import endAdminCode from "@/assets/setup/end-admin-code.jpg";
import schedules from "@/assets/setup/schedules.jpg";
import modes from "@/assets/setup/modes.jpg";
import timer from "@/assets/setup/timer.jpg";
import alwaysBlocked from "@/assets/setup/always-blocked.jpg";

const body = "text-base md:text-[17px] text-muted-foreground leading-relaxed";
const textLink = "text-foreground underline underline-offset-4 hover:text-foreground/80";
const card = "rounded-2xl border border-border bg-card p-5 md:p-7";

const B = ({ children }: { children: ReactNode }) => <strong className="font-semibold text-foreground">{children}</strong>;

type LabelKind = "recommended" | "optional";
const labelStyles: Record<LabelKind, string> = {
  recommended: "bg-accent/15 text-accent border-accent/30",
  optional: "bg-muted text-muted-foreground border-border",
};
const labelText: Record<LabelKind, string> = { recommended: "Recommended", optional: "Optional" };
const Label = ({ kind }: { kind: LabelKind }) => (
  <span className={cn("inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider align-middle", labelStyles[kind])}>
    {labelText[kind]}
  </span>
);

// width and height reserve the space before a picture loads, so the jump links land in the right place
const Screenshot = ({ src, width, height, alt }: { src: string; width: number; height: number; alt: string }) => (
  <img
    src={src}
    width={width}
    height={height}
    alt={alt}
    loading="lazy"
    className="block w-full h-auto rounded-xl border border-border bg-white"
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

type StepProps = { id?: string; number: number; title: string; children: ReactNode; image?: ReactNode };
const Step = ({ id, number, title, children, image }: StepProps) => (
  <section id={id} className={cn(card, "scroll-mt-20", image && "md:grid md:grid-cols-[minmax(0,1fr)_minmax(0,280px)] md:gap-8 md:items-start")}>
    <div>
      <div className="flex items-start gap-3 mb-3">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-foreground text-background text-base font-bold" aria-hidden="true">{number}</span>
        <h3 className="text-xl md:text-2xl font-bold leading-snug pt-0.5">
          <span className="sr-only">Step {number}. </span>{title}
        </h3>
      </div>
      <div className={cn(body, "space-y-3")}>{children}</div>
    </div>
    {image && <div className="mt-5 md:mt-0 max-w-[340px] mx-auto w-full md:max-w-none">{image}</div>}
  </section>
);

export default function SetupGuide() {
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
            <p className={cn(body, "max-w-xl mx-auto")}><B>Watch the video</B> (7 minutes), or <a href="#setup-steps" className={textLink}>read the steps</a> below.</p>
            {/* Filmed upright, so the player is tall like a phone */}
            <iframe
              src="https://www.youtube-nocookie.com/embed/sBvKkEWOPtw?rel=0&playsinline=1"
              title="How to set up Detach Guardian on your child's device"
              allow="encrypted-media; fullscreen; picture-in-picture"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
              className="block w-full max-w-[320px] aspect-[9/16] mx-auto my-6 rounded-2xl border border-border bg-black"
            />
            <p className={cn(body, "mt-3 max-w-xl mx-auto")}><B>Using an iPad?</B> iPads can't scan the card. They use a Detach QR code instead. <Link to="/contact" className={textLink}>Contact us</Link> for help.</p>
          </div>

          {/* Sections: tap one to jump to it */}
          <nav id="setup-steps" aria-label="Setup sections" className="scroll-mt-24 mb-16">
            <ul className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
              {setupSections.map((section) => (
                <li key={section.target}>
                  <a
                    href={`#${section.target}`}
                    className="group flex min-h-[64px] items-center justify-between gap-3 rounded-2xl border border-border bg-card px-5 py-4 no-underline transition-colors hover:border-foreground/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                  >
                    <span>
                      <span className="block text-xs font-bold uppercase tracking-widest text-primary">{section.label}</span>
                      <span className="block text-base md:text-lg font-semibold text-foreground leading-snug">{section.title}</span>
                    </span>
                    <ChevronRight className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Part 1 */}
          <div className="mb-16">
            <PartHeading id="part-1" part="Part 1" title="Set up the app" intro={<>Download <B>Detach Guardian</B> from the App Store on your child's device and open it.</>} />
            <StoreBadges className="justify-center mb-8" />
            <div className="space-y-4">
              <Step number={1} title="Choose Parent or guardian" image={<Screenshot src={chooseParent} width={1020} height={842} alt="Detach Guardian setup screen asking Who's setting this up?, with Parent or guardian and School options" />}>
                <p>Tap <B>Get Started</B>. Select <B>Parent or guardian</B> and tap <B>Continue</B>. Read the next screen and tap <B>Continue</B> again.</p>
              </Step>
              <Step number={2} title="Create your admin code" image={<Screenshot src={adminCode} width={1020} height={1629} alt="Create an Admin Code screen with a number keypad for entering 6 digits" />}>
                <p>Choose 6 numbers, then enter them again. This code unlocks every setting.</p>
                <p>Don't use a birthday or the iPhone passcode, and don't let your child see it.</p>
              </Step>
              <Step id="part-1-step-3" number={3} title="Allow Screen Time access" image={<Screenshot src={allowScreenTime} width={1020} height={665} alt="Apple's message saying Detach Guardian would like to access Screen Time, with the Continue button outlined" />}>
                <p>Tap <B>Continue</B>. When Apple's message appears, tap <B>Continue</B> again, not Don't Allow. Then tap <B>Allow with Passcode</B> and enter the device's passcode.</p>
                <p>The app needs this to block anything.</p>
              </Step>
              <Step id="part-1-step-4" number={4} title="Pick the apps to block" image={<Screenshot src={pickApps} width={924} height={1040} alt="Choose Activities list with the Social category outlined and opened to show single apps, and a blue tick button at the top right" />}>
                <p>Tap <B>Choose Apps</B>. Tick <B>Social</B>, <B>Games</B> and <B>Entertainment</B>, or tap the arrow next to one to pick single apps.</p>
                <p>Tap the <B>blue tick</B> at the top, or <B>Done</B> on older iPhones. Then tap <B>Continue</B>. You can change this later.</p>
              </Step>
              <Step number={5} title="Finish">
                <p>When it asks about a schedule, tap <B>Skip for now</B>. Then tap <B>Start Using Guardian</B>.</p>
              </Step>
            </div>
          </div>

          {/* Part 2 */}
          <div className="mb-16">
            <PartHeading id="part-2" part="Part 2" title="Lock it down" intro={<><B>Do all 4 before you hand the phone back.</B> They stop your child getting around the rules. For steps 1 and 2, tap <B>Admin</B>, enter your admin code and tap <B>Settings</B>.</>} />
            <div className="space-y-4">
              <Step id="part-2-step-1" number={1} title="Turn on Strict Mode Always On" image={<Screenshot src={strictMode} width={1020} height={886} alt="Always On settings with Always Blocked, and the Block Adult Content, Strict Mode Always On and Block App Installs switches turned on" />}>
                <p>It's under <B>Always On</B>. It stops your child deleting the app. Green means on.</p>
                <p className="pt-1"><B>Also turn on</B> <Label kind="recommended" /></p>
                <p><B>Block Adult Content</B> blocks adult websites all the time.</p>
                <p><B>Block App Installs</B> stops new downloads. Turn it off for a moment when you want to add an app.</p>
              </Step>
              <Step
                id="part-2-step-2"
                number={2}
                title="Link your card"
                image={
                  <figure>
                    <Screenshot src={linkCard} width={1020} height={607} alt="Detach Card settings showing Only Works With Linked Cards turned on, Card 1 and Card 2, and a Link Another Card option" />
                    <figcaption className="mt-2 text-center text-sm text-muted-foreground">With two cards linked</figcaption>
                  </figure>
                }
              >
                <p>Scroll down to <B>Detach Card</B> and tap <B>Scan Card to Link</B>. Hold the card flat against the <B>top back</B> of the iPhone until it scans.</p>
                <p>Two parents? Tap <B>Link Another Card</B> to add theirs.</p>
                <p>Check that <B>Only Works With Linked Cards</B> is green, so other Detach cards won't work.</p>
                <p>Using an iPad? See <a href="#need-help" className={textLink}>Need help?</a> at the bottom of the page.</p>
              </Step>
              <Step id="part-2-step-3" number={3} title="Set a Screen Time passcode" image={<Screenshot src={screenTimePasscode} width={924} height={712} alt="iPhone Screen Time settings with Detach Guardian switched on and Lock Screen Time Settings outlined" />}>
                <p>Leave the app and open the iPhone's own <B>Settings</B>. Tap <B>Screen Time</B>, scroll down and tap <B>Lock Screen Time Settings</B>.</p>
                <p>Choose 4 numbers your child doesn't know. Without this, your child could turn off Detach Guardian's access.</p>
                <p>On older iPhones it's called <B>Use Screen Time Passcode</B>.</p>
              </Step>
              <Step number={4} title="Use your own Apple Account for recovery">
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
                  <h3 className="text-xl md:text-2xl font-bold leading-snug pt-0.5"><span className="sr-only">Step 1. </span>Start a session</h3>
                </div>
                <div className="grid gap-6 md:grid-cols-3">
                  {[
                    { src: startTapButton, width: 1020, height: 1064, alt: "Detach Guardian Home screen showing a 0h 0m 0s timer and the black Tap or Hold to Detach button", title: "Tap the black button", text: "It's on the Home screen." },
                    { src: startScanCard, width: 924, height: 960, alt: "Ready to Scan message asking you to hold the card to the upper back of your phone", title: "Scan your card", text: "Hold it flat against the top back of the iPhone. The apps lock right away." },
                    { src: startPressAndHold, width: 924, height: 960, alt: "Detach button filling up with a Keep holding message while it is pressed and held", title: "Or press and hold", text: "No card needed. Your child can do this too, but can't end the session." },
                  ].map((shot) => (
                    <div key={shot.title} className="max-w-[340px] mx-auto w-full md:max-w-none">
                      <Screenshot src={shot.src} width={shot.width} height={shot.height} alt={shot.alt} />
                      <h4 className="mt-3 text-lg font-bold text-foreground">{shot.title}</h4>
                      <p className={body}>{shot.text}</p>
                    </div>
                  ))}
                </div>
              </section>

              <section className={card}>
                <div className="flex items-start gap-3 mb-5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-foreground text-background text-base font-bold" aria-hidden="true">2</span>
                  <h3 className="text-xl md:text-2xl font-bold leading-snug pt-0.5"><span className="sr-only">Step 2. </span>End a session</h3>
                </div>
                <div className="grid gap-6 sm:grid-cols-2">
                  <div className="max-w-[300px] mx-auto w-full">
                    <Screenshot src={endScanCard} width={924} height={1480} alt="Ready to Scan message shown over a running session timer, ready for the card to end the session" />
                    <p className={cn(body, "mt-3")}><B>With your card:</B> tap the button and scan your card again.</p>
                  </div>
                  <div className="max-w-[300px] mx-auto w-full">
                    <Screenshot src={endAdminCode} width={1020} height={1640} alt="Admin Access screen with a number keypad for entering the 6-digit admin code" />
                    <p className={cn(body, "mt-3")}><B>No card with you?</B> Tap <B>Admin</B>, enter your admin code and tap <B>End Session</B>.</p>
                  </div>
                </div>
              </section>

              <aside className="rounded-2xl border border-primary/30 bg-primary/10 p-5 md:p-7">
                <p className={cn(body, "text-foreground/90")}><B>Keep these private:</B> your card, your admin code and your Screen Time passcode. Anyone who has them can change the rules. To change the admin code, go to <B>Admin › Settings › Change Admin Code</B>.</p>
              </aside>

              <section id="quick-test" className="scroll-mt-20 rounded-2xl border border-accent/30 bg-accent/10 p-5 md:p-7">
                <h3 className="text-xl font-bold text-accent mb-2 !leading-snug">Quick test before you hand it back</h3>
                <p className={cn(body, "text-foreground/90")}>Start a session and open a blocked app. It should be locked. Then end the session with your card.</p>
              </section>
            </div>
          </div>

          {/* Part 4 */}
          <div className="mb-16">
            <PartHeading id="part-4" part="Part 4" label="optional" title="Extras" intro={<>You're already set up. Add these whenever you like. They're all in the <B>Admin</B> tab.</>} />
            <div className="grid gap-4 md:grid-cols-2">
              {[
                { title: "Schedules", src: schedules, width: 1020, height: 1215, alt: "Schedules screen listing Focus Time on weekdays and Bedtime every day, with a plus button to create a new schedule", text: [<>Block apps at set times, like school or bedtime.</>, <>Tap <B>+</B>, set the start time and days, and pick a mode. Turn on <B>Timed end</B> to stop at a set time, or leave it off to end with your card.</>] },
                { title: "More modes", src: modes, width: 1020, height: 1215, alt: "Modes screen listing Focus and School modes, with a blue tick on Focus and a plus button to create a new mode", text: [<>A mode is a list of apps and websites to block, like Homework or Weekend.</>, <>Tap <B>+</B> to make one or the pencil to change one. The blue tick shows which one the Home screen uses.</>] },
                { title: "Timer", src: timer, width: 1020, height: 1215, alt: "Timer screen with a mode picker, a time wheel set to 30 minutes and a Start Timer button", text: [<>Give free time that ends on its own.</>, <>Pick a mode and a time, like 30 minutes, and tap <B>Start Timer</B>. When time is up, the apps lock until you end the session.</>] },
                { title: "Always Blocked", src: alwaysBlocked, width: 1020, height: 1215, alt: "Always Blocked screen with Apps and Websites lists, and a note saying ending a session doesn't unblock them", text: [<>Keep some apps and websites blocked all the time.</>, <>Go to <B>Settings › Always Blocked</B>, choose them and tap <B>Save</B>. Your card doesn't unblock these, so only add what your child should never use.</>] },
              ].map((extra) => (
                <section key={extra.title} className={cn(card, "flex flex-col")}>
                  <h3 className="text-xl font-bold mb-2 !leading-snug">{extra.title}</h3>
                  <div className={cn(body, "space-y-3 mb-5")}>{extra.text.map((t, i) => <p key={i}>{t}</p>)}</div>
                  <div className="mt-auto max-w-[340px] mx-auto w-full md:max-w-none">
                    <Screenshot src={extra.src} width={extra.width} height={extra.height} alt={extra.alt} />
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
                { q: "I can't download an app", a: <>End the session, or turn off <B>Block App Installs</B> for a moment.</> },
                { q: "Block Adult Content won't turn on", a: <>You're blocking too many websites. Tap the switch to see what to change.</> },
                { q: "I lost a card or forgot my code", a: <>Remove a lost card in <B>Admin › Settings</B>. Forgot your code? <Link to="/contact" className={textLink}>Contact us</Link>.</> },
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

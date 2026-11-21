import { breadcrumbSchema, faqPageSchema } from "@/lib/schema";

export const COMPARISON_PATH = "/vs/apple-screen-time";
export const comparisonFaqs = [
  { question: "Is Detach Guardian better than Apple Screen Time?", answer: "It depends on what you need. Apple Screen Time is free and includes activity summaries and communication limits. Detach Guardian is stricter about who can end a block, using a physical Detach card or a 6-digit admin code." },
  { question: "Does Detach Guardian replace Apple Screen Time?", answer: "No. Detach Guardian uses Apple's Screen Time to choose apps, websites and categories to block, then adds a physical card and admin code that control when a block ends." },
  { question: "Do I need Family Sharing for Detach Guardian?", answer: "No. Detach Guardian is set up on your child's iPhone, with nothing to install on your own phone and no Family Sharing needed." },
  { question: "Can my child ask for more time with Detach Guardian?", answer: "No. Detach Guardian has no way for a child to ask for more time. Only an adult can end a block." },
];

export const comparisonRows = [
  ["Price", "Free, built into iPhone", "App free to download. Detach card $14.99, one time"],
  ["Where you set it up", "Normally from the parent's iPhone with Family Sharing and a child account", "On the child's iPhone. Nothing to install on yours, no Family Sharing"],
  ["Passcode", "4-digit Screen Time passcode", "6-digit admin code, plus a physical card"],
  ["Child can ask for more time", "Yes, a child can ask a parent for more time", "No"],
  ["Ending a block early", "Parent enters the passcode or approves the request", "Adult taps the Detach card on the back of the iPhone, or enters the admin code"],
  ["Schedules", "Downtime and app limits", "School hours, homework and bedtime schedules that start automatically"],
  ["Blocking apps, websites and categories", "Yes", "Yes, using Apple's Screen Time. Social media, YouTube and games pre-selected, adult content blocked by default"],
  ["Activity summaries and communication limits", "Yes", "Not included"],
  ["Works on", "iPhone, iPad and Mac", "iPhone with iOS 17 or later"],
];

export const comparisonSchemas = [
  { id: "vs-apple-breadcrumb-schema", data: breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Detach Guardian vs Apple Screen Time", path: COMPARISON_PATH }]) },
  { id: "vs-apple-faq-schema", data: faqPageSchema(comparisonFaqs) },
];
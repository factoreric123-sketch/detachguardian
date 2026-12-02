export const SETUP_PATH = "/setup";

export type SetupSection = { label: string; title: string; target: string };

/** Sections listed at the top of /setup; each one jumps to its part of the page. */
export const setupSections: SetupSection[] = [
  { label: "Part 1", title: "Set up the app", target: "part-1" },
  { label: "Part 2", title: "Lock it down", target: "part-2" },
  { label: "Part 3", title: "Everyday use", target: "part-3" },
  { label: "Part 4", title: "Extras", target: "part-4" },
  { label: "Help", title: "Need help?", target: "need-help" },
];

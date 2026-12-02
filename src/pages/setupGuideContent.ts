export const SETUP_PATH = "/setup";
export const SETUP_CHECKLIST_STORAGE_KEY = "detach-guardian-setup-checklist";

export type ChecklistItem = { id: string; label: string; part: string; target: string };

export const setupChecklist: ChecklistItem[] = [
  { id: "install-admin-code", label: "Install the app and create your admin code", part: "Part 1", target: "part-1" },
  { id: "screen-time-access", label: "Allow Screen Time access", part: "Part 1", target: "part-1-step-3" },
  { id: "pick-apps", label: "Pick the apps to block", part: "Part 1", target: "part-1-step-4" },
  { id: "strict-mode", label: "Turn on Strict Mode Always On", part: "Part 2", target: "part-2-step-1" },
  { id: "link-card", label: "Link your card", part: "Part 2", target: "part-2-step-2" },
  { id: "screen-time-passcode", label: "Set a Screen Time passcode", part: "Part 2", target: "part-2-step-3" },
  { id: "quick-test", label: "Do the quick test", part: "Part 3", target: "quick-test" },
];

const knownIds = new Set(setupChecklist.map((item) => item.id));

/** Reads saved progress, ignoring anything malformed or no longer on the checklist. */
export const parseChecklistProgress = (raw: string | null): string[] => {
  if (!raw) return [];
  try {
    const value: unknown = JSON.parse(raw);
    if (!Array.isArray(value)) return [];
    return [...new Set(value.filter((id): id is string => typeof id === "string" && knownIds.has(id)))];
  } catch {
    return [];
  }
};

export const toggleChecklistItem = (done: string[], id: string): string[] =>
  done.includes(id) ? done.filter((item) => item !== id) : [...done, id];

export const checklistCounter = (done: string[]) => `${done.filter((id) => knownIds.has(id)).length} of ${setupChecklist.length} done`;

import { describe, expect, it } from "vitest";
import { checklistCounter, parseChecklistProgress, setupChecklist, toggleChecklistItem } from "./setupGuideContent";

describe("setup checklist", () => {
  it("has the seven setup items and starts at 0 of 7 done", () => {
    expect(setupChecklist).toHaveLength(7);
    expect(checklistCounter(parseChecklistProgress(null))).toBe("0 of 7 done");
  });
  it("counts ticked items and unticks on a second tap", () => {
    const once = toggleChecklistItem([], "link-card");
    expect(checklistCounter(once)).toBe("1 of 7 done");
    expect(checklistCounter(toggleChecklistItem(once, "link-card"))).toBe("0 of 7 done");
  });
  it("restores saved progress after a refresh and ignores bad saved data", () => {
    const saved = JSON.stringify(["strict-mode", "quick-test"]);
    expect(parseChecklistProgress(saved)).toEqual(["strict-mode", "quick-test"]);
    expect(parseChecklistProgress('["strict-mode","strict-mode","unknown"]')).toEqual(["strict-mode"]);
    expect(parseChecklistProgress("not json")).toEqual([]);
  });
});

import type { SkillState } from "@/lib/progress";
import type { IconName } from "./icons";

/** The drawing next to each state, in the tables of the people who follow students. */
export const stateIcons: Record<SkillState, IconName | null> = {
  "not-seen": null,
  learning: "clock",
  "to-review": "clock",
  acquired: "check",
};

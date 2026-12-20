import { pocs } from "./pocs";
import { projects } from "./projects";
import type { Stat } from "./types";

export const stats: Stat[] = [
  { value: 242, label: "Pull requests merged" },
  { value: 234, label: "Jira tickets resolved" },
  { value: 4, label: "Platforms", cycle: ["iOS", "Android", "Web", "Backend"] },
  { value: projects.length + pocs.length, label: "Features shipped and explored" },
];

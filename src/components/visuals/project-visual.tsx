import type { ComponentType } from "react";
import { LiveActivityPair } from "@/components/live-activity/live-activity-pair";
import type { VisualKind } from "@/content/types";
import { CodePushFlow } from "./codepush/codepush-flow";
import { NewArchStack } from "./new-arch/new-arch-stack";
import { UpgradeDiff } from "./upgrade/upgrade-diff";

const VISUALS: Record<VisualKind, ComponentType> = {
  "live-activity": LiveActivityPair,
  codepush: CodePushFlow,
  "new-arch": NewArchStack,
  "rn-upgrade": UpgradeDiff,
};

type ProjectVisualProps = {
  kind: VisualKind;
};

export function ProjectVisual({ kind }: ProjectVisualProps) {
  const Visual = VISUALS[kind];
  return <Visual />;
}

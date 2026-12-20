"use client";

import { Eyebrow } from "@/components/ui/eyebrow";
import { usePlayInView } from "@/hooks/use-play-in-view";
import { useSequence } from "@/hooks/use-sequence";
import { VisualFrame } from "../visual-frame";
import { FollowUpLine } from "./follow-up-line";
import { PackageLine } from "./package-line";
import { FOLLOW_UPS, PACKAGE_UPGRADES, UPGRADE_STEPS, UPGRADE_TIMING } from "./upgrades";

export function UpgradeDiff() {
  const { ref, play, reduceMotion } = usePlayInView();
  const sequenceStep = useSequence(UPGRADE_STEPS, UPGRADE_TIMING, play);

  const step = reduceMotion ? UPGRADE_STEPS : sequenceStep;

  return (
    <VisualFrame ref={ref} className="font-mono text-[12px]">
      <Eyebrow size="sm" className="mb-3 text-muted/70">
        package.json
      </Eyebrow>
      <div className="space-y-1.5">
        {PACKAGE_UPGRADES.map((upgrade, index) => (
          <PackageLine key={upgrade.name} upgrade={upgrade} started={step >= index} done={step > index} />
        ))}
      </div>
      <div className="mt-4 space-y-1.5 border-t border-line pt-3">
        {FOLLOW_UPS.map((label, index) => (
          <FollowUpLine key={label} label={label} done={step > PACKAGE_UPGRADES.length + index} />
        ))}
      </div>
    </VisualFrame>
  );
}

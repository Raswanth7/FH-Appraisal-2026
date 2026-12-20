"use client";

import { usePlayInView } from "@/hooks/use-play-in-view";
import { VisualFrame } from "../visual-frame";
import { BundleLane } from "./bundle-lane";
import { CodePushServer } from "./codepush-server";
import { ReceivingPhone } from "./receiving-phone";

const SLOW = { duration: 3.4, repeatDelay: 0.3 };
const FAST = { duration: 1.1, repeatDelay: 0.5 };

export function CodePushFlow() {
  const { ref, play } = usePlayInView();

  return (
    <VisualFrame
      ref={ref}
      caption="Precompiled bytecode: smaller download, nothing to parse on the phone, applied on next launch."
    >
      <div className="flex items-center gap-4">
        <CodePushServer />
        <div className="min-w-0 flex-1 space-y-7">
          <BundleLane label="Before · plain JS bundle" chip="JS" play={play} {...SLOW} />
          <BundleLane label="Now · Hermes bytecode" chip="HBC" play={play} fast {...FAST} />
        </div>
        <ReceivingPhone play={play} arrival={FAST.duration} cycle={FAST.duration + FAST.repeatDelay} />
      </div>
    </VisualFrame>
  );
}

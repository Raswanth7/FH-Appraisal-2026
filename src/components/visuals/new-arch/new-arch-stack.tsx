"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCycle } from "@/hooks/use-cycle";
import { usePlayInView } from "@/hooks/use-play-in-view";
import { cn } from "@/lib/utils";
import { VisualFrame } from "../visual-frame";
import { CallTravellers } from "./call-travellers";
import { FeatureChip } from "./feature-chip";
import { StackLayer } from "./stack-layer";

const PHASE_DURATIONS = [2600, 5200];
const NEW_FEATURES = ["Fabric renderer", "TurboModules", "Codegen"];
const CAPTIONS = {
  bridge: "Every call serialised to JSON and queued across the bridge.",
  jsi: "JS talks to native directly. No serialising, no waiting in a queue.",
};

export function NewArchStack() {
  const { ref, play, reduceMotion } = usePlayInView();
  const phase = useCycle(PHASE_DURATIONS, play);

  const modern = reduceMotion || phase === 1;

  return (
    <VisualFrame ref={ref} caption={modern ? CAPTIONS.jsi : CAPTIONS.bridge}>
      <div className="flex gap-5">
        <div className="flex min-w-0 flex-1 flex-col items-stretch">
          <StackLayer>JavaScript</StackLayer>
          <div className="relative flex h-24 items-center justify-center">
            <span
              className={cn(
                "absolute inset-y-0 left-1/2 border-l",
                modern ? "border-accent/40" : "border-dashed border-line",
              )}
            />
            <CallTravellers modern={modern} play={play} />
            <AnimatePresence mode="wait">
              <motion.span
                key={String(modern)}
                initial={{ opacity: 0, scale: 0.9, filter: "blur(4px)" }}
                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, scale: 1.05, filter: "blur(4px)" }}
                transition={{ duration: 0.35 }}
                className={cn(
                  "relative z-10 rounded-full px-3 py-1 font-mono text-[11px]",
                  modern ? "bg-accent text-ink" : "border border-line bg-panel text-muted line-through decoration-muted/60",
                )}
              >
                {modern ? "JSI · direct calls" : "Bridge · async JSON"}
              </motion.span>
            </AnimatePresence>
          </div>
          <StackLayer>Native · iOS &amp; Android</StackLayer>
        </div>

        <div className="flex w-36 shrink-0 flex-col justify-center gap-2">
          {NEW_FEATURES.map((feature, index) => (
            <FeatureChip key={feature} label={feature} index={index} enabled={modern} />
          ))}
        </div>
      </div>
    </VisualFrame>
  );
}

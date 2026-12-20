"use client";

import { motion } from "framer-motion";
import { NodeLabel } from "../node-label";

type ReceivingPhoneProps = {
  play: boolean;
  arrival: number;
  cycle: number;
};

export function ReceivingPhone({ play, arrival, cycle }: ReceivingPhoneProps) {
  const landed = arrival / cycle;

  return (
    <div className="flex w-16 shrink-0 flex-col items-center gap-2">
      <div className="relative h-24 w-12 overflow-hidden rounded-xl border-2 border-[#3a3a3e] bg-panel">
        <span className="absolute top-1 left-1/2 h-1.5 w-4 -translate-x-1/2 rounded-full bg-black" />
        <motion.div
          className="absolute inset-0 bg-accent/25"
          animate={play ? { opacity: [0, 0, 1, 0] } : { opacity: 0 }}
          transition={play ? { duration: cycle, times: [0, landed - 0.04, landed + 0.04, 1], repeat: Infinity } : {}}
        />
        <div className="absolute inset-x-1.5 bottom-3 space-y-1">
          <div className="h-1 w-3/4 rounded bg-line" />
          <div className="h-1 w-1/2 rounded bg-line" />
        </div>
        <motion.span
          className="absolute top-5 left-1/2 -translate-x-1/2 text-xs font-semibold text-accent"
          animate={play ? { scale: [0.6, 0.6, 1.15, 1], opacity: [0, 0, 1, 1] } : { scale: 1, opacity: 1 }}
          transition={play ? { duration: cycle, times: [0, landed - 0.04, landed + 0.06, 1], repeat: Infinity } : {}}
        >
          ✓
        </motion.span>
      </div>
      <NodeLabel>User&apos;s phone</NodeLabel>
    </div>
  );
}

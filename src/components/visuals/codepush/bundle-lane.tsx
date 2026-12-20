"use client";

import { motion } from "framer-motion";
import { EASE_IN_OUT } from "@/lib/motion";
import { cn } from "@/lib/utils";

type BundleLaneProps = {
  label: string;
  chip: string;
  duration: number;
  repeatDelay: number;
  play: boolean;
  fast?: boolean;
};

export function BundleLane({ label, chip, duration, repeatDelay, play, fast = false }: BundleLaneProps) {
  return (
    <div>
      <p className={cn("mb-2 font-mono text-[10px] tracking-wider uppercase", fast ? "text-accent" : "text-muted/70")}>
        {label}
      </p>
      <div className="relative h-6">
        <div
          className={cn(
            "absolute inset-x-0 top-1/2 border-t border-dashed",
            fast ? "border-accent/30" : "border-line",
          )}
        />
        <motion.div
          className="absolute top-0 flex h-6 items-center"
          initial={{ left: "0%", x: "0%", opacity: 0 }}
          animate={
            play
              ? { left: ["0%", "100%"], x: ["0%", "-100%"], opacity: [0, 1, 1, 0] }
              : { left: "50%", x: "-50%", opacity: 1 }
          }
          transition={
            play
              ? { duration, ease: fast ? EASE_IN_OUT : "linear", repeat: Infinity, repeatDelay }
              : { duration: 0 }
          }
        >
          {fast && <span className="mr-[-2px] h-[2px] w-14 rounded-full bg-gradient-to-r from-transparent to-accent" />}
          <span
            className={cn(
              "rounded-md px-2 py-0.5 font-mono text-[10px] font-semibold",
              fast ? "bg-accent text-ink shadow-[0_0_18px_rgba(184,64,78,0.55)]" : "border border-line bg-panel text-muted",
            )}
          >
            {chip}
          </span>
        </motion.div>
      </div>
    </div>
  );
}

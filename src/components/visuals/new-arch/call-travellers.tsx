"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type CallTravellersProps = {
  modern: boolean;
  play: boolean;
};

const BRIDGE = { count: 2, duration: 2.2, stagger: 1.1, repeatDelay: 0.1, ease: "linear" } as const;
const JSI = { count: 3, duration: 0.45, stagger: 0.3, repeatDelay: 0.45, ease: "easeIn" } as const;

export function CallTravellers({ modern, play }: CallTravellersProps) {
  if (!play) return null;

  const config = modern ? JSI : BRIDGE;

  return Array.from({ length: config.count }, (_, index) => (
    <motion.span
      key={`${modern}-${index}`}
      className={cn(
        "absolute left-1/2 -translate-x-1/2 rounded-full",
        modern ? "h-3 w-1 bg-accent shadow-[0_0_10px_rgba(184,64,78,0.8)]" : "size-2 border border-muted/60 bg-panel",
      )}
      initial={{ top: "0%", opacity: 0 }}
      animate={{ top: ["0%", "100%"], opacity: [0, 1, 1, 0] }}
      transition={{
        duration: config.duration,
        delay: index * config.stagger,
        repeat: Infinity,
        repeatDelay: config.repeatDelay,
        ease: config.ease,
      }}
    />
  ));
}

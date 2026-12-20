"use client";

import { motion } from "framer-motion";
import { SPRING_POP } from "@/lib/motion";

type TickProps = {
  visible: boolean;
};

export function Tick({ visible }: TickProps) {
  return (
    <motion.span
      initial={false}
      animate={visible ? { scale: 1, opacity: 1 } : { scale: 0.4, opacity: 0 }}
      transition={SPRING_POP}
      className="flex size-4 items-center justify-center rounded-full bg-accent text-[10px] font-bold text-ink"
    >
      ✓
    </motion.span>
  );
}

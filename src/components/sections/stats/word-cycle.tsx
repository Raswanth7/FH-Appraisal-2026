"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCycle } from "@/hooks/use-cycle";
import { EASE_OUT } from "@/lib/motion";

type WordCycleProps = {
  words: string[];
  active: boolean;
};

const WORD_MS = 1400;

export function WordCycle({ words, active }: WordCycleProps) {
  const index = useCycle(words.map(() => WORD_MS), active);
  const word = words[index];

  return (
    <div className="relative mt-1 h-6 overflow-hidden font-serif text-lg text-accent">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={word}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.45, ease: EASE_OUT }}
          className="absolute"
        >
          {word}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}

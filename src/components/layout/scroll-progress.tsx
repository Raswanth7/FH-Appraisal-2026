"use client";

import NumberFlow from "@number-flow/react";
import { motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { useState } from "react";

const RADIUS = 18;

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const progress = useTransform(scrollYProgress, (value) => Math.min(Math.max(value, 0), 1));
  const [percent, setPercent] = useState(0);

  useMotionValueEvent(progress, "change", (value) => setPercent(Math.round(value * 100)));

  return (
    <motion.div
      drag
      dragMomentum={false}
      className="group fixed right-4 bottom-4 z-50 cursor-grab active:cursor-grabbing"
      aria-label={`${percent}% scrolled`}
    >
      <NumberFlow
        value={percent}
        suffix="%"
        className="absolute top-1 flex h-8 -translate-y-full items-center px-1 font-mono text-xs text-muted tabular-nums opacity-0 transition-opacity group-hover:opacity-100"
      />
      <div className="flex size-12 items-center justify-center rounded-2xl border border-line bg-ink/60 backdrop-blur">
        <svg className="size-10" viewBox="0 0 48 48" role="presentation">
          <circle cx="24" cy="24" r={RADIUS} stroke="currentColor" strokeWidth="3" fill="none" className="text-line" />
          <motion.circle
            cx="24"
            cy="24"
            r={RADIUS}
            stroke="currentColor"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
            className="text-accent"
            style={{ pathLength: progress, rotate: -90, transformOrigin: "50% 50%" }}
          />
        </svg>
      </div>
    </motion.div>
  );
}

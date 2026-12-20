"use client";

import { motion } from "framer-motion";
import { colors } from "@/lib/theme";
import { cn } from "@/lib/utils";
import { ORDER_STEPS } from "./order-steps";

type StepProgressProps = {
  stepIndex: number;
  className?: string;
  segmentClassName?: string;
};

export function StepProgress({ stepIndex, className, segmentClassName }: StepProgressProps) {
  return (
    <div className={cn("flex", className)}>
      {ORDER_STEPS.map((step, index) => (
        <motion.span
          key={step.short}
          className={cn("h-1 rounded-full", segmentClassName)}
          animate={{ backgroundColor: index <= stepIndex ? colors.fh : colors.track }}
          transition={{ duration: 0.4 }}
        />
      ))}
    </div>
  );
}

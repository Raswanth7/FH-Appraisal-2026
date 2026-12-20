"use client";

import { motion } from "framer-motion";
import { Image } from "@/components/ui/image";
import { brandAsset } from "@/lib/assets";
import { SPRING_NOTIFICATION } from "@/lib/motion";
import type { OrderStep } from "./order-steps";
import { StepProgress } from "./step-progress";

type AndroidNotificationProps = {
  step: OrderStep;
  stepIndex: number;
  timer: string;
};

export function AndroidNotification({ step, stepIndex, timer }: AndroidNotificationProps) {
  return (
    <motion.div
      key={stepIndex}
      initial={{ y: -6, opacity: 0.6 }}
      animate={{ y: 0, opacity: 1 }}
      transition={SPRING_NOTIFICATION}
      className="rounded-[22px] bg-[#2a2a2e] px-4 py-3.5 text-white"
    >
      <div className="flex items-center gap-2 text-[11px] text-white/60">
        <span className="flex size-5 items-center justify-center rounded-full bg-fh">
          <Image src={brandAsset("mark.png")} alt="" className="h-2.5 w-auto brightness-0 invert" />
        </span>
        <span>Foodhub · now</span>
        {step.pin && <span className="ml-auto font-mono font-semibold text-fh tabular-nums">{timer}</span>}
      </div>

      <div className="mt-2 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm font-semibold">{step.title}</p>
          <p className="truncate text-[12px] text-white/60">
            {step.message}
            {step.pin && <span className="ml-1 font-mono text-white">{step.pin}</span>}
          </p>
        </div>
        <Image src={step.icon} alt="" className="size-9 shrink-0 object-contain" />
      </div>

      <StepProgress stepIndex={stepIndex} className="mt-3 gap-1" segmentClassName="flex-1" />
    </motion.div>
  );
}

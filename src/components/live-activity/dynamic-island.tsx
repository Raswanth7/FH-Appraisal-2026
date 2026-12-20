"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Image } from "@/components/ui/image";
import { brandAsset } from "@/lib/assets";
import { SPRING_ISLAND } from "@/lib/motion";
import type { OrderStep } from "./order-steps";
import { StepProgress } from "./step-progress";

type DynamicIslandProps = {
  step: OrderStep;
  stepIndex: number;
  expanded: boolean;
  timer: string;
};

const COMPACT_SIZE = { width: 236, height: 38, borderRadius: 19 };
const EXPANDED_SIZE = { width: 368, height: 172, borderRadius: 44 };

export function DynamicIsland({ step, stepIndex, expanded, timer }: DynamicIslandProps) {
  return (
    <motion.div
      initial={false}
      animate={expanded ? EXPANDED_SIZE : COMPACT_SIZE}
      transition={SPRING_ISLAND}
      className="absolute top-[11px] left-1/2 z-10 -translate-x-1/2 overflow-hidden bg-black shadow-[0_10px_40px_rgba(0,0,0,0.6)]"
    >
      <AnimatePresence mode="popLayout" initial={false}>
        {expanded ? (
          <ExpandedIsland key={`expanded-${stepIndex}`} step={step} stepIndex={stepIndex} timer={timer} />
        ) : (
          <CompactIsland key={`compact-${stepIndex}`} step={step} timer={timer} />
        )}
      </AnimatePresence>
    </motion.div>
  );
}

type ExpandedIslandProps = {
  step: OrderStep;
  stepIndex: number;
  timer: string;
};

function ExpandedIsland({ step, stepIndex, timer }: ExpandedIslandProps) {
  return (
    <motion.div
      initial={{ opacity: 0, filter: "blur(6px)", scale: 0.96 }}
      animate={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
      exit={{ opacity: 0, filter: "blur(6px)", scale: 0.96 }}
      transition={{ duration: 0.35, delay: 0.08 }}
      className="flex h-[172px] w-[368px] flex-col px-6 py-5"
    >
      <div className="flex items-start justify-between gap-4">
        <Image src={brandAsset("wordmark.svg")} alt="Foodhub" className="mt-1 h-[18px] w-auto" />
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-white">{step.title}</span>
          <Image src={step.icon} alt="" className="size-11 object-contain" />
        </div>
      </div>

      <div className="mt-auto flex items-end justify-between gap-4">
        <div>
          <p className="text-[13px] text-white/60">{step.message}</p>
          {step.pin ? (
            <PinDigits pin={step.pin} />
          ) : (
            <StepProgress stepIndex={stepIndex} className="mt-3 gap-1.5" segmentClassName="w-10" />
          )}
        </div>
        {step.pin && <span className="font-mono text-2xl font-semibold text-fh tabular-nums">{timer}</span>}
      </div>
    </motion.div>
  );
}

type CompactIslandProps = {
  step: OrderStep;
  timer: string;
};

function CompactIsland({ step, timer }: CompactIslandProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="flex h-[38px] w-[236px] items-center justify-between px-3"
    >
      {step.pin ? (
        <span className="font-mono text-[13px] font-semibold text-fh tabular-nums">{timer}</span>
      ) : (
        <Image src={brandAsset("mark.png")} alt="FH" className="h-[18px] w-auto" />
      )}
      <span className="text-[13px] font-semibold text-white">{step.short}</span>
    </motion.div>
  );
}

type PinDigitsProps = {
  pin: string;
};

function PinDigits({ pin }: PinDigitsProps) {
  return (
    <div className="mt-2 flex gap-1.5">
      {pin.split("").map((digit, index) => (
        <span
          key={`${digit}-${index}`}
          className="flex size-8 items-center justify-center rounded-lg bg-white/10 font-mono text-base font-semibold text-white"
        >
          {digit}
        </span>
      ))}
    </div>
  );
}

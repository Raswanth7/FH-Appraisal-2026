"use client";

import { useCountdown } from "@/hooks/use-countdown";
import { useCycle } from "@/hooks/use-cycle";
import { formatClock } from "@/lib/format";
import { DELIVERY_ETA_SECONDS, ORDER_STEPS, ORDER_TIMELINE } from "./order-steps";

type UseOrderUpdatesOptions = {
  inView: boolean;
  reduceMotion: boolean;
};

export function useOrderUpdates({ inView, reduceMotion }: UseOrderUpdatesOptions) {
  const phase = useCycle(ORDER_TIMELINE, inView && !reduceMotion);
  const remaining = useCountdown(DELIVERY_ETA_SECONDS, inView);

  const stepIndex = Math.floor(phase / 2);

  return {
    stepIndex,
    step: ORDER_STEPS[stepIndex],
    expanded: reduceMotion || phase % 2 === 1,
    timer: formatClock(remaining),
  };
}

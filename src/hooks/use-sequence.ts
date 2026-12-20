"use client";

import { useEffect, useState } from "react";

type SequenceTiming = {
  startDelay: number;
  stepDelay: number;
  hold: number;
};

export function useSequence(total: number, timing: SequenceTiming, active: boolean) {
  const [run, setRun] = useState(0);
  const [step, setStep] = useState(-1);

  useEffect(() => {
    if (!active) return;
    const { startDelay, stepDelay, hold } = timing;
    const timers = [setTimeout(() => setStep(-1), 0)];
    for (let index = 0; index <= total; index++) {
      timers.push(setTimeout(() => setStep(index), startDelay + index * stepDelay));
    }
    timers.push(setTimeout(() => setRun((count) => count + 1), startDelay + total * stepDelay + hold));
    return () => timers.forEach(clearTimeout);
  }, [active, run, timing, total]);

  return step;
}

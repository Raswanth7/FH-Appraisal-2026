"use client";

import NumberFlow from "@number-flow/react";
import type { Stat } from "@/content/types";
import { WordCycle } from "./word-cycle";

type StatCardProps = {
  stat: Stat;
  index: number;
  active: boolean;
};

const EASING = "cubic-bezier(0.22, 1, 0.36, 1)";

export function StatCard({ stat, index, active }: StatCardProps) {
  const timing = { duration: 1400 + index * 200, easing: EASING };

  return (
    <div className="flex flex-col justify-between gap-10 bg-ink p-6 md:p-8">
      <NumberFlow
        value={active ? stat.value : 0}
        transformTiming={timing}
        spinTiming={timing}
        className="text-[clamp(3rem,7vw,6rem)] leading-none font-semibold tracking-tighter tabular-nums"
      />
      <div>
        <p className="text-sm text-paper md:text-base">{stat.label}</p>
        {stat.cycle && <WordCycle words={stat.cycle} active={active} />}
      </div>
    </div>
  );
}

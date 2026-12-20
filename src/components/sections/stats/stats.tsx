"use client";

import { useInView } from "framer-motion";
import { useRef } from "react";
import { Eyebrow } from "@/components/ui/eyebrow";
import { stats } from "@/content";
import { StatCard } from "./stat-card";

export function Stats() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });

  return (
    <section ref={ref} className="relative mx-auto max-w-6xl px-6 pt-10 pb-6 md:pt-16 md:pb-8">
      <Eyebrow>The year in numbers</Eyebrow>

      <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-4">
        {stats.map((stat, index) => (
          <StatCard key={stat.label} stat={stat} index={index} active={inView} />
        ))}
      </div>
    </section>
  );
}

"use client";

import { motion, useMotionTemplate, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { closing } from "@/content";
import { SiteFooter } from "./site-footer";

export function Conclusion() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });

  const y = useTransform(scrollYProgress, [0, 1], [120, 0]);
  const tilt = useTransform(scrollYProgress, [0, 1], [35, 0]);
  const transform = useMotionTemplate`rotateX(${tilt}deg) translateY(${y}px)`;
  const shiftsOpacity = useTransform(scrollYProgress, [0.6, 1], [0, 1]);

  return (
    <section>
      <div ref={ref}>
        <div
          className="flex flex-col items-center gap-10 overflow-hidden px-6 pt-16 pb-24 md:pt-24 md:pb-32"
          style={{ perspective: "700px" }}
        >
          <motion.p
            style={{ transform, transformOrigin: "50% 100%" }}
            className="max-w-5xl text-center text-[clamp(2.25rem,6.5vw,6rem)] leading-[0.95] font-semibold tracking-tighter text-accent"
          >
            {closing.line}
          </motion.p>
          <motion.p style={{ opacity: shiftsOpacity }} className="max-w-xl text-center text-lg text-paper/80">
            {closing.shifts}
          </motion.p>
        </div>
      </div>
      <SiteFooter />
    </section>
  );
}

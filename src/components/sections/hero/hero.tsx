"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { profile } from "@/content";
import { EASE_OUT } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { GalleryColumn } from "./gallery-column";
import { galleryColumns } from "./hero-gallery";

const COLUMN_OFFSETS = ["-top-[12%]", "-top-[38%]", "-top-[6%]", "-top-[30%]"];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  const columnY = [
    useTransform(scrollYProgress, [0, 1], [0, -260]),
    useTransform(scrollYProgress, [0, 1], [0, -520]),
    useTransform(scrollYProgress, [0, 1], [0, -160]),
    useTransform(scrollYProgress, [0, 1], [0, -400]),
  ];
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const lastLine = profile.tagline.length - 1;

  return (
    <section ref={ref} className="relative h-[115svh] overflow-hidden">
      <div className="absolute inset-0 flex gap-[1.5vw] px-[1.5vw]" aria-hidden>
        {galleryColumns.map((tiles, index) => (
          <GalleryColumn key={COLUMN_OFFSETS[index]} tiles={tiles} y={columnY[index]} className={COLUMN_OFFSETS[index]} />
        ))}
      </div>

      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(11,11,12,0.92)_0%,rgba(11,11,12,0.75)_45%,rgba(11,11,12,0.35)_100%)]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-b from-transparent to-ink" />

      <motion.div style={{ opacity: fade }} className="relative flex h-svh flex-col items-center justify-center px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="font-mono text-xs tracking-[0.3em] text-accent uppercase"
        >
          {profile.period}
        </motion.p>

        <h1 className="mt-6 text-[clamp(2.25rem,5.6vw,6.5rem)] leading-[0.95] font-semibold tracking-tighter">
          {profile.tagline.map((line, index) => (
            <motion.span
              key={line}
              initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.8, delay: 0.15 + index * 0.15, ease: EASE_OUT }}
              className={cn("block", index === lastLine && "font-serif text-accent")}
            >
              {line}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-8 text-base text-muted md:text-lg"
        >
          {profile.name} · {profile.role}
        </motion.p>
      </motion.div>
    </section>
  );
}

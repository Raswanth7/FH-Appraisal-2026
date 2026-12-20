"use client";

import { useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";

export function usePlayInView<T extends Element = HTMLDivElement>(amount = 0.4) {
  const ref = useRef<T>(null);
  const inView = useInView(ref, { amount });
  const reduceMotion = useReducedMotion() ?? false;

  return { ref, inView, reduceMotion, play: inView && !reduceMotion };
}

export const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export const EASE_IN_OUT = [0.65, 0, 0.35, 1] as const;

export const SPRING_SNAPPY = { type: "spring", stiffness: 500, damping: 40 } as const;

export const SPRING_POP = { type: "spring", stiffness: 500, damping: 22 } as const;

export const SPRING_SHEET = { type: "spring", stiffness: 320, damping: 34 } as const;

export const SPRING_ISLAND = { type: "spring", stiffness: 380, damping: 32, mass: 0.9 } as const;

export const SPRING_NOTIFICATION = { type: "spring", stiffness: 420, damping: 28 } as const;

export const BLUR_IN = {
  initial: { opacity: 0, y: 12, filter: "blur(6px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
  exit: { opacity: 0, y: -8, filter: "blur(6px)" },
} as const;

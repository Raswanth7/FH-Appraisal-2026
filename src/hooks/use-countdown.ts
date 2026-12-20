"use client";

import { useEffect, useState } from "react";

export function useCountdown(startSeconds: number, active: boolean) {
  const [remaining, setRemaining] = useState(startSeconds);

  useEffect(() => {
    if (!active) return;
    const interval = setInterval(() => setRemaining((s) => (s > 0 ? s - 1 : startSeconds)), 1000);
    return () => clearInterval(interval);
  }, [active, startSeconds]);

  return remaining;
}

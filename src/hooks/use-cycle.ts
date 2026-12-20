"use client";

import { useEffect, useState } from "react";

export function useCycle(durations: readonly number[], active: boolean) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!active) return;
    const timeout = setTimeout(() => setIndex((current) => (current + 1) % durations.length), durations[index]);
    return () => clearTimeout(timeout);
  }, [active, durations, index]);

  return index;
}

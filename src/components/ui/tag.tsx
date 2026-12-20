import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type TagProps = {
  children: ReactNode;
  tone?: "muted" | "accent";
};

const TONES = {
  muted: "border-line px-3 py-1 text-[11px] text-muted",
  accent: "border-accent/40 px-2 py-0.5 text-[10px] tracking-wider text-accent uppercase",
};

export function Tag({ children, tone = "muted" }: TagProps) {
  return <span className={cn("rounded-full border font-mono", TONES[tone])}>{children}</span>;
}

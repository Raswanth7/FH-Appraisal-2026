import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type EyebrowProps = {
  children: ReactNode;
  size?: "md" | "sm";
  className?: string;
};

const SIZES = {
  md: "text-xs tracking-[0.3em]",
  sm: "text-[10px] tracking-wider",
};

export function Eyebrow({ children, size = "md", className }: EyebrowProps) {
  return <p className={cn("font-mono text-muted uppercase", SIZES[size], className)}>{children}</p>;
}

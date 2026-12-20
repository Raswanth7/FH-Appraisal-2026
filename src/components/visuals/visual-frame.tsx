import type { ReactNode, Ref } from "react";
import { cn } from "@/lib/utils";

type VisualFrameProps = {
  ref?: Ref<HTMLDivElement>;
  caption?: ReactNode;
  className?: string;
  children: ReactNode;
};

export function VisualFrame({ ref, caption, className, children }: VisualFrameProps) {
  return (
    <div ref={ref} className={cn("relative overflow-hidden rounded-2xl border border-line bg-ink/60 p-5", className)}>
      {children}
      {caption && <p className="mt-5 font-mono text-[11px] text-muted">{caption}</p>}
    </div>
  );
}

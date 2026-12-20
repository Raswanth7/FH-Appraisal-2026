import type { ReactNode } from "react";

type StackLayerProps = {
  children: ReactNode;
};

export function StackLayer({ children }: StackLayerProps) {
  return (
    <div className="rounded-lg border border-line bg-panel px-3 py-2.5 text-center text-sm text-paper/90">{children}</div>
  );
}

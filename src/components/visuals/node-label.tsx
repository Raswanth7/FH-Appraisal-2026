import type { ReactNode } from "react";

type NodeLabelProps = {
  children: ReactNode;
};

export function NodeLabel({ children }: NodeLabelProps) {
  return <span className="text-center font-mono text-[9px] leading-tight text-muted">{children}</span>;
}

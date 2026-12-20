"use client";

import type { ReactNode } from "react";
import { useElementSize } from "@/hooks/use-element-size";

type DeviceCanvasProps = {
  children: ReactNode;
};

const DESIGN_WIDTH = 400;

export function DeviceCanvas({ children }: DeviceCanvasProps) {
  const { ref, width, height } = useElementSize();
  const scale = width / DESIGN_WIDTH;

  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden">
      <div
        className="absolute top-0 left-0 origin-top-left"
        style={{
          width: DESIGN_WIDTH,
          height: scale ? height / scale : 0,
          transform: `scale(${scale})`,
          opacity: scale ? 1 : 0,
        }}
      >
        {children}
      </div>
    </div>
  );
}

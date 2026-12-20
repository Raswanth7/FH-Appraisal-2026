import type { Shot } from "@/content/types";
import { cn } from "@/lib/utils";
import { ShotMedia } from "./shot-media";

type BrowserWindowProps = {
  shot: Shot;
  alt: string;
  className?: string;
};

const TRAFFIC_LIGHTS = ["bg-[#ff5f57]", "bg-[#febc2e]", "bg-[#28c840]"];

export function BrowserWindow({ shot, alt, className }: BrowserWindowProps) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-line bg-[#1c1c1f] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.8)]",
        className,
      )}
    >
      <div className="flex items-center gap-1.5 border-b border-line px-3 py-2">
        {TRAFFIC_LIGHTS.map((color) => (
          <span key={color} className={cn("size-2.5 rounded-full", color)} />
        ))}
      </div>
      <div className="bg-white">
        <ShotMedia shot={shot} alt={alt} />
      </div>
    </div>
  );
}

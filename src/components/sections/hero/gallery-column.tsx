"use client";

import { motion, type MotionValue } from "framer-motion";
import { Image } from "@/components/ui/image";
import { cn } from "@/lib/utils";
import type { GalleryTile } from "./hero-gallery";

type GalleryColumnProps = {
  tiles: GalleryTile[];
  y: MotionValue<number>;
  className?: string;
};

export function GalleryColumn({ tiles, y, className }: GalleryColumnProps) {
  return (
    <motion.div style={{ y }} className={cn("relative flex w-1/4 min-w-0 flex-col gap-[1.5vw]", className)}>
      {tiles.map((tile) => (
        <div
          key={tile.key}
          className="aspect-[9/19.5] w-full shrink-0 overflow-hidden rounded-[clamp(12px,1.6vw,24px)] bg-panel"
        >
          <Image src={tile.src} alt="" className="size-full object-cover object-top opacity-35 saturate-[0.85]" />
        </div>
      ))}
    </motion.div>
  );
}

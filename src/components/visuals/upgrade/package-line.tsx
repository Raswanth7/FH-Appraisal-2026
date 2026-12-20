"use client";

import NumberFlow from "@number-flow/react";
import { motion } from "framer-motion";
import { Tick } from "@/components/ui/tick";
import { colors } from "@/lib/theme";
import { cn } from "@/lib/utils";
import type { PackageUpgrade } from "./upgrades";

type PackageLineProps = {
  upgrade: PackageUpgrade;
  started: boolean;
  done: boolean;
};

export function PackageLine({ upgrade, started, done }: PackageLineProps) {
  return (
    <motion.div
      animate={{ backgroundColor: done ? colors.accentWash : colors.transparent }}
      className="flex items-center gap-2 rounded-md px-2 py-1"
    >
      <span className={cn("w-3", done ? "text-accent" : "text-muted/50")}>{done ? "+" : " "}</span>
      <span className="min-w-0 flex-1 truncate text-paper/80">&quot;{upgrade.name}&quot;:</span>
      <span
        className={cn(
          "tabular-nums transition-opacity",
          done ? "text-accent" : "text-muted",
          started ? "opacity-100" : "opacity-0",
        )}
      >
        {upgrade.prefix}
        {upgrade.lead}
        <NumberFlow value={started ? upgrade.value : 0} />
        {upgrade.suffix}
      </span>
      <Tick visible={done} />
    </motion.div>
  );
}

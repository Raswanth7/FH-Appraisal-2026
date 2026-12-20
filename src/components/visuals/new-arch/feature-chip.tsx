"use client";

import { motion } from "framer-motion";
import { colors } from "@/lib/theme";

type FeatureChipProps = {
  label: string;
  index: number;
  enabled: boolean;
};

export function FeatureChip({ label, index, enabled }: FeatureChipProps) {
  const delay = enabled ? 0.35 + index * 0.18 : 0;

  return (
    <motion.span
      animate={
        enabled
          ? { opacity: 1, x: 0, borderColor: colors.accentSoft, color: colors.paper }
          : { opacity: 0.35, x: 6, borderColor: colors.line, color: colors.muted }
      }
      transition={{ delay, duration: 0.35 }}
      className="flex items-center gap-2 rounded-lg border px-3 py-2 text-xs"
    >
      <motion.span
        className="size-1.5 rounded-full"
        animate={{ backgroundColor: enabled ? colors.accent : colors.line }}
        transition={{ delay }}
      />
      {label}
    </motion.span>
  );
}

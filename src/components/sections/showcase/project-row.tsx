"use client";

import { motion } from "framer-motion";
import { Tag } from "@/components/ui/tag";
import type { Project } from "@/content/types";
import { padIndex } from "@/lib/format";
import { SPRING_SNAPPY } from "@/lib/motion";
import { cn } from "@/lib/utils";

type ProjectRowProps = {
  project: Project;
  index: number;
  active: boolean;
  explored: boolean;
  markerId: string;
  onPreview: () => void;
  onOpen: () => void;
};

export function ProjectRow({ project, index, active, explored, markerId, onPreview, onOpen }: ProjectRowProps) {
  return (
    <li className="border-b border-line">
      <button
        type="button"
        onMouseEnter={onPreview}
        onFocus={onPreview}
        onClick={onOpen}
        className="group relative flex w-full items-baseline gap-4 py-4 text-left outline-none md:py-5"
      >
        {active && (
          <motion.span
            layoutId={markerId}
            transition={SPRING_SNAPPY}
            className="absolute top-0 left-0 hidden h-full w-0.5 bg-select shadow-[0_0_12px_rgba(34,211,238,0.6)] md:block"
          />
        )}
        <span
          className={cn(
            "w-6 shrink-0 font-mono text-xs tabular-nums transition-colors md:pl-3",
            active ? "text-select" : "text-muted",
          )}
        >
          {padIndex(index)}
        </span>
        <span className="min-w-0 flex-1 md:pl-2">
          <span className="flex items-center gap-2">
            <span
              className={cn(
                "text-xl font-medium tracking-tight transition-colors md:text-2xl",
                active ? "text-select" : explored ? "text-muted" : "text-paper/70",
                !active && "group-hover:text-paper group-focus-visible:text-paper",
              )}
            >
              {project.name}
            </span>
            {explored && <Tag tone="accent">POC</Tag>}
          </span>
          <span className="mt-1 block text-sm text-muted">{project.result}</span>
        </span>
        <span className="text-muted md:hidden" aria-hidden>
          →
        </span>
      </button>
    </li>
  );
}

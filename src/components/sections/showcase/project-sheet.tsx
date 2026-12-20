"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useLenis } from "lenis/react";
import { useEffect } from "react";
import type { Project } from "@/content/types";
import { SPRING_SHEET } from "@/lib/motion";
import { ProjectDetail } from "./project-detail";

type ProjectSheetProps = {
  project?: Project;
  explored: boolean;
  onClose: () => void;
};

export function ProjectSheet({ project, explored, onClose }: ProjectSheetProps) {
  const lenis = useLenis();

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    lenis?.stop();
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      lenis?.start();
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, lenis, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={project.name}
          data-lenis-prevent
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "100%" }}
          transition={SPRING_SHEET}
          className="fixed inset-0 z-[60] overflow-y-auto bg-ink p-4 md:hidden"
        >
          <button
            type="button"
            onClick={onClose}
            className="mb-4 ml-auto block rounded-full border border-line px-4 py-2 font-mono text-xs text-muted"
          >
            Close
          </button>
          <ProjectDetail project={project} explored={explored} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

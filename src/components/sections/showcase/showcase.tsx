"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useCallback, useState } from "react";
import { SectionHeader } from "@/components/ui/section-header";
import type { Project, ShowcaseCopy } from "@/content/types";
import { isMobileViewport } from "@/lib/breakpoints";
import { BLUR_IN, EASE_OUT } from "@/lib/motion";
import { ProjectDetail } from "./project-detail";
import { ProjectRow } from "./project-row";
import { ProjectSheet } from "./project-sheet";

type ShowcaseProps = {
  copy: ShowcaseCopy;
  items: Project[];
  variant?: "shipped" | "explored";
};

export function Showcase({ copy, items, variant = "shipped" }: ShowcaseProps) {
  const [activeId, setActiveId] = useState(items[0].id);
  const [sheetId, setSheetId] = useState<string | null>(null);

  const explored = variant === "explored";
  const active = items.find((item) => item.id === activeId) ?? items[0];
  const sheetProject = items.find((item) => item.id === sheetId);

  const closeSheet = useCallback(() => setSheetId(null), []);

  const openProject = (id: string) => {
    setActiveId(id);
    if (isMobileViewport()) setSheetId(id);
  };

  return (
    <section className="relative mx-auto max-w-6xl px-6 py-12 md:py-16">
      <SectionHeader copy={copy} />

      <div className="mt-12 grid gap-10 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:gap-14">
        <ol className="border-t border-line">
          {items.map((project, index) => (
            <ProjectRow
              key={project.id}
              project={project}
              index={index}
              active={project.id === active.id}
              explored={explored}
              markerId={`marker-${variant}`}
              onPreview={() => setActiveId(project.id)}
              onOpen={() => openProject(project.id)}
            />
          ))}
        </ol>

        <div className="hidden md:block">
          <div className="sticky top-20">
            <AnimatePresence mode="wait">
              <motion.div key={active.id} {...BLUR_IN} transition={{ duration: 0.3, ease: EASE_OUT }}>
                <ProjectDetail project={active} explored={explored} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      <ProjectSheet project={sheetProject} explored={explored} onClose={closeSheet} />
    </section>
  );
}

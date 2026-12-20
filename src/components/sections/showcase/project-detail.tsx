import { Tag } from "@/components/ui/tag";
import type { Project } from "@/content/types";
import { ProjectMedia } from "./project-media";

type ProjectDetailProps = {
  project: Project;
  explored: boolean;
};

export function ProjectDetail({ project, explored }: ProjectDetailProps) {
  return (
    <article className="rounded-3xl border border-line bg-panel/60 p-6 md:p-8">
      <div className="flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <Tag key={tag}>{tag}</Tag>
        ))}
      </div>

      <h3 className="mt-5 text-3xl font-semibold tracking-tight md:text-4xl">{project.name}</h3>

      {project.metric && (
        <div className="mt-5 flex items-baseline gap-3">
          <span className="text-5xl font-semibold tracking-tighter text-accent md:text-6xl">{project.metric.value}</span>
          <span className="font-serif text-xl text-paper/80">{project.metric.label}</span>
        </div>
      )}

      <ProjectMedia project={project} explored={explored} />
    </article>
  );
}

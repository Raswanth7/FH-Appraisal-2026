import { Device } from "@/components/devices/device";
import { ProjectVisual } from "@/components/visuals/project-visual";
import type { Project, Shot } from "@/content/types";
import { isPhoneShot } from "@/lib/assets";
import { ProjectStory } from "./project-story";

type ProjectMediaProps = {
  project: Project;
  explored: boolean;
};

export function ProjectMedia({ project, explored }: ProjectMediaProps) {
  const shots = project.shots ?? [];
  const phones = shots.filter(isPhoneShot);
  const browsers = shots.filter((shot) => !isPhoneShot(shot));
  const story = <ProjectStory story={project.story} explored={explored} />;

  if (project.visual) {
    return (
      <div className="mt-6 space-y-5">
        <ProjectVisual kind={project.visual} />
        {story}
      </div>
    );
  }

  if (!shots.length) return <div className="mt-6">{story}</div>;

  if (!browsers.length && phones.length === 1) {
    return (
      <div className="mt-6 grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] items-start gap-6">
        <Device shot={phones[0]} alt={project.name} className="max-w-[220px]" />
        {story}
      </div>
    );
  }

  if (browsers.length && phones.length) {
    return (
      <div className="mt-6 space-y-5">
        <div className="flex items-end gap-4">
          <div className="min-w-0 flex-1 space-y-4">
            <ShotList shots={browsers} alt={project.name} />
          </div>
          <ShotList shots={phones} alt={project.name} className="w-[clamp(90px,8.5vw,128px)]" />
        </div>
        {story}
      </div>
    );
  }

  if (browsers.length) {
    return (
      <div className="mt-6 space-y-6">
        <ShotList shots={browsers} alt={project.name} />
        {story}
      </div>
    );
  }

  return (
    <div className="mt-6 flex flex-col items-start gap-6 sm:flex-row">
      <div className="flex shrink-0 gap-3">
        <ShotList shots={phones} alt={project.name} className="w-[clamp(110px,10vw,150px)]" />
      </div>
      <div className="min-w-0 flex-1">{story}</div>
    </div>
  );
}

type ShotListProps = {
  shots: Shot[];
  alt: string;
  className?: string;
};

function ShotList({ shots, alt, className }: ShotListProps) {
  return shots.map((shot, index) => (
    <Device key={`${shot.src}-${index}`} shot={shot} alt={alt} className={className} />
  ));
}

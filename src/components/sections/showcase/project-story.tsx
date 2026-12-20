type ProjectStoryProps = {
  story: string;
  explored: boolean;
};

export function ProjectStory({ story, explored }: ProjectStoryProps) {
  return (
    <div>
      <p className="leading-relaxed text-paper/80">{story}</p>
      {explored && <p className="mt-4 font-mono text-xs text-muted">Proof of concept</p>}
    </div>
  );
}

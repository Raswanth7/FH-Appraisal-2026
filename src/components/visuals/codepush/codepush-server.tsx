import { NodeLabel } from "../node-label";

const RACKS = [0, 1, 2];

export function CodePushServer() {
  return (
    <div className="flex w-16 shrink-0 flex-col items-center gap-2">
      <div className="w-12 space-y-1 rounded-lg border border-line bg-panel p-1.5">
        {RACKS.map((rack) => (
          <div key={rack} className="flex h-2.5 items-center gap-1 rounded-sm bg-line/60 px-1">
            <span className="size-1 rounded-full bg-accent/80" />
            <span className="h-px flex-1 bg-muted/30" />
          </div>
        ))}
      </div>
      <NodeLabel>CodePush server</NodeLabel>
    </div>
  );
}

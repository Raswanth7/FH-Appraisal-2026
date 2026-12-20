import { Tick } from "@/components/ui/tick";
import { cn } from "@/lib/utils";

type FollowUpLineProps = {
  label: string;
  done: boolean;
};

export function FollowUpLine({ label, done }: FollowUpLineProps) {
  return (
    <div className={cn("flex items-center gap-2 px-2", done ? "text-paper/90" : "text-muted/50")}>
      <span className="w-3">{done ? "" : "›"}</span>
      <span className="flex-1">{label}</span>
      <Tick visible={done} />
    </div>
  );
}

import type { ShowcaseCopy } from "@/content/types";
import { AccentHeading } from "./accent-heading";
import { Eyebrow } from "./eyebrow";

type SectionHeaderProps = {
  copy: ShowcaseCopy;
};

export function SectionHeader({ copy }: SectionHeaderProps) {
  return (
    <header>
      <Eyebrow>{copy.eyebrow}</Eyebrow>
      <h2 className="mt-4 text-[clamp(2.25rem,5vw,4rem)] leading-[1] font-semibold tracking-tighter">
        <AccentHeading title={copy.title} />
      </h2>
      <p className="mt-4 max-w-xl text-muted">{copy.intro}</p>
    </header>
  );
}

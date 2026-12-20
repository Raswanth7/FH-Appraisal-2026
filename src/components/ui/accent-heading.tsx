import type { AccentText } from "@/content/types";

type AccentHeadingProps = {
  title: AccentText;
};

export function AccentHeading({ title }: AccentHeadingProps) {
  return (
    <>
      {title.text} <span className="font-serif font-semibold text-accent">{title.accent}</span>
    </>
  );
}

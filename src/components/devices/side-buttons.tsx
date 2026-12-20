import { cn } from "@/lib/utils";

export type SideButton = {
  side: "left" | "right";
  top: string;
  height: string;
};

export type SideButtonSize = {
  offset: string;
  width: string;
};

type SideButtonsProps = {
  buttons: SideButton[];
  size: SideButtonSize;
};

export function SideButtons({ buttons, size }: SideButtonsProps) {
  return buttons.map(({ side, top, height }) => (
    <span
      key={`${side}-${top}`}
      style={{ top, height, width: size.width, [side]: `-${size.offset}` }}
      className={cn("absolute bg-[#3a3a3e]", side === "left" ? "rounded-l-[1cqw]" : "rounded-r-[1cqw]")}
    />
  ));
}

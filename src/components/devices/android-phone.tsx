import type { ReactNode } from "react";
import { PhoneShell } from "./phone-shell";
import type { SideButton, SideButtonSize } from "./side-buttons";

type AndroidPhoneProps = {
  screen: ReactNode;
  className?: string;
};

const BUTTONS: SideButton[] = [
  { side: "right", top: "19%", height: "6%" },
  { side: "right", top: "28%", height: "12%" },
];

const BUTTON_SIZE: SideButtonSize = { offset: "1cqw", width: "1.3cqw" };

export function AndroidPhone({ screen, className }: AndroidPhoneProps) {
  return (
    <PhoneShell
      buttons={BUTTONS}
      buttonSize={BUTTON_SIZE}
      className={className}
      frameClassName="rounded-[11cqw] from-[#4a4a4f] via-[#26262a] to-[#3d3d42] p-[0.9cqw]"
      bezelClassName="rounded-[10cqw] p-[2.4cqw]"
      screenClassName="rounded-[8cqw] bg-black"
    >
      {screen}
      <span className="absolute top-[3.2cqw] left-1/2 z-10 size-[4.2cqw] -translate-x-1/2 rounded-full bg-black ring-[0.6cqw] ring-[#111]" />
      <span className="absolute bottom-[1.8cqw] left-1/2 z-10 h-[1.1cqw] w-[30cqw] -translate-x-1/2 rounded-full bg-white/60" />
    </PhoneShell>
  );
}

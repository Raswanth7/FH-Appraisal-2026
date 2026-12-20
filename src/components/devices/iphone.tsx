import type { ReactNode } from "react";
import type { Shot } from "@/content/types";
import { cn } from "@/lib/utils";
import { IosStatusBar } from "./ios-status-bar";
import { PhoneShell } from "./phone-shell";
import type { SideButton, SideButtonSize } from "./side-buttons";
import { ShotMedia } from "./shot-media";

type IPhoneProps = {
  alt: string;
  shot?: Shot;
  screen?: ReactNode;
  className?: string;
};

const BUTTONS: SideButton[] = [
  { side: "left", top: "17%", height: "4%" },
  { side: "left", top: "24%", height: "7.5%" },
  { side: "left", top: "33%", height: "7.5%" },
  { side: "right", top: "27%", height: "11%" },
];

const BUTTON_SIZE: SideButtonSize = { offset: "1.1cqw", width: "1.4cqw" };

export function IPhone({ alt, shot, screen, className }: IPhoneProps) {
  const statusBar = screen ? "none" : (shot?.statusBar ?? "light");
  const dark = Boolean(screen) || statusBar === "dark";

  return (
    <PhoneShell
      buttons={BUTTONS}
      buttonSize={BUTTON_SIZE}
      className={className}
      frameClassName="rounded-[16cqw] from-[#5b5b60] via-[#2c2c30] to-[#4a4a4f] p-[1.1cqw]"
      bezelClassName="rounded-[15cqw] p-[3.4cqw]"
      screenClassName={cn("flex flex-col rounded-[11.8cqw]", dark ? "bg-black" : "bg-white")}
    >
      {screen ?? (
        <>
          {statusBar !== "none" && <IosStatusBar dark={dark} />}
          {shot && (
            <div className="relative min-h-0 flex-1">
              <ShotMedia shot={shot} alt={alt} />
            </div>
          )}
          <span className="absolute top-[2.6cqw] left-1/2 z-10 h-[8.6cqw] w-[30cqw] -translate-x-1/2 rounded-full bg-black" />
        </>
      )}
      <span
        className={cn(
          "absolute bottom-[1.8cqw] left-1/2 z-10 h-[1.3cqw] w-[36cqw] -translate-x-1/2 rounded-full",
          dark ? "bg-white/70" : "bg-black/80",
        )}
      />
    </PhoneShell>
  );
}

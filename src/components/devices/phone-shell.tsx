import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { SideButtons, type SideButton, type SideButtonSize } from "./side-buttons";

type PhoneShellProps = {
  buttons: SideButton[];
  buttonSize: SideButtonSize;
  frameClassName: string;
  bezelClassName: string;
  screenClassName: string;
  className?: string;
  children: ReactNode;
};

export function PhoneShell({
  buttons,
  buttonSize,
  frameClassName,
  bezelClassName,
  screenClassName,
  className,
  children,
}: PhoneShellProps) {
  return (
    <div className={cn("@container relative aspect-[1/2.07] w-full shrink-0", className)}>
      <SideButtons buttons={buttons} size={buttonSize} />
      <div
        className={cn(
          "absolute inset-0 bg-gradient-to-br shadow-[0_30px_60px_-20px_rgba(0,0,0,0.8)]",
          frameClassName,
        )}
      >
        <div className={cn("size-full bg-black", bezelClassName)}>
          <div className={cn("relative size-full overflow-hidden", screenClassName)}>{children}</div>
        </div>
      </div>
    </div>
  );
}

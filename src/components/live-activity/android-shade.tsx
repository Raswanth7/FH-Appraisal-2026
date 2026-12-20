import { cn } from "@/lib/utils";
import { AndroidNotification } from "./android-notification";
import type { OrderStep } from "./order-steps";

type AndroidShadeProps = {
  step: OrderStep;
  stepIndex: number;
  timer: string;
};

const QUICK_SETTINGS = ["Wi-Fi", "Bluetooth", "Do not disturb", "Flashlight"];

export function AndroidShade({ step, stepIndex, timer }: AndroidShadeProps) {
  return (
    <div className="absolute inset-0 bg-[#101014] px-4 text-white">
      <div className="flex items-center justify-between px-3 pt-4 text-[14px] font-medium">
        <span>9:41</span>
        <span className="text-[11px] tracking-widest">▲ ●●●</span>
      </div>

      <div className="mt-8 px-3">
        <p className="text-[56px] leading-none font-light tracking-tight">9:41</p>
        <p className="mt-1 text-sm text-white/60">Sat, 20 Dec</p>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-2">
        {QUICK_SETTINGS.map((setting, index) => (
          <span
            key={setting}
            className={cn(
              "rounded-full px-4 py-3 text-[13px] font-medium",
              index === 0 ? "bg-[#e9dcc8] text-[#2a1d1f]" : "bg-white/10 text-white/80",
            )}
          >
            {setting}
          </span>
        ))}
      </div>

      <p className="mt-6 mb-2 px-3 text-[12px] font-medium text-white/50">Ongoing</p>
      <AndroidNotification step={step} stepIndex={stepIndex} timer={timer} />
    </div>
  );
}

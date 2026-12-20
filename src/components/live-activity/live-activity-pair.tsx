"use client";

import type { ReactNode } from "react";
import { AndroidPhone } from "@/components/devices/android-phone";
import { DeviceCanvas } from "@/components/devices/device-canvas";
import { IPhone } from "@/components/devices/iphone";
import { Eyebrow } from "@/components/ui/eyebrow";
import { usePlayInView } from "@/hooks/use-play-in-view";
import { AndroidShade } from "./android-shade";
import { DynamicIsland } from "./dynamic-island";
import { IosLockScreen } from "./ios-lock-screen";
import { useOrderUpdates } from "./use-order-updates";

export function LiveActivityPair() {
  const { ref, inView, reduceMotion } = usePlayInView();
  const update = useOrderUpdates({ inView, reduceMotion });

  return (
    <div ref={ref} className="mx-auto grid max-w-[420px] grid-cols-2 gap-5">
      <PlatformFigure caption="iOS · APNs">
        <IPhone
          alt="iPhone with the Foodhub Live Activity"
          screen={
            <DeviceCanvas>
              <IosLockScreen />
              <DynamicIsland {...update} />
            </DeviceCanvas>
          }
        />
      </PlatformFigure>

      <PlatformFigure caption="Android · Firebase">
        <AndroidPhone
          screen={
            <DeviceCanvas>
              <AndroidShade {...update} />
            </DeviceCanvas>
          }
        />
      </PlatformFigure>
    </div>
  );
}

type PlatformFigureProps = {
  caption: string;
  children: ReactNode;
};

function PlatformFigure({ caption, children }: PlatformFigureProps) {
  return (
    <figure className="space-y-3">
      {children}
      <figcaption>
        <Eyebrow size="sm" className="text-center">
          {caption}
        </Eyebrow>
      </figcaption>
    </figure>
  );
}

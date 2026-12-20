import type { Shot } from "@/content/types";
import { isPhoneShot } from "@/lib/assets";
import { BrowserWindow } from "./browser-window";
import { IPhone } from "./iphone";

type DeviceProps = {
  shot: Shot;
  alt: string;
  className?: string;
};

export function Device({ shot, alt, className }: DeviceProps) {
  if (isPhoneShot(shot)) return <IPhone shot={shot} alt={alt} className={className} />;
  return <BrowserWindow shot={shot} alt={alt} className={className} />;
}

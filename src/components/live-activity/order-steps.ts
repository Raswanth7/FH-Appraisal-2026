import { brandAsset } from "@/lib/assets";

export type OrderStep = {
  icon: string;
  short: string;
  title: string;
  message: string;
  pin?: string;
};

export const ORDER_STEPS: OrderStep[] = [
  { icon: brandAsset("status/placed.svg"), short: "Placed", title: "Order placed", message: "Sent to the restaurant" },
  { icon: brandAsset("status/cooking.svg"), short: "Preparing", title: "Preparing", message: "The kitchen is on it" },
  {
    icon: brandAsset("status/delivery.svg"),
    short: "On the way",
    title: "On the way",
    message: "Share this PIN with your driver",
    pin: "4827",
  },
  { icon: brandAsset("status/collection.svg"), short: "Delivered", title: "Delivered", message: "Enjoy your meal" },
];

export const COMPACT_MS = 1100;

export const EXPANDED_MS = 2800;

export const ORDER_TIMELINE = ORDER_STEPS.flatMap(() => [COMPACT_MS, EXPANDED_MS]);

export const DELIVERY_ETA_SECONDS = 18 * 60;

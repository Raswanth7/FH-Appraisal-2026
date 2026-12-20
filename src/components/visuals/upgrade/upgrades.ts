export type PackageUpgrade = {
  name: string;
  prefix: string;
  lead: string;
  value: number;
  suffix: string;
};

export const PACKAGE_UPGRADES: PackageUpgrade[] = [
  { name: "react-native", prefix: '"', lead: "0.", value: 86, suffix: '.3"' },
  { name: "expo", prefix: '"~', lead: "", value: 57, suffix: '.0.0"' },
  { name: "@react-navigation/native", prefix: '"^', lead: "", value: 7, suffix: '.x"' },
  { name: "react", prefix: '"', lead: "", value: 19, suffix: '.2.3"' },
];

export const FOLLOW_UPS = ["Native projects regenerated", "Dependency audit passed"];

export const UPGRADE_STEPS = PACKAGE_UPGRADES.length + FOLLOW_UPS.length;

export const UPGRADE_TIMING = { startDelay: 500, stepDelay: 650, hold: 2600 };

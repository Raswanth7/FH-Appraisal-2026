export type ShotFrame = "phone" | "browser";

export type StatusBarStyle = "light" | "dark" | "none";

export type Shot = {
  src: string;
  poster?: string;
  frame?: ShotFrame;
  statusBar?: StatusBarStyle;
};

export type Metric = {
  value: string;
  label: string;
};

export type VisualKind = "live-activity" | "codepush" | "new-arch" | "rn-upgrade";

export type Project = {
  id: string;
  name: string;
  result: string;
  story: string;
  tags: string[];
  metric?: Metric;
  shots?: Shot[];
  visual?: VisualKind;
};

export type AccentText = {
  text: string;
  accent: string;
};

export type ShowcaseCopy = {
  eyebrow: string;
  title: AccentText;
  intro: string;
};

export type Stat = {
  value: number;
  label: string;
  cycle?: string[];
};

export type ProfileLink = {
  label: string;
  href: string;
};

export type Profile = {
  name: string;
  role: string;
  period: string;
  tagline: string[];
  links: ProfileLink[];
};

export type Closing = {
  line: string;
  shifts: string;
};

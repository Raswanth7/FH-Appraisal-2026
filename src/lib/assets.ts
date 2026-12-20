import type { Shot } from "@/content/types";

const VIDEO_PATTERN = /\.(mp4|webm|mov)$/i;

export function asset(path: string) {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
}

export function projectMedia(project: string, file: string) {
  return `/projects/${project}/${file}`;
}

export function brandAsset(file: string) {
  return `/brand/foodhub/${file}`;
}

export function isVideo(src: string) {
  return VIDEO_PATTERN.test(src);
}

export function isPhoneShot(shot: Shot) {
  return shot.frame !== "browser";
}

export function stillImage(shot: Shot) {
  return shot.poster ?? (isVideo(shot.src) ? undefined : shot.src);
}

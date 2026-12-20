import { pocs, projects } from "@/content";
import { isPhoneShot, stillImage } from "@/lib/assets";

export type GalleryTile = {
  key: string;
  src: string;
};

const COLUMN_COUNT = 4;
const MIN_TILES = 5;

const screens = [...projects, ...pocs]
  .flatMap((project) => project.shots ?? [])
  .filter(isPhoneShot)
  .map(stillImage)
  .filter((src): src is string => Boolean(src));

export const galleryColumns: GalleryTile[][] = Array.from({ length: COLUMN_COUNT }, (_, column) =>
  Array.from({ length: Math.max(MIN_TILES, screens.length) }, (_, row) => ({
    key: `${column}-${row}`,
    src: screens[(column * 2 + row) % screens.length],
  })),
);

// The figures that lie on a sheet, as a picture to put under the ink.

import { Content } from "../ui/content.tsx";
import styles from "./figure-picture.module.css";
import { paperPicture, type PaperPicture } from "./paper-picture.tsx";

/** Places are in sheet units, where a figure has its foot at 0 and its left edge at 0. */
export type FigurePicture = PaperPicture & { left: number; top: number };

/** The padding of `.figures`, which the picture has around the figures. */
export const FIGURE_MARGIN = 32;

export async function figurePicture(html: string): Promise<FigurePicture | undefined> {
  if (!html) return undefined;

  const picture = await paperPicture(() => (
    <div class={styles.figures}>
      <Content html={html} />
    </div>
  ));
  return { ...picture, left: -FIGURE_MARGIN, top: FIGURE_MARGIN - picture.height };
}

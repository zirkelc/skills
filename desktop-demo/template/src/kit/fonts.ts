import { loadFont } from '@remotion/fonts';
import { staticFile } from 'remotion';

/**
 * Loads the brand font once for all compositions. Remotion waits for the font before it renders a frame, so no
 * frame shows the fallback font. Put the file into `public/` and set its name here, or leave the list empty.
 */
const files: Array<{ file: string; weight: string }> = [];

let loaded = false;
export const loadFonts = () => {
  if (loaded) return;
  loaded = true;
  for (const { file, weight } of files) loadFont({ family: 'Brand', url: staticFile(file), weight });
};

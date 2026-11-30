import { Easing, interpolate, spring } from 'remotion';

// The brand of the app and the colors of the mock desktop. Change these first for a new app.
export const colors = {
  wallTop: '#2350A0',
  wallMid: '#163877',
  wallBottom: '#0A1C45',
  brand: '#FFB547',
  ink: '#0A1C45',
  paper: '#F2F7FF',
  ok: '#34C759',
  miss: '#FF453A',
  accent: '#0A84FF',
  menu: 'rgba(28, 28, 30, 0.96)',
  menuLine: 'rgba(255, 255, 255, 0.10)',
};

export const fonts = {
  ui: '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Helvetica Neue", sans-serif',
  mono: 'ui-monospace, "SF Mono", Menlo, monospace',
  // The brand font, if `loadFonts` loads one. The fallbacks keep the text readable if the file is missing.
  brand: '"Brand", ui-monospace, "SF Mono", Menlo, monospace',
};

export type Rect = { x: number; y: number; w: number; h: number };
export type Point = { x: number; y: number };

export const rect = (x: number, y: number, w: number, h: number): Rect => ({ x, y, w, h });

// Linear blend of two rectangles, for t from 0 to 1.
export const mixRect = (a: Rect, b: Rect, t: number): Rect => ({
  x: a.x + (b.x - a.x) * t,
  y: a.y + (b.y - a.y) * t,
  w: a.w + (b.w - a.w) * t,
  h: a.h + (b.h - a.h) * t,
});

// A rectangle of the given size, centered in an area.
export const centerRect = (w: number, h: number, area: Rect): Rect => ({
  x: Math.round(area.x + (area.w - w) / 2),
  y: Math.round(area.y + (area.h - h) / 2),
  w,
  h,
});

// The largest rectangle with the ratio w:h that fits into a box, centered.
export const fitRatio = (ratioW: number, ratioH: number, box: Rect): Rect => {
  const scale = Math.min(box.w / ratioW, box.h / ratioH);
  return centerRect(Math.round(ratioW * scale), Math.round(ratioH * scale), box);
};

/**
 * A spring progress from 0 to 1 that starts at the frame `start`. The default spring has no overshoot, which
 * looks like a window that macOS moves. Use `bouncy` for a playful move.
 */
export const springAt = (frame: number, fps: number, start: number, opts?: { bouncy?: boolean; durationInFrames?: number }) =>
  spring({
    frame: frame - start,
    fps,
    durationInFrames: opts?.durationInFrames,
    config: opts?.bouncy ? { damping: 12, stiffness: 140, mass: 0.8 } : { damping: 200, stiffness: 120, mass: 1 },
  });

// An eased progress from 0 to 1 between two frames.
export const ease = (frame: number, from: number, to: number, easing = Easing.bezier(0.33, 0, 0.2, 1)) =>
  interpolate(frame, [from, to], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing });

// Fades in at `from` and out at `to`, each over `length` frames.
export const fadeInOut = (frame: number, from: number, to: number, length = 8) =>
  interpolate(frame, [from, from + length, to - length, to], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

/**
 * The part of a text that is typed at a frame. About 8 characters per second reads well in a launch video;
 * real typing (13 or more) is too fast for a viewer to follow.
 */
export const typed = (text: string, frame: number, start: number, fps: number, cps = 8) =>
  text.slice(0, Math.max(0, Math.floor(((frame - start) / fps) * cps)));

// "1920 × 1080 px" with the multiplication sign, not the letter x.
export const sizeLabel = (w: number, h: number, unit = 'px') => `${w} × ${h} ${unit}`;

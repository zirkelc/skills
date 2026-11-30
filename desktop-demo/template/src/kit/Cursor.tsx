import React from 'react';
import { Easing, interpolate } from 'remotion';

// A point of a cursor path: the cursor is at (x, y) at frame f. `click` presses the button at this point.
export type CursorKey = { f: number; x: number; y: number; click?: boolean };

/**
 * The position of the cursor at a frame. It moves between the keys with an ease in and out, as a hand moves a
 * mouse, and stays at the last key.
 */
export const cursorAt = (keys: Array<CursorKey>, frame: number) => {
  if (frame <= keys[0].f) return { x: keys[0].x, y: keys[0].y };
  for (let i = 1; i < keys.length; i++) {
    const a = keys[i - 1];
    const b = keys[i];
    if (frame <= b.f) {
      const t = interpolate(frame, [a.f, b.f], [0, 1], { easing: Easing.bezier(0.45, 0, 0.2, 1) });
      return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t };
    }
  }
  const last = keys[keys.length - 1];
  return { x: last.x, y: last.y };
};

// The frames of all clicks in a cursor path.
export const clicksOf = (keys: Array<CursorKey>) => keys.filter((k) => k.click).map((k) => k.f);

/**
 * The macOS arrow cursor with its tip at (x, y). At a click it gets a little smaller and shows a ring, so that a
 * viewer sees the click without sound. `grab` draws a closed hand, for a drag.
 */
export const Cursor: React.FC<{ keys: Array<CursorKey>; frame: number; scale?: number; grab?: boolean }> = ({ keys, frame, scale = 1.35, grab }) => {
  const { x, y } = cursorAt(keys, frame);
  const click = clicksOf(keys).find((f) => frame >= f && frame < f + 14);
  const press = click === undefined ? 0 : interpolate(frame - click, [0, 3, 8], [0, 1, 0], { extrapolateRight: 'clamp' });
  const ring = click === undefined ? 0 : (frame - click) / 14;
  return (
    <>
      {click !== undefined && (
        <div
          style={{
            position: 'absolute',
            left: x - 22 - ring * 14,
            top: y - 22 - ring * 14,
            width: 44 + ring * 28,
            height: 44 + ring * 28,
            borderRadius: '50%',
            border: '3px solid rgba(255,255,255,0.9)',
            opacity: 1 - ring,
            boxShadow: '0 0 12px rgba(0,0,0,0.3)',
          }}
        />
      )}
      <svg
        width={24 * scale}
        height={34 * scale}
        viewBox="0 0 24 34"
        style={{
          position: 'absolute',
          left: x - 2 * scale,
          top: y - 1 * scale,
          transform: `scale(${1 - press * 0.12})`,
          transformOrigin: '2px 1px',
          filter: 'drop-shadow(0 2px 3px rgba(0,0,0,0.45))',
        }}
      >
        {grab ? (
          <path d="M5 14 Q5 10 8 10 L8 8 Q8 5 11 5 Q13 5 13.5 7 Q16 6 17 8.5 Q19.5 8 20 11 L20 20 Q20 27 13 27 Q8 27 6 22 Z" fill="white" stroke="black" strokeWidth="1.6" />
        ) : (
          <path d="M2 1.5 L2 26 L8 20.5 L12 30 L16.5 28 L12.5 18.8 L20.5 18.8 Z" fill="black" stroke="white" strokeWidth="2" strokeLinejoin="round" />
        )}
      </svg>
    </>
  );
};

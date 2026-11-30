import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  app,
  Badge,
  Caption,
  colors,
  Cursor,
  CursorKey,
  Desktop,
  DROP_ROW,
  DropMenu,
  dropMenuLeft,
  ease,
  EndCard,
  fadeInOut,
  fonts,
  FrameOutline,
  KeyCap,
  MENU_BAR_HEIGHT,
  rect,
  Rect,
  springAt,
  statusItemX,
  typed,
  Window,
} from '../kit';

/**
 * A short example that uses each part of the kit: the cursor opens the app's menu bar item and picks the first
 * item, an outline shows where the new window comes, the window opens, text is typed with a large callout, the
 * return key saves, a badge confirms it, and the end card follows.
 */
export const config = { width: 1920, height: 1080, fps: 30, durationInFrames: 270 };

// The timeline in frames. Name each beat, so that a change of timing is one edit.
const T = {
  openMenu: 12,
  pointItem: 30,
  click: 50,
  typeFrom: 78,
  enter: 160,
  badgeOut: 205,
  endIn: 210,
};

const TEXT = 'Ship the launch video';
const MENU_WIDTH = 380;
const ITEM = { x: statusItemX(config.width), y: MENU_BAR_HEIGHT / 2 };
// The center of the first row: the menu top, its padding and half a row.
const ROW = { x: dropMenuLeft(ITEM.x, MENU_WIDTH, config.width) + 110, y: MENU_BAR_HEIGHT + 6 + 1 + 6 + DROP_ROW / 2 };
const NOTE: Rect = rect(360, 200, 900, 560);

const cursor: Array<CursorKey> = [
  { f: 0, x: 1100, y: 640 },
  { f: T.openMenu, x: ITEM.x, y: ITEM.y, click: true },
  { f: T.pointItem, x: ROW.x, y: ROW.y },
  { f: T.click, x: ROW.x, y: ROW.y, click: true },
  // The cursor leaves the window, so that it does not cover the text.
  { f: T.click + 24, x: 1500, y: 700 },
];

export const Video: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const menuOpen = frame >= T.openMenu && frame < T.click + 4;
  const open = springAt(frame, fps, T.click + 4);
  const text = typed(TEXT, frame, T.typeFrom, fps);
  const press = interpolate(frame, [T.enter, T.enter + 3, T.enter + 8], [0, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const saved = frame >= T.enter;

  return (
    <AbsoluteFill>
      <Desktop appName={frame >= T.click ? 'Notes' : 'Finder'} statusItemOpen={menuOpen}>
        {frame >= T.click && (
          <Window frame={NOTE} title="New Note" outline={saved ? colors.ok : undefined} style={{ opacity: open, transform: `scale(${0.92 + 0.08 * open})` }}>
            <div style={{ padding: 40, fontFamily: fonts.ui, fontSize: 44, fontWeight: 600, color: '#1c1c1e' }}>
              {text}
              {!saved && <span style={{ opacity: Math.floor(frame / 15) % 2 ? 0 : 1 }}>|</span>}
            </div>
          </Window>
        )}
        {frame >= T.pointItem && frame < T.click + 4 && <FrameOutline frame={NOTE} label="New note" />}
        <Caption text="Notes from the menu bar." sub="One click, then type." at={{ x: 1860, y: 880 }} align="right" opacity={1 - ease(frame, T.typeFrom - 10, T.typeFrom)} />
        <Caption text={`“${text}”`} sub="Type, then press return." at={{ x: 810, y: 820 }} align="center" opacity={fadeInOut(frame, T.typeFrom, T.badgeOut)} />
        <KeyCap label="return ⏎" at={{ x: 1400, y: 660 }} pressed={press} opacity={fadeInOut(frame, T.enter - 25, T.enter + 30)} />
        <Badge title="Saved" detail="1 note" at={{ x: NOTE.x + NOTE.w / 2, y: NOTE.y + NOTE.h / 2 + 60 }} opacity={fadeInOut(frame, T.enter + 4, T.badgeOut)} />
        <DropMenu anchorX={ITEM.x} width={MENU_WIDTH} rows={app.menu} highlight={frame >= T.pointItem ? 0 : undefined} open={menuOpen ? ease(frame, T.openMenu, T.openMenu + 6) : 0} />
        <Cursor keys={cursor} frame={frame} />
      </Desktop>
      <EndCard name={app.name} tagline={app.tagline} cta="★ Star on GitHub" link={app.link} opacity={ease(frame, T.endIn, T.endIn + 12)} />
    </AbsoluteFill>
  );
};

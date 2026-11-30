import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { MENU_BAR_HEIGHT } from './Desktop';
import { colors, fonts, Rect } from './theme';

/**
 * A large caption that carries the story without sound. Keep it short (at most about 8 words per line) and large:
 * at 1920 px, 44 px text is about 14 px on a phone that shows the video 600 px wide.
 */
export const Caption: React.FC<{ text: React.ReactNode; sub?: React.ReactNode; at: { x: number; y: number }; align?: 'left' | 'center' | 'right'; color?: string; opacity?: number }> = ({
  text,
  sub,
  at,
  align = 'left',
  color = colors.paper,
  opacity = 1,
}) => (
  <div
    style={{
      position: 'absolute',
      left: at.x,
      top: at.y,
      // `at` is the left edge, the center or the right edge of the text.
      transform: align === 'center' ? 'translateX(-50%)' : align === 'right' ? 'translateX(-100%)' : undefined,
      textAlign: align,
      opacity,
      fontFamily: fonts.ui,
      color,
      textShadow: '0 4px 24px rgba(0,0,0,0.45)',
    }}
  >
    <div style={{ fontSize: 52, fontWeight: 800, lineHeight: 1.1, letterSpacing: -0.5, whiteSpace: 'nowrap' }}>{text}</div>
    {sub && <div style={{ fontSize: 30, fontWeight: 500, marginTop: 12, opacity: 0.85, whiteSpace: 'nowrap' }}>{sub}</div>}
  </div>
);

// A badge in a window or on a frame after a change, for example a name and the new size. Large enough for a phone.
export const Badge: React.FC<{ title: string; detail?: string; at: { x: number; y: number }; color?: string; opacity?: number }> = ({
  title,
  detail,
  at,
  color = colors.brand,
  opacity = 1,
}) => (
  <div
    style={{
      position: 'absolute',
      left: at.x,
      top: at.y,
      transform: 'translate(-50%, -50%)',
      opacity,
      background: color,
      color: colors.ink,
      borderRadius: 14,
      padding: '12px 22px',
      boxShadow: '0 12px 32px rgba(0,0,0,0.35)',
      textAlign: 'center',
      whiteSpace: 'nowrap',
    }}
  >
    <div style={{ fontFamily: fonts.ui, fontSize: 26, fontWeight: 700 }}>{title}</div>
    {detail && <div style={{ fontFamily: fonts.mono, fontSize: 34, fontWeight: 800, marginTop: 2 }}>{detail}</div>}
  </div>
);

// A key cap, for example "return ⏎", that goes down when `pressed` is 1.
export const KeyCap: React.FC<{ label: string; at: { x: number; y: number }; pressed?: number; opacity?: number }> = ({ label, at, pressed = 0, opacity = 1 }) => (
  <div
    style={{
      position: 'absolute',
      left: at.x,
      top: at.y + pressed * 4,
      transform: 'translateX(-50%)',
      opacity,
      padding: '10px 22px',
      borderRadius: 12,
      background: 'linear-gradient(#fafafa, #dcdce0)',
      boxShadow: `0 ${6 - pressed * 4}px 0 #8e8e93, 0 10px 24px rgba(0,0,0,0.35)`,
      fontFamily: fonts.ui,
      fontSize: 28,
      fontWeight: 600,
      color: '#1c1c1e',
      whiteSpace: 'nowrap',
    }}
  >
    {label}
  </div>
);

/**
 * The outline of a new frame before it applies, for example the preview of a resize. `from` draws the current frame
 * dashed, so the viewer sees the change.
 */
export const FrameOutline: React.FC<{ frame: Rect; label?: string; from?: Rect; color?: string; opacity?: number }> = ({ frame, label, from, color = colors.brand, opacity = 1 }) => (
  <AbsoluteFill style={{ opacity, pointerEvents: 'none' }}>
    {from && (
      <div style={{ position: 'absolute', left: from.x, top: from.y, width: from.w, height: from.h, border: '2px dashed rgba(255,255,255,0.55)', borderRadius: 14 }} />
    )}
    <div
      style={{
        position: 'absolute',
        left: frame.x,
        top: frame.y,
        width: frame.w,
        height: frame.h,
        border: `3px solid ${color}`,
        borderRadius: 14,
        background: `${color}29`,
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'center',
        paddingTop: 56,
        boxSizing: 'border-box',
      }}
    >
      {label && (
        <div style={{ background: color, color: colors.ink, fontFamily: fonts.mono, fontWeight: 800, fontSize: 24, padding: '6px 14px', borderRadius: 8 }}>{label}</div>
      )}
    </div>
  </AbsoluteFill>
);

export type MenuRow = { label: string; detail?: string; separatorBefore?: boolean };

// The left edge of a menu of the given width under a menu bar item: below the item, but never past the screen edge.
export const dropMenuLeft = (anchorX: number, width: number, screenWidth: number) => Math.min(anchorX - 24, screenWidth - width - 12);

/**
 * A generic dropdown menu under a menu bar item. Replace it with a mock of the app's real menu, built from
 * screenshots of the app, when the app has its own menu or popover. Each row is `DROP_ROW` high.
 */
export const DROP_ROW = 42;
export const DropMenu: React.FC<{ anchorX: number; rows: Array<MenuRow>; highlight?: number; open?: number; width?: number; screenWidth?: number }> = ({
  anchorX,
  rows,
  highlight,
  open = 1,
  width = 380,
  screenWidth = 1920,
}) => {
  if (open <= 0) return null;
  const left = dropMenuLeft(anchorX, width, screenWidth);
  return (
    <div
      style={{
        position: 'absolute',
        left,
        top: MENU_BAR_HEIGHT + 6,
        width,
        opacity: open,
        transform: `scale(${0.96 + 0.04 * open})`,
        transformOrigin: `${anchorX - left}px 0`,
        background: colors.menu,
        border: `1px solid ${colors.menuLine}`,
        borderRadius: 12,
        padding: 6,
        boxShadow: '0 24px 60px rgba(0,0,0,0.5)',
        fontFamily: fonts.ui,
        color: 'white',
      }}
    >
      {rows.map((row, i) => (
        <React.Fragment key={row.label}>
          {row.separatorBefore && <div style={{ height: 1, background: colors.menuLine, margin: '6px 8px' }} />}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              height: DROP_ROW,
              boxSizing: 'border-box',
              padding: '0 14px',
              borderRadius: 7,
              fontSize: 20,
              background: i === highlight ? colors.accent : 'transparent',
            }}
          >
            <span>{row.label}</span>
            {row.detail && <span style={{ fontFamily: fonts.mono, opacity: 0.75 }}>{row.detail}</span>}
          </div>
        </React.Fragment>
      ))}
    </div>
  );
};

/**
 * The end card: icon, name, one tagline, one call to action and the link. Keep it short (about 2.5 s) and the
 * link large, because a phone shows it small.
 */
export const EndCard: React.FC<{ name: string; tagline: string; cta?: string; link: string; icon?: string; opacity?: number }> = ({
  name,
  tagline,
  cta,
  link,
  icon = 'app-icon.svg',
  opacity = 1,
}) => (
  <AbsoluteFill
    style={{
      opacity,
      background: `radial-gradient(120% 90% at 50% 20%, ${colors.wallTop} 0%, ${colors.wallBottom} 100%)`,
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: fonts.ui,
      color: colors.paper,
      textAlign: 'center',
      gap: 26,
    }}
  >
    <Img src={staticFile(icon)} style={{ width: 160, height: 160 }} />
    <div style={{ fontFamily: fonts.brand, fontSize: 96, fontWeight: 800 }}>{name}</div>
    <div style={{ fontSize: 46, fontWeight: 600, maxWidth: 1400 }}>{tagline}</div>
    {cta && <div style={{ fontSize: 40, fontWeight: 700, color: colors.brand }}>{cta}</div>}
    <div style={{ fontFamily: fonts.mono, fontSize: 40, fontWeight: 700 }}>{link}</div>
  </AbsoluteFill>
);

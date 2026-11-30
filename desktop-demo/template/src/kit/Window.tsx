import React from 'react';
import { fonts, Rect } from './theme';

export const TITLE_BAR = 40;

type WindowProps = {
  frame: Rect;
  title?: string;
  // Dark chrome for an app with a dark look.
  dark?: boolean;
  // A window that is not in front has grey traffic lights.
  active?: boolean;
  // Content of the title bar after the traffic lights, for example tabs or a toolbar. Replaces the title.
  toolbar?: React.ReactNode;
  // The color of the border, for example green when the window has the target size.
  outline?: string;
  background?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
};

/**
 * A macOS window with a title bar and traffic lights at an absolute frame in the composition. The content area is
 * the frame minus the title bar, so a layout inside can react to the size (see `contentSize`).
 */
export const Window: React.FC<WindowProps> = ({ frame, title, dark, active = true, toolbar, outline, background, style, children }) => {
  const bar = dark ? '#1f1f22' : '#ececee';
  const text = dark ? 'rgba(255,255,255,0.85)' : 'rgba(0,0,0,0.78)';
  return (
    <div
      style={{
        position: 'absolute',
        left: frame.x,
        top: frame.y,
        width: frame.w,
        height: frame.h,
        borderRadius: 14,
        overflow: 'hidden',
        background: background ?? (dark ? '#111113' : '#fbfbfd'),
        boxShadow: `0 24px 60px rgba(0,0,0,0.45), 0 0 0 ${outline ? 3 : 1}px ${outline ?? (dark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.18)')}`,
        fontFamily: fonts.ui,
        ...style,
      }}
    >
      <div
        style={{
          height: TITLE_BAR,
          background: bar,
          display: 'flex',
          alignItems: 'center',
          padding: '0 16px',
          gap: 9,
          borderBottom: `1px solid ${dark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)'}`,
          position: 'relative',
        }}
      >
        {(['#FF5F57', '#FEBC2E', '#28C840'] as const).map((c) => (
          <div key={c} style={{ width: 13, height: 13, borderRadius: 7, background: active ? c : dark ? '#4a4a4e' : '#cfcfd3' }} />
        ))}
        {toolbar ? (
          <div style={{ flex: 1, marginLeft: 12, display: 'flex', alignItems: 'center', minWidth: 0 }}>{toolbar}</div>
        ) : (
          <div
            style={{
              position: 'absolute',
              left: 90,
              right: 90,
              textAlign: 'center',
              fontSize: 15,
              fontWeight: 600,
              color: text,
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            {title}
          </div>
        )}
      </div>
      <div style={{ position: 'absolute', top: TITLE_BAR, left: 0, right: 0, bottom: 0, overflow: 'hidden' }}>{children}</div>
    </div>
  );
};

// The size of the content area of a window with the given frame.
export const contentSize = (frame: Rect) => ({ w: frame.w, h: frame.h - TITLE_BAR });

// The window frame whose content area is the given rectangle.
export const frameAround = (content: Rect): Rect => ({ x: content.x, y: content.y - TITLE_BAR, w: content.w, h: content.h + TITLE_BAR });

import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { colors, fonts } from './theme';

export const MENU_BAR_HEIGHT = 38;
export const DOCK_SIZE = 62;

export type DockApp = { label: string; from: string; to: string; glyph?: string; running?: boolean; image?: string };

// Generic app icons for the Dock: color tiles with a symbol, not the icons of real apps.
export const defaultDockApps: Array<DockApp> = [
  { label: 'Finder', from: '#5AC8FA', to: '#0A84FF', glyph: '☺', running: true },
  { label: 'Browser', from: '#64D2FF', to: '#0060DF', glyph: '◎', running: true },
  { label: 'Messages', from: '#5EE07A', to: '#28B446', glyph: '✉' },
  { label: 'Photos', from: '#FFD60A', to: '#FF6B6B', glyph: '✿' },
  { label: 'Notes', from: '#FFF3B0', to: '#FFD60A', glyph: '✎' },
  { label: 'Video', from: '#FF6B8B', to: '#C2185B', glyph: '▶' },
  { label: 'Settings', from: '#C7C7CC', to: '#636366', glyph: '⚙' },
];

/**
 * The x of the center of the app's menu bar item. The item has a fixed place, not a place from the flex layout,
 * so that a cursor path can point at it exactly.
 */
export const statusItemX = (width: number) => width - 300;

type DesktopProps = {
  // The bold name of the front app in the menu bar. Change it when another window comes to the front.
  appName?: string;
  menus?: Array<string>;
  clock?: string;
  // The menu bar symbol of the app. Null hides it, for an app that has no menu bar item.
  statusItem?: string | null;
  // Shows the highlight behind the menu bar item, as while its menu is open.
  statusItemOpen?: boolean;
  dock?: 'bottom' | 'right' | 'none';
  dockApps?: Array<DockApp>;
  wallpaper?: React.CSSProperties['background'];
  children?: React.ReactNode;
};

/**
 * A mock macOS desktop that fills the composition: wallpaper, menu bar and Dock. Windows go into `children` and
 * use the coordinates of the composition. The Dock and the menu bar draw above the windows, as on a real Mac.
 */
export const Desktop: React.FC<DesktopProps> = ({
  appName = 'Finder',
  menus = ['File', 'Edit', 'View', 'Window', 'Help'],
  clock = 'Tue 24 Nov  9:41',
  statusItem = 'status-item.svg',
  statusItemOpen = false,
  dock = 'bottom',
  dockApps = defaultDockApps,
  wallpaper = `radial-gradient(120% 90% at 20% 10%, ${colors.wallTop} 0%, ${colors.wallMid} 45%, ${colors.wallBottom} 100%)`,
  children,
}) => (
  <AbsoluteFill style={{ background: wallpaper, fontFamily: fonts.ui, overflow: 'hidden' }}>
    {children}
    {dock !== 'none' && <Dock apps={dockApps} side={dock} />}
    <MenuBar appName={appName} menus={menus} clock={clock} statusItem={statusItem} open={statusItemOpen} />
  </AbsoluteFill>
);

const MenuBar: React.FC<{ appName: string; menus: Array<string>; clock: string; statusItem: string | null; open: boolean }> = ({
  appName,
  menus,
  clock,
  statusItem,
  open,
}) => (
  <AbsoluteFill style={{ height: MENU_BAR_HEIGHT, bottom: 'auto' }}>
    <div
      style={{
        position: 'absolute',
        inset: 0,
        background: 'rgba(0, 0, 0, 0.22)',
        backdropFilter: 'blur(20px)',
        display: 'flex',
        alignItems: 'center',
        padding: '0 18px',
        color: 'white',
        fontSize: 16,
        fontWeight: 500,
        gap: 26,
      }}
    >
      <span style={{ fontSize: 19, marginRight: 2 }}>{''}</span>
      <span style={{ fontWeight: 700 }}>{appName}</span>
      {menus.map((m) => (
        <span key={m}>{m}</span>
      ))}
      <div style={{ flex: 1 }} />
      <Glyph d="M3 9.5a9 9 0 0 1 14 0M5.5 12a5.5 5.5 0 0 1 9 0M8 14.5a2 2 0 0 1 4 0" />
      <Battery />
      <Glyph d="M4 6h8M4 10h12M4 14h6" />
      <span style={{ fontVariantNumeric: 'tabular-nums' }}>{clock}</span>
    </div>
    {statusItem && (
      <div
        style={{
          position: 'absolute',
          left: `calc(100% - 300px - 20px)`,
          top: 5,
          width: 40,
          height: 28,
          borderRadius: 8,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: open ? 'rgba(255,255,255,0.24)' : 'transparent',
        }}
      >
        <Img src={staticFile(statusItem)} style={{ width: 21, height: 21, filter: 'invert(1)' }} />
      </div>
    )}
  </AbsoluteFill>
);

const Glyph: React.FC<{ d: string }> = ({ d }) => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round">
    <path d={d} />
  </svg>
);

const Battery: React.FC = () => (
  <svg width="30" height="16" viewBox="0 0 30 16" fill="none">
    <rect x="1" y="1.5" width="25" height="13" rx="4" stroke="white" strokeOpacity="0.6" strokeWidth="1.5" />
    <rect x="3.5" y="4" width="17" height="8" rx="2" fill="white" />
    <rect x="27.5" y="5.5" width="2" height="5" rx="1" fill="white" fillOpacity="0.6" />
  </svg>
);

const Dock: React.FC<{ apps: Array<DockApp>; side: 'bottom' | 'right' }> = ({ apps, side }) => {
  const gap = 10;
  const pad = 10;
  const length = apps.length * (DOCK_SIZE + gap) - gap + 2 * pad;
  const vertical = side === 'right';
  return (
    <div
      style={{
        position: 'absolute',
        ...(vertical
          ? { right: 10, top: `calc(50% - ${length / 2}px + ${MENU_BAR_HEIGHT / 2}px)`, width: DOCK_SIZE + 2 * pad, height: length }
          : { bottom: 10, left: `calc(50% - ${length / 2}px)`, height: DOCK_SIZE + 2 * pad, width: length }),
        borderRadius: 26,
        background: 'rgba(30, 32, 40, 0.42)',
        border: '1px solid rgba(255,255,255,0.18)',
        backdropFilter: 'blur(24px)',
        display: 'flex',
        flexDirection: vertical ? 'column' : 'row',
        padding: pad,
        gap,
      }}
    >
      {apps.map((app) => (
        <div key={app.label} style={{ position: 'relative', width: DOCK_SIZE, height: DOCK_SIZE }}>
          {app.image ? (
            <Img src={staticFile(app.image)} style={{ width: DOCK_SIZE, height: DOCK_SIZE }} />
          ) : (
            <div
              style={{
                width: DOCK_SIZE,
                height: DOCK_SIZE,
                borderRadius: 15,
                background: `linear-gradient(160deg, ${app.from}, ${app.to})`,
                boxShadow: '0 2px 6px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.35)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontSize: 30,
              }}
            >
              {app.glyph}
            </div>
          )}
          {app.running && (
            <div
              style={{
                position: 'absolute',
                width: 5,
                height: 5,
                borderRadius: 3,
                background: 'rgba(255,255,255,0.8)',
                ...(vertical ? { left: -8, top: DOCK_SIZE / 2 - 2.5 } : { bottom: -8, left: DOCK_SIZE / 2 - 2.5 }),
              }}
            />
          )}
        </div>
      ))}
    </div>
  );
};

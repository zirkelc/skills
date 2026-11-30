# Real recording on macOS

Record the real app when the user wants real footage, for example a README demo of the main flow, or a hero image. It runs on the user's Mac, so agree on the time and the screen first: the recording moves the mouse and needs a screen that the user does not work on.

## Tools

`scripts/macos/build.sh <dir>` compiles four small helpers:

| Tool | Use |
| --- | --- |
| `record <out.mov> <seconds> <display-index> <bundle-id>...` | Records one display with only the windows of the given apps (ScreenCaptureKit, HEVC, 60 fps, full pixel scale). |
| `drive` | Plays mouse and key steps from stdin (`move x y s`, `drag x y s`, `click`, `wait s`, `key <code> [shift\|cmd]`), with eased moves. |
| `statusitem <bundle-id> frame\|press` | The frame of the app's menu bar item, or an Accessibility press on it. |
| `winid <owner> [title]` | The window ids of an app, for `screencapture -x -o -l <id>`. |

The terminal (or the process that runs the tools) needs the Screen Recording and the Accessibility permission. Ask the user to grant them. Never reset or change other permission entries.

## Set the scene

- **A clean desktop.** Put a backdrop under all windows: a borderless window at the desktop icon level with the wallpaper, plus a mock menu bar at the main menu level and a mock Dock at the Dock level, all with `ignoresMouseEvents`. The bar and the Dock are separate windows above the app windows, as on a real Mac, so that an overlay of the app (for example a dimmed area) does not cover them. Draw the mock menus after the real Apple menu and the real app name, which still show through.
- **The menu bar item.** On a MacBook, the notch can hide the app's item. Move it with the defaults key `NSStatusItem Preferred Position <autosave name>` of the app (for example `Item-0`), start the app again, and delete the key after the recording. Or have the backdrop draw the app's symbol where the item is, with a highlight while the app's menu is open.
- **A demo window.** Use a small demo app or a document with demo content, not the user's real windows. Start it at a size clearly different from the targets, so that each change is easy to see.
- **A reset script** that puts the scene into its start state (closes overlays, opens a new demo window at a fixed frame, sets the app's settings), and a **scene script** that plays the steps. Then a new take is two commands.
- **Debug hooks of the app.** If the app has launch arguments or environment variables that open a state (a menu, a pane, a sheet), use them in place of clicks.

## Rules for input

- **Do not click on the user's screen while they work.** Synthetic clicks land in whatever window is under the pointer, also in the user's browser. Use a screen the user does not use, or ask the user to step away. If a click went wrong, tell the user what it hit.
- **Prefer Accessibility actions** (press, select) on the app's own elements over mouse clicks. On recent macOS, Control Center owns the menu bar items, and a synthetic click does not open them: use `statusitem <bundle-id> press`.
- **Set the key flags on every key event.** Without explicit flags, a Command flag from an earlier event can stay, and the next keys go nowhere.
- **Wait for the UI.** An Accessibility press on a button fails when its popover is not open yet. Wait a short time, or check with a capture.
- **Give the focus back.** After you launch or activate an app, activate the app the user worked in again.
- **Dialogs of other apps** (for example a browser permission prompt) can take the focus during a take. Do not answer them for the user. Move them to another screen if they block the take, and tell the user.

## Capture

- Exclude, do not include: a ScreenCaptureKit filter that includes only some apps makes macOS draw a "window being shared" badge over the traffic lights. Exclude all other apps from the display (`record` does this).
- The purple recording indicator shows in the real menu bar. A mock menu bar over it, or a crop, removes it from the video. A still made with `screencapture -l` does not have it.
- Window sizes on macOS are whole points. On a Retina screen, a size with an odd pixel count (for example a ratio result of 1013 px) is not possible, and the app under test can report that it did not get the exact size. Choose demo sizes that give whole points.
- Check the take with `scripts/sheet.sh` before you show it.

## Output

- Convert the `.mov` to H.264 MP4 with `+faststart` (`ffmpeg -i in.mov -c:v libx264 -crf 20 -pix_fmt yuv420p -movflags +faststart out.mp4`). An MP4 is much smaller and sharper than a GIF of the same take.
- GitHub plays a video in a README only from its own upload: drag the MP4 into the README editor or an issue on github.com, and use the URL it gives. A link to a file in the repo shows no player. The upload makes a commit on github.com, so push the local changes first, or pull after.
- A README image of the app looks real with the same backdrop: the mock menu bar and Dock around the app's window.

---
name: desktop-demo
description: Make launch videos, teasers and demo videos of a desktop app (mostly macOS), as a mock desktop animated in Remotion (React) or as a real screen recording. Covers the concepts, a reusable kit (wallpaper, menu bar, Dock, windows, cursor, captions, end card), timing and readability rules for a muted phone feed, frame checks, an independent review, and a review page where the user picks versions. Use this skill whenever the user wants a launch video, a product or feature video, a teaser, a social video, a README video or a hero image of a desktop or menu bar app, or wants to change or redo such a video, even if they do not name Remotion.
argument-hint: "[app] [purpose: launch | teaser | readme] [format 16:9 | 1:1 | 9:16] [length] [inspiration <url>] [in <path>]"
---

# Desktop demo

A video of a desktop app that explains the app in a few seconds, without sound, to a viewer who scrolls a feed on a phone. The default is a **mock**: a fake macOS desktop drawn in React with [Remotion](https://www.remotion.dev), with windows and an app UI that look close to the real app. A mock is exact, repeatable, free of personal data and easy to change after feedback. Record the real app only when the user wants real footage (see [Real recording](#real-recording)).

The goal is not one video but a project that the next agent can change and render again: a kit of shared parts, one file per video, and a review page that keeps the user's decisions.

## Arguments

All are optional free text. Take the default for anything not given, and say which defaults you took.

- **App** (default: the app of the current project): its name, what it does, its brand (colors, font, icon), and screenshots of its real UI.
- **Purpose** (default: a launch post on X): `launch` (main video, about 25 to 30 s), `teaser` (about 15 s, loops), `readme` (a short demo of the main flow, MP4 or GIF).
- **Format** (default: 16:9 at 1920 × 1080 for the main video, 1:1 at 1080 × 1080 for a teaser). 9:16 for Reels and TikTok.
- **Inspiration** (default: none): a video URL or file to learn the structure from.
- **Location** (default: `design/launch/` in the project, if `design/` is ignored by git, else a folder the user names). Do not commit videos or the Remotion project unless the user asks.

## Workflow

1. **Collect the facts** about the app (see [Truth](#truth)): what it does, its main action, the other ways to use it, its real names and values, and what it cannot do. Take screenshots of the real UI into `public/ref/`. Capture only the app's own windows: `scripts/macos/winid <app name>` lists their ids, then `screencapture -x -o -l <id> <file>.png`. Never capture the user's screen.
2. **Study an inspiration, only if the user gives one.** Download it, make contact sheets (`scripts/sheet.sh <video> <sheet.png> 1 8`), and write its structure with time codes and why it works. Do not copy its content. Without an inspiration, do not ask for one: the concept agent researches what works in the step after.
3. **Write concepts.** Give a sub-agent the brief in [`references/briefs.md`](references/briefs.md#concepts): about 6 concepts in different tones, each with a hook, a length, a format and a beat sheet. The user's own idea is always one of them, done as well as possible. Pick 3 or 4 to build and say why.
4. **Set up the kit.** `scripts/new-project.sh <folder>` copies [`template/`](template/) and installs it. Then make it the app's kit (see [The kit](#the-kit)): brand colors and font, the icon, the menu bar symbol, and a mock of the app's own UI built from the reference screenshots. Write a short `KitDemo` that uses every part, and check it with stills.
5. **Build the videos in parallel.** One sub-agent per concept, with the build brief in [`references/briefs.md`](references/briefs.md#build). Each agent owns one file `src/videos/<Id>.tsx` and one folder `src/videos/<Id>/`, and does not change the kit, `Root.tsx` or other videos. Register all ids in `Root.tsx` before the agents start.
6. **Check every render** (see [Check](#check)) before the user sees it.
7. **Show the videos on a review page** (see [Review page](#review-page)) with your proposal (main video, teaser, which to drop) and the known weak points. Let the user pick and rate on the page.
8. **Get an independent review** of the chosen video by a sub-agent with the review brief in [`references/briefs.md`](references/briefs.md#review). Do not give it your opinion. Sort its findings into the ones you agree with and the ones that are the user's decision, and ask.
9. **Apply changes as a new version** (a new composition id, for example `<Id>2`), render it, and put it next to the old one on the page. Never write over a version the user has not seen replaced.
10. **Deliver:** the final MP4 paths, a poster frame, and open the folder in Finder (`open -R <file>`). If the user posts it, offer to draft the post text (the `x-post` skill), with the same tagline as the video.

## Story and timing

These are general rules for a short video of any desktop app, seen in a feed. Each one has its reason, so that you can judge a case that the rule does not cover.

- **The first second decides.** A viewer in a feed decides in about one second whether to watch. So something must move at once, and the viewer must see what causes it (a click, a key, a drag). A change with no visible cause reads as a random animation, not as a product.
- **Name the product and its promise on screen.** A viewer can see a teaser or a reply without the main post. A short line such as "<AppName> · <what it does, in a few words>" that stays on screen lets every viewer know what they look at. Without it, the product is clear only at the end card, after most viewers left.
- **Show the core value early.** Most viewers leave in the first 10 to 15 s. Put the main action and each other important way to use the app into that time. Story, setup and extras come after it.
- **Short wins.** A main video of about 25 to 30 s and a teaser of about 15 s work on X. A first cut is almost always too long. Cut rest time before you cut content: a viewer forgives a fast cut, but not a wait.
- **Rest about 1 s after each change**, enough to see the result. Show steps that repeat the same idea as a fast montage.
- **Typed input must be slow and large.** Real typing speed is too fast to read in a video, and text in a field is too small. Type at about 8 characters per second, show the typed text again in a large callout, keep the result about 1 s before the confirm key, and show the key as a key cap.
- **Design for a muted phone.** X shows a 1920 px video about 600 px wide or less, with the sound off. Text under about 40 px at 1920 px cannot be read there. Put each message into one large caption or badge, and remove small status text, toasts and lists. A click needs a visual sign (a ring), because there is no click sound.
- **Make each change large and different.** A small change is not visible on a phone, and two steps that look the same feel like a repeat. Start from a state that is clearly different from the result, and give the steps of a sequence different looks.
- **The content must be believable.** Windows show content that fits the story (a photo app shows photos, an editor shows code), and the content reacts the way a real app would (it reflows, it updates), not only scales. Changes between layouts cross-fade with no empty frame between them.
- **Nothing hides what the viewer must read.** The cursor rests next to a label, not on it. Labels do not sit on top of text of the same color. Nothing goes past the screen edge.
- **Small details give a mock away.** The menu bar shows the name of the front app, and it changes when another app comes to the front. Rulers and scales show round numbers. The UI uses the wording of the real app.
- **The message is the user's problem and its result.** Show what the viewer gets, not how the app does it or a detail that only the maker cares about. Ask whether a viewer can mistake the app for another kind of product because of the scenes you chose, and label the action of the app at each step if so. Use one tagline in all videos, the end cards and the post.
- **A short end card with one action.** Icon, name, the tagline, one call to action, and the link in large type, for about 2.5 s. Make a second version when the purpose differs (for example "Launching tomorrow" before the launch and "Star on GitHub" on the day). Ask the user before you add a claim such as "free" or "open source".
- **Sound is optional.** The video must work muted. Music or a beat comes last. A video cut to a fixed beat (for example 120 BPM, a step every 15 frames at 30 fps) still feels like a rhythm without the track.
- **A loop must not jump.** For a video that loops, the last frame equals the first frame. Fade the end card over a scene that is back in its first state.

## Truth

A mock can show anything, so it is easy to show what the app cannot do. A viewer who installs the app then finds that the video was wrong. These rules keep the mock true:

- **Take the facts from the app.** Names, values, options and wording come from the app's source code or its real UI, not from memory. Put them into one kit file that all videos import, so that no video invents its own.
- **Show only what the app does today.** If the story needs a feature or a value that the app does not have, do not fake it with something that looks close. Find a real way to show it, or ask the user: adding it to the app is a product decision, and changing the story is a video decision.
- **Show the real behavior, also when it is less nice.** Do not show a success state that the app would not show in that situation, and do not add a step that the real flow does not need. A wrong step teaches the viewer a wrong way to use the app.
- **Compute the numbers.** Every number on screen comes from the app's real rules, so that it matches what the app would show.
- **Compare the mock with the real UI.** Keep the screenshots of the app in `public/ref/`, and check that layout, colors and wording stay close to them.
- **People and brands.** Use a real name only with permission (for example the user's own name on their own posts) and made-up names for everyone else. No real faces or footage. Prefer the names of other products as text. A drawn copy of another brand's logo is still its trademark: tell the user to check its brand rules before posting.

## The kit

`template/src/kit/` (copied by `new-project.sh`):

| File | Parts |
| --- | --- |
| `theme.ts` | `colors` and `fonts` (change these first), `Rect`, `rect`, `mixRect`, `centerRect`, `fitRatio`, `springAt` (no overshoot by default, `bouncy` for play), `ease`, `fadeInOut`, `typed` (8 cps), `sizeLabel` |
| `facts.ts` | `app`: the real names, values and wording that the videos show (see [Truth](#truth)) |
| `fonts.ts` | `loadFonts()`: loads the brand font from `public/` with `@remotion/fonts`, so no frame shows a fallback font |
| `Desktop.tsx` | `Desktop` (wallpaper, menu bar with the front app name, the app's status item, clock, Dock at the bottom, right or none), `statusItemX(width)`, `MENU_BAR_HEIGHT` |
| `Window.tsx` | `Window` (title bar, traffic lights, dark mode, inactive state, outline color), `contentSize`, `frameAround`, `TITLE_BAR` |
| `Cursor.tsx` | `Cursor` (arrow or closed hand, click ring), `CursorKey` paths, `cursorAt`, `clicksOf` |
| `Overlays.tsx` | `Caption`, `Badge`, `KeyCap`, `FrameOutline`, `DropMenu` (generic, replace with the app's own menu), `EndCard` |

`src/videos/Demo.tsx` is a working example. Rules for the code:

- **Fixed geometry for every target of the cursor.** Put menu items, rows and tiles at computed positions (constants and small functions such as `tileCenter(i)`), not where a flex layout happens to put them. Then the cursor path can point at them exactly. Check the positions in stills.
- **A timeline of named frames** at the top of each video (`const T = { openMenu: 14, click: 58, ... }`), or a `timeline.ts` in the video's folder. A change of timing is then one edit.
- **One scale for real sizes.** When the video shows objects with real sizes (windows, images, screens), use one factor of composition pixels per real pixel for the whole video, so that the sizes compare truly. If you fit each one to the screen in place of that, tell the user.
- **Variants** (another end card, another text) are a second composition file that renders the same `Video` with other props.
- **Other formats.** The kit is drawn for 1920 × 1080. For 1:1 or 9:16, scale a container around the desktop, and make text larger, because the video shows smaller in a feed.
- **The app's own UI** goes into the kit as one component (for example `Menu<AppName>.tsx`) with props for each state (open progress, selected item, typed text, result), so that all videos show the same UI.

## Check

Never show a render you did not look at.

- **Stills while you build:** `scripts/stills.sh <Id> out/<Id>-check.png 0 30 90 ...` renders frames and puts them on one sheet. Read it with the Read tool.
- **Render:** `pnpm exec remotion render src/index.ts <Id> out/<Id>.mp4 --concurrency=4` (3 when several agents render at the same time). Do not hide the output with `--log=error`: a failed render can then keep the old file and look like a success.
- **Confirm the new file:** `scripts/check.sh out/<Id>.mp4 <durationInFrames>` checks the frame count, the size and the codec.
- **Contact sheet of the final video:** `scripts/sheet.sh out/<Id>.mp4 out/<Id>-sheet.png 1 8` (one frame per second), and `... 4 8 <start> <end>` to look closely at a scene change. Look for cut-off text, elements past the screen edge, overlaps, flashes between scenes, a cursor on a label, and text too small for a phone.
- **Type-check:** `pnpm exec tsc -p .`.
- pnpm can report that it blocked the build script of esbuild. That is harmless for Remotion.

## Review page

Show the videos on an artifact page, as the user's rules for visual work ask:

- **Embed the videos.** A page viewer often cannot load local files by relative path. Make small copies with `scripts/preview.sh <video> <page-dir>/previews <poster-second>` (H.264, CRF 27, 1280 px wide or 720 px for square), write `<video src="previews/X.mp4" poster="previews/X-poster.jpg" controls>` in a template, and build the page with `python3 -I scripts/build-page.py page.template.html page.html`. Keep the full-quality files in `out/` and name that folder on the page.
- **Static HTML for content.** Some viewers run no JavaScript. Write videos, texts and the picks table into the HTML. Use JavaScript only to add saving (localStorage) and live counters.
- **One page per task, newest section first.** Each round adds a section with the changes, and old and new versions side by side.
- **Picks the user can set on the page:** use of each video (main, teaser, not used), a rating, and notes.
- When the user says they are done, read the picks from the page. If the viewer could not save, ask in the chat.

## Real recording

Record the real app when the user wants real footage, for example a README demo of the main flow. It is slower to change, and it runs on the user's Mac. Read [`references/real-recording.md`](references/real-recording.md) first: it has the capture setup, the rules for input on the user's machine, and the pitfalls. `scripts/macos/build.sh <dir>` compiles the helpers it uses (record, drive, statusitem, winid).

## Privacy and the user's machine

- A video is published. Use demo data only: no real files, names, accounts, paths or windows of the user, unless the user asks for them.
- Capture only the windows of the app under test and of the mock, never the full screen with the user's other apps.
- Do not click or type on the user's screen while they work. If a step needs input, ask first, or use the Accessibility API on the app's own elements. After you launch an app, give the focus back to the app the user worked in.
- Remotion is free for individuals and companies of up to 3 people. Larger companies need a company license: tell the user if that can apply.

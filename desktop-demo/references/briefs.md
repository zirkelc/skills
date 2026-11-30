# Sub-agent briefs

Three briefs for the steps that run best in a fresh agent. Fill in the parts in angle brackets. Each brief must stand alone: the agent knows only what is in it.

## Concepts

```
You write concepts for a launch video of a small <platform> app. Write in short, simple sentences. Do not use the em dash character.

## The app: <name>
<What it does, in 4 to 6 sentences: the main action, the other ways to use it, its real names and values, who uses it, what makes it different. Brand: colors, font, icon.>

## The inspiration
<If there is one: its length, format, structure with time codes, and why it works. Otherwise leave this part out.>

## The idea of the owner
<The user's idea in their words.> The video does not need to show the real app in real time. Mockups that look close to it are fine. It is more important to explain the concept.

## Your task
1. Research briefly what makes short launch videos of <platform> and developer tools work on <X, LinkedIn, ...> (the first seconds, the length, sound or no sound, loops). Keep only facts that change the concepts.
2. Write 6 distinct concepts of 15 to 45 s. One must be the owner's idea, done as well as possible. The others differ in tone (satisfying, funny, story, meta, fast cut).
3. For each: a title, a one-line hook, the length, the format (16:9, 1:1 or 9:16, and why), a beat sheet with time codes (what is on the screen, which mock windows, what the cursor and the app do), the end card text, and why it can work. Mark the 3 you recommend for production and say why.
4. Each concept must be buildable as a mockup animation in React (Remotion), with no real footage, real people or real logos.

Reply with the concepts only, in Markdown, at most about 1,500 words. Do not create files.
```

## Build

```
You build one <launch video | teaser> for the app <name> as a Remotion (React) composition, render it to MP4, and check it frame by frame.

## Project
- Remotion project: <path> (pnpm; packages are installed; do not add packages).
- Shared kit in src/kit: read all files first. <List the kit parts and their main props, including the app's own UI component.>
- src/videos/KitDemo.tsx is a short working example that uses every kit part. Study it.
- Screenshots of the real app are in public/ref. Look at them with the Read tool; the mockups must stay close to them.
- Your file: src/videos/<Id>.tsx. It exports `config` ({ width, height, fps, durationInFrames }) and `Video`. Root.tsx already registers it. You may add files only under src/videos/<Id>/. Do not change src/kit, Root.tsx or other videos: other agents work on them at the same time. If the kit lacks something, build it in your folder.
<If the canvas is not 1920 × 1080: the kit is drawn for 1920 × 1080; scale or adapt parts in your folder.>

## The app (facts; show only these)
<What the app does and shows, the real names and values to use (from the facts file of the kit), and what it cannot do.>

## Your concept: "<title>" (<length>, <width × height>, <fps> fps)
Hook: <one line>. Beats:
<the beat sheet with time codes>

## Rules
- No real logos, faces or footage.
- It must work with no sound. No voice.
- Hook: something moves in the first second, caused by a visible click.
- Readable on a phone: X shows the video about 600 px wide. Text at least about 40 px at 1920 px. One large badge or caption per change, no small status text.
- Typing at about 8 characters per second, with a large callout of the typed text.
- At most about 1 s of rest after each change.
- The cursor never covers a label. Elements stay inside the screen.
- Comments in simple English; `//` for one line, `/** */` for several; no em dash characters.
- Type-check with `pnpm exec tsc -p .` (your files must be clean).
- Check your work: `<skill>/scripts/stills.sh <Id> out/<Id>-check.png <frames...>` and read the sheet. Fix what looks wrong, and iterate until it is good.
- Render: `pnpm exec remotion render src/index.ts <Id> out/<Id>.mp4 --concurrency=3` (do not hide the output). Confirm with `<skill>/scripts/check.sh out/<Id>.mp4 <durationInFrames>`. Then make a contact sheet with `<skill>/scripts/sheet.sh out/<Id>.mp4 out/<Id>-sheet.png 1 8` and check it.

## Report
The MP4 path and length, the sheet path, a short beat list of the final video, and what is not as good as you want, with the reason. Under 250 words.
```

## Review

Give the reviewer the video, the facts and the purpose. Do not give it your opinion of the video.

```
You are a critical reviewer of a product launch video. Give an independent, honest review. Do not edit any files.

## The product
<What it does, the ways to use it, and its goal, in 5 to 8 sentences.>

## The video
- File: <path> (<size>, <fps> fps, about <length> s, no sound). It is a mockup made with Remotion, not a recording of the real app.
- Source: <paths>. Read it only if you need exact timings or text.
- Its role: <main launch video for a post on X | teaser posted the day before | ...>.

## How to watch it
You cannot play video, so extract frames with ffmpeg:
- A contact sheet with one frame per second: `ffmpeg -v error -y -i <file> -vf "fps=1,scale=480:-1,tile=8x5" -frames:v 1 /tmp/review/sheet.png`
- Single frames at full size: `ffmpeg -v error -y -ss 12.5 -i <file> -frames:v 1 /tmp/review/f-12.5.png`
- 2 to 4 frames per second around each scene change, to judge motion and timing.
Write only into /tmp/review. Look at frames at full size to judge readability on a phone, where X shows the video about 600 px wide.

## What to judge
As a viewer who scrolls X on a phone with no sound, and as a marketer who wants shares:
1. The hook in the first 1 to 3 s: does it stop the scroll, and is the product idea clear at once?
2. The order of the scenes and examples: the best order to explain the concept and keep people watching? What can be cut or moved?
3. The length: right for the platform? Which seconds are weak or slow? Give a cut list with time stamps.
4. The examples: well chosen and correct (real sizes and values)? Anything important missing or not needed?
5. Clarity: can a viewer read the text at phone size, and understand each way to use the app?
6. The end: a clear call to action and message?
7. Errors: glitches, overlapping text, wrong values, anything that does not match how the product works as described above.

## Report
Simple English, short sentences, no em dashes, under 700 words:
- Verdict in 2 or 3 sentences: ready to post, and the biggest problem.
- A prioritized list: what to change, why, the time stamp, and "must" or "nice to have".
- A proposed scene order with the length of each scene, if different.
- What is correct and must stay.
Give the time stamps of the frames you base each finding on.
```

To review a second video with the same reviewer, send it a message with the new file and its role, and ask for the same method and report format. Add what is special about it (for example that it must loop, and how it works with the main video).

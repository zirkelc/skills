# Skills

My personal directory of skills, straight from my `.claude` directory.

## Install

Install one skill with the [skills CLI](https://github.com/vercel-labs/skills). Each skill below shows its own command:

```bash
npx skills add zirkelc/skills/<skill>
```

Or install all skills at once:

```bash
npx skills add zirkelc/skills
```

## Skills

Each skill is tagged with how it can be invoked:

- `invocable: auto` — Claude may trigger it from a matching request
- `invocable: slash-only` — runs only when you invoke it explicitly (e.g. `/handoff-doc`), because it carries `disable-model-invocation: true`.

### Git

- **commit** — Create a git commit with an auto-generated conventional commit message, then optionally push, sync the description of any PR already open for the branch, and report drift from the default branch.
  - `invocable: auto`
  ```bash
  npx skills add zirkelc/skills/commit
  ```
- **pr** — Create a GitHub Pull Request against the default base branch, or refresh the description of the branch's existing one, summarizing all changes on the current branch. Run it again after more commits to bring the description back in sync.
  - `invocable: auto`
  ```bash
  npx skills add zirkelc/skills/pr
  ```

### Review

- **second-opinion**: Get an independent second opinion on a proposed design, plan, implementation or decision from a fresh reviewer subagent, Fable at high effort by default (optional arguments `model` and `effort`). The reviewer does not see the conversation, so it is not anchored on the author's reasoning: the agent writes a brief with the proposal, the goal, the constraints, the rejected alternatives, the decided points and only the facts that the reviewer cannot find itself, but not its own verdict or its own observations of the code. The reviewer reads the code to verify each claim (also the behavior that the proposal removes and the callers that it can break), stays read-only, and returns a verdict, findings with a failure scenario, a severity, a confirmed or plausible status and a pre-existing label, one alternative and the open questions. The agent then checks each finding, marks it as fix, skip or reject, answers the reviewer's questions that the conversation already answers, and reports to the user in a fixed format. The agent is an author of the proposal, so it cannot reject a high or medium finding alone: a neutral verifier subagent must vote REFUTED first. Requires Claude Code v2.1.292 or later (for the per-invocation `effort`).
  - `invocable: auto`
  ```bash
  npx skills add zirkelc/skills/second-opinion
  ```

### Sessions

- **handoff-doc** — Hand off the current session to a fresh agent. Writes a self-contained markdown document (task, context, errors, reproduction, snippets, next steps) so a new agent can continue the work, often in another repo.
  - `invocable: slash-only`
  ```bash
  npx skills add zirkelc/skills/handoff-doc
  ```
- **orca-handoff** — Delegate a sub-task to a fresh agent session (the same agent as the current session by default, or another agent Orca knows such as Codex) in its own new [Orca](https://www.onorca.dev) worktree, so the current conversation stays on its main thread. Writes the whole brief into the spawned session's prompt, since nothing else travels, and reports back what it deliberately left out of scope so it does not go unowned. The spawned session ends with a fixed summary (assignment, findings, changes) as its last message, so its result is readable without scrolling through its history. Requires the Orca CLI.
  - `invocable: auto`
  ```bash
  npx skills add zirkelc/skills/orca-handoff
  ```
- **orca-move**: Move an existing [Orca](https://www.onorca.dev) worktree and its Claude Code session between this machine and a paired Orca server. The branch, the unpushed commits and the uncommitted changes go in a git bundle, so nothing is committed or pushed. The session transcript is copied and resumed on the target host, with a note to the agent that the host and the paths changed. The source worktree stays until the user approves its removal. Requires the Orca CLI and SSH to the paired server.
  - `invocable: auto`
  ```bash
  npx skills add zirkelc/skills/orca-move
  ```

### GitHub

- **issue** — Turn a finding that surfaced mid-session into a structured GitHub issue, then reference it from the code with a `TODO(#1234)` comment. Applies a bar so most TODOs stay TODOs, and never files without confirmation.
  - `invocable: auto`
  ```bash
  npx skills add zirkelc/skills/issue
  ```
- **track** — File a tracking issue for an upstream issue or PR in a dependency into a private `<owner>/issues` repo. The tracking issue records the requirement, the affected code, and a grep that returns no results after the workaround is removed. Creates the store on first use, including a daily workflow that checks each upstream link and sets a label when the state changes. The workflow never closes an issue, because an upstream fix and its adoption are two different events.
  - `invocable: auto`
  ```bash
  npx skills add zirkelc/skills/track
  ```
- **release-please** — Merge an open Release Please PR for a repo to cut a release, then monitor the release workflow and report the published version.
  - `invocable: slash-only`
  ```bash
  npx skills add zirkelc/skills/release-please
  ```
- **repo-logo** — Generate a logo and social banner for a GitHub repo, iterate on the design, then optionally add the logo to the README and set the banner as the repo's social preview.
  - `invocable: auto`
  ```bash
  npx skills add zirkelc/skills/repo-logo
  ```
- **repo-readme** — Write or rewrite the README for a TypeScript/npm library, following a fixed structure (centered header, Why?, Installation, Usage, Advanced, API, Types, License). Derives the Usage and API sections from the package's actual exports.
  - `invocable: auto`
  ```bash
  npx skills add zirkelc/skills/repo-readme
  ```

### Media

- **terminal-demo**: Record terminal demos with [vhs](https://github.com/charmbracelet/vhs) as an MP4, a GIF or PNG screenshots, for plain CLIs, full-screen TUIs and live Claude Code sessions with a plugin pane. Keeps the tapes, a launch script, a reset script and demo data in one folder, so the next recording is `./record.sh`. Checks every take with a contact sheet of its frames, and speeds up the wait for a model. Optional arguments: the demo location (a temp folder by default, a path, or `demo/` in the project), the theme (`graphite-dark` by default and `graphite-light` for the light version, `neutral`, `ghostty`, `terminal-app`, `terminal-app-pro`, or any [vhs theme](https://github.com/charmbracelet/vhs/blob/main/THEMES.md)), explicit colors, the font, a macOS window frame with a title, and light and dark versions for a README. Records samples of all themes to choose from. Requires vhs, ttyd, ffmpeg and python3, and Chrome for the window with a title.
  - `invocable: auto`
  ```bash
  npx skills add zirkelc/skills/terminal-demo
  ```

- **desktop-demo**: Make launch videos, teasers and README demos of a desktop app, mostly as a mock macOS desktop animated in [Remotion](https://www.remotion.dev): a starter kit with wallpaper, menu bar, Dock, windows, a cursor with clicks, captions, badges and an end card. Writes concepts and builds several videos in parallel with sub-agents, checks every render with stills, frame counts and contact sheets, gets an independent review, and shows the versions on a review page with embedded previews. Has the timing and readability rules for a muted phone feed, and helpers to record the real app on macOS with ScreenCaptureKit. Requires Node with pnpm and ffmpeg, and Xcode command line tools for the recording helpers.
  - `invocable: auto`
  ```bash
  npx skills add zirkelc/skills/desktop-demo
  ```

### Performance

- **autoresearch** moved to its own repository, with its history: [zirkelc/autoresearch-skill](https://github.com/zirkelc/autoresearch-skill). It runs a performance campaign on any repo as an autoresearch loop, and it outgrew a directory here: a method, two references, five templates and a working harness per runtime.
  ```bash
  npx skills add zirkelc/autoresearch-skill
  ```

### Scaffolding

- **create-claude-code-mod** — Build a new Claude Code mod. Loads the built-in `plugin-authoring` skill, uses the official mods as examples, and adds the engine, UI, test and release lessons learned from building real mods.
  - `invocable: slash-only`
  ```bash
  npx skills add zirkelc/skills/create-claude-code-mod
  ```
- **typescript-package** — Scaffold a new TypeScript package from the [template-single-typescript](https://github.com/zirkelc/template-single-typescript) template.
  - `invocable: auto`
  ```bash
  npx skills add zirkelc/skills/typescript-package
  ```
- **vscode-extension** — Scaffold a new VS Code extension from the [template-vscode-extension](https://github.com/zirkelc/template-vscode-extension) template.
  - `invocable: auto`
  ```bash
  npx skills add zirkelc/skills/vscode-extension
  ```


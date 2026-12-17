# Concept Map: an AI agent skill

**Turn any technical topic into an interactive map you can click through, step by step.**
Ask your AI agent for *"a concept map of Spring Security"* (or Kafka, Docker, JWT, deploying on Linux…) and get a single web page you can study, present to your team, or use to prepare for interviews.

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
![Claude](https://img.shields.io/badge/Claude-supported-d97757)
![Claude Code](https://img.shields.io/badge/Claude_Code-supported-d97757)
![Codex](https://img.shields.io/badge/Codex-supported-111111)
![Antigravity](https://img.shields.io/badge/Antigravity-supported-4285f4)

**[▶️ Live demo](https://ayoubelfaqir1-ops.github.io/concept-map-skill/examples/aws-deploy.html)** · **[🎨 The 8 styles](#the-8-styles)** · **[❓ Help](#troubleshooting)**

<p align="center"><b>⬇️ Install for:</b>&nbsp;
<img src="assets/icons/claude.svg" height="20" align="center" alt=""> <a href="#install-claude"><b>Claude</b></a> &nbsp;·&nbsp;
<img src="assets/icons/claudecode.svg" height="20" align="center" alt=""> <a href="#install-claude-code"><b>Claude Code</b></a> &nbsp;·&nbsp;
<img src="assets/icons/codex.svg" height="20" align="center" alt=""> <a href="#install-codex"><b>Codex</b></a> &nbsp;·&nbsp;
<img src="assets/icons/antigravity.svg" height="20" align="center" alt=""> <a href="#install-antigravity"><b>Antigravity</b></a> &nbsp;·&nbsp;
<img src="assets/icons/geminicli.svg" height="20" align="center" alt=""> <a href="#install-gemini-cli"><b>Gemini CLI</b></a> &nbsp;·&nbsp;
<a href="#install-other-agents"><b>Other agents</b></a></p>

[![Demo: Deploy Spring Boot + Angular on AWS, step by step, then switching styles](assets/demo.gif)](https://ayoubelfaqir1-ops.github.io/concept-map-skill/examples/aws-deploy.html)

*Demo: [Deploy Spring Boot + Angular on AWS](https://ayoubelfaqir1-ops.github.io/concept-map-skill/examples/aws-deploy.html), 15 steps. Open it, press → to walk through, and try the style dropdown. [Watch the HD video](assets/demo.mp4).*

## What you get

- 🧭 **One clear flow**: each part of the concept is a box, and the arrows show what moves between them.
- 👆 **Step by step**: click a box or press **→**. The map zooms in, plays a small animation (a request, a token or money travelling along an arrow) and opens a panel with **Definition · In the flow · Code example · Remember · official docs**.
- 🎨 **8 visual styles**, switchable live from a dropdown.
- 🖥️ **Full screen** button (or **F**) for presenting.
- ❓ **Questions** tab (10 by default) and a third tab with a complete example or hands-on commands.
- 🎯 **Made for you**: before building, the agent asks who the map is for, your real situation, the goal and how deep to go. You can give it a PDF, notes or links to follow. Any language.

---

## Install

Pick your tool. Each one takes about a minute. Run the same command again later to **update**.

| Your tool | Windows (PowerShell) | macOS / Linux | Then call it with |
|---|---|---|---|
| <img src="assets/icons/claude.svg" height="20" align="center" alt=""> [Claude apps (claude.ai, desktop, mobile)](#install-claude) | upload a ZIP | upload a ZIP | just ask, or `/concept-map` |
| <img src="assets/icons/claudecode.svg" height="20" align="center" alt=""> [Claude Code](#install-claude-code) | one command | one command | `/concept-map` |
| <img src="assets/icons/codex.svg" height="20" align="center" alt=""> [Codex](#install-codex) | one command | one command | `$concept-map` |
| <img src="assets/icons/antigravity.svg" height="20" align="center" alt=""> [Antigravity](#install-antigravity) | one command | one command | `/concept-map` |
| <img src="assets/icons/geminicli.svg" height="20" align="center" alt=""> [Gemini CLI](#install-gemini-cli) | one command | one command | just ask |
| [Other agents](#install-other-agents) | copy a folder | copy a folder | just ask |

<a id="install-claude"></a>

### Claude apps <img src="assets/icons/claude.svg" height="22" align="center" alt="">
For claude.ai, the Claude desktop app and the mobile app. No command needed.
1. Download **[`concept-map.zip`](https://github.com/ayoubelfaqir1-ops/concept-map-skill/raw/main/concept-map.zip)**.
2. In Claude, open **Customize → Skills** and upload the ZIP.
3. Make sure code execution is turned on (skills need it).
4. Start a new chat and ask: *"make me a concept map of …"*

<a id="install-claude-code"></a>

### Claude Code <img src="assets/icons/claudecode.svg" height="22" align="center" alt="">
**Windows (PowerShell)**
```powershell
& ([scriptblock]::Create((irm https://raw.githubusercontent.com/ayoubelfaqir1-ops/concept-map-skill/main/install.ps1))) claude-code
```
**macOS / Linux**
```bash
curl -fsSL https://raw.githubusercontent.com/ayoubelfaqir1-ops/concept-map-skill/main/install.sh | bash -s claude-code
```
Installs into `~/.claude/skills/concept-map`. Start Claude Code and type `/concept-map` followed by your topic.

<a id="install-codex"></a>

### Codex <img src="assets/icons/codex.svg" height="22" align="center" alt="">
**Windows (PowerShell)**
```powershell
& ([scriptblock]::Create((irm https://raw.githubusercontent.com/ayoubelfaqir1-ops/concept-map-skill/main/install.ps1))) codex
```
**macOS / Linux**
```bash
curl -fsSL https://raw.githubusercontent.com/ayoubelfaqir1-ops/concept-map-skill/main/install.sh | bash -s codex
```
Installs into `~/.agents/skills/concept-map`. Restart Codex, then type `$concept-map` followed by your topic.

<a id="install-antigravity"></a>

### Antigravity <img src="assets/icons/antigravity.svg" height="22" align="center" alt="">
**Windows (PowerShell)**
```powershell
& ([scriptblock]::Create((irm https://raw.githubusercontent.com/ayoubelfaqir1-ops/concept-map-skill/main/install.ps1))) antigravity
```
**macOS / Linux**
```bash
curl -fsSL https://raw.githubusercontent.com/ayoubelfaqir1-ops/concept-map-skill/main/install.sh | bash -s antigravity
```
Installs into `~/.gemini/config/skills/concept-map`. Start a **new** conversation and type `/concept-map` followed by your topic. The map is saved in a `concept-maps` folder and opens in your browser by itself.

<a id="install-gemini-cli"></a>

### Gemini CLI <img src="assets/icons/geminicli.svg" height="22" align="center" alt="">
**Windows (PowerShell)**
```powershell
& ([scriptblock]::Create((irm https://raw.githubusercontent.com/ayoubelfaqir1-ops/concept-map-skill/main/install.ps1))) gemini-cli
```
**macOS / Linux**
```bash
curl -fsSL https://raw.githubusercontent.com/ayoubelfaqir1-ops/concept-map-skill/main/install.sh | bash -s gemini-cli
```
Installs into `~/.gemini/skills/concept-map`. In Gemini CLI, run `/skills reload`, then ask for a concept map.

<a id="install-other-agents"></a>

### Other agents
Any agent that supports Agent Skills. The command installs into `~/.agents/skills/concept-map`, which many tools read:
```powershell
& ([scriptblock]::Create((irm https://raw.githubusercontent.com/ayoubelfaqir1-ops/concept-map-skill/main/install.ps1))) agents
```
```bash
curl -fsSL https://raw.githubusercontent.com/ayoubelfaqir1-ops/concept-map-skill/main/install.sh | bash -s agents
```
If your tool uses another folder, copy the `concept-map` folder there yourself (see [Manual install](#manual-install)).

**Options:** add `--project` (macOS/Linux) or `-Project` (Windows) to install only in the current project. To remove: `--uninstall` / `-Uninstall`.

---

## Quick start

### 1. Install
Follow the steps for your tool [above](#install).

### 2. Ask for your first map

Start a **new conversation** and type:

```
/concept-map Spring Security for a web developer who uses Spring Boot every day
```
In Codex, use `$concept-map` instead of `/concept-map`. In Claude you can also just write *"make me a concept map of …"*.

### 3. Answer two short messages

**First, a few questions** (only the ones it can't guess). Reply in one line, e.g. `1a, 2a, 4b, 5a, 6: no`.
```
1. Language: a) English  b) French  c) Arabic
2. Who is it for? a) a web developer  b) a beginner  c) a DevOps engineer
3. Your real situation: e.g. "secure my REST API with JWT"
4. Goal: a) self-study  b) team presentation  c) interview prep  d) work
5. Depth: a) practical  b) working knowledge  c) deep internals
6. Any resources (PDF, notes, links)? Optional.
```
In tools with a question form (Claude, Claude Code), you just click your answers.

**Then, a short plan.** Reply **OK** or ask for changes.
```
Plan: Spring Security for your REST API

Outcome:  You'll be able to explain and debug how a request gets authenticated.
For:      a web developer who uses Spring Boot every day

Topics, in order (the path a request takes):
1. Servlet filters: where security starts
2. SecurityFilterChain: the filters in order
3. Authentication: manager, providers, UserDetailsService
4. Authorization: who can call what
5. Errors: 401 vs 403

Tabs:     Complete config · 10 questions
```

A few minutes later you get the map: a published page in Claude, or, in Antigravity, Codex and Claude Code, a file saved in `concept-maps/` that **opens in your browser by itself** (no VS Code or Live Server needed; double-click it to open it again later). Ask for changes in plain words: *"add a step for CORS"*, *"less detail on providers"*, *"use the Blueprint style"*.

### Using the map

| Action | How |
|---|---|
| Next / previous step | **→ / ←**, or the buttons |
| Back to the overview | **Esc**, or **Overview** |
| Full screen | **F**, or **Full screen** (exit with **Esc**, **F** or ✕ Exit) |
| Change the style | the style dropdown in the toolbar |
| Zoom / move | mouse wheel / drag the background |

---

## The 8 styles

The agent picks the style that fits your topic; you can switch on the page at any time. Each demo is in [`examples/`](examples): download one and open it in your browser, or open the [AWS demo](https://ayoubelfaqir1-ops.github.io/concept-map-skill/examples/aws-deploy.html) online.

![A step of the AWS demo with its side panel](assets/demo-step.jpg)

| | |
|---|---|
| **Éditorial**: layers, comparisons, clean documentation<br>![Éditorial](assets/style-editorial.jpg) | **Croquis crayon**: revision sheets, overviews<br>![Croquis crayon](assets/style-croquis-crayon.jpg) |
| **Blueprint**: infrastructure, caching, performance<br>![Blueprint](assets/style-blueprint.jpg) | **Tableau noir**: framework internals, pipelines<br>![Tableau noir](assets/style-noir.jpg) |
| **Panneaux**: big systems split into zones<br>![Panneaux](assets/style-panneaux.jpg) | **Infographie**: cycles and value flows<br>![Infographie](assets/style-infographie.jpg) |
| **Tableau blanc**: "what happens when…" walkthroughs<br>![Tableau blanc](assets/style-tableau-blanc.jpg) | **Carnet**: sequences and protocols<br>![Carnet](assets/style-carnet.jpg) |

---

## Requirements

| Needed | Why | Without it |
|---|---|---|
| An AI tool with **skills** support (Claude, Claude Code, Codex, Antigravity, Gemini CLI…) | runs the skill | paste `SKILL.md` as instructions |
| **Web access** for the agent | current versions, checked doc links | the agent works from what it knows |
| **Node.js** ([nodejs.org](https://nodejs.org)) | colour icons | line icons instead |
| A headless browser (Playwright), optional | the agent checks every step of the page | it checks the content by reading it |

---

## Manual install

If you prefer not to run a script, download this repo (**Code → Download ZIP**), unzip it, and copy the **`concept-map`** folder (the one with `SKILL.md` directly inside) into your tool's skills folder:

| Tool | All projects | One project |
|---|---|---|
| Claude Code | `~/.claude/skills/` | `.claude/skills/` |
| Codex | `~/.agents/skills/` | `.agents/skills/` |
| Antigravity | `~/.gemini/config/skills/` | `.agents/skills/` |
| Gemini CLI | `~/.gemini/skills/` | `.agents/skills/` |
| Other agents | `~/.agents/skills/` | `.agents/skills/` |

`~` is your home folder: `C:\Users\<you>` on Windows.

**Windows (PowerShell)**, from the unzipped folder:
```powershell
New-Item -ItemType Directory -Force "$HOME\.gemini\config\skills" | Out-Null
Copy-Item -Recurse -Force .\concept-map "$HOME\.gemini\config\skills\"
```
**macOS / Linux**, from the unzipped folder:
```bash
mkdir -p ~/.gemini/config/skills && cp -r concept-map ~/.gemini/config/skills/
```
(Replace `.gemini/config/skills` with your tool's folder from the table.)

The result must be `skills/concept-map/SKILL.md`, **not** `skills/concept-map-skill/concept-map/SKILL.md`.

---

## Troubleshooting

| Problem | Fix |
|---|---|
| The skill doesn't show up | Check the folder: `SKILL.md` must be directly in `skills/concept-map/` (see [Manual install](#manual-install)). Then start a **new** conversation. Codex: restart it. Gemini CLI: `/skills reload`. Antigravity IDE: check **Customizations** in the agent panel. |
| `irm` or `curl` can't download | Your network may block GitHub's raw files: use the [Manual install](#manual-install). |
| Icons show as letters or line icons | Install Node.js, then make a new map. |
| The page looks broken or half empty | The agent rewrote the big `template.html` by hand instead of copying it. Ask: *"copy template.html with a terminal command and rebuild the map"*. |
| It didn't ask about resources | Just mention them in your first message: *"…use this PDF: …"*. |
| Questions came as text, not a form | Normal in tools without a question form (like Antigravity). Answer in one line: `1a, 2b, …`. In Codex, the form can be turned on with the experimental flag `default_mode_request_user_input = true` under `[features]` in `~/.codex/config.toml`. |

**Uninstall**: run the install command again with `--uninstall` (macOS/Linux) or `-Uninstall` (Windows), or delete the `concept-map` folder.

---

## What's inside

```
concept-map/
├── SKILL.md                  the workflow the agent follows
├── template.html             the engine: 8 styles, zoom, full screen, panel, animations
├── references/design.md      styles, layouts, flow and arrow rules, shapes, icons, animations
├── examples/*.js             one complete map per style, used as models
└── scripts/inline-icons.mjs  puts the colour icons a map uses into the page
install.sh / install.ps1      one-command installers
examples/*.html               the AWS demo and the 8 style demos
```

## Customize

- **Questions, plan, content rules** (number of questions, which docs to prefer…): `SKILL.md`
- **Styles, layouts, arrow rules, shapes, animations**: `references/design.md`
- **Look and behaviour** (colours, fonts, zoom speed, panel): `template.html`. Each style is one entry in its `THEMES` object.

Ideas and fixes are welcome: open an issue or a pull request.

## Credits

- Hand-drawn rendering: [Rough.js](https://roughjs.com) (MIT). Line icons: [Lucide](https://lucide.dev) (ISC).
- Colour icons via [Iconify](https://iconify.design): [Fluent UI](https://github.com/microsoft/fluentui-system-icons) (MIT), [Flat Color Icons](https://github.com/icons8/flat-color-icons) (MIT), [Devicon](https://devicon.dev) (MIT), [Streamline](https://www.streamlinehq.com) (CC BY 4.0).
- Tool logos in this README: [LobeHub Icons](https://github.com/lobehub/lobe-icons) (MIT). Claude, Codex, Antigravity and Gemini are trademarks of their owners, shown only to name the tools.
- Fonts from Google Fonts: Architects Daughter, Nunito, Space Grotesk, Caveat, Kalam, Inter, Inter Tight, Poppins, Patrick Hand, Cabin Sketch, IBM Plex Sans, JetBrains Mono.

Made by **Ayoub El Faqir**: [LinkedIn](https://www.linkedin.com/in/ayoub-elfaqir-27b40b386/) | [GitHub](https://github.com/ayoubelfaqir1-ops)

Licensed under the [MIT License](LICENSE).

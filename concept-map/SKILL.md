---
name: concept-map
description: Build an interactive hand-drawn architecture map that explains a backend or full-stack concept step by step, in one of 8 visual styles (switchable live), with a side panel per step, animations, interview questions and official doc links. Use when the user asks for a concept map, an architecture map or "la carte" of a technical topic.
---

# Concept map

Builds one self-contained HTML page that explains how a concept works, box by box. Each box opens a side panel: definition, its role in the flow, a code example, points to remember and 1–3 official doc links. When a step is selected, small animations show what moves (a request, a token, an icon, a banknote, an error). The page has three tabs: the map, "Questions", and a complete example. A dropdown lets the reader switch between the 8 styles at any time. A "Full screen" button (or the F key) shows the map and its panel on the whole screen, with a small Previous / Next / Exit bar for presenting.

Use it for any full-stack topic: Spring (Security, Data JPA, transactions, MVC, startup…), Angular or React internals, JVM, Docker, Kubernetes, Kafka, databases and indexes, caching, HTTP and the web, auth (JWT, OAuth2), payments…

Files in this skill:
- `template.html`: the engine (8 styles, zoom, panel, animations). Copy it, never edit its code for one map.
- `references/design.md`: the 8 styles, the layouts, every shape and animation. **Read it before laying out a map.**
- `examples/*.js`: one complete CONTENT per style (Spring MVC, JWT, URL → page, JVM memory, online payment, Spring Boot startup, JVM architecture, Redis cache). Open the one closest to your topic and use it as a model.
- `scripts/inline-icons.mjs`: copies the colour icons a map uses into the page.

## Workflow: follow these steps in order

### 1. Understand the reader before anything else (always)
**First, use what you already know.** Read the conversation and anything you know about the user (their stack, projects, level, earlier maps). Don't ask what is already known: state it as an assumption instead ("I’ll assume you work with Spring Boot and Angular").

**Then send one short message** with only the questions still open, each with suggested answers so the user can reply in a few words. At most 6 questions, in this order:
1. **Language**: French, English, Arabic… Ask even if earlier maps were in another language.
2. **Who is it for, and what do they already know?** e.g. "a web developer who has used the terminal but never SSH".
3. **What is the real situation?** The concrete case behind the request, and anything that confused them, e.g. "deploy my Spring Boot + Angular app on a VPS", "I don’t get why my service stops when I close SSH". The map will follow this case.
4. **Goal and setting**: self-study, a team presentation (how long?), interview prep, or using it at work.
5. **How deep?** *Practical* (what to do and why), *working knowledge* (how it works, with the key internals) or *deep internals*.
6. **Any resources? (optional)** A PDF, course notes, slides, links, the project's code or docs the map should follow. Say clearly that this is optional.

**How to ask:** if your tool has a question form (e.g. `AskUserQuestion` in Claude, `request_user_input` in Codex, or any tool that shows options to click), use it for these questions, one question per item with 2–4 options. If not, ask them as a numbered list with lettered options, so the user can answer in one short line, e.g. `1a, 2b, 3: my Spring Boot API on a VPS, 6: no`. Always leave room for a free answer.

If the topic is broad or ambiguous ("Linux", "transactions"), add **two or three possible scopes** in the same message for the user to pick from (e.g. Linux: deploying an app on a server · how a command runs inside the kernel · how a machine boots).

### 2. Choose the content for that reader, then research it
The reader and the goal decide what goes on the map, not the topic’s full scope.
- If the user shared resources, read them first and build on them: follow their scope, vocabulary, order and examples (e.g. the stack and names used in their course or project). Still check facts and versions against official docs; if a resource is outdated or wrong, say so briefly in the plan. Resources the user gave can be added to a panel's links only if they are public URLs.
- Build the map around the user's **real situation**: use their stack, names and commands in the boxes, examples and animations (e.g. their app’s name, their port, their service file). Give the part that confused them its own clear step.
- Start from what the reader **already knows**: skip basics they have, explain in one line the ones they lack.
- Fit the **setting**: for a team presentation, fewer boxes (about one per minute of talk, 12–20 steps for 20 minutes) and short labels readable on a projector; for self-study, more detail in the panels; for interview prep, stronger "Remember" points and questions.
- Keep only what serves the goal; leave the rest out or reduce it to one line in a panel. Example: "Linux" for a web developer who deploys apps means connecting with SSH, users and permissions, packages, running the app as a `systemd` service, ports and firewall, Nginx in front, logs, maybe Docker. It does **not** mean the scheduler or the page cache. For someone learning OS internals, it is the opposite.
- Match the depth: *practical* explains what each part does and how to use it; *working knowledge* adds how it works inside (who calls whom, which object is passed, what happens on failure, where state is stored); *deep internals* goes down to data structures and algorithms.
- Code examples and the third tab use what this reader will actually type (commands, config, code from their stack).
- "Remember" points match the goal: practical tips and common mistakes for work, classic traps and the one sentence to say for interviews.
- Look up current versions and APIs (e.g. Spring Security 7, Angular signals). Never use removed or deprecated APIs.
- Collect official doc links (docs.spring.io, angular.dev, react.dev, docs.docker.com, kubernetes.io, man7.org, docs.kernel.org, postgresql.org, MDN…). **Check every link** with your web fetch/search tool: the page must exist, and an `#anchor` must be a real heading on that page. Never invent an anchor.

### 3. Show a short plan and wait for the OK
In the chosen language, send the plan in this scannable format: short lines with labels, no paragraph:

```
Plan: <topic, for this reader>

Outcome:  <one sentence: what the reader will be able to do or explain after the map>
For:      <who, and what they already know>
Assumed:  <what you assumed from the conversation or what you know about the user; omit if nothing>
Sources:  <how the map uses the user's resources, in a few words; omit if none>

Topics, in order (<why this order, in a few words>):
1. <Topic>: <a few words: what it covers or why it matters>
2. …

Left out: <what is skipped on purpose, and why; omit if nothing important>
Tabs:     <third tab’s name> · <number> questions
```

Rules:
- Every line short (one line on screen). No long sentences, no paragraph.
- Topics: 3–8 items, in the order of the map’s main path (usually the order the reader meets them in real work, or the path a request really takes).
- Third tab: "Config complète" for configuration-heavy topics, "Exemple complet" otherwise, or another fitting name (e.g. "Hands-on commands"). Questions: **10 maximum** unless the user asked for more.
- Don’t list boxes, styles, colours, arrows or step counts: they are decided while building, and the user adjusts the map after seeing it.

Example:

```
Plan: Linux for deploying your app

Outcome:  You’ll be able to put your Spring Boot app on a server and keep it running.
For:      a web developer who knows the terminal, never managed a server
Assumed:  your app runs on port 8080 (correct me if not)

Topics, in order (the order you’d do it):
1. Connect: SSH into the server
2. Prepare: users, permissions, packages
3. Run: your app as a systemd service
4. Expose: firewall and Nginx in front
5. Keep healthy: logs and restarts

Left out: kernel internals, not needed to deploy
Tabs:     Hands-on commands · 10 questions
```

Wait for the OK.

### 4. Build the page
1. Copy `template.html` to a working file, e.g. `<topic>-map.html`.
2. Replace `/*CONTENT*/` with the `window.CONTENT={…}` object (schema below; models in `examples/`). Keep `window.ICONS={};/*ICONS*/` as it is.
3. Lay out the map with `references/design.md`: choose the style and layout, then apply its **clear flow** and **arrow rules** (sections 3 and 6). One main path, read in one direction, with the steps in that order.
4. Colour icons: if npm works, run once
   `npm i --prefix /tmp/iconsets @iconify-json/fluent-color @iconify-json/streamline-color @iconify-json/devicon @iconify-json/flat-color-icons`
   then `node scripts/inline-icons.mjs <topic>-map.html /tmp/iconsets/node_modules/@iconify-json`.
   Every style then uses these colour icons, except Panneaux, which draws thin Lucide line icons. Prefer names that exist both in Lucide and in Fluent or Streamline (e.g. `globe`, `shield`, `key`, `cloud`, `database`), or use `dev:` logos, so no style shows a letter instead of an icon. The script prints the names it could not find: change them (search the set's `icons.json`) or use a Lucide name. Without npm, skip this step: icons are drawn as Lucide line icons, so use Lucide names (lucide.dev/icons).
5. rough.js and Lucide load from `cdn.jsdelivr.net` (allowed in Claude artifacts). Fonts load from Google Fonts.

### 5. Check it
If you can run a headless browser (e.g. Playwright with Chromium):
- screenshot the overview and 3–4 steps (press ArrowRight) and look at them: no overlapping boxes or labels, text inside boxes, the animation target visible;
- check the arrows on the overview against the arrow rules: no crossings, no arrow through a box or a zone it doesn't belong to, no label on a line, the main path readable in one direction. If an arrow breaks a rule, move the boxes, then check again;
- step through **every** step and confirm the panel shows the title, the definition heading, the "remember" box and at least one link, with no `pageerror`;
- switch the dropdown to 2–3 other styles and check nothing breaks;
- open `#qa` and `#full`.
Fix anything wrong, then check again.

If you can't run a browser, re-read CONTENT: every key in `steps` must exist in `nodes` and be used by at least one shape; every shape key must have a node; every `arrow` named in an animation must exist with that `id`.

### 6. Deliver
- If your environment can host pages (for example Claude artifacts), publish the file there. For later changes, update the same page. If the page is already shared, say so and ask before updating it, because the change goes live for everyone with the link.
- Otherwise (Antigravity, Codex, Claude Code, any agent working on the user's computer):
  1. Save the map as `concept-maps/<topic>-map.html` in the current project folder (create the folder if needed). Never overwrite another map: add `-2`, `-3`… to the name.
  2. **Open it in the user's default browser** right away. It is one self-contained file and works straight from disk: no VS Code, Live Server or local server needed. Use the command for the user's system:
     - Windows (PowerShell): `Start-Process "<full path to the map>"`
     - macOS: `open "<path>"`
     - Linux: `xdg-open "<path>"`
  3. Give the full path, and say the file can be opened again later with a double-click.
  4. After each change the user asks for, save the same file and open it again so they see the latest version.
  5. If the browser can't be opened from here (remote or cloud agent), just give the path and tell the user to double-click the file.
- The file can also be hosted for free on GitHub Pages, Netlify or Vercel to share it.
- Reply with one or two lines about what was made.

## Content rules (for each box)
- **Definition** (`d`): 1–3 sentences, plain words.
- **In the flow** (`r`): a string or an array of paragraphs: what the box receives, what it does, what it passes on, including failure cases. Add a small table (`tb`) when a comparison helps.
- **Example** (`c`): optional, 0–2 code blocks of 5–25 lines, current API, comments in the map's language.
- **Remember** (`m`): 2–3 bullets written for interviews: the classic trap, the key distinction, the one sentence to say.
- **Links** (`links`): 1–3 verified official links `[label, url]`.
- Inline code: wrap it in backticks. In French prose use the typographic apostrophe ’.
- Keep each fact in one place. Don't make anything up: if unsure, check it or leave it out.

## CONTENT schema

```js
window.CONTENT={
 lang:"fr",
 style:"noir",          // noir | carnet | blanc | edito | infographie | panneaux | crayon | blueprint (see references/design.md)
 title:"Spring Data JPA, la carte",
 lede:"One or two sentences under the title.",
 ui:{ // every visible interface word, in the map's language (French version: copy UIFR from any example)
  tabMap:"Carte",tabQA:"Questions",tabFull:"Exemple complet",
  prev:"← Précédent",next:"Suivant →",overview:"Vue d’ensemble",
  hint:"Clavier : ← → pour avancer, F plein écran, Échap pour revenir",
  start:"Cliquez une boîte ou appuyez sur Suivant pour commencer",step:"Étape",
  def:"Définition",flow:"Dans le flux",example:"Exemple",keep:"À retenir",more:"Pour aller plus loin",
  copy:"Copier",copied:"Copié ✓",copyFail:"Sélectionnez le code",close:"Fermer",
  flowTitle:"Le flux en bref",qaIntro:"Les questions qui reviennent le plus souvent, avec une réponse courte.",
  full:"Plein écran",exitFull:"Quitter le plein écran",exit:"Quitter" // optional: French and English defaults are built in
 },
 keyIdea:"One sentence: the main idea of the whole map.",
 flow:["Step 1 in one sentence, with `code`.","Step 2…"],      // 4–8 items
 legend:[["core","Votre code"],["storage","Stockage"],["solid","Appel"],["dash","Réponse"]], // colour roles (see design.md) or "solid"/"dash"
 map:{
  viewBox:[0,0,1500,800],
  aria:"One sentence describing the map for screen readers.",
  shapes:[ /* drawn in order, zones and frames first — see references/design.md */ ],
  arrows:[ /* {id,p:[[x,y],…],n:[keys],t,tx,ty,dash,c,num} or {id,arc:{cx,cy,r,from,to},…} */ ],
  labels:[] // optional extra arrow labels {x,y,t,n}
 },
 steps:["client","server","db"],      // presentation order; every clickable key once
 nodes:{
  server:{
   t:"Title", k:"short subtitle or class name",
   d:"Definition.",
   r:["Paragraph 1.","Paragraph 2."],
   tb:{h:["Col 1","Col 2"],r:[["`a`","b"]]},   // optional
   c:[`// optional code`],                      // template literals; escape ${ as \${
   m:["Interview point 1.","Interview point 2."],
   links:[["Doc page label","https://…"]],      // 1–3, verified
   also:["otherKey"],                           // optional: light up together
   anim:[{pill:"GET /",arrow:"a1",c:"core",to:"db"}] // optional, see design.md
  }
 },
 qa:[["Question ?","Short answer (about 30 seconds), with `code`."]],  // 10 max unless asked
 full:{intro:"What the complete example shows.",blocks:[`// full code`],note:"Optional note."}
};
```

The examples use a helper to write nodes shorter: `const N=(t,k,d,r,m,links,extra)=>Object.assign({t,k,d,r,m,links},extra||{});`. Define it at the top of CONTENT if you use it.

## Credits
Rough.js (MIT), Lucide (ISC), Fluent UI colour icons (MIT), Flat Color Icons (MIT), Devicon (MIT), Streamline colour icons (CC BY 4.0: when a published map uses `stream:` icons, keep a small "Icons: Streamline" credit, e.g. in the `full.note`).

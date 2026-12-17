# Design reference

Read this before laying out a map. Everything here is drawn by `template.html` from `window.CONTENT`.

## 1. Pick a style (`CONTENT.style`)

The reader can switch styles with the dropdown, so the map must look right in every style. Pick the one that fits best as the default.

| Style | Key | Look | Best for |
|---|---|---|---|
| Tableau noir | `noir` | Dark board, hatched hand-drawn boxes, one colour per role, yellow focus | Framework internals and pipelines (Spring Security, Spring MVC, filters, Angular change detection) |
| Carnet | `carnet` | Cream notebook, ink lines, Caveat notes, one orange accent | Sequences and protocols (JWT login, OAuth2/OIDC, TLS handshake) |
| Tableau blanc | `blanc` | Whiteboard, marker boxes, colour icon stickers and logos | "What happens when…" walkthroughs for beginners (typing a URL, an HTTP request, a Git push) |
| Éditorial | `edito` | Clean black and white, one blue accent, solid boxes for the key parts | Layers and comparisons, serious documentation (JVM memory, isolation levels, REST vs GraphQL) |
| Infographie | `infographie` | ByteByteGo-like: solid colour cards with offset shadow, colour icons, dashed curved arrows, banknotes, tags, a formula box | Cycles and value flows (payments, CI/CD loop, cache-aside cycle, event lifecycle) |
| Panneaux | `panneaux` | Pale pastel zones with a thin border and a white title pill, white cards with a coloured bar on the left and left-aligned text, thin line icons on tinted squares, small code-font chips, thin indigo connectors with rounded 90° corners and teal dots | Big systems split into areas (Spring Boot startup, microservices, deployment architectures) |
| Croquis crayon | `crayon` | Pencil on squared paper, light hatching, sticky notes, red titles and *keywords*, highlighter on the selected box | Revision sheets and architecture overviews (JVM architecture, OS process vs thread) |
| Blueprint | `blueprint` | Dark-blue technical drawing, corner marks, glowing active paths | Infrastructure, performance and distributed systems (Redis cache, load balancing, Kafka partitions) |

In `carnet`, `edito` and `crayon` most roles are drawn in one ink on purpose; only `core`, `focus` and `error` stand out. Don't rely on colour alone to separate boxes there: use labels, icons and zones.

## 2. Colour roles

Use a role name in `c` (shapes, arrows, animations, legend). Each style maps it to its own colour, so the map stays consistent when the style changes. A hex colour also works but won't follow the style.

`entry` (client, entry point) · `infra` (server, container) · `chain` (chain, proxy, network) · `input`, `input2`, `input3` (inputs, mechanisms) · `core` (your code, the manager, the key part) · `worker`, `worker2`, `worker3` (providers, workers) · `storage` (database, cache) · `state` (context, state) · `rule` (authorization, rules) · `error` · `code` (plain actor, neutral ink) · `config` · `focus` (the thing that moves: token, request) · `neutral` (notes, frames) · `arrow` (default arrow colour). Infographie adds `zone`, Panneaux adds `dot`.

One role per meaning, used everywhere; the legend lists the roles you used plus `solid`/`dash` for arrow kinds.

## 3. Pick a layout

Coordinates are SVG units inside `map.viewBox` = `[x0,y0,width,height]`. Typical viewBox: 1400–2100 wide, 600–960 high.

- **Pipeline** (left → right): boxes on one or two rows, a vertical `strip` for each filter in a chain, a dashed return arrow for the response or the failure path. Example: `examples/1-tableau-noir.js`.
- **Sequence**: actors as `lane` or `window` with `bottom` (a lifeline down to that y). Messages are horizontal arrows at increasing y, numbered with `num`, replies dashed. Example: `2-carnet.js`.
- **Walkthrough**: a person, then boxes with icons along the path, a side branch (DNS, database) above or below. Example: `3-tableau-blanc.js`.
- **Layers**: stacked `frame`s or a `nest` (boxes inside boxes), from outer to inner. Example: `4-editorial.js`.
- **Circular hub**: a central box with `at:{cx,cy,r:0,deg:0}`, actors on a circle with `at:{cx,cy,r,deg}` (deg 0 = right, -90 = top, clockwise), curved arrows with `arc:{cx,cy,r,from,to}` between them (leave 20–30° free around each actor), `tag`s and `badge`s outside the circle, a `formula` below. Example: `5-infographie-circulaire.js`.
- **Topology / zones**: two or three `zone`s with boxes inside, orthogonal connectors (`ortho:true`, default in Panneaux) with 90° corners. Example: `6-panneaux.js`.
- **Numbered sheet**: `zone`s with a number `n`, boxes with `items` (bullet lists with `*keywords*`), `sticky` notes on the side. Example: `7-croquis-crayon.js`.
- **Loop / lifecycle**: `state` ellipses placed on a circle, a `ring` behind them, or arcs between them.

Clear flow (always):
- One **main path** that reads in one direction: left → right, or top → bottom. The order of `steps` follows that path.
- Put the main path on one row or one column (two at most, wrapping like text). Side topics sit next to the step they belong to, above or below it, not as new branches across the map.
- Zones group the path into its stages (e.g. Connect · Prepare · Run · Expose · Monitor); they follow the same direction as the path.
- Prefer fewer boxes: one box per idea the reader must remember. Details go in the panel, not in extra boxes.

Spacing rules:
- Even gaps: at least 40 units between boxes, 90 where an arrow carries a label.
- Typical box: 200–260 × 60–90 (with an icon: height 80–90). Strip: 32–40 × 300–550.
- Label width: about 8 units per character at size 15; sub-label about 6.5 per character. Shorten or widen rather than overflow.
- Arrows start and end on box edges, not inside boxes. Arrow labels sit beside the line, never on a box.
- Leave room for the floating animation pills (24 high) along each animated arrow.

## 4. Shapes (`map.shapes`)

Any shape with `k` is clickable and becomes a step (it needs a node in `nodes`). Several shapes may share a `k`: they light up together and the zoom frames all of them. Every shape also accepts `at:{cx,cy,r,deg}` instead of `x,y` (centre on a circle; needs `w,h`).

| type | Main fields | Notes |
|---|---|---|
| `box` | `k,x,y,w,h,c,l,sub` | `sub` can have `\n`. Options: `f` label size, `a` fill opacity, `dash:[7,6]`, `i` icon, `iconTop:true` (icon above the text; automatic when the box is tall), `is` icon size, `chip:"text"` (small pill on the top-right corner), `items:["• lines","with *keywords*"]` (bullet list box), `align:"left"` |
| `card` | same as `box` | a box with the icon on top |
| `strip` | `k,x,y,w,h,c,l` | vertical label, for a filter in a chain |
| `frame` | `x,y,w,h,c,l` | dashed zone with a label; `fill:true` for a filled container; `k` makes it clickable; `lx,ly,la` move the label |
| `zone` | `x,y,w,h,c,l` | big titled panel (coloured tab in Infographie, pale tint + white title pill in Panneaux, red underlined title in Croquis crayon); `n` adds a number badge, `i` an icon in the chip, `lx,ly` move the title |
| `lane` | `k,x,y,w,h,bottom,c,l,sub,i` | sequence actor with a dashed lifeline down to `bottom` |
| `window` | `k,x,y,w,h,c,l,url,bottom` | browser/app window; with `bottom` it is a sequence actor |
| `person` | `k,x,y,c,l,i` | stick figure, or a person icon in icon styles |
| `db` | `k,x,y,w,h,c,l,i` | cylinder, label underneath |
| `state` | `k,x,y,w,h,c,l,sub` | ellipse, for states |
| `list` | `k,x,y,w,h,l,items` | title + monospace lines (an interface's methods) |
| `nest` | `k,x,y,w,h,levels:[{l,c}],cells:[…]` | boxes inside boxes; `cells` = small boxes in the last level |
| `queue` | `x,y,n,cw,ch,c,labels,hot,l` | row of cells (queue, stack, buffer); `dir:"v"` vertical; `hot:[i]` highlights cells; `k` optional |
| `code` | `x,y,w,lines,l` | code block drawn on the board; a line can be `["text","role"]` to colour it |
| `tag` | `x,y,t,c` | rounded annotation ("set by you"); `id` lets an animation pop it |
| `badge` | `x,y,t,c` | highlighted value ("200 OK"); `bill:true` draws a banknote; `id` for `pop` |
| `formula` | `x,y,w,h,title,parts,caption` | summary box: `parts:[{b:"10,00 €"},"=",{b:"9,60 €"},"+",{b:"0,40 €",c:"input"}]` |
| `sticky` | `x,y,w,h,t,items,rot` | sticky note with a title and bullet lines (`*keywords*`) |
| `ring` | `cx,cy,r,c,heads,l` | decorative loop with arrow heads |
| `note` | `x,y,t,c` | free text; `cls:"mono"` for code-like text, `a:"start"` to left-align |
| `num` | `x,y,n,c` | numbered circle |
| `icon` | `x,y,i,s,c` | an icon alone on the board |

## 5. Icons (`i`)

- Plain name (`i:"globe"`): `scripts/inline-icons.mjs` copies the Fluent and Streamline colour versions into the page. Tableau blanc and Infographie show the Fluent one; Panneaux draws the thin **Lucide line icon** of that name (so prefer names Lucide has: lucide.dev/icons) and only falls back to a colour icon when Lucide lacks it; every other style shows whichever colour version exists. Without any version, a letter is drawn, so check the script's "not found" list. `dev:` logos stay in colour in every style.
- Prefixed name for a specific set: `fluent:lock-closed`, `stream:bank`, `flat:…`, and **logos** with `dev:` (`dev:spring`, `dev:postgresql`, `dev:docker`, `dev:kubernetes`, `dev:angular`, `dev:react`, `dev:redis`, `dev:apachekafka`, `dev:tomcat`, `dev:nginx`, `dev:java`…).
- Names come from the Iconify sets (`fluent-color`, `streamline-color`, `devicon`, `flat-color-icons`); the script also tries the name with `-24`, `-flat`, `-original`… If a name is not found, the page shows the Lucide icon of that name, or a letter. Lucide names: lucide.dev/icons.
- Use icons for actors and key parts, not for every box.

## 6. Arrows (`map.arrows`)

`{id:"a1", p:[[x1,y1],[x2,y2]], n:["keyA","keyB"], t:"label", tx, ty}`
- `p`: 2 points = straight line, 3+ points = smooth curve (or 90° corners with `ortho:true`).
- `arc:{cx,cy,r,from,to}` instead of `p`: a curved arrow along a circle (degrees, clockwise). The label goes outside the circle automatically (`lo` changes the distance) and `num` sits in the middle of the arc.
- `n`: the step keys this arrow belongs to; it stays bright when one of them is selected.
- `t,tx,ty,ta`: label and position (`ta`: start | middle | end).
- `dash:[7,6]` for replies, results and failures. `c`: colour role. `num`: a number circle at the start (or middle of an arc).
- `flow:true` with `dash`: the dashes move when the arrow is active (automatic on arcs in Infographie and Tableau blanc). Panneaux shows a thin flowing current on every active connector, with teal dots at each start and at shared corners.
- Give an `id` to every arrow an animation uses.

### Arrow rules (keep the map tidy)
1. An arrow links **neighbours**: boxes next to each other on the path or side by side. No arrow crosses the map or passes through a zone it is not part of.
2. **At most one bend.** Straight lines are best; if a link needs two bends, move the boxes.
3. **No crossings** and no arrow through a box. If two arrows would cross, change the box order or positions first.
4. Arrows leave and enter on the **facing sides** of the two boxes, at the middle of the side (or evenly spaced if several share a side). Parallel arrows keep the same gap (about 30–40 units).
5. A **return** (response, result, data coming back) runs right beside its outgoing arrow, dashed, in the opposite direction: never a long loop around the map.
6. Not every relation needs an arrow. A link that is not part of the flow ("also uses RAM", "configured by") goes in the panel text or in `also` (it lights up with the step), not as a line.
7. Labels sit beside the line, centred on its longest straight part, never on top of another line or box.
8. Before finishing, look at the overview: if any arrow breaks a rule, move boxes, don't add bends.

## 7. Animations (`nodes[key].anim`)

A list played in order when the step is selected (skipped when the reader prefers reduced motion):

| Item | Effect |
|---|---|
| `{pill:"GET /orders", arrow:"a1", c:"focus", to:"server"}` | a text pill travels along the arrow, then the `to` box glows |
| `{i:"lock-closed", arrow:"a1", c:"chain", to:"tls"}` | an icon in a circle travels along the arrow |
| `{bill:"10,00 €", arrow:"o1", to:"app"}` | a banknote travels along the arrow |
| `{draw:"a3"}` | the arrow draws itself |
| `{flash:"key"}` | a box glows briefly |
| `{fail:"key"}` | a box turns red (failure path) |
| `{pop:"badgeId"}` | a `tag` or `badge` with that `id` pops |
| `wait:300` on any item | waits before playing it; `dur:1200` slows a pill |

Boxes named in `to`, `flash` and `fail` light up with the step, and the zoom frames them. Use 1–3 animations per step, only where something really moves; a map with animations on every step is tiring.

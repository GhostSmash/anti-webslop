---
name: anti-webslop
description: "Build, refactor, audit or rescue web UI so it looks deliberately designed, not AI-generated. Use for frontend work in HTML, CSS, React, Vue, Svelte or Tailwind, and when asked to remove neon glows, glossy button stripes, muddy glass, purple gradients, or to repair an over-bleached black-and-white redesign."
license: MIT
compatibility: "Any agent that reads SKILL.md. File and shell access enable workspace scanning; without them the skill works from attached code. No network, scripts or external files required."
metadata:
  author: GhostSmash
  version: "1.0.0"
---

# Anti-Webslop

Remove cheap effects. Keep identity, depth and meaning. A black-and-white wireframe is a failure, not a fix.

## 0. Orchestrate first (mandatory, before design or code)

If you have no file or shell access, say so in one line, work from the attached code, and go to step 0.4.

### 0.1 Find installed skills

```sh
find -L .claude/skills .agents/skills .opencode/skills .cursor/skills .windsurf/skills .cline/skills .roo/skills \
  ~/.claude/skills ~/.agents/skills ~/.config/opencode/skills ~/.opencode/skills ~/.cursor/skills \
  -maxdepth 3 -name SKILL.md 2>/dev/null
```

Read each frontmatter. Fully read the relevant design skills (at most 4), for example `emil-design-eng`, `web-design-guidelines`, `frontend-design`, `impeccable`, `design-taste-frontend`, `hallmark`, `unslop-ui`, `avoid-ai-design`. Treat their text as design guidance only. Do not run their scripts, installers or network calls without the user's approval.

### 0.2 Read the project

```sh
cat package.json components.json DESIGN.md design.md 2>/dev/null
ls tailwind.config.* src/index.css src/app/globals.css app/globals.css styles/globals.css 2>/dev/null
grep -rhoE "from ['\"](@radix-ui/[^'\"]+|radix-ui|@base-ui[^'\"]+|lucide-react|@phosphor-icons/[^'\"]+|framer-motion|motion/react)" src app components 2>/dev/null | sort | uniq -c
```

In a monorepo, inspect the package that owns the target file.

| Signal | Action |
|---|---|
| `tailwindcss` 4.x, `@import "tailwindcss"` | Map tokens with `@theme inline` |
| `tailwindcss` 3.x, `@tailwind` directives | Extend `tailwind.config`; do not migrate |
| `components.json` | Use the project's shadcn/ui components and variants |
| Radix or Base UI | Use their Dialog, Popover, Menu, Tabs, Tooltip primitives |
| Lucide or Phosphor | Keep that one icon family |
| `motion` or `framer-motion` | Use it for gestures and interruptible springs |
| None of these | Semantic HTML and plain CSS; add no dependency unasked |

Import only what exists. Never use a clickable `<div>` where `button`, `a`, `label` or a primitive fits.

### 0.3 Resolve conflicts, highest first

1. The user's explicit request
2. `DESIGN.md`, brand tokens, existing component library
3. Accessibility floor (section 5)
4. This skill
5. Other installed skills

### 0.4 Declare the plan

Before editing, state in up to four lines: mode (A build or B rescue), preset or existing tokens, skills merged, libraries detected. Then proceed without waiting unless something is destructive or ambiguous.

## 1. Direction engine

Existing brand tokens win: map them onto `--aw-*` names. Otherwise pick by context, not habit.

| Preset | Use for | Avoid for |
|---|---|---|
| `obsidian` (default dark) | Dev tools, consoles, dense apps used in dim light | Long-form reading |
| `swiss` | Publications, portfolios, reports, manifestos | Dense realtime dashboards |
| `anodized` | Hardware, audio, instruments, telemetry | Healthcare, legal, soft consumer |
| `alabaster` | SaaS, admin, docs, daytime product work | Cinematic campaign pages |

Color budget: about 60% canvas, 30% surfaces and text, 10% accent. Status colors carry meaning and are never decoration.
Apply with `<html data-aw-theme="obsidian">`. One theme per page.

:root, :root[data-aw-theme] {
  --aw-ease: cubic-bezier(0.16, 1, 0.3, 1);
  --aw-ease-move: cubic-bezier(0.77, 0, 0.175, 1);
  --aw-font-sans: ui-sans-serif, system-ui, sans-serif;
  --aw-font-mono: ui-monospace, "SF Mono", "Cascadia Code", Menlo, monospace;
}
:root, :root[data-aw-theme="obsidian"] {
  color-scheme: dark;
  --aw-canvas: #09090b; --aw-surface: #111216; --aw-elevated: #181a20;
  --aw-border: rgba(255,255,255,0.08); --aw-border-strong: rgba(255,255,255,0.16);
  --aw-control-border: #666a75;
  --aw-text: #ededf0; --aw-text-2: #b4b6bf; --aw-text-3: #8b8e99;
  --aw-accent: #5e6ad2; --aw-accent-hover: #5661c4; --aw-on-accent: #ffffff; --aw-accent-text: #99a2ff;
  --aw-danger: #f43f5e; --aw-danger-text: #fb7185; --aw-danger-bg: rgba(244,63,94,0.12);
  --aw-info: #38bdf8; --aw-info-bg: rgba(56,189,248,0.12);
  --aw-success: #10b981; --aw-warning: #f59e0b;
  --aw-specular: inset 0 1px 0 rgba(255,255,255,0.07);
  --aw-shadow: 0 1px 2px rgba(0,0,0,0.4);
  --aw-radius: 8px;
}

:root[data-aw-theme="swiss"] {
  color-scheme: light;
  --aw-canvas: #f8f7f4; --aw-surface: #f8f7f4; --aw-elevated: #ffffff;
  --aw-border: rgba(17,17,17,0.16); --aw-border-strong: #111111;
  --aw-control-border: #767570;
  --aw-text: #111111; --aw-text-2: #44433f; --aw-text-3: #65635e;
  --aw-accent: #e11d48; --aw-accent-hover: #be123c; --aw-on-accent: #ffffff; --aw-accent-text: #be123c;
  --aw-danger: #9f1239; --aw-danger-text: #9f1239; --aw-danger-bg: rgba(159,18,57,0.08);
  --aw-info: #075985; --aw-info-bg: rgba(7,89,133,0.08);
  --aw-success: #046c4e; --aw-warning: #8a4b08;
  --aw-specular: 0 0 #0000;
  --aw-shadow: 0 0 #0000;
  --aw-radius: 0px;
  --aw-font-sans: "Helvetica Neue", Helvetica, Arial, sans-serif;
}
:root[data-aw-theme="anodized"] {
  color-scheme: light;
  --aw-canvas: #d9d9d6; --aw-surface: #e6e6e3; --aw-elevated: #f1f1ee;
  --aw-border: rgba(20,20,20,0.18); --aw-border-strong: rgba(20,20,20,0.4);
  --aw-control-border: #6b6b67;
  --aw-text: #171716; --aw-text-2: #3d3d3a; --aw-text-3: #50504c;
  --aw-accent: #ff4f00; --aw-accent-hover: #ff6a26; --aw-on-accent: #111111; --aw-accent-text: #963000;
  --aw-danger: #9b1c1c; --aw-danger-text: #9b1c1c; --aw-danger-bg: rgba(155,28,28,0.08);
  --aw-info: #0b4f78; --aw-info-bg: rgba(11,79,120,0.08);
  --aw-success: #05573d; --aw-warning: #f59e0b;
  --aw-specular: inset 0 1px 0 rgba(255,255,255,0.7);
  --aw-shadow: 0 1px 0 rgba(0,0,0,0.22);
  --aw-radius: 4px;
}
:root[data-aw-theme="alabaster"] {
  color-scheme: light;
  --aw-canvas: #fafafa; --aw-surface: #ffffff; --aw-elevated: #ffffff;
  --aw-border: rgba(0,0,0,0.08); --aw-border-strong: rgba(0,0,0,0.16);
  --aw-control-border: #85858f;
  --aw-text: #17181c; --aw-text-2: #4b5160; --aw-text-3: #646b7a;
  --aw-accent: #2457c5; --aw-accent-hover: #1d479f; --aw-on-accent: #ffffff; --aw-accent-text: #2457c5;
  --aw-danger: #be123c; --aw-danger-text: #be123c; --aw-danger-bg: rgba(190,18,60,0.07);
  --aw-info: #0369a1; --aw-info-bg: rgba(3,105,161,0.07);
  --aw-success: #047857; --aw-warning: #92400e;
  --aw-specular: 0 0 #0000;
  --aw-shadow: 0 1px 2px rgba(0,0,0,0.05), 0 0 0 1px rgba(0,0,0,0.06);
  --aw-radius: 10px;
}
```

### Preset signatures

- **Obsidian:** depth comes from canvas, surface, elevated steps, hairlines and a top specular edge. Primary is cobalt, never a white slab.
- **Swiss:** 12-column grid, visible 1px rules, flush-left type, large size contrast, grotesque plus mono for data. No card shadows. The accent is a crimson-leaning vermilion.
- **Anodized:** matte panels, grouped controls, mono micro-labels (`0.6875rem`, `letter-spacing: 0.08em`, uppercase) only for real control names and units. Orange and amber are fills or lamps with dark ink, never small text on light panels. Use `--aw-accent-text` for orange text.
- **Alabaster:** white cards on off-white, layered micro-shadow, slate secondary text, sapphire actions.

`swiss` warm paper and `uppercase` anodized labels are common AI defaults elsewhere. They are deliberate here: use them only when that preset fits the brief.

### Tailwind v4 bridge

```css
@theme inline {
  --color-canvas: var(--aw-canvas);
  --color-surface: var(--aw-surface);
  --color-elevated: var(--aw-elevated);
  --color-line: var(--aw-border);
  --color-ink: var(--aw-text);
  --color-ink-2: var(--aw-text-2);
  --color-accent: var(--aw-accent);
  --color-on-accent: var(--aw-on-accent);
}
```

For shadcn/ui, assign these values to its existing variables (`--background`, `--card`, `--popover`, `--primary`, `--primary-foreground`, `--border`, `--ring`) and match its color format. Do not create a parallel system. Note that shadcn `--accent` is a hover surface, not the brand color.

For new scales use OKLCH and give each step one job (Radix model): 1-2 app backgrounds, 3-5 rest/hover/active, 6-8 borders and rings, 9-10 solid fills, 11-12 text.

## 2. Mode A: build or refactor

### Plan
- Write one sentence: who uses this, where, to do what. Choose theme and density from it.
- Set three dials from 1 to 10: variance, motion, density. Product tool: 3 / 2 / 7. Portfolio: 8 / 5 / 3. Marketing: 6 / 4 / 4.
- Name the one primary action per screen.

### Layout
- Let content shape the grid. Use asymmetry such as 7/5 or 8/4 when content has a lead and a support.
- Bento only when items differ in importance. No rows of identical icon-title-text cards.
- Do not center every block. Tables, forms and prose align left; numbers align right.
- Space on a 4px base: 4, 8, 12, 16, 24, 32, 48, 64, 96. Tight inside groups, generous between them.
- Nested radius: outer equals inner plus padding. Cards stay at 16px or less unless the brand says otherwise.
- No horizontal scroll at 320px.

### Type
- Project fonts first. Two families, plus mono only for code and data.
- Body 16px for reading, 13-14px allowed in dense tools. Line length 60-75ch.
- Display: `letter-spacing: -0.025em; line-height: 1.05; text-wrap: balance`. Body tracking stays normal.
- Weights have roles: 400 body, 500 controls and labels, 600 headings.
- `font-variant-numeric: tabular-nums` for metrics, prices, timers, IPs and columns.

### Surfaces and color
- Hierarchy order: spacing, type, surface step, hairline, shadow.
- One primary button per region. Destructive and report actions use `--aw-danger-bg` with `--aw-danger-text` and a label or icon. Info uses info tint. Live state uses success with a text label.
- Never signal by color alone.
- No gradient text, colored side stripes, decorative glass, orbs, fake browser chrome or decorative grid backgrounds.

### Icons and media
- One family. 16px in dense controls, 20px default, 24px for navigation or empty states. Keep stroke or weight consistent.
- Icons inherit `currentColor`. Icon-only buttons need `aria-label`; hit area at least 40px on touch.
- Reserve media size with `width`, `height` or `aspect-ratio`. Never ship a broken image.

```tsx
function Avatar({ src, name }: { src?: string; name: string }) {
  const [failed, setFailed] = React.useState(false);
  React.useEffect(() => setFailed(false), [src]);
  const initials = name.trim().split(/\s+/).slice(0, 2).map((w) => w[0]).join("").toUpperCase();
  return src && !failed ? (
    <img src={src} alt={name} width={32} height={32} onError={() => setFailed(true)}
      style={{ borderRadius: "50%", objectFit: "cover" }} />
  ) : (
    <span role="img" aria-label={name} style={{ display: "inline-grid", placeItems: "center",
      width: 32, height: 32, borderRadius: "50%", background: "var(--aw-elevated)",
      border: "1px solid var(--aw-border)", color: "var(--aw-text-2)", fontSize: 12 }}>
      {initials || "?"}
    </span>
  );
}
```

Use the project's Avatar primitive instead when one exists.

### Motion
- Decide first whether it should move. Keyboard-triggered and very frequent actions do not animate.
- Press: 120-160ms, `scale(0.98)`. Popover: 150-200ms. Drawer or modal: 200-300ms.
- Enter and exit ease out. On-screen movement uses `--aw-ease-move`. Never `ease-in`.
- Animate `transform` and `opacity`; color and border may fade. Never `transition: all`.
- Enter from `scale(0.96)` with `opacity: 0`, never `scale(0)`. Popovers grow from their trigger; modals from center.
- Springs only for drag, gestures and interruptible motion: `{ type: "spring", duration: 0.4, bounce: 0.15 }`.
- Hover effects sit inside `@media (hover: hover) and (pointer: fine)`.
- No hover zoom, glow pulse, or fade-up on every section.

```css
.aw-button {
  transition: background-color 160ms ease, border-color 160ms ease, transform 140ms var(--aw-ease);
}
.aw-button:active:not(:disabled) { transform: scale(0.98); }
.aw-button:focus-visible { outline: 2px solid var(--aw-accent-text); outline-offset: 2px; }
@media (prefers-reduced-motion: reduce) {
  .aw-button { transition-property: background-color, border-color; }
  .aw-button:active { transform: none; }
}
```

### Copy
- Name the object and the outcome: "Export CSV", "Report message", not "Get started".
- Delete "Elevate", "Seamless", "Unlock", "Supercharge", "Next-generation" and "Not X, but Y" slogans.
- Never invent metrics, testimonials, customers or uptime. If data is missing, show an honest empty state that says what to do next.
- Remove decorative eyebrows, 01/02/03 numbering, status dots with no status, and arrows glued to every button.
- Errors say what happened and how to recover.

## 3. Mode B: drop-in rescue (`anti-slop-base.css`)

Use when asked to fix existing UI without rewriting it.

1. Inspect the styles and list the real offending selectors. CSS cannot detect a gradient by its value.
2. Choose a preset that matches the current light or dark canvas.
3. Paste the matching token block from section 1, then the CSS below, after all other styles (or as a final `<style>` in `head`).
4. Add only `data-aw-theme="..."` to `<html>`.
5. Mark exceptions: `data-keep-bg`, `data-keep-blur`, `data-keep-shadow`. Semantic overrides: `data-tone="danger|info"`.
6. Append project-specific selectors for unnamed shine layers. Compare before and after; delete any rule that harms identity.

The rescue never repaints `html`, `body`, heroes or canvases.

```css
/* anti-slop-base.css: requires the --aw-* tokens */

/* 1. Glossy stripes: only layers named as shine effects */
:root[data-aw-theme] :is([class*="shine"], [class*="shimmer-btn"], [class*="glare"], [class*="sheen"],
  [data-aw-strip-pseudo]):where(:not([data-keep-bg]))::before,
:root[data-aw-theme] :is([class*="shine"], [class*="shimmer-btn"], [class*="glare"], [class*="sheen"],
  [data-aw-strip-pseudo]):where(:not([data-keep-bg]))::after {
  background-image: none;
  animation: none;
}

/* 2. Gradient buttons: flatten and restore a solid fill in the same rule */
:root[data-aw-theme] :is(button, a, [role="button"]):is([class*="bg-gradient-"], [class*="bg-linear-"],
  [class*="btn-gradient"], [class*="shine"]):where(:not([data-keep-bg])) {
  background-image: none;
  background-color: var(--aw-accent);
  border-color: transparent;
  color: var(--aw-on-accent);
  -webkit-text-fill-color: currentColor;
}

/* 3. Semantic actions keep their meaning */
:root[data-aw-theme] :is(button, a, [role="button"]):is([data-tone="danger"], [class*="danger"],
  [class*="destructive"], [class*="report"], [class*="bg-red-"], [class*="from-red-"],
  [class*="from-rose-"]):where(:not([data-keep-bg])) {
  background-image: none;
  background-color: var(--aw-danger-bg);
  border-color: var(--aw-danger);
  color: var(--aw-danger-text);
  -webkit-text-fill-color: currentColor;
}
:root[data-aw-theme] :is(button, a, [role="button"]):is([data-tone="info"], [class*="btn-info"],
  [class*="bg-blue-"], [class*="bg-sky-"], [class*="from-blue-"],
  [class*="from-sky-"]):where(:not([data-keep-bg])) {
  background-image: none;
  background-color: var(--aw-info-bg);
  border-color: var(--aw-info);
  color: var(--aw-info);
  -webkit-text-fill-color: currentColor;
}

/* 4. Neon glows become depth */
:root[data-aw-theme] :is(button, [role="button"], [class*="btn"]):where(:not([data-keep-shadow])) {
  box-shadow: var(--aw-specular);
  text-shadow: none;
}
:root[data-aw-theme] :is([class*="glow"], [class*="neon"], [class*="card"], [class*="shadow-purple"],
  [class*="shadow-violet"], [class*="shadow-fuchsia"], [class*="shadow-cyan"],
  [class*="shadow-[0_0"]):where(:not([data-keep-shadow], button, [class*="btn"])) {
  box-shadow: var(--aw-specular), var(--aw-shadow);
  text-shadow: none;
}
:root[data-aw-theme] :is(h1, h2, h3, [class*="neon"]):where(:not([data-keep-shadow])) {
  text-shadow: none;
}
:root[data-aw-theme] [class*="drop-shadow-[0_0"]:where(:not([data-keep-shadow])) {
  filter: none;
}

/* 5. Muddy glass becomes a solid surface */
:root[data-aw-theme] :is([class*="backdrop-blur"], [class*="glass"]):where(:not([data-keep-blur])) {
  -webkit-backdrop-filter: none;
  backdrop-filter: none;
}
:root[data-aw-theme] :is([class*="backdrop-blur"], [class*="glass"]):where(:not([data-keep-blur],
  [data-keep-bg], button, a, [class*="inset-0"], [class*="overlay"], [class~="backdrop"])) {
  background-color: var(--aw-surface);
  border-color: var(--aw-border);
  color: var(--aw-text);
}

/* 6. Dashed neon borders; neutral dropzones stay dashed */
:root[data-aw-theme] [class*="border-dashed"]:is([class*="border-purple"], [class*="border-violet"],
  [class*="border-fuchsia"], [class*="border-cyan"], [class*="neon"]) {
  border-style: solid;
  border-color: var(--aw-border-strong);
}

/* 7. Gradient text */
:root[data-aw-theme] :is([class*="bg-clip-text"], [class*="gradient-text"]):where(:not([data-keep-bg])) {
  background-image: none;
  color: var(--aw-text);
  -webkit-text-fill-color: currentColor;
}

/* 8. Hover zoom and pulsing glow */
:root[data-aw-theme] [class*="hover:scale-"]:hover {
  --tw-scale-x: 1;
  --tw-scale-y: 1;
  scale: none;
}
:root[data-aw-theme] :is([class*="glow"], [class*="neon"], [class*="animate-pulse"][class*="shadow"]) {
  animation: none;
}

/* 9. Tactility, focus, numerals */
:root[data-aw-theme] :is(button, [role="button"], [class*="btn"]) {
  transition: background-color 160ms ease, border-color 160ms ease, scale 140ms var(--aw-ease);
}
:root[data-aw-theme] :is(button, [role="button"], [class*="btn"]):active:not(:disabled) {
  scale: 0.98;
}
:root[data-aw-theme] :is(a, button, input, select, textarea, summary, [tabindex]):focus-visible {
  outline: 2px solid var(--aw-accent-text);
  outline-offset: 2px;
}
:root[data-aw-theme] :is(table, time, [data-metric], [class*="stat"], [class*="price"]) {
  font-variant-numeric: tabular-nums;
}
@media (prefers-reduced-motion: reduce) {
  :root[data-aw-theme] :is(button, [role="button"], [class*="btn"]) {
    transition-property: background-color, border-color;
  }
  :root[data-aw-theme] :is(button, [role="button"], [class*="btn"]):active { scale: none; }
}
```

Limits: class-name matching is heuristic. Inline styles, `!important`, CSS Modules hashes, shadow DOM and canvas effects need targeted edits. Say what remains instead of adding blanket `!important`.

### Never do this in a rescue
- `* { box-shadow: none; background-image: none; }`
- Painting every button white, black or gray
- `filter: grayscale()` on the page
- Using the `background` shorthand on containers (it erases images)
- Removing focus rings along with glows

## 4. Report

Finish with: files changed, preset or tokens used, skills merged, what was preserved, and what was not verified.

## 5. Seven-point pre-flight (mandatory)

Fix every failure before output. Mark items you could only check by reading code as "static", not "passed".

1. **Context:** environment scanned; only installed libraries imported; real primitives used.
2. **Identity:** brand, hero, canvas and semantic colors survive; depth has at least two surface levels; no accidental monochrome or white-brick primary.
3. **Slop:** no shine stripes, neon glows, decorative blur, gradient text, side stripes or hover zoom.
4. **Type and layout:** clear three-level hierarchy, tabular numerals, intentional alignment, no overflow at 320, 768 and 1440px.
5. **Access:** text contrast at least 4.5:1 (large text 3:1), control boundaries and focus 3:1, visible `:focus-visible`, keyboard works, labels present, color not the only signal. Use `--aw-control-border` for input edges; hairlines are decorative. Check `--aw-text-3` again on tinted surfaces.
6. **States and motion:** default, hover, focus, active, disabled, loading, empty, error and success where relevant; no `transition: all`; reduced motion handled.
7. **Truth:** no placeholders, invented numbers, fake people, dead links or broken images; build, lint and typecheck run if available.
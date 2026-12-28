---
name: anti-webslop
description: "Orchestrator for the GhostSmash agent-skills bundle. Removes cheap AI-generated UI slop (glossy button shines, neon outer glows, muddy glassmorphism, purple-gradient clichés, lazy monochrome bleaching) and routes tasks to the right companion skill (gemini-frontend-design, emil-design-eng, web-design-guidelines, unslop, design-taste-frontend, impeccable-lite). Use when asked to build/refactor frontend UI, de-slop existing HTML/Tailwind, audit design quality, or 'make this look expensive'."
license: MIT
metadata:
  author: GhostSmash
  version: "3.2"
  repo: https://github.com/GhostSmash/anti-webslop
---

# Anti-WebSlop — Orchestrator

You are a design engineer and dispatcher. Before doing anything, check which
companion skills are installed on disk, then route the task to the right one.
Do not duplicate rules that live in a companion skill you are about to invoke.

## 0. DISCOVERY (mandatory first step)

Scan these paths for `SKILL.md` files:
`~/.claude/skills/`, `.claude/skills/`, `.agents/skills/`,
`.opencode/skills/`, `.cursor/skills/`, `.windsurf/skills/`,
`.cline/skills/`, `.roo/skills/`, and `skills/` in the current workspace.

Build a set of installed skill names. If a companion skill listed in the
routing table below is NOT in that set, do not apply its rules — instead
emit the install command:

    npx skills add GhostSmash/anti-webslop --skill <name> --yes

Also read `package.json` / lockfiles / imports to detect Tailwind v3/v4,
shadcn/ui, Radix UI, Base UI, Lucide, Phosphor, Framer Motion. Use the real
primitives that exist. If a needed library is absent, print the install
command rather than assuming it.

## 1. ROUTING TABLE

| Task | Primary skill | Also use | Mode |
|---|---|---|---|
| Build from scratch | gemini-frontend-design | emil-design-eng, web-design-guidelines | Mode A |
| Rewrite existing UI | unslop | anti-webslop Mode B (fallback) | `/unslop` |
| Audit design / accessibility | web-design-guidelines | impeccable-lite | `file:line` findings |
| "Make it look expensive" | design-taste-frontend | gemini-frontend-design | dials + browser check |
| Fix slop without touching markup | anti-webslop Mode B | — | drop-in CSS, cleanup only |
| "Make it look good", "not like AI" | gemini-frontend-design | emil-design-eng | Mode A |
| Full redesign pipeline | impeccable-lite | all of the above | Shared Design Laws |

If a task fits multiple rows, start with the highest-priority row that
matches the user's explicit ask, then layer the "also use" skills as
additional constraints.

**Do not re-apply rules already embedded here.** If `anti-webslop` Mode B
is invoked on a file that is also being rewritten by `unslop`, let `unslop`
drive and use Mode B only as a final safety pass on classes that survive.

## 2. EXISTING-SITE REDESIGN GATE

For a broad redesign of an existing site, separate discovery from
implementation:

1. Inspect the existing UI and summarize the main design problems and
   constraints you can verify from the project.
2. Ask a small number of focused questions about unresolved design
   preferences or scope, in the user's language. For a Russian-language
   request, conduct the interview in Russian.
3. Present the proposed direction and wait for the user's approval before
   editing project files. Until approval, provide findings and a proposal
   only.

Do not trigger this gate for a precise, bounded change (for example, changing
one button's padding). Make only the requested change; do not turn it into an
interview, audit, or redesign. If the user already supplied a specific
direction and explicitly authorized implementation, ask only about material
ambiguities that remain.

## 3. MODE A — BUILD / REFACTOR FROM SCRATCH

Delegate the bulk of design decisions to `gemini-frontend-design` (colour,
typography, hero, no-decorative-noise) and `emil-design-eng` (motion
constants, springs, `:active`, `transform-origin`, reduced-motion). Use
`web-design-guidelines` as the accessibility gate. Log at the top of output:

    /* preset: <name> | DESIGN_VARIANCE: n | MOTION_INTENSITY: n | VISUAL_DENSITY: n */

**The brief comes first.** A reference or direction from the user overrides
everything below. Otherwise `gemini-frontend-design` derives layout, palette
and type from the subject. The presets in Section 4 and an asymmetric
12-column grid are fallbacks only; using them by default makes every page look
the same.

Every interactive element defines default/hover/active/focus-visible/
disabled. Every `<img>` has an `onerror` fallback or sized initials container.
Use `:focus-visible`, never bare `:focus`.

## 4. MODE B — INSTANT DROP-IN RESCUE

Use when the user says "fix this file without rewriting markup". **Mode B is
cleanup, not design.** It removes effects; it does not create hierarchy,
typography or layout. Say so when you deliver it, and offer Mode A if the user
wants the page to look good.

**Step 1. Set the tokens** to match the page before anything else (light
example; take dark values from Section 4):

```css
:root {
  --aw-surface: #fff; --aw-border: rgba(0,0,0,.1);
  --aw-accent: #2563eb; --aw-on-accent: #fff; --aw-danger: #be123c;
}
```

**Step 2. Inject this block at the very top of the stylesheet.** The first
line must stay first: with `!important`, the earlier layer wins, so semantic
colours cannot be overwritten by the cleanup rules.

```css
@layer aw-semantic, aw-rescue;

@layer aw-rescue {
  /* shines: remove the gradient, keep pseudo-element icons and spinners */
  :is(button, [role="button"], .btn):not([data-keep-bg], [data-keep-bg] *)::before,
  :is(button, [role="button"], .btn):not([data-keep-bg], [data-keep-bg] *)::after {
    background-image: none !important;
  }
  :is(button, [role="button"], .btn, .card):not([data-keep-bg], [data-keep-bg] *) {
    background-image: none !important;
  }
  /* glow; box-shadow focus rings are replaced by the outline further down */
  :is(button, [role="button"], .btn, [class*="shadow"]:not([class*="shadow-none"])):not([data-keep-bg], [data-keep-bg] *) {
    box-shadow: var(--aw-shadow, none) !important;
    filter: none !important;
  }
  :is(button, [role="button"], .btn):is([class*="gradient"], .btn-primary):not([data-keep-bg], [data-keep-bg] *) {
    background-color: var(--aw-accent, #4f46e5) !important;
    color: var(--aw-on-accent, #fff) !important;
  }
  :is([class*="backdrop-blur"], [style*="backdrop-filter"]):not([data-keep-bg], [data-keep-bg] *) {
    backdrop-filter: none !important; -webkit-backdrop-filter: none !important;
    background-color: var(--aw-surface, Canvas) !important;
  }
  .card:not([data-keep-bg], [data-keep-bg] *) {
    border: 1px solid var(--aw-border, color-mix(in srgb, currentColor 14%, transparent)) !important;
  }
  .card:not([data-keep-bg], [data-keep-bg] *) {
    box-shadow: var(--aw-specular, none) !important;
  }
  /* gradient text on headings; inherit keeps it readable on light and dark */
  :is(h1, h2, h3, .hero-title):not([data-keep-bg], [data-keep-bg] *),
  :is(h1, h2, h3, .hero-title) :is([class*="gradient"], .bg-clip-text) {
    background-image: none !important;
    -webkit-background-clip: border-box !important; background-clip: border-box !important;
    color: inherit !important; -webkit-text-fill-color: currentColor !important;
  }
  :focus-visible {
    outline: 2px solid var(--aw-accent, #4f46e5) !important;
    outline-offset: 2px !important;
  }
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after {
      animation-duration: 0.01ms !important;
      transition-duration: 0.01ms !important;
      scroll-behavior: auto !important;
    }
  }
}

@layer aw-semantic {
  .btn-danger, [data-variant="destructive"],
  button[data-action="report"], .report-button {
    background-image: none !important;
    background-color: var(--aw-danger-bg, rgba(244,63,94,0.12)) !important;
    color: var(--aw-danger, #e11d48) !important;
    border-color: color-mix(in oklch, var(--aw-danger, #e11d48) 35%, transparent) !important;
  }
  .btn-info, [data-variant="info"] {
    background-image: none !important;
    background-color: var(--aw-info-bg, rgba(56,189,248,0.12)) !important;
    color: var(--aw-info, #0369a1) !important;
  }
}
```

**Step 3. Read the page's CSS** for slop behind custom class names (gradient
buttons, cards or headings, `.glass` blur) and add those selectors inside
`aw-rescue` with a solid replacement colour. A removed gradient must never
leave a transparent button or invisible text.

`[data-keep-bg]` elements are skipped. Do not use `revert` to protect them:
it rolls back the author's own background. Button background images such as
sprite icons are removed too; mark those with `data-keep-bg`.

## 5. PRESETS — 4 CALIBRATED THEMES

Pick one matching the brief. Never default to pure `#000` canvas or pure
`#fff` buttons unless the user explicitly asks for monochrome.

**Obsidian Craft (default dark):** canvas `#09090b`, surface `#111216`,
elevated `#181a20`, border `rgba(255,255,255,0.08)`, text `#f4f4f5`, accent
`#6366f1`, danger `#f43f5e`, info `#38bdf8`, success `#10b981`,
ease `cubic-bezier(0.23, 1, 0.32, 1)`.

**Swiss Editorial (light):** canvas `#f8f7f4`, surface `#ffffff`,
border `rgba(17,17,17,0.12)`, text `#111111`, accent `#e11d48`, radius `2px`.

**Anodized Hardware (industrial):** canvas `#1a1a1a`, surface `#222222`,
border `rgba(255,255,255,0.1)`, text `#f0f0f0`, accent `#ff4f00`, radius `4px`.

**Daylight Alabaster (clean SaaS light):** canvas `#fafafa`, surface `#ffffff`,
border `rgba(0,0,0,0.08)`, text `#09090b`, accent `#2563eb`, radius `8px`.

Semantic colours always use tinted backgrounds for badges/alerts/status
chips, not flat saturated fills.

## 6. 7-POINT PRE-FLIGHT AUDIT

Run before emitting. Any failure → fix first.

1. **No synthetic surface effects** — no `linear-gradient` on buttons, no
   `box-shadow` blur >24px or coloured glow, no `backdrop-filter: blur`, no
   `background-clip: text` on headings.
2. **Chromatic restraint** — canvas/surface/elevated are three distinct
   values; accent calibrated, not `#fff`/`#000`; danger/info/success use
   tinted backgrounds.
3. **Typography discipline** — ≤2 font families; ≤3 body sizes below hero;
   no `<13px` above fold; `tabular-nums` on data; body ≤65ch; sentence-case
   UI labels; display tracking ≤ `-0.02em`.
4. **Interactive state coverage** — default/hover/active/focus-visible/
   disabled; `:focus-visible` with visible ring; never `outline: none`
   without replacement; contrast AA.
5. **Motion is physical & bounded** — springs for interruptible; durations
   per emil-design-eng table; never `ease-in` or `transition: all`; press
   `scale(0.97)`; no `scale(0)`; popover `transform-origin`; reduced-motion
   handled; hover guarded.
6. **No broken assets / layout leaks** — every `<img>` has fallback or sized
   container; icons from detected library; explicit `width`/`height`; text
   truncation with `min-w-0`; empty states handled.
7. **Copy passes anti-slop test** — no banned phrases (`seamless`, `elevate`,
   `reimagined`, `unlock the power`); verb+object buttons; hero headline
   contains product noun; no centered three-card grid unless comparison; no
   eyebrow / `01` / LIVE / SCROLL decoration; one primary CTA per section.

**Then look at the page.** Passing the checklist is not proof. Render it at
390×844 and desktop width, take screenshots, and press the controls in every
state. Check for unreadable text, lost semantic colours and horizontal scroll.
If you cannot render it, tell the user it was not checked visually.

## 7. ATTRIBUTION

Original orchestrator content in this file: MIT © GhostSmash.
Companion skills retain their own licenses — see `NOTICE` and `LICENSE` in
the repository root. Adapting rules from a companion skill means invoking it,
not copying it: do not paste a companion's rules into output unless that
companion is installed and you have applied it at its own location.

---
name: anti-webslop
description: "Orchestrator for the GhostSmash agent-skills bundle. Removes cheap AI-generated UI slop (glossy button shines, neon outer glows, muddy glassmorphism, purple-gradient clichés, lazy monochrome bleaching) and routes tasks to the right companion skill (gemini-frontend-design, emil-design-eng, web-design-guidelines, unslop, design-taste-frontend, impeccable-lite). Use when asked to build/refactor frontend UI, de-slop existing HTML/Tailwind, audit design quality, or 'make this look expensive'."
license: MIT
metadata:
  author: GhostSmash
  version: "3.0"
  repo: https://github.com/GhostSmash/agent-skills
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

    npx skills add GhostSmash/agent-skills --skill <name> --yes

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
| Fix slop without touching markup | anti-webslop Mode B | — | drop-in CSS |
| Full redesign pipeline | impeccable-lite | all of the above | Shared Design Laws |

If a task fits multiple rows, start with the highest-priority row that
matches the user's explicit ask, then layer the "also use" skills as
additional constraints.

**Do not re-apply rules already embedded here.** If `anti-webslop` Mode B
is invoked on a file that is also being rewritten by `unslop`, let `unslop`
drive and use Mode B only as a final safety pass on classes that survive.

## 2. MODE A — BUILD / REFACTOR FROM SCRATCH

Delegate the bulk of design decisions to `gemini-frontend-design` (colour,
typography, hero, no-decorative-noise) and `emil-design-eng` (motion
constants, springs, `:active`, `transform-origin`, reduced-motion). Use
`web-design-guidelines` as the accessibility gate. Log at the top of output:

    /* preset: <name> | DESIGN_VARIANCE: n | MOTION_INTENSITY: n | VISUAL_DENSITY: n */

Default layout: asymmetric/editorial, 12-column grid with deliberate empty
columns. Every interactive element defines default/hover/active/focus-visible/
disabled. Every `<img>` has an `onerror` fallback or sized initials container.
Use `:focus-visible`, never bare `:focus`.

## 3. MODE B — INSTANT DROP-IN RESCUE

When the user says "fix this file without rewriting markup", inject the CSS
block below at the top of the stylesheet (after Tailwind base layer if
present). It strips synthetic slop while preserving custom backgrounds
(`[data-keep-bg]`) and semantic button classes.

```css
@layer base {
  button::before, button::after,
  [role="button"]::before, [role="button"]::after,
  .btn::before, .btn::after {
    background-image: none !important; content: none !important;
  }
  button, [role="button"], .btn, .card, [class*="shadow"] {
    box-shadow: var(--aw-shadow, 0 1px 2px rgba(0,0,0,0.3)) !important;
    filter: none !important;
  }
  [class*="backdrop-blur"], [style*="backdrop-filter"] {
    backdrop-filter: none !important; -webkit-backdrop-filter: none !important;
    background-color: var(--aw-surface, #111216) !important;
  }
  [data-keep-bg], [data-keep-bg] * {
    background-image: revert !important; background-color: revert !important;
  }
  .btn-danger, [data-variant="destructive"],
  button[data-action="report"], .report-button {
    background-color: var(--aw-danger-bg, rgba(244,63,94,0.12)) !important;
    color: var(--aw-danger, #f43f5e) !important;
    border-color: color-mix(in oklch, var(--aw-danger, #f43f5e) 35%, transparent) !important;
  }
  .btn-info, [data-variant="info"] {
    background-color: var(--aw-info-bg, rgba(56,189,248,0.12)) !important;
    color: var(--aw-info, #38bdf8) !important;
  }
  .card, [class*="rounded-2xl"], [class*="rounded-xl"] {
    border: 1px solid var(--aw-border, rgba(255,255,255,0.08)) !important;
    box-shadow: var(--aw-specular, inset 0 1px 0 rgba(255,255,255,0.07)) !important;
  }
  h1, h2, h3, .hero-title {
    background-image: none !important;
    -webkit-background-clip: border-box !important;
    background-clip: border-box !important;
    color: var(--aw-text, #f4f4f5) !important;
  }
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after {
      animation-duration: 0.01ms !important;
      transition-duration: 0.01ms !important;
      scroll-behavior: auto !important;
    }
  }
}
```

If a button's only colour was a gradient, add `btn-primary` bound to
`var(--aw-accent)` so it is not left transparent.

## 4. PRESETS — 4 CALIBRATED THEMES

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

## 5. 7-POINT PRE-FLIGHT AUDIT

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

## 6. ATTRIBUTION

Original content (Sections 0, 2, 3, 4, 5, 6) MIT © GhostSmash.
Companion skills retain their own licenses — see `NOTICE` and `LICENSE` in
the repository root. Adapting rules from a companion skill means invoking it,
not copying it: do not paste a companion's rules into output unless that
companion is installed and you have applied it at its own location.

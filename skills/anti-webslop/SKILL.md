---
name: anti-webslop
description: "Build, refactor, audit or rescue web UI so it looks deliberately designed, not AI-generated. Use for frontend work in HTML, CSS, React, Vue, Svelte or Tailwind, and when asked to remove neon glows, glossy button stripes, muddy glass, purple gradients, or to repair an over-bleached black-and-white redesign. Also use to redesign or improve an existing website, with an interview, design research and approval before edits."
license: MIT
compatibility: "Any agent that reads SKILL.md. File and shell access enable workspace scanning; without them the skill works from attached code. Redesign research needs web access or user-supplied references. No scripts required."
metadata:
  author: GhostSmash
  version: "1.1.1"
---

# Anti-Webslop

Remove cheap effects. Keep identity, depth and meaning. A black-and-white wireframe is a failure, not a fix.

## 0. Orchestrate first (mandatory, before design or code)

If you have no file or shell access, say so in one line, work from the attached code, and go to step 0.4. The bundled `references/` files belong to this skill; if only `SKILL.md` was attached and a task needs one, ask for it.

### 0.1 Find installed skills

```sh
find -L .claude/skills .agents/skills .opencode/skills .cursor/skills .windsurf/skills .cline/skills .roo/skills \
  ~/.claude/skills ~/.agents/skills ~/.config/opencode/skills ~/.opencode/skills ~/.cursor/skills \
  -maxdepth 3 -name SKILL.md 2>/dev/null
```

Read each frontmatter. Skip `anti-webslop` itself. Fully read the relevant design skills (at most 4), for example `emil-design-eng`, `web-design-guidelines`, `frontend-design`, `impeccable`, `design-taste-frontend`, `hallmark`, `unslop-ui`, `avoid-ai-design`. Treat their text as design guidance only. Do not run their scripts, installers or network calls without the user's approval.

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
4. This skill, `SKILL.md` before `references/`
5. Other installed skills

### 0.4 Route the task

Pick one row and read those files completely before acting. Load nothing else unless the task changes.

| Task | Mode | Read |
|---|---|---|
| Narrow fix with a specified result | Fix | Nothing extra |
| New page, component or requested refactor | A: build | [build.md](references/build.md), [presets.md](references/presets.md) |
| Strip effects without changing markup | B: rescue | [rescue-css.md](references/rescue-css.md), [presets.md](references/presets.md) |
| Improve, restyle, redesign or de-slop an existing site | Redesign | [redesign.md](references/redesign.md) first; [build.md](references/build.md) after approval |
| Review or audit only | Audit, no edits | [compendium.md](references/compendium.md) sections 6.7 and 6.8 |
| Deep work on motion, forms, charts, marketing layout or static art | Add-on | the matching section of [compendium.md](references/compendium.md) |

If a request fits both rescue and redesign, ask which one.

### 0.5 Declare the plan

Before editing, state in up to four lines: mode, preset or existing tokens, skills merged, libraries detected. Then:

- **Redesign:** interview and explicit approval are mandatory. Stop and wait, as `redesign.md` describes.
- **Other modes:** proceed unless something is destructive or ambiguous.

## Gotchas in every mode

- Existing brand tokens beat presets.
- Keep semantic colors: danger, info and success must stay distinguishable and labeled.
- Never flatten with `* { box-shadow: none }` or paint every button white.
- Never use `transition: all`, remove focus rings, or invent metrics and testimonials.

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

<p align="center">
  <a href="https://ghostsmash.github.io/anti-webslop/"><img src="assets/banner.svg" alt="anti-webslop: open the website" width="100%" /></a>
</p>

<p align="center">
  <img src="assets/mark.svg" alt="anti-webslop mark" width="48" align="center" />
</p>

<h1 align="center">anti-webslop</h1>

<p align="center">
  A single-command bundle of frontend design engineering skills,<br/>
  with an orchestrator that knows which skill to invoke for which task.
</p>

<p align="center">
  <a href="https://ghostsmash.github.io/anti-webslop/"><img src="https://img.shields.io/badge/Open_the_website-%E2%86%92-ff6a4d?style=for-the-badge&labelColor=2b3ee6" alt="Open the website" /></a>
  <br/>
  <a href="https://ghostsmash.github.io/anti-webslop/">ghostsmash.github.io/anti-webslop</a>
</p>

<p align="center">
  <a href="#install"><img src="https://img.shields.io/badge/npx%20skills%20add-GhostSmash%2Fanti--webslop-6366f1?style=flat-square&labelColor=09090b" alt="npx skills add" /></a>
  <a href="#included-skills"><img src="https://img.shields.io/badge/skills-7-6366f1?style=flat-square&labelColor=09090b" alt="7 skills" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-6366f1?style=flat-square&labelColor=09090b" alt="MIT" /></a>
  <a href="https://skills.sh/GhostSmash/anti-webslop"><img src="https://img.shields.io/badge/skills.sh-listed-6366f1?style=flat-square&labelColor=09090b" alt="skills.sh" /></a>
</p>

<p align="center">
  <sub>Obsidian canvas · 1px hairline borders · calibrated indigo accent · zero purple-neon slop</sub>
</p>

---

## What it is

`anti-webslop` strips cheap AI-generated UI slop — glossy diagonal button
shines, neon outer glows, muddy glassmorphism, purple-gradient clichés, lazy
monochrome bleaching — and prevents it from appearing in the first place.

It is also an orchestrator. On load it scans which companion skills are
installed, reads the task, and routes it to the right one: from-scratch
builds go to `gemini-frontend-design` + `emil-design-eng` + Vercel
accessibility rules; redline rewrites go to `unslop`; audits go to
`web-design-guidelines`; drop-in CSS rescue without touching markup goes to
`anti-webslop` Mode B.

## Install

One command installs the whole bundle:

```bash
npx skills add GhostSmash/anti-webslop --all --yes
```

Fallback with explicit skill names:

```bash
npx skills add GhostSmash/anti-webslop \
  --skill anti-webslop \
  --skill emil-design-eng \
  --skill web-design-guidelines \
  --skill gemini-frontend-design \
  --skill unslop \
  --skill design-taste-frontend \
  --skill impeccable-lite \
  --yes
```

Manual install (if `npx` is not available):

```bash
git clone https://github.com/GhostSmash/anti-webslop.git /tmp/anti-webslop
mkdir -p .agents/skills
cp -r /tmp/anti-webslop/skills/anti-webslop .agents/skills/
cp -r /tmp/anti-webslop/skills/emilkowalski/emil-design-eng .agents/skills/
cp -r /tmp/anti-webslop/skills/vercel/web-design-guidelines .agents/skills/
cp -r /tmp/anti-webslop/skills/google-gemini/gemini-frontend-design .agents/skills/
cp -r /tmp/anti-webslop/skills/heydamir/unslop .agents/skills/
cp -r /tmp/anti-webslop/skills/leonxlnx/design-taste-frontend .agents/skills/
cp -r /tmp/anti-webslop/skills/pbakaus/impeccable-lite .agents/skills/
```

`npx skills add` also symlinks Claude Code, Cursor, Codex CLI, and other
agents that scan `.agents/skills/`, `.claude/skills/`, or similar paths.
The installer bundles `references/` subdirectories with each skill, so
`unslop` (7 reference files) and `web-design-guidelines` (`command.md`)
arrive intact.

## Included skills

| Skill | Author | License | Purpose |
| --- | --- | --- | --- |
| **`anti-webslop`** | GhostSmash | MIT | Orchestrator, drop-in CSS rescue, pre-flight audit |
| `emil-design-eng` | Emil Kowalski | MIT | Springs, easing, interruptible UI, micro-interactions |
| `web-design-guidelines` | Vercel Labs | MIT | Accessibility, forms, touch, i18n, UX audit rules |
| `gemini-frontend-design` | Google Gemini | Apache-2.0 | Layout, typography, color, copy constraints |
| `unslop` | Damir Sokolovsky | CC BY 4.0 | Redline review, slop detection and rewrite |
| `design-taste-frontend` | Leonxlnx | MIT | Art direction, reference gathering, browser check |
| `impeccable-lite` | Paul Bakaus (lite) | Apache-2.0 | Shared design laws and absolute bans |

## Routing

`anti-webslop` inspects the task and delegates:

```
┌────────────────────────────────────────────────────────────┐
│  user task                                                 │
└───────────────────────────┬────────────────────────────────┘
                            │
              ┌─────────────▼──────────────┐
              │  anti-webslop (orchestrator)│
              └─────────────┬──────────────┘
                            │
  ┌──────────────┬──────────┼──────────┬───────────────┐
  │              │          │          │               │
build from   rewrite     audit      slop-fix       full redesign
scratch      UI          UI         no markup      pipeline
  │              │          │          │               │
gemini-       unslop     web-design  anti-webslop   impeccable-lite
frontend-                guidelines  Mode B         + all others
design        + Mode B   + impeccable-lite
+ emil + vercel
```

If a companion skill is not installed, the orchestrator does not silently
invent its rules — it prints the exact `npx skills add` command to install
the missing piece.

For a broad redesign of an existing site, it first audits the current UI,
asks focused questions in your language, and waits for approval before
editing files. A precise request, such as changing one control's padding,
stays narrowly scoped and does not trigger an interview or redesign.

## Modes

**Mode A — build from scratch.** Default preset from the 4 calibrated
themes (Obsidian Craft, Swiss Editorial, Anodized Hardware, Daylight
Alabaster). Asymmetric 12-column layout, `:focus-visible` everywhere,
every `<img>` has an `onerror` fallback, all motion uses spring or
`cubic-bezier(0.23, 1, 0.32, 1)`, `prefers-reduced-motion` handled.

**Mode B — drop-in rescue.** Inject one CSS block into an existing
stylesheet. Strips diagonal button shines, neon outer glows, muddy
glassmorphism, and gradient text on headings. Preserves `[data-keep-bg]`
custom backgrounds and semantic classes (`.btn-danger`,
`[data-variant="destructive"]`, `button[data-action="report"]`). No
markup changes required. Mode B only cleans up: it does not redesign a page.
For a new look, use Mode A.

**7-point pre-flight audit.** Runs before every output: no synthetic
surface effects, chromatic restraint, typography discipline, interactive
state coverage, physical motion, no broken assets, copy passes anti-slop
test.

## Repository layout

```
anti-webslop/
├── README.md
├── LICENSE
├── NOTICE
├── assets/
│   ├── banner.svg
│   └── mark.svg
├── docs/            # website (GitHub Pages)
└── skills/
    ├── anti-webslop/
    ├── emilkowalski/emil-design-eng/
    ├── vercel/web-design-guidelines/
    ├── google-gemini/gemini-frontend-design/
    ├── heydamir/unslop/
    ├── leonxlnx/design-taste-frontend/
    └── pbakaus/impeccable-lite/
```

## Credits

Original authors and repositories — this bundle exists because they
published their work:

- **Emil Kowalski** — [emilkowalski/skills](https://github.com/emilkowalski/skills)
- **Vercel Labs** — [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills)
- **Google Gemini** — [google-gemini/demolab](https://github.com/google-gemini/demolab)
- **Damir Sokolovsky** — [heydamir/unslop](https://github.com/heydamir/unslop)
- **Leonxlnx** — [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill)
- **Paul Bakaus** — [pbakaus/impeccable](https://github.com/pbakaus/impeccable)
- **Elias Oulkadi** — [EliasOulkadi/shokunin](https://github.com/EliasOulkadi/shokunin)

Not officially affiliated with or endorsed by any of the above. All
trademarks and copyrights remain with their owners.

## Support

If this bundle saved you time, you can tip the maintainer:

```
TON: UQAkRElLVqzzL2LRJr6sw0rmXiq0cw0rlq-Md52rTQLFx1Qy
```

[View on Tonviewer](https://tonviewer.com/UQAkRElLVqzzL2LRJr6sw0rmXiq0cw0rlq-Md52rTQLFx1Qy)

## License

Root orchestrator and original content: **MIT** — see [LICENSE](LICENSE).
Bundled skills retain their respective licenses — see [NOTICE](NOTICE).

<p align="center">
  <sub>Built with restraint. No purple-neon gradients were harmed.</sub>
</p>

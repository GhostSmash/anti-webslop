# anti-webslop

A single-command bundle of frontend design engineering skills.

`anti-webslop` acts as the orchestrator: it detects installed companion skills, routes tasks to the right one (from-scratch builds, redline rewrites, accessibility audits, CSS drop-in rescue), and removes cheap AI-generated UI slop without bleaching interfaces into sterile monochrome.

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

Manual copy (for agent directories that scan `.agents/skills/`, `.claude/skills/`, `.cursor/skills/`, etc.):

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

## Included skills

| Skill | Author | License | Purpose |
| --- | --- | --- | --- |
| `anti-webslop` | GhostSmash | MIT | Orchestrator, drop-in CSS rescue, pre-flight audit |
| `emil-design-eng` | Emil Kowalski | MIT | Springs, easing, interruptible UI, micro-interactions |
| `web-design-guidelines` | Vercel Labs | MIT | Accessibility, forms, touch, i18n, UX audit rules |
| `gemini-frontend-design` | Google Gemini | Apache-2.0 | Layout, typography, color, copy constraints |
| `unslop` | Damir Sokolovsky | CC BY 4.0 | Redline review, slop detection and rewrite |
| `design-taste-frontend` | Leonxlnx | MIT | Art direction, reference gathering, browser check |
| `impeccable-lite` | Paul Bakaus (lite) | Apache-2.0 | Shared design laws and absolute bans |

## Routing

`anti-webslop` inspects the task and delegates:

- Build from scratch → `gemini-frontend-design` + `emil-design-eng` + `web-design-guidelines`
- Rewrite existing UI → `unslop` (with `anti-webslop` Mode B fallback)
- Audit accessibility/design → `web-design-guidelines` + `impeccable-lite`
- Fix slop without touching markup → `anti-webslop` Mode B (drop-in CSS)
- Full redesign → `impeccable-lite` + all of the above

## Credits

Original authors and repositories:

- Emil Kowalski — https://github.com/emilkowalski/skills
- Vercel Labs — https://github.com/vercel-labs/agent-skills
- Google Gemini — https://github.com/google-gemini/demolab
- Damir Sokolovsky — https://github.com/heydamir/unslop
- Leonxlnx — https://github.com/Leonxlnx/taste-skill
- Paul Bakaus — https://github.com/pbakaus/impeccable
- Elias Oulkadi — https://github.com/EliasOulkadi/shokunin

## License

Root orchestrator and original content: MIT (see `LICENSE`).
Bundled skills retain their respective licenses (see `NOTICE`).
This repository is not an official product of the original authors.

# anti-webslop

A single-file Agent Skill that stops coding agents from shipping purple neon glows, glossy button stripes, muddy glass and gradient text. It removes the cheap effects and keeps depth, identity and meaningful color, so the result doesn't collapse into a black-and-white wireframe.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Standard: agentskills.io](https://img.shields.io/badge/Standard-agentskills.io-5e6ad2.svg)](https://agentskills.io)
![Dependencies: Zero](https://img.shields.io/badge/Dependencies-Zero-10b981.svg)

## Why Anti-Webslop

- **Purple slop** substitutes effects for hierarchy: purple-to-cyan gradients, outer glows, diagonal shines and blurred cards.
- **Monochrome slop** is the overcorrection: flat black, flat white, white slab buttons and no way to tell "Report" from "Info".
- **Calibrated craft** uses layered surfaces, hairline borders, a 60/30/10 color budget and accents that each have a job.
- **Existing brand tokens win.** The presets fill gaps and don't overwrite a design system.

## Installation

With the [skills CLI](https://github.com/vercel-labs/skills) (requires Node.js):

```bash
npx skills add GhostSmash/anti-webslop
```

Or use `curl` from your project root:

```bash
# Claude Code
curl -fsSL --create-dirs -o .claude/skills/anti-webslop/SKILL.md https://raw.githubusercontent.com/GhostSmash/anti-webslop/main/SKILL.md

# OpenCode
curl -fsSL --create-dirs -o .opencode/skills/anti-webslop/SKILL.md https://raw.githubusercontent.com/GhostSmash/anti-webslop/main/SKILL.md

# OpenAI Codex CLI
curl -fsSL --create-dirs -o .agents/skills/anti-webslop/SKILL.md https://raw.githubusercontent.com/GhostSmash/anti-webslop/main/SKILL.md

# Cursor
curl -fsSL --create-dirs -o .cursor/skills/anti-webslop/SKILL.md https://raw.githubusercontent.com/GhostSmash/anti-webslop/main/SKILL.md

# Windsurf
curl -fsSL --create-dirs -o .windsurf/skills/anti-webslop/SKILL.md https://raw.githubusercontent.com/GhostSmash/anti-webslop/main/SKILL.md

# Cline
curl -fsSL --create-dirs -o .cline/skills/anti-webslop/SKILL.md https://raw.githubusercontent.com/GhostSmash/anti-webslop/main/SKILL.md

# Roo
curl -fsSL --create-dirs -o .roo/skills/anti-webslop/SKILL.md https://raw.githubusercontent.com/GhostSmash/anti-webslop/main/SKILL.md
```

**Web UIs:** drag `SKILL.md` into a Claude.ai, ChatGPT or Gemini chat and ask the model to follow it.

## How It Works

### Orchestrator

Before writing code, the agent scans the workspace for other design skills, such as `emil-design-eng`, `web-design-guidelines`, `frontend-design`, `impeccable` and `taste-skill`, and merges their relevant rules. It also detects Tailwind v3/v4, shadcn/ui, Radix, Base UI, Lucide and Motion, then builds with the primitives already installed. Without file access, it works from the code you attach.

### Presets

| Preset | Character | Best for |
|---|---|---|
| `obsidian` (default) | Layered dark surfaces, cobalt accent | Developer tools, consoles |
| `swiss` | Editorial light grid, vermilion accent | Publications, portfolios, reports |
| `anodized` | Matte industrial panels, safety orange | Hardware, audio, telemetry |
| `alabaster` | Clean light cards, sapphire accent | SaaS, admin, documentation |

Each preset follows a 60/30/10 color budget. The main text and control color pairs are designed to meet WCAG AA; check your final UI, since custom backgrounds change contrast.

### Modes

**Mode A: build or refactor.** Asymmetric layout where the content calls for it, optical typography, spring and `cubic-bezier` motion, avatar fallbacks for broken images, and plain UI copy.

**Mode B: rescue.** A targeted CSS block for existing vibe-coded pages. The HTML structure stays as it is: add `data-aw-theme` to `<html>`, plus optional attributes to protect backgrounds, blur or shadows. Class-name matching is heuristic, so inline styles and hashed class names may need manual edits.

### 7-Point Pre-Flight Gate

The skill requires the agent to audit its work before emitting code:

1. Workspace context and real primitives
2. Preserved identity, depth and semantic color
3. No slop effects
4. Type and layout
5. Accessibility
6. Interaction states and motion
7. Truthful content with no placeholders or broken images

## Repository Structure

```text
anti-webslop/
├── SKILL.md    # The complete skill: rules, tokens and rescue CSS
├── README.md
└── LICENSE
```

## License

[MIT](LICENSE)

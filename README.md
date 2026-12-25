# anti-webslop

An Agent Skill that removes cheap AI-design effects without flattening a site into a black-and-white wireframe.

## Install

Requires Node.js 22.20 or newer.

```bash
npx skills add GhostSmash/anti-webslop --skill anti-webslop
```

Pick agents explicitly with `-a claude-code`, `-a opencode`, `-a codex`, `-a cursor`, `-a windsurf`, `-a cline` or `-a roo`. Add `-g` for a user-wide install.

From a local copy, run this inside your project:

```bash
npx skills add /path/to/anti-webslop --skill anti-webslop
```

Install the whole skill folder. Downloading `SKILL.md` alone leaves out the references.

**Web UIs:** upload `anti-webslop-skill.zip` as a skill in Claude.ai. In other chats, attach `SKILL.md` and the reference files the task needs.

## How it works

`SKILL.md` scans the workspace, routes the task and runs a seven-point pre-flight. Details load only when needed.

| Task | Loaded files |
|---|---|
| Build or refactor | `build.md`, `presets.md` |
| CSS rescue | `rescue-css.md`, `presets.md` |
| Existing-site redesign | `redesign.md`, then `build.md` after approval |
| Audit and special topics | `compendium.md` |

Redesigns start with an interview, then research and three proposals. Project files change only after approval.

## Structure

```text
skills/anti-webslop/
  SKILL.md
  references/
evals/evals.json
CHANGELOG.md
LICENSE
```

## License

[MIT](LICENSE)

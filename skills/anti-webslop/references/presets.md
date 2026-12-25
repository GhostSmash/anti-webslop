# Presets and tokens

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

```css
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

# CSS rescue

## 3. Mode B: drop-in rescue (`anti-slop-base.css`)

Use when asked to fix existing UI without rewriting it.

1. Inspect the styles and list the real offending selectors. CSS cannot detect a gradient by its value.
2. Choose a preset that matches the current light or dark canvas.
3. Paste the matching token block from [presets.md](presets.md), then the CSS below, after all other styles (or as a final `<style>` in `head`).
4. Add only `data-aw-theme="..."` to `<html>`.
5. Mark exceptions: `data-keep-bg`, `data-keep-blur`, `data-keep-shadow`. Semantic overrides: `data-tone="danger|info"`.
6. Append project-specific selectors for unnamed shine layers. Compare before and after; delete any rule that harms identity.

The rescue never repaints `html`, `body`, heroes or canvases.

```css
/* anti-slop-base.css: requires the --aw-* tokens */

/* 1. Glossy stripes: only layers named as shine effects */
:root[data-aw-theme] :is([class~="shine"], [class~="btn-shine"], [class~="shine-effect"], [class~="shimmer-btn"], [class~="glare"], [class~="sheen"],
  [data-aw-strip-pseudo]):where(:not([data-keep-bg]))::before,
:root[data-aw-theme] :is([class~="shine"], [class~="btn-shine"], [class~="shine-effect"], [class~="shimmer-btn"], [class~="glare"], [class~="sheen"],
  [data-aw-strip-pseudo]):where(:not([data-keep-bg]))::after {
  background-image: none;
  animation: none;
}

/* 2. Gradient buttons: flatten and restore a solid fill in the same rule */
:root[data-aw-theme] :is(button, a, [role="button"]):is([class^="bg-gradient-"], [class*=" bg-gradient-"],
  [class^="bg-linear-"], [class*=" bg-linear-"], [class~="btn-gradient"], [class~="shine"], [class~="btn-shine"]):where(:not([data-keep-bg])) {
  background-image: none;
  background-color: var(--aw-accent);
  border-color: transparent;
  color: var(--aw-on-accent);
  -webkit-text-fill-color: currentColor;
}

/* 3. Semantic actions keep their meaning */
:root[data-aw-theme] :is(button, a, [role="button"]):is([data-tone="danger"], [class~="danger"], [class~="btn-danger"], [class~="destructive"], [class~="btn-destructive"], [class~="btn-report"], [class~="report-button"],
  [class^="bg-red-"], [class*=" bg-red-"], [class^="from-red-"], [class*=" from-red-"],
  [class^="from-rose-"], [class*=" from-rose-"]):where(:not([data-keep-bg])) {
  background-image: none;
  background-color: var(--aw-danger-bg);
  border-color: var(--aw-danger);
  color: var(--aw-danger-text);
  -webkit-text-fill-color: currentColor;
}
:root[data-aw-theme] :is(button, a, [role="button"]):is([data-tone="info"], [class*="btn-info"],
  [class^="bg-blue-"], [class*=" bg-blue-"],
  [class^="bg-sky-"], [class*=" bg-sky-"], [class^="from-blue-"], [class*=" from-blue-"],
  [class^="from-sky-"], [class*=" from-sky-"]):where(:not([data-keep-bg])) {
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
:root[data-aw-theme] :is([class*="glow"], [class*="neon"], [class*="shadow-purple"],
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
:root[data-aw-theme] :is(table, time, [data-metric], [data-stat], [class~="stat"], [class~="stats"], [class~="stat-value"], [class~="price"]) {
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

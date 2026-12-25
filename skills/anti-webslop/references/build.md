# Build or refactor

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

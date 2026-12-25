# Design compendium

## 6. Design compendium (add-on to anti-webslop)

Distilled in original wording from public design skills. `SKILL.md` wins on any conflict. Load the part that matches the task.

| Task | Read |
|---|---|
| New page or redesign | 6.1, 6.2, 6.3, 6.6 |
| Component or product UI | 6.3, 6.4, 6.5 |
| Animation | 6.4 |
| Review or audit | 6.7, 6.8 |
| Slides, posters, static art | 6.9 |

### 6.1 Direction before code (Anthropic frontend-design, Hallmark, Impeccable)
- Fix four things: real material the page can show, audience, single main action, tone. "Clean and modern" is not a tone.
- Name the scene: who, where, what light, what pressure. Derive color and density from it.
- Draft a token plan: 4-6 named colors, 1-2 typefaces with roles, one layout idea (ASCII wireframe), one signature element.
- Run the swap test: would this plan appear for any similar product? If yes, change that part and say why.
- Run it twice. Escaping the first cliché often lands on the second (purple SaaS, then cream editorial or black terminal).
- Spend boldness in one place. Keep the rest quiet.
- With `DESIGN.md` or a real brand, follow it. Never reconstruct a brand from memory.
- Multi-page work: record tokens, type, radius, nav and footer in `DESIGN.md` so pages do not drift.

### 6.2 Marketing and portfolio composition (Taste, Hallmark)
- The first screen states the offer and next step within about three seconds: headline, one sentence, primary action.
- Show the real product, work or data. Words do not replace evidence.
- One idea per section. Vary composition by content; do not repeat one card row.
- Section count follows content. Do not pad to reach a quota.
- Display size tops out near 6rem; tracking no tighter than -0.04em.
- Cap and center the container. On wide screens grow gutters, not line length.
- Test real headline text at every breakpoint. Use `minmax(0, 1fr)` for media tracks and `min-width: 0; overflow-wrap: break-word` for long headings.
- Recompose for phones instead of only stacking.

### 6.3 Product UI (Taste, Impeccable, unslop-ui, Vercel)
- Start inside the task, not with a welcome hero.
- Pair each answer with its evidence and each edit with its visible effect.
- Keep label, value and unit together at readable size.
- Cards only for separable objects. No card inside a card.
- Flex for one dimension, grid for two.
- Named z-index scale: dropdown, sticky, backdrop, modal, toast, tooltip.
- Gray text on a tinted surface: use a darker shade of that hue or a mix of the text color.

**Forms**
- Visible label, meaningful `name`, correct `type`, `inputmode` and `autocomplete`.
- Never block paste. Disable spellcheck on emails, codes and usernames.
- Keep submit enabled until the request starts, then show progress and prevent double submit.
- Put errors beside fields, focus the first one, announce async results with `aria-live="polite"`.
- Warn before losing unsaved changes.

**Content and state**
- Design for empty, short, average and very long content.
- Destructive actions get confirmation or undo.
- Filters, tabs and pagination live in the URL.
- Format dates and numbers with `Intl`.
- Virtualize or `content-visibility: auto` for long lists.

**Charts**
- Title names the measure, not the chart type.
- One encoding per value. Light or no gridlines, no 3D, no glow.
- Label series directly when four or fewer; keep a legend when labels collide.
- Do not give every KPI equal weight.

### 6.4 Motion (Emil Kowalski)

| Frequency | Motion |
|---|---|
| Keyboard actions, 100+ times a day | None |
| Tens of times a day | Minimal |
| Modals, drawers, toasts | Standard |
| Onboarding, rare success | Room for delight |

- Every animation serves feedback, state, spatial continuity or explanation.
- Exit faster than enter. Hold-to-confirm fills slowly and releases fast.
- Use transitions, not keyframes, for rapidly retriggered UI.
- Tooltips: delay the first, open neighbors instantly.
- Stagger one list by 30-80ms; never block input.
- `translateY(100%)` moves by the element's own height.
- `clip-path: inset()` suits reveals, tab color wipes and hold-to-delete.
- `@starting-style` handles entry without mount state.
- A 2px blur may bridge a rough crossfade. This is a transition, not decorative glass.
- Drag: capture the pointer, ignore extra touches, add resistance past bounds, dismiss on distance or velocity (about 0.11 px/ms).
- Every drag or swipe has a click and keyboard alternative.
- Under load prefer CSS or WAAPI. In Motion, animate the full `transform` string instead of `x`/`y`.
- Review in slow motion and test gestures on a real phone.

```css
@media (prefers-reduced-motion: reduce) {
  .aw-enter { transition-property: opacity; transform: none; }
}
```

### 6.5 Platform details (Vercel Web Interface Guidelines)
- `button` for actions, `a` for navigation. Skip link and ordered headings.
- Decorative icons get `aria-hidden="true"`. Images get `alt`, `width`, `height`.
- Sticky layers must not cover focused elements. Anchors need `scroll-margin-top`.
- Never disable zoom.
- `touch-action: manipulation` on controls; `overscroll-behavior: contain` in overlays.
- Use `env(safe-area-inset-*)` on full-bleed layouts.
- Set `color-scheme` and `<meta name="theme-color">`. Give native `select` explicit colors.
- Lazy-load below the fold; prioritize the main image.
- Guard client-only date rendering against hydration mismatch.
- Autoplay over 5 seconds needs pause or stop.

### 6.6 Words (Anthropic, unslop-ui)
- Sentence case. Plain verbs. One job per string.
- An action keeps its name: "Publish" leads to "Published".
- Name things as users know them, not as the system stores them.
- Cut eyebrows, reflex subtitles, narration of visible controls and leaked design notes.
- Keep constraints the user cannot guess.
- Errors: what happened and the next step. No "Oops".
- Cut filler, forced groups of three and synonym cycling.
- Never add a claim, number or feature the source does not support.

### 6.7 Second-wave tells (avoid-ai-design, frontend-design)
Treat these as defaults to justify, not proof of AI. A brief or brand may require any of them.
- Warm cream, serif display, terracotta accent
- Near-black with one acid accent
- Newspaper hairlines and zero radius everywhere
- One accented or italic word in a headline
- Tracked caps eyebrows, mono data labels outside technical contexts
- Middle-dot metadata, arrows on every link, 01/02/03 on non-sequences
- Colored side stripes, icon in a tinted square, three equal cards
- Fake window dots, pulsing dots with no live data
- Same fade-up on every section, count-up stats, typing headlines
- One radius and one gray shadow on everything

### 6.8 Render, test, report (Taste, Anthropic webapp-testing, Emil)
If a browser tool exists:
1. Start the app with the project's own command.
2. Wait for the content to render before inspecting.
3. Screenshot at 320, 768 and 1440px and read console errors.
4. Shrink the view: is hierarchy still clear, and could this be any product?
5. Tab through the main flow and test reduced motion.
6. Fix the weakest view first, then capture again.

Do not submit real forms or trigger destructive actions while testing. If nothing can render, say the visual checks were not run.

Report reviews as one table, highest severity first:

| Severity | Location | Before | After | Why |
|---|---|---|---|---|

P0: anyone notices or cannot complete the task. P1: designers and developers notice. P2: polish. In audit mode, do not edit.

### 6.9 Artifacts and static work (Anthropic artifact and canvas skills)
- Complex interactive demos: component-based React, Tailwind and shadcn/ui. Small ones: a single HTML file.
- Decks and documents: choose one palette and font pair, confirm it with the user, apply it everywhere.
- Posters: write a short visual idea first, then compose. Keep text sparse, inside margins and never overlapping.
- Finish by refining alignment and spacing, not by adding ornament.
- Anthropic's brand colors and fonts apply only to Anthropic-branded work.

### 6.10 Sources
- [anthropics/skills](https://github.com/anthropics/skills): frontend-design, web-artifacts-builder, theme-factory, webapp-testing, canvas-design, brand-guidelines
- [emilkowalski/skills](https://github.com/emilkowalski/skills): emil-design-eng
- [pbakaus/impeccable](https://github.com/pbakaus/impeccable)
- [Nutlope/hallmark](https://github.com/Nutlope/hallmark)
- [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill)
- [funboy322/avoid-ai-design](https://github.com/funboy322/avoid-ai-design)
- [felipebasurto/unslop-ui](https://github.com/felipebasurto/unslop-ui)
- [vercel-labs/web-interface-guidelines](https://github.com/vercel-labs/web-interface-guidelines)

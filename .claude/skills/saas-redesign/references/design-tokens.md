# Design tokens

The single source for colour, spacing, radius, shadow, type and layout values. Step 2 pastes the `:root` block into `App.vue`'s global `<style>`; steps 3 and 4 consume it.

## Token block

```css
:root {
  /* Colour: slate neutrals */
  --color-bg: #f8fafc;
  --color-surface: #ffffff;
  --color-surface-hover: #f1f5f9;
  --color-border: #e2e8f0;
  --color-border-strong: #cbd5e1;
  --color-text: #0f172a;
  --color-text-body: #334155;
  --color-text-secondary: #475569;
  --color-text-muted: #64748b;
  --color-text-subtle: #94a3b8;

  /* Colour: primary */
  --color-primary: #2563eb;
  --color-primary-hover: #1d4ed8;
  --color-primary-soft: #eff6ff;
  --color-focus-ring: rgba(37, 99, 235, 0.25);

  /* Colour: status (solid / soft background / ink on soft) */
  --color-success: #059669;  --color-success-soft: #d1fae5;  --color-success-ink: #065f46;
  --color-warning: #ea580c;  --color-warning-soft: #fed7aa;  --color-warning-ink: #92400e;
  --color-danger:  #dc2626;  --color-danger-soft:  #fecaca;  --color-danger-ink:  #991b1b;
  --color-info:    #2563eb;  --color-info-soft:    #dbeafe;  --color-info-ink:    #1e40af;
  --color-danger-bg: #fef2f2;                       /* error panel background */
  --color-backdrop: rgba(15, 23, 42, 0.5);          /* modal overlay dim */
  --color-neutral-soft: #e0e7ff;  --color-neutral-ink: #3730a3;  /* indigo: "stable" trend badge */

  /* Spacing: 4px grid */
  --space-1: 0.25rem;
  --space-2: 0.5rem;
  --space-3: 0.75rem;
  --space-4: 1rem;
  --space-5: 1.25rem;
  --space-6: 1.5rem;
  --space-8: 2rem;
  --space-10: 2.5rem;
  --space-12: 3rem;

  /* Radius */
  --radius-sm: 6px;   /* inputs, buttons, badges */
  --radius-md: 8px;   /* nav items, small panels, menus */
  --radius-lg: 12px;  /* cards, modals */
  --radius-full: 999px;

  /* Shadow */
  --shadow-sm: 0 1px 2px rgba(15, 23, 42, 0.05);
  --shadow-md: 0 4px 12px rgba(15, 23, 42, 0.08);
  --shadow-lg: 0 12px 32px rgba(15, 23, 42, 0.12);

  /* Type */
  --font-sans: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  --text-xs: 0.75rem;
  --text-sm: 0.875rem;
  --text-base: 1rem;
  --text-lg: 1.125rem;
  --text-xl: 1.25rem;
  --text-2xl: 1.5rem;
  --text-3xl: 1.875rem;

  /* Motion */
  --duration-fast: 150ms;
  --duration-slow: 200ms;

  /* Layout */
  --sidebar-width: 248px;
  --sidebar-width-collapsed: 72px;
  --toolbar-height: 64px;
  --content-max: 1440px;
  --content-padding: var(--space-8);

  /* Stacking */
  --z-toolbar: 90;
  --z-sidebar: 100;
  --z-dropdown: 1000;
  --z-modal: 2000;
}
```

## Page rhythm

These replace the current global values in `App.vue`. Views inherit them, which is most of the "consistent spacing" win.

| Element | Rule |
|---|---|
| `.page-header` | `margin-bottom: var(--space-6)`; `h2` at `--text-2xl`, weight 700, `--color-text`; `p` at `--text-sm`, `--color-text-muted` |
| `.card` | padding `var(--space-6)`, `--radius-lg`, 1px `--color-border`, `--shadow-sm`, `margin-bottom: var(--space-6)` |
| `.card-header` | `margin-bottom: var(--space-4)`, `padding-bottom: var(--space-4)` |
| `.card-title` | `--text-lg`, weight 600 |
| `.stats-grid` | `gap: var(--space-6)`, `margin-bottom: var(--space-6)` |
| `.stat-card` | padding `var(--space-5)`, `--radius-lg`, `--shadow-sm`; hover lifts to `--shadow-md` with `--color-border-strong` |
| `.stat-label` | `--text-xs`, weight 600, uppercase, `letter-spacing: 0.05em`, `--color-text-muted` |
| `.stat-value` | `--text-3xl`, weight 700 |
| `th` / `td` | padding `var(--space-3) var(--space-4)`; `th` at `--text-xs` and `--color-text-secondary`; `td` at `--text-sm` and `--color-text-body`. The wider padding squeezes columns, so give identifier cells (SKU, order number, PO number) `white-space: nowrap`, or they break mid-code like `TMP-` / `201` |
| `.badge` | padding `var(--space-1) var(--space-2)`, `--radius-sm`, `--text-xs`, weight 600, with soft background and ink colour per status |
| Buttons and inputs | `--radius-sm` |
| Focus on inputs, selects, textareas | `:focus { outline: none; box-shadow: 0 0 0 3px var(--color-focus-ring); border-color: var(--color-primary) }` |
| Focus on links and buttons | `:focus-visible { outline: 2px solid var(--color-primary); outline-offset: 2px }`, with no box-shadow ring |

## Intentional visual changes

The page-rhythm table changes these values on purpose. List them in the final report so the user knows they were deliberate:

- Cards and stat cards gain `--shadow-sm` and move from a 10px to a 12px radius.
- Card padding grows from 1.25rem to 1.5rem, and gaps between cards and stat cards from 1.25rem to 1.5rem.
- Page title shrinks from 1.875rem to 1.5rem, because the sidebar brand now carries the page's top-level identity.
- `.stat-value` shrinks from 2.25rem to 1.875rem, and `.stat-label` from 0.875rem to 0.75rem.
- Table cells grow from `0.5rem 0.75rem` to `0.75rem 1rem` padding.
- `TasksModal` moves from z-index 1000 to 2000.

## Mapping literal values (step 4)

Work through each scoped `<style>` and replace literals with the nearest token:

- **Spacing** (`padding`, `margin`, `gap`, `top` / `left` offsets used for spacing): round to the nearest `--space-*` step. Gaps between layout blocks (cards, grid cells, page sections) round up on a tie; every other tie rounds down. Examples: `0.313rem` / `0.375rem` → `--space-1`; `0.625rem` → `--space-2` in a button, `--space-3` between cards; `0.875rem` → `--space-4`; `1.75rem` → `--space-8`. `0` and `auto` stay.
- **Radius**: 4–6px → `--radius-sm`; 7–9px → `--radius-md`; 10px and up on cards, modals and panels → `--radius-lg`; `50%` and pill shapes stay or become `--radius-full`.
- **Shadow**: by blur radius: up to 3px → `--shadow-sm`; 4–16px → `--shadow-md`; over 16px → `--shadow-lg`. Modals and dropdowns take `--shadow-lg` whatever their current blur.
- **Colour**: classify each use by what it styles, not by its value. Chrome (text, borders, backgrounds, focus, badges) maps to the token with the same value (`#64748b` → `var(--color-text-muted)`, `#e2e8f0` → `var(--color-border)`, `#fecaca` → `var(--color-danger-soft)` …), or to the nearest token in the same role when none matches exactly. `#1e293b` becomes `--color-text`, and `#3b82f6` used as a focus or hover border becomes `--color-primary`. A chrome colour with no token in a sensible role gets a new token added to `:root`, never a snap to a different hue.
- **Font size**: map to the nearest `--text-*`; ties round down, so `0.813rem` and `0.938rem` become `--text-sm`, and `1.375rem` becomes `--text-xl`.
- **z-index**: dropdowns → `--z-dropdown`; modal overlays, `TasksModal` included → `--z-modal`.
- **Fixed multi-column grids** (`repeat(2, 1fr)` and similar, such as Dashboard `.charts-grid`): the sidebar takes 248px, so at 1024px these overflow the page. Make them `repeat(auto-fit, minmax(min(100%, 420px), 1fr))` so they stack. In flex rows of bars, give the flexible items `min-width: 0` so they can shrink (Reports `.bar-wrapper`).

### Exceptions: leave these literal

- Colours that encode data: chart series, bars, lines, legend swatches, progress fills and gradient stops (typically `#3b82f6`, `#10b981`, `#f59e0b`, `#ef4444`, `#667eea`). The same hex used for chrome elsewhere still maps to a token.
- Small local stacking values (`z-index: 1` on the sticky table head in `Spending.vue`, `z-index: 10` in `Orders.vue`).
- Pixel sizes for icons, avatars, chart dimensions, and `min-width` on selects.
- Anything inside `@keyframes`.

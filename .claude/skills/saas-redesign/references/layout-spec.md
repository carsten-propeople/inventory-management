# Shell layout spec

The target structure, the behaviour of each part, and the acceptance list step 3 is checked against. Token names (`--space-4`, `--sidebar-width` …) are defined in `design-tokens.md`.

## Structure

```
div.app                      display: flex; min-height: 100vh; background: var(--color-bg)
├── AppSidebar               <aside class="sidebar" :class="{ collapsed }">
│   ├── .sidebar-brand       monogram tile + company name + subtitle
│   ├── nav.sidebar-nav      one router-link per route
│   └── .sidebar-footer      LanguageSwitcher, ProfileMenu, collapse toggle
└── div.main-column          flex: 1; min-width: 0; display: flex; flex-direction: column
    ├── FilterBar            the sticky toolbar, top: 0
    └── main.main-content    <router-view />
ProfileDetailsModal, TasksModal   unchanged, still rendered from App.vue
```

`min-width: 0` on `.main-column` is what stops wide tables and charts from pushing the page into horizontal scroll; keep it.

All task state and handlers in `App.vue`'s `setup()` (tasks, `addTask`, `deleteTask`, `toggleTask`, modal flags) stay where they are. `AppSidebar` emits `show-profile-details` and `show-tasks` upward, re-emitted from `ProfileMenu`, so `App.vue` keeps owning the modals.

## Sidebar

- `position: sticky; top: 0; height: 100vh; flex-shrink: 0; width: var(--sidebar-width)`, `background: var(--color-surface)`, `border-right: 1px solid var(--color-border)`, `z-index: var(--z-sidebar)`, `display: flex; flex-direction: column`.
- Width animates between `--sidebar-width` and `--sidebar-width-collapsed` over `--duration-slow`. Under `prefers-reduced-motion: reduce` the transition is removed.
- Leave the sidebar's `overflow` visible. The footer menus open outside its box, and `overflow: hidden` or `auto` on the sidebar or footer clips them. If the nav ever needs scrolling, put `overflow-y: auto` on `nav.sidebar-nav` alone.

### Brand

- A 36px square tile (`--radius-md`, `--color-primary` background, white bold text) showing `t('nav.companyMonogram')`, followed by the name (`--text-sm`, weight 700, `--color-text`) and subtitle (`--text-xs`, `--color-text-muted`) stacked. The monogram is its own locale key, not derived from the name, because the Japanese name has no word breaks to take initials from. The subtitle ("Inventory Management System") is wider than the sidebar's text column, so let it wrap to two lines at `line-height: 1.3` instead of truncating it with an ellipsis.
- Height matches `--toolbar-height` so the sidebar's brand row and the toolbar line up across the top edge, with a bottom border in `--color-border`.
- In the rail only the tile shows, centred.

### Nav

- Items come from one array in `AppSidebar`: `{ to, labelKey, icon }` for `/` overview, `/inventory`, `/orders`, `/spending` finance, `/demand` demandForecast, `/reports` reports. Labels via `t(labelKey)`; icons imported from `client/src/assets/nav-icons.js`, rendered as `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">` at 20px.
- Active means `$route.path === item.to`. The routes are flat, and a prefix match would mark `/` active everywhere. Set `aria-current="page"` on the active item.
- Item: `display: flex; align-items: center; gap: var(--space-3)`, padding `var(--space-2) var(--space-3)`, `--radius-md`, `--text-sm`, weight 500, `--color-text-muted`. Hover: `--color-surface-hover` background, `--color-text`. Active: `--color-primary-soft` background, `--color-primary` text, plus a 3px `--color-primary` bar on the item's left edge.
- Labels are `white-space: nowrap; overflow: hidden; text-overflow: ellipsis` so longer Japanese strings never wrap.
- Nav padding `var(--space-3)`, items `gap: var(--space-1)`.
- In the rail, items centre their icon and hide the label visually; keep it in the accessibility tree via a visually-hidden class rather than `display: none`, and give the link `title` set to the label for a hover tooltip.

### Footer

- `margin-top: auto`, padding `var(--space-3)`, top border in `--color-border`, items stacked with `gap: var(--space-1)`.
- `LanguageSwitcher` and `ProfileMenu` gain two props each:
  - `compact: Boolean`: show only the globe or avatar and drop the label and chevron. With the label gone, the button keeps its accessible name through `aria-label` and a `title` tooltip: the current language name for `LanguageSwitcher`, the user's name for `ProfileMenu`. The sidebar passes `collapsed`.
  - `placement: String`, default `'bottom-end'`, which reproduces today's dropdown position. `'top-start'` anchors the dropdown with `bottom: calc(100% + var(--space-2)); left: 0`. `'right-end'` anchors it with `left: calc(100% + var(--space-2)); bottom: 0`. The sidebar passes `'top-start'` when expanded and `'right-end'` in the rail.
- Expanded, both buttons stretch to the footer width and left-align their content, so they read as sidebar rows rather than floating header buttons.
- Collapse toggle: the last row. A button using the `collapse` icon, which rotates 180° in the rail, with the label `t('nav.collapseSidebar')`, hidden in the rail. Its `aria-label` switches between `nav.collapseSidebar` and `nav.expandSidebar`, and it sets `aria-expanded` to `!collapsed`.

## Collapsed state: `composables/useSidebar.js`

- Module-level `const collapsed = ref(initial)`, so every caller shares one state, the same singleton pattern as `useFilters`.
- `initial` comes from `localStorage['sidebar-collapsed']` (`'true'` / `'false'`). With no saved value, start collapsed when `window.innerWidth < 1024`.
- A `watch` writes changes back. Wrap every `localStorage` read and write in `try/catch`, because private windows and blocked storage throw, and the app must still render.
- Exports `useSidebar()` returning `{ collapsed, toggle }`.

## Toolbar: `FilterBar.vue`

- `position: sticky; top: 0` (was `70px`, the old header height), `z-index: var(--z-toolbar)`, `min-height: var(--toolbar-height)`, `background: color-mix(in srgb, var(--color-surface) 85%, transparent)` with `backdrop-filter: blur(8px)`, and a bottom border in `--color-border`.
- Container: drop the `max-width: 1600px` centring so the filters align with the content's left edge; padding `0 var(--content-padding)`; `flex-wrap: wrap` on `.filters-grid`, so at 1024px the selects wrap onto a second line instead of overflowing.

## Content

- `main.main-content`: `width: 100%; max-width: var(--content-max); padding: var(--space-6) var(--content-padding) var(--space-12)`. Left-aligned (no auto margins), so content stays anchored next to the sidebar on wide screens.

## Locale keys

Add to `nav` in both `client/src/locales/en.js` and `ja.js`:

| key | en | ja |
|---|---|---|
| `reports` | Reports | レポート |
| `companyMonogram` | CC | CC |
| `collapseSidebar` | Collapse sidebar | サイドバーを折りたたむ |
| `expandSidebar` | Expand sidebar | サイドバーを展開 |

`reports` replaces the literal "Reports" currently hard-coded in `App.vue`.

## Acceptance list

- The old `header.top-nav` markup and its CSS (`.top-nav`, `.nav-container`, `.nav-tabs`, `.logo`, `.subtitle`) are gone from `App.vue`.
- All six routes are reachable from the sidebar, and exactly one item is active on each.
- The toggle switches between the 248px sidebar and the 72px rail with a smooth width change, and the state persists across reloads.
- In the rail, hovering an item shows its label as a tooltip.
- Both footer menus open fully on screen in both modes, and their actions (language change, Profile Details, Tasks) still work.
- The toolbar stays pinned to the top of the viewport while content scrolls, and the filters still drive data.
- Modals cover the sidebar and toolbar. Most overlays already sit at z-index 2000; `TasksModal.vue` sits at 1000, and step 4 raises it to `--z-modal`.

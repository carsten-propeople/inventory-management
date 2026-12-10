---
name: saas-redesign
description: Redesign this inventory app's Vue 3 UI into a modern SaaS shell, replacing the top nav bar with a collapsible left sidebar, introducing design tokens, and normalising spacing across every view. Use when asked to modernise, restyle, polish or "SaaS-ify" the frontend, move navigation into a sidebar, or make spacing and visual style consistent.
---

# SaaS redesign

Turns the current top-nav layout (`header.top-nav` in `client/src/App.vue`, `FilterBar` stuck below it at `top: 70px`) into a SaaS **shell**: a left sidebar that collapses to an icon **rail**, a sticky filter toolbar, and content laid out on one spacing scale driven by CSS **tokens**.

The redesign changes presentation only. Data loading, filters, i18n, routes and modal behaviour work exactly as before; a regression in any of them means the redesign failed regardless of how it looks. Visual values do change on purpose, and `references/design-tokens.md` lists those intentional changes so you can tell the user about them.

Reference material, read when the step says so:

- [references/layout-spec.md](references/layout-spec.md): anatomy and behaviour of the shell (sidebar, rail, toolbar, footer menus).
- [references/design-tokens.md](references/design-tokens.md): the token set, the intentional visual changes, and the rules for mapping existing literal values onto tokens.
- [assets/nav-icons.js](assets/nav-icons.js): ready-made 24px stroke icons for the six routes and the collapse toggle. Copy it to `client/src/assets/nav-icons.js` and import it from there.

## Ground rules

- Project `CLAUDE.md` makes `vue-expert` mandatory for creating or significantly changing `.vue` files. Delegate steps 2–4 to it, one step per brief; you own steps 1 and 5 and review its diff against the step's "done when" between steps. Brief it with the step text and the absolute paths of the reference files: it does not see this skill.
- Stay on the existing palette as the token file defines it: slate neutrals, blue primary, and green / blue / orange / red status. Icons are inline SVG; the UI carries no emojis and gains no new npm dependencies.
- New strings you add go through `useI18n` with entries in both `en.js` and `ja.js`. Strings that are already hard-coded stay as they are, outside the shell files rewritten in step 3.
- Leave a one-line comment wherever the reason is not obvious from the code (for example why `FilterBar` is now `top: 0`).
- Each step's "done when" is a checkpoint. If you have to hand back early, report the last step whose criterion holds and list the files touched in the step after it.

## Known baseline issues

These exist before the redesign. Record them in step 1 and leave them alone, so they are not mistaken for regressions:

- Every route logs a 404 for `/api/tasks` and "Failed to load tasks". The backend has no tasks routes.
- Dashboard warns "Failed to resolve component: PurchaseOrderModal", so its Create PO button does nothing.
- A `favicon.ico` 404 on first load, and debug `console.log` noise on Reports.
- `views/Backlog.vue` is not routed. Leave it out of every step.

## Steps

### 1. Capture the baseline

Get the app running:

- If something is already listening on :8001 and :3000, reuse those servers and leave them running; you did not start them.
- Otherwise start both with the `/start` skill or `scripts/start.sh`.
- In a git worktree, or when :3000 belongs to a different checkout, run this checkout's frontend separately with `cd client && npm install && npx vite --port 3100 --strictPort`. Share the backend on :8001: the redesign doesn't touch it, and `api.js` hard-codes that port. Stop only the Vite process you started, by its PID, when you finish.

With the Playwright MCP tools at a 1440×900 viewport, screenshot each routed page (`/`, `/inventory`, `/orders`, `/spending`, `/demand`, `/reports`) as `before-<page>.png`. Playwright MCP saves under `.playwright-mcp/` in the directory it was started from, whatever path you pass. That folder is gitignored, so leave the files there and note where they are. Record the console errors per route.

Done when: six baseline screenshots exist, you know their location, and the console errors are written down and match the known baseline issues (note any extras).

### 2. Introduce tokens

Read `references/design-tokens.md`. Add the `:root` token block at the top of the global `<style>` in `App.vue`. Then rewrite the global rules step 3 keeps (body, `.page-header`, `.stats-grid`, `.stat-card`, `.card`, tables, `.badge`, `.loading`, `.error`) to consume tokens and follow the page-rhythm table. Skip `.top-nav`, `.nav-container`, `.nav-tabs`, `.logo` and `.subtitle`, because step 3 deletes them.

Done when: those kept rules contain no raw hex colours, `rem` spacing or font-size literals, or pixel radii; grep to prove it.

### 3. Build the shell

Read `references/layout-spec.md` and implement it in full: the `useSidebar` composable, `AppSidebar.vue`, the new `App.vue` template and layout rules, the `compact` / `placement` props on `LanguageSwitcher` and `ProfileMenu`, `FilterBar` as the sticky toolbar, and the new locale keys. Copy the icons into `client/src/assets/nav-icons.js` first.

Done when: every item in the spec's acceptance list holds in the running app, checked in the browser, not inferred from the code.

### 4. Normalise spacing across views and components

Apply the mapping rules from `references/design-tokens.md` to the scoped styles of every routed view in `client/src/views/` and every file in `client/src/components/`. This touches `<style>` blocks only; templates and scripts stay as they are.

Done when: for each file, every `padding`, `margin`, `gap`, `border-radius`, `box-shadow`, `font-size`, `z-index`, and chrome colour in its scoped style either uses a token or matches an entry in the token file's exceptions list. Grep for the raw values to prove it, file by file; a file you have not grepped counts as not done.

### 5. Verify and report

Screenshot the step 1 routes again as `after-<page>.png` and compare them side by side with the baseline. Then work through this checklist in the browser:

- Each route at 1440×900 with the sidebar expanded, and again collapsed to the rail.
- Collapsed state survives a page reload.
- Widths of 1280 and 1024: no horizontal page scroll, the toolbar wraps rather than overflowing, and identifiers in tables (SKUs, order numbers) stay on one line with the sidebar expanded.
- Japanese locale: sidebar labels, toolbar labels and tooltips fit and read correctly.
- Changing each of the four filters still refetches and updates data on Dashboard and Orders.
- An Inventory row detail modal and the Tasks modal (opened from the profile menu) both cover the sidebar and toolbar.
- Both footer menus open fully visible in expanded and rail modes.
- Keyboard: Tab reaches every nav item, both footer menus and the collapse toggle with a visible focus ring, and Enter activates them.
- Console: no errors beyond the baseline list.

Done when: every checklist line has been observed passing, or is reported as failing with a screenshot. Report to the user with:

- before/after pairs for at least Dashboard and Inventory;
- the files changed;
- the intentional visual changes from the token file;
- any checklist item that failed.

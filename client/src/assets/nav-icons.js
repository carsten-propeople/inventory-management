// Copied from the saas-redesign skill (.claude/skills/saas-redesign/assets/nav-icons.js); content unchanged.
// 24x24 stroke icons for the sidebar. Render each entry's paths inside:
// <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"
//      stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
// Drawn from basic shapes so they stay valid and visually consistent at 20px.
export const navIcons = {
  // Four-tile grid
  overview: [
    'M4 4h6v6H4z',
    'M14 4h6v6h-6z',
    'M4 14h6v6H4z',
    'M14 14h6v6h-6z'
  ],
  // Isometric box
  inventory: [
    'M3 7.5 12 3l9 4.5v9L12 21l-9-4.5z',
    'M3 7.5 12 12l9-4.5',
    'M12 12v9'
  ],
  // Clipboard with list lines
  orders: [
    'M9 4h6v3H9z',
    'M7 5.5H6a1 1 0 0 0-1 1V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V6.5a1 1 0 0 0-1-1h-1',
    'M9 12h6',
    'M9 16h4'
  ],
  // Card with stripe
  finance: [
    'M3 6.5a1.5 1.5 0 0 1 1.5-1.5h15A1.5 1.5 0 0 1 21 6.5v11a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5z',
    'M3 10h18',
    'M7 15h4'
  ],
  // Trend line rising
  demand: [
    'M3 17l6-6 4 4 8-8',
    'M15 7h6v6'
  ],
  // Document with folded corner
  reports: [
    'M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z',
    'M14 3v5h5',
    'M9 13h6',
    'M9 17h4'
  ],
  // Double chevron pointing left; rotate 180deg when the sidebar is collapsed
  collapse: [
    'M11 17l-5-5 5-5',
    'M18 17l-5-5 5-5'
  ]
}

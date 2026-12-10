<template>
  <aside class="sidebar" :class="{ collapsed }">
    <div class="sidebar-brand">
      <div class="brand-tile" aria-hidden="true">{{ t('nav.companyMonogram') }}</div>
      <div v-if="!collapsed" class="brand-text">
        <div class="brand-name">{{ t('nav.companyName') }}</div>
        <div class="brand-subtitle">{{ t('nav.subtitle') }}</div>
      </div>
    </div>

    <nav class="sidebar-nav">
      <router-link
        v-for="item in navItems"
        :key="item.to"
        :to="item.to"
        class="nav-item"
        :class="{ active: isActive(item) }"
        :aria-current="isActive(item) ? 'page' : undefined"
        :title="collapsed ? t(item.labelKey) : undefined"
      >
        <svg
          class="nav-icon"
          viewBox="0 0 24 24"
          width="20"
          height="20"
          fill="none"
          stroke="currentColor"
          stroke-width="1.75"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path v-for="d in item.icon" :key="d" :d="d" />
        </svg>
        <!-- Visually hidden (not display: none) in the rail so the label stays in the accessibility tree -->
        <span class="nav-label" :class="{ 'visually-hidden': collapsed }">{{ t(item.labelKey) }}</span>
      </router-link>
    </nav>

    <div class="sidebar-footer">
      <LanguageSwitcher
        variant="sidebar"
        :compact="collapsed"
        :placement="collapsed ? 'right-end' : 'top-start'"
      />
      <ProfileMenu
        variant="sidebar"
        :compact="collapsed"
        :placement="collapsed ? 'right-end' : 'top-start'"
        @show-profile-details="$emit('show-profile-details')"
        @show-tasks="$emit('show-tasks')"
      />
      <button
        type="button"
        class="collapse-toggle"
        :aria-label="collapseLabel"
        :aria-expanded="String(!collapsed)"
        :title="collapsed ? collapseLabel : undefined"
        @click="toggle"
      >
        <svg
          class="nav-icon collapse-icon"
          viewBox="0 0 24 24"
          width="20"
          height="20"
          fill="none"
          stroke="currentColor"
          stroke-width="1.75"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path v-for="d in navIcons.collapse" :key="d" :d="d" />
        </svg>
        <span v-if="!collapsed" class="nav-label">{{ t('nav.collapseSidebar') }}</span>
      </button>
    </div>
  </aside>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from '../composables/useI18n'
import { useSidebar } from '../composables/useSidebar'
import { navIcons } from '../assets/nav-icons'
import LanguageSwitcher from './LanguageSwitcher.vue'
import ProfileMenu from './ProfileMenu.vue'

defineEmits(['show-profile-details', 'show-tasks'])

const { t } = useI18n()
const { collapsed, toggle } = useSidebar()
const route = useRoute()

const navItems = [
  { to: '/', labelKey: 'nav.overview', icon: navIcons.overview },
  { to: '/inventory', labelKey: 'nav.inventory', icon: navIcons.inventory },
  { to: '/orders', labelKey: 'nav.orders', icon: navIcons.orders },
  { to: '/spending', labelKey: 'nav.finance', icon: navIcons.finance },
  { to: '/demand', labelKey: 'nav.demandForecast', icon: navIcons.demand },
  { to: '/reports', labelKey: 'nav.reports', icon: navIcons.reports }
]

// Exact match: the routes are flat, and a prefix match would mark '/' active everywhere
const isActive = (item) => route.path === item.to

const collapseLabel = computed(() =>
  collapsed.value ? t('nav.expandSidebar') : t('nav.collapseSidebar')
)
</script>

<style scoped>
.sidebar {
  position: sticky;
  top: 0;
  height: 100vh;
  flex-shrink: 0;
  width: var(--sidebar-width);
  background: var(--sidebar-bg);
  z-index: var(--z-sidebar);
  display: flex;
  flex-direction: column;
  transition: width var(--duration-slow) ease;
  /* overflow stays visible: the footer menus open outside the sidebar box and would be clipped */
}

.sidebar.collapsed {
  width: var(--sidebar-width-collapsed);
}

@media (prefers-reduced-motion: reduce) {
  .sidebar {
    transition: none;
  }
}

.sidebar-brand {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  height: var(--toolbar-height);
  flex-shrink: 0;
  padding: 0 var(--space-4);
  border-bottom: 1px solid var(--sidebar-line);
}

.sidebar.collapsed .sidebar-brand {
  justify-content: center;
  padding: 0;
}

.brand-tile {
  width: 36px;
  height: 36px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--radius-md);
  background: var(--color-primary);
  color: #ffffff;
  font-size: var(--text-sm);
  font-weight: 700;
}

/* min-width: 0 lets the text column shrink inside the flex row so the subtitle wraps */
.brand-text {
  min-width: 0;
}

.brand-name {
  font-size: var(--text-sm);
  font-weight: 700;
  color: var(--sidebar-text-strong);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* Wraps to two lines: the subtitle is wider than the text column */
.brand-subtitle {
  font-size: var(--text-xs);
  line-height: 1.3;
  color: var(--sidebar-text);
}

.sidebar-nav {
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
  padding: var(--space-3);
}

.nav-item,
.collapse-toggle {
  position: relative;
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-2) var(--space-3);
  border-radius: var(--radius-md);
  font-family: inherit;
  font-size: var(--text-sm);
  font-weight: 500;
  color: var(--sidebar-text);
  text-decoration: none;
  background: none;
  border: none;
  cursor: pointer;
  width: 100%;
  text-align: left;
  transition: background-color var(--duration-fast) ease, color var(--duration-fast) ease;
}

.nav-item:hover,
.collapse-toggle:hover,
.nav-item.active {
  background: var(--sidebar-hover);
  color: var(--sidebar-text-strong);
}

/* The global focus ring (#2563eb) is too dark on the ink background */
.nav-item:focus-visible,
.collapse-toggle:focus-visible {
  outline: 2px solid var(--sidebar-accent);
  outline-offset: 2px;
}

.nav-item.active::before {
  content: '';
  position: absolute;
  left: 0;
  top: var(--space-2);
  bottom: var(--space-2);
  width: 3px;
  border-radius: var(--radius-full);
  background: var(--sidebar-accent);
}

.nav-icon {
  flex-shrink: 0;
}

.nav-label {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

/* Hidden visually but still announced by screen readers */
.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

.sidebar.collapsed .nav-item,
.sidebar.collapsed .collapse-toggle {
  justify-content: center;
}

.sidebar-footer {
  margin-top: auto;
  display: flex;
  flex-direction: column;
  gap: var(--space-1);
  padding: var(--space-3);
  border-top: 1px solid var(--sidebar-line);
}

.collapse-icon {
  transition: transform var(--duration-slow) ease;
}

.sidebar.collapsed .collapse-icon {
  transform: rotate(180deg);
}

@media (prefers-reduced-motion: reduce) {
  .collapse-icon {
    transition: none;
  }
}
</style>

<template>
  <div class="language-switcher">
    <button
      class="language-button"
      :class="[{ compact }, `variant-${variant}`]"
      :aria-label="compact ? localeName : undefined"
      :title="compact ? localeName : undefined"
      @click="toggleDropdown"
      @blur="handleBlur"
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="none"
        class="globe-icon"
      >
        <circle cx="10" cy="10" r="7.5" stroke="currentColor" stroke-width="1.5"/>
        <path d="M3 10H17" stroke="currentColor" stroke-width="1.5"/>
        <path d="M10 3C10 3 7.5 5.5 7.5 10C7.5 14.5 10 17 10 17" stroke="currentColor" stroke-width="1.5"/>
        <path d="M10 3C10 3 12.5 5.5 12.5 10C12.5 14.5 10 17 10 17" stroke="currentColor" stroke-width="1.5"/>
      </svg>
      <span v-if="!compact" class="language-label">{{ localeName }}</span>
      <svg
        v-if="!compact"
        class="chevron"
        :class="{ 'chevron-open': isDropdownOpen }"
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
      >
        <path d="M4 6L8 10L12 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      </svg>
    </button>

    <div v-if="isDropdownOpen" class="dropdown-menu" :class="`placement-${placement}`">
      <button
        v-for="locale in availableLocales"
        :key="locale"
        class="dropdown-item"
        :class="{ active: currentLocale === locale }"
        @mousedown.prevent="selectLanguage(locale)"
      >
        <span class="language-name">{{ getLanguageName(locale) }}</span>
        <svg
          v-if="currentLocale === locale"
          width="18"
          height="18"
          viewBox="0 0 18 18"
          fill="none"
          class="check-icon"
        >
          <path d="M4 9L7.5 12.5L14 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useI18n } from '../composables/useI18n'

defineProps({
  // 'default' (light button) or 'sidebar' (transparent, for the dark ink sidebar)
  variant: { type: String, default: 'default', validator: (v) => ['default', 'sidebar'].includes(v) },
  // Icon-only button, used by the collapsed sidebar rail
  compact: { type: Boolean, default: false },
  // 'bottom-end' (header default), 'top-start' (sidebar expanded) or 'right-end' (sidebar rail)
  placement: { type: String, default: 'bottom-end' }
})

const { currentLocale, setLocale, availableLocales, localeName } = useI18n()

const isDropdownOpen = ref(false)

const languageNames = {
  en: 'English',
  ja: '日本語'
}

const getLanguageName = (locale) => {
  return languageNames[locale] || locale
}

const toggleDropdown = () => {
  isDropdownOpen.value = !isDropdownOpen.value
}

const handleBlur = () => {
  // Delay to allow mousedown events on dropdown items to fire first
  setTimeout(() => {
    isDropdownOpen.value = false
  }, 200)
}

const selectLanguage = (locale) => {
  setLocale(locale)
  isDropdownOpen.value = false
}
</script>

<style scoped>
.language-switcher {
  position: relative;
}

.language-button {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-2) var(--space-4);
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  cursor: pointer;
  transition: all var(--duration-slow) ease;
  font-family: inherit;
  font-size: var(--text-sm);
  color: var(--color-text-body);
}

/* Stretch to the sidebar footer width and left-align so it reads as a sidebar row */
.language-button {
  width: 100%;
  justify-content: flex-start;
}

.language-button.compact {
  justify-content: center;
}

.language-button .chevron {
  margin-left: auto;
}

.language-button:hover {
  background: var(--color-surface-hover);
  border-color: var(--color-border-strong);
}

.language-button:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
}

/* Sidebar variant: no border or fill at rest, ink-sidebar colours */
/* Radius-md matches the sidebar nav items; the base button is radius-sm */
.language-button.variant-sidebar {
  border-radius: var(--radius-md);
  background: transparent;
  border: none;
  color: var(--sidebar-text);
}

.language-button.variant-sidebar:hover {
  background: var(--sidebar-hover);
  color: var(--sidebar-text-strong);
}

.language-button.variant-sidebar:focus-visible {
  outline: 2px solid var(--sidebar-accent);
}

.language-button.variant-sidebar .globe-icon,
.language-button.variant-sidebar .chevron {
  color: inherit;
}

.globe-icon {
  color: var(--color-text-muted);
  flex-shrink: 0;
}

.language-label {
  font-weight: 500;
}

.chevron {
  color: var(--color-text-muted);
  transition: transform var(--duration-slow) ease;
  flex-shrink: 0;
}

.chevron-open {
  transform: rotate(180deg);
}

.dropdown-menu {
  position: absolute;
  top: calc(100% + var(--space-2));
  right: 0;
  min-width: 160px;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-lg);
  z-index: var(--z-dropdown);
  overflow: hidden;
}

/* Placement overrides: reset the default top/right anchor, then set the new one */
.dropdown-menu.placement-top-start {
  top: auto;
  right: auto;
  bottom: calc(100% + var(--space-2));
  left: 0;
}

.dropdown-menu.placement-right-end {
  top: auto;
  right: auto;
  bottom: 0;
  left: calc(100% + var(--space-2));
}

.dropdown-item {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
  padding: var(--space-3) var(--space-4);
  background: none;
  border: none;
  text-align: left;
  cursor: pointer;
  transition: background var(--duration-fast) ease;
  font-family: inherit;
  font-size: var(--text-sm);
  font-weight: 500;
  color: var(--color-text-body);
}

.dropdown-item:hover {
  background: var(--color-surface-hover);
}

.dropdown-item:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: -2px;
}

.dropdown-item.active {
  background: var(--color-primary-soft);
  color: var(--color-primary);
}

.language-name {
  flex: 1;
}

.check-icon {
  color: var(--color-primary);
  flex-shrink: 0;
}
</style>

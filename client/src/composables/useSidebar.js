import { ref, watch } from 'vue'

const STORAGE_KEY = 'sidebar-collapsed'

// localStorage throws in private windows or when storage is blocked; the app must still render.
const readInitial = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === 'true') return true
    if (saved === 'false') return false
  } catch (err) {
    // fall through to the viewport default
  }
  return typeof window !== 'undefined' && window.innerWidth < 1024
}

// Shared sidebar state (singleton pattern, same as useFilters)
const collapsed = ref(readInitial())

watch(collapsed, (value) => {
  try {
    localStorage.setItem(STORAGE_KEY, String(value))
  } catch (err) {
    // persistence is best-effort
  }
})

export function useSidebar() {
  const toggle = () => {
    collapsed.value = !collapsed.value
  }

  return { collapsed, toggle }
}

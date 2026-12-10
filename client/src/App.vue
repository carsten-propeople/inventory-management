<template>
  <div class="app">
    <AppSidebar
      @show-profile-details="showProfileDetails = true"
      @show-tasks="showTasks = true"
    />
    <div class="main-column">
      <FilterBar />
      <main class="main-content">
        <router-view />
      </main>
    </div>

    <ProfileDetailsModal
      :is-open="showProfileDetails"
      @close="showProfileDetails = false"
    />

    <TasksModal
      :is-open="showTasks"
      :tasks="tasks"
      @close="showTasks = false"
      @add-task="addTask"
      @delete-task="deleteTask"
      @toggle-task="toggleTask"
    />
  </div>
</template>

<script>
import { ref, onMounted, computed } from 'vue'
import { api } from './api'
import { useAuth } from './composables/useAuth'
import { useI18n } from './composables/useI18n'
import FilterBar from './components/FilterBar.vue'
import AppSidebar from './components/AppSidebar.vue'
import ProfileDetailsModal from './components/ProfileDetailsModal.vue'
import TasksModal from './components/TasksModal.vue'

export default {
  name: 'App',
  components: {
    FilterBar,
    AppSidebar,
    ProfileDetailsModal,
    TasksModal
  },
  setup() {
    const { currentUser } = useAuth()
    const { t } = useI18n()
    const showProfileDetails = ref(false)
    const showTasks = ref(false)
    const apiTasks = ref([])

    // Merge mock tasks from currentUser with API tasks
    const tasks = computed(() => {
      return [...currentUser.value.tasks, ...apiTasks.value]
    })

    const loadTasks = async () => {
      try {
        apiTasks.value = await api.getTasks()
      } catch (err) {
        console.error('Failed to load tasks:', err)
      }
    }

    const addTask = async (taskData) => {
      try {
        const newTask = await api.createTask(taskData)
        // Add new task to the beginning of the array
        apiTasks.value.unshift(newTask)
      } catch (err) {
        console.error('Failed to add task:', err)
      }
    }

    const deleteTask = async (taskId) => {
      try {
        // Check if it's a mock task (from currentUser)
        const isMockTask = currentUser.value.tasks.some(t => t.id === taskId)

        if (isMockTask) {
          // Remove from mock tasks
          const index = currentUser.value.tasks.findIndex(t => t.id === taskId)
          if (index !== -1) {
            currentUser.value.tasks.splice(index, 1)
          }
        } else {
          // Remove from API tasks
          await api.deleteTask(taskId)
          apiTasks.value = apiTasks.value.filter(t => t.id !== taskId)
        }
      } catch (err) {
        console.error('Failed to delete task:', err)
      }
    }

    const toggleTask = async (taskId) => {
      try {
        // Check if it's a mock task (from currentUser)
        const mockTask = currentUser.value.tasks.find(t => t.id === taskId)

        if (mockTask) {
          // Toggle mock task status
          mockTask.status = mockTask.status === 'pending' ? 'completed' : 'pending'
        } else {
          // Toggle API task
          const updatedTask = await api.toggleTask(taskId)
          const index = apiTasks.value.findIndex(t => t.id === taskId)
          if (index !== -1) {
            apiTasks.value[index] = updatedTask
          }
        }
      } catch (err) {
        console.error('Failed to toggle task:', err)
      }
    }

    onMounted(loadTasks)

    return {
      t,
      showProfileDetails,
      showTasks,
      tasks,
      addTask,
      deleteTask,
      toggleTask
    }
  }
}
</script>

<style>
:root {
  /* Colour: slate neutrals */
  --color-bg: #f1f5f9;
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
  --color-backdrop: rgba(15, 23, 42, 0.5);         /* modal overlay dim, ink-tinted to match the sidebar */
  --color-neutral-soft: #e0e7ff;  --color-neutral-ink: #3730a3;  /* indigo: "stable" trend badge */

  /* Colour: sidebar (dark ink) */
  --sidebar-bg: #0f172a;
  --sidebar-text: #94a3b8;        /* idle nav label + icon */
  --sidebar-text-strong: #f8fafc; /* hover/active label, brand name */
  --sidebar-hover: #1e293b;       /* hover + active item background */
  --sidebar-line: #1e293b;        /* brand/footer dividers */
  --sidebar-accent: #60a5fa;      /* active bar and focus ring; #2563eb is too dark on ink */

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
  --radius-lg: 10px;  /* panels, modals */
  --radius-full: 999px;

  /* Shadow */
  --shadow-sm: none;  /* flat: only floating overlays carry shadows */
  --shadow-md: none;
  --shadow-lg: 0 12px 32px rgba(15, 23, 42, 0.12);

  /* Type */
  --font-sans: 'IBM Plex Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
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

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: var(--font-sans);
  background: var(--color-bg);
  color: var(--color-text);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

/* Global control shape and focus; scoped view styles still override where they need to. */
button,
input,
select,
textarea {
  border-radius: var(--radius-sm);
}

input:focus,
select:focus,
textarea:focus {
  outline: none;
  box-shadow: 0 0 0 3px var(--color-focus-ring);
  border-color: var(--color-primary);
}

/* Keyboard focus on buttons and links gets a visible outline (buttons are not covered by the input rule above). */
a:focus-visible,
button:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
}

.app {
  display: flex;
  min-height: 100vh;
  background: var(--color-bg);
}

/* min-width: 0 stops wide tables and charts from forcing horizontal page scroll */
.main-column {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
}

.main-content {
  flex: 1;
  width: 100%;
  max-width: var(--content-max);
  /* Left-aligned (no auto margins) so content stays next to the sidebar on wide screens */
  padding: var(--space-6) var(--content-padding) var(--space-12);
}


.page-header {
  margin-bottom: var(--space-6);
}

.page-header h2 {
  font-size: var(--text-2xl);
  font-weight: 600;
  color: var(--color-text);
  margin-bottom: var(--space-1);
}

.page-header p {
  color: var(--color-text-muted);
  font-size: var(--text-sm);
}

/* Instrument strip: one bordered panel split into cells by 1px gaps showing the border colour */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 1px;
  background: var(--color-border);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  overflow: hidden;
  margin-bottom: var(--space-6);
}

.stat-card {
  background: var(--color-surface);
  padding: var(--space-5) var(--space-6);
}

.stat-label {
  color: var(--color-text-muted);
  font-size: var(--text-xs);
  font-weight: 600;
  margin-bottom: var(--space-2);
}

.stat-value {
  font-size: var(--text-3xl);
  font-weight: 600;
  color: var(--color-text);
  font-variant-numeric: tabular-nums;
}

.stat-card.warning .stat-value {
  color: var(--color-warning);
}

.stat-card.success .stat-value {
  color: var(--color-success);
}

.stat-card.danger .stat-value {
  color: var(--color-danger);
}

.stat-card.info .stat-value {
  color: var(--color-info);
}

.card {
  background: var(--color-surface);
  border-radius: var(--radius-lg);
  padding: var(--space-6);
  border: 1px solid var(--color-border);
  margin-bottom: var(--space-6);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--space-5);
}

.card-title {
  font-size: var(--text-base);
  font-weight: 600;
  color: var(--color-text);
}

.table-container {
  overflow-x: auto;
}

table {
  width: 100%;
  border-collapse: collapse;
}

thead {
  background: var(--color-bg);
  border-top: 1px solid var(--color-border);
  border-bottom: 1px solid var(--color-border);
}

th {
  text-align: left;
  padding: var(--space-3) var(--space-4);
  font-weight: 600;
  color: var(--color-text-muted);
  font-size: var(--text-xs);
}

td {
  padding: var(--space-3) var(--space-4);
  border-top: 1px solid var(--color-surface-hover);
  color: var(--color-text-body);
  font-size: var(--text-sm);
  font-variant-numeric: tabular-nums;
}

tbody tr {
  transition: background-color var(--duration-fast) ease;
}

tbody tr:hover {
  background: var(--color-surface-hover);
}

.badge {
  display: inline-block;
  padding: 2px var(--space-2);
  border-radius: var(--radius-full);
  font-size: var(--text-xs);
  font-weight: 600;
}

.badge.success {
  background: var(--color-success-soft);
  color: var(--color-success-ink);
}

.badge.warning {
  background: var(--color-warning-soft);
  color: var(--color-warning-ink);
}

.badge.danger {
  background: var(--color-danger-soft);
  color: var(--color-danger-ink);
}

.badge.info {
  background: var(--color-info-soft);
  color: var(--color-info-ink);
}

.badge.increasing {
  background: var(--color-success-soft);
  color: var(--color-success-ink);
}

.badge.decreasing {
  background: var(--color-danger-soft);
  color: var(--color-danger-ink);
}

.badge.stable {
  background: var(--color-neutral-soft);
  color: var(--color-neutral-ink);
}

.badge.high {
  background: var(--color-danger-soft);
  color: var(--color-danger-ink);
}

.badge.medium {
  background: var(--color-warning-soft);
  color: var(--color-warning-ink);
}

.badge.low {
  background: var(--color-info-soft);
  color: var(--color-info-ink);
}

.loading {
  text-align: center;
  padding: var(--space-12);
  color: var(--color-text-muted);
  font-size: var(--text-sm);
}

.error {
  background: var(--color-danger-bg);
  border: 1px solid var(--color-danger-soft);
  color: var(--color-danger-ink);
  padding: var(--space-4);
  border-radius: var(--radius-md);
  margin: var(--space-4) 0;
  font-size: var(--text-sm);
}
</style>

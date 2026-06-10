<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { fetchTodos } from '../api'
import CreateTodoForm from '../components/CreateTodoForm.vue'
import TodoItem from '../components/TodoItem.vue'
import UserCard from '../components/UserCard.vue'
import { useAuth } from '../composables/useAuth'
import { useFavorites } from '../composables/useFavorites'
import type { StatusFilter, Todo } from '../types'

const router = useRouter()
const { currentUser, logout } = useAuth()
const { favoriteIds, isFavorite, toggleFavorite } = useFavorites()

const todos = ref<Todo[]>([])
const loading = ref(false)
const loadError = ref('')

const statusFilter = ref<StatusFilter>('all')
const userFilter = ref<'all' | number>('all')
const search = ref('')

const userIds = computed(() =>
  [...new Set(todos.value.map((todo) => todo.userId))].sort((a, b) => a - b),
)

const filteredTodos = computed(() => {
  const query = search.value.trim().toLowerCase()
  return todos.value.filter((todo) => {
    if (statusFilter.value === 'completed' && !todo.completed) return false
    if (statusFilter.value === 'uncompleted' && todo.completed) return false
    if (statusFilter.value === 'favorites' && !favoriteIds.value.has(todo.id)) return false
    if (userFilter.value !== 'all' && todo.userId !== userFilter.value) return false
    if (query && !todo.title.toLowerCase().includes(query)) return false
    return true
  })
})

onMounted(async () => {
  loading.value = true
  try {
    todos.value = await fetchTodos()
  } catch {
    loadError.value = 'Failed to load todos'
  } finally {
    loading.value = false
  }
})

function onTodoCreated(todo: Todo) {
  const maxId = todos.value.reduce((max, item) => Math.max(max, item.id), 0)
  todos.value.unshift({ ...todo, id: Math.max(todo.id, maxId + 1) })
}

function onLogout() {
  logout()
  router.push({ name: 'login' })
}
</script>

<template>
  <main class="todos-page">
    <header class="todos-page__header">
      <h1 class="todos-page__heading">Todos</h1>
      <button class="todos-page__logout" type="button" @click="onLogout">Log out</button>
    </header>

    <UserCard v-if="currentUser" :user="currentUser" />

    <CreateTodoForm @created="onTodoCreated" />

    <section class="filters">
      <div class="filters__field">
        <label class="field-label" for="status-filter">Status</label>
        <select id="status-filter" v-model="statusFilter">
          <option value="all">All</option>
          <option value="completed">Completed</option>
          <option value="uncompleted">Uncompleted</option>
          <option value="favorites">Favorites</option>
        </select>
      </div>
      <div class="filters__field">
        <label class="field-label" for="user-filter">User</label>
        <select id="user-filter" v-model="userFilter">
          <option value="all">All Users</option>
          <option v-for="id in userIds" :key="id" :value="id">{{ id }}</option>
        </select>
      </div>
      <div class="filters__field filters__field--search">
        <label class="field-label" for="search">Search by title</label>
        <input id="search" v-model="search" type="search" placeholder="Type to search…" />
      </div>
    </section>

    <p v-if="loading" class="todos-page__state">Loading todos…</p>
    <p v-else-if="loadError" class="error-text">{{ loadError }}</p>
    <p v-else-if="filteredTodos.length === 0" class="todos-page__state">
      No todos match the current filters.
    </p>
    <ul v-else class="todo-list">
      <TodoItem
        v-for="todo in filteredTodos"
        :key="todo.id"
        :todo="todo"
        :favorite="isFavorite(todo.id)"
        @toggle-favorite="toggleFavorite"
      />
    </ul>
  </main>
</template>

<style scoped>
.todos-page {
  width: 100%;
  max-width: 900px;
  margin: 0 auto;
  padding: 1.5rem 1rem 3rem;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.todos-page__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}

.todos-page__heading {
  margin: 0;
}

.todos-page__logout {
  background: none;
  color: var(--color-danger);
  font-weight: 600;
  padding: 0.4rem 0.75rem;
}

.filters {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 1rem;
  background: var(--color-surface);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  padding: 1.25rem 1.5rem;
}

.filters__field--search {
  grid-column: 1 / -1;
}

.todos-page__state {
  margin: 0;
  color: var(--color-text-muted);
}

.todo-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}
</style>

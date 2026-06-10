<script setup lang="ts">
import type { Todo } from '../types'

defineProps<{ todo: Todo; favorite: boolean }>()

defineEmits<{ 'toggle-favorite': [id: number] }>()
</script>

<template>
  <li class="todo-item" :class="{ 'todo-item--completed': todo.completed }">
    <span class="todo-item__status" :title="todo.completed ? 'Completed' : 'Uncompleted'">
      {{ todo.completed ? '✔' : '○' }}
    </span>
    <span class="todo-item__title">{{ todo.title }}</span>
    <span class="todo-item__user">user {{ todo.userId }}</span>
    <button
      class="todo-item__favorite"
      :class="{ 'todo-item__favorite--active': favorite }"
      type="button"
      :aria-label="favorite ? 'Remove from favorites' : 'Add to favorites'"
      @click="$emit('toggle-favorite', todo.id)"
    >
      {{ favorite ? '★' : '☆' }}
    </button>
  </li>
</template>

<style scoped>
.todo-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem 1rem;
  background: var(--color-surface);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
}

.todo-item--completed .todo-item__title {
  text-decoration: line-through;
  color: var(--color-text-muted);
}

.todo-item__status {
  flex-shrink: 0;
  color: var(--color-primary);
}

.todo-item__title {
  flex: 1;
  min-width: 0;
  overflow-wrap: anywhere;
}

.todo-item__user {
  flex-shrink: 0;
  font-size: 0.75rem;
  color: var(--color-text-muted);
  background: var(--color-bg);
  padding: 0.2rem 0.5rem;
  border-radius: 999px;
}

.todo-item__favorite {
  flex-shrink: 0;
  background: none;
  font-size: 1.25rem;
  line-height: 1;
  padding: 0.15rem 0.3rem;
  color: var(--color-text-muted);
}

.todo-item__favorite--active {
  color: var(--color-favorite);
}
</style>

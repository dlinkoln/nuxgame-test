<script setup lang="ts">
import { computed, ref } from 'vue'
import { createTodo } from '../api'
import type { Todo } from '../types'

const emit = defineEmits<{ created: [todo: Todo] }>()

const userId = ref('')
const title = ref('')
const submitting = ref(false)
const error = ref('')

const canSubmit = computed(
  () => /^\d+$/.test(userId.value.trim()) && title.value.trim().length > 0 && !submitting.value,
)

function onUserIdInput(event: Event) {
  const input = event.target as HTMLInputElement
  userId.value = input.value.replace(/\D/g, '')
  input.value = userId.value
}

async function onSubmit() {
  if (!canSubmit.value) return
  submitting.value = true
  error.value = ''
  try {
    const created = await createTodo({
      userId: Number(userId.value),
      title: title.value.trim(),
    })
    emit('created', created)
    userId.value = ''
    title.value = ''
  } catch {
    error.value = 'Failed to create todo, please try again'
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <form class="create-todo" @submit.prevent="onSubmit">
    <h3 class="create-todo__title">Create todo</h3>
    <div class="create-todo__fields">
      <div class="create-todo__field create-todo__field--id">
        <label class="field-label" for="todo-user-id">User ID</label>
        <input
          id="todo-user-id"
          :value="userId"
          type="text"
          inputmode="numeric"
          placeholder="1"
          @input="onUserIdInput"
        />
      </div>
      <div class="create-todo__field create-todo__field--title">
        <label class="field-label" for="todo-title">Title</label>
        <input id="todo-title" v-model="title" type="text" placeholder="What needs to be done?" />
      </div>
      <button class="btn-primary create-todo__submit" type="submit" :disabled="!canSubmit">
        {{ submitting ? 'Adding…' : 'Add' }}
      </button>
    </div>
    <p v-if="error" class="error-text">{{ error }}</p>
  </form>
</template>

<style scoped>
.create-todo {
  background: var(--color-surface);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  padding: 1.25rem 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.create-todo__title {
  margin: 0;
}

.create-todo__fields {
  display: flex;
  gap: 1rem;
  align-items: flex-end;
  flex-wrap: wrap;
}

.create-todo__field--id {
  flex: 0 0 110px;
}

.create-todo__field--title {
  flex: 1 1 240px;
}

.create-todo__submit {
  flex: 0 0 auto;
}

@media (max-width: 480px) {
  .create-todo__field--id,
  .create-todo__field--title,
  .create-todo__submit {
    flex: 1 1 100%;
  }
}
</style>

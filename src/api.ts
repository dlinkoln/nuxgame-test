import type { Todo, User } from './types'

const BASE_URL = 'https://jsonplaceholder.typicode.com'

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${BASE_URL}${path}`, init)
  if (!response.ok) {
    throw new Error(`Request failed: ${response.status} ${response.statusText}`)
  }
  return response.json() as Promise<T>
}

export function fetchUsers(): Promise<User[]> {
  return request<User[]>('/users')
}

export function fetchTodos(): Promise<Todo[]> {
  return request<Todo[]>('/todos')
}

export function createTodo(payload: { userId: number; title: string }): Promise<Todo> {
  return request<Todo>('/todos', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...payload, completed: false }),
  })
}

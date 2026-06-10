import { computed, ref } from 'vue'
import type { User } from '../types'

const STORAGE_KEY = 'auth:user'

function readStoredUser(): User | null {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as User) : null
  } catch {
    return null
  }
}

const currentUser = ref<User | null>(readStoredUser())

export function useAuth() {
  const isAuthenticated = computed(() => currentUser.value !== null)

  function login(user: User) {
    currentUser.value = user
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(user))
  }

  function logout() {
    currentUser.value = null
    sessionStorage.removeItem(STORAGE_KEY)
  }

  return { currentUser, isAuthenticated, login, logout }
}

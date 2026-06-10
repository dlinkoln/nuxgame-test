import { ref } from 'vue'

const STORAGE_KEY = 'todos:favorites'

function readStoredIds(): number[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed.filter((id) => typeof id === 'number') : []
  } catch {
    return []
  }
}

const favoriteIds = ref<Set<number>>(new Set(readStoredIds()))

function persist() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...favoriteIds.value]))
}

export function useFavorites() {
  function isFavorite(id: number): boolean {
    return favoriteIds.value.has(id)
  }

  function toggleFavorite(id: number) {
    const next = new Set(favoriteIds.value)
    if (next.has(id)) {
      next.delete(id)
    } else {
      next.add(id)
    }
    favoriteIds.value = next
    persist()
  }

  return { favoriteIds, isFavorite, toggleFavorite }
}

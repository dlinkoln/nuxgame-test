<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { fetchUsers } from '../api'
import { useAuth } from '../composables/useAuth'

const router = useRouter()
const { login } = useAuth()

const username = ref('')
const phone = ref('')
const loading = ref(false)
const error = ref('')

const canSubmit = computed(
  () => username.value.trim().length > 0 && phone.value.trim().length > 0 && !loading.value,
)

function onUsernameInput(event: Event) {
  const input = event.target as HTMLInputElement
  username.value = input.value.replace(/[^A-Za-z]/g, '')
  input.value = username.value
}

function onPhoneInput(event: Event) {
  const input = event.target as HTMLInputElement
  phone.value = input.value.replace(/[A-Za-z]/g, '')
  input.value = phone.value
}

function normalizePhone(value: string): string {
  return value.replace(/\D/g, '')
}

async function onSubmit() {
  if (!canSubmit.value) return
  loading.value = true
  error.value = ''
  try {
    const users = await fetchUsers()
    const matched = users.find(
      (user) =>
        user.username.toLowerCase() === username.value.trim().toLowerCase() &&
        normalizePhone(user.phone) === normalizePhone(phone.value),
    )
    if (matched) {
      login(matched)
      router.push({ name: 'todos' })
    } else {
      error.value = 'Login error'
    }
  } catch {
    error.value = 'Network error, please try again'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="login-frame">
    <header class="login-frame__header"></header>

    <main class="login-frame__content">
      <form class="login-card" novalidate @submit.prevent="onSubmit">
        <div class="login-card__heading">
          <span class="login-card__heading-text">description</span>
        </div>

        <span class="login-card__description">description</span>

        <div class="login-card__body">
          <div class="login-card__fields">
            <div class="login-card__input-wrap">
              <input
                id="username"
                class="login-card__input"
                :value="username"
                type="text"
                placeholder="Username"
                autocomplete="username"
                aria-label="Username"
                @input="onUsernameInput"
              />
            </div>
            <div class="login-card__input-wrap">
              <input
                id="phone"
                class="login-card__input"
                :value="phone"
                type="tel"
                placeholder="Phone Number"
                autocomplete="tel"
                aria-label="Phone Number"
                @input="onPhoneInput"
              />
            </div>
          </div>

          <button class="login-card__submit" type="submit" :disabled="!canSubmit">
            {{ loading ? 'Logging in…' : 'Login' }}
          </button>
        </div>

        <p v-if="error" class="login-card__error">{{ error }}</p>
      </form>
    </main>

    <footer class="login-frame__footer"></footer>
  </div>
</template>

<style scoped>
.login-frame {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: #545454;
  font-family: 'Roboto', sans-serif;
}

.login-frame__header {
  height: 60px;
  flex-shrink: 0;
  background: #474747;
}

.login-frame__footer {
  height: 270px;
  flex-shrink: 0;
  background: #474747;
}

.login-frame__content {
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding: 208px 16px 40px;
}

.login-card {
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 0 0 30px;
  gap: 50px;
  isolation: isolate;
  width: 447px;
  max-width: 100%;
  background: #c4c4c4;
  border-radius: 5px;
}

.login-card__heading {
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  padding: 15px 0;
  gap: 10px;
  align-self: stretch;
  background: #a5a5a5;
  border-radius: 5px 5px 0 0;
  z-index: 0;
}

.login-card__heading-text {
  font-weight: 400;
  font-size: 17px;
  line-height: 21px;
  letter-spacing: -0.025em;
  color: #5f5f5f;
}

.login-card__description {
  position: absolute;
  left: 25px;
  top: 66px;
  font-weight: 400;
  font-size: 15px;
  line-height: 21px;
  letter-spacing: -0.025em;
  color: #5f5f5f;
  z-index: 2;
}

.login-card__body {
  display: flex;
  flex-direction: column;
  align-items: center;
  align-self: stretch;
  padding: 0 25px;
  gap: 25px;
  z-index: 1;
}

.login-card__fields {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  align-self: stretch;
  gap: 20px;
}

.login-card__input-wrap {
  display: flex;
  flex-direction: row;
  align-items: center;
  align-self: stretch;
  padding: 10px;
  gap: 10px;
  height: 41px;
  background: #ffffff;
  border-radius: 5px;
}

.login-card__input {
  flex: 1;
  min-width: 0;
  border: none;
  outline: none;
  padding: 0;
  background: transparent;
  font-family: inherit;
  font-weight: 400;
  font-size: 17px;
  line-height: 21px;
  letter-spacing: -0.025em;
  color: #353535;
}

.login-card__input::placeholder {
  color: #353535;
}

.login-card__submit {
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  align-self: stretch;
  padding: 10px 30px;
  gap: 10px;
  height: 41px;
  background: #519945;
  border: none;
  border-radius: 5px;
  font-family: inherit;
  font-weight: 600;
  font-size: 17px;
  line-height: 21px;
  letter-spacing: -0.025em;
  color: #ffffff;
  cursor: pointer;
  transition: background-color 0.15s ease, opacity 0.15s ease;
}

.login-card__submit:hover:not(:disabled) {
  background: #437f39;
}

.login-card__submit:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}

.login-card__error {
  margin: -30px 0 0;
  font-size: 15px;
  line-height: 21px;
  letter-spacing: -0.025em;
  color: #b03030;
}

@media (max-width: 640px) {
  .login-frame__content {
    padding-top: 80px;
  }

  .login-frame__footer {
    height: 120px;
  }
}
</style>

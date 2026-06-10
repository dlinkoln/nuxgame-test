<script setup lang="ts">
import type { User } from '../types'

defineProps<{ user: User }>()
</script>

<template>
  <section class="user-card">
    <div class="user-card__main">
      <h2 class="user-card__name">{{ user.name }}</h2>
      <span class="user-card__username">@{{ user.username }}</span>
    </div>
    <dl class="user-card__details">
      <div class="user-card__row">
        <dt>Email</dt>
        <dd>{{ user.email }}</dd>
      </div>
      <div class="user-card__row">
        <dt>Phone</dt>
        <dd>{{ user.phone }}</dd>
      </div>
      <div class="user-card__row">
        <dt>Website</dt>
        <dd>{{ user.website }}</dd>
      </div>
      <div class="user-card__row">
        <dt>City</dt>
        <dd>{{ user.address.city }}, {{ user.address.street }} {{ user.address.suite }}</dd>
      </div>
      <div class="user-card__row">
        <dt>Company</dt>
        <dd>{{ user.company.name }}</dd>
      </div>
    </dl>
  </section>
</template>

<style scoped>
.user-card {
  background: var(--color-surface);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.user-card__main {
  display: flex;
  align-items: baseline;
  gap: 0.75rem;
  flex-wrap: wrap;
}

.user-card__name {
  margin: 0;
  font-size: 1.35rem;
}

.user-card__username {
  color: var(--color-text-muted);
}

.user-card__details {
  margin: 0;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 0.75rem 1.5rem;
}

.user-card__row dt {
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--color-text-muted);
}

.user-card__row dd {
  margin: 0.15rem 0 0;
  word-break: break-word;
}
</style>

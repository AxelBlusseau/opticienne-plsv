<script setup lang="ts">
type State = ReturnType<typeof useOpenNow>['value']

defineProps<{ state: State }>()
</script>

<template>
  <p class="status" :class="state && (state.open ? 'is-open' : 'is-closed')" aria-live="polite">
    <span class="status__dot" aria-hidden="true" />
    {{ state?.label ?? 'Du mardi au samedi' }}
  </p>
</template>

<style scoped>
.status {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  width: fit-content;
  padding: 0.45rem 1rem;
  border-radius: 999px;
  background: var(--color-blanc);
  color: var(--color-noir);
  font-weight: 500;
}

.status__dot {
  width: 0.55rem;
  height: 0.55rem;
  border-radius: 50%;
  background: rgb(17 17 17 / 0.3);
}

.is-open .status__dot {
  background: #1fb866;
  box-shadow: 0 0 0 4px rgb(31 184 102 / 0.2);
}

.is-closed .status__dot {
  background: var(--color-corail);
}
</style>

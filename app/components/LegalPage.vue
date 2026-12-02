<script setup lang="ts">
defineProps<{ title: string; version?: string }>()
</script>

<template>
  <article class="legal page-x page-w">
    <header class="legal__head">
      <h1 class="legal__title">{{ title }}</h1>
      <p v-if="version" class="mt-4 text-gris">{{ version }}</p>
    </header>
    <div class="legal__body">
      <slot />
    </div>
  </article>
</template>

<style scoped>
.legal {
  padding-block: clamp(2.5rem, 6vw, 5rem) clamp(4rem, 8vw, 7rem);
}

.legal__head {
  max-width: 40ch;
  padding-bottom: clamp(2rem, 4vw, 3rem);
  border-bottom: 1px solid var(--color-trait);
}

.legal__title {
  font-size: clamp(1.9rem, 1.2rem + 2.6vw, 3.5rem);
  font-weight: 500;
  line-height: 1.05;
  letter-spacing: -0.04em;
}

.legal__body {
  max-width: 72ch;
  padding-top: clamp(2rem, 4vw, 3rem);
}

.legal__body :deep(h2) {
  margin-top: 3rem;
  margin-bottom: 1rem;
  font-size: clamp(1.3rem, 1.05rem + 0.9vw, 1.75rem);
  line-height: 1.2;
  letter-spacing: -0.02em;
}

.legal__body :deep(h2:first-child) {
  margin-top: 0;
}

.legal__body :deep(h3) {
  margin-top: 2rem;
  margin-bottom: 0.75rem;
  font-size: 1.1rem;
}

.legal__body :deep(p + p),
.legal__body :deep(p + ul),
.legal__body :deep(ul + p) {
  margin-top: 1em;
}

.legal__body :deep(ul) {
  padding-left: 1.25rem;
  list-style: disc;
}

.legal__body :deep(a) {
  text-decoration: underline;
  text-underline-offset: 0.2em;
  overflow-wrap: anywhere;
}

.legal__body :deep(dl) {
  display: grid;
  border-top: 1px solid var(--color-trait);
}

.legal__body :deep(dl > div) {
  display: grid;
  gap: 0.25rem 2rem;
  padding-block: 0.85rem;
  border-bottom: 1px solid var(--color-trait);
}

@media (min-width: 640px) {
  .legal__body :deep(dl > div) {
    grid-template-columns: 16rem 1fr;
  }
}

.legal__body :deep(dt) {
  color: var(--color-gris);
}

.legal__body :deep(.table-wrap) {
  overflow-x: auto;
  margin-block: 1.5rem;
}

.legal__body :deep(table) {
  width: 100%;
  min-width: 640px;
  border-collapse: collapse;
  font-size: 0.95rem;
}

.legal__body :deep(th),
.legal__body :deep(td) {
  padding: 0.75rem 0.75rem 0.75rem 0;
  border-bottom: 1px solid var(--color-trait);
  text-align: left;
  vertical-align: top;
}

.legal__body :deep(th) {
  font-weight: 500;
  color: var(--color-bleu);
}
</style>

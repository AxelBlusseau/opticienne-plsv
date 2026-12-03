<template>
  <span class="lens" aria-hidden="true">
    <MuralShape shape="dotted-ring" class="lens__ring" />
    <MuralShape shape="disc" class="lens__dot" />
  </span>
</template>

<style scoped>
.lens {
  position: relative;
  display: grid;
  place-items: center;
  aspect-ratio: 1;
}

.lens__ring {
  position: absolute;
  inset: 0;
  color: var(--color-bleu);
}

.lens__dot {
  width: 24%;
  color: var(--color-corail);
  transition: transform 500ms var(--ease-spring);
}

@media (prefers-reduced-motion: no-preference) {
  .lens__ring {
    animation: spin 24s linear infinite;
  }
}
</style>

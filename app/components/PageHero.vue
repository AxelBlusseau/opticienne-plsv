<script setup lang="ts">
withDefaults(
  defineProps<{
    title: string
    image?: { src: string; alt: string; width: number; height: number; position?: string }
    /** Forme de la fresque qui accompagne la photo */
    motif?: 'half' | 'dots' | 'rainbow' | 'arch'
  }>(),
  { motif: 'half' },
)
</script>

<template>
  <section class="phero page-x page-w" :class="image && 'phero--media'">
    <div class="phero__text">
      <h1 class="phero__title">
        <template v-for="(w, i) in title.split(' ')" :key="i">
          <span class="word"><span class="word__in" :style="{ '--i': i }">{{ w }}</span></span>{{ ' ' }}
        </template>
      </h1>
      <div v-if="$slots.default" class="phero__intro">
        <slot />
      </div>
    </div>

    <div v-if="image" class="phero__visual">
      <div class="phero__card">
        <NuxtImg
          format="webp"
          :src="image.src"
          :alt="image.alt"
          :width="image.width"
          :height="image.height"
          sizes="xs:100vw lg:45vw"
          preload
          fetchpriority="high"
          class="phero__img"
          :style="image.position ? { objectPosition: image.position } : undefined"
        />
      </div>
      <MuralShape :shape="motif" class="phero__motif" :class="`phero__motif--${motif}`" />
    </div>
  </section>
</template>

<style scoped>
/* ---------- Animations de chargement ---------- */
.word {
  display: inline-block;
  overflow: hidden;
  /* Fenêtre élargie (compensée par les marges négatives) : sans elle, l'interligne serré
     et l'interlettrage négatif rognent le haut des lettres rondes (S, O…) et les accents */
  padding: 0.14em 0.06em 0.1em;
  margin: -0.14em -0.06em -0.1em;
  vertical-align: top;
}

.word__in {
  display: inline-block;
}

@media (prefers-reduced-motion: no-preference) {
  .word__in {
    animation: word-up 900ms var(--ease-out) both;
    animation-delay: calc(60ms + var(--i) * 50ms);
  }
  .phero__intro {
    animation: load-up 800ms var(--ease-out) both;
    animation-delay: 450ms;
  }
  /* La photo fait la mise au point */
  .phero__img {
    animation: focus-in 1400ms var(--ease-out) both;
    animation-delay: 150ms;
  }
  .phero__motif {
    animation: pop-in 800ms cubic-bezier(0.34, 1.56, 0.64, 1) both;
    animation-delay: 800ms;
  }
}

@keyframes word-up {
  from {
    transform: translateY(130%);
  }
}

@keyframes load-up {
  from {
    opacity: 0;
    transform: translateY(18px);
  }
}

@keyframes focus-in {
  from {
    filter: blur(16px);
    transform: scale(1.1);
  }
}

@keyframes pop-in {
  from {
    opacity: 0;
    transform: scale(0.5) rotate(-20deg);
  }
}

.phero {
  display: grid;
  gap: 2.5rem;
  padding-block: clamp(1.5rem, 4vw, 3.5rem) clamp(3.5rem, 7vw, 6rem);
}

@media (min-width: 1024px) {
  .phero--media {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    column-gap: clamp(3rem, 6vw, 6rem);
    align-items: center;
  }
}

.phero__text {
  display: grid;
  gap: clamp(1.75rem, 3vw, 2.5rem);
  align-content: start;
}

.phero:not(.phero--media) .phero__text {
  max-width: 56rem;
}

.phero__title {
  font-size: clamp(2.5rem, 1.3rem + 4.6vw, 5.25rem);
  font-weight: 500;
  line-height: 1;
  letter-spacing: -0.045em;
}

.phero__intro {
  max-width: 58ch;
}

.phero__intro :deep(p + p) {
  margin-top: 1em;
}

.phero__visual {
  position: relative;
  padding-bottom: 1.5rem;
}

.phero__card {
  position: relative;
  z-index: 1;
  overflow: hidden;
  border-radius: var(--radius-card);
  background: var(--color-bleu);
}

.phero__img {
  display: block;
  width: 100%;
  aspect-ratio: 5 / 5.4;
  object-fit: cover;
}

@media (max-width: 1023px) {
  .phero__img {
    aspect-ratio: 4 / 3.4;
  }
}

.phero__motif {
  position: absolute;
  z-index: 2;
  width: clamp(6rem, 13vw, 10rem);
  color: var(--color-noir);
}

.phero__motif--half {
  left: 1.5rem;
  bottom: 0;
  color: var(--color-corail);
}

.phero__motif--dots {
  right: 1.5rem;
  bottom: 0;
  color: var(--color-bleu);
}

.phero__motif--rainbow {
  left: 1.5rem;
  bottom: 0;
}

.phero__motif--arch {
  right: 1.5rem;
  bottom: 0;
  color: var(--color-bleu);
}
</style>

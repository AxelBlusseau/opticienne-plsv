<script setup lang="ts">
/**
 * Diaporama des locaux : chaque photo s'ouvre comme un diaphragme (cercle qui s'agrandit),
 * avec un léger zoom lent. Défilement automatique avec bouton pause (WCAG 2.2.2),
 * arrêté si l'onglet est masqué ou si l'utilisateur préfère réduire les animations.
 */
const props = withDefaults(
  defineProps<{
    slides: { src: string; alt: string; width: number; height: number; position?: string }[]
    interval?: number
  }>(),
  { interval: 5500 },
)

const current = ref(0)
const previous = ref<number | null>(null)
const playing = ref(true)
const reduced = ref(false)
let timer: ReturnType<typeof setTimeout> | undefined

function go(i: number) {
  if (i === current.value) return
  previous.value = current.value
  current.value = (i + props.slides.length) % props.slides.length
  schedule()
}

function schedule() {
  clearTimeout(timer)
  if (!playing.value || reduced.value || document.hidden) return
  timer = setTimeout(() => go(current.value + 1), props.interval)
}

function toggle() {
  playing.value = !playing.value
  schedule()
}

function onVisibility() {
  schedule()
}

onMounted(() => {
  reduced.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduced.value) playing.value = false
  schedule()
  document.addEventListener('visibilitychange', onVisibility)
})
onBeforeUnmount(() => {
  clearTimeout(timer)
  document.removeEventListener('visibilitychange', onVisibility)
})
</script>

<template>
  <div class="show" role="region" aria-roledescription="carrousel" aria-label="Photos du magasin" :style="{ '--interval': `${interval}ms` }">
    <div
      v-for="(s, i) in slides"
      :key="s.src"
      class="show__slide"
      :class="{ 'is-active': i === current, 'is-prev': i === previous, 'is-next': i === (current + 1) % slides.length }"
      :aria-hidden="i !== current"
    >
      <!-- Images en lazy dans des diapos en display:none : seules la photo affichée
           et la suivante sont téléchargées (toutes restent dans le HTML pour être pré-générées) -->
      <NuxtImg
        format="webp"
        :src="s.src"
        :alt="s.alt"
        :width="s.width"
        :height="s.height"
        sizes="xs:88vw md:70vw lg:42vw"
        :preload="i === 0"
        :loading="i === 0 ? 'eager' : 'lazy'"
        :fetchpriority="i === 0 ? 'high' : 'low'"
        class="show__img"
        :style="s.position ? { objectPosition: s.position } : undefined"
      />
    </div>

    <div class="show__controls">
      <button type="button" class="show__pause" @click="toggle">
        <span class="sr-only">{{ playing ? 'Mettre le diaporama en pause' : 'Relancer le diaporama' }}</span>
        <svg v-if="playing" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6v12M15 6v12" /></svg>
        <svg v-else viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" /></svg>
      </button>
      <div class="show__dots">
        <button
          v-for="(s, i) in slides"
          :key="s.src"
          type="button"
          class="show__dot"
          :class="{ 'is-active': i === current, 'is-playing': playing }"
          :aria-current="i === current ? 'true' : undefined"
          @click="go(i)"
        >
          <span class="sr-only">Photo {{ i + 1 }} sur {{ slides.length }}</span>
          <span class="show__bar" aria-hidden="true"><span :key="`${current}-${playing}`" class="show__fill" /></span>
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.show {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  aspect-ratio: 1 / 1.02;
  border-radius: var(--radius-card);
  background: var(--color-bleu);
}

@media (max-width: 1023px) {
  .show {
    aspect-ratio: 4 / 3.6;
  }
}

.show__slide {
  position: absolute;
  inset: 0;
  display: none;
}

/* La suivante est rendue (donc téléchargée) mais invisible, prête pour la transition */
.show__slide.is-next {
  display: block;
  visibility: hidden;
}

.show__slide.is-prev {
  z-index: 1;
  display: block;
  visibility: visible;
}

.show__slide.is-active {
  z-index: 2;
  display: block;
  visibility: visible;
}

.show__img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

@media (prefers-reduced-motion: no-preference) {
  /* Ouverture en diaphragme */
  .show__slide.is-active {
    animation: iris 1100ms var(--ease-in-out) both;
  }
  /* Première photo : pas d'ouverture au chargement (c'est l'image LCP) */
  .show__slide:first-child.is-active:not(:has(~ .is-prev)) {
    animation: none;
  }
  .show__slide.is-active .show__img {
    animation: drift calc(var(--interval) + 1500ms) linear both;
  }
}

@media (prefers-reduced-motion: reduce) {
  .show__slide.is-active {
    animation: fade 300ms ease both;
  }
}

@keyframes iris {
  from {
    clip-path: circle(0% at 50% 50%);
  }
  to {
    clip-path: circle(75% at 50% 50%);
  }
}

@keyframes drift {
  from {
    transform: scale(1.1);
  }
  to {
    transform: scale(1);
  }
}

@keyframes fade {
  from {
    opacity: 0;
  }
}

/* ---------- Contrôles ---------- */
.show__controls {
  position: absolute;
  right: 1.25rem;
  bottom: 1.25rem;
  z-index: 3;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.35rem 0.85rem 0.35rem 0.35rem;
  border-radius: 999px;
  background: rgb(255 255 255 / 0.92);
  backdrop-filter: blur(8px);
}

.show__pause {
  display: grid;
  place-items: center;
  width: 2.25rem;
  height: 2.25rem;
  border-radius: 50%;
  background: var(--color-noir);
  color: var(--color-blanc);
  cursor: pointer;
  transition: transform 140ms var(--ease-out);
}

.show__pause:active {
  transform: scale(0.94);
}

.show__pause svg {
  width: 1rem;
  height: 1rem;
  fill: currentColor;
  stroke: currentColor;
  stroke-width: 2.2;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.show__dots {
  display: flex;
}

/* Zone tactile de 24 × 24 px minimum, barre visuelle fine à l'intérieur */
.show__dot {
  display: grid;
  align-items: center;
  min-width: 1.5rem;
  height: 1.5rem;
  padding-inline: 0.15rem;
  cursor: pointer;
}

.show__bar {
  position: relative;
  display: block;
  width: 1.2rem;
  height: 0.4rem;
  overflow: hidden;
  border-radius: 999px;
  background: rgb(17 17 17 / 0.16);
  transition: width 300ms var(--ease-out);
}

.show__dot.is-active .show__bar {
  width: 2.5rem;
}

@media (max-width: 639px) {
  .show__controls {
    right: 0.75rem;
    bottom: 0.75rem;
    gap: 0.35rem;
  }
  .show__bar {
    width: 0.8rem;
  }
  .show__dot.is-active .show__bar {
    width: 1.75rem;
  }
}

.show__fill {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: var(--color-noir);
  transform: scaleX(0);
  transform-origin: left center;
}

.show__dot.is-active .show__fill {
  transform: scaleX(1);
}

@media (prefers-reduced-motion: no-preference) {
  .show__dot.is-active.is-playing .show__fill {
    animation: progress var(--interval) linear both;
  }
}

@keyframes progress {
  from {
    transform: scaleX(0);
  }
}
</style>

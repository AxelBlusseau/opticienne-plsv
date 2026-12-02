<script setup lang="ts">
import type { Photo } from '~/data/galleries'

const props = withDefaults(defineProps<{ photos: Photo[]; initial?: number; label: string }>(), { initial: 12 })

const expanded = ref(false)
const items = useTemplateRef<HTMLElement[]>('items')
const visible = computed(() => (expanded.value ? props.photos.length : Math.min(props.initial, props.photos.length)))

async function showMore() {
  const first = visible.value
  expanded.value = true
  await nextTick()
  items.value?.[first]?.querySelector('button')?.focus()
}

/* ---------- Visionneuse ---------- */
const dialog = useTemplateRef<HTMLDialogElement>('dialog')
const current = ref(0)
const photo = computed(() => props.photos[current.value]!)

function openAt(i: number) {
  current.value = i
  dialog.value?.showModal()
}

function go(step: number) {
  const n = props.photos.length
  current.value = (current.value + step + n) % n
}

function onKey(e: KeyboardEvent) {
  if (e.key === 'ArrowRight') go(1)
  else if (e.key === 'ArrowLeft') go(-1)
}

function onBackdrop(e: MouseEvent) {
  if (e.target === dialog.value) dialog.value?.close()
}
</script>

<template>
  <div>
    <ul class="gallery" :aria-label="label" :style="{ '--cols': Math.min(4, photos.length) }" data-reveal="stagger">
      <li
        v-for="(p, i) in photos"
        v-show="i < visible"
        ref="items"
        :key="p.src"
        class="gallery__item"
      >
        <button type="button" class="gallery__btn" :class="`gallery__btn--${p.kind}`" :style="{ '--i': i % 7 }" @click="openAt(i)">
          <span class="gallery__float">
            <NuxtImg
          format="webp"
              :src="p.src"
              :alt="p.alt"
              :width="p.width"
              :height="p.height"
              sizes="xs:50vw md:33vw xl:340px"
              loading="lazy"
              class="gallery__img"
            />
          </span>
          <span class="gallery__zoom" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 6v12M6 12h12" /></svg></span>
          <span class="sr-only">Agrandir</span>
        </button>
      </li>
    </ul>

    <div v-if="photos.length > initial && !expanded" class="mt-10 flex justify-center">
      <button type="button" class="btn btn-ligne" @click="showMore">Afficher davantage</button>
    </div>

    <dialog ref="dialog" class="viewer on-dark" :aria-label="label" @keydown="onKey" @click="onBackdrop">
      <div class="viewer__frame">
        <!-- Fichier d'origine : les variantes IPX ne sont générées que pour les images rendues côté serveur -->
        <img :key="photo.src" :src="photo.src" :alt="photo.alt" :width="photo.width" :height="photo.height" class="viewer__img" />
        <p class="viewer__caption">
          <span>{{ photo.alt }}</span>
          <span class="tabular-nums text-white/60">{{ current + 1 }} / {{ photos.length }}</span>
        </p>
      </div>
      <button type="button" class="viewer__nav viewer__nav--prev" @click="go(-1)">
        <span class="sr-only">Photo précédente</span>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
      </button>
      <button type="button" class="viewer__nav viewer__nav--next" @click="go(1)">
        <span class="sr-only">Photo suivante</span>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
      </button>
      <form method="dialog">
        <button type="submit" class="viewer__close" autofocus>
          <span class="sr-only">Fermer</span>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
      </form>
    </dialog>
  </div>
</template>

<style scoped>
.gallery {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(0.6rem, 1.4vw, 1.25rem);
}

@media (min-width: 768px) {
  .gallery {
    grid-template-columns: repeat(min(3, var(--cols, 3)), minmax(0, 1fr));
  }
}

@media (min-width: 1280px) {
  .gallery {
    grid-template-columns: repeat(var(--cols, 4), minmax(0, 1fr));
  }
}

.gallery__btn {
  position: relative;
  display: block;
  width: 100%;
  aspect-ratio: 1;
  overflow: hidden;
  border-radius: var(--radius-card);
  background: var(--color-panneau);
  cursor: zoom-in;
  transition: background-color 350ms var(--ease-out);
}

.gallery__float {
  display: block;
  width: 100%;
  height: 100%;
}

.gallery__img {
  display: block;
  width: 100%;
  height: 100%;
  transition: transform 600ms var(--ease-out);
}

/* Monture détourée : posée au centre de la carte, fond blanc effacé.
   Le mode de fusion est sur le conteneur animé : sur l'image, l'animation
   l'isolerait du fond de la carte. */
.gallery__btn--packshot .gallery__float {
  mix-blend-mode: multiply;
}

.gallery__btn--packshot .gallery__img {
  object-fit: contain;
  padding: 14%;
  filter: brightness(1.04) contrast(1.06);
}

.gallery__btn--photo .gallery__img {
  object-fit: cover;
}

/* Les montures flottent doucement, chacune à son rythme */
@media (prefers-reduced-motion: no-preference) {
  .gallery__btn--packshot .gallery__float {
    animation: float 4.5s ease-in-out infinite;
    animation-delay: calc(var(--i, 0) * -0.9s);
  }
}

@keyframes float {
  50% {
    transform: translateY(-12px) rotate(-2deg);
  }
}

.gallery__zoom {
  position: absolute;
  right: 0.85rem;
  bottom: 0.85rem;
  display: grid;
  place-items: center;
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 50%;
  background: var(--color-blanc);
  color: var(--color-noir);
  opacity: 0;
  transform: scale(0.6);
  transition:
    opacity 200ms ease,
    transform 260ms var(--ease-out);
}

.gallery__zoom svg {
  width: 1rem;
  height: 1rem;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
}

/* Au survol : la carte devient bleue et la monture se soulève */
@media (hover: hover) and (pointer: fine) {
  .gallery__btn--packshot:hover {
    background: var(--color-bleu-clair);
  }
  .gallery__btn--packshot:hover .gallery__img {
    transform: scale(1.1) rotate(-6deg);
  }
  .gallery__btn--photo:hover .gallery__img {
    transform: scale(1.06);
  }
  .gallery__btn:hover .gallery__zoom {
    opacity: 1;
    transform: scale(1);
  }
}

/* Même retour visuel au clavier */
.gallery__btn--packshot:focus-visible {
  background: var(--color-bleu-clair);
}

.gallery__btn:focus-visible .gallery__zoom {
  opacity: 1;
  transform: scale(1);
}

/* ---------- Visionneuse ---------- */
.viewer {
  width: 100vw;
  max-width: none;
  height: 100dvh;
  max-height: none;
  margin: 0;
  padding: clamp(1rem, 4vw, 3rem);
  background: transparent;
  color: var(--color-blanc);
}

.viewer::backdrop {
  background: rgb(0 0 0 / 0.9);
}

.viewer[open] {
  display: grid;
  place-items: center;
}

@media (prefers-reduced-motion: no-preference) {
  .viewer[open] .viewer__frame {
    animation: viewer-in 260ms var(--ease-out);
  }
  .viewer[open]::backdrop {
    animation: backdrop-in 200ms ease;
  }
}

@keyframes viewer-in {
  from {
    opacity: 0;
    transform: scale(0.96);
  }
}

@keyframes backdrop-in {
  from {
    opacity: 0;
  }
}

.viewer__frame {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  width: min(1100px, 100%);
}

.viewer__img {
  max-width: 100%;
  max-height: calc(100dvh - 9rem);
  /* Les packshots d'origine sont petits (425 px) : on les affiche au moins en 720 px */
  width: min(100%, 720px);
  height: auto;
  object-fit: contain;
  border-radius: var(--radius-tile);
  background: var(--color-blanc);
}

.viewer__caption {
  display: flex;
  gap: 1.5rem;
  justify-content: space-between;
  width: 100%;
  font-size: 0.95rem;
}

.viewer__nav,
.viewer__close {
  position: fixed;
  display: grid;
  place-items: center;
  width: 3rem;
  height: 3rem;
  border-radius: 50%;
  background: rgb(255 255 255 / 0.12);
  color: var(--color-blanc);
  cursor: pointer;
  transition:
    background-color 160ms ease,
    transform 140ms var(--ease-out);
}

.viewer__nav:active,
.viewer__close:active {
  transform: scale(0.94);
}

@media (hover: hover) and (pointer: fine) {
  .viewer__nav:hover,
  .viewer__close:hover {
    background: rgb(255 255 255 / 0.24);
  }
}

.viewer__nav svg,
.viewer__close svg {
  width: 1.4rem;
  height: 1.4rem;
  fill: none;
  stroke: currentColor;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.viewer__nav {
  top: 50%;
  margin-top: -1.5rem;
}

.viewer__nav--prev {
  left: clamp(0.5rem, 2vw, 1.5rem);
}

.viewer__nav--next {
  right: clamp(0.5rem, 2vw, 1.5rem);
}

.viewer__close {
  top: clamp(0.75rem, 2vw, 1.5rem);
  right: clamp(0.75rem, 2vw, 1.5rem);
}

@media (max-width: 639px) {
  .viewer__nav {
    top: auto;
    bottom: 1rem;
    margin-top: 0;
  }
}
</style>

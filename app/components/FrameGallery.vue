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

// Visionneuse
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
        <button type="button" class="frame gallery__btn" :class="`frame--${p.kind}`" :style="{ '--i': i % 7 }" @click="openAt(i)">
          <span class="frame__float">
            <NuxtImg
              format="webp"
              :src="p.src"
              :alt="p.alt"
              :width="p.width"
              :height="p.height"
              sizes="xs:50vw md:33vw xl:340px"
              loading="lazy"
              class="frame__img"
            />
          </span>
          <span class="frame__badge"><AppIcon name="plus" /></span>
          <span class="sr-only">Agrandir</span>
        </button>
      </li>
    </ul>

    <div v-if="photos.length > initial && !expanded" class="mt-10 flex justify-center">
      <button type="button" class="btn btn-ligne" @click="showMore">Afficher davantage</button>
    </div>

    <dialog ref="dialog" class="viewer on-dark" :aria-label="label" @keydown="onKey" @click="onBackdrop">
      <div class="viewer__frame">
        <!-- Fichier d'origine : IPX ne génère que les images rendues au build -->
        <img :key="photo.src" :src="photo.src" :alt="photo.alt" :width="photo.width" :height="photo.height" class="viewer__img" />
        <p class="viewer__caption">
          <span>{{ photo.alt }}</span>
          <span class="tabular-nums text-white/60">{{ current + 1 }} / {{ photos.length }}</span>
        </p>
      </div>
      <button type="button" class="viewer__nav viewer__nav--prev" @click="go(-1)">
        <span class="sr-only">Photo précédente</span>
        <AppIcon name="prev" />
      </button>
      <button type="button" class="viewer__nav viewer__nav--next" @click="go(1)">
        <span class="sr-only">Photo suivante</span>
        <AppIcon name="next" />
      </button>
      <form method="dialog">
        <button type="submit" class="viewer__close" autofocus>
          <span class="sr-only">Fermer</span>
          <AppIcon name="close" />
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
  cursor: zoom-in;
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
  width: min(100%, 720px); /* packshots d'origine en 425 px : agrandis */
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

.viewer__nav,
.viewer__close {
  font-size: 1.4rem;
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

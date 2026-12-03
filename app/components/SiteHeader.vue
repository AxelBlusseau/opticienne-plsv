<script setup lang="ts">
const { shop, nav } = useAppConfig()
const route = useRoute()

const open = ref(false)
const scrolled = ref(false)
const toggle = useTemplateRef<HTMLButtonElement>('toggle')

function isActive(item: { to: string; children?: { to: string }[] }) {
  if (item.to === '/') return route.path === '/'
  return route.path === item.to || !!item.children?.some((c) => c.to === route.path)
}

watch(
  () => route.fullPath,
  () => {
    open.value = false
  },
)

watch(open, (v) => {
  if (!import.meta.client) return
  document.documentElement.style.overflow = v ? 'hidden' : ''
  if (!v) toggle.value?.focus({ preventScroll: true })
})

function onKey(e: KeyboardEvent) {
  if (e.key === 'Escape' && open.value) open.value = false
}

function onScroll() {
  scrolled.value = window.scrollY > 8
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('keydown', onKey)
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('keydown', onKey)
  document.documentElement.style.overflow = ''
})
</script>

<template>
  <header class="header" :class="{ 'header--scrolled': scrolled, 'header--open': open }">
    <a href="#contenu" class="skip">Aller au contenu</a>

    <div class="header__bar page-x page-w">
      <NuxtLink to="/" class="header__logo" aria-label="L'Opticien.e, accueil">
        <NuxtImg
          format="webp"
          src="/images/logo/opticien-e-noir.png"
          alt=""
          width="160"
          height="44"
          preload
          class="block h-auto w-[128px] lg:w-[150px]"
        />
      </NuxtLink>

      <nav class="header__nav" aria-label="Navigation principale">
        <ul class="nav">
          <li v-for="item in nav" :key="item.to" class="nav__item" :class="item.children && 'nav__item--sub'">
            <NuxtLink
              :to="item.to"
              class="nav__link"
              :class="isActive(item) && 'is-active'"
              :aria-current="route.path === item.to ? 'page' : undefined"
            >
              {{ item.label }}
              <svg v-if="item.children" class="nav__chevron" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5l3 3 3-3" /></svg>
            </NuxtLink>
            <div v-if="item.children" class="sub">
              <ul class="sub__card">
                <li v-for="child in item.children" :key="child.to">
                  <NuxtLink :to="child.to" class="sub__link" :aria-current="route.path === child.to ? 'page' : undefined">
                    {{ child.label }}
                  </NuxtLink>
                </li>
              </ul>
            </div>
          </li>
        </ul>
      </nav>

      <div class="header__actions">
        <a :href="shop.phoneHref" class="header__phone">{{ shop.phone }}</a>
        <NuxtLink to="/contact" class="btn btn-noir header__cta">Prendre rendez-vous</NuxtLink>
        <button
          ref="toggle"
          type="button"
          class="header__toggle"
          :aria-expanded="open"
          aria-controls="menu-mobile"
          @click="open = !open"
        >
          <span class="sr-only">{{ open ? 'Fermer le menu' : 'Ouvrir le menu' }}</span>
          <span class="toggle__bar toggle__bar--top" aria-hidden="true" />
          <span class="toggle__bar toggle__bar--bottom" aria-hidden="true" />
        </button>
      </div>
    </div>

    <div id="menu-mobile" class="mobile tone-bleu" :class="open && 'mobile--open'" :inert="!open">
      <nav aria-label="Navigation mobile" class="mobile__nav page-x">
        <ul class="mobile__list">
          <li v-for="item in nav" :key="item.to">
            <NuxtLink :to="item.to" class="mobile__link" :class="isActive(item) && 'is-active'">
              {{ item.label }}
            </NuxtLink>
            <ul v-if="item.children" class="mobile__sub">
              <li v-for="child in item.children" :key="child.to">
                <NuxtLink :to="child.to" class="mobile__chip">{{ child.label }}</NuxtLink>
              </li>
            </ul>
          </li>
        </ul>
        <div class="mobile__foot">
          <a :href="shop.phoneHref" class="btn btn-blanc">Appelez-nous : {{ shop.phone }}</a>
          <a :href="`mailto:${shop.email}`" class="link">{{ shop.email }}</a>
          <p class="text-white/70">{{ shop.address }}</p>
        </div>
      </nav>
      <MuralShape shape="half" class="mobile__shape" />
    </div>
  </header>
</template>

<style scoped>
.header {
  position: sticky;
  top: 0;
  z-index: 50;
  transition: box-shadow 200ms ease;
}

/* Flou sur un calque à part : sur le header, il enfermerait le menu mobile (fixed)
   dans sa hauteur (WebKit, navigateur d'Instagram) */
.header::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  background: rgb(255 255 255 / 0.92);
  -webkit-backdrop-filter: blur(12px);
  backdrop-filter: blur(12px);
}

.header--scrolled {
  box-shadow: 0 1px 0 var(--color-trait);
}

.header--open {
  box-shadow: none;
}

.header--open::before {
  visibility: hidden;
}

.skip {
  position: absolute;
  left: 1rem;
  top: -4rem;
  z-index: 60;
  padding: 0.6rem 1rem;
  border-radius: 999px;
  background: var(--color-noir);
  color: var(--color-blanc);
}

.skip:focus {
  top: 0.75rem;
}

.header__bar {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  height: 4.5rem;
}

@media (min-width: 1024px) {
  .header__bar {
    height: 5.5rem;
  }
}

.header__logo {
  position: relative;
  z-index: 2;
  display: block;
  flex: none;
}

/* Sur l'image : posé sur le lien, WebKit ne l'affiche pas */
.header--open .header__logo :deep(img) {
  filter: invert(1) hue-rotate(180deg);
}

.header__nav {
  display: none;
  margin-inline: auto;
}

@media (min-width: 1024px) {
  .header__nav {
    display: block;
  }
}

.nav {
  display: flex;
  gap: 0.25rem;
  padding: 0.3rem;
  border-radius: 999px;
  background: var(--color-panneau);
}

.nav__item {
  position: relative;
}

.nav__link {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.55rem 1.15rem;
  border-radius: 999px;
  font-size: 1rem;
  font-weight: 500;
  color: var(--color-gris);
  transition:
    background-color 180ms ease,
    color 180ms ease;
}

.nav__link.is-active {
  background: var(--color-blanc);
  color: var(--color-noir);
  box-shadow: 0 1px 2px rgb(17 17 17 / 0.08);
}

@media (hover: hover) and (pointer: fine) {
  .nav__link:hover {
    color: var(--color-noir);
  }
}

.nav__chevron {
  width: 0.75rem;
  height: 0.75rem;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.6;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: transform 200ms var(--ease-out);
}

.nav__item--sub:hover .nav__chevron,
.nav__item--sub:focus-within .nav__chevron {
  transform: rotate(180deg);
}

/* Sous-menu Montures */
.sub {
  position: absolute;
  top: 100%;
  left: 50%;
  padding-top: 0.6rem;
  opacity: 0;
  visibility: hidden;
  transform: translate(-50%, -4px) scale(0.97);
  transform-origin: top center;
  transition:
    opacity 160ms ease,
    transform 200ms var(--ease-out),
    visibility 0s 200ms;
}

.nav__item--sub:hover .sub,
.nav__item--sub:focus-within .sub {
  opacity: 1;
  visibility: visible;
  transform: translate(-50%, 0) scale(1);
  transition:
    opacity 160ms ease,
    transform 200ms var(--ease-out),
    visibility 0s;
}

.sub__card {
  min-width: 12rem;
  padding: 0.4rem;
  border-radius: 1.4rem;
  background: var(--color-blanc);
  box-shadow:
    0 0 0 1px var(--color-trait),
    0 12px 32px -12px rgb(17 17 17 / 0.2);
}

.sub__link {
  display: block;
  padding: 0.6rem 1rem;
  border-radius: 1rem;
  font-weight: 500;
  transition: background-color 160ms ease;
}

.sub__link[aria-current='page'] {
  background: var(--color-bleu-pale);
  color: var(--color-bleu);
}

@media (hover: hover) and (pointer: fine) {
  .sub__link:hover {
    background: var(--color-panneau);
  }
}

.header__actions {
  display: flex;
  align-items: center;
  gap: 1.25rem;
  margin-left: auto;
}

@media (min-width: 1024px) {
  .header__actions {
    margin-left: 0;
  }
}

.header__phone {
  display: none;
  font-weight: 500;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

@media (min-width: 1280px) {
  .header__phone {
    display: inline;
  }
}

.header__cta {
  display: none;
  min-height: 2.9rem;
  padding-inline: 1.35rem;
  font-size: 1rem;
}

@media (min-width: 640px) {
  .header__cta {
    display: inline-flex;
  }
}

/* Bouton menu : deux traits qui deviennent une croix */
.header__toggle {
  position: relative;
  z-index: 2;
  display: grid;
  place-items: center;
  width: 3rem;
  height: 3rem;
  border-radius: 50%;
  background: var(--color-panneau);
  cursor: pointer;
  transition: background-color 200ms ease;
}

@media (min-width: 1024px) {
  .header__toggle {
    display: none;
  }
}

.toggle__bar {
  grid-area: 1 / 1;
  width: 1.15rem;
  height: 2px;
  border-radius: 2px;
  background: var(--color-noir);
  transition:
    transform 260ms var(--ease-out),
    background-color 200ms ease;
}

.toggle__bar--top {
  transform: translateY(-3.5px);
}

.toggle__bar--bottom {
  transform: translateY(3.5px);
}

.header--open .header__toggle {
  background: var(--color-blanc);
}

.header--open .toggle__bar--top {
  transform: rotate(45deg);
}

.header--open .toggle__bar--bottom {
  transform: rotate(-45deg);
}

/* Menu mobile : s'ouvre en cercle depuis le bouton */
.mobile {
  position: fixed;
  inset: 0;
  z-index: 1;
  overflow: hidden auto;
  clip-path: circle(0% at calc(100% - var(--spacing-gutter) - 1.5rem) 2.25rem);
  visibility: hidden;
  transition:
    clip-path 420ms var(--ease-in-out),
    visibility 0s 420ms;
}

.mobile--open {
  clip-path: circle(150% at calc(100% - var(--spacing-gutter) - 1.5rem) 2.25rem);
  visibility: visible;
  transition:
    clip-path 560ms var(--ease-out),
    visibility 0s;
}

@media (prefers-reduced-motion: reduce) {
  .mobile,
  .mobile--open {
    clip-path: none;
    opacity: 0;
    transition:
      opacity 200ms ease,
      visibility 0s 200ms;
  }
  .mobile--open {
    opacity: 1;
    transition:
      opacity 200ms ease,
      visibility 0s;
  }
}

@media (min-width: 1024px) {
  .mobile {
    display: none;
  }
}

.mobile__nav {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  min-height: 100%;
  padding-block: 6rem 2.5rem;
}

.mobile__list {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

.mobile__link {
  font-size: clamp(2.4rem, 11vw, 3.25rem);
  font-weight: 500;
  line-height: 1.05;
  letter-spacing: -0.04em;
}

.mobile__link.is-active {
  text-decoration: underline;
  text-decoration-thickness: 2px;
  text-underline-offset: 0.15em;
}

.mobile__sub {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin: 0.75rem 0 0.4rem;
}

.mobile__chip {
  display: inline-block;
  padding: 0.45rem 1rem;
  border-radius: 999px;
  box-shadow: inset 0 0 0 1px rgb(255 255 255 / 0.5);
}

.mobile__foot {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.9rem;
  margin-top: 2.5rem;
}

.mobile__shape {
  position: absolute;
  top: 5rem;
  right: -3rem;
  width: 14rem;
  color: rgb(255 255 255 / 0.12);
  transform: rotate(-90deg);
}
</style>

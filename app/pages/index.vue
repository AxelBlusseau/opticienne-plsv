<script setup lang="ts">
import { homme, femme, enfants } from '~/data/galleries'

const { shop } = useAppConfig()
const openNow = useOpenNow()

usePageSeo({
  description:
    "L'Opticien.e, opticien lunetier au cœur du Poiré-sur-Vie (Vendée) : lunettes de vue et de soleil, verres progressifs, contrôle de la vue, lentilles de contact et service à domicile. Parking privé gratuit.",
})

const slides = [
  { src: '/images/magasin/salon-fresque.jpg', alt: 'Le salon du magasin : moquette bleue, pouf rond et fresque murale noir et blanc', width: 970, height: 940 },
  { src: '/images/magasin/boutique-espace-conseil.jpg', alt: "L'espace conseil : table ronde, chaises, présentoirs en bois et plafond noir dessiné", width: 1280, height: 960 },
  { src: '/images/magasin/boutique-comptoir-bleu.jpg', alt: 'Le comptoir bleu et le plafond noir dessiné', width: 1280, height: 960 },
  { src: '/images/magasin/boutique-vue-ensemble.jpg', alt: "Vue d'ensemble du magasin et de ses présentoirs", width: 1280, height: 960 },
  { src: '/images/magasin/salle-examen-de-vue.jpg', alt: "La salle d'examen de vue, avec son mur bleu et l'unité de réfraction", width: 1536, height: 2048, position: '50% 60%' },
]

const tabs = [
  {
    id: 'homme',
    label: 'Homme',
    cta: 'Découvrez nos montures Hommes',
    to: '/homme',
    feature: { src: '/images/homme/jfr-11.webp', alt: 'Homme portant une monture Jean-François Rey', width: 854, height: 1280, position: '50% 15%' },
    photos: homme.filter((p) => p.kind === 'packshot').slice(0, 4),
  },
  {
    id: 'femme',
    label: 'Femme',
    cta: 'Découvrez nos montures Femmes',
    to: '/femme',
    feature: { src: '/images/femme/fontenoy-1.jpg', alt: 'Femme portant une monture blanche', width: 1000, height: 1000, position: '55% 30%' },
    photos: femme.filter((p) => p.kind === 'packshot').slice(0, 4),
  },
  {
    id: 'enfants',
    label: 'Enfants',
    cta: 'Découvrez nos montures Enfants',
    to: '/enfants',
    feature: { src: '/images/enfants/kids-08.jpg', alt: 'Fillette portant des lunettes bleues, collection Kids & Teens', width: 1417, height: 1701 },
    photos: enfants.slice(1, 3),
  },
]
const tab = ref('homme')
const tabRefs = useTemplateRef<HTMLButtonElement[]>('tabRefs')

function onTabKey(e: KeyboardEvent, i: number) {
  const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
  if (!step) return
  e.preventDefault()
  const next = (i + step + tabs.length) % tabs.length
  tab.value = tabs[next]!.id
  tabRefs.value?.[next]?.focus()
}

const services = [
  { title: 'Service à domicile', shape: 'half', tone: 'bleu', items: ['Proposition de devis', 'Dépannage à domicile'] },
  {
    title: 'Opticien, optométriste',
    shape: 'dots',
    tone: 'noir',
    items: [
      "Unité de réfraction pour le contrôle de la vision et l'observation des lentilles.",
      'Tous les diagnostics visuels sont réalisés par une optométriste.',
    ],
  },
  {
    title: 'Gestion du tiers payant mutuel',
    shape: 'arch',
    tone: 'pale',
    items: ['Possibilité de deuxième paire multiactivités', 'Contrôle de la vision', 'Vaste choix de montures'],
  },
  { title: 'Garanties', shape: 'rainbow', tone: 'corail', items: ['Monture', 'Adaptation', 'SAV', 'Tiers payant mutuelles'] },
] as const

// Phrase avec deux montures (détourées, fond transparent) glissées dans le texte
type Segment = { text: string } | { pill: { src: string; width: number; height: number } }
const statement: Segment[] = [
  { text: "Notre équipe d'opticiens vous accompagne dans le choix de vos lunettes de vue, de soleil," },
  { pill: { src: '/images/montures/bulle-solaires.webp', width: 600, height: 252 } },
  { text: 'de verres simple-foyers ou progressifs' },
  { pill: { src: '/images/montures/bulle-lunettes.webp', width: 316, height: 112 } },
  { text: 'et dans toutes vos démarches administratives.' },
]
</script>

<template>
  <div>
    <!-- ---------- Hero ---------- -->
    <section class="hero page-x page-w">
      <div class="hero__text">
        <h1 class="hero__title"><SplitWords :text="`Graver les mémoires pour longtemps !`" :accent="['mémoires']" /></h1>
        <p class="lead max-w-[46ch] load-in" style="--d: 650ms">
          Situé au cœur du Poiré sur Vie, dans le département de la Vendée, le magasin l'Opticien.e bénéficie d'un <strong>parking privé gratuit</strong> et
          vous accueille dans une boutique au <span class="hl">concept unique</span> du mardi au samedi.
        </p>
        <div class="flex flex-wrap items-center gap-x-6 gap-y-3 load-in" style="--d: 750ms">
          <NuxtLink to="/contact" class="btn btn-noir">Prendre rendez-vous</NuxtLink>
          <a :href="shop.phoneHref" class="btn-rond">
            <span class="rond"><AppIcon name="arrow" /></span>
            Appelez-nous
          </a>
        </div>
      </div>

      <div class="hero__visual">
        <div class="hero__card">
          <HeroSlideshow :slides="slides" />
          <OpenStatus :state="openNow" class="hero__status" />
        </div>
        <div class="hero__team">
          <NuxtImg
            format="webp"
            src="/images/magasin/equipe-opticiennes.jpg"
            alt="Les opticiennes de l'équipe dans le magasin"
            width="1920"
            height="1282"
            sizes="xs:36vw lg:18vw"
            class="hero__team-img"
          />
        </div>
        <div class="hero__shapes" aria-hidden="true">
          <MuralShape shape="half" class="hero__half" />
          <MuralShape shape="rainbow" draw class="hero__rainbow" />
        </div>
      </div>
    </section>

    <!-- ---------- Services ---------- -->
    <section class="services page-x page-w" aria-labelledby="services-title">
      <h2 id="services-title" class="services__title title-lg max-w-[18ch]" data-reveal="up">Découvrez les services que nos professionnels vous proposent</h2>
      <ul class="services__grid" data-reveal="stagger">
        <li v-for="s in services" :key="s.title" class="service" :class="`tone-${s.tone}`">
          <MuralShape :shape="s.shape" :draw="s.shape === 'rainbow'" class="service__shape" />
          <h3 class="title-md">{{ s.title }}</h3>
          <ul class="service__list">
            <li v-for="it in s.items" :key="it">{{ it }}</li>
          </ul>
        </li>
      </ul>
      <NuxtLink to="/a-propos" class="services__cta btn btn-ligne" data-reveal="up">Découvrez nos Services</NuxtLink>
    </section>

    <!-- ---------- Présentation ---------- -->
    <section class="intro page-x page-w" aria-label="Présentation du magasin">
      <p class="statement" data-reveal="up">
        <template v-for="(seg, si) in statement" :key="si">
          <span v-if="'pill' in seg" class="pill" aria-hidden="true">
            <span class="pill__in">
              <NuxtImg
                format="webp"
                :src="seg.pill.src"
                alt=""
                :width="seg.pill.width"
                :height="seg.pill.height"
                sizes="xs:160px md:240px"
                loading="lazy"
                class="pill__img"
              />
            </span>
          </span>
          <template v-else>{{ seg.text }}</template>
          {{ ' ' }}
        </template>
      </p>

      <div class="intro__foot">
        <div data-reveal="up">
          <p class="intro__sub">
            Nos services s'étendent au <strong>contrôle de la vue</strong>, à l'<strong>adaptation en lentilles de contact</strong> et au choix des <strong>équipements de sport</strong>.
          </p>
          <NuxtLink to="/contact" class="btn btn-noir mt-8">Contactez-nous pour plus d'informations !</NuxtLink>
        </div>
        <div class="visit tone-bleu" data-reveal="up">
          <MuralShape shape="arch" draw class="visit__arch" />
          <MuralShape shape="half" class="visit__half" />
          <p class="visit__text">Et <span class="hl">nous venons à vous</span> lorsque vous ne pouvez pas vous déplacer!</p>
        </div>
      </div>
    </section>

    <!-- ---------- Montures ---------- -->
    <section class="montures page-x page-w" aria-labelledby="montures-title">
      <div class="montures__head" data-reveal="up">
        <h2 id="montures-title" class="title-lg">Montures</h2>
        <div class="tabs" role="tablist" aria-label="Collections">
          <span class="tabs__pill" :style="{ '--x': tabs.findIndex((t) => t.id === tab) }" aria-hidden="true" />
          <button
            v-for="(t, i) in tabs"
            :id="`tab-${t.id}`"
            ref="tabRefs"
            :key="t.id"
            type="button"
            role="tab"
            class="tabs__tab"
            :aria-selected="tab === t.id"
            :aria-controls="`panel-${t.id}`"
            :tabindex="tab === t.id ? 0 : -1"
            @click="tab = t.id"
            @keydown="onTabKey($event, i)"
          >
            {{ t.label }}
          </button>
        </div>
      </div>

      <!-- v-show (pas v-if) : les images de chaque onglet sont pré-générées -->
      <div data-reveal="up">
        <div
          v-for="t in tabs"
          v-show="tab === t.id"
          :id="`panel-${t.id}`"
          :key="t.id"
          role="tabpanel"
          :aria-labelledby="`tab-${t.id}`"
        >
          <ul class="bento" :class="t.photos.length < 4 && 'bento--duo'">
            <li class="bento__feature" style="--i: 0">
              <NuxtLink :to="t.to" class="feature">
                <NuxtImg
                  format="webp"
                  :src="t.feature.src"
                  :alt="t.feature.alt"
                  :width="t.feature.width"
                  :height="t.feature.height"
                  sizes="xs:100vw lg:50vw"
                  loading="lazy"
                  class="feature__img"
                  :style="{ objectPosition: t.feature.position }"
                />
                <span class="feature__label">
                  {{ t.cta }}
                  <span class="feature__arrow"><AppIcon name="arrow" /></span>
                </span>
              </NuxtLink>
            </li>
            <li v-for="(p, i) in t.photos" :key="p.src" :style="{ '--i': i + 1 }">
              <NuxtLink :to="t.to" class="frame" :class="`frame--${p.kind}`">
                <span class="frame__float">
                  <NuxtImg format="webp" :src="p.src" :alt="p.alt" :width="p.width" :height="p.height" sizes="xs:50vw lg:25vw" loading="lazy" class="frame__img" />
                </span>
                <span class="frame__badge"><AppIcon name="arrow" /></span>
              </NuxtLink>
            </li>
          </ul>
        </div>
      </div>
    </section>
  </div>
</template>


<style scoped>
/* ---------- Hero ---------- */
.hero {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 3rem;
  padding-block: clamp(1.5rem, 4vw, 3.5rem) clamp(3.5rem, 7vw, 6rem);
}

.hero__text {
  display: grid;
  gap: clamp(1rem, 1.8vw, 1.5rem);
}

.hero__title {
  font-size: clamp(2.6rem, 1.2rem + 4.4vw, 5.4rem);
  font-weight: 500;
  line-height: 1;
  letter-spacing: -0.05em;
}

.hero__visual {
  position: relative;
  padding-bottom: clamp(2.75rem, 6vw, 4rem);
}

.hero__card {
  position: relative;
}

.hero__card .hero__status {
  position: absolute;
  top: 1.25rem;
  right: 1.25rem;
  z-index: 4;
  padding-block: 0.55rem;
  font-size: 0.95rem;
}

/* Photo d'équipe ronde, posée sur le coin bas-droit du diaporama */
.hero__team {
  position: absolute;
  right: clamp(0.75rem, 3vw, 2rem);
  bottom: 0;
  z-index: 3;
  width: clamp(8rem, 30vw, 15rem);
  aspect-ratio: 1;
  padding: clamp(4px, 0.5vw, 7px);
  border-radius: 50%;
  background: var(--color-blanc);
}

.hero__team-img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 42% 28%;
  border-radius: 50%;
}

.hero__shapes {
  display: none;
}

.hero__card :deep(.show__controls) {
  right: auto;
  left: clamp(0.75rem, 2vw, 1.25rem);
}

@media (max-width: 639px) {
  .hero__card :deep(.show) {
    aspect-ratio: 1 / 1.08;
  }
  .hero__team {
    width: 38%;
  }
}

@media (min-width: 640px) and (max-width: 1179px) {
  .hero__card :deep(.show) {
    aspect-ratio: 16 / 11;
  }
}

/* Grand écran : texte et visuel côte à côte, l'équipe passe en bas à gauche */
@media (min-width: 1180px) {
  .hero {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr);
    column-gap: clamp(3rem, 5vw, 5rem);
    align-items: center;
  }
  .hero__visual {
    padding: 3.25rem 0 4.5rem 4.5rem;
  }
  .hero__team {
    right: auto;
    left: 0;
    width: clamp(7.5rem, 21vw, 18rem);
  }
  .hero__card :deep(.show__controls) {
    right: 1.25rem;
    left: auto;
  }
  .hero__shapes {
    position: absolute;
    top: 0;
    left: 6.25rem;
    z-index: 3;
    display: flex;
    align-items: flex-end;
    gap: 0.6rem;
    transform: translateY(1.6rem);
  }
}

.hero__rainbow {
  width: clamp(6rem, 11vw, 9rem);
  color: var(--color-noir);
}

.hero__half {
  width: clamp(2.75rem, 4.5vw, 4rem);
  color: var(--color-corail);
}

@media (prefers-reduced-motion: no-preference) {
  .hero__card {
    animation: card-in 1100ms var(--ease-out) 150ms both;
  }
  .hero__team {
    animation: pop-in 900ms var(--ease-spring) 650ms both;
  }
  .hero__half {
    animation: pop-in 800ms var(--ease-spring) 900ms both;
  }
}

@keyframes card-in {
  from {
    opacity: 0;
    transform: scale(0.94);
  }
}

/* ---------- Services ---------- */
/* Mobile et tablette : titre, cartes, puis le bouton ; grand écran : bouton à droite du titre */
.services {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  justify-items: start;
  row-gap: clamp(1.75rem, 4vw, 3rem);
  padding-block: clamp(2rem, 4vw, 3rem) clamp(4rem, 8vw, 7rem);
}

.services__grid {
  justify-self: stretch;
}

@media (min-width: 1100px) {
  .services {
    grid-template-columns: minmax(0, 1fr) auto;
    grid-template-areas:
      'title cta'
      'grid grid';
    column-gap: 3rem;
  }
  .services__title {
    grid-area: title;
  }
  .services__cta {
    grid-area: cta;
    align-self: end;
  }
  .services__grid {
    grid-area: grid;
  }
}

.services__grid {
  display: grid;
  gap: clamp(0.6rem, 1.4vw, 1.25rem);
}

@media (min-width: 640px) {
  .services__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (min-width: 1100px) {
  .services__grid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}

.service {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: clamp(1.5rem, 2.4vw, 2.25rem);
  border-radius: var(--radius-card);
  transition: transform 400ms var(--ease-out);
}

@media (min-width: 1100px) {
  .service {
    min-height: 21rem;
  }
}

.service__shape {
  width: 4.5rem;
  margin-bottom: auto;
  padding-bottom: 1.5rem;
  color: var(--shape);
  transition: transform 500ms var(--ease-spring);
}

.service__list {
  display: grid;
  gap: 0.4rem;
  font-size: 1rem;
  color: var(--soft);
}

@media (hover: hover) and (pointer: fine) {
  .service:hover {
    transform: translateY(-6px);
  }
  .service:hover .service__shape {
    transform: rotate(-14deg) scale(1.12);
  }
}

/* ---------- Présentation ---------- */
.intro {
  padding-block: clamp(0.5rem, 2vw, 1.5rem) clamp(4rem, 8vw, 7rem);
}

.statement {
  max-width: 32ch;
  font-size: clamp(1.6rem, 1.1rem + 1.8vw, 2.75rem);
  font-weight: 500;
  line-height: 1.22;
  letter-spacing: -0.03em;
}

/* Monture glissée dans le texte, sur une bulle grise */
.pill {
  display: inline-block;
  width: 2.5em;
  height: 0.92em;
  margin-inline: 0.04em;
  vertical-align: -0.1em;
}

.pill__in {
  display: block;
  width: 100%;
  height: 100%;
  overflow: hidden;
  border-radius: 999px;
  background: var(--color-panneau);
  transition: background-color 350ms var(--ease-out);
}

.pill__img {
  display: block;
  width: 100%;
  height: 100%;
  padding: 0.1em 0.3em;
  object-fit: contain;
}

@media (prefers-reduced-motion: no-preference) {
  .pill__img {
    animation: pill-float 4.5s ease-in-out infinite;
  }
  .pill:nth-of-type(2) .pill__img {
    animation-delay: -2.2s;
  }
}

/* Flottement à l'échelle de la bulle */
@keyframes pill-float {
  50% {
    transform: translateY(-0.06em) rotate(-2deg);
  }
}

@media (hover: hover) and (pointer: fine) {
  .pill:hover .pill__in {
    background: var(--color-bleu-clair);
  }
}

/* Réservé au grand écran (retour d'Axel : de trop sur mobile et tablette) */
.intro__foot {
  display: none;
}

@media (min-width: 1180px) {
  .intro__foot {
    display: grid;
    gap: clamp(1.5rem, 3vw, 2.5rem);
    margin-top: clamp(2.5rem, 5vw, 4.5rem);
    padding-top: clamp(2rem, 4vw, 3rem);
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    align-items: center;
    border-top: 1px solid var(--color-trait);
  }
}

.intro__sub {
  max-width: 44ch;
  font-size: clamp(1.15rem, 1rem + 0.5vw, 1.4rem);
  line-height: 1.5;
  color: var(--color-gris);
}

.visit {
  position: relative;
  display: flex;
  align-items: flex-end;
  min-height: 15rem;
  padding: clamp(1.75rem, 3vw, 2.5rem);
  overflow: hidden;
  border-radius: var(--radius-card);
}

.visit__text {
  position: relative;
  max-width: 20ch;
  font-size: clamp(1.5rem, 1.1rem + 1.4vw, 2.25rem);
  font-weight: 500;
  line-height: 1.15;
  letter-spacing: -0.03em;
}

.visit__arch {
  position: absolute;
  top: -1.5rem;
  right: clamp(1.5rem, 4vw, 3rem);
  width: clamp(7rem, 12vw, 10rem);
  transform: rotate(180deg);
}

.visit__half {
  position: absolute;
  right: clamp(-1.5rem, -1vw, 0rem);
  bottom: 0;
  width: clamp(5rem, 9vw, 7rem);
  color: var(--color-corail);
  transition: transform 600ms var(--ease-spring);
}

@media (hover: hover) and (pointer: fine) {
  .visit:hover .visit__half {
    transform: translateX(-1.25rem);
  }
}

/* ---------- Montures ---------- */
.montures {
  padding-block: 0 clamp(4rem, 8vw, 7rem);
}

.montures__head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1.25rem 2rem;
  margin-bottom: clamp(1.75rem, 3vw, 2.5rem);
}

/* Onglets : la pastille noire glisse vers l'onglet choisi */
.tabs {
  position: relative;
  display: grid;
  grid-template-columns: repeat(3, 6.5rem);
  padding: 0.3rem;
  border-radius: 999px;
  background: var(--color-panneau);
}

.tabs__pill {
  position: absolute;
  top: 0.3rem;
  left: 0.3rem;
  width: 6.5rem;
  height: calc(100% - 0.6rem);
  border-radius: 999px;
  background: var(--color-noir);
  transform: translateX(calc(var(--x) * 100%));
  transition: transform 420ms var(--ease-out);
}

.tabs__tab {
  position: relative;
  z-index: 1;
  padding: 0.6rem 0;
  border-radius: 999px;
  font-weight: 500;
  color: var(--color-gris);
  cursor: pointer;
  transition: color 250ms ease;
}

.tabs__tab[aria-selected='true'] {
  color: var(--color-blanc);
}

@media (hover: hover) and (pointer: fine) {
  .tabs__tab[aria-selected='false']:hover {
    color: var(--color-noir);
  }
}

/* Grand visuel de campagne + montures */
.bento {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(0.6rem, 1.4vw, 1.25rem);
}

.bento__feature {
  grid-column: 1 / -1;
}

@media (min-width: 1024px) {
  .bento {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
  .bento__feature {
    grid-column: 1 / span 2;
    grid-row: 1 / span 2;
  }
  .bento--duo > li:not(.bento__feature) {
    grid-row: 1 / span 2;
  }
}

.bento .frame {
  height: 100%;
}

.bento--duo .frame {
  aspect-ratio: auto;
  min-height: 16rem;
}

@media (prefers-reduced-motion: no-preference) {
  [role='tabpanel'] .bento > li {
    animation: card-rise 650ms var(--ease-out) both;
    animation-delay: calc(var(--i, 0) * 70ms);
  }
}

@keyframes card-rise {
  from {
    opacity: 0;
    transform: translateY(24px) scale(0.97);
  }
}

.feature {
  position: relative;
  display: block;
  height: 100%;
  min-height: 22rem;
  overflow: hidden;
  border-radius: var(--radius-card);
  background: var(--color-bleu);
}

.feature__img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 900ms var(--ease-out);
}

.feature__label {
  position: absolute;
  left: 1rem;
  bottom: 1rem;
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.5rem 0.5rem 0.5rem 1.35rem;
  border-radius: 999px;
  background: var(--color-blanc);
  font-weight: 500;
}

.feature__arrow {
  display: grid;
  place-items: center;
  flex: none;
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 50%;
  background: var(--color-noir);
  color: var(--color-blanc);
  font-size: 1rem;
  transition:
    transform 260ms var(--ease-out),
    background-color 200ms ease;
}

@media (hover: hover) and (pointer: fine) {
  .feature:hover .feature__img {
    transform: scale(1.05);
  }
  .feature:hover .feature__arrow {
    background: var(--color-bleu);
    transform: rotate(45deg);
  }
}
</style>

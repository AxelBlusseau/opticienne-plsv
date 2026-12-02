<script setup lang="ts">
usePageSeo({
  title: 'Nos services',
  description:
    "Centre d'examen visuel et de contactologie au Poiré-sur-Vie : lunettes de vue, solaires et progressives, montages en atelier, lentilles, basse vision, service à domicile et tiers payant.",
  breadcrumb: [{ name: 'Services', path: '/a-propos' }],
})

type Tone = 'panneau' | 'bleu' | 'pale' | 'noir'
type Shape = 'half' | 'arch' | 'u' | 'dots' | 'rainbow' | 'pill' | 'disc' | 'dotted-ring'

// Mosaïque : les cartes les plus fournies en large, une couleur et une forme de la fresque par carte
const produits: { title: string; items: string[]; extra?: string[]; tone: Tone; shape: Shape; wide?: boolean }[] = [
  { title: 'Services', items: ['Vente', 'Réparation', 'Dépannage'], tone: 'panneau', shape: 'half' },
  { title: 'Lunettes', items: ['Montures', 'Verres', 'Lunettes de vue', 'Solaires'], tone: 'bleu', shape: 'rainbow', wide: true },
  { title: 'Tous types de verres', items: ['Transitions', 'Solaires', 'Progressifs'], tone: 'pale', shape: 'dotted-ring' },
  { title: 'Lunettes de sport', items: ['Vélo', 'Course à pied', 'Ski', 'Natation'], extra: ['Avec correction', 'Sans correction'], tone: 'noir', shape: 'arch', wide: true },
  { title: 'Opticien lunetier', items: ['Hommes', 'Femmes', 'Enfants', 'Mixte', 'lentilles de contact'], tone: 'panneau', shape: 'u' },
  { title: 'Contactologie', items: ['lentilles de contact', "Produits d'entretien"], tone: 'pale', shape: 'disc' },
  { title: 'Lentilles', items: ['Adaptation', 'Réfraction'], tone: 'panneau', shape: 'dots', wide: true },
  { title: 'Basse vision', items: ['Loupes grossissantes', 'Instruments de basse vision'], tone: 'bleu', shape: 'pill', wide: true },
]
</script>

<template>
  <div>
    <PageHero
      title="Découvrez nos Services"
      motif="dots"
      :image="{
        src: '/images/magasin/salle-examen-de-vue.jpg',
        alt: 'La salle d\'examen de vue, avec son mur bleu et l\'unité de réfraction',
        width: 1536,
        height: 2048,
        position: '50% 60%',
      }"
    >
      <h2 class="title-md">Un centre d'examen visuel et de contactologie</h2>
      <div class="prose-text mt-5 text-gris">
        <p>
          Le magasin l'Opticien.e, opticien lunetier situé au Poiré sur Vie en Vendée vous conseille dans le choix de vos <strong>lunettes de vue,
          solaires et progressives</strong>, montures, verres.
        </p>
        <p>Tous les montages sont effectués dans <span class="hl">notre laboratoire</span> par des <strong>opticiens diplômés</strong> y compris les montages percés.</p>
        <p>Le magasin L'Opticien.e est aussi un <strong class="bleu">centre d'examen visuel et de contactologie.</strong></p>
      </div>
      <NuxtLink to="/contact" class="note mt-8">
        <span>Rendez-vous chez L'Opticien.e, au Poiré sur Vie en Vendée (85) pour commander vos lunettes ou vos lentilles de vue.</span>
        <span class="note__arrow" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 17L17 7M9 7h8v8" /></svg></span>
      </NuxtLink>
    </PageHero>

    <!-- Service personnalisé -->
    <section class="page-x page-w" aria-labelledby="perso-title">
      <div class="perso on-dark" data-reveal="up">
        <div class="perso__text">
          <h2 id="perso-title" class="title-lg">Un service personnalisé</h2>
          <p class="perso__sub">Une offre deuxième paire multi-activités</p>
          <div class="prose-text mt-8 text-white/80">
            <p>
              Outre son <strong>service à domicile dans tout le canton</strong>, <span class="hl">Bénédicte, Brigitte et David</span> vous proposent un service personnalisé, des
              produits plébiscités, une <strong>offre deuxième paire multi-activités</strong> ainsi qu'une <strong>gestion intégrale du tiers payant</strong> auprès des
              organismes de santé.
            </p>
            <p>
              Le magasin l'Opticien.e, c'est un centre d'examen visuel et de contactologie, des <strong>montages effectués dans son atelier</strong> au Poiré
              sur Vie ainsi qu'un partenariat avec de <strong>multiples réseaux complémentaires</strong>.
            </p>
          </div>
        </div>
        <div class="perso__media">
          <NuxtImg
          format="webp"
            src="/images/magasin/boutique-comptoir-bleu.jpg"
            alt="Le comptoir bleu du magasin et ses présentoirs de montures"
            width="1280"
            height="960"
            sizes="xs:100vw lg:40vw"
            loading="lazy"
            class="perso__img"
            data-reveal="focus"
          />
          <MuralShape shape="rainbow" draw class="perso__shape" />
        </div>
      </div>
    </section>

    <!-- Les produits -->
    <section class="produits page-x page-w" aria-labelledby="produits-title">
      <h2 id="produits-title" class="title-lg produits__title" data-reveal="up">Les produits</h2>
      <dl class="produits__grid" data-reveal="stagger">
        <div
          v-for="(p, i) in produits"
          :key="p.title"
          class="produit"
          :class="[`produit--${p.tone}`, p.wide && 'produit--wide', (p.tone === 'bleu' || p.tone === 'noir') && 'on-dark']"
        >
          <span class="produit__num" aria-hidden="true">{{ String(i + 1).padStart(2, '0') }}</span>
          <MuralShape :shape="p.shape" :draw="p.shape === 'rainbow' || p.shape === 'arch'" class="produit__shape" />
          <dt class="produit__title">{{ p.title }}</dt>
          <dd class="produit__body">
            <ul class="produit__list">
              <li v-for="(it, c) in p.items" :key="it" :style="{ '--c': c }">{{ it }}</li>
            </ul>
            <ul v-if="p.extra" class="produit__list produit__list--extra">
              <li v-for="(it, c) in p.extra" :key="it" :style="{ '--c': c + p.items.length }">{{ it }}</li>
            </ul>
          </dd>
        </div>
      </dl>
    </section>

    <QuestionCta />
  </div>
</template>

<style scoped>
.note {
  display: flex;
  align-items: center;
  gap: 1.25rem;
  max-width: 34rem;
  padding: 1rem 1rem 1rem 1.5rem;
  border-radius: 1.5rem;
  background: var(--color-panneau);
  font-weight: 500;
  line-height: 1.4;
  transition: background-color 180ms ease;
}

.note__arrow {
  display: grid;
  place-items: center;
  flex: none;
  width: 2.75rem;
  height: 2.75rem;
  border-radius: 50%;
  background: var(--color-noir);
  color: var(--color-blanc);
  transition:
    transform 220ms var(--ease-out),
    background-color 180ms ease;
}

.note__arrow svg {
  width: 1.1rem;
  height: 1.1rem;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
}

@media (hover: hover) and (pointer: fine) {
  .note:hover {
    background: var(--color-bleu-pale);
  }
  .note:hover .note__arrow {
    background: var(--color-bleu);
    transform: rotate(45deg);
  }
}

.perso {
  display: grid;
  gap: 2.5rem;
  padding: clamp(1.5rem, 4.5vw, 4.5rem);
  border-radius: var(--radius-card);
  background: var(--color-bleu);
  color: var(--color-blanc);
}

@media (min-width: 1024px) {
  .perso {
    grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);
    gap: clamp(3rem, 6vw, 6rem);
    align-items: center;
  }
}

.perso__sub {
  margin-top: 0.5rem;
  font-size: clamp(1.2rem, 1rem + 0.8vw, 1.6rem);
  color: rgb(255 255 255 / 0.7);
}

.perso__media {
  position: relative;
  padding-bottom: 2rem;
}

.perso__img {
  display: block;
  width: 100%;
  aspect-ratio: 4 / 3.3;
  object-fit: cover;
  border-radius: calc(var(--radius-card) * 0.8);
}

.perso__shape {
  position: absolute;
  right: 1.25rem;
  bottom: 0.25rem;
  width: clamp(5rem, 10vw, 8rem);
  color: var(--color-blanc);
}

.produits {
  padding-block: clamp(4rem, 8vw, 7rem);
}

.produits__title {
  margin-bottom: clamp(2rem, 4vw, 3rem);
}

.produits__grid {
  display: grid;
  gap: clamp(0.6rem, 1.4vw, 1.25rem);
}

@media (min-width: 640px) {
  .produits__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (min-width: 1100px) {
  .produits__grid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
  .produit--wide {
    grid-column: span 2;
  }
}

.produit {
  position: relative;
  display: flex;
  flex-direction: column;
  min-height: 15rem;
  padding: clamp(1.5rem, 2.4vw, 2.25rem);
  overflow: hidden;
  border-radius: var(--radius-card);
  background: var(--color-panneau);
  transition: transform 400ms var(--ease-out);
}

.produit__num {
  font-size: 0.95rem;
  font-variant-numeric: tabular-nums;
  color: var(--color-gris);
}

.produit__shape {
  position: absolute;
  top: clamp(1.4rem, 2.2vw, 2rem);
  right: clamp(1.4rem, 2.2vw, 2rem);
  width: 4rem;
  color: var(--color-noir);
  transition: transform 600ms cubic-bezier(0.34, 1.56, 0.64, 1);
}

.produit--wide .produit__shape {
  width: 5.5rem;
}

.produit__title {
  margin-top: auto;
  padding-top: 2.5rem;
  font-size: clamp(1.45rem, 1.1rem + 1vw, 1.95rem);
  font-weight: 500;
  line-height: 1.1;
  letter-spacing: -0.03em;
}

.produit__body {
  display: grid;
  gap: 0.5rem;
  margin-top: 1.1rem;
}

.produit__list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}

.produit__list li {
  padding: 0.4rem 0.95rem;
  border-radius: 999px;
  background: var(--color-blanc);
  font-size: 0.95rem;
  font-weight: 500;
  transition:
    transform 350ms var(--ease-out),
    background-color 250ms ease,
    color 250ms ease;
  transition-delay: calc(var(--c, 0) * 35ms);
}

/* ----- Tons ----- */
.produit--bleu {
  background: var(--color-bleu);
  color: var(--color-blanc);
}

.produit--bleu .produit__num {
  color: rgb(255 255 255 / 0.65);
}

.produit--bleu .produit__shape {
  color: var(--color-blanc);
}

.produit--bleu .produit__list li {
  background: rgb(255 255 255 / 0.14);
  box-shadow: inset 0 0 0 1px rgb(255 255 255 / 0.25);
}

.produit--noir {
  background: var(--color-noir);
  color: var(--color-blanc);
}

.produit--noir .produit__num {
  color: rgb(255 255 255 / 0.55);
}

.produit--noir .produit__shape {
  color: var(--color-bleu-clair);
}

.produit--noir .produit__list li {
  background: rgb(255 255 255 / 0.1);
}

/* Avec / sans correction : touche corail */
.produit--noir .produit__list--extra li {
  background: var(--color-corail);
  color: var(--color-noir);
}

.produit--pale {
  background: var(--color-bleu-pale);
  color: var(--color-bleu-fonce);
}

.produit--pale .produit__num {
  color: rgb(26 42 156 / 0.65);
}

.produit--pale .produit__shape {
  color: var(--color-bleu);
}

/* Forme « pastille » corail : une seule touche par ligne */
.produit:nth-child(7) .produit__shape {
  color: var(--color-corail);
}

@media (hover: hover) and (pointer: fine) {
  .produit:hover {
    transform: translateY(-6px);
  }
  .produit:hover .produit__shape {
    transform: rotate(-14deg) scale(1.12);
  }
  .produit:hover .produit__list li {
    transform: translateY(-3px);
  }
  .produit--panneau:hover .produit__list li,
  .produit--pale:hover .produit__list li {
    background: var(--color-bleu);
    color: var(--color-blanc);
  }
  .produit--bleu:hover .produit__list li {
    background: var(--color-blanc);
    color: var(--color-bleu);
  }
  .produit--noir:hover .produit__list li:not(.produit__list--extra li) {
    background: var(--color-blanc);
    color: var(--color-noir);
  }
}
</style>

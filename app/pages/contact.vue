<script setup lang="ts">
const { shop } = useAppConfig()

const openNow = useOpenNow()
const arrow = 'M7 17 17 7M8 7h9v9'

// Frise de la journée : 8h → 20h
const DAY_START = 8 * 60
const DAY_END = 20 * 60
const toMin = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3, 5))
const pct = (m: number) => ((m - DAY_START) / (DAY_END - DAY_START)) * 100
const daySlots = (shop.hours.find((d) => d.slots.length)?.slots ?? []).map(([from, to]) => ({
  left: pct(toMin(from!)),
  width: pct(toMin(to!)) - pct(toMin(from!)),
}))
// Repère « maintenant » : seulement un jour d'ouverture, entre 8h et 20h
const nowMarker = computed(() => {
  const s = openNow.value
  if (!s || !shop.hours[s.todayIndex]?.slots.length || s.minutes < DAY_START || s.minutes > DAY_END) return null
  return pct(s.minutes)
})

usePageSeo({
  title: 'Contact et horaires',
  description:
    "Contactez L'Opticien.e au 02 51 31 64 50 ou par e-mail. 16 Rue de la Chapelle, Le Poiré-sur-Vie : ouvert du mardi au samedi, 9h-12h30 et 14h-19h. Parking privé, accès handicapé.",
  breadcrumb: [{ name: 'Contact', path: '/contact' }],
})

const form = reactive({ nom: '', email: '', telephone: '', message: '', accord: false })
const sent = ref(false)

// Site statique : le message est préparé dans la messagerie du visiteur.
function submit() {
  const body = [`Nom : ${form.nom}`, `E-mail : ${form.email}`, `Téléphone : ${form.telephone || '-'}`, '', form.message].join('\n')
  const subject = `Demande de contact - ${form.nom}`
  window.location.href = `mailto:${shop.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  sent.value = true
}
</script>

<template>
  <div>
    <PageHero
      title="Besoin d'aide ? Contactez L'Opticien.e dès maintenant !"
      motif="rainbow"
      :image="{
        src: '/images/magasin/boutique-vue-ensemble.jpg',
        alt: 'Vue d\'ensemble du magasin : table centrale, chaises corail et présentoirs',
        width: 1280,
        height: 960,
      }"
    />

    <!-- Informations -->
    <section class="infos page-x page-w" aria-labelledby="infos-title">
      <h2 id="infos-title" class="title-lg" data-reveal="up">Informations complémentaires</h2>
      <dl class="infos__grid" data-reveal="stagger">
        <!-- Horaires : état en direct, semaine en pastilles, frise de la journée -->
        <div class="tile tile--hours on-dark">
          <dt class="tile__label">Horaires</dt>
          <dd class="tile__body">
            <p class="istatus" :class="openNow ? (openNow.open ? 'istatus--open' : 'istatus--closed') : ''" aria-live="polite">
              <span class="istatus__dot" aria-hidden="true" />
              <span>{{ openNow?.label ?? 'Du mardi au samedi' }}</span>
            </p>

            <ol class="week" aria-hidden="true">
              <li
                v-for="(d, i) in shop.hours"
                :key="d.day"
                class="week__day"
                :class="[d.slots.length ? 'week__day--open' : 'week__day--closed', openNow?.todayIndex === i && 'week__day--today']"
                :style="{ '--d': i }"
              >
                {{ d.day.charAt(0) }}
              </li>
            </ol>

            <ul class="hours tabular-nums">
              <li class="hours__main">
                <span class="hours__days">Mar - Sam</span>
                <span class="hours__slots"><span>09:00 - 12:30</span> <span>14:00 - 19:00</span></span>
              </li>
              <li class="hours__closed"><span>Lundi</span><span>Fermé</span></li>
              <li class="hours__closed"><span>Dimanche</span><span>Fermé</span></li>
            </ul>

            <div class="day" aria-hidden="true">
              <span v-for="s in daySlots" :key="s.left" class="day__slot" :style="{ left: `${s.left}%`, width: `${s.width}%` }" />
              <span v-if="nowMarker !== null" class="day__now" :style="{ left: `${nowMarker}%` }" />
              <span class="day__tick day__tick--start">8h</span>
              <span class="day__tick day__tick--end">20h</span>
            </div>
          </dd>
        </div>

        <div class="tile tile--tel tile--noir on-dark">
          <MuralShape shape="u" class="tile__shape" />
          <dt class="tile__label">Téléphone</dt>
          <dd class="tile__body">
            <a :href="shop.phoneHref" class="tile__big tile__stretch">{{ shop.phone }}</a>
            <span class="tile__cta">Appelez-nous <svg viewBox="0 0 24 24" aria-hidden="true"><path :d="arrow" /></svg></span>
          </dd>
        </div>

        <div class="tile tile--adresse">
          <span class="lens" aria-hidden="true">
            <MuralShape shape="dotted-ring" class="lens__ring" />
            <MuralShape shape="disc" class="lens__dot" />
          </span>
          <dt class="tile__label">Adresse</dt>
          <dd class="tile__body">
            <span class="tile__text">{{ shop.street }}<br />{{ shop.postalCode }} {{ shop.city }}, France</span>
            <a :href="shop.mapsUrl" target="_blank" rel="noopener" class="tile__cta tile__stretch">
              Voir l'itinéraire <svg viewBox="0 0 24 24" aria-hidden="true"><path :d="arrow" /></svg>
              <span class="sr-only"> (Google Maps, nouvel onglet)</span>
            </a>
          </dd>
        </div>

        <div class="tile tile--mail tile--pale">
          <MuralShape shape="pill" class="tile__shape" />
          <dt class="tile__label">E-mail</dt>
          <dd class="tile__body">
            <span class="tile__text tile__text--mail">{{ shop.email }}</span>
            <a :href="`mailto:${shop.email}`" class="tile__cta tile__stretch">
              Envoyez-nous un e-mail <svg viewBox="0 0 24 24" aria-hidden="true"><path :d="arrow" /></svg>
            </a>
          </dd>
        </div>

        <div class="tile tile--paiement">
          <MuralShape shape="half" class="tile__shape" />
          <dt class="tile__label">Moyens de paiement</dt>
          <dd class="tile__body">
            <ul class="chips">
              <li>Carte Visa / MasterCard</li>
              <li>Espèces</li>
              <li>Chèques bancaires</li>
            </ul>
          </dd>
        </div>

        <div class="tile tile--acces tile--pale">
          <MuralShape shape="arch" class="tile__shape" />
          <dt class="tile__label">Moyens d'accès</dt>
          <dd class="tile__body">
            <ul class="chips">
              <li>Parking privé à côté du magasin</li>
              <li>Accessibilité handicapée</li>
            </ul>
          </dd>
        </div>

        <div class="tile tile--langues">
          <MuralShape shape="dots" class="tile__shape" />
          <dt class="tile__label">Langues parlées</dt>
          <dd class="tile__body">
            <ul class="chips">
              <li>Anglais</li>
              <li>Espagnol</li>
            </ul>
          </dd>
        </div>
      </dl>
    </section>

    <!-- Formulaire -->
    <section id="formulaire" class="page-x page-w" aria-labelledby="form-title">
      <div class="contact on-dark" data-reveal="up">
        <div>
          <h2 id="form-title" class="title-lg">Contactez-nous</h2>
          <p class="mt-6 max-w-[40ch] text-white/80">Pour mieux vous servir, nous privilégions la prise de rendez-vous.</p>
          <a :href="shop.phoneHref" class="btn btn-ligne contact__call mt-8">Appelez-nous : {{ shop.phone }}</a>
        </div>

        <form class="form" @submit.prevent="submit">
          <div class="field">
            <label for="f-nom">Nom :<span aria-hidden="true"> *</span></label>
            <input id="f-nom" v-model="form.nom" type="text" name="nom" autocomplete="name" required />
          </div>
          <div class="field">
            <label for="f-email">E-mail :<span aria-hidden="true"> *</span></label>
            <input id="f-email" v-model="form.email" type="email" name="email" autocomplete="email" required />
          </div>
          <div class="field">
            <label for="f-tel">Téléphone :</label>
            <input id="f-tel" v-model="form.telephone" type="tel" name="telephone" autocomplete="tel" />
          </div>
          <div class="field field--full">
            <label for="f-message">Message :<span aria-hidden="true"> *</span></label>
            <textarea id="f-message" v-model="form.message" name="message" rows="5" required />
          </div>
          <label class="check field--full">
            <input v-model="form.accord" type="checkbox" required />
            <span>En cochant cette case, j'accepte les conditions particulières ci-dessous<span aria-hidden="true"> *</span></span>
          </label>
          <div class="field--full flex flex-wrap items-center gap-4">
            <button type="submit" class="btn btn-blanc">Envoyer</button>
            <p v-if="sent" role="status" class="text-white/85">
              Merci de nous avoir contactés. Votre messagerie s'ouvre avec le message prêt à être envoyé.
            </p>
          </div>
          <p class="field--full text-sm text-white/60">
            Les données personnelles que vous nous communiquez sont utilisées par L'Opticien.e aux seules fins de répondre à votre
            demande. Les données obligatoires vous sont signalées par un astérisque.
            <NuxtLink to="/vie-privee" class="link">En savoir plus sur l’utilisation de vos données et sur l’exercice de vos droits.</NuxtLink>
          </p>
        </form>
      </div>
    </section>

    <!-- Nous situer -->
    <section class="situer page-x page-w" aria-labelledby="situer-title">
      <div>
        <h2 id="situer-title" class="title-lg">Nous situer</h2>
        <p class="mt-6 max-w-[44ch] text-[1.2rem]">Nous sommes situés en plein cœur du Bourg sur le haut de la Place du Marché.</p>
        <p class="mt-3 text-gris">{{ shop.address }}</p>
        <a :href="shop.mapsUrl" target="_blank" rel="noopener" class="btn btn-noir mt-8">
          Voir l'itinéraire<span class="sr-only"> (Google Maps, nouvel onglet)</span>
        </a>
      </div>
      <figure class="situer__mediateur">
        <NuxtImg
          format="webp"
          src="/images/contact/mediateur-de-la-consommation.jpg"
          alt="Médiateur de la consommation"
          width="909"
          height="909"
          sizes="xs:80vw md:360px"
          loading="lazy"
          class="block h-auto w-full rounded-2xl"
        />
      </figure>
    </section>
  </div>
</template>

<style scoped>
.infos {
  padding-block: 0 clamp(3rem, 6vw, 5rem);
}

/* Mosaïque : horaires en grand, une couleur par carte */
.infos__grid {
  display: grid;
  gap: clamp(0.6rem, 1.4vw, 1.25rem);
  margin-top: clamp(2rem, 4vw, 3rem);
}

@media (min-width: 640px) {
  .infos__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    grid-template-areas:
      'hours hours'
      'tel adresse'
      'mail mail'
      'paiement paiement'
      'acces langues';
  }
}

@media (min-width: 1100px) {
  .infos__grid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    grid-template-areas:
      'hours hours tel adresse'
      'hours hours mail mail'
      'paiement paiement acces langues';
  }
}

/* Zones nommées seulement quand la grille a un gabarit (≥ 640 px) */
@media (min-width: 640px) {
  .tile--hours { grid-area: hours; }
  .tile--tel { grid-area: tel; }
  .tile--adresse { grid-area: adresse; }
  .tile--mail { grid-area: mail; }
  .tile--paiement { grid-area: paiement; }
  .tile--acces { grid-area: acces; }
  .tile--langues { grid-area: langues; }
}

.tile {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  min-height: 12.5rem;
  padding: clamp(1.4rem, 2.2vw, 2rem);
  overflow: hidden;
  border-radius: var(--radius-card);
  background: var(--color-panneau);
  transition: transform 400ms var(--ease-out);
}

.tile__label {
  font-size: 0.95rem;
  color: var(--color-gris);
}

.tile__body {
  display: grid;
  gap: 0.75rem;
  margin-top: auto;
  font-weight: 500;
}

.tile__text {
  font-size: 1.2rem;
  line-height: 1.35;
  letter-spacing: -0.01em;
}

.tile__text--mail {
  overflow-wrap: anywhere;
  font-size: clamp(1.2rem, 0.9rem + 1vw, 1.6rem);
  letter-spacing: -0.02em;
}

.tile__big {
  font-size: clamp(1.6rem, 1.1rem + 1.4vw, 2.1rem);
  letter-spacing: -0.03em;
  white-space: nowrap;
}

.tile__cta {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  width: fit-content;
}

.tile__cta svg {
  width: 1.1rem;
  height: 1.1rem;
  fill: none;
  stroke: currentColor;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: transform 300ms var(--ease-out);
}

/* Toute la carte est cliquable */
.tile__stretch::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
}

.tile__stretch:focus-visible {
  outline: none;
}

.tile:has(.tile__stretch:focus-visible) {
  outline: 2px solid var(--color-bleu);
  outline-offset: 3px;
}

/* Formes de la fresque, en haut à droite */
.tile__shape {
  position: absolute;
  top: clamp(1.25rem, 2vw, 1.75rem);
  right: clamp(1.25rem, 2vw, 1.75rem);
  width: 3.75rem;
  color: var(--color-noir);
  transition: transform 600ms cubic-bezier(0.34, 1.56, 0.64, 1);
}

.tile--noir {
  background: var(--color-noir);
  color: var(--color-blanc);
}

.tile--noir .tile__label {
  color: rgb(255 255 255 / 0.6);
}

.tile--noir .tile__shape {
  color: var(--color-bleu-clair);
}

.tile--pale {
  background: var(--color-bleu-pale);
  color: var(--color-bleu-fonce);
}

.tile--pale .tile__label {
  color: rgb(26 42 156 / 0.7);
}

.tile--pale .tile__shape {
  color: var(--color-bleu);
}

.tile--langues .tile__shape {
  color: var(--color-corail);
}

/* Loupe : anneau pointillé + point corail (comme la page 404) */
.lens {
  position: absolute;
  top: clamp(1.1rem, 1.8vw, 1.5rem);
  right: clamp(1.1rem, 1.8vw, 1.5rem);
  display: grid;
  place-items: center;
  width: 4.25rem;
  aspect-ratio: 1;
}

.lens__ring {
  position: absolute;
  inset: 0;
  color: var(--color-bleu);
}

.lens__dot {
  width: 26%;
  color: var(--color-corail);
  transition: transform 500ms cubic-bezier(0.34, 1.56, 0.64, 1);
}

/* Pastilles (paiement, accès, langues) */
.chips {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.chips li {
  padding: 0.5rem 1rem;
  border-radius: 999px;
  background: var(--color-blanc);
  font-size: 0.98rem;
  line-height: 1.3;
}

/* ---------- Carte horaires ---------- */
.tile--hours {
  gap: 1.5rem;
  padding: clamp(1.5rem, 3vw, 2.75rem);
  background: var(--color-bleu);
  color: var(--color-blanc);
}

.tile--hours .tile__label {
  color: rgb(255 255 255 / 0.7);
}

.tile--hours .tile__body {
  gap: clamp(1.25rem, 2.4vw, 2rem);
}

.istatus {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  width: fit-content;
  padding: 0.45rem 1rem;
  border-radius: 999px;
  background: rgb(255 255 255 / 0.14);
}

.istatus__dot {
  width: 0.6rem;
  height: 0.6rem;
  border-radius: 50%;
  background: rgb(255 255 255 / 0.5);
}

.istatus--open .istatus__dot {
  background: #3ddc84;
  box-shadow: 0 0 0 4px rgb(61 220 132 / 0.25);
}

.istatus--closed .istatus__dot {
  background: var(--color-corail);
}

/* Semaine en pastilles */
.week {
  display: flex;
  gap: clamp(0.3rem, 1vw, 0.6rem);
}

.week__day {
  display: grid;
  flex: 1 1 0;
  place-items: center;
  max-width: 3.5rem;
  aspect-ratio: 1;
  border-radius: 50%;
  font-size: clamp(0.85rem, 0.7rem + 0.5vw, 1.1rem);
}

.week__day--open {
  background: var(--color-blanc);
  color: var(--color-bleu);
}

.week__day--closed {
  box-shadow: inset 0 0 0 1.5px rgb(255 255 255 / 0.35);
  color: rgb(255 255 255 / 0.55);
}

.week__day--today {
  outline: 2.5px solid var(--color-corail);
  outline-offset: 3px;
}

.hours {
  display: grid;
  gap: 0.35rem;
}

.hours__main {
  display: grid;
  gap: 0.35rem;
  margin-bottom: 0.5rem;
}

.hours__days {
  color: rgb(255 255 255 / 0.7);
}

.hours__slots {
  display: flex;
  flex-wrap: wrap;
  gap: 0.1rem 1.25rem;
  font-size: clamp(1.7rem, 1.1rem + 1.8vw, 2.6rem);
  line-height: 1.1;
  letter-spacing: -0.03em;
}

.hours__closed {
  display: grid;
  grid-template-columns: 6.5rem auto;
  color: rgb(255 255 255 / 0.7);
}

/* Frise de la journée, 8h → 20h */
.day {
  position: relative;
  height: 0.75rem;
  margin-bottom: 1.4rem;
  border-radius: 999px;
  background: rgb(255 255 255 / 0.16);
}

.day__slot {
  position: absolute;
  top: 0;
  bottom: 0;
  border-radius: 999px;
  background: var(--color-blanc);
  transform-origin: left center;
}

.day__now {
  position: absolute;
  top: 50%;
  width: 1.1rem;
  height: 1.1rem;
  border: 2.5px solid var(--color-blanc);
  border-radius: 50%;
  background: var(--color-corail);
  transform: translate(-50%, -50%);
}

.day__tick {
  position: absolute;
  top: calc(100% + 0.4rem);
  font-size: 0.8rem;
  font-weight: 400;
  color: rgb(255 255 255 / 0.6);
}

.day__tick--start {
  left: 0;
}

.day__tick--end {
  right: 0;
}

@media (prefers-reduced-motion: no-preference) {
  /* Les pastilles du jour respirent, le repère « maintenant » pulse */
  .week__day--today {
    animation: today 2.4s ease-in-out infinite;
  }
  .day__now::after {
    content: '';
    position: absolute;
    inset: -2.5px;
    border-radius: 50%;
    background: var(--color-corail);
    animation: ping 2.4s var(--ease-out) infinite;
  }
  .lens__ring {
    animation: spin 24s linear infinite;
  }
}

@keyframes today {
  50% {
    outline-offset: 6px;
  }
}

@keyframes ping {
  from {
    opacity: 0.6;
    transform: scale(1);
  }
  to {
    opacity: 0;
    transform: scale(2.6);
  }
}

@keyframes spin {
  to {
    transform: rotate(1turn);
  }
}

@media (hover: hover) and (pointer: fine) {
  .tile:not(.tile--hours):hover {
    transform: translateY(-6px);
  }
  .tile:hover .tile__shape {
    transform: rotate(-14deg) scale(1.12);
  }
  .tile--paiement:hover .tile__shape,
  .tile--langues:hover .tile__shape {
    transform: translateY(-6px) rotate(180deg);
  }
  .tile:hover .lens__dot {
    transform: scale(1.6);
  }
  .tile:hover .tile__cta svg {
    transform: translate(3px, -3px);
  }
}

.contact {
  display: grid;
  gap: 3rem;
  padding: clamp(1.75rem, 5vw, 4.5rem);
  border-radius: var(--radius-card);
  background: var(--color-bleu);
  color: var(--color-blanc);
}

@media (min-width: 1024px) {
  .contact {
    grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
    gap: clamp(3rem, 6vw, 6rem);
  }
}

@media (hover: hover) and (pointer: fine) {
  .contact__call:hover {
    background: var(--color-blanc);
    box-shadow: inset 0 0 0 1.5px var(--color-blanc);
    color: var(--color-noir);
  }
}

.form {
  display: grid;
  gap: 1.25rem 1rem;
}

@media (min-width: 640px) {
  .form {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .field--full {
    grid-column: 1 / -1;
  }
}

.field {
  display: grid;
  gap: 0.4rem;
}

.field label {
  font-weight: 500;
}

.field input,
.field textarea {
  width: 100%;
  padding: 0.85rem 1.2rem;
  border-radius: 1.25rem;
  background: rgb(255 255 255 / 0.12);
  box-shadow: inset 0 0 0 1px rgb(255 255 255 / 0.3);
  color: var(--color-blanc);
  transition:
    box-shadow 160ms ease,
    background-color 160ms ease;
}

.field input {
  border-radius: 999px;
}

.field input:focus-visible,
.field textarea:focus-visible {
  outline: none;
  background: rgb(255 255 255 / 0.18);
  box-shadow: inset 0 0 0 2px var(--color-blanc);
}

.check {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  cursor: pointer;
}

.check input {
  flex: none;
  width: 1.25rem;
  height: 1.25rem;
  margin-top: 0.2rem;
  accent-color: var(--color-noir);
}

.situer {
  display: grid;
  gap: 3rem;
  padding-block: clamp(4rem, 8vw, 7rem);
}

@media (min-width: 768px) {
  .situer {
    grid-template-columns: minmax(0, 1fr) minmax(0, 20rem);
    align-items: center;
  }
}

.situer__mediateur {
  max-width: 20rem;
}
</style>

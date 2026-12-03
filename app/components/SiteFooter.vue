<script setup lang="ts">
/**
 * Footer « arche » : toute la largeur, sommet en voûte comme les arches de la fresque.
 * L'enseigne est posée sous un arc-en-ciel rayé avec un soleil corail qui se lève.
 */
const { shop, nav } = useAppConfig()
const openNow = useOpenNow()
const year = new Date().getFullYear()

const fmt = (t: string) => t.replace(':', 'h')
</script>

<template>
  <footer class="arch">
    <div class="arch__dome">
      <div class="page-x page-w">
        <!-- L'enseigne sous l'arc-en-ciel -->
        <NuxtLink to="/" class="arch__sign" aria-label="L'Opticien.e, retour à l'accueil">
          <span class="arch__sky" aria-hidden="true">
            <MuralShape shape="rainbow" draw class="arch__rainbow" />
            <span class="arch__sun" />
          </span>
          <NuxtImg
            format="webp"
            src="/images/logo/opticien-e-noir.png"
            alt=""
            width="1850"
            height="502"
            sizes="xs:80vw md:60vw lg:560px"
            loading="lazy"
            class="arch__logo"
          />
        </NuxtLink>

        <div class="arch__head">
          <h2 class="title-lg">Informations pratiques</h2>
          <p class="arch__soft max-w-[34ch]">Pour mieux vous servir, nous privilégions la prise de rendez-vous.</p>
        </div>

        <div class="arch__cols">
          <section aria-labelledby="fa-adresse">
            <h3 id="fa-adresse" class="arch__h">Adresse</h3>
            <address class="not-italic">
              {{ shop.street }}<br />
              {{ shop.postalCode }} {{ shop.city }}
            </address>
            <p class="arch__soft mt-3">
              Nous sommes situés en plein cœur du Bourg sur le haut de la Place du Marché. Parking privé à côté du magasin.
            </p>
            <a :href="shop.mapsUrl" class="link mt-4 inline-block font-medium" target="_blank" rel="noopener">
              Voir l'itinéraire<span class="sr-only"> (Google Maps, nouvel onglet)</span>
            </a>
          </section>

          <section aria-labelledby="fa-horaires">
            <h3 id="fa-horaires" class="arch__h">Horaires</h3>
            <p class="status" :class="openNow ? (openNow.open ? 'status--open' : 'status--closed') : ''" aria-live="polite">
              <span class="status__dot" aria-hidden="true" />
              <span>{{ openNow?.label ?? 'Du mardi au samedi' }}</span>
            </p>
            <dl class="hours">
              <div v-for="(d, i) in shop.hours" :key="d.day" class="hours__row" :class="openNow?.todayIndex === i && 'hours__row--today'">
                <dt>{{ d.day }}</dt>
                <dd v-if="d.slots.length">
                  <span v-for="(s, j) in d.slots" :key="j" class="block sm:inline">
                    {{ fmt(s[0]!) }}–{{ fmt(s[1]!) }}<span v-if="j < d.slots.length - 1" class="hidden sm:inline">, </span>
                  </span>
                </dd>
                <dd v-else class="hours__closed">Fermé</dd>
              </div>
            </dl>
          </section>

          <section aria-labelledby="fa-contact">
            <h3 id="fa-contact" class="arch__h">Contact</h3>
            <a :href="shop.phoneHref" class="arch__phone">{{ shop.phone }}</a>
            <a :href="`mailto:${shop.email}`" class="link mt-2 inline-block break-all">{{ shop.email }}</a>
            <div class="mt-6"><NuxtLink to="/contact" class="btn btn-noir">Prendre rendez-vous</NuxtLink></div>
          </section>

          <nav aria-labelledby="fa-pages">
            <h3 id="fa-pages" class="arch__h">Pages</h3>
            <ul class="space-y-1.5">
              <template v-for="item in nav" :key="item.to">
                <li><NuxtLink :to="item.to" class="link">{{ item.label }}</NuxtLink></li>
                <li v-for="child in item.children" :key="child.to" class="arch__soft pl-4">
                  <NuxtLink :to="child.to" class="link">{{ child.label }}</NuxtLink>
                </li>
              </template>
            </ul>
          </nav>
        </div>

        <div class="arch__legal">
          <div class="arch__mute space-y-2">
            <p>Un crédit vous engage et doit être remboursé. Vérifiez vos capacités de remboursement avant de vous engager.</p>
            <p>
              Les lunettes/lentilles sont des dispositifs médicaux qui constituent des produits de santé réglementés portant à ce titre le
              marquage CE. En cas de doute, consultez un professionnel de santé spécialisé.
            </p>
          </div>
          <div class="arch__bottom">
            <p>© {{ year }} L'Opticien.e</p>
            <ul class="flex flex-wrap gap-x-5 gap-y-1">
              <li><NuxtLink to="/mentions-legales" class="link">Mentions légales</NuxtLink></li>
              <li><NuxtLink to="/vie-privee" class="link">Vie privée</NuxtLink></li>
              <li><NuxtLink to="/privacy" class="link">Info cookies</NuxtLink></li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.arch {
  margin-top: clamp(1rem, 3vw, 2.5rem);
  font-size: 1rem;
}

/* Toute la largeur, sommet en voûte elliptique */
.arch__dome {
  --dome: clamp(6rem, 16vw, 16rem);
  padding-top: clamp(3.5rem, 8vw, 7.5rem);
  border-radius: 50% 50% 0 0 / var(--dome) var(--dome) 0 0;
  background: var(--color-bleu-clair);
  color: var(--color-noir);
}

/* Textes secondaires : noir atténué (contraste ≥ 4,5:1 sur le bleu clair) */
.arch__soft {
  color: rgb(17 17 17 / 0.8);
}

.arch__mute {
  color: rgb(17 17 17 / 0.72);
}

/* ---------- Enseigne ---------- */
.arch__sign {
  display: grid;
  justify-items: center;
  width: min(100%, 35rem);
  margin-inline: auto;
}

.arch__sky {
  position: relative;
  display: block;
  width: 62%;
}

.arch__rainbow {
  display: block;
  width: 100%;
  color: var(--color-bleu);
}

/* Soleil corail qui se lève au centre des arcs.
   Centré par les marges (pas de translateX) : l'animation et le survol ne font
   que monter/agrandir depuis le bas-centre, sans jamais le décentrer. */
.arch__sun {
  position: absolute;
  inset-inline: 0;
  bottom: 0;
  width: 26%;
  margin-inline: auto;
  aspect-ratio: 2 / 1;
  border-radius: 999px 999px 0 0;
  background: var(--color-corail);
  transform-origin: 50% 100%;
}

.arch__logo {
  display: block;
  width: 100%;
  height: auto;
  margin-top: -0.25rem;
}

@media (prefers-reduced-motion: no-preference) {
  .arch__sun {
    animation: sunrise 1.6s var(--ease-out) both;
    animation-timeline: view();
    animation-range: entry 10% cover 35%;
  }
}

@keyframes sunrise {
  from {
    transform: translateY(60%) scale(0.6);
    opacity: 0;
  }
}

@media (hover: hover) and (pointer: fine) {
  .arch__sun {
    transition: scale 600ms cubic-bezier(0.34, 1.56, 0.64, 1);
  }
  .arch__sign:hover .arch__sun {
    scale: 1.12;
  }
}

/* ---------- Infos ---------- */
.arch__head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 1rem 3rem;
  margin-top: clamp(3rem, 6vw, 5rem);
  padding-bottom: 2rem;
  border-bottom: 1px solid rgb(17 17 17 / 0.16);
}

.arch__cols {
  display: grid;
  gap: 2.75rem 2rem;
  padding-block: 2.5rem 3.5rem;
}

@media (min-width: 640px) {
  .arch__cols {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (min-width: 1024px) {
  .arch__cols {
    grid-template-columns: minmax(0, 1fr) minmax(max-content, 1.2fr) minmax(0, 1fr) minmax(0, 0.6fr);
  }
}

.arch__h {
  margin-bottom: 1rem;
  font-size: 0.95rem;
  font-weight: 500;
  color: rgb(17 17 17 / 0.72);
}

.arch__phone {
  display: block;
  font-size: 1.5rem;
  font-weight: 500;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.status {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  margin-bottom: 1rem;
  padding: 0.4rem 0.9rem;
  border-radius: 999px;
  background: var(--color-blanc);
  font-weight: 500;
}

.status__dot {
  width: 0.55rem;
  height: 0.55rem;
  border-radius: 50%;
  background: rgb(17 17 17 / 0.3);
}

.status--open .status__dot {
  background: #1fb866;
  box-shadow: 0 0 0 4px rgb(31 184 102 / 0.2);
}

.status--closed .status__dot {
  background: var(--color-corail);
}

.hours {
  display: grid;
  gap: 0.1rem;
  font-size: 0.95rem;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.hours__row {
  display: grid;
  grid-template-columns: 5.5rem 1fr;
  gap: 0.5rem;
  padding: 0.25rem 0.75rem;
  margin-inline: -0.75rem;
  border-radius: 999px;
}

.hours__row--today {
  background: var(--color-bleu);
  color: var(--color-blanc);
}

.hours__closed {
  color: rgb(17 17 17 / 0.72);
}

.hours__row--today .hours__closed {
  color: rgb(255 255 255 / 0.75);
}

/* ---------- Mentions ---------- */
.arch__legal {
  display: grid;
  gap: 1.5rem;
  padding-block: 2rem 2.25rem;
  border-top: 1px solid rgb(17 17 17 / 0.16);
  font-size: 0.875rem;
}

.arch__bottom {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0.75rem 2rem;
}
</style>

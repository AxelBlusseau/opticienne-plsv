<script setup lang="ts">
const { shop, nav } = useAppConfig()
const openNow = useOpenNow()
const year = new Date().getFullYear()

const fmt = (t: string) => t.replace(':', 'h')
</script>

<template>
  <footer class="footer page-x page-w">
    <div class="footer__panel on-dark">
      <div class="footer__top">
        <h2 class="title-lg max-w-[18ch]">Informations pratiques</h2>
        <p class="max-w-[34ch] text-white/75">Pour mieux vous servir, nous privilégions la prise de rendez-vous.</p>
      </div>

      <div class="footer__grid">
        <section aria-labelledby="f-adresse">
          <h3 id="f-adresse" class="footer__h">Adresse</h3>
          <address class="not-italic">
            {{ shop.street }}<br />
            {{ shop.postalCode }} {{ shop.city }}
          </address>
          <p class="mt-3 text-white/70">
            Nous sommes situés en plein cœur du Bourg sur le haut de la Place du Marché. Parking privé à côté du magasin.
          </p>
          <a :href="shop.mapsUrl" class="link mt-4 inline-block" target="_blank" rel="noopener">
            Voir l'itinéraire<span class="sr-only"> (Google Maps, nouvel onglet)</span>
          </a>
        </section>

        <section aria-labelledby="f-horaires">
          <h3 id="f-horaires" class="footer__h">Horaires</h3>
          <p class="status" :class="openNow ? (openNow.open ? 'status--open' : 'status--closed') : 'status--pending'" aria-live="polite">
            <span class="status__dot" aria-hidden="true" />
            <span>{{ openNow?.label ?? 'Du mardi au samedi' }}</span>
          </p>
          <dl class="hours">
            <div
              v-for="(d, i) in shop.hours"
              :key="d.day"
              class="hours__row"
              :class="openNow?.todayIndex === i && 'hours__row--today'"
            >
              <dt>{{ d.day }}</dt>
              <dd v-if="d.slots.length">
                <span v-for="(s, j) in d.slots" :key="j" class="block sm:inline">
                  {{ fmt(s[0]!) }}–{{ fmt(s[1]!) }}<span v-if="j < d.slots.length - 1" class="hidden sm:inline">, </span>
                </span>
              </dd>
              <dd v-else class="text-white/50">Fermé</dd>
            </div>
          </dl>
        </section>

        <section aria-labelledby="f-contact">
          <h3 id="f-contact" class="footer__h">Contact</h3>
          <ul class="space-y-2">
            <li>
              <a :href="shop.phoneHref" class="footer__big">{{ shop.phone }}</a>
            </li>
            <li>
              <a :href="`mailto:${shop.email}`" class="link break-all">{{ shop.email }}</a>
            </li>
          </ul>
          <NuxtLink to="/contact" class="btn btn-blanc mt-6">Prendre rendez-vous</NuxtLink>
        </section>

        <nav aria-labelledby="f-pages">
          <h3 id="f-pages" class="footer__h">Pages</h3>
          <ul class="space-y-1.5">
            <template v-for="item in nav" :key="item.to">
              <li>
                <NuxtLink :to="item.to" class="link">{{ item.label }}</NuxtLink>
              </li>
              <li v-for="child in item.children" :key="child.to" class="pl-4 text-white/75">
                <NuxtLink :to="child.to" class="link">{{ child.label }}</NuxtLink>
              </li>
            </template>
          </ul>
        </nav>
      </div>

      <!-- L'enseigne -->
      <NuxtLink to="/" class="footer__sign" aria-label="L'Opticien.e, retour à l'accueil">
        <NuxtImg
          format="webp"
          src="/images/logo/opticien-e-blanc.png"
          alt=""
          width="1400"
          height="294"
          sizes="xs:90vw md:90vw xl:1250px"
          loading="lazy"
          class="block h-auto w-full"
        />
      </NuxtLink>

      <div class="footer__legal">
        <div class="space-y-2 text-white/55">
          <p>Un crédit vous engage et doit être remboursé. Vérifiez vos capacités de remboursement avant de vous engager.</p>
          <p>
            Les lunettes/lentilles sont des dispositifs médicaux qui constituent des produits de santé réglementés portant à ce titre le
            marquage CE. En cas de doute, consultez un professionnel de santé spécialisé.
          </p>
        </div>
        <div class="footer__bottom">
          <p>© {{ year }} L'Opticien.e</p>
          <ul class="flex flex-wrap gap-x-5 gap-y-1">
            <li><NuxtLink to="/mentions-legales" class="link">Mentions légales</NuxtLink></li>
            <li><NuxtLink to="/vie-privee" class="link">Vie privée</NuxtLink></li>
            <li><NuxtLink to="/privacy" class="link">Info cookies</NuxtLink></li>
          </ul>
        </div>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  padding-bottom: var(--spacing-gutter);
  font-size: 1rem;
}

.footer__panel {
  position: relative;
  overflow: hidden;
  padding: clamp(2.5rem, 6vw, 5rem) clamp(1.25rem, 4.5vw, 4.5rem) 0;
  border-radius: var(--radius-card);
  background: var(--color-noir);
  color: var(--color-blanc);
}

.footer__top {
  position: relative;
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 1rem 3rem;
  padding-bottom: 2.5rem;
  border-bottom: 1px solid rgb(255 255 255 / 0.16);
}

.footer__grid {
  display: grid;
  gap: 2.75rem 2rem;
  padding-block: 2.75rem 3.5rem;
}

@media (min-width: 640px) {
  .footer__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (min-width: 1024px) {
  .footer__grid {
    grid-template-columns: minmax(0, 1fr) minmax(max-content, 1.2fr) minmax(0, 1fr) minmax(0, 0.6fr);
  }
}

.footer__h {
  margin-bottom: 1rem;
  font-size: 0.95rem;
  font-weight: 500;
  color: rgb(255 255 255 / 0.5);
}

.footer__big {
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
  background: rgb(255 255 255 / 0.08);
  font-weight: 500;
}

.status__dot {
  width: 0.55rem;
  height: 0.55rem;
  border-radius: 50%;
  background: rgb(255 255 255 / 0.4);
  transition: background-color 200ms ease;
}

.status--open .status__dot {
  background: #3ddc84;
  box-shadow: 0 0 0 4px rgb(61 220 132 / 0.18);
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
}

.footer__sign {
  display: block;
  padding-block: 1rem 2.5rem;
}

.footer__legal {
  display: grid;
  gap: 1.5rem;
  padding-block: 2rem 2.25rem;
  border-top: 1px solid rgb(255 255 255 / 0.16);
  font-size: 0.875rem;
}

.footer__bottom {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 0.75rem 2rem;
}
</style>

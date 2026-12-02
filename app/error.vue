<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()
const notFound = computed(() => props.error.statusCode === 404)

useHead({
  title: notFound.value ? 'Page introuvable' : 'Erreur',
  meta: [{ name: 'robots', content: 'noindex' }],
})

const links = [
  { label: 'Accueil', to: '/' },
  { label: 'Nos montures', to: '/activite' },
  { label: 'Nos services', to: '/a-propos' },
  { label: 'Contact et horaires', to: '/contact' },
]

const goHome = () => clearError({ redirect: '/' })
</script>

<template>
  <div class="flex min-h-dvh flex-col">
    <SiteHeader />
    <main id="contenu" class="flex-1">
      <section class="lost page-x page-w">
        <p class="lost__code" aria-hidden="true">
          <span>4</span>
          <span class="lost__lens">
            <MuralShape shape="dotted-ring" class="lost__ring" />
            <MuralShape shape="disc" class="lost__dot" />
          </span>
          <span>4</span>
        </p>
        <h1 class="lost__title">{{ notFound ? 'Oups, la vue se brouille…' : 'Une erreur est survenue' }}</h1>
        <p class="lead max-w-[44ch]">
          {{
            notFound
              ? "Cette page n'existe pas ou a été déplacée. Voici de quoi retrouver votre chemin."
              : "Le site n'a pas pu afficher cette page. Réessayez dans un instant ou revenez à l'accueil."
          }}
        </p>
        <ul class="lost__links">
          <li v-for="l in links" :key="l.to">
            <NuxtLink v-if="l.to !== '/'" :to="l.to" class="btn btn-ligne" @click="clearError()">{{ l.label }}</NuxtLink>
            <button v-else type="button" class="btn btn-noir" @click="goHome">{{ l.label }}</button>
          </li>
        </ul>
      </section>
    </main>
    <SiteFooter />
  </div>
</template>

<style scoped>
.lost {
  display: grid;
  justify-items: center;
  gap: 1.5rem;
  padding-block: clamp(3rem, 8vw, 6rem) clamp(4rem, 9vw, 7rem);
  text-align: center;
}

.lost__code {
  display: flex;
  align-items: center;
  gap: clamp(0.5rem, 2vw, 1.5rem);
  font-size: clamp(6rem, 3rem + 14vw, 13rem);
  font-weight: 500;
  line-height: 1;
  letter-spacing: -0.06em;
}

.lost__lens {
  position: relative;
  display: grid;
  place-items: center;
  width: 0.78em;
  aspect-ratio: 1;
}

.lost__ring {
  position: absolute;
  inset: 0;
  color: var(--color-bleu);
}

.lost__dot {
  width: 22%;
  color: var(--color-corail);
}

.lost__title {
  font-size: clamp(1.9rem, 1.2rem + 2.8vw, 3.5rem);
  font-weight: 500;
  line-height: 1.05;
  letter-spacing: -0.035em;
}

.lost__links {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.75rem;
  margin-top: 1rem;
}

/* Le titre fait la mise au point, l'anneau tourne lentement */
@media (prefers-reduced-motion: no-preference) {
  .lost__code,
  .lost__title {
    animation: focus-in 1600ms var(--ease-out) both;
  }
  .lost__title {
    animation-delay: 250ms;
  }
  .lost__ring {
    animation: spin 18s linear infinite;
  }
}

@keyframes focus-in {
  from {
    filter: blur(14px);
    opacity: 0.3;
  }
}

@keyframes spin {
  to {
    transform: rotate(1turn);
  }
}
</style>

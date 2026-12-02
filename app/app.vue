<script setup lang="ts">
const { shop } = useAppConfig()
const site = SITE_URL

const route = useRoute()
const canonical = computed(() => site + (route.path === '/' ? '/' : route.path.replace(/\/$/, '')))

// Valeurs communes à toutes les pages (titre, description et image : usePageSeo)
useSeoMeta({
  ogSiteName: SITE_NAME,
  ogType: 'website',
  ogLocale: 'fr_FR',
  ogUrl: canonical,
  twitterCard: 'summary_large_image',
})

// Fiche commerce (schema.org) pour la recherche locale
useHead({
  link: [{ rel: 'canonical', href: canonical }],
  titleTemplate: (title?: string) => pageTitle(title),
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Optician',
        name: shop.name,
        legalName: shop.legalName,
        url: site,
        logo: `${site}/images/logo/opticien-e-noir.png`,
        image: [
          `${site}/og/default.jpg`,
          `${site}/images/magasin/salon-fresque.jpg`,
          `${site}/images/magasin/boutique-espace-conseil.jpg`,
        ],
        hasMap: shop.mapsUrl,
        // Service à domicile dans tout le canton
        areaServed: { '@type': 'City', name: 'Le Poiré-sur-Vie' },
        ...(shop.geo && { geo: { '@type': 'GeoCoordinates', ...shop.geo } }),
        ...(shop.sameAs.length && { sameAs: shop.sameAs }),
        telephone: '+33251316450',
        email: shop.email,
        address: {
          '@type': 'PostalAddress',
          streetAddress: shop.street,
          postalCode: shop.postalCode,
          addressLocality: shop.city,
          addressRegion: 'Vendée',
          addressCountry: 'FR',
        },
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
            opens: '09:00',
            closes: '12:30',
          },
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: ['Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
            opens: '14:00',
            closes: '19:00',
          },
        ],
        paymentAccepted: 'Carte Visa / MasterCard, Espèces, Chèques bancaires',
        knowsLanguage: ['fr', 'en', 'es'],
      }),
    },
  ],
})
</script>

<template>
  <div class="flex min-h-dvh flex-col">
    <SiteHeader />
    <main id="contenu" class="flex-1">
      <NuxtPage />
    </main>
    <SiteFooter />
  </div>
</template>

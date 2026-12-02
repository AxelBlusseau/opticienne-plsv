import tailwindcss from '@tailwindcss/vite'

const SITE_URL = 'https://www.lopticienne-du-poire.fr'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  modules: ['@nuxt/image', '@nuxt/fonts', '@nuxtjs/sitemap'],

  css: ['~/assets/css/main.css'],

  vite: {
    plugins: [tailwindcss()],
  },

  app: {
    head: {
      htmlAttrs: { lang: 'fr' },
      meta: [{ name: 'theme-color', content: '#2337c6' }],
      link: [
        { rel: 'icon', href: '/favicon.ico', sizes: '32x32' },
        { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
      ],
      script: [
        {
          // Active le masquage des éléments animés au scroll. Filet de sécurité :
          // si les animations ne démarrent pas en 4 s, tout est réaffiché.
          innerHTML:
            "document.documentElement.classList.add('js');setTimeout(function(){if(!window.__revealReady)document.documentElement.classList.remove('js')},4000)",
          tagPosition: 'head',
        },
      ],
    },
  },

  site: {
    url: SITE_URL,
    name: "L'Opticien.e",
  },

  image: {
    format: ['webp'],
    quality: 80,
    densities: [1, 2],
    screens: { xs: 480, sm: 640, md: 960, lg: 1280, xl: 1600 },
  },

  fonts: {
    families: [
      // Téléchargée au build et servie depuis le site : aucun appel à Google côté visiteur
      { name: 'Outfit', provider: 'google', weights: [300, 400, 500, 600], subsets: ['latin', 'latin-ext'], preload: true },
    ],
  },

  nitro: {
    preset: 'static',
    prerender: {
      crawlLinks: true,
      routes: ['/'],
      // homme.html plutôt que homme/index.html : /homme est servi tel quel, sans redirection
      // vers /homme/ (l'URL canonique n'a pas de slash final, comme sur l'ancien site)
      autoSubfolderIndex: false,
    },
  },
})

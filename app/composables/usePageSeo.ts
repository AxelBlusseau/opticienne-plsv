export const SITE_URL = 'https://www.lopticienne-du-poire.fr'
export const SITE_NAME = "L'Opticien.e"

const DEFAULT_TITLE = "L'Opticien.e, opticien au Poiré-sur-Vie (85)"
export const pageTitle = (title?: string) => (title ? `${title} | L'Opticien.e, Le Poiré-sur-Vie` : DEFAULT_TITLE)

/**
 * Titre, description et aperçu de partage (Open Graph, X/Twitter) d'une page.
 * L'image de partage par défaut (1200×630) est public/og/default.jpg.
 */
export function usePageSeo(o: {
  title?: string
  description: string
  /** Fil d'Ariane après « Accueil » (données structurées BreadcrumbList) */
  breadcrumb?: { name: string; path: string }[]
}) {
  const full = pageTitle(o.title)

  if (o.breadcrumb?.length) {
    const items = [{ name: 'Accueil', path: '/' }, ...o.breadcrumb]
    useHead({
      script: [
        {
          type: 'application/ld+json',
          key: 'breadcrumb',
          innerHTML: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: items.map((it, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              name: it.name,
              item: SITE_URL + it.path,
            })),
          }),
        },
      ],
    })
  }

  useSeoMeta({
    title: o.title,
    description: o.description,
    ogTitle: full,
    ogDescription: o.description,
    ogImage: `${SITE_URL}/og/default.jpg`,
    ogImageWidth: 1200,
    ogImageHeight: 630,
    ogImageAlt: "L'Opticien.e, opticien au Poiré-sur-Vie : le salon du magasin",
    twitterTitle: full,
    twitterDescription: o.description,
    twitterImage: `${SITE_URL}/og/default.jpg`,
  })
}

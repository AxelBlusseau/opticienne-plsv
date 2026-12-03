import type { gsap as GSAP } from 'gsap'
import type { ScrollTrigger as ST } from 'gsap/ScrollTrigger'

/**
 * Animations au défilement, déclarées dans le HTML :
 *   data-reveal="up" | "focus" (flou → net) | "stagger" (enfants l'un après l'autre) | "pop" (forme qui surgit)
 *   data-parallax="0.2"  décalage vertical lié au défilement
 * Masquage initial seulement si html.js (main.css) : sans JS, tout reste visible.
 */
export default defineNuxtPlugin((nuxtApp) => {
  // GSAP chargé après l'affichage : rien sur le premier rendu
  let lib: Promise<{ gsap: typeof GSAP; ScrollTrigger: typeof ST }> | undefined
  const load = () =>
    (lib ??= Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(([g, s]) => {
      g.gsap.registerPlugin(s.ScrollTrigger)
      return { gsap: g.gsap, ScrollTrigger: s.ScrollTrigger }
    }))

  let ctx: gsap.Context | undefined
  let mm: gsap.MatchMedia | undefined

  async function setup() {
    const { gsap, ScrollTrigger } = await load()
    ctx?.revert()
    mm?.revert()

    ctx = gsap.context(() => {
      mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const base = { ease: 'power3.out' }
        const trigger = (el: Element) => ({ trigger: el, start: 'top 88%', once: true })

        gsap.utils.toArray<HTMLElement>('[data-reveal="up"]').forEach((el) => {
          gsap.fromTo(el, { autoAlpha: 0, y: 40 }, { ...base, autoAlpha: 1, y: 0, duration: 0.9, scrollTrigger: trigger(el) })
        })

        gsap.utils.toArray<HTMLElement>('[data-reveal="focus"]').forEach((el) => {
          gsap.fromTo(
            el,
            { autoAlpha: 0.15, scale: 1.08, filter: 'blur(14px)' },
            { ...base, autoAlpha: 1, scale: 1, filter: 'blur(0px)', duration: 1.3, ease: 'expo.out', clearProps: 'filter', scrollTrigger: trigger(el) },
          )
        })

        gsap.utils.toArray<HTMLElement>('[data-reveal="stagger"]').forEach((el) => {
          gsap.fromTo(
            el.children,
            { autoAlpha: 0, y: 36 },
            { ...base, autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.08, clearProps: 'transform', scrollTrigger: trigger(el) },
          )
        })

        gsap.utils.toArray<HTMLElement>('[data-reveal="pop"]').forEach((el) => {
          gsap.fromTo(
            el,
            { autoAlpha: 0, scale: 0.4, rotate: -25 },
            { autoAlpha: 1, scale: 1, rotate: 0, duration: 0.9, ease: 'back.out(1.8)', delay: 0.15, scrollTrigger: trigger(el) },
          )
        })

        gsap.utils.toArray<HTMLElement>('.hl').forEach((el) => {
          ScrollTrigger.create({ trigger: el, start: 'top 85%', once: true, onEnter: () => el.classList.add('is-on') })
        })

        gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
          const amount = Number(el.dataset.parallax) || 0.15
          gsap.fromTo(
            el,
            { yPercent: amount * 100 },
            {
              yPercent: -amount * 100,
              ease: 'none',
              scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 0.6 },
            },
          )
        })
      })

      // Animations réduites : tout est visible immédiatement
      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set('[data-reveal], [data-reveal="stagger"] > *', { autoAlpha: 1, clearProps: 'transform,filter' })
      })
    })

    ;(window as unknown as { __revealReady?: boolean }).__revealReady = true
    ScrollTrigger.refresh()
  }

  // Au premier affichage et après chaque navigation
  const run = () => {
    requestAnimationFrame(() => setup())
  }
  nuxtApp.hook('app:mounted', run)
  nuxtApp.hook('page:finish', run)

  // Les images chargées en différé changent la hauteur de la page
  window.addEventListener('load', () => load().then(({ ScrollTrigger }) => ScrollTrigger.refresh()))
})

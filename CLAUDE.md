# L'Opticienne du Poiré — refonte du site

## Brief (2026-12-02)

Refaire en version **moderne et esthétique** le site statique d'un opticien.

- Site actuel : https://www.lopticienne-du-poire.fr/
- **Garder les mêmes textes** et **les mêmes photos** (récupérées depuis le site actuel).
- **Garder toutes les pages** du site actuel.
- **Refaire le footer**.
- **Meilleure police** que l'actuelle.
- **Ne pas réintégrer les vidéos YouTube.**
- Liberté totale sur le design, mais il doit être **original** — pas d'« IA slop » (pas de dégradés violets génériques, cartes arrondies à icône, hero centré type template, emojis, etc.).
- Animations / motion soignées mais au service du contenu.

## Skills installées

Copiées depuis `../../marcel-pf` (`.claude/skills/`, `skills-lock.json`) :
frontend-design, animate, animation-performance, review-animations, gsap-core, gsap-frameworks, gsap-performance, gsap-plugins, gsap-scrolltrigger, gsap-timeline, nuxt, nuxt-modules, nuxt-seo, vue-best-practices, accessibility, core-web-vitals, performance, seo.

## Stack

- Nuxt 4 (SSG via `nuxt generate`), pnpm, Node 22
- Voir `../../marcel-pf/CLAUDE.md` pour les choix éprouvés (Tailwind v4 via `@tailwindcss/vite`, @nuxt/fonts self-hosted, @nuxt/image, GSAP + Lenis, `nitro.preset: 'static'`).

## Inventaire du site actuel (crawl du 2026-12-02)

Site Duda/Solocal. Nom commercial **L'Opticien.e** (raison sociale L'OPTICIENNE DU POIRÉ).
16 Rue de la Chapelle, 85170 Le Poiré-sur-Vie · 02 51 31 64 50 · lopticiennedupoire@orange.fr
Horaires : lundi fermé, mardi → samedi 9h00-12h30 / 14h00-19h00, dimanche fermé.

| URL (conservée) | Contenu |
|---|---|
| `/` | Accueil : titre « Graver les mémoires pour longtemps ! » (raccourci à la demande d'Axel, « mémoires » en bleu), 4 paragraphes, 4 blocs services, bloc Montures (« Notre magasin » retiré) |
| `/a-propos` | « Services » : centre d'examen visuel, service personnalisé, liste des produits (8 catégories) |
| `/activite` | « Montures » : textes Homme / Femme / Enfants + mur de 22 marques |
| `/homme`, `/femme`, `/enfants` | Texte d'intro + galerie (24 / 23 / 3 photos — galeries Homme et Femme limitées aux montures détourées, animables, à la demande d'Axel ; les 5 photos d'ambiance de chacune retirées) |
| `/contact` | Infos (adresse, horaires, paiement, accès, langues), formulaire, médiateur, « Nous situer » |
| `/mentions-legales`, `/vie-privee`, `/privacy` | Pages légales |

- Textes bruts extraits : scratchpad de session (non versionné) — les textes sont recopiés tels quels dans les pages Vue.
- Images : `public/images/<magasin|montures|homme|femme|enfants|marques|services|contact|logo>/`, renommées de façon descriptive.
- Non repris : vidéos (YouTube / Duda), blocs « TITRE » / « Nos références » restés en placeholder du template Duda, image dupliquée `hadol-optique-fragments` (homme). Visuels de campagne Dilem (homme au chapeau orange, femme aux cheveux verts) **supprimés à la demande d'Axel** (« horribles ») → remplacés par `homme/jfr-11.webp` et `femme/fontenoy-1.jpg` (accueil + en-têtes /homme, /femme). Image « lunettes de sport » de la section « Les produits » (/a-propos) supprimée aussi (hors sujet). Section « Notre magasin » de l'accueil supprimée (décision d'Axel : « n'apporte rien »). Ordre de l'accueil : hero → services → présentation (phrase sobre avec deux photos en pilule : deux montures détourées qui flottent : solaires noires fournies par Axel `montures/lunettes-de-soleil-noires.jpg` et `homme/markley.jpg` — une version plus spectaculaire, mots éclairés au scroll, a été jugée « trop tape-à-l'œil ») → montures → footer.
- Corrections mineures : coquilles dans les `alt` (« blanhce », « arondi », « fonc »…). Bouton du formulaire « Participer » (bug Duda) → « Envoyer ».

## Direction artistique — v2 (2026-12-02)

**v1 rejetée** par Axel (« je n'aime pas le design du site, ni la police ») : titres en échelle de Monoyer, police Panchang (étendue), photos en formes de verres, corail trop présent. Ne pas y revenir.

Références fournies :
- Dribbble « Lensora — Premium Eyewear Store Landing Page » (https://dribbble.com/shots/27757477, illisible en automatique) + capture « OPTIC » : grande typo géométrique ronde en casse normale, beaucoup de blanc, grandes cartes très arrondies, packshots posés sur des panneaux clairs, boutons sobres.
- Photo du salon : **très rond, moderne, épuré**. Moquette et pouf rond bleu, plafond noir, murs blancs, fresque noir et blanc de formes rondes (demi-cercles, arches, « U », demi-cercles en pointillés, arcs concentriques rayés), une seule forme corail, chaises corail, étagères en chêne.

Choix v2 :
- **Couleurs** : **bleu `#2337C6`, blanc, noir** dominants. Gris panneau `#F2F3F5`, bleu clair `#C7D0F8` (survol des montures). **Corail `#F05B3F` en touches** (demandé par Axel : « un peu de corail ») : carte « Garanties », demi-disques de la fresque, pointillés du bloc « Une question ? », surligneur des textes. Jamais en bouton.
- **Textes longs** : mots-clés en `<strong>` (noir 600 sur texte gris, `strong.bleu` ponctuellement) et une ou deux phrases fortes par bloc en `<span class="hl">` (surligneur corail qui se trace au scroll). Texte d'origine inchangé, seulement balisé. Jamais dans les métadonnées SEO.
- **Typo** : *Outfit* (géométrique ronde, Google Fonts auto-hébergée par @nuxt/fonts), une seule famille : titres 500 serrés, texte 400.
- **Formes** : grands rayons (cartes 28–40 px, boutons pilule), tout est rond.
- **Motif** : formes de la fresque du salon (`MuralShape`) en noir / bleu, en accompagnement des photos et des cartes — remplacent les icônes génériques.
- **Packshots** sur panneaux gris clair (`mix-blend-mode: multiply` efface leur fond blanc).
- **Footer** (2026-12-03, choisi par Axel parmi panneau noir / bleu pâle / corail / bleu clair + frise / mosaïque de cartes / arche) : **arche** pleine largeur, fond bleu clair `#C7D0F8`, sommet en voûte elliptique ; enseigne noire centrée sous un arc-en-ciel rayé bleu (`MuralShape rainbow draw`) avec un soleil corail qui se lève (animation liée au scroll via `animation-timeline: view()`, jouée au chargement si non supporté ; centré par marges, jamais par translateX). Puis « Informations pratiques » et 4 colonnes à filets (adresse, horaires avec état en direct, contact, pages), mentions légales. « Pas de bento partout » (retour d'Axel).
- **Animations** (demandées par Axel le 2026-12-02 : « plus dynamique et visuel ») :
  - Accueil : titre mot par mot, diaporama des locaux en ouverture « diaphragme » + zoom lent + pause (`HeroSlideshow`), rond de l'équipe agrandi, onglets Montures avec pastille glissante, mosaïque (grand visuel de campagne + montures qui flottent, carte bleue au survol), services une couleur par carte (bleu, noir, bleu pâle, gris).
  - Partout : apparitions au scroll via `data-reveal` (`up`, `focus` = flou → net, `stagger`, `pop`) et `data-parallax` — plugin `plugins/reveal.client.ts` (GSAP + ScrollTrigger). Masquage initial seulement si `html.js` (script en tête, filet de 4 s). `prefers-reduced-motion` respecté partout.
  - Arcs de la fresque tracés à l'arrivée à l'écran (`MuralShape draw`).
  - Photo du salon avec fresque fournie par Axel (`public/images/magasin/salon-fresque.jpg`, absente de l'ancien site).
- **Pas de cookies** (validé par Axel) : aucune mesure d'audience, aucun service tiers chargé ; polices et images auto-hébergées.

## Arborescence

```
app/
  app.config.ts            ← coordonnées, horaires (sources uniques), navigation
  app.vue                  ← layout + JSON-LD Optician + canonical + titleTemplate
  assets/css/main.css      ← tokens (@theme), keyframes communes, tons de cartes, carte monture, boutons
  components/
    MuralShape.vue         ← formes SVG de la fresque (noms : types/mural.ts)
    MuralLens.vue          ← loupe (anneau pointillé + point corail) : contact, 404
    AppIcon.vue            ← icônes trait (arrow, plus, prev, next, close)
    SplitWords.vue         ← titre révélé mot par mot (accueil, PageHero)
    OpenStatus.vue         ← pastille « Ouvert jusqu'à… » (hero, footer, contact)
    HeroSlideshow.vue      ← diaporama du hero (accueil)
    PageHero.vue           ← en-tête des pages intérieures (titre + intro en slot + photo)
    FrameGallery.vue       ← galerie + « Afficher davantage » + visionneuse <dialog>
    SiteHeader.vue / SiteFooter.vue / QuestionCta.vue / LegalPage.vue
  plugins/reveal.client.ts ← animations au scroll (data-reveal / data-parallax)
  composables/useOpenNow.ts← état d'ouverture (heure de Paris, client uniquement)
  data/galleries.ts, marques.ts
  pages/                   ← mêmes URL que l'ancien site
public/images/…            ← photos reprises de l'ancien site
```

- **Conventions CSS** : cartes colorées = classe `tone-panneau|bleu|noir|pale|corail` (fond + texte + `var(--soft)` pour le texte secondaire + `var(--shape)` pour les formes ; bleu/noir valent `on-dark`). Carte monture = `.frame` + `.frame--packshot|photo` + `.frame__float` / `.frame__img` / `.frame__badge`. Bouton à contour sur fond bleu = `btn-ligne-clair`.

- Images rendues uniquement côté client = pas générées par IPX → la visionneuse utilise les fichiers d'origine ; les éléments masqués utilisent `v-show` (pas `v-if`) pour être pré-générés.
- Vérifs : `pnpm nuxt typecheck`, `pnpm generate` (sortie `.output/public`, 100 % statique).

## SEO et performance (2026-12-02)

- URL identiques à l'ancien site, sans slash final : sortie à plat (`homme.html`, `nitro.prerender.autoSubfolderIndex: false`). Cloudflare Pages / Netlify : natif. Apache : `public/.htaccess` (/x → x.html, /x/ et /x.html → 301 /x).
- `usePageSeo({ title, description, breadcrumb })` dans chaque page : title, description, Open Graph + X/Twitter, image de partage `public/og/default.jpg` (1200×630, logo blanc sur noir + photo du salon), JSON-LD BreadcrumbList. Valeurs communes (og:url, og:locale, canonical, titleTemplate) dans `app.vue`.
- JSON-LD `Optician` dans `app.vue` ; `geo` et `sameAs` dans `app.config.ts`.
- Page 404 : `app/error.vue` (noindex).
- Images : **toujours `format="webp"` sur `NuxtImg`** (le réglage global `image.format` ne s'applique qu'à `NuxtPicture`).
- Diaporama : diapos en `display:none` + `loading="lazy"` → seules la photo affichée et la suivante sont téléchargées.
- GSAP chargé en différé (`import()` dans `reveal.client.ts`), police Outfit préchargée.
- Lighthouse (build servi en gzip, mobile) : accueil 95 / 100 / 100 / 100, /homme 92, /contact 96 ; desktop accueil 96 / 100 / 100 / 100.
- L'hébergeur devra : compresser (gzip/brotli) et mettre en cache long `/_nuxt/*` et `/_ipx/*` (fichiers versionnés).
- **Cloudflare Pages** (choix probable) : build `pnpm generate`, sortie `.output/public`, variables `NODE_VERSION=22` et `PNPM_VERSION=10`. Cache et en-têtes de sécurité dans `public/_headers` ; compression automatique chez Cloudflare.

## Questions ouvertes / à faire

- Formulaire de contact : site statique → pour l'instant ouvre le client mail (`mailto:` pré-rempli). Brancher un service (Formspree, Web3Forms…) si le client veut un vrai envoi.
- Mentions légales : l'hébergeur (AWS via Solocal) changera avec le nouvel hébergement → à mettre à jour.
- Page cookies (`/privacy`) : réécrite — le site ne dépose aucun cookie (décision d'Axel). Ligne « Navigation » de `/vie-privee` alignée. À faire relire par le client.
- Mentions légales : titre corrigé (« DU POIRÉ DU POIRE » → « DU POIRÉ »).
- Nom de domaine / hébergement de la nouvelle version : à décider (`site.url` dans nuxt.config.ts, `SITE_URL` dans `composables/usePageSeo.ts`).
- SEO local : fait — GPS et fiche Google (`maps.google.com/?cid=852978084304105724`) dans `app.config.ts`, pas de réseaux sociaux. ⚠️ La fiche Google s'appelle « L'Opticienne Sarl » alors que le site dit « L'Opticien.e » : suggérer au client d'harmoniser le nom de la fiche.
- Après mise en ligne : soumettre `sitemap.xml` dans Google Search Console, vérifier que la fiche Google Business pointe vers le site.

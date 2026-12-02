<script setup lang="ts">
import { marques } from '~/data/marques'

usePageSeo({
  title: 'Nos montures',
  description:
    "Montures homme, femme et enfant chez L'Opticien.e au Poiré-sur-Vie (Vendée) : J.F. Rey, Naoned, Etnia Barcelona, Kinto, Ray-Ban, Dilem et de nombreuses marques françaises.",
  breadcrumb: [{ name: 'Montures', path: '/activite' }],
})

const showAll = ref(false)
const VISIBLE = 12
</script>

<template>
  <div>
    <PageHero title="Découvrez l'ensemble de nos montures chez L'Opticien.e en Vendée" />

    <!-- Homme -->
    <section class="univers page-x page-w" aria-labelledby="homme-title">
      <div class="univers__media">
        <NuxtImg
          format="webp"
          src="/images/montures/montures-homme-jean-francois-rey.png"
          alt="Homme portant une monture ronde Jean-François Rey"
          width="1920"
          height="1080"
          sizes="xs:100vw lg:50vw"
          loading="lazy"
          class="univers__img"
          data-reveal="focus"
          style="object-position: 72% 30%"
        />
        <div class="univers__shape" data-reveal="pop"><MuralShape shape="half" /></div>
      </div>
      <div class="univers__text" data-reveal="stagger">
        <h2 id="homme-title" class="title-lg">Affirmez votre style avec nos montures élégantes Homme</h2>
        <div class="prose-text mt-6 text-gris">
          <p><span class="hl">A chaque profil son design de montures!</span></p>
          <p>Nos <strong>visagistes</strong> saurons vous accompagner dans le choix de vos lunettes .</p>
          <p>Que vous soyez <strong>chic, casual, sportswear</strong> ...</p>
          <p>Que vous soyez sensible à la <strong>nouveauté</strong>, à la <strong>technicité,</strong> à <strong>l'élégance</strong> de ce bel accessoire ...</p>
          <p>Venez découvrir notre univers de montures pour hommes afin de trouver le modèle qui correspond à vos envies!</p>
        </div>
        <NuxtLink to="/homme" class="btn btn-noir mt-8">Montures Homme</NuxtLink>
      </div>
    </section>

    <!-- Femme -->
    <section class="univers univers--rev page-x page-w" aria-labelledby="femme-title">
      <div class="univers__media">
        <NuxtImg
          format="webp"
          src="/images/montures/montures-femme-volte-face.jpg"
          alt="Femme en pull rose portant des lunettes Volte-Face"
          width="1920"
          height="2876"
          sizes="xs:100vw lg:50vw"
          loading="lazy"
          class="univers__img"
          data-reveal="focus"
          style="object-position: 50% 22%"
        />
        <div class="univers__shape univers__shape--dots" data-reveal="pop"><MuralShape shape="dots" /></div>
      </div>
      <div class="univers__text" data-reveal="stagger">
        <h2 id="femme-title" class="title-lg">Montures Femme&nbsp;: explorez l'élégance à travers nos créations</h2>
        <div class="prose-text mt-6 text-gris">
          <p><span class="hl">La femme est un caméléon...</span></p>
          <p>
            Nos <NuxtLink to="/femme" class="link text-noir">collections Femmes</NuxtLink> répondent à tous les désirs, à tous les caprices
            auxquels elles pourraient céder!
          </p>
          <p>Elles doivent suivre <strong>l'humeur, la couleur, l'émotion</strong> du moment.</p>
          <p>Elles sont notre force, notre éclat, notre folie, notre sagesse,notre sécurité...</p>
          <p><strong class="bleu">Autant de lignes que de caractères!</strong></p>
          <p>En voici un aperçu....</p>
        </div>
        <NuxtLink to="/femme" class="btn btn-noir mt-8">Montures Femme</NuxtLink>
      </div>
    </section>

    <!-- Enfants -->
    <section class="univers page-x page-w" aria-labelledby="enfants-title">
      <div class="univers__media">
        <NuxtImg
          format="webp"
          src="/images/montures/montures-enfants-kids-and-teens.jpg"
          alt="Fillette portant des lunettes, collection Kids & Teens de Jean-François Rey"
          width="1417"
          height="1701"
          sizes="xs:100vw lg:50vw"
          loading="lazy"
          class="univers__img"
          data-reveal="focus"
          style="object-position: 50% 0%"
        />
        <div class="univers__shape univers__shape--arch" data-reveal="pop"><MuralShape shape="arch" /></div>
      </div>
      <div class="univers__text" data-reveal="stagger">
        <h2 id="enfants-title" class="title-lg">Confort et style&nbsp;: nos montures enfants combinent les deux</h2>
        <div class="prose-text mt-6 text-gris">
          <p>Le choix d'une paire de lunettes pour enfant est certainement celui qui <strong>impose le plus de technicité</strong>.</p>
          <p>
            Nos enfants n'ont pas les mêmes comportements visuels que nous: <strong>regard dirigé vers le haut</strong>, une <strong>base de nez moins marquée</strong>, une
            assise de monture qui se doit d'être impeccable pour assurer confort, maintient et une bonne stabilisation de la vision.
          </p>
          <p>
            A cela vient s'ajouter l'envie pour les parents de retrouver l'air <span class="hl">coquin, malicieux</span> , l'oeil rieur ou séducteur de son
            enfant.....
          </p>
          <p>
            Nos opticiens sont formés pour vous aider à choisir la paire de lunettes qui séduira votre enfant en lui assurant <strong>solidité,
            stabilité et sécurité</strong>!
          </p>
        </div>
        <div class="mt-8 flex flex-wrap gap-3">
          <NuxtLink to="/enfants" class="btn btn-noir">Montures Enfants</NuxtLink>
          <NuxtLink to="/contact" class="btn btn-ligne">Contactez-nous</NuxtLink>
        </div>
      </div>
    </section>

    <!-- Marques -->
    <section class="marques page-x page-w" aria-labelledby="marques-title">
      <h2 id="marques-title" class="title-lg max-w-[20ch]" data-reveal="up">Découvrez les différentes marques que nous vous proposons</h2>
      <ul class="marques__grid" data-reveal="stagger">
        <li v-for="(m, i) in marques" v-show="showAll || i < VISIBLE" :key="m.name" class="marque">
          <NuxtImg
          format="webp"
            :src="m.src"
            :alt="m.name"
            :width="m.width"
            :height="m.height"
            sizes="xs:40vw md:20vw lg:200px"
            loading="lazy"
            class="marque__img"
          />
        </li>
      </ul>
      <div v-if="!showAll" class="mt-10 flex justify-center">
        <button type="button" class="btn btn-ligne" :aria-expanded="showAll" @click="showAll = true">Afficher davantage</button>
      </div>
    </section>

    <QuestionCta />
  </div>
</template>

<style scoped>
.univers {
  display: grid;
  gap: 2.5rem;
  padding-block: clamp(2rem, 5vw, 4rem);
}

@media (min-width: 1024px) {
  .univers {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: clamp(3rem, 7vw, 7rem);
    align-items: center;
  }
  .univers--rev .univers__media {
    order: 2;
  }
}

.univers__media {
  position: relative;
  padding-bottom: 2rem;
}

.univers__img {
  display: block;
  width: 100%;
  aspect-ratio: 1 / 1;
  object-fit: cover;
  border-radius: var(--radius-card);
}

@media (max-width: 1023px) {
  .univers__img {
    aspect-ratio: 4 / 3.6;
  }
}

.univers__shape {
  position: absolute;
  left: 1.5rem;
  bottom: 0.5rem;
  width: clamp(5rem, 10vw, 8rem);
  color: var(--color-corail);
}

.univers__shape--dots {
  left: auto;
  right: 1.5rem;
  color: var(--color-bleu);
}

.univers__shape--arch {
  color: var(--color-bleu);
}

.marques {
  padding-block: clamp(4rem, 8vw, 7rem);
}

.marques__grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(0.6rem, 1.4vw, 1.25rem);
  margin-top: clamp(2rem, 4vw, 3rem);
}

@media (min-width: 640px) {
  .marques__grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (min-width: 1024px) {
  .marques__grid {
    grid-template-columns: repeat(6, minmax(0, 1fr));
  }
}

.marque {
  display: grid;
  place-items: center;
  aspect-ratio: 4 / 3;
  padding: 1.5rem;
  border-radius: var(--radius-tile);
  background: var(--color-panneau);
}

.marque__img {
  max-width: 100%;
  max-height: 100%;
  width: auto;
  height: auto;
  object-fit: contain;
  mix-blend-mode: multiply;
}
</style>

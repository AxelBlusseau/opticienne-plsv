<script setup lang="ts">
import { homme } from '~/data/galleries'

usePageSeo({
  title: 'Montures Homme',
  description:
    "Montures homme chez L'Opticien.e au Poiré-sur-Vie : savoir-faire français, pureté, élégance, technicité et confort. Rendez-vous personnalisé pour choisir votre modèle.",
  breadcrumb: [{ name: 'Montures', path: '/activite' }, { name: 'Homme', path: '/homme' }],
})
</script>

<template>
  <div>
    <PageHero
      title="Découvrez nos montures Hommes chez L'Opticien.e"
      motif="half"
      :image="{
        src: '/images/homme/jfr-11.webp',
        alt: 'Homme portant une monture Jean-François Rey',
        width: 854,
        height: 1280,
        position: '50% 15%',
      }"
    >
      <h2 class="title-md">Des montures qui révèlent votre personnalité</h2>
      <div class="prose-text mt-5 text-gris">
        <p>Nous mettons l'accent sur le <span class="hl">savoir-faire français</span> et sur l'expertise de nos lunetiers.</p>
        <p><strong>La pureté, l'élégance, la technicité, le confort et la qualité</strong> sont les maîtres mots dans le choix de nos montures.</p>
        <p>
          Lors d'un <strong>rendez-vous personnalisé</strong> avec une détection des besoins, nous vous aiguillons à travers ce large éventail, dans la
          <NuxtLink to="/activite" class="link">sélection du modèle</NuxtLink> qui saura répondre à vos envies.
        </p>
      </div>
    </PageHero>

    <section class="page-x page-w pb-[clamp(4rem,8vw,7rem)]" aria-labelledby="apercu-title">
      <h2 id="apercu-title" class="title-lg mb-[clamp(2rem,4vw,3rem)]" data-reveal="up">En voici un aperçu</h2>
      <FrameGallery :photos="homme" label="Montures homme" />
    </section>

    <QuestionCta />
  </div>
</template>

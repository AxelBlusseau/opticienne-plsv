<script setup lang="ts">
import { enfants } from '~/data/galleries'

usePageSeo({
  title: 'Montures Enfants',
  description:
    "Montures enfants chez L'Opticien.e au Poiré-sur-Vie : conseil technique, prise en charge des tout-petits et un large choix de couleurs et de formes pour toutes les morphologies.",
  breadcrumb: [{ name: 'Montures', path: '/activite' }, { name: 'Enfants', path: '/enfants' }],
})
</script>

<template>
  <div>
    <PageHero
      title="Découvrez nos montures Enfants chez L'Opticien.e"
      motif="arch"
      :image="{
        src: '/images/enfants/kids-07.jpg',
        alt: 'Enfant portant des lunettes roses',
        width: 1264,
        height: 1134,
      }"
    >
      <h2 class="title-md">Du sérieux dans la technicité du conseil, du plaisir dans le choix pour vos enfants.</h2>
      <div class="prose-text mt-5 text-gris">
        <p>La vue des enfants <strong>n'est pas à prendre à la légère</strong>.</p>
        <p>L'offre de <NuxtLink to="/activite" class="link">montures</NuxtLink> s'adapte à toutes les morphologies de nos bambins.</p>
        <p><strong>Savoir-faire, conseil, prise en charge des tout petits</strong> sont nos priorités.</p>
        <p>L'éventail de couleurs, formes pétillantes, dynamiques, sportives ou techniques sont les leurs.</p>
        <p><span class="hl">N'attendez plus pour prendre rendez-vous!</span></p>
      </div>
      <NuxtLink to="/contact" class="btn btn-noir mt-6">Prendre un rendez-vous</NuxtLink>
    </PageHero>

    <section class="page-x page-w pb-[clamp(4rem,8vw,7rem)]" aria-labelledby="apercu-title">
      <h2 id="apercu-title" class="title-lg mb-[clamp(2rem,4vw,3rem)]" data-reveal="up">Découvrez nos montures enfants : style et confort</h2>
      <FrameGallery :photos="enfants" label="Montures enfants" />
    </section>

    <QuestionCta />
  </div>
</template>

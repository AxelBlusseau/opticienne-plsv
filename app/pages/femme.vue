<script setup lang="ts">
import { femme } from '~/data/galleries'

usePageSeo({
  title: 'Montures Femme',
  description:
    "Montures femme chez L'Opticien.e au Poiré-sur-Vie : des modèles uniques et colorés, élégants, sophistiqués ou extravagants, le meilleur de la fabrication française.",
  breadcrumb: [{ name: 'Montures', path: '/activite' }, { name: 'Femme', path: '/femme' }],
})
</script>

<template>
  <div>
    <PageHero
      title="Découvrez nos montures Femmes chez L'Opticien.e"
      motif="dots"
      :image="{
        src: '/images/femme/fontenoy-1.jpg',
        alt: 'Femme portant une monture blanche',
        width: 1000,
        height: 1000,
        position: '55% 30%',
      }"
    >
      <h2 class="title-md">Sublimez votre regard : beauté et éclat au rendez-vous</h2>
      <div class="prose-text mt-5 text-gris">
        <p>Nous vous offrons un choix de montures <strong>uniques, colorées</strong> qui subliment les matières, véritables révélatrices de personnalité.</p>
        <p><strong>Élégantes, sophistiquées, contemporaines, extravagantes</strong>, elles sauront vous provoquer une émotion.</p>
        <p><span class="hl">Le meilleur de la fabrication française</span> s'exprime à travers <NuxtLink to="/activite" class="link">nos montures</NuxtLink>.</p>
      </div>
    </PageHero>

    <section class="page-x page-w pb-[clamp(4rem,8vw,7rem)]" aria-labelledby="apercu-title">
      <h2 id="apercu-title" class="title-lg mb-[clamp(2rem,4vw,3rem)]" data-reveal="up">En voici un aperçu :</h2>
      <FrameGallery :photos="femme" label="Montures femme" />
    </section>

    <QuestionCta />
  </div>
</template>

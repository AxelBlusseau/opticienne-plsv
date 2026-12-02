<script setup lang="ts">
const { shop } = useAppConfig()
</script>

<template>
  <section class="cta page-x page-w" aria-labelledby="cta-title">
    <div class="cta__panel on-dark" data-reveal="up">
      <div class="cta__text">
        <h2 id="cta-title" class="title-lg">Une question&nbsp;?</h2>
        <p class="mt-3 text-white/75">Pour mieux vous servir, nous privilégions la prise de rendez-vous.</p>
      </div>
      <div class="flex flex-wrap items-center gap-3">
        <NuxtLink to="/contact" class="btn btn-blanc">Nous contacter</NuxtLink>
        <a :href="shop.phoneHref" class="btn btn-ligne cta__call">Appelez-nous</a>
      </div>
      <div class="cta__arch" data-parallax="0.25"><MuralShape shape="arch" /></div>
      <MuralShape shape="dots" class="cta__dots" />
    </div>
  </section>
</template>

<style scoped>
.cta {
  padding-bottom: clamp(2rem, 4vw, 3rem);
}

.cta__panel {
  position: relative;
  overflow: hidden;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1.75rem 3rem;
  padding: clamp(2.25rem, 5vw, 4rem) clamp(1.5rem, 5vw, 4.5rem);
  border-radius: var(--radius-card);
  background: var(--color-bleu);
  color: var(--color-blanc);
}

.cta__text,
.cta__panel > div:not(.cta__arch) {
  position: relative;
  z-index: 1;
}

@media (hover: hover) and (pointer: fine) {
  .cta__call:hover {
    background: var(--color-blanc);
    box-shadow: inset 0 0 0 1.5px var(--color-blanc);
    color: var(--color-noir);
  }
}

.cta__arch {
  position: absolute;
  right: 34%;
  bottom: -1px;
  width: clamp(6rem, 12vw, 10rem);
  color: rgb(255 255 255 / 0.12);
}

.cta__dots {
  position: absolute;
  top: -1px;
  left: 42%;
  width: clamp(5rem, 9vw, 8rem);
  color: var(--color-corail);
  transform: rotate(180deg);
}

@media (max-width: 767px) {
  .cta__arch,
  .cta__dots {
    display: none;
  }
}
</style>

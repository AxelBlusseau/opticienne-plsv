<script setup lang="ts">
/** Titre révélé mot par mot. Une espace avant « : ? ! ; » ne coupe pas. */
const props = defineProps<{ text: string }>()
const words = computed(() => props.text.split(/ (?![:?!;])/))
</script>

<template>
  <template v-for="(w, i) in words" :key="i">
    <span class="word"><span class="word__in" :style="{ '--i': i }">{{ w }}</span></span>{{ ' ' }}
  </template>
</template>

<style scoped>
/* Fenêtre plus grande que la ligne (compensée par les marges) pour ne pas rogner S, O et accents */
.word {
  display: inline-block;
  overflow: hidden;
  padding: 0.14em 0.06em 0.1em;
  margin: -0.14em -0.06em -0.1em;
  vertical-align: top;
}

.word__in {
  display: inline-block;
}

@media (prefers-reduced-motion: no-preference) {
  .word__in {
    animation: word-up 900ms var(--ease-out) both;
    animation-delay: calc(70ms + var(--i) * 55ms);
  }
}

@keyframes word-up {
  from {
    transform: translateY(130%);
  }
}
</style>

<script setup lang="ts">
/**
 * Formes inspirées de la fresque du salon (demi-cercles, arches, « U », pointillés, arcs rayés).
 * Couleur = currentColor. Purement décoratif (aria-hidden).
 */
type Shape = 'half' | 'arch' | 'u' | 'dots' | 'rainbow' | 'pill' | 'disc' | 'dotted-ring'

const props = withDefaults(defineProps<{ shape: Shape; draw?: boolean }>(), { draw: false })
const id = useId()

// Tracé des arcs quand la forme arrive à l'écran
const root = useTemplateRef<SVGSVGElement>('root')
const drawn = ref(false)
let io: IntersectionObserver | undefined
onMounted(() => {
  if (!props.draw || !root.value) return
  io = new IntersectionObserver(
    ([entry]) => {
      if (entry?.isIntersecting) {
        drawn.value = true
        io?.disconnect()
      }
    },
    { threshold: 0.4 },
  )
  io.observe(root.value)
})
onBeforeUnmount(() => io?.disconnect())

const viewBox = computed(() => {
  switch (props.shape) {
    case 'half':
    case 'dots':
    case 'rainbow':
      return '0 0 100 50'
    case 'arch':
    case 'u':
      return '0 0 100 60'
    case 'pill':
      return '0 0 100 56'
    default:
      return '0 0 100 100'
  }
})
</script>

<template>
  <svg ref="root" :viewBox="viewBox" class="mural" :class="[draw && 'mural--draw', drawn && 'is-drawn']" aria-hidden="true" focusable="false">
    <!-- Demi-disque plein -->
    <path v-if="shape === 'half'" d="M0 50A50 50 0 0 1 100 50Z" fill="currentColor" />

    <!-- Arche épaisse (∩) -->
    <path
      v-else-if="shape === 'arch'"
      d="M11 60V50a39 39 0 0 1 78 0v10"
      fill="none"
      stroke="currentColor"
      stroke-width="22"
      pathLength="1"
    />

    <!-- « U » épais -->
    <path
      v-else-if="shape === 'u'"
      d="M11 0v10a39 39 0 0 0 78 0V0"
      fill="none"
      stroke="currentColor"
      stroke-width="22"
      pathLength="1"
    />

    <!-- Demi-disque en pointillés -->
    <template v-else-if="shape === 'dots'">
      <defs>
        <pattern :id="`dots-${id}`" width="6" height="6" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="3" r="1.35" fill="currentColor" />
        </pattern>
        <clipPath :id="`clip-${id}`">
          <path d="M0 50A50 50 0 0 1 100 50Z" />
        </clipPath>
      </defs>
      <rect width="100" height="50" :fill="`url(#dots-${id})`" :clip-path="`url(#clip-${id})`" />
    </template>

    <!-- Arcs concentriques rayés -->
    <g v-else-if="shape === 'rainbow'" fill="none" stroke="currentColor" stroke-width="2.6">
      <path
        v-for="(r, i) in [48, 42, 36, 30, 24, 18]"
        :key="r"
        :d="`M${50 - r} 50A${r} ${r} 0 0 1 ${50 + r} 50`"
        pathLength="1"
        :style="{ '--d': i }"
      />
    </g>

    <!-- Pilule pleine à un côté plat -->
    <path v-else-if="shape === 'pill'" d="M0 0h72a28 28 0 0 1 0 56H0Z" fill="currentColor" />

    <!-- Disque -->
    <circle v-else-if="shape === 'disc'" cx="50" cy="50" r="50" fill="currentColor" />

    <!-- Anneau pointillé -->
    <circle
      v-else-if="shape === 'dotted-ring'"
      cx="50"
      cy="50"
      r="46"
      fill="none"
      stroke="currentColor"
      stroke-width="3"
      stroke-linecap="round"
      stroke-dasharray="0.1 7"
    />
  </svg>
</template>

<style scoped>
.mural {
  display: block;
  width: 100%;
  height: auto;
  overflow: visible;
}

/* Tracé des arcs à l'arrivée dans l'écran (seulement si JS actif) */
@media (prefers-reduced-motion: no-preference) {
  :global(.js) .mural--draw path {
    stroke-dasharray: 1;
    stroke-dashoffset: 1;
    transition: stroke-dashoffset 1200ms var(--ease-out);
    transition-delay: calc(150ms + var(--d, 0) * 90ms);
  }
  :global(.js) .mural--draw.is-drawn path {
    stroke-dashoffset: 0;
  }
}
</style>

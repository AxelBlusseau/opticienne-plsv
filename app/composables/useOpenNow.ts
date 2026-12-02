/**
 * État d'ouverture de la boutique à l'heure de Paris.
 * Calculé côté client uniquement (le HTML est généré à l'avance) : `null` tant que non monté.
 */
export function useOpenNow() {
  const { shop } = useAppConfig()
  const state = ref<{ open: boolean; label: string; todayIndex: number; minutes: number } | null>(null)

  function compute() {
    const parts = new Intl.DateTimeFormat('fr-FR', {
      timeZone: 'Europe/Paris',
      weekday: 'long',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    }).formatToParts(new Date())
    const get = (t: string) => parts.find((p) => p.type === t)?.value ?? ''
    const weekday = get('weekday').toLowerCase()
    const now = `${get('hour')}:${get('minute')}`
    const minutes = Number(get('hour')) * 60 + Number(get('minute'))
    const todayIndex = shop.hours.findIndex((d) => d.day.toLowerCase() === weekday)
    const today = shop.hours[todayIndex]
    const slot = today?.slots.find(([from, to]) => now >= from! && now < to!)

    if (slot) {
      state.value = { open: true, label: `Ouvert jusqu'à ${slot[1]!.replace(':', 'h')}`, todayIndex, minutes }
      return
    }

    // Prochaine ouverture : plus tard aujourd'hui, sinon le prochain jour ouvert
    const later = today?.slots.find(([from]) => now < from!)
    if (later) {
      state.value = { open: false, label: `Fermé, ouvre à ${later[0]!.replace(':', 'h')}`, todayIndex, minutes }
      return
    }
    for (let k = 1; k <= 7; k++) {
      const d = shop.hours[(todayIndex + k) % 7]
      if (d?.slots.length) {
        const when = k === 1 ? 'demain' : d.day.toLowerCase()
        state.value = { open: false, label: `Fermé, ouvre ${when} à ${d.slots[0]![0]!.replace(':', 'h')}`, todayIndex, minutes }
        return
      }
    }
  }

  let timer: ReturnType<typeof setInterval> | undefined
  onMounted(() => {
    compute()
    timer = setInterval(compute, 60_000)
  })
  onBeforeUnmount(() => clearInterval(timer))

  return state
}

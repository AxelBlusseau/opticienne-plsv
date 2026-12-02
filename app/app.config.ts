export default defineAppConfig({
  shop: {
    name: "L'Opticien.e",
    legalName: "L'OPTICIENNE DU POIRÉ",
    street: '16 Rue de la Chapelle',
    postalCode: '85170',
    city: 'Le Poiré-sur-Vie',
    address: '16 Rue de la Chapelle, 85170 Le Poiré-sur-Vie, France',
    phone: '02 51 31 64 50',
    phoneHref: 'tel:+33251316450',
    email: 'lopticiennedupoire@orange.fr',
    // Position de la fiche Google « L'Opticienne Sarl »
    geo: { latitude: 46.7674701, longitude: -1.5073967 } as { latitude: number; longitude: number } | null,
    // Fiche Google Business Profile (pas de réseaux sociaux)
    sameAs: ['https://maps.google.com/?cid=852978084304105724'] as string[],
    // Fiche Google Maps du magasin (itinéraire, avis, photos)
    mapsUrl: 'https://maps.google.com/?cid=852978084304105724',
    // Opening hours, Monday first. Times in Europe/Paris.
    hours: [
      { day: 'Lundi', short: 'Lun', slots: [] as string[][] },
      { day: 'Mardi', short: 'Mar', slots: [['09:00', '12:30'], ['14:00', '19:00']] },
      { day: 'Mercredi', short: 'Mer', slots: [['09:00', '12:30'], ['14:00', '19:00']] },
      { day: 'Jeudi', short: 'Jeu', slots: [['09:00', '12:30'], ['14:00', '19:00']] },
      { day: 'Vendredi', short: 'Ven', slots: [['09:00', '12:30'], ['14:00', '19:00']] },
      { day: 'Samedi', short: 'Sam', slots: [['09:00', '12:30'], ['14:00', '19:00']] },
      { day: 'Dimanche', short: 'Dim', slots: [] as string[][] },
    ],
  },
  nav: [
    { label: 'Accueil', to: '/' },
    { label: 'Services', to: '/a-propos' },
    {
      label: 'Montures',
      to: '/activite',
      children: [
        { label: 'Homme', to: '/homme' },
        { label: 'Femme', to: '/femme' },
        { label: 'Enfants', to: '/enfants' },
      ],
    },
    { label: 'Contact', to: '/contact' },
  ],
})

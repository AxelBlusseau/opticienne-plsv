<script setup lang="ts">
usePageSeo({
  title: 'Info cookies',
  description:
    "Le site de L'Opticien.e ne dépose aucun cookie ni traceur sur votre appareil.",
  breadcrumb: [{ name: 'Info cookies', path: '/privacy' }],
})
</script>

<template>
  <LegalPage title="Politique de gestion des cookies de L'Opticien.e" version="Version du 02/12/2026">
    <h2>Ce site n'utilise pas de cookies</h2>
    <p>
      L'OPTICIENNE DU POIRÉ, éditeur de ce site, ne dépose aucun cookie ni traceur sur votre appareil, que ce soit pour la mesure
      d'audience, la publicité ou le partage sur les réseaux sociaux. C'est pourquoi aucun bandeau ne vous demande votre consentement.
    </p>
    <p>
      Les polices de caractères et les images sont hébergées avec le site : votre navigation ne déclenche aucun échange avec des services
      tiers. Seul le lien « Voir l'itinéraire » vous redirige, si vous le choisissez, vers Google Maps, qui applique alors sa propre
      politique.
    </p>
    <p>
      Le formulaire de contact ne conserve aucune donnée sur ce site : il prépare un e-mail dans votre messagerie, que vous restez libre
      d'envoyer. L'utilisation de vos données est détaillée sur la page
      <NuxtLink to="/vie-privee">Protection de la vie privée</NuxtLink>.
    </p>

    <h2>Maîtriser votre navigateur</h2>
    <p>
      Il existe des paramétrages sur vos navigateurs pour limiter votre suivi en ligne. La CNIL met à votre disposition,
      <a href="https://www.cnil.fr/fr/cookies-et-autres-traceurs/comment-se-proteger/maitriser-votre-navigateur" rel="noopener">sur son site</a>,
      des informations sur ces sujets.
    </p>
  </LegalPage>
</template>

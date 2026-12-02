<script setup lang="ts">
usePageSeo({
  title: 'Protection de la vie privée',
  description:
    "Politique de protection de la vie privée du site de L'Opticien.e : données collectées, finalités, durée de conservation et vos droits.",
  breadcrumb: [{ name: 'Vie privée', path: '/vie-privee' }],
})
</script>

<template>
  <LegalPage title="Protection de la vie privée - Site de L'Opticien.e" version="Version du 24/02/2025">
    <h2>Politique de protection de la vie privée</h2>
    <p>
      Cette politique de protection de la vie privée vous permet d’en savoir plus sur la collecte de vos données personnelles à partir de ce
      site, et sur leur traitement par L'OPTICIENNE DU POIRÉ, ainsi que sur vos droits.
    </p>
    <p>
      Nous nous réservons le droit de modifier, à tout moment et sans préavis, tout ou partie du contenu de la page vie privée et ce afin de
      vous fournir une information à jour. Les modifications entrent en vigueur à la date de leur mise en ligne sur notre site.
    </p>

    <h2>Identité du responsable du traitement</h2>
    <p>Les données personnelles sont traitées par L'OPTICIENNE DU POIRÉ<br />18 PLACE DU MARCHE 85170 LE POIRE SUR VIE FRANCE</p>

    <h2>Les traitements relatifs à vos données personnelles</h2>
    <h3>Quelles utilisations ?</h3>
    <p>Dans le cadre de votre visite sur notre site, nous sommes amenés à collecter et/ou utiliser des données personnelles vous concernant.</p>
    <p>Vous trouverez ci-dessous une description de ces différentes utilisations (traitements) :</p>
    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th scope="col"><span class="sr-only">Traitement</span></th>
            <th scope="col">Quelles données ?</th>
            <th scope="col">Dans quel but ?</th>
            <th scope="col">Base légale</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">Formulaire de contact ou devis</th>
            <td>
              Nom, e-mail, numéro de téléphone, le cas échéant le contenu de votre message ou autres informations utiles pour la gestion de
              votre demande.
            </td>
            <td>Recevoir votre demande et y apporter une réponse</td>
            <td>Intérêt légitime</td>
          </tr>
          <tr>
            <th scope="row">Communications</th>
            <td>E-mail</td>
            <td>Vous informer sur nos offres et services</td>
            <td>Consentement, sauf si vous êtes client. Intérêt légitime</td>
          </tr>
          <tr>
            <th scope="row">Navigation</th>
            <td>Aucune : ce site ne dépose ni cookie ni traceur.</td>
            <td>
              <NuxtLink to="/privacy">En savoir plus sur les cookies et traceurs.</NuxtLink>
            </td>
            <td>Sans objet</td>
          </tr>
        </tbody>
      </table>
    </div>

    <h3>Quels destinataires ?</h3>
    <p>
      Les données collectées sur notre site sont destinées à L'OPTICIENNE DU POIRÉ et des sous-traitants (prestataires techniques).
    </p>
    <p>
      Vos données sont hébergées dans l'Union européenne, mais des transferts vers les USA et Israël sont possibles. Ces transferts sont
      encadrés dans le respect de la réglementation.
    </p>

    <h3>Pendant combien de temps ?</h3>
    <p>
      Vos données sont conservées pendant la durée nécessaire à la réalisation de l’objectif ayant justifié leur collecte et sont ensuite
      purgées.
    </p>
    <p>Par défaut, les données collectées à l’aide du formulaire sont conservées pour une durée de 3 ans suivant la collecte des données.</p>

    <h2>Quels sont vos droits ?</h2>
    <p>
      Vous disposez de droits d'accès, d'effacement, de rectification, de limitation, d’opposition au traitement de vos données
      personnelles, de retrait de votre consentement et bénéficiez du droit à la portabilité de vos données. Vous pouvez également donner
      des directives à L'OPTICIENNE DU POIRÉ concernant l'utilisation de vos données après votre décès.
    </p>
    <p>
      Vous pouvez exercer ces droits à tout moment auprès de L'OPTICIENNE DU POIRÉ en écrivant à L'OPTICIENNE DU POIRÉ 16 Rue de la
      Chapelle, 85170 Le Poiré-sur-Vie, France.
    </p>
    <p>
      Pour mieux connaître vos droits, vous pouvez également consulter le site de la Commission Nationale de l’Informatique et des Libertés à
      l’adresse <a href="https://www.cnil.fr" rel="noopener">www.cnil.fr</a>.
    </p>
    <p>Vous avez également le droit d'introduire une réclamation à notre encontre auprès de la CNIL.</p>
  </LegalPage>
</template>

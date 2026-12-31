---
title: "Puis-je intégrer Organic Maps dans ma propre appli ? Y a-t-il un SDK ?"
description: "Utilise le SDK Organic Maps dans une appli Android, découvre des exemples de code et renseigne-toi sur les licences et les formules disponibles pour iOS."
updated: "2026-12-31"
taxonomies:
  faq: ["pour-les-développeurs"]
extra:
  order: 20
---

Oui. Le SDK Android te permet d'intégrer les fonctionnalités d'Organic Maps à ton application Android, notamment l'affichage de cartes, la recherche hors ligne, le téléchargement de cartes, les signets et le calcul d'itinéraires. Les [exemples disponibles dans le répertoire organicmaps/sdk-android](https://github.com/organicmaps/sdk-android) montrent comment afficher une carte, télécharger des cartes pour une utilisation hors ligne, effectuer une recherche, planifier un itinéraire et naviguer.

Suis le [guide d'intégration du SDK Android](https://github.com/organicmaps/organicmaps/blob/master/android/sdk/README.md) pour la configuration et les détails sur les API. Le SDK est encore en cours de développement, alors vérifie s'il y a eu des changements au niveau des API quand tu le mets à jour. Un SDK iOS est prévu. En attendant, les applications iOS peuvent utiliser l'[API externe](@/faq/developers/external-api/index.fr.md) pour ouvrir Organic Maps et échanger des informations.

## Puis-je réutiliser le code source d'Organic Maps ? {#license}

Le code source du projet est distribué sous licence Apache 2.0. Consulte la [licence](https://github.com/organicmaps/organicmaps/blob/master/LICENSE) du dépôt ainsi que les mentions relatives aux composants inclus. La licence du code source est distincte des licences applicables aux données cartographiques et aux autres ressources.

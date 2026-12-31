---
title: "Pourquoi ma position n'apparaît-elle pas ou est-elle inexacte dans Organic Maps ?"
description: "Découvre ce qu'il faut vérifier si Organic Maps ne parvient pas à localiser ta position GPS ou s'il l'affiche de manière imprécise, et ce que signifient le cercle et la flèche sur la carte."
updated: "2026-12-31"
slug: "lapplication-narrive-pas-à-déterminer-ma-position"
aliases:
  - "/fr/faq/map/can-not-find-position/"
taxonomies:
  faq: ["position-et-boussole"]
extra:
  order: 10
---

Active les services de localisation sur ton appareil et autorise Organic Maps à utiliser ta position exacte. Sors à l'extérieur, là où tu as une vue dégagée sur le ciel, et attends que ton appareil capte un signal satellite. Les bâtiments et le relief peuvent bloquer le signal. Une connexion Internet peut aider ton appareil à se localiser plus rapidement, mais le GPS fonctionne sans données mobiles.

Vérifie si une autre appli de cartographie sur ton appareil rencontre le même problème. Certaines tablettes ne sont pas équipées d'un récepteur satellite, alors vérifie les caractéristiques techniques de ton modèle. Découvre [ce que signifient le cercle et la flèche autour de ta position](@/faq/map/can-not-find-position/index.fr.md#accuracy-circle).

## Paramètres de localisation Android {#android-location-settings}

Dans les autorisations de l'application de ton appareil, autorise Organic Maps à utiliser ta position et active **la Position précise** si cette option est disponible. Sur Android 12 ou une version plus récente, tu trouveras généralement les paramètres de précision de l'appareil sous **Paramètres → Localisation → Services de localisation → Précision de la localisation**. Sous Android 9 à 11, regarde dans **Localisation → Avancé → Précision de la localisation**. Sur les versions plus anciennes, cherche **Haute précision** dans **Mode de localisation**. Les noms des menus varient selon les fabricants.

Si ta position ne se met plus à jour, commence par mettre à jour Organic Maps. La mise à jour de décembre 2026 a amélioré la récupération du signal GPS lorsque le service de localisation de Google cesse de répondre. Si le problème persiste, ouvre **Paramètres → Vie privée** dans l’appli. Si **Services de localisation de Google Play** sont activés, essaie de les désactiver. Réactive-les si la précision se détériore. Dans la version F-Droid, cette option est désactivée par défaut et peut apparaître même si ton appareil ne dispose d'aucun service compatible.

Si le problème ne se produit que lorsque l'écran est éteint, vérifie [les paramètres d'enregistrement en arrière-plan et les restrictions de localisation](@/faq/bookmarks/android-track-recording/index.fr.md). S'il se produit également lorsque l'appli est ouverte, [signale le problème](@/faq/app/report-a-bug/index.fr.md) en précisant le modèle de ton appareil, tes paramètres et ce que tu as constaté.

## Paramètres de localisation de l'iPhone et de l'iPad {#iphone-and-ipad-location-settings}

Ouvre **Réglages → Confidentialité et sécurité → Services de localisation → Organic Maps**. Active l'accès à la localisation et **la localisation précise**. Seuls les modèles d'iPad « Wi-Fi + Cellulaire » sont équipés d'un GPS intégré.

## Que signifie le cercle autour de ma position ? Pourquoi est-ce que je vois un point au lieu d'une flèche ? {#accuracy-circle}

Le cercle indique avec quelle précision ton appareil peut estimer ta position. Plus le cercle est grand, moins la précision est bonne. Ta position réelle peut tout de même se situer en dehors du cercle.

Un point sans flèche peut signifier que ton appareil connaît sa position, mais qu'il ne sait pas dans quelle direction il est orienté. Le simple fait qu'il y ait un point ne veut pas dire que la position est imprécise. Certains appareils, notamment certaines tablettes, ne sont pas équipés de boussole.

Si ta position est correcte mais que la flèche pointe dans la mauvaise direction, consulte la section [Dépannage de la boussole](@/faq/location/compass-and-orientation/index.fr.md).

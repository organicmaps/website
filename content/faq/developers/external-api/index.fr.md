---
title: "Est-ce qu'une autre appli peut ouvrir Organic Maps pour afficher des lieux ou tracer un itinéraire ?"
description: "Utilise les liens profonds et l'API externe pour afficher des lieux, effectuer une recherche ou planifier un itinéraire dans Organic Maps depuis une autre appli Android ou iOS."
updated: "2026-12-31"
taxonomies:
  faq: ["pour-les-développeurs"]
extra:
  order: 10
---

Oui. Une autre appli peut utiliser l'API externe pour ouvrir Organic Maps et afficher un ou plusieurs lieux, lancer une recherche ou planifier un itinéraire. Par exemple, une appli de voyage peut afficher sur la carte des étapes recommandées. Sur Android, une appli peut te demander de sélectionner un point sur la carte. L'appli reçoit alors les coordonnées.

Essaie l'[API interactive et les exemples de liens profonds sur omaps.app/api](https://omaps.app/api). Tu trouveras du code d'intégration et des exemples d'applications dans [organicmaps/api-iOS](https://github.com/organicmaps/api-ios) pour Swift et Objective-C, et [dans organicmaps/api-Android](https://github.com/organicmaps/api-android) pour Java et Kotlin. Ces API ouvrent l'application Organic Maps déjà installée. Pour intégrer des cartes dans une application Android, utilise le [SDK](@/faq/developers/sdk/index.fr.md).

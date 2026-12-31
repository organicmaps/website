---
title: "Puc incrustar Organic Maps a la meva pròpia aplicació? Hi ha un SDK?"
description: "Utilitza l’SDK d’Organic Maps en una aplicació Android, explora el codi de mostra i obtén informació sobre les llicències i els plans per a iOS."
updated: "2026-12-31"
taxonomies:
  faq: ["per-a-desenvolupadors"]
extra:
  order: 20
---

Sí. L’SDK d’Android et permet afegir funcions d’Organic Maps a la teva aplicació Android, com ara la visualització de mapes, la cerca sense connexió, les baixades de mapes, els marcadors i l'encaminament. Els [exemples d'organicmaps/sdk-android](https://github.com/organicmaps/sdk-android) mostren com mostrar un mapa, descarregar mapes per utilitzar-los sense connexió, cercar, planificar una ruta i navegar.

Segueix la [guia d’integració de l’SDK d’Android](https://github.com/organicmaps/organicmaps/blob/master/android/sdk/README.md) per a la configuració i els detalls de l’API. L’SDK encara està evolucionant, així que comprova si hi ha canvis a l’API quan l’actualitzis. Hi ha previst un SDK per a iOS. Mentrestant, les aplicacions iOS poden utilitzar l’[API externa](@/faq/developers/external-api/index.ca.md) per obrir Organic Maps i intercanviar informació.

## Puc reutilitzar el codi font d’Organic Maps? {#license}

El propi codi font del projecte es distribueix sota la llicència Apache 2.0. Consulta la [llicència](https://github.com/organicmaps/organicmaps/blob/master/LICENSE) del dipòsit i els avisos dels components inclosos. La llicència del codi font és independent de les llicències per a dades de mapes i altres actius.

---
title: "Com instal·lo i utilitzo Organic Maps a Linux amb Flatpak?"
description: "Instal·la Organic Maps amb Flatpak a Linux, baixa mapes sense connexió, planifica rutes i gestiona els marcadors mitjançant els controls de l'escriptori."
updated: "2026-12-31"
slug: "com-puc-utilitzar-la-versió-flatpak-de-laplicació"
aliases:
  - "/ca/faq/linux/how-to-use-flatpak/"
taxonomies:
  faq: ["linux"]
extra:
  order: 10
---

Amb Flatpak i Flathub configurats, executa `flatpak install flathub app.organicmaps.desktop`. Inicia Organic Maps des del menú d'aplicacions.

Amplia el mapa amb la roda de desplaçament o la barra d'eines i descarrega el mapa de cada regió que necessites. També pots fer clic a **Baixa mapes** a la barra d'eines. Un cop descarregats, els mapes funcionen sense connexió.

Passa el cursor per sobre d'un botó per veure què fa. Les versions recents per a Linux utilitzen GeoClue per trobar la teva posició. Si el teu escriptori admet aquesta funció i vols veure la teva posició al mapa, permet l'accés a la ubicació quan se’t demani.

Per previsualitzar una ruta, tria **Sortida** al menú de punt de ruta, després mantén premuda la tecla Maj i fes clic amb el botó esquerre al teu punt de partida al mapa. Tria **Destinació** (que es mostra com a «Finish point» a la captura de pantalla) i fes clic al punt final amb la tecla Maj. Per navegar des de la teva posició actual, comença amb una ruta buida i defineix només la destinació. Quan l'aplicació conegui la teva posició i la ruta estigui preparada, fes clic a **Seguir la ruta**.

![Menú de punt de ruta que mostra el punt d'inici, el punt intermedi i el punt d'arribada](nav_points.png)

Fes clic a **Esborra la ruta** per eliminar la ruta i els seus punts.

![Botó Esborra la ruta a la barra d'eines](clear_route.png)

Per cercar un lloc, fes clic a la lupa i introdueix un nom o una adreça.

Per desar un marcador, mantén premuda la tecla Alt i fes clic amb el botó dret a un lloc. Fes clic a l'estrella de la barra d'eines per veure els teus marcadors i traces.

![Botó estrella per mostrar marcadors i traces](view_bookmarks.png)

L'aplicació d'escriptori està en versió beta. Els seus controls i funcions difereixen dels de les aplicacions mòbils. Agraïm la teva ajuda per millorar la interfície de Linux.

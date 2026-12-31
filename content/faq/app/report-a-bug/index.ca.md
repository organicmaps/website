---
title: "Com puc informar d'un error o enviar registres?"
description: "Obtén informació sobre què incloure en un informe d’error d’Organic Maps, com enviar registres i quines ordres de cerca et poden ajudar a solucionar problemes."
updated: "2026-12-31"
taxonomies:
  faq: ["app"]
extra:
  order: 80
---

Obre **Paràmetres → Ajuda** a Android o toca el primer botó de la barra d'eines inferior a iOS. Tria **Informa d’un error**. També pots enviar un correu electrònic a [support@organicmaps.app](mailto:support@organicmaps.app) o cercar [incidències a GitHub](https://github.com/organicmaps/organicmaps/issues) i obrir una incidència nova si encara ningú no ha informat del problema.

Inclou el model del dispositiu, la versió del sistema operatiu i la versió de l'aplicació. Descriu què vas fer, què esperaves i què va passar. Per a problemes de mapa o d'itinerari, inclou les coordenades, la data de les dades del mapa, el teu mode de viatge i qualsevol configuració rellevant. Les captures de pantalla o una gravació de pantalla breu poden ajudar. Si un fitxer no s'importa, inclou una petita mostra sense dades personals.

Si necessites enviar registres, activa el registre de diagnòstic a la configuració d’Organic Maps a Android o iOS i reprodueix el problema. Revisa l'informe abans d'enviar-lo des de l'aplicació. Els fitxers de diagnòstic i les captures de pantalla poden contenir la teva ubicació o altres dades personals. Després, desactiva el registre. Si l'aplicació es va bloquejar a iOS, cerca un informe d’error d’Organic Maps coincident a la secció de dades d’anàlisi del dispositiu.

## Hi ha ordres de cerca especials per resoldre problemes? {#debug-commands}

Sí. Per exemple, introdueix `?edits` per comprovar l'estat de les teves edicions locals d’OpenStreetMap. Algunes ordres canvien com apareix el mapa o com l'aplicació registra la informació de diagnòstic. Utilitza-les només quan intentis resoldre un problema específic. Alguns canvis poden persistir després de reiniciar l'aplicació.

Busca l'ordre a la [llista actual d'ordres de depuració](https://github.com/organicmaps/organicmaps/blob/master/docs/DEBUG_COMMANDS.md) o segueix les instruccions que has rebut per al teu problema.

Per a problemes habituals, comença amb les guies sobre [errors d'aplicacions](@/faq/app/crash/index.ca.md), [problemes de GPS](@/faq/map/can-not-find-position/index.ca.md), [descàrregues de mapes](@/faq/map/cant-download-maps/index.ca.md) o [rutes inesperades](@/faq/navigation/routing-problems/index.ca.md).

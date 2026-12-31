---
title: "Perqué ma posicion es absenta o imprecisa dins Organic Maps ?"
description: "Apren de qué verificar se Organic Maps tròba pas ta posicion GPS o l’aficha d’un biais imprecís e descobrís çò que significan lo cercle e la flècha sus la mapa."
updated: "2026-12-31"
slug: "laplicacion-pòt-pas-trobar-ma-posicion-sus-la-mapa"
aliases:
  - "/oc/faq/map/can-not-find-position/"
taxonomies:
  faq: ["posicion-e-bossòla"]
extra:
  order: 10
---

Activa los servicis de localizacion de ton aparelh e autoriza Organic Maps a utilizar ta posicion precisa. Sòrt defòra ont pòdes veire lo cèl plan degajat e espèra que ton aparelh capte un senhal satellit. Los bastiments e lo relèu pòdon blocar lo senhal. Una connexion a Internet pòt ajudar ton aparelh a determinar sa posicion mai lèu, mas lo GPS fonciona sens donadas mobilas.

Verifica s’una autra aplicacion de mapas sus ton aparelh a lo meteis problèma. D’unas tauletas an pas de receptor satellit. Verifica las caracteristicas de ton modèl. Descobrís [çò que significan lo cercle e la flècha a l’entorn de ta posicion](@/faq/map/can-not-find-position/index.oc.md#accuracy-circle).

## Paramètres de localizacion d’Android {#android-location-settings}

Dins las autorizacions de las aplicacions de ton aparelh, autoriza Organic Maps a utilizar ta posicion e activa **Posicion precisa** se l’opcion es disponibla. Sus Android 12 o una version ulteriora, trobaràs generalament los paramètres de precision de l’aparelh dins **Paramètres → Localizacion → Servicis de localizacion → Precision de la localizacion**. Sus Android 9–11, cèrca dins **Localizacion → Paramètres avançats → Precision de la localizacion**. Sus las versions mai ancianas, cèrca **Nauta precision** dins **Mòde de localizacion**. Los noms dels menús vàrian segon lo fabricant.

Se ta posicion s’actualiza pas pus, met d’en primièr Organic Maps a jorn. La version de decembre de 2026 melhorèt la represa del GPS quand lo servici de localizacion de Google respond pas pus. Se lo problèma persistís, dobrís **Paramètres → Confidencialitat** dins l’aplicacion. Se l’opcion **Servicis de localizacion de Google Play** es activada, ensaja de la desactivar. Torna-la activar se la precision demesís. Dins la version de F-Droid, aquela opcion es desactivada per defaut e se pòt afichar quitament se ton aparelh a pas cap de servici compatible.

Se lo problèma arriba sonque quand l’ecran es atudat, verifica [l’enregistrament en rèireplan e las restriccions de localizacion](@/faq/bookmarks/android-track-recording/index.oc.md). S’arriba tanben quand l’aplicacion es dobèrta, [senhala lo problèma](@/faq/app/report-a-bug/index.oc.md) en precisant lo modèl de ton aparelh, tos paramètres e çò qu’as observat.

## Paramètres de localizacion de l’iPhone e de l’iPad {#iphone-and-ipad-location-settings}

Dobrís **Paramètres → Confidencialitat e seguretat → Servicis de localizacion → Organic Maps**. Activa l’accès a ta posicion e l’opcion **Posicion precisa**. Sols los modèls d’iPad Wi-Fi + Cellular an un GPS integrat.

## De qué significa lo cercle a l’entorn de ma posicion ? Perqué vesi un punt en plaça d’una flècha ? {#accuracy-circle}

Lo cercle indica amb quina precision ton aparelh pòt estimar ta posicion. Coma mai lo cercle es grand, mens la posicion es precisa. Ta posicion vertadièra se pòt trobar en defòra del cercle.

Un punt sens flècha pòt voler dire que ton aparelh coneis sa posicion mas sap pas dins quin sens es orientat. Un punt tot sol significa pas que la posicion es imprecisa. D’unes aparelhs, entre eles d’unas tauletas, an pas de bossòla.

Se ta posicion es corrècta mas que la flècha punta del marrit costat, consulta [lo guida de resolucion dels problèmas de bossòla](@/faq/location/compass-and-orientation/index.oc.md).

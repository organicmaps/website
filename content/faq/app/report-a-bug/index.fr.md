---
title: "Comment signaler un bug ou envoyer des fichiers journaux ?"
description: "Découvre ce qu'il faut inclure dans un rapport de bug sur Organic Maps, comment envoyer des journaux et quelles commandes de recherche peuvent t'aider à résoudre tes problèmes."
updated: "2026-12-31"
taxonomies:
  faq: ["application"]
extra:
  order: 80
---

Sur Android, ouvre **Paramètres → Aide**; sur iOS, appuie sur le premier bouton de la barre d'outils du bas. Choisis **Signaler un bug**. Tu peux aussi envoyer un e-mail à [support@organicmaps.app](mailto:support@organicmaps.app) ou rechercher [des tickets sur GitHub](https://github.com/organicmaps/organicmaps/issues) et en créer un nouveau si personne n'a encore signalé le problème.

Indique le modèle de ton appareil, la version de ton système d'exploitation et celle de l'application. Décris ce que tu as fait, ce à quoi tu t'attendais et ce qui s'est passé. Pour les problèmes liés à la carte ou à l'itinéraire, précise les coordonnées, la date de mise à jour de tes données cartographiques, ton mode de transport et tous les paramètres pertinents. Des captures d'écran ou un court enregistrement d'écran peuvent être utiles. Si un fichier ne s'importe pas, joins un petit extrait ne contenant pas de données personnelles.

Si tu dois envoyer des journaux, active la journalisation dans les paramètres d'Organic Maps sur Android ou iOS, puis reproduis le problème. Vérifie le rapport avant de l'envoyer depuis l'appli. Les fichiers de diagnostic et les captures d'écran peuvent contenir ta position ou d'autres informations personnelles. Désactive ensuite la journalisation. Si l'appli a subi un plantage sur iOS, cherche un rapport d'erreur Organic Maps correspondant dans les paramètres « Données analytiques » de ton appareil.

## Y a-t-il des commandes de recherche spéciales pour le dépannage ? {#debug-commands}

Oui. Par exemple, tape `?edits` pour vérifier l'état de tes modifications OpenStreetMap locales. Certaines commandes modifient l'affichage de la carte ou la façon dont l'appli enregistre les informations de diagnostic. Ne les utilise que pour résoudre un problème spécifique. Certaines modifications peuvent persister après le redémarrage de l'appli.

Recherche cette commande dans la [liste actuelle des commandes de débogage](https://github.com/organicmaps/organicmaps/blob/master/docs/DEBUG_COMMANDS.md) ou suis les instructions que tu as reçues pour résoudre ton problème.

Pour les problèmes courants, commence par consulter les guides sur [les plantages de l'appli](@/faq/app/crash/index.fr.md), [les problèmes de GPS](@/faq/map/can-not-find-position/index.fr.md), [les téléchargements de cartes](@/faq/map/cant-download-maps/index.fr.md) ou [les itinéraires inattendus](@/faq/navigation/routing-problems/index.fr.md).

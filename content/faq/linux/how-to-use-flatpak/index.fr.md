---
title: "Comment installer et utiliser Organic Maps sous Linux avec Flatpak ?"
description: "Installe Organic Maps avec Flatpak sous Linux, télécharge des cartes hors ligne, planifie des itinéraires et gère tes signets grâce aux commandes du bureau."
updated: "2026-12-31"
slug: "comment-utiliser-la-version-flatpak-de-lapplication"
aliases:
  - "/fr/faq/linux/how-to-use-flatpak/"
taxonomies:
  faq: ["linux"]
extra:
  order: 10
---

Une fois Flatpak et Flathub installés, passe à l'étape `flatpak install flathub app.organicmaps.desktop`. Lance Organic Maps depuis le menu des applications.

Zoome à l'aide de la molette de défilement ou de la barre d'outils, puis télécharge la carte de chaque région qui t'intéresse. Tu peux aussi cliquer sur **Télécharger des cartes** dans la barre d'outils. Une fois téléchargées, les cartes fonctionnent hors ligne.

Passe la souris sur un bouton pour voir à quoi il sert. Les versions récentes de Linux utilisent GeoClue pour déterminer ta position. Si ton bureau prend en charge cette fonctionnalité et que tu veux voir ta position sur la carte, autorise l'accès à ta localisation quand on te le demande.

Pour prévisualiser un itinéraire, choisis **Départ** dans le menu des points d'itinéraire, puis maintiens la touche Maj enfoncée et clique avec le bouton gauche sur ton point de départ sur la carte. Choisis **Point d'arrivée** (indiquée comme « Finish point » sur la capture d'écran) et clique sur le point d'arrivée tout en maintenant la touche Maj enfoncée. Pour te guider depuis ta position actuelle, commence par un itinéraire vide et définis uniquement la destination. Une fois que l'appli connaît ta position et que l'itinéraire est prêt, clique sur **Suivre l'itinéraire**.

![Menu des points d'itinéraire affichant le point de départ, le point intermédiaire et le point d'arrivée](nav_points.png)

Clique sur **Effacer l'itinéraire** pour supprimer l'itinéraire et ses étapes.

![Bouton « Effacer l'itinéraire » dans la barre d'outils](clear_route.png)

Pour rechercher un lieu, clique sur la loupe et saisis un nom ou une adresse.

Pour enregistrer un signet, maintiens la touche Alt enfoncée et clique avec le bouton droit de la souris à l'endroit souhaité. Clique sur l'étoile dans la barre d'outils pour afficher tes signets et tes traces.

![Bouton en forme d'étoile pour afficher les signets et les traces](view_bookmarks.png)

L'application de bureau est en version bêta. Ses commandes et ses fonctionnalités diffèrent de celles des applications mobiles. On compte sur toi pour nous aider à améliorer l'interface Linux.

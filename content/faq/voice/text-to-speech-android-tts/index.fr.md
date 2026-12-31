---
title: "Comment configurer la synthèse vocale hors ligne sur Android ?"
description: "Choisis un moteur de synthèse vocale sur Android, télécharge une voix et teste-la hors ligne dans Organic Maps."
updated: "2026-12-31"
slug: "synthèse-vocale-tts-sur-android"
aliases:
  - "/fr/faq/voice/text-to-speech-android-tts/"
  - "/fr/faq/voice/synth%C3%A8se-vocale-tts-sur-android/"
taxonomies:
  faq: ["instructions-vocales"]
extra:
  order: 20
---

<span id="summary"></span><span id="sommaire"></span><span id="instructions"></span>Ouvre les paramètres Android et recherche **Synthèse vocale**. Choisis un moteur de synthèse vocale installé, télécharge une voix dans ta langue et écoute un extrait. Dans Organic Maps, sélectionne la même langue pour le guidage vocal et teste la voix. Si la nouvelle voix ne fonctionne pas après avoir changé de moteur système, redémarre Organic Maps.

<details id="screenshots">
<summary><span id="captures-d-ecran"></span>Exemples de paramètres Android</summary>

Ces captures d'écran montrent l’option **Accessibilité → Synthèse vocale** sur un appareil Android. Les noms et l'emplacement des menus varient selon la version d'Android et le fabricant. Le plus simple pour trouver ce paramètre, c'est généralement de rechercher **Synthèse vocale**.

| Paramètres Android | Paramètres d'accessibilité |
| --- | --- |
| ![Paramètres Android avec la section « Accessibilité » mise en avant](tts_config_1.png) | ![Paramètres d'accessibilité : la fonction de synthèse vocale est mise en évidence](tts_config_2.png) |

</details>

## Quels moteurs de synthèse vocale prennent en charge ma langue ? {#engines}

Les moteurs de synthèse vocale et les packs linguistiques hors ligne disponibles varient selon les appareils. Tu peux essayer Google Speech Services, le moteur du fabricant de ton appareil ou un moteur open source comme [RHVoice](https://rhvoice.org/). RHVoice est disponible sur [Google Play](https://play.google.com/store/apps/details?id=com.github.olga_yakovleva.rhvoice.android) et [F-Droid](https://f-droid.org/en/packages/com.github.olga_yakovleva.rhvoice.android/). [Ouvre RHVoice et télécharge une voix](https://rhvoice.org/installation/) avant de la sélectionner comme moteur système.

Utilise le tableau ci-dessous pour trouver les moteurs adaptés à ta langue. Avant d'en installer un, vérifie la liste actuelle des voix disponibles et assure-toi qu'elles fonctionnent hors ligne. La prise en charge varie selon l'appareil et la version. Certaines entrées décrivent des fonctionnalités prévues pour une prochaine version.

<details>
<summary>Comparer les moteurs de synthèse vocale par langue</summary>

{{ <tts_table lang /> }}

</details>

## Comment tester la fonction vocale hors ligne ? {#testing}

<span id="tests"></span>Avant ton départ, déconnecte-toi d’Internet. Dans Organic Maps, ouvre **Paramètres → Instructions vocales** et active les instructions vocales. Choisis une langue que tu as téléchargée, vérifie le curseur de volume, puis appuie sur **Teste les instructions vocales (TTS, Text-To-Speech)**. Si le test n'apparaît pas ou si tu n'entends rien, essaie de lire un extrait dans les paramètres Android. Vérifie la voix téléchargée, le volume des médias et la connexion Bluetooth. Si tu n'entends toujours pas les instructions ou si elles s'arrêtent lorsque l'écran est éteint, [effectue un dépannage des instructions vocales](@/faq/voice/cant-hear-instructions/index.fr.md).

<details>
<summary>Exemple d’écran de test vocal dans Organic Maps</summary>

La capture d'écran montre le bouton permettant de tester les instructions vocales. Il se peut qu'il ait un aspect différent dans ta version de l'appli.

![Paramètres d'Organic Maps avec l'option « Tester les instructions vocales » mise en évidence](tts_test.png)

</details>

## Que faire si l’appli « Paramètres » plante quand j'ouvre la fonction « Synthèse vocale » sur LineageOS ? {#workarounds}

<span id="solutions-alternatives"></span>Un utilisateur de LineageOS 18.1 qui n'avait qu'un seul moteur de synthèse vocale installé [a signalé que l'application Paramètres avait un plantage lorsqu'il ouvrait la section Synthèse vocale](https://gitlab.com/LineageOS/issues/android/-/issues/3678). Si ça t'arrive avec RHVoice, essaie de suivre les étapes suivantes.

1. Installe un deuxième moteur, comme [eSpeak](https://f-droid.org/en/packages/com.reecedunn.espeak/), en plus de RHVoice.
2. Rouvre la fenêtre **Sortie de synthèse vocale**, choisis eSpeak comme moteur par défaut, puis lance la lecture d'un extrait.
3. Ouvre RHVoice, télécharge et teste une voix pour ta langue, puis choisis RHVoice comme moteur système par défaut.
4. Teste à nouveau la fonction vocale dans les paramètres Android et dans Organic Maps.

Cette solution de contournement a aidé certains utilisateurs, mais elle ne résoudra pas tous les problèmes liés à la synthèse vocale. Si l'application « Paramètres » subit toujours une plante, précise le modèle de ton appareil et la version du système quand tu signales le problème à LineageOS. Si l'extrait audio est lu dans les paramètres Android mais qu'Organic Maps reste silencieux, [vérifie les paramètres de guidage vocal](@/faq/voice/cant-hear-instructions/index.fr.md).

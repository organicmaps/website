---
title: "Cossí configurar la sintèsi vocala fòra linha sus Android ?"
description: "Causís un motor de sintèsi vocala sus Android, telecarga una votz e tèsta-la fòra linha dins Organic Maps."
updated: "2026-12-31"
slug: "text-a-la-parla-sus-android"
aliases:
  - "/oc/faq/voice/text-to-speech-android-tts/"
taxonomies:
  faq: ["instruccions-de-votz"]
extra:
  order: 20
---

<span id="summary"></span><span id="resumit"></span><span id="instructions"></span><span id="instruccions"></span>Dobrís los paramètres d’Android e cèrca **Sintèsi vocala**. Causís un motor de sintèsi vocala installat, telecarga una votz per ta lenga e escota un escapolon. Dins Organic Maps, selecciona la meteissa lenga per las instruccions de votz e tèsta la votz. Se la votz novèla fonciona pas après lo cambiament de motor del sistèma, torna aviar Organic Maps.

<details id="screenshots">
<summary><span id="capturas-d-ecran"></span>Exemples d’ecrans dels paramètres d’Android</summary>

Aquelas capturas d’ecran mòstran **Accessibilitat → Sortida de la sintèsi vocala** sus un aparelh Android. Los noms e los emplaçaments dels menús vàrian segon la version d’Android e lo fabricant. Per trobar lo paramètre, lo mai simple es generalament de cercar **Sintèsi vocala**.

| Paramètres d’Android | Paramètres d’accessibilitat |
| --- | --- |
| ![Paramètres d’Android amb l’opcion Accessibilitat mesa en evidéncia](tts_config_1.png) | ![Paramètres d’accessibilitat amb l’opcion Sortida de la sintèsi vocala mesa en evidéncia](tts_config_2.png) |

</details>

## Quins motors de sintèsi vocala prenon en carga ma lenga ? {#engines}

Los motors de sintèsi vocala e los paquets de lengas fòra linha disponibles vàrian segon l’aparelh. Pòdes ensajar Google Speech Services, lo motor del fabricant de ton aparelh o un motor liure coma [RHVoice](https://rhvoice.org/). RHVoice es disponible sus [Google Play](https://play.google.com/store/apps/details?id=com.github.olga_yakovleva.rhvoice.android) e [F-Droid](https://f-droid.org/en/packages/com.github.olga_yakovleva.rhvoice.android/). [Dobrís RHVoice e telecarga una votz](https://rhvoice.org/installation/) abans de lo causir coma motor del sistèma.

Utiliza lo tablèu çai jos per trobar de motors per ta lenga. Abans de n’installar un, verifica la lista actuala de sas votzes e se foncionan fòra linha. La compatibilitat varia segon l’aparelh e la version. D’unas entradas descrivon de foncionalitats previstas per una version a venir.

<details>
<summary>Comparar los motors de sintèsi vocala per lenga</summary>

{{ <tts_table lang /> }}

</details>

## Cossí testar la votz fòra linha ? {#testing}

<span id="testatge"></span>Abans del viatge, desconnècta-te d’Internet. Dins Organic Maps, dobrís **Paramètres → Instruccions de votz** e activa las instruccions de votz. Causís una lenga qu’as telecargada, verifica lo cursor del volum e toca **Testar las instruccions de votz (TTS, sintèsi vocala)**. Se lo tèst manca o s’ausisses pas res, ensaja d’escotar un escapolon dins los paramètres d’Android. Verifica la votz telecargada, lo volum dels mèdias e la connexion Bluetooth. S’ausisses encara pas las instruccions o se s’arrèstan quand l’ecran es atudat, [consulta las solucions pels problèmas d’instruccions de votz](@/faq/voice/cant-hear-instructions/index.oc.md).

<details>
<summary>Exemple d’ecran de tèst de la votz dins Organic Maps</summary>

La captura d’ecran mòstra lo boton per testar las instruccions de votz. Pòt aver un autre aspècte dins ta version de l’aplicacion.

![Paramètres d’Organic Maps amb lo tèst de las instruccions de votz mes en evidéncia](tts_test.png)

</details>

## De qué far se los paramètres se plantan quand dobrissi la sintèsi vocala sus LineageOS ? {#workarounds}

<span id="solucions-de-contornament"></span>Un utilizaire de LineageOS 18.1 qu’aviá installat un sol motor de sintèsi vocala [senhalèt un plantatge dels paramètres a la dobertura de la sortida de la sintèsi vocala](https://gitlab.com/LineageOS/issues/android/-/issues/3678). S’aquò t’arriba amb RHVoice, ensaja las etapas seguentas.

1. Installa un segond motor, per exemple [eSpeak](https://f-droid.org/en/packages/com.reecedunn.espeak/), al costat de RHVoice.
2. Torna dobrir **Sortida de la sintèsi vocala**, causís eSpeak coma motor preferit e escota un escapolon.
3. Dobrís RHVoice, telecarga e tèsta una votz per ta lenga, puèi causís RHVoice coma motor preferit del sistèma.
4. Torna testar la sintèsi vocala dins los paramètres d’Android e dins Organic Maps.

Aquela solucion de contornament a ajudat d’unes utilizaires, mas resòl pas totes los problèmas de sintèsi vocala. Se los paramètres se plantan encara, indica lo modèl de ton aparelh e la version del sistèma quand senhalas lo problèma a LineageOS. S’ausisses l’escapolon dins los paramètres d’Android mas qu’Organic Maps demòra mut, [verifica los paramètres de guidatge vocal](@/faq/voice/cant-hear-instructions/index.oc.md).

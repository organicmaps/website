---
title: "Com puc configurar la síntesi de veu sense connexió a Android?"
description: "Tria un motor de síntesi de veu a Android, baixa una veu i prova-la sense connexió a Organic Maps."
updated: "2026-12-31"
slug: "text-a-veu-a-android"
aliases:
  - "/ca/faq/voice/text-to-speech-android-tts/"
taxonomies:
  faq: ["voice-directions"]
extra:
  order: 20
---

<span id="summary"></span><span id="resum"></span><span id="instructions"></span><span id="instruccions"></span>Obre la configuració d’Android i busca **Síntesi de veu**. Tria un motor de veu instal·lat, descarrega una veu per a la teva llengua i reprodueix una mostra. A Organic Maps, selecciona la mateixa llengua per a les indicacions de veu i prova la veu. Si la nova veu no funciona després de canviar el motor del sistema, reinicia Organic Maps.

<details id="screenshots">
<summary><span id="captures-de-pantalla"></span>Pantalles d'exemple de la configuració d’Android</summary>

Aquestes captures de pantalla mostren **Accessibilitat → Sortida de síntesi de veu** en un dispositiu Android. Els noms i les ubicacions dels menús varien segons la versió d’Android i el fabricant. La manera més fàcil de trobar la configuració sol ser buscar **Síntesi de veu**.

| Configuració d’Android | Configuració d'accessibilitat |
| --- | --- |
| ![Configuració d’Android amb Accessibilitat ressaltada](tts_config_1.png) | ![Configuració d'accessibilitat amb Sortida de síntesi de veu ressaltada](tts_config_2.png) |

</details>

## Quins motors de veu admeten la meva llengua? {#engines}

Els motors de veu disponibles i els paquets de llengua sense connexió varien segons el dispositiu. Pots provar els Serveis de veu de Google, el motor del fabricant del teu dispositiu o un motor de codi obert com [RHVoice](https://rhvoice.org/). RHVoice està disponible a [Google Play](https://play.google.com/store/apps/details?id=com.github.olga_yakovleva.rhvoice.android) i [F-Droid](https://f-droid.org/en/packages/com.github.olga_yakovleva.rhvoice.android/). [Obre RHVoice i descarrega una veu](https://rhvoice.org/installation/) abans de seleccionar RHVoice com a motor del sistema.

Utilitza la taula de més avall per trobar motors per a la teva llengua. Abans d'instal·lar-ne un, comprova la seva llista actual de veus i si funcionen sense connexió. La compatibilitat varia segons el dispositiu i la versió. Algunes entrades descriuen funcions previstes per a una futura versió.

<details>
<summary>Compara motors de veu per llengua</summary>

{{ <tts_table lang /> }}

</details>

## Com puc provar la veu sense connexió? {#testing}

<span id="prova"></span>Abans del teu viatge, desconnecta't d'Internet. A Organic Maps, obre **Paràmetres → Instruccions de veu** i activa les instruccions de veu. Tria una llengua que hagis descarregat, comprova el control de volum i toca **Prova les indicacions de veu (TTS, Text-To-Speech)**. Si la prova no apareix o no sents res, intenta reproduir una mostra a la configuració d’Android. Comprova la veu descarregada, el volum multimèdia i la connexió Bluetooth. Si encara no sents les indicacions o s'aturen quan la pantalla s'apaga, [resol els problemes de les indicacions de veu](@/faq/voice/cant-hear-instructions/index.ca.md).

<details>
<summary>Pantalla d'exemple de la prova de veu d’Organic Maps</summary>

La captura de pantalla mostra el botó per provar les indicacions de veu. Pot tenir un aspecte diferent a la teva versió de l'aplicació.

![Configuració d’Organic Maps amb les Instruccions de veu de prova ressaltades](tts_test.png)

</details>

## Què passa si la Configuració es bloqueja quan obro Síntesi de veu a LineageOS? {#workarounds}

<span id="solucions-alternatives"></span>Un usuari de LineageOS 18.1 amb només un motor de síntesi de veu instal·lat [va informar que la Configuració es bloquejava quan obria la Sortida de síntesi de veu](https://gitlab.com/LineageOS/issues/android/-/issues/3678). Si això passa amb RHVoice, prova els passos següents.

1. Instal·la un segon motor, com [eSpeak](https://f-droid.org/en/packages/com.reecedunn.espeak/), al costat de RHVoice.
2. Torna a obrir **Sortida de síntesi de veu**, tria eSpeak com a motor preferit i reprodueix una mostra.
3. Obre RHVoice, descarrega i prova una veu per a la teva llengua i, a continuació, tria RHVoice com a motor del sistema preferit.
4. Prova la veu a la configuració d’Android i a Organic Maps de nou.

Aquesta solució temporal ha ajudat alguns usuaris, però no resoldrà tots els problemes de síntesi de veu. Si la Configuració encara es bloqueja, inclou el model del teu dispositiu i la versió del sistema quan informis del problema a LineageOS. Si la mostra es reprodueix a la configuració d’Android però Organic Maps es queda en silenci, [comprova la configuració de les indicacions de veu](@/faq/voice/cant-hear-instructions/index.ca.md).

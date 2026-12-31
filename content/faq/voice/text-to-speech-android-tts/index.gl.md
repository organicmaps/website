---
title: "Como configuro a síntese de voz sen conexión en Android?"
description: "Escolle un motor de síntese de voz en Android, descarga unha voz e próbaa sen conexión en Organic Maps."
updated: "2026-12-31"
slug: "texto-a-voz-en-android"
aliases:
  - "/gl/faq/voice/text-to-speech-android-tts/"
taxonomies:
  faq: ["voice-directions"]
extra:
  order: 20
---

<span id="summary"></span><span id="resumo"></span><span id="instructions"></span><span id="instrucions"></span>Abre os axustes de Android e busca **Síntese de voz**. Escolle un motor de voz instalado, descarga unha voz para o teu idioma e escoita unha mostra. En Organic Maps, selecciona o mesmo idioma para as instrucións de voz e proba a voz. Se a nova voz non funciona despois de cambiar o motor do sistema, reinicia Organic Maps.

<details id="screenshots">
<summary><span id="capturas-de-pantalla"></span>Exemplos de pantallas de axustes de Android</summary>

Estas capturas amosan **Accesibilidade → Saída de síntese de voz** nun dispositivo Android. Os nomes e a localización dos menús varían segundo a versión de Android e o fabricante. O xeito máis doado de atopar o axuste adoita ser buscar **Síntese de voz**.

| Axustes de Android | Axustes de accesibilidade |
| --- | --- |
| ![Axustes de Android con Accesibilidade resaltada](tts_config_1.png) | ![Axustes de accesibilidade coa saída de síntese de voz resaltada](tts_config_2.png) |

</details>

## Que motores de voz admiten o meu idioma? {#engines}

Os motores de voz e os paquetes de idiomas sen conexión dispoñibles varían segundo o dispositivo. Podes probar Google Speech Services, o motor do fabricante do dispositivo ou un motor de código aberto como [RHVoice](https://rhvoice.org/). RHVoice está dispoñible en [Google Play](https://play.google.com/store/apps/details?id=com.github.olga_yakovleva.rhvoice.android) e en [F-Droid](https://f-droid.org/en/packages/com.github.olga_yakovleva.rhvoice.android/). [Abre RHVoice e descarga unha voz](https://rhvoice.org/installation/) antes de escollelo como motor do sistema.

Usa a táboa de abaixo para atopar motores compatibles co teu idioma. Antes de instalar un, consulta a lista actual de voces e comproba se funcionan sen conexión. A compatibilidade varía segundo o dispositivo e a versión. Algunhas entradas describen funcións previstas para unha versión futura.

<details>
<summary>Comparar motores de voz por idioma</summary>

{{ <tts_table lang /> }}

</details>

## Como probo a voz sen conexión? {#testing}

<span id="probas"></span>Antes da viaxe, desconéctate de internet. En Organic Maps, abre **Configuración → Instrucións de voz** e activa as instrucións de voz. Escolle un idioma que descargases, comproba o control de volume e toca **Probar indicacións de voz (TTS, Text-To-Speech)**. Se non aparece a proba ou non oes nada, tenta escoitar unha mostra nos axustes de Android. Comproba a voz descargada, o volume multimedia e a conexión Bluetooth. Se segues sen oír as instrucións ou se se interrompen ao apagar a pantalla, [consulta como resolver problemas coas instrucións de voz](@/faq/voice/cant-hear-instructions/index.gl.md).

<details>
<summary>Exemplo da pantalla de proba de voz de Organic Maps</summary>

A captura de pantalla amosa o botón para probar as instrucións de voz. Pode ter outro aspecto na túa versión da aplicación.

![Axustes de Organic Maps coa opción de probar as instrucións de voz resaltada](tts_test.png)

</details>

## Que fago se a aplicación Axustes falla ao abrir a síntese de voz en LineageOS? {#workarounds}

<span id="solucions-alternativas"></span>Unha persoa usuaria de LineageOS 18.1 cun único motor de síntese de voz instalado [informou de que a aplicación Axustes fallaba ao abrir a saída de síntese de voz](https://gitlab.com/LineageOS/issues/android/-/issues/3678). Se che ocorre con RHVoice, proba os seguintes pasos.

1. Instala un segundo motor, como [eSpeak](https://f-droid.org/en/packages/com.reecedunn.espeak/), xunto con RHVoice.
2. Volve abrir **Saída de síntese de voz**, escolle eSpeak como motor preferido e escoita unha mostra.
3. Abre RHVoice, descarga e proba unha voz para o teu idioma e despois escolle RHVoice como motor preferido do sistema.
4. Volve probar a voz nos axustes de Android e en Organic Maps.

Esta solución axudou a algunhas persoas, pero non resolve todos os problemas de síntese de voz. Se a aplicación Axustes segue fallando, indica o modelo do dispositivo e a versión do sistema cando informes do problema a LineageOS. Se a mostra se escoita nos axustes de Android pero Organic Maps segue sen emitir son, [comproba os axustes das instrucións de voz](@/faq/voice/cant-hear-instructions/index.gl.md).

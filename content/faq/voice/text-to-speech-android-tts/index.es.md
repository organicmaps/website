---
title: "¿Cómo configuro la función de lectura de texto en voz alta sin conexión en Android?"
description: "Elige un motor de conversión de texto a voz en Android, descárgate una voz y pruébala sin conexión en Organic Maps."
updated: "2026-12-31"
slug: "instrucciones-de-voz-tts-en-android"
aliases:
  - "/es/faq/voice/text-to-speech-android-tts/"
  - "/es/faq/instrucciones-de-voz-tts-en-android/"
taxonomies:
  faq: ["instrucciones-de-voz"]
extra:
  order: 20
---

<span id="summary"></span><span id="informacion-general"></span><span id="instructions"></span><span id="instrucciones"></span>Abre los ajustes de Android y busca **Sintetizador de voz**. Elige un motor de voz instalado, descarga una voz para tu idioma y reproduce una muestra. En Organic Maps, selecciona el mismo idioma para las indicaciones de voz y prueba la voz. Si la nueva voz no funciona después de cambiar el motor del sistema, reinicia Organic Maps.

<details id="screenshots">
<summary><span id="capturas-de-pantalla"></span>Ejemplos de ajustes de Android</summary>

Estas capturas de pantalla muestran la opción **Accesibilidad → Lectura de texto en voz alta** en un dispositivo Android. Los nombres y la ubicación de los menús varían según la versión de Android y el fabricante. La forma más fácil de encontrar esta opción suele ser buscar **Lectura de texto en voz alta**.

| Ajustes de Android | Ajustes de accesibilidad |
| --- | --- |
| ![Ajustes de Android con la sección «Accesibilidad» resaltada](tts_config_1.png) | ![Configuración de accesibilidad con la salida de «Texto a voz» resaltada](tts_config_2.png) |

</details>

## ¿Qué motores de voz son compatibles con mi idioma? {#engines}

<span id="motores-de-sintesis-de-voz"></span>Los motores de voz y los paquetes de idiomas sin conexión disponibles varían según el dispositivo. Puedes probar Google Speech Services, el motor del fabricante de tu dispositivo o un motor de código abierto como [RHVoice](https://rhvoice.org/). RHVoice está disponible en [Google Play](https://play.google.com/store/apps/details?id=com.github.olga_yakovleva.rhvoice.android) y [F-Droid](https://f-droid.org/en/packages/com.github.olga_yakovleva.rhvoice.android/). [Abre RHVoice y descarga una voz](https://rhvoice.org/installation/) antes de seleccionarla como motor del sistema.

Usa la tabla de abajo para buscar motores para tu idioma. Antes de instalar uno, comprueba su lista actual de voces y si funcionan sin conexión. La compatibilidad varía según el dispositivo y la versión. Algunas entradas describen funciones previstas para una versión futura.

<details>
<summary>Compara los motores de voz por idioma</summary>

{{ <tts_table lang /> }}

</details>

## ¿Cómo puedo probar la función de voz sin conexión? {#testing}

<span id="prueba-de-la-sintesis-de-voz"></span>Antes de salir de viaje, desconéctate de Internet. En Organic Maps, abre **Configuración → Instrucciones de voz** y activa las indicaciones de voz. Elige un idioma que hayas descargado, comprueba el control deslizante de volumen y pulsa **Probar indicaciones de voz (TTS, Text-To-Speech)**. Si no aparece la opción de prueba o no oyes nada, prueba a reproducir una muestra en los ajustes de Android. Comprueba la voz descargada, el volumen del altavoz y la conexión Bluetooth. Si sigues sin oír las indicaciones o estas se interrumpen cuando la pantalla está apagada, [soluciona los problemas de las indicaciones de voz](@/faq/voice/cant-hear-instructions/index.es.md).

<details>
<summary>Ejemplo de prueba de voz en Organic Maps</summary>

En la captura de pantalla se ve el botón para probar las indicaciones de voz. Puede que tenga un aspecto diferente en tu versión de la app.

![Configuración de Organic Maps con la opción «Probar indicaciones de voz» resaltada](tts_test.png)

</details>

## ¿Qué pasa si se cuelga la aplicación «Ajustes» cuando abro la función «Texto a voz» en LineageOS? {#workarounds}

<span id="soluciones-a-problemas-con-rhvoice"></span>Un usuario de LineageOS 18.1 que solo tenía instalado un motor de conversión de texto a voz [nos ha informado de que la aplicación Ajustes se bloqueaba al abrir la opción Salida de texto a voz](https://gitlab.com/LineageOS/issues/android/-/issues/3678). Si te pasa esto con RHVoice, prueba a seguir estos pasos.

1. Instala un segundo motor, como [eSpeak](https://f-droid.org/en/packages/com.reecedunn.espeak/), junto con RHVoice.
2. Vuelve a abrir **Salida de texto a voz**, elige eSpeak como motor predeterminado y reproduce una muestra.
3. Abre RHVoice, descarga y prueba una voz para tu idioma y, a continuación, elige RHVoice como motor del sistema preferido.
4. Prueba de nuevo la función de voz en los ajustes de Android y en Organic Maps.

Esta solución provisional ha ayudado a algunos usuarios, pero no resuelve todos los problemas relacionados con la conversión de texto a voz. Si la aplicación «Ajustes» sigue fallando, indica el modelo de tu dispositivo y la versión del sistema cuando informes del problema a LineageOS. Si la muestra se reproduce en los ajustes de Android, pero Organic Maps no emite ningún sonido, [comprueba la configuración de la guía por voz](@/faq/voice/cant-hear-instructions/index.es.md).

---
title: "¿Cómo puedo informar de un error o enviar los registros?"
description: "Descubre qué debes incluir en un informe de errores de Organic Maps, cómo enviar los registros y qué comandos de búsqueda te pueden ayudar a solucionar los problemas."
updated: "2026-12-31"
taxonomies:
  faq: ["aplicación"]
extra:
  order: 80
---

Abre **Configuración → Ayuda** en Android o pulsa el primer botón de la barra de herramientas inferior en iOS. Selecciona **Informar de un fallo**. También puedes enviar un correo electrónico a [support@organicmaps.app](mailto:support@organicmaps.app) o buscar [incidencias en GitHub](https://github.com/organicmaps/organicmaps/issues) y abrir una nueva incidencia si nadie ha informado aún del problema.

Indica el modelo de tu dispositivo, la versión del sistema operativo y la versión de la app. Describe lo que hiciste, lo que esperabas y lo que pasó. Si tienes problemas con los mapas o las rutas, incluye las coordenadas, la fecha de los datos del mapa, el modo de desplazamiento y cualquier configuración relevante. Las capturas de pantalla o una breve grabación de la pantalla pueden ser de ayuda. Si no puedes importar un archivo, incluye una pequeña muestra sin datos personales.

Si necesitas enviar registros, activa el registro en los ajustes de Organic Maps en Android o iOS y reproduce el problema. Revisa el informe antes de enviarlo desde la app. Los archivos de diagnóstico y las capturas de pantalla pueden contener tu ubicación u otros datos personales. Desactiva el registro después. Si la app se ha bloqueado en iOS, busca un informe de error de Organic Maps que coincida en la configuración de «Datos de análisis» del dispositivo.

## ¿Hay algún comando de búsqueda especial para solucionar problemas? {#debug-commands}

Sí. Por ejemplo, escribe `?edits` para comprobar el estado de tus ediciones locales en OpenStreetMap. Algunos comandos cambian el aspecto del mapa o la forma en que la app registra la información de diagnóstico. Úsalos solo cuando tengas que solucionar un problema concreto. Es posible que algunos cambios se mantengan después de reiniciar la app.

Busca el comando en la [lista actual de comandos de depuración](https://github.com/organicmaps/organicmaps/blob/master/docs/DEBUG_COMMANDS.md) o sigue las instrucciones que te han dado para solucionar tu problema.

Si tienes algún problema habitual, empieza por consultar las guías sobre [fallos de la app](@/faq/app/crash/index.es.md), [problemas con el GPS](@/faq/map/can-not-find-position/index.es.md), [descargas de mapas](@/faq/map/cant-download-maps/index.es.md) o [rutas inesperadas](@/faq/navigation/routing-problems/index.es.md).

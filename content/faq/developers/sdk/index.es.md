---
title: "¿Puedo integrar Organic Maps en mi propia app? ¿Hay algún SDK?"
description: "Usa el SDK de Organic Maps en una app de Android, echa un vistazo al código de ejemplo y infórmate sobre las licencias y los planes para iOS."
updated: "2026-12-31"
taxonomies:
  faq: ["para-desarrolladores"]
extra:
  order: 20
---

Sí. El SDK de Android te permite añadir funciones de Organic Maps a tu app de Android, como la visualización de mapas, la búsqueda sin conexión, la descarga de mapas, los marcadores y el cálculo de rutas. Los [ejemplos de organicmaps/sdk-android](https://github.com/organicmaps/sdk-android) muestran cómo visualizar un mapa, descargar mapas para usarlos sin conexión, realizar búsquedas, planificar una ruta y navegar.

Sigue la [guía de integración del SDK de Android](https://github.com/organicmaps/organicmaps/blob/master/android/sdk/README.md) para la configuración y los detalles de la API. El SDK sigue en desarrollo, así que comprueba si hay cambios en la API cada vez que lo actualices. Está previsto lanzar un SDK para iOS. Mientras tanto, las apps de iOS pueden usar la [API externa](@/faq/developers/external-api/index.es.md) para abrir Organic Maps e intercambiar información.

## ¿Puedo reutilizar el código fuente de Organic Maps? {#license}

El código fuente del proyecto se distribuye bajo la Licencia Apache 2.0. Echa un vistazo a la [licencia](https://github.com/organicmaps/organicmaps/blob/master/LICENSE) del repositorio y a los avisos de los componentes incluidos. La licencia del código fuente es independiente de las licencias de los datos cartográficos y otros recursos.

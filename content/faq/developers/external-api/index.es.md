---
title: "¿Se puede abrir Organic Maps desde otra app para ver lugares o planificar una ruta?"
description: "Usa enlaces directos y la API externa para mostrar lugares, realizar búsquedas o planificar una ruta en Organic Maps desde otra app de Android o iOS."
updated: "2026-12-31"
taxonomies:
  faq: ["para-desarrolladores"]
extra:
  order: 10
---

Sí. Otra aplicación puede usar la API externa para abrir Organic Maps y mostrar uno o varios lugares, hacer una búsqueda o planificar una ruta. Por ejemplo, una aplicación de viajes puede mostrar en el mapa las paradas recomendadas. En Android, una aplicación puede pedirte que selecciones un punto en el mapa. A continuación, la aplicación recibe las coordenadas.

Prueba la [API interactiva y los ejemplos de enlaces profundos en omaps.app/api](https://omaps.app/api). Encontrarás código de integración y aplicaciones de ejemplo en [organicmaps/api-iOS](https://github.com/organicmaps/api-ios) para Swift y Objective-C, y en [organicmaps/api-android](https://github.com/organicmaps/api-android) para Java y Kotlin. Estas API abren la aplicación Organic Maps instalada. Para integrar mapas en una aplicación de Android, usa el [SDK](@/faq/developers/sdk/index.es.md).

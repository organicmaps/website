---
title: "É possível abrir Organic Maps noutro aplicativo para ver locais ou planear uma rota?"
description: "Usa links diretos e a API externa para mostrar locais, fazer pesquisas ou planear uma rota no Organic Maps a partir de outra aplicação Android ou iOS."
updated: "2026-12-31"
taxonomies:
  faq: ["para-programadores"]
extra:
  order: 10
---

Sim. Outra aplicação pode usar a API externa para abrir Organic Maps e mostrar um ou mais locais, fazer uma pesquisa ou planear rotas. Por exemplo, uma aplicação de viagens pode mostrar paragens recomendadas no mapa. No Android, uma aplicação pode pedir-te para selecionares um ponto no mapa. A aplicação recebe então as coordenadas.

Experimenta a [API interativa e os exemplos de deep links em omaps.app/api](https://omaps.app/api). Vais encontrar código de integração e aplicações de exemplo em [organicmaps/api-iOS](https://github.com/organicmaps/api-ios) para Swift e Objective-C e [em organicmaps/api-android](https://github.com/organicmaps/api-android) para Java e Kotlin. Estas APIs abrem a aplicação Organic Maps instalada. Para incorporar mapas numa aplicação Android, usa o [SDK](@/faq/developers/sdk/index.pt.md).

---
title: "Kan en annan app öppna Organic Maps för att visa platser eller planera en rutt?"
description: "Använd djuplänkar och det externa API:et för att visa platser, söka eller planera en rutt i Organic Maps från en annan Android- eller iOS-app."
updated: "2026-12-31"
taxonomies:
  faq: ["för-utvecklare"]
extra:
  order: 10
---

Ja. En annan app kan använda det externa API:et för att öppna Organic Maps och visa en eller flera platser, göra en sökning eller planera en rutt. En reseapp kan till exempel visa rekommenderade stopp på kartan. På Android kan en app be dig välja en punkt på kartan. Appen tar sedan emot koordinaterna.

Prova de interaktiva [API- och djuplänksexemplen på omaps.app/api](https://omaps.app/api). Du hittar integrationskod och exempelappar i [organicmaps/api-ios](https://github.com/organicmaps/api-ios) för Swift och Objective-C och [organicmaps/api-android](https://github.com/organicmaps/api-android) för Java och Kotlin. Dessa API:er öppnar den installerade Organic Maps-appen. För att bädda in kartor i en Android-app, använd [SDK:t](@/faq/developers/sdk/index.sv.md).

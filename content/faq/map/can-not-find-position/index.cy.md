---
title: "Pam mae fy lleoliad ar goll neu’n anghywir yn Organic Maps?"
description: "Dysga beth i’w wirio os yw Organic Maps yn methu dod o hyd i dy leoliad GPS neu’n ei ddangos yn anghywir, a beth mae’r cylch a’r saeth ar y map yn ei olygu."
updated: "2026-12-31"
slug: "ni-all-yr-ap-ddod-o-hyd-i-fy-safle-ar-y-map"
aliases:
  - "/cy/faq/map/can-not-find-position/"
taxonomies:
  faq: ["lleoliad-a-chwmpawd"]
extra:
  order: 10
---

Galluoga wasanaethau lleoliad ar dy ddyfais a chaniatâ i Organic Maps ddefnyddio dy union leoliad. Dos allan i fan lle gelli di weld yr awyr yn glir ac arhosa i dy ddyfais dderbyn signal lloeren. Gall adeiladau a’r tir rwystro’r signal. Gall cysylltiad â’r rhyngrwyd helpu dy ddyfais i bennu ei lleoliad yn gyflymach, ond mae GPS yn gweithio heb ddata symudol.

Gwiria a yw ap mapiau arall ar dy ddyfais yn cael yr un broblem. Does gan rai tabledi ddim derbynnydd lloeren, felly gwiria fanyleb dy fodel. Dysga [beth mae’r cylch a’r saeth o gwmpas dy leoliad yn ei olygu](@/faq/map/can-not-find-position/index.cy.md#accuracy-circle).

## Gosodiadau lleoliad Android {#android-location-settings}

Yn rhestr caniatadau apiau dy ddyfais, caniatâ i Organic Maps ddefnyddio dy leoliad a galluoga **Union leoliad** os yw ar gael. Ar Android 12 neu ddiweddarach, mae gosodiadau cywirdeb y ddyfais fel arfer yn **Gosodiadau → Lleoliad → Gwasanaethau lleoliad → Cywirdeb lleoliad**. Ar Android 9–11, edrycha yn **Lleoliad → Uwch → Cywirdeb lleoliad**. Ar fersiynau hŷn, chwilia am **Cywirdeb uchel** o dan **Modd lleoliad**. Mae enwau’r dewislenni’n amrywio yn ôl y gwneuthurwr.

Os nad yw dy leoliad yn cael ei ddiweddaru mwyach, diweddara Organic Maps yn gyntaf. Gwellodd fersiwn Rhagfyr 2026 y ffordd mae GPS yn ailddechrau gweithio pan fydd gwasanaeth lleoliad Google yn peidio ag ymateb. Os yw’r broblem yn parhau, agora **Gosodiadau → Preifatrwydd** yn yr ap. Os yw **Gwasanaethau lleoliad Google Play** ymlaen, rho gynnig ar eu diffodd. Rho nhw yn ôl ymlaen os bydd y lleoliad yn llai cywir. Yn fersiwn F-Droid, mae’r opsiwn hwn wedi’i ddiffodd yn ddiofyn a gall ymddangos hyd yn oed os nad oes gwasanaeth cydnaws ar dy ddyfais.

Os mai dim ond pan fydd y sgrin i ffwrdd mae’r broblem yn codi, gwiria’r [cyfyngiadau ar recordio yn y cefndir a defnyddio dy leoliad](@/faq/bookmarks/android-track-recording/index.cy.md). Os yw’n digwydd hefyd gyda’r ap ar agor, [rho wybod am y broblem](@/faq/app/report-a-bug/index.cy.md) a chynhwysa fodel dy ddyfais, dy osodiadau a beth sylwaist ti arno.

## Gosodiadau lleoliad iPhone ac iPad {#iphone-and-ipad-location-settings}

Agora **Gosodiadau → Preifatrwydd a diogelwch → Gwasanaethau lleoliad → Organic Maps**. Galluoga fynediad i dy leoliad ac **Union leoliad**. Dim ond modelau iPad Wi-Fi + Cellular sydd â GPS wedi’i ymgorffori.

## Beth yw ystyr y cylch o gwmpas fy lleoliad? Pam rwy’n gweld dot yn lle saeth? {#accuracy-circle}

Mae’r cylch yn dangos pa mor gywir y gall dy ddyfais amcangyfrif dy leoliad. Mae cylch mwy yn golygu llai o gywirdeb. Gall dy leoliad go iawn fod y tu allan i’r cylch o hyd.

Gall dot heb saeth olygu bod dy ddyfais yn gwybod ei lleoliad ond yn methu dweud i ba gyfeiriad mae’n wynebu. Nid yw’r dot ar ei ben ei hun yn golygu bod y lleoliad yn anghywir. Does gan rai dyfeisiau, gan gynnwys rhai tabledi, ddim cwmpawd.

Os yw dy leoliad yn gywir ond bod y saeth yn pwyntio’r ffordd anghywir, gweler [sut i ddatrys problemau’r cwmpawd](@/faq/location/compass-and-orientation/index.cy.md).

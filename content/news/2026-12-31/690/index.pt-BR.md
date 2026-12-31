---
title: "Para onde o Organic Maps levou você em 2026?"
description: "Em 2026, o Organic Maps chegou a 15 milhões de instalações e ultrapassou 2 milhões de usuários ativos por mês. Agradecemos sua ajuda para manter os mapas offline gratuitos para todos!"
date: 2026-12-31T12:00:00+00:00
slug: "organic-maps-2026-year-in-review"
extra:
  poll_alt: "Enquete no Telegram com 1 010 participantes. O transporte público ficou em primeiro lugar, com 432 votos, seguido de informações sobre trânsito e acidentes (388) e melhorias na busca e no cálculo de rotas (360)."
  media_alt:
    "01-openstreetmap-edits.webp": "As edições anuais do OpenStreetMap feitas com o Organic Maps aumentaram de 32 921 em 2021 para 266 931 até 20 de dezembro de 2026."
    "02-community-growth.webp": "Cerca de 60 700 seguidores e inscrições em 11 contas. Cerca de 3 000 usuários do Matrix, 8 000 visualizações do Reddit nos últimos 30 dias, 16 537 estrelas do GitHub e 1 837 forks são contados separadamente."
---

Não temos ideia. Nós [não rastreamos suas viagens](@/privacy/index.pt-BR.md). 😊

Seis anos atrás, [alguns de nós passamos as férias de Natal](@/news/2024-12-20/411/index.md) trabalhando no que se tornaria o Organic Maps. Em 2023, comemoramos [nosso primeiro milhão de usuários](@/news/2023-12-23/281/index.md). No Natal de 2024, esse número cresceu para cerca de três milhões.

No [final de 2025](@/news/2025-12-31/500/index.pt-BR.md), o Organic Maps atingiu cerca de seis milhões de downloads em todas as plataformas. Os dados da App Store e do Google Play agora mostram **mais de 15 milhões de instalações** e **mais de 2 milhões de usuários ativos mensais**.

Obrigado a todos que apresentaram o Organic Maps a um amigo!

## O mapa que você fez

Já encontrou um bebedouro bem na hora em que sua água acabou? Alguém o marcou no mapa.

Desde 2021, a comunidade fez **948 170 edições** no [OpenStreetMap][openstreetmap] com o Organic Maps. De 1º de janeiro a 20 de dezembro de 2026, foram **266 931 edições**, 26% a mais do que em todo o ano de 2025. Quando você adiciona uma loja ou corrige o horário de funcionamento, ajuda todos que usam o OpenStreetMap.

| Ano | Contas | Conjuntos de alterações | Edições |
| --- | ---: | ---: | ---: |
| 2021 | 3 018 | 17 857 | 32 921 |
| 2022 | 6 258 | 66 181 | 115 220 |
| 2023 | 10 557 | 98 841 | 143 570 |
| 2024 | 12 765 | 133 026 | 178 015 |
| 2025 | 19 307 | 166 179 | 211 513 |
| 2026 | 32 315 | 214 521 | 266 931 |

O OpenStreetMap agrupa as edições em conjuntos de alterações. Até 20 de dezembro, o número de contas que abriram conjuntos de alterações no Organic Maps foi **67% maior** do que em todo o ano de 2025. Dos 214 521 conjuntos de alterações, 167 047 continham pelo menos uma edição. Essas edições vieram de 32 256 contas distintas.

*A tabela inclui conjuntos de alterações vazios e conta cada conta uma vez por ano. Usamos o [arquivo de 21 de dezembro](https://planet.openstreetmap.org/planet/2026/) e seguimos o [método do OpenStreetMap para contar edições por aplicativo](https://wiki.openstreetmap.org/wiki/Editor_usage_stats). Os números de 2026 cobrem de 1º de janeiro a 20 de dezembro.*

## Dos números dos ônibus a uma viagem por Lisboa

Na nossa [enquete no Telegram em novembro de 2025](https://t.me/OrganicMapsApp/568), **432 dos 1 010 participantes** escolheram o transporte público. Foi o recurso mais pedido, seguido de informações sobre trânsito e acidentes (388) e melhorias na busca e no cálculo de rotas (360). Era possível escolher mais de uma opção.

{{ <screenshot src="/news/2026-12-31/telegram-poll.webp" alt={page.extra.poll_alt} /> }}

Em setembro de 2025, você já podia tocar em um ponto para ver [quais ônibus paravam ali](@/news/2025-09-01/430/index.pt-BR.md). Em maio de 2026, adicionamos a opção de [ver a linha inteira no mapa](@/news/2026-05-08/580/index.pt-BR.md). Desde junho de 2026, você pode [planejar viagens de ônibus, bonde, VLT ou metrô](@/news/2026-06-29/610/index.pt-BR.md).

Nossa [atualização de novembro de 2026](@/news/2026-11-11/650/index.pt-BR.md) mostra uma viagem por Lisboa. No Android, o Organic Maps indica onde pegar o bonde 18E, como chegar à Linha Verde na estação Cais do Sodré e onde descer para caminhar os últimos 470 metros até a Graça.

Agora estamos trabalhando nos horários em tempo real com dados GTFS das empresas de transporte público.

Saindo da cidade? Agora você pode explorar o terreno em 3D, [seguir uma trilha salva em qualquer direção](@/news/2026-12-02/670/index.pt-BR.md) e [evitar estradas não pavimentadas a pé](@/news/2026-12-22/680/index.pt-BR.md).

## Onde mais você encontrará o Organic Maps?

O lançamento do código-fonte do MAPS.ME tornou possível o Organic Maps. Aqui estão apenas alguns exemplos de como outras pessoas agora usam nosso aplicativo e [nosso código][github].

- [The Hiking Club](https://www.thehiking.club/how-to-use-your-offline-mobile-map) ajuda os caminhantes a carregar seus itinerários no Organic Maps antes de partirem para a trilha.
- [Teuton Systems](https://teuton-systems.com/en/news/organic-maps-the-map-app-that-doesnt-map-you/) pré-instala o Organic Maps em seus telefones Matrix.
- [c:geo](https://github.com/cgeo/cgeo/blob/master/main/src/main/java/cgeo/geocaching/apps/navi/OrganicMapsApp.java) usa nossa [API][api] para abrir geocaches e seus waypoints no Organic Maps.
- [EdgeZ](https://github.com/edgez-ai/organicmaps) adaptou nosso mecanismo de mapas para seu aplicativo Android e seu SDK para Flutter.
- [Offline Navigation for Flutter](https://pub.dev/packages/offline_navigation) usa nosso mecanismo para fornecer aos motoristas instruções passo a passo sem conexão com a Internet.
- [Protocol Launcher](https://github.com/zhensherlock/protocol-launcher/blob/main/apps/docs/en/apps/organic-maps.md) ajuda os desenvolvedores a criar links que abrem locais, pesquisas e rotas no Organic Maps.
- [Roamlog](https://github.com/Quick-Flash/Roamlog/blob/master/NOTICE) adaptou as cores e larguras das estradas de nossos estilos de mapas claros e escuros.
- [Hunting Dog](https://github.com/GhostMan612/HuntingDog/blob/main/app/src/main/java/com/huntingdog/core/map/PackDownloadQueue.kt) adaptou nosso código Android para gerenciar sua fila de downloads de mapas offline.

Você está usando o Organic Maps ou nosso [Android SDK](https://github.com/organicmaps/sdk-android) em seu projeto? [Conte-nos sobre isso](mailto:hello@organicmaps.app)!

Se o seu negócio depende do Organic Maps, considere [patrocinar o desenvolvimento](@/donate/index.pt-BR.md) ou contribuir com melhorias para o projeto. Juntos podemos fazer os melhores mapas!

## As pessoas por trás de 14 atualizações

Em 2026, os contribuidores fizeram **2 232 commits** para o [Organic Maps][github], contra 1 506 em 2025. O número de forks cresceu 48% para **1 837**. Obrigado a todos que escreveram ou revisaram código, testaram uma versão beta, traduziram um menu, responderam a uma pergunta ou recomendaram o aplicativo a um amigo.

Em 11 contas, temos **cerca de 60 700 seguidores e inscrições** no total.

| Comunidade | Final de 2025 | 31 de dezembro de 2026 |
| --- | ---: | ---: |
| Seguidores no [Fosstodon][FOSStodon] | ~13 000 | 15 500 |
| Seguidores no [Instagram][instagram] | ~3 000 | ~12 300 |
| Inscritos no [Telegram][telegram] | ~6 000 | 10 393 |
| Seguidores no [X][twitter] | ~5 000 | 8 605 |
| Seguidores no [Facebook][facebook] | ~2 000 | 6 203 |
| Seguidores no [LinkedIn][LinkedIn] | ~1 000 | 2 390 |
| Seguidores no [TikTok][tiktok] | 275 | 2 061 |
| Seguidores no [Threads][threads] | 355 | 1 305 |
| Seguidores no [Bluesky][bluesky] | 251 | 1 035 |
| Seguidores no [GitHub](https://github.com/organicmaps) | — | 837 |
| Inscritos no [YouTube][youtube] | — | 76 |
| Usuários do [Matrix][matrix] | ~2 800 | ~3 000 |
| Visualizações no [Reddit][reddit] (últimos 30 dias) | — | 8 000 |
| Estrelas no [GitHub][github] | 12 411 | 16 537 |
| Forks no [GitHub][github] | 1 244 | 1 837 |

## Ajude-nos a entregar a próxima atualização do mapa

Seu mapa funciona offline. Antes de você poder baixá-lo, transformamos as edições mais recentes do OpenStreetMap em arquivos de mapa, testamos e disponibilizamos em todo o mundo. Em 2026, nossos servidores entregaram mais de **10 petabytes** de dados de mapas. À medida que mais pessoas baixam mapas, precisamos de mais largura de banda.

Obrigado a todos que já doaram, à [Mythic Beasts][mythic_beasts_donation] por hospedar os downloads de mapas e à [Proton](@/news/2026-11-27/660/index.pt-BR.md) por apoiar nosso trabalho.

Se o Organic Maps ajudou você este ano, considere [fazer uma doação única ou recorrente](@/donate/index.pt-BR.md). 🎁 Doações regulares nos ajudam a planejar o desenvolvimento, corrigir bugs e pagar por servidores e largura de banda, mantendo o Organic Maps independente e gratuito para todos.

Você também pode [ajudar de outras formas](@/contribute/index.pt-BR.md). Na próxima vez que encher sua garrafa de água, confira se o bebedouro está no mapa. A próxima pessoa que passar por ali com sede vai agradecer!

Feliz Ano Novo 2027! 🎄

Sua equipe do Organic Maps

{{ <references lang /> }}

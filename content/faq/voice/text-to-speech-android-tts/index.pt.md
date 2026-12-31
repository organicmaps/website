---
title: "Como configuro a função de conversão de texto em voz offline no Android?"
description: "Escolhe um motor de conversão de texto em voz no Android, descarrega uma voz e testa-a offline em Organic Maps."
updated: "2026-12-31"
slug: "conversão-de-texto-para-fala-no-android"
aliases:
  - "/pt/faq/voice/text-to-speech-android-tts/"
taxonomies:
  faq: ["instruções-de-voz"]
extra:
  order: 20
---

<span id="summary"></span><span id="resumo"></span><span id="instructions"></span><span id="instrucoes"></span>Abre as definições do Android e procura por **Conversão de texto em voz**. Escolhe um motor de voz instalado, descarrega uma voz para o teu idioma e ouve uma amostra. No Organic Maps, seleciona o mesmo idioma para as instruções de voz e testa a voz. Se a nova voz não funcionar depois de alterares o motor do sistema, reinicia o Organic Maps.

<details id="screenshots">
<summary><span id="capturas-de-tela"></span>Exemplos de definições do Android</summary>

Estas imagens mostram a opção **Acessibilidade → Saída de voz** num dispositivo Android. Os nomes e a localização dos menus variam consoante a versão do Android e o fabricante. A forma mais fácil de encontrar esta configuração é, normalmente, pesquisar por **Saída de voz**.

| Definições do Android | Definições de acessibilidade |
| --- | --- |
| ![Definições do Android com a secção «Acessibilidade» em destaque](tts_config_1.png) | ![Definições de acessibilidade com a saída de «Texto para voz» destacada](tts_config_2.png) |

</details>

## Que motores de síntese de voz suportam o meu idioma? {#engines}

Os motores de voz disponíveis e os pacotes de idiomas offline variam consoante o dispositivo. Podes experimentar o Google Speech Services, o motor do fabricante do teu dispositivo ou um motor de código aberto, como [o RHVoice](https://rhvoice.org/). O RHVoice está disponível no [Google Play](https://play.google.com/store/apps/details?id=com.github.olga_yakovleva.rhvoice.android) e [no F-Droid](https://f-droid.org/en/packages/com.github.olga_yakovleva.rhvoice.android/). [Abre o RHVoice e descarrega uma voz](https://rhvoice.org/installation/) antes de a selecionares como motor do sistema.

Usa a tabela abaixo para encontrares os motores de síntese de voz para o teu idioma. Antes de instalares um, verifica a lista atual de vozes e se funcionam offline. O suporte varia consoante o dispositivo e a versão. Algumas entradas descrevem funcionalidades previstas para uma versão futura.

<details>
<summary>Comparar motores de voz por idioma</summary>

{{ <tts_table lang /> }}

</details>

## Como posso testar a função de voz offline? {#testing}

<span id="teste"></span>Antes da tua viagem, desliga-te da Internet. No Organic Maps, abre **Configurações → Instruções de voz** e ativa as instruções de voz. Escolhe um idioma que tenhas descarregado, verifica o controlo deslizante do volume e toca em **Testa as direcções de voz (TTS, Text-To-Speech)**. Se o teste não aparecer ou se não ouvires nada, tenta reproduzir uma amostra nas definições do Android. Verifica a voz descarregada, o volume do som e a ligação Bluetooth. Se continuares sem ouvir as instruções ou se estas pararem quando o ecrã estiver desligado, [resolve os problemas com as instruções de voz](@/faq/voice/cant-hear-instructions/index.pt.md).

<details>
<summary>Exemplo do ecrã de teste de voz do Organic Maps</summary>

A captura de ecrã mostra o botão para testar as instruções por voz. Pode ter um aspeto diferente na tua versão da aplicação.

![Definições do Organic Maps com a opção «Testar instruções de voz» destacada](tts_test.png)

</details>

## E se houver uma falha na aplicação «Definições» quando abro a função «Texto para voz» no LineageOS? {#workarounds}

<span id="solucoes-alternativas"></span>Um utilizador do LineageOS 18.1 que tinha apenas um motor de conversão de texto em voz instalado [relatou que houve uma falha na aplicação Definições quando abria a opção Saída de conversão de texto em voz](https://gitlab.com/LineageOS/issues/android/-/issues/3678). Se isto acontecer com o RHVoice, experimenta seguir estes passos.

1. Instala um segundo motor, como o [eSpeak](https://f-droid.org/en/packages/com.reecedunn.espeak/), juntamente com o RHVoice.
2. Reabre a opção **Saída de conversão de texto em voz**, escolhe o eSpeak como motor preferencial e reproduz uma amostra.
3. Abre o RHVoice, descarrega e testa uma voz para o teu idioma e, depois, escolhe o RHVoice como motor do sistema preferido.
4. Testa novamente a função de voz nas definições do Android e no Organic Maps.

Esta solução alternativa ajudou alguns utilizadores, mas não resolve todos os problemas relacionados com a conversão de texto em voz. Se a aplicação «Definições» continuar a sofrer falhas, indica o modelo do teu dispositivo e a versão do sistema quando reportares o problema à LineageOS. Se a amostra for reproduzida nas definições do Android, mas Organic Maps não emitir nenhum som, [verifica as definições de orientação por voz](@/faq/voice/cant-hear-instructions/index.pt.md).

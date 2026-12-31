---
title: "Como configuro a conversão de texto em voz offline no Android?"
description: "Escolha um mecanismo de conversão de texto em voz no Android, baixe uma voz e teste-a offline no Organic Maps."
updated: "2026-12-31"
slug: "conversão-de-texto-para-fala-no-android"
aliases:
  - "/pt-BR/faq/voice/text-to-speech-android-tts/"
  - "/pt-BR/faq/texto-para-fala-android-tts/"
taxonomies:
  faq: ["orientação-por-voz"]
extra:
  order: 20
---

<span id="summary"></span><span id="resumo"></span><span id="instructions"></span><span id="instrucoes"></span>Abra as configurações do Android e pesquise **Conversão de texto em voz**. Escolha um mecanismo de voz instalado, baixe uma voz para o seu idioma e ouça uma amostra. No Organic Maps, selecione o mesmo idioma para as instruções de voz e teste a voz. Se a nova voz não funcionar depois de trocar o mecanismo do sistema, reinicie o Organic Maps.

<details id="screenshots">
<summary><span id="capturas-de-tela"></span>Exemplos de telas de configurações do Android</summary>

Estas capturas de tela mostram **Acessibilidade → Saída de conversão de texto em voz** em um dispositivo Android. Os nomes e a localização dos menus variam conforme a versão do Android e o fabricante. Em geral, a maneira mais fácil de encontrar a configuração é pesquisar **Conversão de texto em voz**.

| Configurações do Android | Configurações de acessibilidade |
| --- | --- |
| ![Configurações do Android com Acessibilidade em destaque](tts_config_1.png) | ![Configurações de acessibilidade com a saída de conversão de texto em voz em destaque](tts_config_2.png) |

</details>

## Quais mecanismos de voz são compatíveis com meu idioma? {#engines}

Os mecanismos de voz e os pacotes de idiomas offline disponíveis variam de acordo com o dispositivo. Você pode testar o Google Speech Services, o mecanismo do fabricante do dispositivo ou uma opção de código aberto, como o [RHVoice](https://rhvoice.org/). O RHVoice está disponível no [Google Play](https://play.google.com/store/apps/details?id=com.github.olga_yakovleva.rhvoice.android) e no [F-Droid](https://f-droid.org/en/packages/com.github.olga_yakovleva.rhvoice.android/). [Abra o RHVoice e baixe uma voz](https://rhvoice.org/installation/) antes de selecioná-lo como mecanismo do sistema.

Use a tabela abaixo para encontrar mecanismos compatíveis com seu idioma. Antes de instalar um deles, confira a lista atual de vozes e veja se funcionam offline. A compatibilidade varia conforme o dispositivo e a versão. Algumas entradas descrevem recursos planejados para uma versão futura.

<details>
<summary>Comparar mecanismos de voz por idioma</summary>

{{ <tts_table lang /> }}

</details>

## Como testo a voz offline? {#testing}

<span id="teste"></span>Antes da viagem, desconecte-se da internet. No Organic Maps, abra **Configurações → Instruções de voz** e ative as instruções de voz. Escolha um idioma baixado, confira o controle de volume e toque em **Testar Instruções de Voz (TTS, Text-To-Speech)**. Se o teste não aparecer ou não houver som, tente ouvir uma amostra nas configurações do Android. Confira a voz baixada, o volume da mídia e a conexão Bluetooth. Se ainda não ouvir as instruções ou se elas pararem com a tela apagada, [veja como resolver problemas com as instruções de voz](@/faq/voice/cant-hear-instructions/index.pt-BR.md).

<details>
<summary>Exemplo da tela de teste de voz do Organic Maps</summary>

A captura de tela mostra o botão de teste das instruções de voz. A aparência pode variar conforme a versão do app.

![Configurações do Organic Maps com a opção de testar instruções de voz em destaque](tts_test.png)

</details>

## O que faço se o app Configurações fechar ao abrir a conversão de texto em voz no LineageOS? {#workarounds}

<span id="solucoes-alternativas"></span>Um usuário do LineageOS 18.1 que tinha apenas um mecanismo de conversão de texto em voz instalado [relatou que o app Configurações fechava ao abrir a saída de conversão de texto em voz](https://gitlab.com/LineageOS/issues/android/-/issues/3678). Se isso acontecer com o RHVoice, tente as etapas a seguir.

1. Instale um segundo mecanismo, como o [eSpeak](https://f-droid.org/en/packages/com.reecedunn.espeak/), junto com o RHVoice.
2. Abra novamente **Saída de conversão de texto em voz**, escolha o eSpeak como mecanismo preferencial e ouça uma amostra.
3. Abra o RHVoice, baixe e teste uma voz para seu idioma e selecione o RHVoice como mecanismo preferencial do sistema.
4. Teste a voz novamente nas configurações do Android e no Organic Maps.

Essa solução ajudou alguns usuários, mas não resolve todos os problemas de conversão de texto em voz. Se o app Configurações continuar fechando, informe o modelo do dispositivo e a versão do sistema ao relatar o problema ao LineageOS. Se a amostra tocar nas configurações do Android, mas o Organic Maps continuar sem som, [confira as configurações de orientação por voz](@/faq/voice/cant-hear-instructions/index.pt-BR.md).

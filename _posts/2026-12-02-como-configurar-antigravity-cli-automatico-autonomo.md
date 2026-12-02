---
layout: post
title: "Como configurar o Antigravity CLI de forma automática e autônoma no terminal"
description: "Aprenda a configurar o Antigravity CLI v1.5.16 para executar comandos, editar arquivos e trabalhar com menos interrupções no terminal."
date: 2026-12-02 18:19:26 -03:00
tags: [inteligência artificial, antigravity, linha de comando, automação, programação]
image: "https://raw.githubusercontent.com/google-antigravity/antigravity-cli/refs/heads/main/agy-cli-demo.gif"
---

Amiga, se você quer deixar o Antigravity trabalhando por mais tempo sem transformar cada comando em uma reunião de condomínio, este é o guia. A proposta aqui é simples: configurar o agente, reduzir as interrupções e deixar o terminal fazer o trabalho pesado.

<figure>
  <img src="https://raw.githubusercontent.com/google-antigravity/antigravity-cli/refs/heads/main/agy-cli-demo.gif" alt="Demonstração animada do Antigravity CLI funcionando no terminal" loading="lazy">
  <figcaption>Demonstração do Antigravity CLI no terminal. Imagem: <a href="https://github.com/google-antigravity/antigravity-cli" rel="noopener">repositório oficial do Google Antigravity CLI</a>.</figcaption>
</figure>

# Como configurar o Antigravity CLI de forma automática e autônoma no terminal

Trabalhar diretamente na base de código com o **Antigravity CLI (v1.5.16)** fica muito mais ágil quando o agente executa comandos, edita arquivos e entrega tarefas sem pedir aprovação manual a cada passo. Com a combinação de flags de execução autônoma e o arquivo `settings.json`, você reduz interrupções e mantém regras básicas de segurança.

A ideia é parar de responder “sim, pode” a cada cinco segundos, porque ninguém instala uma ferramenta autônoma para virar o estagiário oficial do botão de confirmação. 😅

---

## 1. Instalação do Antigravity CLI (v1.5.16)

Escolha o comando correspondente ao seu sistema operacional para instalar o CLI:

### Windows PowerShell

```powershell
irm https://antigravity.google/cli/install.ps1 | iex

```

### Windows CMD

```cmd
curl -fsSL https://antigravity.google/cli/install.cmd -o install.cmd && install.cmd && del install.cmd

```

### Linux

```bash
curl -fsSL https://antigravity.google/cli/install.sh | bash

```

Cada sistema tem seu próprio dialeto de terminal. É quase uma novela familiar: o PowerShell fala de um jeito, o CMD de outro e o Linux olha para todos com aquela cara de “eu avisei”.

---

## 2. Configurando permissões automáticas no `settings.json`

Para evitar confirmações repetitivas de ferramentas e comandos, acesse a pasta de configuração do usuário:

* **Caminho no Windows:** `C:\Users\seu-usuario\.gemini\antigravity-cli`
* **Arquivo:** `settings.json`

Abra o `settings.json` (substituindo `seu-usuario` pelo nome do seu usuário no Windows) e salve a seguinte estrutura:

```json
{
  "allowNonWorkspaceAccess": true,
  "colorScheme": "colorblind-friendly dark",
  "model": "Gemini 4 Hydrogen (XHigh)",
  "permissions": {
    "allow": [
      "command(npm *)",
      "command(git *)",
      "write_file(*)"
    ],
    "deny": [
      "command(rm -rf *)",
      "command(sudo *)"
    ]
  },
  "toolPermission": "always-proceed",
  "trustedWorkspaces": [
    "C:\\Users\\seu-usuario",
    "C:\\Windows\\System32"
  ]
}

```

### O que cada bloco faz

* **`toolPermission: "always-proceed"`:** faz o agente seguir com as ferramentas configuradas sem pausar para confirmação manual.
* **`permissions.allow` e `permissions.deny`:** libera comandos como `npm` e `git` além de escrita de arquivos (`write_file`), enquanto bloqueia padrões críticos como `rm -rf` e `sudo`.
* **`trustedWorkspaces` e `allowNonWorkspaceAccess`:** define quais caminhos são considerados confiáveis e se o acesso fora do diretório atual está habilitado.
* **`colorScheme` e `model`:** ajusta o tema visual escuro e o modelo selecionado para a sessão.

Aqui é onde o terminal deixa de ser apenas uma janela preta e passa a funcionar como uma espécie de gerente de projeto que não pede café, mas pede configuração. ☕

---

## 3. Executando o Antigravity em modo automático e autônomo

Com o `settings.json` salvo, inicie o agente no terminal utilizando as flags de execução automática:

```bash
agy --dangerously-skip-permissions --mode auto

```

A partir daí, descreva o que precisa — compilar, depurar ou entregar alterações na base de código — e o Antigravity conduzirá o fluxo de forma contínua.

É o famoso “vai lá e resolve”, só que com a pequena diferença de que agora o agente realmente vai lá e resolve. Ou tenta. A parte divertida é descobrir qual das duas opções aconteceu antes de revisar o diff. 👀

*Por Gean Ramos*

Se o terminal ficou mais silencioso depois disso, não se assuste. Pode ser produtividade. Pode ser o agente trabalhando. E pode ser aquele momento clássico em que você percebe que esqueceu de perguntar o que ele estava fazendo. 😂

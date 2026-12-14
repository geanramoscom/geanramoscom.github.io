---
layout: post
title: "Cloudflare libera Git grátis — mas há um teto"
description: "O Artifacts chegou ao Workers Free, mas 100 MB totais e 1.000 operações por dia põem freio no hype. Entenda o que o Git da Cloudflare faz."
date: 2026-12-13 07:51:39 -03:00
tags: [Cloudflare, Artifacts, Git, IA, "agentes de IA", Workers, desenvolvimento]
img: "https://blog.cloudflare.com/_image?href=https%3A%2F%2Fblog.cloudflare.com%2F_emdash%2Fapi%2Fmedia%2Ffile%2F01M9G40R3CVPVX3JY7KCBWCBQR.01M9G40REJA8PAYZ22WVT622KK.png&w=750&h=422&f=webp&fit=cover&position=center"
---

<p><strong>Ouça este post na voz da Tisha:</strong></p>
<audio controls preload="metadata" aria-label="Narração: Cloudflare libera Git grátis — mas há um teto">
  <source src="https://geanramos.com/assets/audio/2026-12-13/cloudflare-artifacts-git-gratis-limites.mp3" type="audio/mpeg">
  Seu navegador não suporta áudio HTML5. <a href="https://geanramos.com/assets/audio/2026-12-13/cloudflare-artifacts-git-gratis-limites.mp3">Baixe a narração em MP3</a>.
</audio>

Quarenta milhões de repositórios em três meses. Mais de 500 mil criados por dia. E agora a Cloudflare colocou o Artifacts no Workers Free. Parece que Git grátis caiu do céu, né? **Calma, amiga: o presente vem com uma caixa pequena.** A franquia gratuita é de 100 MB no total, com até 32 MB por repositório e 1.000 operações por dia. [Cloudflare’s changelog](https://developers.cloudflare.com/changelog/post/2026-12-10-artifacts-ga/)

A novidade foi anunciada como disponibilidade geral em **10 de dezembro de 2026**. A proposta é dar a desenvolvedores e plataformas um lugar programável para guardar repositórios Git, inclusive os que surgem temporariamente para uma tarefa de inteligência artificial. Isso pode ajudar quem constrói agentes de programação, mas não transforma o Artifacts num GitHub ilimitado e de graça. [Cloudflare’s changelog](https://developers.cloudflare.com/changelog/post/2026-12-10-artifacts-ga/)

<figure>
  <img src="https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Datacenter_Server_Racks_%2822370909788%29.jpg/1280px-Datacenter_Server_Racks_%2822370909788%29.jpg" alt="Racks de servidores em um data center genérico, imagem ilustrativa de infraestrutura de computação" loading="lazy">
  <figcaption>Foto de Carl Lender / Wikimedia Commons, licença <a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a>. Sem alterações. A imagem é ilustrativa e não retrata uma instalação da Cloudflare.</figcaption>
</figure>

## O que é o Cloudflare Artifacts?

Pensa num armário de arquivos em que cada projeto tem sua própria gaveta, chave e histórico de mudanças. O Artifacts oferece armazenamento versionado compatível com Git. Dá para criar e administrar repositórios pela API ou por ferramentas integradas aos Workers; clientes Git comuns também conseguem clonar e enviar alterações.

A diferença de arquitetura é o detalhe importante. A Cloudflare diz que cada repositório é atendido por um Durable Object próprio, com um banco SQLite embutido. Traduzindo: em vez de jogar milhares de agentes no mesmo repositório gigante, uma plataforma pode abrir um espaço separado para cada usuário, projeto ou tarefa.

A empresa afirma que isso isola o processamento de cada repositório. Se dois agentes tentarem escrever ao mesmo tempo na mesma branch, uma atualização pode ser rejeitada em vez de misturada silenciosamente com a outra. E os tokens do Artifacts podem ficar limitados a um único repositório e durar pouco, reduzindo o estrago possível se uma sessão automatizada for comprometida. São controles úteis, mas não substituem revisão de código, testes ou aprovação humana. [Cloudflare’s technical write-up](https://blog.cloudflare.com/scaling-artifacts-to-40-million-repos/)

## Por que isso interessa a agentes de IA?

Um agente de programação pode receber uma tarefa, trabalhar numa cópia isolada, registrar as mudanças e entregar um resultado para revisão. Se a tentativa der ruim, o repositório temporário pode ser descartado sem mexer direto no projeto principal. Se der certo, outra etapa pode revisar e integrar o código.

A Cloudflare também oferece leitura direta de arquivos, árvores e commits pela API e por bindings dos Workers. Assim, um serviço pode inspecionar um projeto sem subir um contêiner só para abrir um arquivo. No relato da empresa, esse tipo de leitura ultrapassou 30 milhões de operações por dia e cresceu mais de 200 vezes desde o início de setembro.

O número que parece manchete de campeonato, porém, precisa de contexto. A Cloudflare diz que passou de 40 milhões de repositórios, cresceu cerca de cinco vezes em 90 dias e chegou a aproximadamente 1,5 bilhão de operações mensais. Mas a empresa também informa que muitos repositórios são pequenos e de vida curta: o tamanho mediano citado é perto de 120 KB. **Então 40 milhões de repositórios não significam 40 milhões de equipes ou projetos humanos permanentes.** São métricas divulgadas pela própria Cloudflare, não uma auditoria independente. [Cloudflare’s reported metrics](https://blog.cloudflare.com/scaling-artifacts-to-40-million-repos/)

<figure>
  <img src="https://upload.wikimedia.org/wikipedia/commons/8/85/Git_branches_example.png" alt="Diagrama de histórico do Git com commits, branches e merges em um projeto de software" loading="lazy">
  <figcaption>Exemplo de histórico e ramificações do Git, publicado em domínio público pelo autor, sem alterações. O diagrama ilustra o funcionamento geral de branches; não é uma captura do Cloudflare Artifacts. <a href="https://commons.wikimedia.org/wiki/File:Git_branches_example.png">Fonte: Wikimedia Commons</a>.</figcaption>
</figure>

Entre as novidades há também o *shallow fork*: criar um repositório a partir dos arquivos de um commit específico, sem carregar todo o histórico, branches e tags do original. Para uma plataforma que cria projetos a partir de modelos, isso evita que cada novo usuário receba um caminhão de commits antigos que não precisa.

## O “grátis” tem três números para decorar

No Workers Free, a documentação lista **1.000 operações por dia**, **100 MB de armazenamento total por conta** e **até 32 MB por repositório**. Repara na diferença: os 100 MB não são para cada projeto; são a franquia total. Um repositório maior que 32 MB também não cabe no limite individual gratuito. [limites e preços da Cloudflare](https://developers.cloudflare.com/artifacts/platform/pricing/)

E uma operação não é sempre uma chamada, uma por uma. A tabela de preços conta cada push, pull, criação, fork ou exclusão como uma operação; leituras de conteúdo entram numa proporção de 100 para 1, enquanto operações com tokens entram em 5 para 1. No plano pago, a tabela informa 10 mil operações por mês incluídas e US$ 0,15 por cada mil adicionais; armazenamento começa com 1 GB e custa US$ 0,50 por GB-mês extra. Confira a página de preços antes de levar isso para produção, porque franquias e cobrança podem mudar. [tabela de preços oficial](https://developers.cloudflare.com/artifacts/platform/pricing/)

A contagem de repositórios merece um asterisco. A tabela de limites lista até 1.000 no Workers Free, mas a página de preços marca a cobrança por número de repositórios como “coming soon” e diz que a Cloudflare avisará antes de começar a cobrar. Ou seja: o limite aparece na documentação; a cobrança por repositório ainda não havia começado na atualização consultada. [documentação de limites e preços](https://developers.cloudflare.com/artifacts/platform/limits/)

## É um substituto do GitHub?

Não é assim que a Cloudflare apresenta a novidade. O foco é armazenamento Git programável para aplicações e plataformas que precisam criar repositórios em escala. A empresa não está anunciando, nesse lançamento, uma suíte completa de colaboração com revisão de código, gestão de tarefas e comunidade no mesmo pacote.

Então o Artifacts pode complementar o GitHub ou outro serviço: um cuida do fluxo colaborativo da equipe; o outro pode guardar ambientes temporários e automatizados. O ganho é tirar trabalho repetitivo da infraestrutura. A pegadinha é achar que “grátis” quer dizer “sem teto” — ou que um agente ganhou permissão para publicar código sem ninguém conferir.

Se a sua ideia é testar um protótipo ou separar tarefas de agentes, os limites podem ser suficientes. Se pretende guardar um monorepo pesado ou operar um serviço com milhares de tarefas diárias, faça a conta antes. **O Git está de graça na porta de entrada; a escala ainda precisa passar pelo caixa e pelo bom senso.**

Se este post te poupou algumas abas e explicou onde mora o limite, você pode mandar uma mensagem via Pix para **pix@gean.me**. É opcional, qualquer valor é bem-vindo; se o aplicativo permitir, deixa um recado junto. As melhores mensagens podem aparecer em próximas edições, sem promessa garantida. ☕

## Fontes consultadas

- [SempreUpdate: Cloudflare Artifacts libera repositórios Git gratuitos](https://sempreupdate.com.br/cloudflare-artifacts-git-gratuito/)
- [Cloudflare Blog: What we learned from scaling Git to 40 million repos in 3 months](https://blog.cloudflare.com/scaling-artifacts-to-40-million-repos/)
- [Cloudflare Changelog: Artifacts is now generally available on the Workers Free tier](https://developers.cloudflare.com/changelog/post/2026-12-10-artifacts-ga/)
- [Cloudflare Docs: Artifacts limits](https://developers.cloudflare.com/artifacts/platform/limits/)
- [Cloudflare Docs: Artifacts pricing](https://developers.cloudflare.com/artifacts/platform/pricing/)
- [Wikimedia Commons: data center image and license](https://commons.wikimedia.org/wiki/File:Datacenter_Server_Racks_%2822370909788%29.jpg)
- [Wikimedia Commons: Git branches diagram and public-domain status](https://commons.wikimedia.org/wiki/File:Git_branches_example.png)

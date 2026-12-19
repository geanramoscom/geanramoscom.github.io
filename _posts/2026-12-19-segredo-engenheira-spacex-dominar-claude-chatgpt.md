---
layout: post
title: "Como a engenheira da SpaceX fez 3 mil mudanças"
description: "Lauren Tan relatou 3 mil mudanças de código em um mês. Veja as verificações por trás do número e seis hábitos para usar IA."
date: 2026-12-19 12:05:00 -0300
author: Gean Ramos
categories: [Inteligência Artificial, Produtividade]
tags: [chatgpt, claude, spacex, prompts, automação, ia]
image: https://geanramos.com/img/engenheira-spacex-ia-controle.jpg
---

Três mil propostas de alteração de código em um mês. Quando Lauren Tan contou esse número em uma palestra do AI Engineer, ela trabalhava no Grok Bot, da SpaceX Super Intelligence. Para quem já passou uma tarde tentando fazer uma alteração pequena funcionar, a conta merece uma segunda olhada.

Cada proposta, chamada de pull request ou PR, reúne mudanças que podem ser revisadas e incorporadas ao projeto. O número sozinho diz pouco sobre a qualidade do trabalho. Tan contou que levou seis meses para ganhar confiança no processo que permitiu chegar àquele ritmo.

A parte mais interessante da palestra vem daí. Quando os agentes começaram a escrever código mais rápido do que uma pessoa conseguia ler, a equipe precisou mudar a maneira de verificar o que entrava no produto.

![Ilustração de uma engenheira trabalhando com IA](https://geanramos.com/img/engenheira-spacex-ia-controle.jpg)

## O código também ensina o agente

Um agente de programação lê arquivos existentes para entender como o projeto funciona. Se encontra uma solução improvisada repetida em dez lugares, pode copiá-la para o décimo primeiro. A gambiarra ganhou um estagiário muito eficiente.

Tan descreveu como a equipe trabalhou na arquitetura do aplicativo. Um exemplo envolve o Electron, que separa o processo principal da parte que desenha a interface. Importar código do processo principal no lugar errado pode prejudicar a resposta da tela. A equipe criou regras para impedir esse tipo de importação.

Outro exemplo envolve o React. O framework interno Dune restringe o uso de certos efeitos a partes específicas da infraestrutura. Isso reduz as decisões que um agente precisa tomar ao criar uma funcionalidade. As restrições foram desenhadas para aquele projeto e não são uma proibição geral de usar o recurso.

![Ilustração de revisão de respostas por dois modelos](https://geanramos.com/img/auditoria-ia-claude-chatgpt-realista.jpg)

O vídeo que inspirou os exemplos a seguir foi apresentado por Davi Xavier. Ele adaptou ideias da palestra a uma situação conhecida de qualquer vendedor. O cliente pede orçamento, recebe a proposta e some. Quem nunca ficou encarando o WhatsApp esperando aqueles dois risquinhos fazerem algum milagre?

Os seis hábitos abaixo são uma aplicação prática dessa leitura. A palestra de Tan trata principalmente de engenharia de software. Os testes de mensagens comerciais pertencem à demonstração de Xavier.

## 1. Peça uma segunda revisão

No teste de Xavier, o Claude escreveu uma mensagem de retorno para o cliente e deu nota 7,5 ao próprio texto. Ao receber o rascunho em uma conversa separada, o ChatGPT apontou problemas, entre eles a falta de um próximo passo claro.

Uma segunda leitura pode revelar suposições que passaram despercebidas. Modelos diferentes também podem cometer o mesmo erro. Confira as críticas com a conversa original e com os dados do cliente.

![Comparação ilustrativa de fluxos de trabalho com IA](https://geanramos.com/img/comparativo-amador-vs-spacex-ia.png)

Um pedido que você pode usar em outra ferramenta

```text
Revise esta mensagem com atenção ao objetivo e ao contexto do cliente.
Aponte problemas concretos, explique por que importam e indique
quais críticas dependem de informações que ainda faltam.
```

## 2. Troque pedidos vagos por critérios

Se você pede que uma mensagem fique mais vendedora, pode receber uma versão cheia de exclamações. O cliente já estava quieto e agora tem a impressão de que entrou numa promoção de supermercado.

Experimente critérios que possam ser conferidos. A mensagem menciona o produto solicitado? Explica o próximo passo? Respeita o preço combinado? Uma lista assim ajuda a localizar uma falha específica e corrigir o trecho correspondente.

## 3. Confira o resultado na prática

Uma resposta bonita pode esconder um problema. Num sistema, o botão de salvar pode aparecer normalmente e perder os dados depois que você recarrega a página. O teste útil inclui cadastrar um registro, sair da tela e conferir se o registro continua lá.

Na palestra, Tan mostrou como a equipe usa verificações em execução e artefatos como capturas de tela para examinar o comportamento do aplicativo. Também discutiu técnicas de verificação formal para propriedades selecionadas. A equipe relatou cerca de 11 mil PRs no mês citado e uma taxa de reversão próxima de 0,5%. Esses números descrevem aquele trabalho e suas condições.

![Fluxo ilustrativo de verificação](https://geanramos.com/img/auditoria-cruzada-claude-chatgpt.jpg)

![Hábitos de verificação em um fluxo com IA](https://geanramos.com/img/spacex-6-habitos-ia-fluxo.png)

## 4. Dê uma meta concreta

Xavier sugere fazer pedidos mais ambiciosos. No exemplo comercial, a meta era conseguir uma resposta no mesmo dia, sem baixar o preço nem soar como cobrança. O contexto incluía uma franquia em shopping e o período de vendas de Natal.

Uma meta assim orienta a busca por um argumento relevante. A resposta do cliente continua fora do controle da ferramenta. Se o prazo de Natal não se aplica ao seu caso, procure uma razão verdadeira para retomar a conversa.

## 5. Examine a proposta antes de mexer nas palavras

No exemplo apresentado, uma mensagem pedia uma reunião longa e gratuita. Ao comparar a oferta com uma conversa que havia terminado em contratação, a revisão sugeriu avaliar um primeiro passo menor e pago.

Talvez seu cliente só precise confirmar a quantidade pelo WhatsApp. Talvez esteja comparando preços ou esperando aprovação. Uma pergunta simples pode ajudar a descobrir o motivo do silêncio.

```text
Compare minha proposta com este exemplo de uma venda concluída.
Qual compromisso estou pedindo ao cliente? Que informações faltam
para avaliar a oferta? Sugira um próximo passo que faça sentido.
```

## 6. Controle a autonomia

Organizar um rascunho e enviar uma mensagem a milhares de pessoas têm consequências diferentes. Antes de automatizar, execute a tarefa junto com a ferramenta, registre os erros e transforme os mais frequentes em verificações.

Um agente pode preparar respostas sobre horário e endereço usando dados atualizados. Para preços, descontos e pagamentos, defina quem aprova e quais limites precisam ser respeitados. Um cupom enviado para a lista inteira dá um trabalho danado para recolher.

## Um pedido para testar hoje

O guia que acompanha o vídeo reúne os hábitos numa instrução reutilizável. Esta versão curta serve para experimentar o processo numa tarefa comum.

```text
Meu objetivo é o seguinte:
Descreva o que você entendeu e indique as suposições que fez.
Avalie se a proposta atende ao objetivo e sugira ajustes.
Crie critérios verificáveis para conferir a entrega.
Execute a tarefa e revise o resultado pelos critérios.
Informe o que não conseguiu verificar. Peça aprovação antes de
enviar mensagens, pagar valores ou apagar dados.
```

O ponto que fica da palestra de Tan é o valor de tornar os erros fáceis de detectar. Quando uma correção recorrente vira uma regra que o sistema consegue testar, a equipe ganha tempo para investigar problemas novos. A próxima vez que a IA disser que o botão de salvar está pronto, você já sabe o que fazer com ele.

Fontes: [palestra de Lauren Tan no AI Engineer](https://ai.engineer/talks/O_zcc6Xl12g-all-code-is-slop-except-mine), [vídeo de Davi Xavier](https://www.youtube.com/watch?v=c5YA5LLZibQ) e [perfil de Lauren Tan](https://ai.engineer/speakers/lauren-tan).

---
layout: post
title: "MiniMax M4: a IA chinesa que liderou um ranking aberto, mas ainda não liberou os pesos"
description: "O MiniMax M4 chegou ao topo de um ranking de modelos abertos e foi projetado para aproveitar chips chineses. Mas os pesos ainda não estavam disponíveis para download."
date: 2026-12-07 13:09:46 -03:00
tags: [inteligência artificial, MiniMax, China, modelos abertos, chips, NVIDIA, tecnologia]
image: "https://file.cdn.minimax.io/public/m4-film-20261202-test1111/final-frame.jpg?x-oss-process=image/format,webp"
---

A China colocou mais um nome na disputa da inteligência artificial. O **MiniMax M4** apareceu no topo de um ranking de modelos abertos para tarefas com agentes, e a empresa diz que ele foi projetado para aproveitar diferentes tipos de aceleradores, incluindo chips chineses.

A manchete do vídeo chama atenção para duas coisas: o modelo estaria em primeiro lugar entre os abertos e funcionaria em hardware local, o que poderia apertar a concorrência para a NVIDIA. Só que tem um detalhe importante escondido nessa empolgação: **na data desta publicação, os pesos do M4 ainda não estavam disponíveis para download**. Então “aberto” aqui precisa de asterisco.

<figure>
  <img src="https://file.cdn.minimax.io/public/m4-film-20261202-test1111/final-frame.jpg?x-oss-process=image/format,webp" alt="Imagem promocional do MiniMax M4 em uma tela de computador" loading="lazy">
  <figcaption>Imagem promocional do MiniMax M4. Fonte: <a href="https://www.minimax.io/blog/m4" rel="noopener">MiniMax</a>.</figcaption>
</figure>

## O que é o MiniMax M4?

A MiniMax apresentou o M4 em dezembro de 2026 como seu novo modelo multimodal, capaz de trabalhar com mais de um tipo de informação. A empresa informa que ele tem **2,74 trilhões de parâmetros no total**, dos quais **66 bilhões são ativados para cada token**. Também anuncia uma janela de contexto de até **1 milhão de tokens**.

Traduzindo: ele é enorme no total, mas não usa todos os seus componentes em cada pedacinho da resposta. O M4 segue uma arquitetura chamada *Mixture of Experts*, ou mistura de especialistas. O sistema seleciona partes do modelo para cada tarefa, em vez de acionar tudo ao mesmo tempo.

É como uma redação grande em que nem todo mundo precisa entrar em todas as reuniões. Para cada assunto, você chama só a equipe mais adequada. Essa arquitetura pode reduzir o trabalho computacional por resposta, embora manter e operar o modelo inteiro ainda exija infraestrutura robusta.

## Primeiro em qual ranking?

A MiniMax afirma que o M4 está na fronteira dos modelos chineses e abertos em várias tarefas. Mas os resultados publicados pela própria empresa são **benchmarks do fornecedor**, não uma avaliação independente universal.

Há também um dado externo que ajuda a entender a manchete: a Arena anunciou que o M4 alcançou **1.194 pontos e o primeiro lugar entre modelos abertos no Agent Arena Index**, um ranking voltado a tarefas com agentes. Isso não quer dizer que ele seja o melhor modelo de IA do mundo em qualquer atividade. O resultado vale para aquele índice, naquela categoria e naquele momento.

Rankings são úteis, mas não são uma coroa vitalícia. A posição muda conforme entram modelos novos e conforme a avaliação mede programação, uso de ferramentas, conversa, visão ou outro tipo de tarefa. É como ganhar uma prova específica, não automaticamente todas as medalhas das Olimpíadas.

<figure>
  <img src="https://file.cdn.minimax.io/public/m4-bench-merged-en-hd.png?x-oss-process=image/format,webp" alt="Gráficos de benchmarks do MiniMax M4 em programação, uso de agentes, finanças e design" loading="lazy">
  <figcaption>Comparação de resultados em seis avaliações, publicada pela MiniMax. Os números são apresentados pela própria empresa e não equivalem a uma avaliação independente de todas as capacidades do modelo. Fonte: <a href="https://www.minimax.io/blog/m4" rel="noopener">MiniMax</a>.</figcaption>
</figure>

O quadro reúne resultados em áreas como programação, uso de agentes, finanças e design. É interessante para entender o que a empresa quis destacar, mas não substitui testes de terceiros: métodos, configurações e critérios de cada avaliação podem mudar a leitura do resultado.

## “Roda em chips locais” quer dizer no computador de casa?

Não exatamente. Nesse contexto, “local” se refere principalmente à possibilidade de executar o modelo em **aceleradores produzidos na China**, como o Ascend 950DT, da Huawei. Não significa que alguém possa baixar o M4 hoje e rodá-lo num notebook comum.

A MiniMax diz que projetou o modelo e seus sistemas para aproveitar diferentes famílias de chips. No relatório técnico, a empresa compara o desempenho do M4 no Ascend 950DT com modelos executados em aceleradores da NVIDIA, como GB200 e GB300.

<figure>
  <img src="https://file.cdn.minimax.io/public/m4-950dt-en-1796312537922.jpg?x-oss-process=image/format,webp" alt="Gráfico da MiniMax comparando velocidade por usuário e vazão do M4 em Huawei Ascend 950DT com modelos em NVIDIA GB300 e GB200" loading="lazy">
  <figcaption>Gráfico divulgado pela MiniMax. A comparação usa configurações e modelos específicos; a empresa informa diferenças de memória e capacidade de cálculo entre os aceleradores. É um resultado do relatório do fornecedor, não uma conclusão geral de que um chip supera o outro em qualquer tarefa. Fonte: <a href="https://github.com/MiniMax-AI/MiniMax-M4" rel="noopener">relatório técnico do MiniMax M4</a>.</figcaption>
</figure>

No gráfico, a MiniMax informa que o M4 no Ascend 950DT alcançou 1.589 tokens por segundo por chip, com velocidade de 100 tokens por segundo por usuário, naquela configuração. Esses números dependem das condições do teste e não devem ser lidos como prova de que um chip chinês supera a NVIDIA em todo tipo de trabalho.

Ainda assim, a estratégia importa. Um modelo que funciona bem em mais de uma plataforma dá às empresas mais opções de fornecimento. E, para a China, reduzir a dependência de hardware estrangeiro também tem peso econômico e geopolítico, especialmente num cenário de restrições de exportação.

## O asterisco de “modelo aberto”

Aqui está a parte que merece atenção redobrada. A MiniMax informou que pretende liberar os pesos do M4 depois de concluir avaliações internas e externas de segurança. O [repositório oficial no GitHub](https://github.com/MiniMax-AI/MiniMax-M4) também dizia que os pesos seriam publicados em breve. Mas **a promessa de abertura não é a mesma coisa que os arquivos já estarem disponíveis**.

Sem os pesos, desenvolvedores não conseguem baixar o modelo e executá-lo por conta própria como fariam com um modelo cujos arquivos foram publicados. Por enquanto, o acesso anunciado pela empresa é por serviços e planos da própria MiniMax.

E “pesos abertos” também não significa automaticamente que todo o sistema é código aberto. A licença, os dados de treinamento e os detalhes completos da receita podem ter condições próprias. Antes de adotar um modelo num produto, é preciso conferir o que a licença permite, principalmente para uso comercial.

## A NVIDIA deve estar preocupada?

A entrada de modelos pensados para funcionar em aceleradores diferentes é um sinal de que a disputa não se resume a fabricar a GPU mais potente. Software, custo por tarefa, disponibilidade de chips e eficiência na operação também contam.

Mas o M4, sozinho, não prova que a NVIDIA perdeu sua posição. A comparação relevante depende de mais coisas do que a pontuação de um benchmark: quais chips estavam disponíveis, quanto custou a infraestrutura, qual foi o consumo de energia, como o sistema foi configurado e se equipes independentes conseguem reproduzir o resultado.

O que a notícia mostra é uma ambição clara: desenvolver modelos grandes e, ao mesmo tempo, adaptá-los ao ecossistema de hardware chinês. Se os pesos forem liberados com uma licença útil e o desempenho puder ser reproduzido fora da estrutura da empresa, aí mais desenvolvedores poderão testar a proposta de verdade.

Por enquanto, o M4 tem um ranking chamativo, uma arquitetura ambiciosa e uma promessa importante sobre suporte a chips locais. Mas o download público ainda era a peça que faltava na data desta apuração. Então, segura a empolgação: o modelo entrou na conversa, mas a prova mais ampla começa quando outras equipes conseguem colocá-lo para rodar e conferir os números.

## Fontes consultadas

- [MiniMax: apresentação oficial do M4](https://www.minimax.io/blog/m4)
- [Repositório e relatório técnico do MiniMax M4](https://github.com/MiniMax-AI/MiniMax-M4)
- [Agent Arena Index](https://arena.ai/leaderboard/agent)
- [Arena anuncia o resultado do MiniMax M4](https://x.com/arena/status/2128512601227452723)
- [Vídeo que inspirou este post](https://www.youtube.com/watch?v=S-Cgc8M3Nac)

---

Fofoca de IA entregue, com ranking e asterisco no lugar certo. Se esse post te trouxe contexto novo, você pode mandar uma **mensagem via Pix** para **pix@gean.me**. É opcional, qualquer valor é bem-vindo e, se o aplicativo bancário permitir, escreva um recado junto da transferência. As melhores mensagens podem aparecer nas próximas edições, mas sem promessa de publicação garantida. 💙

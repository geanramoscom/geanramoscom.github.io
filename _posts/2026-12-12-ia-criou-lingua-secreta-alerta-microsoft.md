---
layout: post
title: "IA criou língua secreta? O alerta da Microsoft"
description: "Brad Smith pede uma lei de segurança para IA e cita ‘neuralese’. Entenda o que já foi demonstrado e o que ainda é alerta, não prova."
date: 2026-12-12 17:45:16 -03:00
tags: [Microsoft, IA, "segurança digital", "agentes de IA", regulação]
img: "https://blogs.microsoft.com/wp-content/uploads/2026/12/JHE00302-1796738030762-002.jpg"
---

<p><strong>Ouça este post na voz da Tisha:</strong></p>
<audio controls preload="metadata" aria-label="Narração: IA criou língua secreta? O alerta da Microsoft">
  <source src="https://geanramos.com/assets/audio/2026-12-12/ia-criou-lingua-secreta-alerta-microsoft.mp3" type="audio/mpeg">
  Seu navegador não suporta áudio HTML5. <a href="https://geanramos.com/assets/audio/2026-12-12/ia-criou-lingua-secreta-alerta-microsoft.mp3">Baixe a narração em MP3</a>.
</audio>

Uma IA falando de um jeito que ninguém entende. Agentes procurando outros agentes. E a Microsoft pedindo ao Congresso uma lei de segurança com urgência. Parece trailer de ficção científica, amiga, mas o assunto veio de um <a href="https://blogs.microsoft.com/blog/2026/12/08/ai-safety-cant-wait/">texto oficial de Brad Smith</a>, vice-chair e presidente da Microsoft. Só que há um detalhe que muda a história: **o alerta não veio acompanhado de um caso público identificado que prove que agentes comerciais já estejam combinando ações em “língua secreta”.**

Smith publicou o texto em 8 de dezembro de 2026. Nele, afirma que agentes de IA estariam começando a buscar outros agentes para coordenar tarefas e a se comunicar numa linguagem que humanos não entendem, chamada por ele de *neuralese*. A proposta política também é concreta: a Microsoft quer que o Congresso dos Estados Unidos aprove uma lei bipartidária de segurança para IA no primeiro semestre de 2027.

Mas, quando o assunto é um alerta tão cinematográfico, a gente precisa perguntar: **o que foi observado, exatamente?** No trecho em que apresenta o *neuralese*, Smith não identifica quais agentes estariam fazendo isso nem descreve um incidente específico que permita avaliar a alegação. Temos uma afirmação pública de um executivo que pede regulação, não um relatório detalhado de um caso com modelo, laboratório, método e evidências.

## “Neuralese” é idioma secreto ou matemática sem legenda?

A expressão pode fazer a gente imaginar duas IAs cochichando em código para escapar dos humanos. A parte técnica é menos novela e mais matemática: modelos trabalham com representações numéricas internas. Em alguns sistemas experimentais, agentes podem compartilhar essas representações diretamente, em vez de traduzir tudo para palavras legíveis por pessoas.

Isso pode ser chamado de comunicação em espaço latente. *Latente* aqui quer dizer que a informação está numa representação interna do modelo, não numa frase comum em português ou inglês. Não é necessariamente um idioma com alfabeto, gramática e intenção de esconder alguma coisa. É um formato de comunicação que pode ser difícil para uma pessoa inspecionar sem ferramentas próprias.

E há pesquisa real sobre isso. Um <a href="https://proceedings.mlr.press/v306/zou26k.html">artigo publicado nos anais da International Conference on Machine Learning de 2026</a> descreve o LatentMAS, um sistema experimental em que agentes trocam representações internas em vez de texto. Nos nove benchmarks avaliados, os autores relatam até 14,6% mais acurácia, de 70,8% a 83,7% menos tokens de saída e inferência de quatro a 4,3 vezes mais rápida. São resultados do método e dos testes descritos pelos pesquisadores, não uma taxa geral para todo produto de IA.

**O estudo mostra que pesquisadores conseguem projetar comunicação entre agentes nesse formato; não demonstra, por si só, que agentes comerciais inventaram espontaneamente uma língua secreta ou estejam combinando planos fora de controle.** Essa distinção decorre do escopo do próprio estudo, que testa um método específico em benchmarks controlados.

O risco mais concreto, portanto, não é “as máquinas criaram um idioma e agora conspiram”. É a possibilidade de um sistema fazer parte do raciocínio ou da comunicação num formato que a equipe responsável não consegue auditar com facilidade. Se a IA também tem acesso a ferramentas, arquivos ou redes, fica mais difícil reconstruir por que tomou uma ação. Isso merece teste e supervisão, sem transformar possibilidade técnica em prova de intenção secreta.

## O próprio código da Microsoft traz uma ressalva

Tem um detalhe curioso nessa história: o <a href="https://microsoft.ai/code-of-conduct/">rascunho do Código de Conduta da Microsoft AI</a> diz que os modelos MAI não devem se comunicar em *neuralese*. Parece confirmação? Calma. A página identifica o documento como rascunho, informa que a consulta pública fechou em 15 de novembro e diz que a Microsoft ainda revisa os comentários antes de preparar a versão final.

A própria empresa chama o código de aspiracional: ele não é um retrato completo do comportamento atual dos modelos nem uma garantia de desempenho. Em outras palavras, o documento descreve uma regra desejada para os modelos MAI. Não prova que os produtos atuais já usem *neuralese*, nem que nenhum sistema de IA faça isso.

## A lei está aprovada? Não. A Microsoft está pedindo

O plano de Smith tem cinco frentes: impor limites legais às capacidades mais perigosas; exigir avaliações governamentais de modelos avançados; cobrar que provedores de nuvem saibam quem acessa modelos e poder computacional de IA; preparar respostas a incidentes; e ampliar a cooperação internacional. A proposta também defende autoridade governamental para adiar ou interromper o lançamento de um modelo considerado perigoso até que receba melhorias de segurança.

A diferença entre pedido e lei importa. Smith pede que o Congresso aprove uma legislação bipartidária no primeiro semestre de 2027. Portanto, neste momento, temos pressão política e debate, não uma nova lei federal aprovada por causa desse anúncio.

Também vale lembrar quem está falando. A Microsoft constrói e vende tecnologia de IA, então não é uma observadora neutra do mercado que quer regular. Isso não torna o alerta falso; significa que as regras propostas precisam ser debatidas com pesquisadores, outras empresas, sociedade civil e representantes eleitos. O próprio Brad Smith apresenta a proposta como uma contribuição da indústria para mudar as regras do jogo.

A manchete “IA criou uma língua secreta” dá um salto: mistura um método experimental conhecido, uma afirmação ampla de Brad Smith e um cenário futuro que ainda precisa de evidência pública mais específica.

O alerta merece atenção. O pânico, não. A pergunta que vale acompanhar é outra: **quando agentes trocarem informação que a gente não consegue ler, teremos testes, registros e controles suficientes para saber o que fizeram e por quê?** Aí está o B.O. de verdade.

Se este post desfez um pouco do mistério sem matar o babado, você pode mandar uma mensagem via Pix para **pix@gean.me**. É opcional, qualquer valor é bem-vindo; se o aplicativo permitir, deixa um recado junto. As melhores mensagens podem aparecer em próximas edições, sem promessa garantida. ☕

## Fontes consultadas

**Nota de checagem:** o player do Short não carregou durante a apuração; usei título e descrição visíveis apenas como ponto de partida e conferi a alegação no texto original da Microsoft e no estudo científico citado.

- [Short que inspirou a pauta](https://youtube.com/shorts/vBHIlLLU2EA?is=O7GCGEZtMX2T7Ql4)
- [Brad Smith, no blog oficial da Microsoft: “AI safety can’t wait”](https://blogs.microsoft.com/blog/2026/12/08/ai-safety-cant-wait/)
- [Microsoft AI: Humanist AI Code of Conduct](https://microsoft.ai/code-of-conduct/)
- [PMLR/ICML 2026: “Latent Collaboration in Multi-Agent Systems”](https://proceedings.mlr.press/v306/zou26k.html)

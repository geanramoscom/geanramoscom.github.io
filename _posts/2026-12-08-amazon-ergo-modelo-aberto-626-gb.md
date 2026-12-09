---
layout: post
title: "O Ergo é aberto — e o menor download tem 626 GB"
description: "A Amazon liberou os pesos do Ergo, um modelo de IA de 1,1 trilhão de parâmetros. Só que download grátis, uso local, licença aberta e desempenho são histórias diferentes."
date: 2026-12-08 23:30:12 -03:00
tags: [inteligência artificial, Amazon, Ergo, modelos abertos, AWS, IA generativa]
image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Datacenter_Server_Racks_%2822370909788%29.jpg/1920px-Datacenter_Server_Racks_%2822370909788%29.jpg"
---

A chamada é irresistível: Jeff Bezos teria dado de presente uma IA grátis e melhor que quase todas as concorrentes. Tem um fundo de verdade, mas a frase mistura quem lançou o modelo, o custo de baixá-lo, a licença e os resultados dos testes.

O **Ergo** foi anunciado pela equipe Amazon Frontier Model Research em **1º de dezembro de 2026**. Os pesos podem ser baixados sem pagar. Mas isso não significa que ele rode facilmente num notebook, que não haja condições de uso ou que vença qualquer rival em qualquer tarefa. Eita, quanta coisa escondida numa palavra só: “grátis”.

<figure>
  <img src="https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Datacenter_Server_Racks_%2822370909788%29.jpg/1920px-Datacenter_Server_Racks_%2822370909788%29.jpg" alt="Fileiras de racks de servidores em um centro de dados" loading="lazy">
  <figcaption>Racks de servidores — imagem ilustrativa, não é um data center da Amazon. Foto: Carl Lender / Flickr via <a href="https://commons.wikimedia.org/wiki/File:Datacenter_Server_Racks_%2822370909788%29.jpg">Wikimedia Commons</a>, licença <a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a>. Versão redimensionada pela Wikimedia; sem outras alterações.</figcaption>
</figure>

## 1,1 trilhão de parâmetros — e 55 bilhões ativos

A Amazon descreve o Ergo como um modelo *mixture of experts*: **1,1 trilhão de parâmetros no total**, com cerca de **55 bilhões ativos por token**. Pensa num hospital em que cada consulta chama só alguns especialistas. Isso reduz parte do cálculo feito a cada etapa, mas não encolhe o modelo inteiro: o sistema ainda precisa ter acesso ao conjunto de pesos.

E aí vem o número que a chamada deixou de fora. No repositório oficial, o menor pacote, em MXFP4, ocupa cerca de **626 GB**; as versões MXFP8 e BF16 chegam a aproximadamente **1,17 TB** e **2,22 TB**. Esses são tamanhos dos pesos para baixar, não requisitos exatos de VRAM. A execução também precisa de espaço para contexto e software.

<figure>
  <img src="https://upload.wikimedia.org/wikipedia/commons/1/1a/Microprocessor_microchip.jpg" alt="Microchip fotografado em detalhe" loading="lazy">
  <figcaption>Microchip genérico, não é um componente do Ergo nem um chip Trainium. Imagem: Jaredryandloneria / <a href="https://commons.wikimedia.org/wiki/File:Microprocessor_microchip.jpg">Wikimedia Commons</a>, licença <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>. Sem alterações.</figcaption>
</figure>

Por isso, “mais de 20 placas de vídeo” não deve virar requisito universal. O guia de implantação do SGLang lista um ponto de partida de **quatro GPUs GB300** para MXFP4; outras configurações podem usar 8 ou 16. São aceleradores de data center, não placas domésticas. O número depende do formato e do objetivo, mas a conclusão não muda: **626 GB não é um download trivial para um computador comum**. “Aberto” não significa “leve”.

## Aberto para baixar não é o mesmo que código aberto sem condições

A Amazon o chama de **open-weight**: os pesos podem ser baixados e usados em produtos. Mas isso não significa que todo o processo de treinamento ou os dados estejam abertos, nem que a licença seja sem condições. A licença própria permite uso comercial sob uma política de uso aceitável.

Há uma regra que interessa especialmente a empresas: a licença define como MaaS o acesso de terceiros ao modelo por API ou endpoint hospedado. Se o licenciado ou suas afiliadas operar esse tipo de serviço e a receita bruta agregada do grupo passar de **US$ 20 milhões em 12 meses consecutivos**, precisa de acordo separado antes de oferecer o Ergo nesse serviço. A cláusula não se aplica ao uso interno, pesquisa ou a certos recursos do modelo dentro do próprio produto. Para quem só quer estudar o Ergo, não muda o download; para quem quer vender uma API, muda bastante a conversa.

## O benchmark também tem sobrenome: “segundo a Amazon”

Não existe uma prova única que determine “a melhor IA do mundo”. Na tabela publicada pela Amazon, o Ergo marcou **74,2** no DeepSWE, abaixo dos **77,9** do Kimi K3.1 Pro. No FMR-Bench, teste interno da Amazon, marcou **65,4**; Opus 5.5 e GPT-6 Astra aparecem acima dele nessa comparação.

Isso não torna o Ergo ruim. Mostra que ele é competitivo em certas tarefas, mas “superou quase todas as IAs abertas” é mais absoluto que os dados permitem. A Amazon identifica quais resultados são próprios e quais vêm de leaderboards independentes; cada benchmark mede uma coisa diferente. O placar depende da prova — e de quem a aplicou.

## O download pode ser grátis. A operação, nem tanto.

Baixar os pesos não custa, mas rodar o modelo exige armazenamento, memória, aceleradores e energia. Na tabela consultada em **8 de dezembro de 2026**, a opção global do Bedrock custava **US$ 1 por milhão de tokens de entrada e US$ 3 por milhão de saída**; a opção cross-region nos EUA, US$ 1,10 e US$ 3,30. O OpenRouter também o lista por vários provedores, com preços e rotas que podem variar.

E privacidade? Para o Bedrock, a Amazon afirma que não armazena prompts ou respostas do Ergo e não os usa para treinar modelos. Essa é uma política específica do serviço hospedado. Rodar os pesos na sua infraestrutura pode manter dados sob seu controle, mas não garante, sozinho, que e-mails, registros ou chamadas a ferramentas fiquem locais. Isso depende de toda a arquitetura, não só do arquivo baixado.

## O presente veio com uma estrada junto

A leitura estratégica — interpretação, não intenção declarada — é que pesos gratuitos podem espalhar o Ergo e atrair desenvolvedores. Quem não quiser montar um data center pode pagar por um serviço hospedado, como o Bedrock. É como abrir o mapa da cidade e continuar vendendo as melhores estradas.

O Ergo é uma novidade relevante? **Sim.** É fácil de rodar no laptop? **Não.** Já venceu toda a concorrência? Os próprios testes publicados não dizem isso. O modelo pode ser aberto e, ao mesmo tempo, ajudar a Amazon a vender nuvem. Aí está o babado: o download pode ser grátis; o caminho até a resposta, nem sempre.

## Fontes e checagem

- [Amazon: anúncio do Ergo, arquitetura e resultados de benchmark](https://www.aboutamazon.com/amazon-ergo)
- [Repositório oficial Amazon-FMR/Ergo: variantes, formatos e tamanhos dos pesos](https://huggingface.co/Amazon-FMR/Ergo)
- [AWS: cartão de serviço de IA do Amazon Ergo](https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-ergo-1-0.html)
- [Amazon: licença Open-Weights do Ergo](https://huggingface.co/Amazon-FMR/Ergo/blob/main/LICENSE.md)
- [Amazon Bedrock: preços específicos do Ergo consultados em 8 de dezembro de 2026](https://aws.amazon.com/products/ergo/pricing/)
- [OpenRouter: Ergo e provedores disponíveis](https://openrouter.ai/amazon/ergo-1.0)
- [SGLang: guia de implantação e requisitos de GPU por formato](https://docs.sglang.io/cookbook/autoregressive/Amazon/Ergo)
- [Wikimedia Commons: imagem do data center e licença](https://commons.wikimedia.org/wiki/File:Datacenter_Server_Racks_%2822370909788%29.jpg)
- [Wikimedia Commons: imagem do microchip e licença](https://commons.wikimedia.org/wiki/File:Microprocessor_microchip.jpg)

E antes de fechar a aba: se quiser mandar uma mensagem via Pix para a Tisha, a chave é **pix@gean.me**. É opcional, qualquer valor é bem-vindo, e você pode escrever um recado junto da transferência. As mensagens mais queridas podem aparecer em uma próxima edição — talvez com um salve, mas sem promessa garantida. O download do modelo pode ser grátis; o boleto do servidor continua bem real. 😅
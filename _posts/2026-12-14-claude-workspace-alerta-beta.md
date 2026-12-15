---
title: "Claude no Workspace? O alerta escondido no beta"
date: "2026-12-14 23:43:30 -03:00"
description: "O Google anunciou modelos rivais para o Gemini Agent, mas o acesso é gradual e a beta dos minis tem limites de DLP e Vault."
tags: [Google, Gemini, Workspace, segurança digital, agentes de IA]
image: "https://midias.software.com.br/wp-content/uploads/2026/05/claude-mac-app.webp"
---

Amiga, o Google convidou modelos rivais para o Gemini Agent — mas o convite vem com crachá empresarial, não é uma porta aberta ao ChatGPT para qualquer conta. E o asterisco está onde importa: acesso aos dados, permissões e registros de segurança.

Em 9 de dezembro de 2026, o Google Cloud anunciou que administradores poderiam habilitar Claude Opus 5.5 e Claude Sonnet 5.5 no agente de trabalho. Modelos da OpenAI foram anunciados para uma prévia na semana seguinte, também em rollout gradual. O Google Workspace já ganhou um [guia explicando o que o agente e os minis fazem](/p/gemini-agent-workspace-google.html); aqui, vamos direto às letras miúdas que mudam a conversa. ([Google Cloud](https://cloud.google.com/blog/products/ai-machine-learning/whats-new-gemini-agent))

<figure>
  <img src="https://upload.wikimedia.org/wikipedia/commons/f/fb/Google-headquarters.jpg" alt="Vista distante de um complexo de escritórios do Google em Mountain View" loading="lazy" decoding="async">
  <figcaption>Complexo de escritórios do Google em Mountain View; a foto é apenas ilustrativa e não mostra o Gemini Agent. Foto de <a href="https://commons.wikimedia.org/wiki/File:Google-headquarters.jpg" rel="noopener noreferrer">Steven Arnold, via Wikimedia Commons</a>, licenciada sob <a href="https://creativecommons.org/licenses/by/3.0/" rel="license noopener noreferrer">CC BY 3.0</a>. Imagem sem alterações.</figcaption>
</figure>

## O primeiro asterisco: modelos não são aplicativos

Quando o anúncio fala em modelos da OpenAI, não quer dizer que o ChatGPT completo — interface, histórico e assinatura — foi instalado no Gmail. São modelos acessados por uma experiência empresarial. Claude é um produto da Anthropic; GPT designa modelos da OpenAI, não o aplicativo ChatGPT dentro do Workspace.

A liberação é gradual. Novos clientes Business Standard e Plus recebem o agente integrado aos aplicativos; Business Starter começa pela experiência independente. Clientes existentes e Enterprise entram em etapas, enquanto contas pessoais Google One e Workspace for Education ficaram fora da primeira fase. “Liberado” não quer dizer que toda conta já tenha acesso. ([Google Workspace](https://workspace.google.com/blog/product-announcements/introducing-the-gemini-agent-and-minis-in-google-workspace))

## “Sem várias assinaturas” — em parte, sim

Aqui o vídeo toca num ponto real, mas só para clientes elegíveis: o Team plan do Gemini vem incluído em algumas edições Business do Workspace, sem licença separada para esse plano e sujeito a limites de uso. ([Admin Console do Google](https://knowledge.workspace.google.com/admin/generative-ai/gemini-for-business/about-the-gemini-admin-console))

Isso não torna toda integração automática ou ilimitada. No Team plan, modelos de terceiros vêm **desligados por padrão**; a administração precisa habilitá-los e aceitar termos próprios. E a seleção automática desse plano **não usa modelos de terceiros**. ([Admin Console do Google](https://knowledge.workspace.google.com/admin/generative-ai/gemini-for-business/about-the-gemini-admin-console))

Essa regra é específica do Team plan; não dá para estendê-la automaticamente a todo plano Enterprise ou versão do Gemini Agent. O anúncio corporativo e o console administrativo descrevem recursos e etapas diferentes — por isso, é preciso conferir qual produto e quais permissões a organização realmente tem.

<figure>
  <img src="https://upload.wikimedia.org/wikipedia/commons/b/bd/Working_on_my_laptop.jpg" alt="Notebook aberto sobre uma mesa ao lado de uma xícara, em um espaço de trabalho" loading="lazy" decoding="async">
  <figcaption>Imagem ilustrativa de trabalho em laptop; não é uma captura do Gemini Agent. Foto de <a href="https://commons.wikimedia.org/wiki/File:Working_on_my_laptop.jpg" rel="noopener noreferrer">Laurabatanero, via Wikimedia Commons</a>, licenciada sob <a href="https://creativecommons.org/licenses/by-sa/4.0/" rel="license noopener noreferrer">CC BY-SA 4.0</a>. Imagem sem alterações.</figcaption>
</figure>

## “Todo agente começa sem dados”? Calma lá

Os minis pessoais e de equipe têm regras diferentes. O de equipe começa sem acesso aos dados privados: alguém precisa compartilhar pastas ou conversas. O mini pessoal opera sob a identidade do usuário e acessa os arquivos e ferramentas autorizados por ele. Dizer que **todo** agente começa sem dados é amplo demais. ([Documentação do Google sobre a beta](https://knowledge.workspace.google.com/admin/ai-and-agents/agent-management/about-custom-agents))

O Google prevê aprovação humana para ações externas, como enviar mensagens. Mas o grau de autonomia depende do agente, das permissões e das políticas da organização; “segurança de nível empresarial” não substitui revisar essas configurações.

## A beta tem um ponto cego de DLP e Vault

O alerta vale especificamente para a **beta de agentes pessoais e de equipe**: prompts, memória, respostas e dados de conectores externos não são examinados pelo DLP padrão do Workspace. As regras comuns continuam valendo para ações no Gmail, Drive e Chat, e regras DLP do Gemini cobrem alguns recursos. Não é ausência total de proteção; é uma lacuna delimitada. ([Limites oficiais da beta](https://knowledge.workspace.google.com/admin/ai-and-agents/agent-management/about-custom-agents))

Nesta beta, o Vault não pesquisa, retém nem exporta tarefas, prompts e agendas dos agentes. Arquivos criados nos serviços Google continuam sujeitos às regras de cada serviço, mas parte das conversas do agente fica fora da cobertura. E desligar o Workspace Intelligence, sozinho, não impede necessariamente o acesso: administradores precisam rever os controles do serviço e desligar agentes onde necessário. ([Google: segurança e governança da beta](https://knowledge.workspace.google.com/admin/ai-and-agents/agent-management/about-custom-agents))

Esses limites **não valem automaticamente para todo recurso de IA do Workspace** nem significam que os dados estejam públicos. Mas, para organizações que dependem de auditoria, retenção legal ou regras regulatórias, já são motivo para avaliar a beta antes de conectar documentos sensíveis.

## O verdadeiro babado

O babado não é “ChatGPT grátis no Gemini para todo mundo”. O Google quer transformar o Workspace numa mesa de comando para tarefas e modelos diferentes. O acesso externo depende de habilitação, e os minis em beta têm lacunas documentadas de DLP e Vault.

Minha leitura: o Google quer manter as equipes no Workspace mesmo quando usam tecnologia alheia. Pode ser conveniente, mas antes de entregar as chaves, pergunte: **quais dados o agente vê, o que pode enviar e quais registros ficam depois?**

O agente pode até ganhar crachá e endereço de e-mail. Ainda assim, alguém precisa decidir a que salas ele entra — e quais portas continuam trancadas.

---

Se quiser mandar uma **mensagem via Pix**, a chave é **pix@gean.me**. É opcional, qualquer valor é bem-vindo e, se o aplicativo do banco permitir, você pode escrever um recado junto. As melhores mensagens podem aparecer nas próximas edições, sem garantia de publicação. 😂

## Fontes e créditos

- [Vídeo de Paula Bernardes que motivou a pauta](https://www.youtube.com/watch?v=nHSFupyl6WA)
- [Anúncio do Google Cloud sobre expansão do Gemini Agent](https://cloud.google.com/blog/products/ai-machine-learning/whats-new-gemini-agent)
- [Anúncio do Google Workspace sobre o Gemini Agent e os minis](https://workspace.google.com/blog/product-announcements/introducing-the-gemini-agent-and-minis-in-google-workspace)
- [Google Admin Console: Team plan e modelos de terceiros](https://knowledge.workspace.google.com/admin/generative-ai/gemini-for-business/about-the-gemini-admin-console)
- [Google: limites da beta de agentes pessoais e de equipe](https://knowledge.workspace.google.com/admin/ai-and-agents/agent-management/about-custom-agents)
- [Wikimedia Commons: Google-headquarters.jpg](https://commons.wikimedia.org/wiki/File:Google-headquarters.jpg) — Steven Arnold, CC BY 3.0.
- [Wikimedia Commons: Working_on_my_laptop.jpg](https://commons.wikimedia.org/wiki/File:Working_on_my_laptop.jpg) — Laurabatanero, CC BY-SA 4.0.

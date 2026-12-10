# Gean Ramos — v3

Blog em Jekyll (GitHub Pages) reconstruído do zero.

## Regras do tema
- **Ícones:** Font Awesome 7.3.1 via [cdnjs](https://cdnjs.com/libraries/font-awesome).
- **Estilos utilitários:** Tailwind CSS 2.2.19 via [cdnjs](https://cdnjs.com/libraries/tailwindcss) (última versão publicada no cdnjs como folha de estilo pronta). Nada para compilar.
- **Fontes:** Google Fonts — Fraunces (títulos), Inter (texto) e JetBrains Mono (código).
- **Bordas:** todo arredondamento usa `4px` (variável `--radius` em `assets/css/site.css`).
- **Temas:** claro e escuro, escolhidos pelo leitor no botão sol/lua do cabeçalho. A escolha fica salva no navegador; sem escolha, segue o sistema.

## Estrutura
- `_layouts/`: `default`, `home`, `post`, `page`, `archive`
- `_includes/`: `head`, `header`, `theme-toggle`, `footer`, `post-card`, `newsletter`, `share-buttons`, `search`
- `assets/css/site.css`: cores dos dois temas (variáveis CSS), tipografia e componentes
- `assets/js/site.js`: tema, menu móvel, busca, compartilhar, copiar código, progresso de leitura
- `assets/js/math.js` (KaTeX) e `plyr-init.js` (vídeo) carregados só quando necessários

## Front matter dos posts
```yaml
title: "Título"
description: "Resumo usado no card e no SEO"
img: "https://…/capa.jpg"   # opcional: capa
tags: [IA, tecnologia]
video_player: plyr          # opcional
```

## Rodar localmente
```
bundle install
bundle exec jekyll serve
```

# Instruções para o GitHub Copilot

## Contexto do projeto
Este é um app web estático para criação de histórias baseado no framework **Pip Decks Storyteller Tactics**.
Leia os arquivos em `docs/` antes de sugerir código.

## Stack obrigatória
- HTML5 + CSS3 + JavaScript ES6+ vanilla
- Sem frameworks JS, sem bundlers, sem dependências externas
- Persistência exclusivamente via `localStorage`
- O app deve funcionar abrindo `index.html` diretamente no navegador

## Padrões de código

### JavaScript
- Sempre usar `'use strict'`
- Funções nomeadas e pequenas (máximo 20 linhas por função)
- Dados das táticas vêm SEMPRE de `data/tactics.js` — nunca hardcoded
- Para manipular DOM, preferir criar elementos com `document.createElement` em vez de `innerHTML` com dados do usuário
- Nomear funções com verbos: `renderTacticList()`, `saveStory()`, `loadStoryBank()`

### CSS
- Usar variáveis CSS (`--color-primary`, etc.) definidas em `:root`
- Mobile-first: estilos base para mobile, media queries para desktop
- Classes BEM simplificado: `.tactic-card`, `.tactic-card__title`, `.tactic-card--active`

### HTML
- Semântico: usar `<main>`, `<section>`, `<article>`, `<nav>`, `<header>`
- Acessibilidade: `aria-label`, `role` quando necessário
- Uma única página (SPA manual com exibição/ocultação de seções via JS)

## Estrutura de módulos em app.js
```javascript
// Seções lógicas do app.js:
// 1. STATE — objeto central de estado da aplicação
// 2. RENDER — funções que atualizam o DOM
// 3. HANDLERS — funções que respondem a eventos do usuário  
// 4. STORAGE — funções de leitura/escrita no localStorage
// 5. INIT — inicialização do app ao carregar a página
```

## Comportamentos esperados
- Ao clicar em uma tática → mostrar seção de perguntas, esconder lista
- Ao responder todas as perguntas → montar história usando `storyTemplate` da tática
- Ao salvar → adicionar ao `storyBank` no localStorage com timestamp e UUID
- Ao abrir o app → verificar localStorage e carregar Story Bank existente
- Navegação por seções: apenas uma seção visível por vez (classe `hidden` no CSS)

## O que NÃO sugerir
- Fetch para APIs externas
- npm packages ou imports de CDN (exceto fontes do Google Fonts se necessário)
- Frameworks como React, Vue, Alpine.js
- Banco de dados, cookies ou sessionStorage
- Código de autenticação

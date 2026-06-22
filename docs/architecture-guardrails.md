# Arquitetura e Guardrails Técnicos

## Stack
| Camada | Tecnologia |
|--------|-----------|
| Interface | HTML5 semântico |
| Estilo | CSS3 (variáveis CSS, Flexbox, Grid) |
| Lógica | JavaScript ES6+ (vanilla, sem frameworks) |
| Persistência | `localStorage` do navegador |
| Deploy | Arquivos estáticos (GitHub Pages / Netlify) |

## Estrutura de arquivos
```
storyteller-app/
├── index.html          ← ponto de entrada único
├── style.css           ← todos os estilos
├── app.js              ← lógica da aplicação
└── data/
    └── tactics.js      ← dados das táticas em JSON
```

## Guardrails técnicos

### O que DEVE ser seguido
- Todo o conteúdo dos dados fica em `data/tactics.js` — nunca hardcoded no HTML ou JS
- Nenhuma dependência externa (sem jQuery, sem Bootstrap, sem CDN obrigatório)
- Sem chamadas fetch/XHR para APIs externas
- `localStorage` é a única forma de persistência
- O app deve funcionar offline (abrir o index.html diretamente no navegador)
- JavaScript no modo `'use strict'`
- Separação clara: dados em `tactics.js`, lógica em `app.js`, apresentação em `style.css`

### O que NÃO deve ser feito
- Não usar frameworks JS (React, Vue, Angular)
- Não adicionar bundlers (Webpack, Vite) sem necessidade clara
- Não fazer chamadas a APIs externas
- Não armazenar dados sensíveis no localStorage
- Não usar `innerHTML` com dados do usuário diretamente (prevenção XSS) — usar `textContent` ou criar elementos DOM

## Modelo de dados no localStorage
```json
{
  "storyBank": [
    {
      "id": "uuid-gerado",
      "title": "Título da história",
      "tacticId": "man-in-a-hole",
      "tacticName": "Man in a Hole",
      "answers": ["resposta 1", "resposta 2", "resposta 3", "resposta 4"],
      "story": "Texto montado da história",
      "createdAt": "2026-06-22T12:00:00Z"
    }
  ]
}
```

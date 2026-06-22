# Referência das Táticas — Storyteller Tactics (Pip Decks)

## Categorias do deck
O deck possui 54 cartas organizadas em 8 categorias:
`Concept` · `Explore` · `Character` · `Function` · `Structure` · `Style` · `Organise` · `Recipes`

---

## Desert Island Cards (as 7 táticas essenciais)
Estas são as 7 cartas prioritárias para implementação no MVP.

### 1. The Dragon and the City
- **Categoria:** Concept
- **Objetivo:** Enquadrar seu trabalho como uma aventura épica com herói e vilão
- **Quando usar:** Pitch, apresentações motivacionais, comunicação de missão
- **Perguntas guia:**
  1. Qual é a "cidade" (o que você quer proteger ou construir)?
  2. Qual é o "dragão" (o problema ou ameaça)?
  3. Quem é o herói da história?
  4. Como o herói derrota o dragão?

### 2. Story Listening
- **Categoria:** Explore
- **Objetivo:** Transformar insights e pesquisas em histórias reais
- **Quando usar:** Pesquisa com usuários, coleta de depoimentos, empatia
- **Perguntas guia:**
  1. Quem você ouviu? Qual era o contexto dessa pessoa?
  2. Qual problema ou situação ela descreveu?
  3. O que ela sentiu durante essa situação?
  4. O que essa história revela sobre o que as pessoas realmente precisam?

### 3. Trust Me, I'm an Expert
- **Categoria:** Character
- **Objetivo:** Criar conexão com a audiência mostrando sua jornada de aprendizado
- **Quando usar:** Apresentações de autoridade, LinkedIn, bio profissional
- **Perguntas guia:**
  1. Qual foi o momento em que você NÃO sabia o que sabe hoje?
  2. O que aconteceu que te forçou a aprender?
  3. Qual foi o erro ou falha que te ensinou mais?
  4. O que você sabe hoje que mudou tudo?

### 4. Pitch Perfect
- **Categoria:** Function
- **Objetivo:** Convencer pessoas a apoiarem sua ideia
- **Quando usar:** Vendas, propostas, reuniões de aprovação
- **Perguntas guia:**
  1. Qual é a situação atual (o problema que existe hoje)?
  2. Por que isso é um problema real e urgente?
  3. Qual é a sua solução?
  4. O que muda no mundo se sua ideia for aprovada?

### 5. Man in a Hole
- **Categoria:** Structure
- **Objetivo:** Dar estrutura dramática à história com queda e recuperação
- **Quando usar:** Qualquer narrativa com conflito e resolução
- **Perguntas guia:**
  1. Quem é o personagem e qual era sua situação normal?
  2. Qual foi o problema ou desafio que o jogou no "buraco"?
  3. Como a situação piorou antes de melhorar?
  4. Como ele saiu do buraco? O que aprendeu?

### 6. Movie Time
- **Categoria:** Style
- **Objetivo:** Ajudar a audiência a visualizar o que você quer dizer com cenas concretas
- **Quando usar:** Apresentações abstratas, explicar conceitos complexos
- **Perguntas guia:**
  1. Se isso fosse uma cena de filme, onde ela aconteceria?
  2. Quem estaria nessa cena e o que estaria fazendo?
  3. O que a câmera mostraria para transmitir a emoção da situação?
  4. Como a cena termina e o que o espectador sente?

### 7. Story Bank
- **Categoria:** Organise
- **Objetivo:** Registrar e organizar histórias para não perdê-las
- **Quando usar:** Gestão contínua do repertório de histórias
- **Perguntas guia:**
  1. Qual é o título que identifica essa história?
  2. Em que situações você usaria essa história?
  3. Qual é a mensagem central que ela transmite?
  4. Quais são os detalhes marcantes que não podem ser esquecidos?

---

## Recipe Cards (Receitas de Workshop)
Cada Recipe combina 5 táticas para um workshop de ~90 minutos.

| Recipe | Objetivo | Táticas principais |
|--------|----------|--------------------|
| Stories that Sell | Vender produtos/serviços com histórias | Pitch Perfect, Dragon & City, Man in a Hole |
| Stories that Convince | Persuadir pessoas céticas | Trust Me Expert, Story Listening, Pitch Perfect |
| Stories that Inspire | Motivar equipes e audiências | Dragon & City, Movie Time, Man in a Hole |

---

## Estrutura do objeto de tática em `tactics.js`
```javascript
{
  id: "man-in-a-hole",          // slug único
  category: "Structure",        // categoria do deck
  name: "Man in a Hole",        // nome exibido
  tagline: "Estrutura dramática com queda e recuperação",
  description: "Descrição completa da tática...",
  whenToUse: "Qualquer narrativa com conflito e resolução",
  isDesertIsland: true,         // se é uma das 7 cartas essenciais
  questions: [                  // perguntas guia para o usuário
    { id: 1, label: "Quem é o personagem e qual era sua situação normal?" },
    { id: 2, label: "Qual foi o problema que o jogou no buraco?" },
    { id: 3, label: "Como a situação piorou?" },
    { id: 4, label: "Como ele saiu do buraco? O que aprendeu?" }
  ],
  storyTemplate: "{{r1}}. Mas então, {{r2}}. A situação piorou: {{r3}}. No fim, {{r4}}."
}
```

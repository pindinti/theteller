// data/tactics.js
// Pip Decks Storyteller Tactics — 54 cartas completas
// Referência: https://pipdecks.com/pages/storyteller-tactics
'use strict';

const TACTICS = [

  // ─────────────────────────────────────────
  // CONCEPT (10 cartas)
  // ─────────────────────────────────────────
  {
    id: "dragon-and-city",
    category: "Concept",
    name: "The Dragon & the City",
    tagline: "Explique seu projeto como uma aventura épica",
    whenToUse: "Pitch, apresentações motivacionais, comunicação de missão",
    isDesertIsland: true,
    questions: [
      { id: 1, label: "Qual é a 'cidade'? (o que você quer proteger ou construir)" },
      { id: 2, label: "Qual é o 'dragão'? (o problema ou ameaça)" },
      { id: 3, label: "Quem é o herói da história?" },
      { id: 4, label: "Como o herói derrota o dragão?" }
    ],
    storyTemplate: "Existe {r1}. Mas há um dragão ameaçando tudo isso: {r2}. O herói dessa história é {r3}. E o plano para derrotar o dragão é: {r4}."
  },
  {
    id: "three-great-conflicts",
    category: "Concept",
    name: "Three Great Conflicts",
    tagline: "Mostre como seu trabalho ajuda nas grandes batalhas da vida",
    whenToUse: "Comunicação de propósito, marketing, apresentações de impacto",
    isDesertIsland: false,
    questions: [
      { id: 1, label: "Qual é o conflito humano universal que sua ideia toca? (ex: segurança vs. risco, liberdade vs. controle)" },
      { id: 2, label: "Como esse conflito aparece na vida do seu público?" },
      { id: 3, label: "Como sua ideia ou projeto ajuda a resolver esse conflito?" },
      { id: 4, label: "O que muda para as pessoas depois que esse conflito é resolvido?" }
    ],
    storyTemplate: "Existe um conflito profundo que todos enfrentamos: {r1}. Para o nosso público, isso aparece assim: {r2}. Nossa proposta atua diretamente nisso: {r3}. O resultado é que {r4}."
  },
  {
    id: "order-and-chaos",
    category: "Concept",
    name: "Order & Chaos",
    tagline: "Mostre como seu projeto impõe ordem ao caos — ou desafia um sistema rígido",
    whenToUse: "Apresentar missão de produto, justificar mudança organizacional",
    isDesertIsland: false,
    questions: [
      { id: 1, label: "Qual é o caos atual (ou o sistema excessivamente rígido)?" },
      { id: 2, label: "Por que esse estado atual é problemático?" },
      { id: 3, label: "O que sua ideia ou projeto faz para mudar isso?" },
      { id: 4, label: "Como o mundo fica depois da mudança?" }
    ],
    storyTemplate: "O cenário atual é caótico: {r1}. Isso é problemático porque {r2}. Nossa abordagem muda isso ao {r3}. O resultado é um novo estado onde {r4}."
  },
  {
    id: "secrets-and-puzzles",
    category: "Concept",
    name: "Secrets & Puzzles",
    tagline: "Prenda a atenção prometendo um segredo ou um enigma a resolver",
    whenToUse: "Abertura de apresentações, títulos de conteúdo, hooks de comunicação",
    isDesertIsland: false,
    questions: [
      { id: 1, label: "Qual é o segredo ou enigma que você vai revelar?" },
      { id: 2, label: "Por que esse segredo é surpreendente ou contraintuitivo?" },
      { id: 3, label: "Qual é a jornada até a revelação?" },
      { id: 4, label: "O que a audiência aprende ou ganha com a revelação?" }
    ],
    storyTemplate: "Existe um segredo que poucas pessoas conhecem: {r1}. O que torna isso surpreendente é que {r2}. A jornada até descobrir isso foi {r3}. E o que você leva dessa revelação é: {r4}."
  },
  {
    id: "rules-cheats-rebels",
    category: "Concept",
    name: "Rules, Cheats & Rebels",
    tagline: "Apresente uma regra — e mostre alguém a quebrando",
    whenToUse: "Histórias de inovação, disrupção, cases de mudança de paradigma",
    isDesertIsland: false,
    questions: [
      { id: 1, label: "Qual é a regra estabelecida que todos seguem?" },
      { id: 2, label: "Quem quebrou essa regra e como?" },
      { id: 3, label: "Qual foi a reação das pessoas ao ver a regra sendo quebrada?" },
      { id: 4, label: "O rebelde foi punido ou vindicado? O que isso diz sobre a regra?" }
    ],
    storyTemplate: "A regra era clara: {r1}. Então {r2}. A reação foi {r3}. No fim, {r4} — o que nos diz muito sobre se essa regra ainda faz sentido."
  },
  {
    id: "good-and-evil",
    category: "Concept",
    name: "Good & Evil",
    tagline: "Toque em sentimentos fortes de certo e errado na audiência",
    whenToUse: "Causas, advocacy, apresentações de impacto social",
    isDesertIsland: false,
    questions: [
      { id: 1, label: "Qual é o 'bem' que você defende nessa história?" },
      { id: 2, label: "Qual é o 'mal' ou injustiça que você está combatendo?" },
      { id: 3, label: "Como o conflito entre os dois se manifesta na história?" },
      { id: 4, label: "Qual é o apelo moral que você faz à audiência?" }
    ],
    storyTemplate: "Defendemos {r1}. Em oposição a isso, existe {r2}. Esse conflito aparece claramente quando {r3}. Por isso pedimos que você {r4}."
  },
  {
    id: "universal-stories",
    category: "Concept",
    name: "Universal Stories",
    tagline: "Construa sua história em fundações que todos reconhecem",
    whenToUse: "Quando precisar de identificação imediata da audiência",
    isDesertIsland: false,
    questions: [
      { id: 1, label: "Qual é a experiência humana universal que sua história toca?" },
      { id: 2, label: "Como você ancora sua história nessa experiência?" },
      { id: 3, label: "Qual personagem ou situação universal você usa como ponto de partida?" },
      { id: 4, label: "Como sua história específica se conecta ao universal?" }
    ],
    storyTemplate: "Todo mundo já viveu {r1}. Nossa história começa exatamente aí: {r2}. O ponto de partida é {r3}. E é assim que essa experiência universal se conecta ao que fazemos: {r4}."
  },
  {
    id: "curious-tales",
    category: "Concept",
    name: "Curious Tales",
    tagline: "Compartilhe o que te prende a atenção — e você prenderá a atenção dos outros",
    whenToUse: "Apresentar pesquisas, descobertas, insights de mercado",
    isDesertIsland: false,
    questions: [
      { id: 1, label: "O que genuinamente te deixou curioso nesse tema?" },
      { id: 2, label: "Qual foi o fato, dado ou situação que mais te surpreendeu?" },
      { id: 3, label: "Qual pergunta esse tema levanta que ainda não tem resposta óbvia?" },
      { id: 4, label: "Como você convida a audiência a explorar essa curiosidade junto?" }
    ],
    storyTemplate: "O que me prendeu nisso foi {r1}. O que mais me surpreendeu foi {r2}. E ainda não sabemos ao certo: {r3}. Convido vocês a explorar isso comigo porque {r4}."
  },
  {
    id: "circle-of-life",
    category: "Concept",
    name: "Circle of Life",
    tagline: "Relacione sua história aos estágios universais da vida",
    whenToUse: "Histórias de transformação, onboarding, jornadas de usuário",
    isDesertIsland: false,
    questions: [
      { id: 1, label: "Em qual estágio da vida o personagem começa? (nascimento, crescimento, crise, transformação, legado)" },
      { id: 2, label: "Qual é o evento que marca a transição para o próximo estágio?" },
      { id: 3, label: "Como o personagem muda ao longo da jornada?" },
      { id: 4, label: "O que o ciclo completo revela sobre o tema da história?" }
    ],
    storyTemplate: "No início, {r1}. O momento de virada foi {r2}. Ao longo da jornada, {r3}. E o que esse ciclo completo nos ensina é {r4}."
  },
  {
    id: "shock-of-the-old",
    category: "Concept",
    name: "Shock of the Old",
    tagline: "Busque inspiração em histórias do passado que ainda surpreendem",
    whenToUse: "Contextualizar inovação, mostrar padrões históricos, criar analogias",
    isDesertIsland: false,
    questions: [
      { id: 1, label: "Qual história do passado é surpreendentemente relevante para seu tema?" },
      { id: 2, label: "O que essa história antiga tem em comum com o problema atual?" },
      { id: 3, label: "O que podemos aprender com como as pessoas do passado resolveram isso?" },
      { id: 4, label: "Como esse olhar para o passado muda a forma de ver o presente?" }
    ],
    storyTemplate: "Voltando ao passado, encontramos uma história surpreendente: {r1}. O que ela tem em comum com hoje é {r2}. A lição que tiramos é {r3}. Isso muda nossa perspectiva porque {r4}."
  },

  // ─────────────────────────────────────────
  // EXPLORE (7 cartas)
  // ─────────────────────────────────────────
  {
    id: "story-listening",
    category: "Explore",
    name: "Story Listening",
    tagline: "Ouça histórias para extrair sabedoria e suporte das pessoas",
    whenToUse: "Pesquisa com usuários, coleta de depoimentos, entrevistas",
    isDesertIsland: true,
    questions: [
      { id: 1, label: "Quem você ouviu e qual era o contexto dessa pessoa?" },
      { id: 2, label: "Qual problema ou situação ela descreveu?" },
      { id: 3, label: "O que ela sentiu durante essa situação?" },
      { id: 4, label: "O que essa história revela sobre o que as pessoas realmente precisam?" }
    ],
    storyTemplate: "Ouvimos {r1}. Ela nos contou sobre {r2}. O que ela sentiu foi {r3}. E o que isso revela sobre as necessidades reais é {r4}."
  },
  {
    id: "emotional-dashboard",
    category: "Explore",
    name: "Emotional Dashboard",
    tagline: "Use emoções fortes como sinais para encontrar uma história",
    whenToUse: "Descoberta de insights, retrospectivas, exploração de experiências",
    isDesertIsland: false,
    questions: [
      { id: 1, label: "Qual foi a emoção mais forte que você sentiu nessa situação?" },
      { id: 2, label: "O que especificamente provocou essa emoção?" },
      { id: 3, label: "O que aconteceu depois que você sentiu essa emoção?" },
      { id: 4, label: "O que essa emoção te diz sobre o que realmente importa nessa história?" }
    ],
    storyTemplate: "A emoção mais forte que senti foi {r1}. Ela foi provocada por {r2}. Depois disso, {r3}. E o que isso me diz é que {r4}."
  },
  {
    id: "data-detectives",
    category: "Explore",
    name: "Data Detectives",
    tagline: "Embrulhe seus dados em uma história para as pessoas lembrarem",
    whenToUse: "Apresentações com dados, relatórios, dashboards",
    isDesertIsland: false,
    questions: [
      { id: 1, label: "Qual é o dado ou fato mais importante que você precisa comunicar?" },
      { id: 2, label: "Qual história real está por trás desse número?" },
      { id: 3, label: "Quem são os personagens afetados por esse dado?" },
      { id: 4, label: "Qual ação você quer que a audiência tome após entender esse dado?" }
    ],
    storyTemplate: "O número mais importante é {r1}. Por trás desse dado há uma história real: {r2}. As pessoas afetadas por isso são {r3}. E o que precisamos fazer agora é {r4}."
  },
  {
    id: "thoughtful-failures",
    category: "Explore",
    name: "Thoughtful Failures",
    tagline: "Toda falha é uma história que merece ser contada",
    whenToUse: "Retrospectivas, post-mortems, culturas de aprendizado",
    isDesertIsland: false,
    questions: [
      { id: 1, label: "O que você tentou fazer e como falhou?" },
      { id: 2, label: "O que você esperava que acontecesse versus o que realmente aconteceu?" },
      { id: 3, label: "O que essa falha te ensinou que você não aprenderia de outra forma?" },
      { id: 4, label: "Como você usaria esse aprendizado se pudesse recomeçar?" }
    ],
    storyTemplate: "Tentamos {r1}. Esperávamos {r2}, mas o que aconteceu foi diferente. O aprendizado mais valioso foi {r3}. Se pudéssemos recomeçar, {r4}."
  },
  {
    id: "thats-funny",
    category: "Explore",
    name: "That's Funny",
    tagline: "Encontre insights inesperados nos momentos 'isso é estranho'",
    whenToUse: "Pesquisa de usuários, descoberta de produto, inovação",
    isDesertIsland: false,
    questions: [
      { id: 1, label: "Qual foi o momento 'isso é estranho/engraçado' que chamou sua atenção?" },
      { id: 2, label: "Por que esse momento pareceu fora do esperado?" },
      { id: 3, label: "O que você descobriu ao investigar esse momento mais fundo?" },
      { id: 4, label: "Que oportunidade ou insight esse estranhamento revelou?" }
    ],
    storyTemplate: "Algo nos chamou a atenção: {r1}. Isso foi inesperado porque {r2}. Ao investigar, descobrimos {r3}. E o insight que isso nos trouxe foi {r4}."
  },
  {
    id: "abstractions",
    category: "Explore",
    name: "Abstractions",
    tagline: "Observe pessoas em ação — elas entendem mais do que conseguem explicar",
    whenToUse: "Pesquisa etnográfica, testes de usabilidade, observação de campo",
    isDesertIsland: false,
    questions: [
      { id: 1, label: "O que você observou as pessoas fazendo (não dizendo)?" },
      { id: 2, label: "Qual era a diferença entre o que elas diziam e o que faziam?" },
      { id: 3, label: "O que esse comportamento observado revela sobre a necessidade real?" },
      { id: 4, label: "Como essa observação muda o que você pensava sobre o problema?" }
    ],
    storyTemplate: "Observamos {r1}. Curiosamente, o que elas diziam era diferente do que faziam: {r2}. Isso revela que a necessidade real é {r3}. E isso muda nossa visão do problema porque {r4}."
  },
  {
    id: "social-proof",
    category: "Explore",
    name: "Social Proof",
    tagline: "Use o comportamento dos outros para estabelecer credibilidade",
    whenToUse: "Vendas, persuasão, construção de confiança",
    isDesertIsland: false,
    questions: [
      { id: 1, label: "Quem já acreditou ou usou sua ideia e pode validá-la?" },
      { id: 2, label: "Qual foi a transformação ou resultado que essa pessoa viveu?" },
      { id: 3, label: "Por que a audiência deveria se identificar com essa pessoa?" },
      { id: 4, label: "Como você apresenta essa prova social de forma natural e não forçada?" }
    ],
    storyTemplate: "Não somos os únicos que acreditam nisso. {r1} viveu na prática: {r2}. Você provavelmente se identifica com essa situação porque {r3}. E a forma mais honesta de apresentar isso é {r4}."
  },

  // ─────────────────────────────────────────
  // CHARACTER (6 cartas)
  // ─────────────────────────────────────────
  {
    id: "trust-me-expert",
    category: "Character",
    name: "Trust Me, I'm an Expert",
    tagline: "Conquiste confiança mostrando sua jornada de aprendizado",
    whenToUse: "Apresentações de autoridade, bio profissional, palestras",
    isDesertIsland: true,
    questions: [
      { id: 1, label: "Qual foi o momento em que você NÃO sabia o que sabe hoje?" },
      { id: 2, label: "O que aconteceu que te forçou a aprender?" },
      { id: 3, label: "Qual foi o erro ou falha que te ensinou mais?" },
      { id: 4, label: "O que você sabe hoje que mudou tudo?" }
    ],
    storyTemplate: "Houve um tempo em que {r1}. Foi quando {r2} que tudo mudou. O erro que mais me ensinou foi {r3}. Hoje sei que {r4} — e é isso que me permite ajudá-los."
  },
  {
    id: "whats-my-motivation",
    category: "Character",
    name: "What's My Motivation?",
    tagline: "Entenda o que move seu usuário ou cliente para contar a história certa",
    whenToUse: "Personas, jornada do cliente, comunicação centrada no usuário",
    isDesertIsland: false,
    questions: [
      { id: 1, label: "Quem é o personagem principal (usuário/cliente)?" },
      { id: 2, label: "O que ele quer alcançar no fundo (motivação real, além do óbvio)?" },
      { id: 3, label: "O que está impedindo ele de alcançar isso hoje?" },
      { id: 4, label: "Como sua ideia se conecta à motivação real dele?" }
    ],
    storyTemplate: "Nosso personagem é {r1}. O que ele realmente quer — além do que diz querer — é {r2}. O que está no caminho dele é {r3}. E é aí que nossa ideia entra: {r4}."
  },
  {
    id: "drive-stories",
    category: "Character",
    name: "Drive Stories",
    tagline: "Revele o que realmente te motiva para construir cultura de equipe",
    whenToUse: "Team building, onboarding, cultura organizacional",
    isDesertIsland: false,
    questions: [
      { id: 1, label: "Por que você realmente faz o que faz? (além do salário)" },
      { id: 2, label: "Qual momento da sua vida ou carreira moldou esse propósito?" },
      { id: 3, label: "O que você faria mesmo se não fosse pago?" },
      { id: 4, label: "Como esse propósito se conecta ao trabalho da equipe?" }
    ],
    storyTemplate: "O que realmente me move é {r1}. Isso foi moldado quando {r2}. Se não precisasse de dinheiro, ainda faria {r3}. E é por isso que o trabalho que fazemos juntos importa: {r4}."
  },
  {
    id: "hero-and-guide",
    category: "Character",
    name: "Hero & Guide",
    tagline: "Faça seu usuário o herói — você é o guia especialista",
    whenToUse: "Marketing, UX writing, comunicação de produto",
    isDesertIsland: false,
    questions: [
      { id: 1, label: "Quem é o herói da história? (seu usuário, não você)" },
      { id: 2, label: "Qual é a missão ou desafio que o herói enfrenta?" },
      { id: 3, label: "Como você (o guia) aparece para ajudá-lo sem roubar a cena?" },
      { id: 4, label: "Como o herói sai transformado com sua ajuda?" }
    ],
    storyTemplate: "O herói desta história é {r1}. Ele enfrenta {r2}. Nossa função como guia é {r3} — sem roubar o protagonismo. Com esse suporte, {r4}."
  },
  {
    id: "whats-it-about",
    category: "Character",
    name: "What's It About?",
    tagline: "Tenha sempre uma resposta clara e confiante para 'no que você trabalha?'",
    whenToUse: "Networking, elevator pitch, primeiras impressões",
    isDesertIsland: false,
    questions: [
      { id: 1, label: "Em uma frase, no que você trabalha?" },
      { id: 2, label: "Para quem você faz isso?" },
      { id: 3, label: "Qual problema isso resolve?" },
      { id: 4, label: "Qual é o resultado concreto para quem usa ou compra?" }
    ],
    storyTemplate: "Trabalho com {r1}. Faço isso para {r2}. O problema que resolvo é {r3}. O resultado concreto é {r4}."
  },
  {
    id: "cut-to-the-chase",
    category: "Character",
    name: "Cut to The Chase",
    tagline: "Recupere a atenção da audiência quando ela começar a dispersar",
    whenToUse: "Apresentações longas, reuniões, conteúdos densos",
    isDesertIsland: false,
    questions: [
      { id: 1, label: "Qual é o ponto mais importante que você precisa que a audiência leve?" },
      { id: 2, label: "Qual história curta (30 segundos) ilustra esse ponto perfeitamente?" },
      { id: 3, label: "Qual é o gatilho visual ou verbal para chamar a atenção de volta?" },
      { id: 4, label: "Como você conecta esse ponto de impacto ao restante da apresentação?" }
    ],
    storyTemplate: "O ponto central é {r1}. Uma história que ilustra isso em 30 segundos: {r2}. O gatilho para reconectar a audiência é {r3}. E como isso se conecta ao todo: {r4}."
  },

  // ─────────────────────────────────────────
  // FUNCTION (4 cartas)
  // ─────────────────────────────────────────
  {
    id: "pitch-perfect",
    category: "Function",
    name: "Pitch Perfect",
    tagline: "Convença pessoas a apoiarem sua ideia",
    whenToUse: "Vendas, propostas, reuniões de aprovação, investidores",
    isDesertIsland: true,
    questions: [
      { id: 1, label: "Qual é a situação atual (o problema que existe hoje)?" },
      { id: 2, label: "Por que esse problema é real e urgente?" },
      { id: 3, label: "Qual é a sua solução?" },
      { id: 4, label: "O que muda no mundo se sua ideia for aprovada?" }
    ],
    storyTemplate: "Hoje, {r1}. Isso é urgente porque {r2}. Nossa proposta é {r3}. Se aprovada, {r4}."
  },
  {
    id: "simple-sales-stories",
    category: "Function",
    name: "Simple Sales Stories",
    tagline: "Use histórias de clientes existentes para conquistar novos clientes",
    whenToUse: "Cases de sucesso, depoimentos, apresentações comerciais",
    isDesertIsland: false,
    questions: [
      { id: 1, label: "Quem é o cliente ou usuário cujo sucesso você vai contar?" },
      { id: 2, label: "Qual era o problema que ele tinha antes?" },
      { id: 3, label: "Como sua solução ajudou?" },
      { id: 4, label: "Qual foi o resultado mensurável ou transformação vivida?" }
    ],
    storyTemplate: "{r1} enfrentava um desafio real: {r2}. Depois de {r3}, o que aconteceu foi {r4}. Podemos fazer o mesmo por você."
  },
  {
    id: "story-ish-conversations",
    category: "Function",
    name: "Story-ish Conversations",
    tagline: "Encontre insights escondidos em conversas cotidianas",
    whenToUse: "1:1s, reuniões de cliente, discovery de produto",
    isDesertIsland: false,
    questions: [
      { id: 1, label: "Qual foi a conversa cotidiana que aconteceu?" },
      { id: 2, label: "O que a pessoa disse que pareceu passar despercebido?" },
      { id: 3, label: "Que história estava implícita nessa fala?" },
      { id: 4, label: "Qual insight ou ação essa história oculta sugere?" }
    ],
    storyTemplate: "Em uma conversa comum, {r1}. O que quase passou despercebido foi {r2}. Por trás disso havia uma história: {r3}. O insight que isso revela é {r4}."
  },
  {
    id: "icebreaker-stories",
    category: "Function",
    name: "Icebreaker Stories",
    tagline: "Aqueça o grupo para pensar em modo de storytelling",
    whenToUse: "Início de workshops, dinâmicas de equipe, treinamentos",
    isDesertIsland: false,
    questions: [
      { id: 1, label: "Qual é o tema ou contexto do grupo/workshop?" },
      { id: 2, label: "Qual é uma história pessoal curta e leve que você pode compartilhar para quebrar o gelo?" },
      { id: 3, label: "O que você pede para os participantes compartilharem entre si?" },
      { id: 4, label: "Como você conecta as histórias do grupo ao objetivo do encontro?" }
    ],
    storyTemplate: "Para aquecer o grupo sobre {r1}, começo com: {r2}. Depois, peço que cada um compartilhe {r3}. E o que conecta todas essas histórias ao nosso objetivo é {r4}."
  },

  // ─────────────────────────────────────────
  // STRUCTURE (10 cartas)
  // ─────────────────────────────────────────
  {
    id: "man-in-a-hole",
    category: "Structure",
    name: "Man in a Hole",
    tagline: "Estrutura dramática com queda e recuperação",
    whenToUse: "Qualquer narrativa com conflito e resolução, casos de aprendizado",
    isDesertIsland: true,
    questions: [
      { id: 1, label: "Quem é o personagem e qual era sua situação normal?" },
      { id: 2, label: "Qual foi o problema ou desafio que o jogou no 'buraco'?" },
      { id: 3, label: "Como a situação piorou antes de melhorar?" },
      { id: 4, label: "Como ele saiu do buraco? O que aprendeu?" }
    ],
    storyTemplate: "{r1}. Mas então {r2}. A situação piorou: {r3}. No fim, {r4}."
  },
  {
    id: "rags-to-riches",
    category: "Structure",
    name: "Rags to Riches",
    tagline: "A ascensão do zero ao sucesso — como Cinderela ou Steve Jobs",
    whenToUse: "Histórias de origem, cases de crescimento, inspiração",
    isDesertIsland: false,
    questions: [
      { id: 1, label: "Qual era a situação humilde ou difícil do começo?" },
      { id: 2, label: "Qual foi o ponto de virada que abriu o caminho para a ascensão?" },
      { id: 3, label: "Quais foram os obstáculos ao longo da subida?" },
      { id: 4, label: "O que o sucesso alcançado representa além do material?" }
    ],
    storyTemplate: "Tudo começou de {r1}. O ponto de virada foi {r2}. No caminho, {r3}. E o que esse sucesso representa de verdade é {r4}."
  },
  {
    id: "no-easy-way",
    category: "Structure",
    name: "No Easy Way",
    tagline: "Mostre que nada de bom é fácil — e isso é o que torna valioso",
    whenToUse: "Justificar esforço, mostrar valor de processo rigoroso",
    isDesertIsland: false,
    questions: [
      { id: 1, label: "O que você está tentando alcançar que parece difícil demais?" },
      { id: 2, label: "Por que o caminho fácil não funciona aqui?" },
      { id: 3, label: "Quais são as dificuldades reais do caminho certo?" },
      { id: 4, label: "O que faz o resultado valer todo esse esforço?" }
    ],
    storyTemplate: "O objetivo é {r1}. O atalho não funciona porque {r2}. O caminho real exige {r3}. Mas vale cada esforço porque {r4}."
  },
  {
    id: "pride-and-fall",
    category: "Structure",
    name: "Pride & Fall",
    tagline: "Uma das histórias mais antigas: o orgulho que precede a queda",
    whenToUse: "Alertas, lições de hubris, análise de fracassos famosos",
    isDesertIsland: false,
    questions: [
      { id: 1, label: "Qual era o ponto de orgulho ou excesso de confiança?" },
      { id: 2, label: "Quais os sinais de alerta que foram ignorados?" },
      { id: 3, label: "Como veio a queda?" },
      { id: 4, label: "O que essa queda ensina para quem assiste?" }
    ],
    storyTemplate: "O orgulho era {r1}. Os sinais de alerta estavam lá: {r2}. Mas a queda veio assim: {r3}. E a lição que isso deixa é {r4}."
  },
  {
    id: "downfall",
    category: "Structure",
    name: "Downfall",
    tagline: "Uma falha oculta que eventualmente destrói tudo — como Macbeth",
    whenToUse: "Análise de riscos, lições de fracasso, anti-exemplos",
    isDesertIsland: false,
    questions: [
      { id: 1, label: "Qual era o sucesso ou poder aparente no início?" },
      { id: 2, label: "Qual era a falha oculta que todos ignoravam?" },
      { id: 3, label: "Como essa falha foi se tornando cada vez mais visível?" },
      { id: 4, label: "Qual foi o colapso final e o que ficou de aprendizado?" }
    ],
    storyTemplate: "No auge, {r1}. Mas havia uma falha oculta: {r2}. Com o tempo, {r3}. O colapso foi inevitável, e o que ficou foi {r4}."
  },
  {
    id: "epic-fail",
    category: "Structure",
    name: "Epic Fail",
    tagline: "Quando os planos dão errado — transforme o fracasso em aprendizado",
    whenToUse: "Post-mortems, retrospectivas, cultura de segurança psicológica",
    isDesertIsland: false,
    questions: [
      { id: 1, label: "O que foi planejado e o que foi executado?" },
      { id: 2, label: "Qual foi o momento exato em que tudo desmoronou?" },
      { id: 3, label: "Quais foram as causas raízes (sem culpar pessoas)?" },
      { id: 4, label: "O que mudou no processo ou na equipe após esse fracasso?" }
    ],
    storyTemplate: "O plano era {r1}. O momento em que tudo desmoronou foi {r2}. As causas raízes foram {r3}. E o que mudamos por causa disso foi {r4}."
  },
  {
    id: "innovation-curve",
    category: "Structure",
    name: "Innovation Curve",
    tagline: "Faça sua ideia ousada parecer menos arriscada",
    whenToUse: "Pitch de inovação, adoção de novas tecnologias, mudança organizacional",
    isDesertIsland: false,
    questions: [
      { id: 1, label: "Qual é a ideia nova ou ousada que você está propondo?" },
      { id: 2, label: "Quem já adotou algo parecido antes de você? O que aconteceu com eles?" },
      { id: 3, label: "Qual é o momento atual na curva de adoção dessa ideia?" },
      { id: 4, label: "Por que agora é o momento certo para entrar?" }
    ],
    storyTemplate: "A proposta é {r1}. Já vimos isso acontecer antes: {r2}. Hoje estamos no momento em que {r3}. E por isso agora é a hora certa: {r4}."
  },
  {
    id: "voyage-and-return",
    category: "Structure",
    name: "Voyage & Return",
    tagline: "Uma aventura fora do mundo familiar — e o retorno transformado",
    whenToUse: "Histórias de mudança, jornadas de aprendizado, transformação cultural",
    isDesertIsland: false,
    questions: [
      { id: 1, label: "Qual era o mundo familiar e seguro antes da jornada?" },
      { id: 2, label: "O que chamou o personagem para o mundo desconhecido?" },
      { id: 3, label: "O que ele viveu e aprendeu nesse mundo novo?" },
      { id: 4, label: "Como ele voltou diferente? O que trouxe de volta?" }
    ],
    storyTemplate: "O ponto de partida era {r1}. O chamado para a aventura foi {r2}. No mundo novo, {r3}. E ao voltar, {r4} — nunca mais o mesmo."
  },
  {
    id: "happy-ever-afters",
    category: "Structure",
    name: "Happy Ever Afters",
    tagline: "Dê à sua história um final satisfatório e memorável",
    whenToUse: "Encerramento de apresentações, cases de sucesso, conclusões",
    isDesertIsland: false,
    questions: [
      { id: 1, label: "Qual é o 'felizes para sempre' que você quer mostrar?" },
      { id: 2, label: "O que tornou esse final possível?" },
      { id: 3, label: "Qual é a sensação que você quer deixar na audiência?" },
      { id: 4, label: "Qual é a última imagem ou frase que ficará na memória?" }
    ],
    storyTemplate: "O resultado foi {r1}. Isso foi possível porque {r2}. A sensação que queremos deixar é {r3}. E se você só lembrar de uma coisa, que seja: {r4}."
  },
  {
    id: "five-ts",
    category: "Structure",
    name: "Five Ts",
    tagline: "Conte uma história no improviso com 5 elementos-chave",
    whenToUse: "Situações de improviso, perguntas inesperadas, storytelling on the spot",
    isDesertIsland: false,
    questions: [
      { id: 1, label: "Time — Quando e onde aconteceu?" },
      { id: 2, label: "Trouble — Qual foi o problema ou desafio?" },
      { id: 3, label: "Turning Point — O que mudou a situação?" },
      { id: 4, label: "Triumph/Tragedy + Takeaway — Como terminou? O que ficou de aprendizado?" }
    ],
    storyTemplate: "Era {r1}. O problema foi {r2}. O ponto de virada: {r3}. O desfecho foi {r4}."
  },

  // ─────────────────────────────────────────
  // STYLE (6 cartas)
  // ─────────────────────────────────────────
  {
    id: "movie-time",
    category: "Style",
    name: "Movie Time",
    tagline: "Ajude a audiência a visualizar o que você quer dizer",
    whenToUse: "Apresentações abstratas, explicar conceitos complexos",
    isDesertIsland: true,
    questions: [
      { id: 1, label: "Se fosse uma cena de filme, onde ela aconteceria?" },
      { id: 2, label: "Quem estaria nessa cena e o que estaria fazendo?" },
      { id: 3, label: "O que a câmera mostraria para transmitir a emoção?" },
      { id: 4, label: "Como a cena termina e o que o espectador sente?" }
    ],
    storyTemplate: "Imagine uma cena: {r1}. Vemos {r2}. A câmera foca em {r3}. A cena termina com {r4}."
  },
  {
    id: "story-hooks",
    category: "Style",
    name: "Story Hooks",
    tagline: "Crie uma abertura irresistível que prenda a audiência até o fim",
    whenToUse: "Abertura de apresentações, primeiros parágrafos, títulos",
    isDesertIsland: false,
    questions: [
      { id: 1, label: "Qual é o fato surpreendente, pergunta provocadora ou cena vívida que você pode usar para abrir?" },
      { id: 2, label: "Por que esse hook conecta imediatamente com a experiência da audiência?" },
      { id: 3, label: "Como você cria uma promessa implícita de que a resposta está por vir?" },
      { id: 4, label: "Como o hook se conecta ao tema central da história?" }
    ],
    storyTemplate: "{r1}. Isso ressoa porque {r2}. E a promessa é: {r3}. Tudo isso conecta ao que vamos explorar: {r4}."
  },
  {
    id: "three-magic-number",
    category: "Style",
    name: "Three is the Magic Number",
    tagline: "Use grupos de três para fixar sua mensagem na memória",
    whenToUse: "Estruturação de apresentações, listas memoráveis, slogans",
    isDesertIsland: false,
    questions: [
      { id: 1, label: "Qual é o ponto central que você quer que a audiência lembre?" },
      { id: 2, label: "Quais são os três pilares, argumentos ou exemplos que sustentam esse ponto?" },
      { id: 3, label: "Como você vai repetir esses três elementos ao longo da história?" },
      { id: 4, label: "Qual é a frase final que amarra os três em uma conclusão?" }
    ],
    storyTemplate: "A mensagem central é {r1}. E ela se apoia em três pilares: {r2}. Ao longo da história, esses três elementos aparecem em {r3}. No fim, tudo se une: {r4}."
  },
  {
    id: "rolls-royce-moment",
    category: "Style",
    name: "Rolls Royce Moment",
    tagline: "Use um detalhe concreto e vívido para fazer sua história ganhar vida",
    whenToUse: "Tornar apresentações memoráveis, comunicar qualidade ou precisão",
    isDesertIsland: false,
    questions: [
      { id: 1, label: "Qual é o detalhe sensorial ou concreto mais marcante da sua história?" },
      { id: 2, label: "Por que esse detalhe específico comunica o que você quer transmitir melhor do que qualquer generalização?" },
      { id: 3, label: "Como você constrói o contexto antes de soltar esse detalhe?" },
      { id: 4, label: "Qual é o silêncio ou pausa após o detalhe que deixa a audiência processar?" }
    ],
    storyTemplate: "O contexto é {r1}. E então vem o detalhe que diz tudo: {r2}. Esse detalhe funciona porque {r3}. Depois disso, apenas silêncio: {r4}."
  },
  {
    id: "leave-it-out",
    category: "Style",
    name: "Leave it Out!",
    tagline: "Deixe lacunas intencionais — a audiência as preenche e se apropria da história",
    whenToUse: "Storytelling envolvente, conteúdo interativo, comunicação criativa",
    isDesertIsland: false,
    questions: [
      { id: 1, label: "Qual informação você vai deliberadamente omitir?" },
      { id: 2, label: "O que você espera que a audiência preencha com a imaginação?" },
      { id: 3, label: "Como você sinaliza a lacuna sem explicá-la?" },
      { id: 4, label: "Qual é o efeito de engajamento que você espera criar?" }
    ],
    storyTemplate: "Na história, {r1} — mas não contamos tudo. Deixamos espaço para {r2}. O sinal que damos é {r3}. E o efeito que esperamos é {r4}."
  },
  {
    id: "show-and-tell",
    category: "Style",
    name: "Show & Tell",
    tagline: "Mantenha a atenção em você enquanto o visual complementa — não compete",
    whenToUse: "Apresentações com slides, demos de produto, pitches",
    isDesertIsland: false,
    questions: [
      { id: 1, label: "O que você vai mostrar visualmente?" },
      { id: 2, label: "O que você vai dizer enquanto mostra (que não seja apenas ler o slide)?" },
      { id: 3, label: "Como o visual e a fala se complementam sem se sobrepor?" },
      { id: 4, label: "Qual é o momento de pausa para deixar o visual respirar?" }
    ],
    storyTemplate: "O visual mostra {r1}. Enquanto isso, o que dizemos é {r2}. A complementaridade acontece porque {r3}. E o momento de pausa para a audiência absorver é {r4}."
  },

  // ─────────────────────────────────────────
  // ORGANISE (3 cartas)
  // ─────────────────────────────────────────
  {
    id: "story-bank",
    category: "Organise",
    name: "Story Bank",
    tagline: "Registre e organize suas histórias para não perdê-las",
    whenToUse: "Gestão contínua do repertório de histórias",
    isDesertIsland: true,
    questions: [
      { id: 1, label: "Qual é o título que identifica essa história?" },
      { id: 2, label: "Em que situações você usaria essa história?" },
      { id: 3, label: "Qual é a mensagem central que ela transmite?" },
      { id: 4, label: "Quais são os detalhes marcantes que não podem ser esquecidos?" }
    ],
    storyTemplate: "História: {r1}. Usar quando: {r2}. Mensagem central: {r3}. Detalhes essenciais: {r4}."
  },
  {
    id: "big-small-inside-outside",
    category: "Organise",
    name: "Big, Small, Inside, Outside",
    tagline: "Conte a história certa para o contexto certo",
    whenToUse: "Estratégia de comunicação, planejamento de narrativa corporativa",
    isDesertIsland: false,
    questions: [
      { id: 1, label: "Qual é a 'Big Story' — a narrativa maior para o mundo externo?" },
      { id: 2, label: "Qual é a 'Small Story' — a história cotidiana para colegas próximos?" },
      { id: 3, label: "Como a história muda para audiências internas vs. externas?" },
      { id: 4, label: "Qual é o fio condutor que mantém consistência entre todas as versões?" }
    ],
    storyTemplate: "A grande narrativa para o mundo é {r1}. No dia a dia interno, a história é {r2}. Para audiências externas mudamos {r3}. O que mantém tudo coerente é {r4}."
  },
  {
    id: "audience-profile",
    category: "Organise",
    name: "Audience Profile",
    tagline: "Conheça sua audiência — você não pode contar a história certa sem isso",
    whenToUse: "Planejamento de qualquer apresentação ou comunicação",
    isDesertIsland: false,
    questions: [
      { id: 1, label: "Quem especificamente vai ouvir essa história?" },
      { id: 2, label: "O que essa audiência já sabe sobre o tema?" },
      { id: 3, label: "O que essa audiência precisa sentir ou decidir após a história?" },
      { id: 4, label: "Qual é o maior obstáculo para que essa audiência aceite sua mensagem?" }
    ],
    storyTemplate: "A audiência é {r1}. Eles já sabem {r2}. Queremos que saiam sentindo ou decidindo {r3}. O maior obstáculo a superar é {r4}."
  }

];

// Recipes — combinações de táticas para workshops
const RECIPES = [
  {
    id: "stories-that-sell",
    name: "Stories that Sell",
    objective: "Convença que você pode entregar — histórias vendem melhor que planilhas",
    tactics: ["pitch-perfect", "dragon-and-city", "man-in-a-hole", "simple-sales-stories", "story-hooks"]
  },
  {
    id: "stories-that-motivate",
    name: "Stories that Motivate",
    objective: "Faça as pessoas agirem e apoiarem sua ideia",
    tactics: ["dragon-and-city", "three-great-conflicts", "drive-stories", "movie-time", "happy-ever-afters"]
  },
  {
    id: "stories-that-convince",
    name: "Stories that Convince",
    objective: "Explique experiência e pesquisa para audiências não especialistas",
    tactics: ["trust-me-expert", "story-listening", "data-detectives", "social-proof", "pitch-perfect"]
  },
  {
    id: "stories-that-connect",
    name: "Stories that Connect",
    objective: "Crie empatia e veja o mundo pelo ponto de vista do outro",
    tactics: ["story-listening", "whats-my-motivation", "emotional-dashboard", "hero-and-guide", "abstractions"]
  },
  {
    id: "stories-that-explain",
    name: "Stories that Explain",
    objective: "Dê vida à estratégia mostrando por que ela importa no mundo real",
    tactics: ["big-small-inside-outside", "audience-profile", "movie-time", "three-magic-number", "show-and-tell"]
  },
  {
    id: "stories-that-lead",
    name: "Stories that Lead",
    objective: "Construa uma equipe mais forte aprendendo com as histórias uns dos outros",
    tactics: ["drive-stories", "thoughtful-failures", "icebreaker-stories", "hero-and-guide", "story-bank"]
  },
  {
    id: "stories-that-impress",
    name: "Stories that Impress",
    objective: "Apresente suas ideias com confiança, sem jargões corporativos",
    tactics: ["story-hooks", "rolls-royce-moment", "show-and-tell", "leave-it-out", "five-ts"]
  }
];

// Exporta para uso no app
if (typeof module !== 'undefined') {
  module.exports = { TACTICS, RECIPES };
}

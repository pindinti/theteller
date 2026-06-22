# Princípios de UX e Interface

## Princípios gerais
1. **Uma coisa por vez** — cada tela faz apenas uma coisa; não sobrecarregar o usuário
2. **Progressão clara** — o usuário sempre sabe em qual passo está (ex: "Pergunta 2 de 4")
3. **Zero fricção para começar** — ao abrir o app, a primeira ação deve estar imediatamente visível
4. **Feedback imediato** — toda ação do usuário gera resposta visual
5. **Saída segura** — o usuário pode voltar a qualquer passo sem perder o progresso

## Fluxo de navegação
```
Home
 └── Lista de Táticas (Desert Island Cards primeiro)
      └── Detalhe da Tática (descrição + "quando usar")
           └── Editor Guiado (perguntas sequenciais)
                └── Prévia da História (texto montado)
                     └── Story Bank (salvar)

Story Bank
 └── Lista de histórias salvas
      └── Visualizar / Editar / Deletar
```

## Estados da interface
- **Vazio:** Story Bank sem histórias → mensagem encorajadora + CTA para criar
- **Em progresso:** Formulário com respostas parciais → botão "Continuar depois" salva rascunho
- **Completo:** História gerada → opções de copiar, salvar, recomeçar

## Identidade visual — Pip Decks

A paleta segue a identidade real do Pip Decks: **tons terrosos, quentes e editoriais**,  
remetendo ao visual físico das cartas. Fundo claro, tipografia forte, laranja como cor primária.

### Paleta de cores
```css
--color-bg:        #FFFDF5;   /* creme quente — fundo principal */
--color-surface:   #F5F0E8;   /* bege claro — cards e superfícies */
--color-surface2:  #EDE8DC;   /* bege médio — inputs e áreas secundárias */
--color-border:    #D9D2C0;   /* bege escuro — bordas e divisores */
--color-primary:   #FF5C1A;   /* laranja Pip Decks — CTA e destaques */
--color-primary-h: #E64D0F;   /* laranja hover */
--color-accent:    #F5C842;   /* amarelo mostarda — acento e badges */
--color-text:      #1A1A1A;   /* preto editorial — texto principal */
--color-muted:     #6B6459;   /* marrom acinzentado — texto secundário */
--color-success:   #2E7D32;   /* verde — confirmações */
--color-danger:    #C62828;   /* vermelho — ações destrutivas */
--color-recipe:    #FF5C1A;   /* mesmo laranja — Recipe Cards */
```

### Tipografia
- **Família:** `Playfair Display` (serif, bold) para títulos + `Inter` (sans) para corpo
- Títulos grandes e com peso — remetem ao estilo editorial das cartas físicas
- Corpo de texto legível, mínimo 16px em mobile

### Estilo visual geral
- Fundo claro e quente (não escuro)
- Cards com bordas sutis em bege, sem sombras pesadas
- Ícones simples, sem gradientes
- Botão primário: laranja sólido `#FF5C1A` com texto branco
- Badges de categoria: fundo colorido com texto escuro quando claro, branco quando escuro

### Cores por categoria
```css
--cat-concept:    #FF5C1A;   /* laranja */
--cat-explore:    #0891B2;   /* azul petróleo */
--cat-character:  #D97706;   /* âmbar */
--cat-function:   #059669;   /* verde esmeralda */
--cat-structure:  #DC2626;   /* vermelho */
--cat-style:      #7C3AED;   /* violeta */
--cat-organise:   #0F766E;   /* teal */
```

## Componentes principais
| Componente | Descrição |
|-----------|-----------|
| `TacticCard` | Card clicável com nome, categoria e tagline da tática |
| `QuestionStep` | Campo de texto com label da pergunta e indicador de progresso |
| `StoryPreview` | Área de texto formatada com a história montada |
| `StoryBankItem` | Item da lista com título, tática usada e data |
| `CategoryBadge` | Badge colorido com a categoria da tática |

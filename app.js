"use strict";

// STATE — objeto central
const state = {
  view: 'home', // home | detail | editor | preview | bank | bank-detail | recipe-runner
  filter: 'Todas',
  currentTacticId: null,
  currentQuestionIndex: 0,
  answers: [],
  storyTitle: '',
  currentStoryText: '',
  storyBank: [],
  editorMode: 'step', // 'step' | 'full'
  currentRecipeId: null,
  currentRecipeStep: 0, // índice da tática atual dentro da receita
  recipeAnswers: {} // { tacticId: [respostas] }
};

// STORAGE — localStorage helpers
const STORAGE_KEY = 'storyBank';
function loadStoryBank(){
  try{
    const raw = localStorage.getItem(STORAGE_KEY);
    state.storyBank = raw ? JSON.parse(raw) : [];
  }catch(e){ state.storyBank = []; }
}
function saveStoryBank(){
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.storyBank));
}

// HELPERS
function getTacticById(id){ return (typeof TACTICS !== 'undefined' ? TACTICS : []).find(t=>t.id===id); }
function getRecipeById(id){ return (typeof RECIPES !== 'undefined' ? RECIPES : []).find(r=>r.id===id); }
function formatDate(iso){ try{ return new Date(iso).toLocaleString(); }catch(e){ return iso; } }
function uuidv4(){
  if(window.crypto && crypto.getRandomValues){
    const a = new Uint8Array(16); crypto.getRandomValues(a);
    a[6] = (a[6] & 0x0f) | 0x40; a[8] = (a[8] & 0x3f) | 0x80;
    return [...a].map((b,i)=>('00'+b.toString(16)).slice(-2)).join('').replace(/^(.{8})(.{4})(.{4})(.{4})(.{12})$/,'$1-$2-$3-$4-$5');
  }
  return 'id-'+Date.now();
}

function replaceTemplate(template, answers){
  let out = template;
  answers.forEach((a,i)=>{ out = out.split(`{r${i+1}}`).join(a || ''); });
  return out;
}

function buildStory(tactic, answers){
  if(!tactic) return '';
  return replaceTemplate(tactic.storyTemplate, answers.map(a=>a||''));
}

function renderInlinePreview(tactic){
  const previewPane = document.querySelector('.editor-layout__preview');
  if(!previewPane) return;
  previewPane.innerHTML = '';
  const card = document.createElement('div'); card.className='card-live-preview';
  const title = document.createElement('h3'); title.textContent = tactic.name; card.appendChild(title);
  const meta = document.createElement('div'); meta.className='meta';
  const badge = document.createElement('span'); badge.className='badge badge--'+tactic.category.toLowerCase(); badge.textContent = tactic.category;
  meta.appendChild(badge);
  card.appendChild(meta);
  const sub = document.createElement('p'); sub.className='muted'; sub.textContent = 'História em construção'; card.appendChild(sub);
  const previewText = document.createElement('div'); previewText.className='preview'; previewText.textContent = buildStory(tactic, state.answers);
  card.appendChild(previewText);
  previewPane.appendChild(card);
}

// RENDER — views
const el = {
  home: document.getElementById('home-section'),
  detail: document.getElementById('detail-section'),
  editor: document.getElementById('editor-section'),
  recipeRunner: document.getElementById('recipe-runner-section'),
  preview: document.getElementById('preview-section'),
  bank: document.getElementById('bank-section'),
  bankDetail: document.getElementById('bank-detail-section'),
  cardsGrid: document.getElementById('cards-grid'),
  filters: document.getElementById('filters')
};

function clearMainSections(){
  [el.home,el.detail,el.editor,el.recipeRunner,el.preview,el.bank,el.bankDetail].forEach(s=>s.classList.add('hidden'));
}

function renderFilters(){
  const categories = ['Todas','Essenciais','Concept','Explore','Character','Function','Structure','Style','Organise','Recipes'];
  el.filters.innerHTML = '';
  categories.forEach(cat=>{
    const b = document.createElement('button');
    b.textContent = cat;
    b.className = 'filter-btn' + (state.filter===cat? ' active':'');
    b.addEventListener('click', ()=>{ state.filter=cat; renderCards(); renderFilters(); });
    el.filters.appendChild(b);
  });
}

function renderCards(){
  el.cardsGrid.innerHTML = '';
  if(state.filter === 'Recipes'){
    (typeof RECIPES !== 'undefined' ? RECIPES : []).forEach(r=>{
      const card = document.createElement('article'); card.className='card';
      const h = document.createElement('h3'); h.textContent = r.name; card.appendChild(h);
      const p = document.createElement('p'); p.textContent = r.objective; card.appendChild(p);
      const btn = document.createElement('button'); btn.className='btn-ghost'; btn.textContent='Ver receita';
      btn.addEventListener('click', ()=>{
        // show recipe as list of tactics — reuse detail view to list tactics
        state.view='detail'; state.currentTacticId = null; showRecipeDetail(r);
      });
      card.appendChild(btn);
      el.cardsGrid.appendChild(card);
    });
    return;
  }

  const list = (typeof TACTICS !== 'undefined' ? TACTICS : []).filter(t=>{
    if(state.filter==='Todas') return true;
    if(state.filter==='Essenciais') return !!t.isDesertIsland;
    return t.category===state.filter;
  });

  list.forEach(t=>{
    const card = document.createElement('article'); card.className='card';
    const meta = document.createElement('div'); meta.className='meta';
    const badge = document.createElement('span'); badge.className='badge badge--'+t.category.toLowerCase(); badge.textContent = t.category;
    meta.appendChild(badge);
    if(t.isDesertIsland){ const d = document.createElement('span'); d.className='is-desert'; d.textContent='🏝️'; meta.appendChild(d); }
    card.appendChild(meta);
    const h = document.createElement('h3'); h.textContent = t.name; card.appendChild(h);
    const p = document.createElement('p'); p.className='tagline'; p.textContent = t.tagline; card.appendChild(p);
    card.addEventListener('click', ()=>{ state.currentTacticId = t.id; state.view='detail'; render(); });
    el.cardsGrid.appendChild(card);
  });
}

function showRecipeDetail(recipe){
  clearMainSections();
  el.detail.classList.remove('hidden');
  el.detail.innerHTML = '';
  const card = document.createElement('div'); card.className='detail-card';
  const h = document.createElement('h2'); h.textContent = recipe.name; card.appendChild(h);
  const p = document.createElement('p'); p.className='muted'; p.textContent = recipe.objective; card.appendChild(p);
  const list = document.createElement('ul');
  recipe.tactics.forEach(id=>{
    const t = getTacticById(id);
    const li = document.createElement('li'); li.textContent = t? t.name : id;
    li.style.cursor = 'pointer';
    li.addEventListener('click', ()=>{
      const tactic = getTacticById(id);
      if(tactic){ state.currentTacticId = id; state.view='detail'; render(); }
    });
    list.appendChild(li);
  });
  card.appendChild(list);
  const startRecipe = document.createElement('button');
  startRecipe.className = 'btn-primary';
  startRecipe.textContent = 'Começar receita →';
  startRecipe.addEventListener('click', ()=>{ startRecipeRunner(recipe.id); });
  card.appendChild(startRecipe);
  const back = document.createElement('button'); back.className='btn-ghost'; back.textContent='Voltar'; back.addEventListener('click', ()=>{ state.view='home'; render(); });
  card.appendChild(back);
  el.detail.appendChild(card);
}

function renderDetail(){
  clearMainSections(); el.detail.classList.remove('hidden'); el.detail.innerHTML='';
  const t = getTacticById(state.currentTacticId); if(!t) return;
  const card = document.createElement('div'); card.className='detail-card';
  const meta = document.createElement('div'); meta.className='meta';
  const badge = document.createElement('span'); badge.className='badge badge--'+t.category.toLowerCase(); badge.textContent = t.category; meta.appendChild(badge);
  if(t.isDesertIsland){ const d = document.createElement('span'); d.className='is-desert'; d.textContent='🏝️'; meta.appendChild(d); }
  card.appendChild(meta);
  const h = document.createElement('h2'); h.textContent = t.name; card.appendChild(h);
  const tag = document.createElement('p'); tag.className='tagline'; tag.textContent = t.tagline; card.appendChild(tag);
  const when = document.createElement('p'); when.className='when-to-use'; when.textContent = 'Quando usar: ' + (t.whenToUse || '—'); card.appendChild(when);
  const start = document.createElement('button'); start.className='btn-primary'; start.textContent='Começar história';
  start.addEventListener('click', ()=>{ startEditorForTactic(t.id); });
  card.appendChild(start);
  const back = document.createElement('button'); back.className='btn-ghost'; back.style.marginLeft='8px'; back.textContent='Voltar'; back.addEventListener('click', ()=>{ state.view='home'; render(); });
  card.appendChild(back);
  el.detail.appendChild(card);
}

function startEditorForTactic(id){
  const t = getTacticById(id); if(!t) return;
  state.currentTacticId = id; state.currentQuestionIndex = 0; state.answers = new Array(t.questions.length).fill(''); state.storyTitle = t.name; state.editorMode = 'step'; state.view='editor'; renderEditor();
}

function renderEditor(){
  clearMainSections(); el.editor.classList.remove('hidden'); el.editor.innerHTML='';
  const t = getTacticById(state.currentTacticId); if(!t) return;
  const wrapper = document.createElement('div'); wrapper.className='detail-card';
  const header = document.createElement('div'); header.className='editor-header'; header.style.display='flex'; header.style.justifyContent='space-between'; header.style.alignItems='center';
  const h = document.createElement('h2'); h.textContent = 'Editor — ' + t.name; header.appendChild(h);
  const modeToggle = document.createElement('button'); modeToggle.className='btn-ghost'; modeToggle.style.fontSize='0.9rem';
  modeToggle.textContent = state.editorMode === 'step' ? 'Modo avançado ⚙️' : 'Modo passo-a-passo ↩️';
  modeToggle.addEventListener('click', ()=>{ state.editorMode = state.editorMode === 'step' ? 'full' : 'step'; renderEditor(); });
  header.appendChild(modeToggle);
  wrapper.appendChild(header);

  const layout = document.createElement('div'); layout.className='editor-layout';
  const formPane = document.createElement('div'); formPane.className='editor-layout__form';
  const previewPane = document.createElement('div'); previewPane.className='editor-layout__preview';

  if(state.editorMode === 'step'){
    const qCount = t.questions.length;
    const step = state.currentQuestionIndex;
    const progressWrap = document.createElement('div'); progressWrap.className='form-row';
    const progressLabel = document.createElement('div'); progressLabel.textContent = `Pergunta ${step+1} de ${qCount}`; progressLabel.className='muted'; progressWrap.appendChild(progressLabel);
    const progress = document.createElement('div'); progress.className='progress'; const inner = document.createElement('i'); inner.style.width = ((step+1)/qCount*100)+'%'; progress.appendChild(inner); progressWrap.appendChild(progress);
    formPane.appendChild(progressWrap);

    const q = t.questions[step];
    const qLabel = document.createElement('div'); qLabel.className='question-label'; qLabel.textContent = q.label; formPane.appendChild(qLabel);
    const ta = document.createElement('textarea'); ta.className='input-textarea'; ta.value = state.answers[step] || '';
    ta.addEventListener('input', (e)=>{ state.answers[step] = e.target.value; renderInlinePreview(t); });
    formPane.appendChild(ta);

    const controls = document.createElement('div'); controls.className='editor-controls';
    const left = document.createElement('div');
    const prev = document.createElement('button'); prev.className='btn-ghost'; prev.textContent='Anterior'; prev.disabled = step===0; prev.addEventListener('click', ()=>{ if(step>0){ state.currentQuestionIndex--; renderEditor(); }});
    left.appendChild(prev);
    const next = document.createElement('button'); next.className='btn-primary'; next.textContent = (step+1===qCount)?'Finalizar':'Próxima'; next.addEventListener('click', ()=>{
      if(step+1<qCount){ state.currentQuestionIndex++; renderEditor(); } else { finishEditor(); }
    });
    left.appendChild(next);
    controls.appendChild(left);

    const right = document.createElement('div');
    const saveDraft = document.createElement('button'); saveDraft.className='btn-ghost'; saveDraft.textContent='Salvar rascunho'; saveDraft.addEventListener('click', ()=>{ saveDraftToBank(false); });
    right.appendChild(saveDraft);
    controls.appendChild(right);
    formPane.appendChild(controls);
  } else {
    t.questions.forEach((q, idx)=>{
      const qBlock = document.createElement('div'); qBlock.className='question-block';
      const qLabel = document.createElement('div'); qLabel.className='question-label'; qLabel.textContent = `${idx+1}. ${q.label}`; qBlock.appendChild(qLabel);
      const ta = document.createElement('textarea'); ta.className='input-textarea'; ta.value = state.answers[idx] || ''; ta.style.minHeight='80px';
      ta.addEventListener('input', (e)=>{ state.answers[idx] = e.target.value; renderInlinePreview(t); });
      qBlock.appendChild(ta);
      formPane.appendChild(qBlock);
    });
    const finishBtn = document.createElement('button'); finishBtn.className='btn-primary'; finishBtn.textContent='Ver história →';
    finishBtn.addEventListener('click', ()=>{ finishEditor(); });
    formPane.appendChild(finishBtn);
  }

  layout.appendChild(formPane);
  layout.appendChild(previewPane);
  wrapper.appendChild(layout);
  el.editor.appendChild(wrapper);

  renderInlinePreview(t);
}

function finishEditor(){
  const t = getTacticById(state.currentTacticId); if(!t) return;
  state.currentStoryText = replaceTemplate(t.storyTemplate, state.answers);
  state.storyTitle = state.storyTitle || t.name;
  state.view='preview'; renderPreview();
}

function renderPreview(){
  clearMainSections(); el.preview.classList.remove('hidden'); el.preview.innerHTML='';
  const t = getTacticById(state.currentTacticId); if(!t) return;
  const card = document.createElement('div'); card.className='detail-card';
  const h = document.createElement('h2'); h.textContent = 'Prévia — ' + t.name; card.appendChild(h);
  const row = document.createElement('div'); row.className='form-row';
  const titleInput = document.createElement('input'); titleInput.className='title-input'; titleInput.value = state.storyTitle || '';
  titleInput.addEventListener('input', e=> state.storyTitle = e.target.value);
  row.appendChild(titleInput);
  const copyBtn = document.createElement('button'); copyBtn.className='btn-ghost'; copyBtn.textContent='Copiar'; copyBtn.addEventListener('click', ()=>{ copyText(state.currentStoryText); });
  row.appendChild(copyBtn);
  const saveBtn = document.createElement('button'); saveBtn.className='btn-primary'; saveBtn.textContent='Salvar no Story Bank'; saveBtn.addEventListener('click', ()=>{ saveDraftToBank(true); });
  row.appendChild(saveBtn);
  card.appendChild(row);
  const preview = document.createElement('div'); preview.className='preview'; preview.textContent = state.currentStoryText; card.appendChild(preview);
  const back = document.createElement('button'); back.className='btn-ghost'; back.textContent='Voltar'; back.addEventListener('click', ()=>{ state.view='editor'; renderEditor(); });
  card.appendChild(back);
  el.preview.appendChild(card);
}

function saveDraftToBank(finalize=true){
  const t = getTacticById(state.currentTacticId);
  const now = new Date().toISOString();
  const item = {
    id: uuidv4(),
    title: state.storyTitle || (t? t.name : 'Sem título'),
    tacticId: t? t.id : null,
    tacticName: t? t.name : null,
    tacticCategory: t? t.category : null,
    answers: state.answers.slice(),
    story: state.currentStoryText || replaceTemplate((t&&t.storyTemplate)||'', state.answers),
    createdAt: now
  };
  state.storyBank.unshift(item);
  saveStoryBank();
  if(finalize){ state.view='bank'; render(); } else { alert('Rascunho salvo no Story Bank'); }
}

function buildRecipeEntry(recipeId){
  const recipe = getRecipeById(recipeId); if(!recipe) return null;
  return {
    id: uuidv4(),
    type: 'recipe',
    recipeId: recipe.id,
    recipeName: recipe.name,
    stories: recipe.tactics.map(tacticId => {
      const tactic = getTacticById(tacticId);
      return {
        tacticId,
        tacticName: tactic? tactic.name : tacticId,
        story: buildStory(tactic, state.recipeAnswers[tacticId] || [])
      };
    }),
    createdAt: new Date().toISOString()
  };
}

function saveRecipeEntry(recipeId){
  const item = buildRecipeEntry(recipeId);
  if(!item) return;
  state.storyBank.unshift(item);
  saveStoryBank();
}

function copyText(txt){
  if(navigator.clipboard && navigator.clipboard.writeText){ navigator.clipboard.writeText(txt).then(()=>{ alert('Copiado para área de transferência'); }); }
  else { alert('API de clipboard não disponível'); }
}

// RECIPE RUNNER — execução de receitas em sequência
function startRecipeRunner(recipeId){
  const recipe = getRecipeById(recipeId); if(!recipe) return;
  state.currentRecipeId = recipeId;
  state.currentRecipeStep = 0;
  state.recipeAnswers = {};
  state.recipeStories = {};
  recipe.tactics.forEach(tacticId=>{
    const tactic = getTacticById(tacticId);
    if(tactic){
      state.recipeAnswers[tacticId] = new Array(tactic.questions.length).fill('');
      state.recipeStories[tacticId] = '';
    }
  });
  state.view = 'recipe-runner';
  renderRecipeRunner();
}

function renderRecipeRunner(){
  clearMainSections();
  el.recipeRunner.classList.remove('hidden');
  el.recipeRunner.innerHTML = '';
  
  const recipe = getRecipeById(state.currentRecipeId); if(!recipe) return;
  
  const wrapper = document.createElement('div'); wrapper.className='detail-card';
  const h = document.createElement('h2'); h.textContent = recipe.name; wrapper.appendChild(h);
  const desc = document.createElement('p'); desc.className='muted'; desc.textContent = recipe.objective; wrapper.appendChild(desc);
  const progress = document.createElement('p'); progress.className='muted'; progress.style.marginBottom='16px';
  progress.textContent = state.currentRecipeStep === recipe.tactics.length ? 'Resumo final da receita' : `Card ${state.currentRecipeStep+1} de ${recipe.tactics.length}`;
  wrapper.appendChild(progress);
  
  const isSummaryStep = state.currentRecipeStep === recipe.tactics.length;
  const accordion = document.createElement('div'); accordion.className='recipe-accordion';

  if(isSummaryStep){
    const summaryTitle = document.createElement('h3'); summaryTitle.textContent = `Resumo da receita: ${recipe.name}`; summaryTitle.style.marginTop = '20px';
    wrapper.appendChild(summaryTitle);
    const summaryList = document.createElement('div'); summaryList.className='recipe-summary';
    recipe.tactics.forEach((tacticId, idx)=>{
      const tactic = getTacticById(tacticId); if(!tactic) return;
      const storyText = state.recipeStories[tacticId] || buildStory(tactic, state.recipeAnswers[tacticId] || []);
      const item = document.createElement('div'); item.className='recipe-summary__item';
      const itemTitle = document.createElement('div'); itemTitle.className='recipe-summary__item-title'; itemTitle.textContent = `${idx+1}. ${tactic.name}`;
      item.appendChild(itemTitle);
      const storyDiv = document.createElement('div'); storyDiv.className='preview'; storyDiv.textContent = storyText; item.appendChild(storyDiv);
      const editBtn = document.createElement('button'); editBtn.className='btn-ghost'; editBtn.textContent='Editar este card';
      editBtn.addEventListener('click', ()=>{ state.currentRecipeStep = idx; renderRecipeRunner(); });
      item.appendChild(editBtn);
      summaryList.appendChild(item);
    });
    wrapper.appendChild(summaryList);
    const saveRecipe = document.createElement('button'); saveRecipe.className='btn-primary'; saveRecipe.textContent='Salvar receita no Story Bank';
    saveRecipe.addEventListener('click', ()=>{ saveRecipeEntry(recipe.id); state.view='bank'; render(); });
    wrapper.appendChild(saveRecipe);
    const backBtn = document.createElement('button'); backBtn.className='btn-ghost'; backBtn.textContent='Voltar para cards'; backBtn.addEventListener('click', ()=>{ state.currentRecipeStep = recipe.tactics.length - 1; renderRecipeRunner(); });
    wrapper.appendChild(backBtn);
    el.recipeRunner.appendChild(wrapper);
    return;
  }

  recipe.tactics.forEach((tacticId, stepIndex)=>{
    const tactic = getTacticById(tacticId); if(!tactic) return;
    const isActive = stepIndex === state.currentRecipeStep;
    const answers = state.recipeAnswers[tacticId] || [];
    const isCompleted = answers.some(a=>a && a.trim());
    
    const cardDiv = document.createElement('div'); cardDiv.className='recipe-card';
    cardDiv.classList.add(isActive ? 'recipe-card--active' : (isCompleted ? 'recipe-card--completed' : 'recipe-card--pending'));
    
    const header = document.createElement('div'); header.className='recipe-card__header'; header.style.cursor='pointer';
    const headerLeft = document.createElement('div'); headerLeft.style.flex='1';
    const title = document.createElement('h3'); title.style.margin='0'; title.textContent = tactic.name; headerLeft.appendChild(title);
    const badge = document.createElement('span'); badge.className='badge badge--'+tactic.category.toLowerCase(); badge.textContent = tactic.category; headerLeft.appendChild(badge);
    header.appendChild(headerLeft);
    
    const status = document.createElement('span'); status.className='recipe-card__status'; status.textContent = isActive ? '📝 Em andamento' : (isCompleted ? '✓ Concluído' : '○ Pendente'); header.appendChild(status);
    cardDiv.appendChild(header);
    
    if(isActive){
      const body = document.createElement('div'); body.className='recipe-card__body';
      const layout = document.createElement('div'); layout.className='editor-layout';
      const formPane = document.createElement('div'); formPane.className='editor-layout__form';
      const previewPane = document.createElement('div'); previewPane.className='editor-layout__preview';
      
      tactic.questions.forEach((q, qIdx)=>{
        const qBlock = document.createElement('div'); qBlock.className='question-block';
        const qLabel = document.createElement('div'); qLabel.className='question-label'; qLabel.textContent = `${qIdx+1}. ${q.label}`; qBlock.appendChild(qLabel);
        const ta = document.createElement('textarea'); ta.className='input-textarea'; ta.value = state.recipeAnswers[tacticId][qIdx] || ''; ta.style.minHeight='80px';
        ta.addEventListener('input', (e)=>{ state.recipeAnswers[tacticId][qIdx] = e.target.value; renderRecipeCardPreview(tacticId, tactic); });
        qBlock.appendChild(ta);
        formPane.appendChild(qBlock);
      });
      
      const finishBtn = document.createElement('button'); finishBtn.className='btn-primary'; finishBtn.textContent = stepIndex+1 === recipe.tactics.length ? 'Ver resumo da receita' : 'Próximo card →';
      finishBtn.addEventListener('click', ()=>{
        state.recipeStories[tacticId] = buildStory(tactic, state.recipeAnswers[tacticId]);
        if(stepIndex+1 === recipe.tactics.length){
          state.currentRecipeStep = recipe.tactics.length;
          renderRecipeRunner();
        } else {
          state.currentRecipeStep++;
          renderRecipeRunner();
        }
      });
      formPane.appendChild(finishBtn);
      
      layout.appendChild(formPane);
      layout.appendChild(previewPane);
      body.appendChild(layout);
      cardDiv.appendChild(body);
      
      setTimeout(()=>{ renderRecipeCardPreview(tacticId, tactic); }, 0);
    } else if(isCompleted){
      const summary = document.createElement('div'); summary.className='recipe-card__summary';
      const storyText = buildStory(tactic, state.recipeAnswers[tacticId]);
      const storyDiv = document.createElement('div'); storyDiv.className='preview'; storyDiv.textContent = storyText; summary.appendChild(storyDiv);
      cardDiv.appendChild(summary);
    }
    
    header.addEventListener('click', ()=>{ if(!isActive){ state.currentRecipeStep = stepIndex; renderRecipeRunner(); } });
    
    accordion.appendChild(cardDiv);
  });
  
  wrapper.appendChild(accordion);
  
  const backBtn = document.createElement('button'); backBtn.className='btn-ghost'; backBtn.textContent='Voltar'; backBtn.addEventListener('click', ()=>{ state.view='home'; render(); });
  wrapper.appendChild(backBtn);
  
  el.recipeRunner.appendChild(wrapper);
}

function renderRecipeCardPreview(tacticId, tactic){
  const previewPane = el.recipeRunner.querySelector('.editor-layout__preview');
  if(!previewPane) return;
  state.recipeStories[tacticId] = buildStory(tactic, state.recipeAnswers[tacticId] || []);
  previewPane.innerHTML = '';
  const card = document.createElement('div'); card.className='card-live-preview';
  const title = document.createElement('h3'); title.textContent = tactic.name; card.appendChild(title);
  const meta = document.createElement('div'); meta.className='meta';
  const badge = document.createElement('span'); badge.className='badge badge--'+tactic.category.toLowerCase(); badge.textContent = tactic.category;
  meta.appendChild(badge);
  card.appendChild(meta);
  const sub = document.createElement('p'); sub.className='muted'; sub.textContent = 'História em construção'; card.appendChild(sub);
  const previewText = document.createElement('div'); previewText.className='preview'; previewText.textContent = buildStory(tactic, state.recipeAnswers[tacticId] || []);
  card.appendChild(previewText);
  previewPane.appendChild(card);
}

function renderBank(){
  clearMainSections(); el.bank.classList.remove('hidden'); el.bank.innerHTML='';
  const card = document.createElement('div'); card.className='detail-card';
  const h = document.createElement('h2'); h.textContent='Story Bank'; card.appendChild(h);
  if(!state.storyBank.length){
    const empty = document.createElement('p'); empty.textContent = 'Nenhuma história ainda. Crie sua primeira história!'; card.appendChild(empty);
    const cta = document.createElement('button'); cta.className='btn-primary'; cta.textContent='Criar minha primeira história'; cta.addEventListener('click', ()=>{ state.view='home'; render(); }); card.appendChild(cta);
    el.bank.appendChild(card); return;
  }
  const list = document.createElement('div'); list.className='bank-list';
  state.storyBank.forEach(item=>{
    const row = document.createElement('div'); row.className='bank-item';
    const left = document.createElement('div');
    const title = document.createElement('div'); title.textContent = item.type === 'recipe' ? `Recipe: ${item.recipeName}` : item.title; left.appendChild(title);
    const meta = document.createElement('div'); meta.className='muted';
    meta.textContent = item.type === 'recipe' ? `${item.stories.length} histórias — ${formatDate(item.createdAt)}` : `${item.tacticName || ''} — ${formatDate(item.createdAt)}`;
    left.appendChild(meta);
    row.appendChild(left);
    const actions = document.createElement('div'); actions.style.display='flex'; actions.style.gap='8px';
    const viewBtn = document.createElement('button'); viewBtn.className='btn-ghost'; viewBtn.textContent='Ver'; viewBtn.addEventListener('click', ()=>{ renderBankDetail(item.id); });
    const delBtn = document.createElement('button'); delBtn.className='btn-ghost'; delBtn.textContent='Deletar'; delBtn.addEventListener('click', ()=>{ if(confirm('Deletar esta história?')){ state.storyBank = state.storyBank.filter(s=>s.id!==item.id); saveStoryBank(); renderBank(); } });
    actions.appendChild(viewBtn); actions.appendChild(delBtn);
    row.appendChild(actions);
    list.appendChild(row);
  });
  card.appendChild(list);
  const back = document.createElement('button'); back.className='btn-ghost'; back.textContent='Voltar'; back.addEventListener('click', ()=>{ state.view='home'; render(); });
  card.appendChild(back);
  el.bank.appendChild(card);
}

function renderBankDetail(id){
  const item = state.storyBank.find(s=>s.id===id); if(!item) return;
  clearMainSections(); el.bankDetail.classList.remove('hidden'); el.bankDetail.innerHTML='';
  const card = document.createElement('div'); card.className='detail-card';
  const h = document.createElement('h2'); h.textContent = item.type === 'recipe' ? item.recipeName : item.title; card.appendChild(h);
  const meta = document.createElement('div'); meta.className='muted';
  meta.textContent = item.type === 'recipe' ? `${item.stories.length} histórias — ${formatDate(item.createdAt)}` : `${item.tacticName || ''} — ${formatDate(item.createdAt)}`;
  card.appendChild(meta);
  if(item.type === 'recipe'){
    item.stories.forEach(storyItem => {
      const storyTitle = document.createElement('h3'); storyTitle.textContent = storyItem.tacticName; storyTitle.style.marginTop = '16px'; storyTitle.style.marginBottom = '8px'; card.appendChild(storyTitle);
      const storyPreview = document.createElement('div'); storyPreview.className='preview'; storyPreview.textContent = storyItem.story; card.appendChild(storyPreview);
    });
  } else {
    const preview = document.createElement('div'); preview.className='preview'; preview.textContent = item.story; card.appendChild(preview);
  }
  const copyBtn = document.createElement('button'); copyBtn.className='btn-ghost'; copyBtn.textContent='Copiar'; copyBtn.addEventListener('click', ()=>{
    const textToCopy = item.type === 'recipe'
      ? item.stories.map(storyItem => `${storyItem.tacticName}\n${storyItem.story}`).join('\n\n')
      : item.story;
    copyText(textToCopy);
  });
  const delBtn = document.createElement('button'); delBtn.className='btn-ghost'; delBtn.textContent='Deletar'; delBtn.addEventListener('click', ()=>{ if(confirm('Deletar esta história?')){ state.storyBank = state.storyBank.filter(s=>s.id!==item.id); saveStoryBank(); renderBank(); } });
  const back = document.createElement('button'); back.className='btn-ghost'; back.textContent='Voltar'; back.addEventListener('click', ()=>{ state.view='bank'; render(); });
  card.appendChild(copyBtn); card.appendChild(delBtn); card.appendChild(back);
  el.bankDetail.appendChild(card);
}

// Main render dispatcher
function render(){
  renderFilters();
  if(state.view==='home'){ clearMainSections(); el.home.classList.remove('hidden'); renderCards(); }
  else if(state.view==='detail'){ renderDetail(); }
  else if(state.view==='editor'){ renderEditor(); }
  else if(state.view==='recipe-runner'){ renderRecipeRunner(); }
  else if(state.view==='preview'){ renderPreview(); }
  else if(state.view==='bank'){ renderBank(); }
  else if(state.view==='bank-detail'){ /* not used */ }
}

// EVENT HANDLERS and INIT
function initEventHandlers(){
  document.getElementById('nav-home').addEventListener('click', ()=>{ state.view='home'; render(); });
  document.getElementById('nav-bank').addEventListener('click', ()=>{ state.view='bank'; render(); });
}

function init(){
  loadStoryBank(); initEventHandlers(); render();
}

document.addEventListener('DOMContentLoaded', init);

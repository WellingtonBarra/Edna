'use strict';
const $=s=>document.querySelector(s), esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const key='edna-portugues-v1', day=86400000;
const empty=()=>({lessons:{},skills:{},history:[],diagnostic:null,examBest:null,session:null});
let data=empty(), storageOK=true;
try{const old=JSON.parse(localStorage.getItem(key));if(old&&typeof old==='object')data={...data,...old,lessons:old.lessons||{},skills:old.skills||{},history:Array.isArray(old.history)?old.history:[]};}catch{storageOK=false}
const save=()=>{try{localStorage.setItem(key,JSON.stringify(data));storageOK=true}catch{storageOK=false}};
let view='home',lessonID=null,labMode='dev',labReveal=false,flashIndex=0,flashRevealed=false,result=null;
const byLesson=id=>LESSONS.find(l=>l.id===id),rec=id=>EXAMPLES.find(r=>r.id===id),name=t=>TYPES[t]?.name||({base:'Orações e verbos',parts:'Sujeito e complementos',isso:'Teste do ISSO',forms:'Desenvolvidas e reduzidas',mix:'Comparação e pegadinhas'}[t]||t);
const shuffled=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b;};
const unique=a=>[...new Set(a)], normalize=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9 ]/g,' ').trim().replace(/\s+/g,' ');
const full=(r,form='dev')=>r.head+' '+r[form]+(r.tail?' '+r.tail:'')+'.';
const sentence=(r,form='dev',mark=false)=>mark?'<span class="part">'+esc(r.head)+'</span> <span class="clause">'+esc(r[form])+'</span>'+esc((r.tail?' '+r.tail:'')+'.'):esc(full(r,form));
const btn=(label,action,value='',secondary=false,extra='')=>'<button class="'+(secondary?'secondary':'primary')+'" data-action="'+esc(action)+'" data-value="'+esc(value)+'" '+extra+'>'+esc(label)+'</button>';
const actions=(...b)=>'<div class="actions'+(b.length===2?' two':'')+'">'+b.join('')+'</div>';
const doneCount=()=>LESSONS.filter(l=>data.lessons[l.id]?.mastered).length;
const due=()=>Object.entries(data.skills).filter(([k,s])=>s.due&&s.due<=Date.now()).sort((a,b)=>a[1].due-b[1].due).map(([k])=>k);
const recommended=()=>LESSONS.find(l=>!data.lessons[l.id]?.mastered)||LESSONS[LESSONS.length-1];
const typeNames=ids.map(t=>TYPES[t].name);
const badge=(s,kind='')=>'<span class="pill '+kind+'">'+esc(s)+'</span>';
const safeOpts=(options,answer)=>shuffled(unique([answer,...options]));
const make=(r,kind,form='dev')=>{
 const t=TYPES[r.t], cl=r[form], txt=full(r,form), key=r.id+'-'+kind+'-'+form;
 if(kind==='type' || kind==='recall'){
   return {id:key,record:r.id,topic:r.t,p:kind==='recall'?'Sem consultar: escreva a classificação da oração subordinada.':'Qual é a classificação da oração subordinada destacada?',context:txt,mark:{id:r.id,form},options:kind==='recall'?null:safeOpts(typeNames,t.name),answer:t.name,aliases:[t.name,'substantiva '+t.name,'oração subordinada substantiva '+t.name,'oração substantiva '+t.name,'subordinada substantiva '+t.name],why:t.why+' '+r.cue,hint:t.cue};
 }
 if(kind==='function'){
   return {id:key,record:r.id,topic:r.t,p:'Que função a oração destacada exerce?',context:txt,mark:{id:r.id,form},options:safeOpts(ids.map(x=>TYPES[x].role),t.role),answer:t.role,why:r.cue+' '+t.why,hint:t.cue};
 }
 if(kind==='clause'){
   return {id:key,record:r.id,topic:r.t,p:'Selecione somente a oração subordinada substantiva.',context:txt,options:safeOpts([r.head,full(r,form).replace(/\.$/, '')],cl),answer:cl,why:'“'+cl+'” é a oração subordinada; “'+r.head+'” é a oração principal. '+r.cue,hint:'Procure o trecho dependente que funciona como sujeito, objeto, complemento nominal, predicativo ou aposto.'};
 }
 if(kind==='replace'){
   const answer=r.short, base=r.head;
   const wrong=[base+' isso.',base+' disso.',base+' nisso.'].filter(x=>normalize(x)!==normalize(answer));
   return {id:key,record:r.id,topic:r.t,p:'Qual substituição por ISSO ou por uma forma equivalente preserva a função?',context:txt,options:safeOpts(wrong.slice(0,2),answer),answer,why:'“'+answer+'” mostra a função: '+t.role.toLowerCase()+'. '+r.cue,hint:'Mantenha a preposição exigida e, se necessário, reorganize a frase.'};
 }
 if(kind==='form'){
   let answer=form==='dev'?'Desenvolvida':'Reduzida de infinitivo';
   return {id:key,record:r.id,topic:'forms',type:r.t,p:'A oração destacada está em qual forma?',context:txt,mark:{id:r.id,form},options:safeOpts(['Desenvolvida','Reduzida de infinitivo'],answer),answer,why:form==='dev'?'Nesta frase, o verbo está conjugado e a oração é introduzida por uma conjunção integrante.': 'A oração não tem conjunção integrante e o verbo está no infinitivo (que pode ser composto ou pessoal).',hint:'Observe o verbo e a presença ou ausência de conjunção integrante.'};
 }
 if(kind==='both'){
   let formName=form==='dev'?'desenvolvida':'reduzida de infinitivo', opposite=form==='dev'?'reduzida de infinitivo':'desenvolvida',answer=t.name+' '+formName;
   let other=shuffled(ids.filter(x=>x!==r.t)).slice(0,2);
   return {id:key,record:r.id,topic:'forms',type:r.t,p:'Classifique a oração destacada quanto à função e à forma.',context:txt,mark:{id:r.id,form},options:safeOpts([t.name+' '+opposite,...other.map(x=>TYPES[x].name+' '+formName)],answer),answer,why:t.why+' '+r.cue+' A forma é '+formName+'.',hint:'Primeiro analise a função; depois veja se há verbo conjugado ou infinitivo.'};
 }
 if(kind==='transform'&&r.red){
   let target=form==='dev'?'red':'dev', targetName=target==='dev'?'desenvolvida':'reduzida de infinitivo', answer=full(r,target);
   const others=shuffled(EXAMPLES.filter(e=>e.id!==r.id&&e.t===r.t&&e[target])).slice(0,2).map(e=>full(e,target));
   return {id:key,record:r.id,topic:'forms',type:r.t,p:'Qual frase apresenta a mesma ideia na forma '+targetName+'?',context:txt,options:safeOpts([txt,...others],answer),answer,why:'Ao transformar a oração, mantemos sua função: '+t.name.toLowerCase()+'. '+(target==='red'?'O verbo passa ao infinitivo, sem conjunção integrante.':'A oração passa à forma conjugada e recebe a conjunção integrante.'),hint:'Procure a mesma ideia, alterando apenas a forma da oração.'};
 }
 return make(r,'type',form);
};
function recordPool(pool,n){
 const recent=data.history.slice(-22);
 const a=shuffled(pool).sort((x,y)=>Number(recent.includes(x.id))-Number(recent.includes(y.id)));
 return a.slice(0,n);
}
function quizSet(mode,lesson){
 if(mode==='lesson'){
  if(['base','parts','isso'].includes(lesson))return shuffled(BASICS.filter(q=>q.topic===lesson)).slice(0,6).map(q=>({...q,options:shuffled(q.options)}));
  if(ids.includes(lesson)){
   const others=ids.filter(t=>t!==lesson);
   const compare=lesson==='oi'?'cn':lesson==='cn'?'oi':lesson==='sub'?'pred':lesson==='pred'?'sub':lesson==='apo'?'pred':'oi';
   const own=recordPool(EXAMPLES.filter(r=>r.t===lesson),4), contrasts=recordPool(EXAMPLES.filter(r=>r.t===compare),1), extras=recordPool(EXAMPLES.filter(r=>others.includes(r.t)&&r.t!==compare),1);
   return shuffled([...own.map((r,i)=>make(r,['type','function','clause','recall'][i],'dev')),...contrasts.map(r=>make(r,'type')),...extras.map(r=>make(r,'type'))]);
  }
  if(lesson==='forms'){
   let records=recordPool(EXAMPLES.filter(r=>r.red),6);
   return shuffled(records.map((r,i)=>make(r,['form','form','transform','transform','both','both'][i],i%2?'red':'dev')));
  }
  if(lesson==='mix'){
   const records=ids.map(t=>recordPool(EXAMPLES.filter(r=>r.t===t),1)[0]);
   const questions=records.map((r,i)=>make(r,i===3?'recall':i===4?'both':'type',r.red&&i%2?'red':'dev'));
   return shuffled([...questions,...shuffled(BASICS.filter(q=>q.topic==='mix')).slice(0,3).map(q=>({...q,options:shuffled(q.options)}))]);
  }
 }
 if(mode==='diagnostic'){
   const records=ids.map(t=>recordPool(EXAMPLES.filter(r=>r.t===t),1)[0]);
   const basic=shuffled(BASICS.filter(q=>['base','parts','isso'].includes(q.topic))).slice(0,3).map(q=>({...q,options:shuffled(q.options)}));
   return shuffled([...records.map(r=>make(r,'type')),...basic,make(recordPool(EXAMPLES.filter(r=>r.red),1)[0],'form','red')]);
 }
 if(mode==='exam'){
   // Prova balanceada: todos os tipos aparecem; nenhuma pergunta é repetida no mesmo simulado.
   const qs=[];
   for(const [i,t] of shuffled(ids).entries()){
     const rr=recordPool(EXAMPLES.filter(r=>r.t===t&&r.red),3);
     qs.push(make(rr[0],'type','dev'),make(rr[1],'both',i%2?'red':'dev'),make(rr[2],Math.random()<.5?'function':'transform',i%2?'dev':'red'));
   }
   return shuffled(qs);
 }
 if(mode==='review'){
   const topics=due().length?due():Object.keys(data.skills).filter(t=>data.skills[t]?.wrong).slice(0,6);
   const chosen=topics.length?topics.slice(0,7):ids;
   const qs=[];
   for(const t of chosen){
      if(ids.includes(t)){const rr=recordPool(EXAMPLES.filter(r=>r.t===t),2);qs.push(make(rr[0],'type'),make(rr[1],'function','dev'));}
      else if(t==='forms'){const rr=recordPool(EXAMPLES.filter(r=>r.red),2);qs.push(make(rr[0],'form','red'),make(rr[1],'both','dev'))}
      else{const rr=shuffled(BASICS.filter(q=>q.topic===t)).slice(0,2);qs.push(...rr.map(q=>({...q,options:shuffled(q.options)})));}
   }
   return shuffled(qs).slice(0,14);
 }
 return [];
}
const session=()=>data.session;
const isFormal=s=>s?.mode==='exam'||s?.mode==='diagnostic';
function start(mode,lid=null){
 if(data.session&&data.session.i<data.session.questions.length&&!confirm('Há uma atividade em andamento. Começar outra e deixar a anterior?'))return;
 const questions=quizSet(mode,lid);
 if(!questions.length)return;
 data.session={mode,lid,questions,i:0,answers:[],hints:[],revealed:false,created:Date.now()};save();view='quiz';render();
}
function score(s){return s.answers.filter(a=>a.correct).length}
function correct(q,value){if(q.options)return value===q.answer;const n=normalize(value);return (q.aliases||[q.answer]).some(a=>normalize(a)===n);}
function answer(value){
 const s=session();if(!s||s.revealed||s.answers[s.i])return;const q=s.questions[s.i];if(!String(value).trim())return;
 const a={value,correct:correct(q,value)};s.answers[s.i]=a;
 if(!isFormal(s)){s.revealed=true;save();render(false);$('.feedback')?.focus({preventScroll:true});$('.feedback')?.scrollIntoView({block:'nearest'});}
 else{advance();}
}
function advance(){
 const s=session();if(!s||!s.answers[s.i])return;
 if(s.i+1>=s.questions.length){finish(s);return;}
 s.i++;s.revealed=false;save();render();
}
function finish(s){
 const total=s.questions.length,good=score(s);
 const grouped={};
 s.questions.forEach((q,i)=>{const g=grouped[q.topic]||(grouped[q.topic]={good:0,n:0});g.n++;if(s.answers[i]?.correct)g.good++;if(q.record)data.history.push(q.record);});
 data.history=data.history.slice(-120);
 for(const [topic,g] of Object.entries(grouped)){
   const a=data.skills[topic]||{seen:0,right:0,wrong:0,interval:0,due:null};
   a.seen+=g.n;a.right+=g.good;a.wrong+=g.n-g.good;
   if(g.good<g.n){a.due=Date.now();a.interval=0;}
   else if(s.mode==='review'){const intervals=[1,3,7,14];a.interval=Math.min(a.interval||0,3);a.due=Date.now()+intervals[a.interval]*day;a.interval=Math.min(a.interval+1,3);}
   else if(!a.due||a.due<=Date.now()){a.due=Date.now()+day;}
   data.skills[topic]=a;
 }
 if(s.mode==='lesson'){
   const old=data.lessons[s.lid]||{attempts:0,best:0,mastered:false};
   old.attempts++;old.best=Math.max(old.best,Math.round(good/total*100));if(good===total&&!(s.hints||[]).length)old.mastered=true;data.lessons[s.lid]=old;
 }
 if(s.mode==='exam'){data.examBest=Math.max(data.examBest??0,Math.round(good/total*100));}
 if(s.mode==='diagnostic'){data.diagnostic={good,total,at:Date.now()};}
 result={...s,good,total,grouped};data.session=null;save();view='result';render();
}
function home(){
 const n=recommended(), reviewCount=due().length, resumed=session();
 return '<section class="panel hero"><div class="hero-mark" aria-hidden="true">✦</div><div class="eyebrow">Sua preparação para a prova</div><h1>Oi, Edna! Vamos dominar Português?</h1><p>Aprenda as orações subordinadas substantivas com frases do dia a dia. Primeiro descubra as regras; depois pratique até conseguir resolver sem ajuda.</p>'+actions(btn(resumed?'Continuar atividade':doneCount()===0?'Começar minha trilha':'Continuar: '+n.title,resumed?'resume':'lesson',n.id),btn(data.diagnostic?'Refazer diagnóstico':'Descobrir o que já sei','start','diagnostic',true))+'<p class="tiny">O objetivo é acertar questões novas, não decorar respostas.</p></section><div class="stat-grid"><div class="stat"><b>'+doneCount()+'/11</b><span>Aulas dominadas</span></div><div class="stat"><b>'+reviewCount+'</b><span>Assuntos para revisar</span></div><div class="stat"><b>'+(data.examBest===null?'—':data.examBest+'%')+'</b><span>Melhor simulado</span></div></div><section class="panel"><h2>Seu jeito de aprender</h2><div class="features"><div class="feature"><span class="symbol">↔</span><b>Descobrir</b><p>Manipule frases e veja como elas mudam.</p></div><div class="feature"><span class="symbol">✎</span><b>Praticar</b><p>Responda com menos ajuda a cada etapa.</p></div><div class="feature"><span class="symbol">↻</span><b>Revisar</b><p>Volte aos assuntos em que teve dificuldade.</p></div></div>'+actions(btn('Ver minha trilha','go','trail',true),btn('Cartões dos seis macetes','go','flash',true))+'</section>'+(!storageOK?'<div class="notice">O navegador não está permitindo salvar o progresso. A atividade ainda funciona, mas pode não ser recuperada ao fechar a página.</div>':'');
}
function trail(){
 return '<div class="eyebrow">Meu caminho de estudo</div><h1>Minha trilha</h1><p>Conquiste cada aula acertando todas as questões de uma tentativa, sem abrir dicas. Você pode estudar qualquer assunto na ordem que preferir.</p>'+GROUPS.map((g,k)=>'<section class="group"><h2>'+esc(g)+'</h2>'+LESSONS.filter(l=>l.group===k).map(l=>{const n=LESSONS.indexOf(l)+1,s=data.lessons[l.id];return '<button class="lesson-row" data-action="lesson" data-value="'+l.id+'"><span class="num">'+n+'</span><span><b>'+esc(l.title)+'</b><small>'+esc(l.desc)+'</small></span><span class="status '+(s?.mastered?'done':'')+'">'+(s?.mastered?'✓ Dominada':s?.attempts?'Melhor: '+s.best+'%':'›')+'</span></button>'}).join('')+'</section>').join('')+actions(btn('Simulado final','go','exam'),btn('Revisão de erros','go','review',true));
}
function lab(l){
 const r=rec(l.record), t=TYPES[r.t], form=labMode==='red'&&r.red?'red':'dev', reveal=labReveal;
 const show=form==='dev'?sentence(r,'dev',reveal):sentence(r,'red',reveal);
 return '<section class="lab '+t.color+'"><div class="lab-heading">✦ Experimente você mesma</div><p>Leia a frase. Encontre a oração subordinada antes de conferir.</p><div class="sentence">'+show+'</div><div class="lab-controls"><button class="chip '+(reveal?'active':'')+'" data-action="labReveal">'+(reveal?'Ocultar divisão':'Separar as orações')+'</button><button class="chip '+(labMode==='isso'?'active':'')+'" data-action="labIsso">'+(labMode==='isso'?'Voltar à frase':'Trocar por ISSO')+'</button>'+(r.red?'<button class="chip '+(labMode==='red'?'active':'')+'" data-action="labForm">'+(form==='red'?'Ver desenvolvida':'Ver reduzida')+'</button>':'')+'</div>'+(labMode==='isso'?'<div class="lab-result"><strong>'+esc(r.short)+'</strong><p>'+esc(r.cue)+'</p></div>':reveal?'<div class="lab-result"><strong>'+esc(t.name)+'</strong><p>'+esc(t.why)+' '+esc(r.cue)+'</p></div>':'')+'</section>';
}
function lesson(){
 let l=byLesson(lessonID)||recommended();lessonID=l.id;let n=LESSONS.indexOf(l)+1;
 const old=data.lessons[l.id];let s=session();
 return '<div class="eyebrow">'+esc(GROUPS[l.group])+' · Aula '+n+' de 11</div><h1>'+esc(l.title)+'</h1><p>'+esc(l.goal)+'</p><section class="panel">'+(old?.mastered?badge('Aula dominada','good'):'')+'<h2>Entenda em três passos</h2><div class="step-list">'+l.steps.map(([h,p],i)=>'<div class="step"><div class="num">'+(i+1)+'</div><div><h3>'+esc(h)+'</h3><p>'+esc(p)+'</p></div></div>').join('')+'</div>'+lab(l)+'<div class="tip"><b>Macete:</b> '+esc(l.tip)+'</div>'+actions(s?.mode==='lesson'&&s.lid===l.id?btn('Continuar prática','resume'):btn('Agora vou praticar','startLesson',l.id),btn('Voltar à trilha','go','trail',true))+'</section>'+(l.id==='mix'?'<section class="panel"><h2>Compare as seis funções</h2>'+typeGrid()+'</section>':'');
}
function typeGrid(){return '<div class="category-grid">'+ids.map(k=>{const t=TYPES[k];return '<div class="category '+t.color+'"><b>'+esc(t.name)+'</b><p>'+esc(t.role)+'</p><p>'+esc(t.short)+'</p></div>'}).join('')+'</div>'}
function quiz(){
 const s=session();if(!s){view='home';return home();}
 const q=s.questions[s.i],a=s.answers[s.i],formal=isFormal(s),h=s.mode==='lesson'?byLesson(s.lid).title:s.mode==='exam'?'Simulado final':s.mode==='review'?'Revisão inteligente':'Diagnóstico inicial';
 const rr=q.mark?rec(q.mark.id):null;
 const ctx=q.context?'<div class="sentence">'+(rr?sentence(rr,q.mark.form,true):esc(q.context))+'</div>':'';
 const options=q.options?'<div class="options" role="group" aria-label="Alternativas">'+q.options.map((v,i)=>{let cls=s.revealed?(v===q.answer?' correct':a?.value===v?' wrong':''):'';return '<button class="option'+cls+'" data-action="answer" data-value="'+esc(v)+'" '+(s.revealed?'disabled':'')+'><span class="letter">'+String.fromCharCode(65+i)+'</span><span>'+esc(v)+'</span></button>'}).join('')+'</div>':'<form id="typed-form"><label for="typed-answer" class="tiny muted">Escreva o nome da classificação.</label><input class="text-answer" id="typed-answer" autocomplete="off" maxlength="100" placeholder="Ex.: objetiva direta" value="'+esc(a?.value||'')+'" '+(s.revealed?'disabled':'required')+'>'+(s.revealed?'':actions('<button class="primary" type="submit">Conferir resposta</button>'))+'</form>';
 return '<div class="quiz-meta"><div class="eyebrow">'+esc(h)+'</div><span class="tiny muted">'+(s.i+1)+' de '+s.questions.length+'</span></div><div class="guide-progress" aria-hidden="true">'+s.questions.map((_,i)=>'<span class="'+(i<=s.i?'on':'')+'"></span>').join('')+'</div><section class="panel">'+badge(formal?'Sem dicas · resultado ao final':s.mode==='review'?'Nova questão para revisar':'Prática')+ctx+'<h2 class="question">'+esc(q.p)+'</h2>'+(!formal&&!s.revealed&&q.hint?'<details class="hint" id="question-hint"><summary>Preciso de uma dica</summary><p>'+esc(q.hint)+'</p></details>':'')+options+(s.revealed?'<div class="feedback '+(a.correct?'':'bad')+'" tabindex="-1" role="status"><strong>'+(a.correct?'Muito bem, Edna! Você acertou.':'Vamos entender o erro.')+'</strong>'+(!a.correct?'<p>Resposta correta: <strong>'+esc(q.answer)+'</strong></p>':'')+'<p>'+esc(q.why)+'</p></div>'+actions(btn(s.i+1===s.questions.length?'Ver meu resultado':'Próxima pergunta','next')):'')+'</section>'+actions(btn('Pausar e voltar à trilha','go','trail',true));
}
function resultPage(){
 const r=result;if(!r){view='home';return home();}
 const perfect=r.good===r.total, ex=r.mode==='exam', diag=r.mode==='diagnostic',lesson=r.mode==='lesson', pct=Math.round(r.good/r.total*100), title=perfect?'Parabéns, Edna!':diag?'Agora sabemos por onde começar.':'Você está aprendendo!';
 let next=lesson?LESSONS[LESSONS.findIndex(l=>l.id===r.lid)+1]:null;
 return '<section class="panel hero"><div class="hero-mark" aria-hidden="true">'+(perfect?'★':'✦')+'</div><div class="eyebrow">'+(ex?'Simulado concluído':diag?'Diagnóstico concluído':lesson?'Prática concluída':'Revisão concluída')+'</div><h1>'+title+'</h1><div class="score">'+r.good+'/'+r.total+'</div><p>'+pct+'% de acertos. '+(perfect?'Você acertou todas as questões desta tentativa.': 'Revise as explicações e pratique novas questões.')+'</p>'+(lesson?'<p class="tiny">'+(perfect&&!(r.hints||[]).length?'Aula marcada como dominada. Continue revisando para manter o conteúdo na memória.':perfect?'Você acertou tudo com dicas. Para marcar domínio, faça uma nova tentativa sem abrir dicas.':'Para dominar a aula, tente acertar todas as questões sem abrir dicas.')+'</p>':'')+actions(lesson?btn(perfect&&!(r.hints||[]).length&&next?'Próxima aula':'Praticar novas questões',perfect&&!(r.hints||[]).length&&next?'lesson':'startLesson',perfect&&!(r.hints||[]).length&&next?next.id:r.lid):btn(ex?'Rever os assuntos':'Ir para a trilha','go',ex?'review':'trail'),btn(lesson?'Ver trilha':ex?'Novo simulado':'Revisão inteligente',ex?'start': 'go',ex?'exam':lesson?'trail':'review',true))+(lesson&&perfect&&!(r.hints||[]).length&&next?actions(btn('Praticar novamente','startLesson',r.lid,true)):'')+'</section><section class="panel"><h2>Como você foi por assunto</h2><div class="category-grid">'+Object.entries(r.grouped).map(([t,g])=>'<div class="category '+(TYPES[t]?.color||'violet')+'"><b>'+esc(name(t))+'</b><p>'+g.good+' de '+g.n+' acertos · '+Math.round(g.good/g.n*100)+'%</p></div>').join('')+'</div></section><section class="panel"><h2>'+((ex||diag)?'Gabarito comentado':'Revise suas respostas')+'</h2>'+(r.questions.filter((q,i)=>ex||diag||!r.answers[i].correct).length?r.questions.map((q,i)=>{const a=r.answers[i];if(!ex&&!diag&&a.correct)return '';return '<div class="review-item">'+badge(a.correct?'Acertou':'Para revisar',a.correct?'good':'warn')+(q.context?'<p><strong>'+esc(q.context)+'</strong></p>':'')+'<p>'+esc(q.p)+'</p><p class="tiny">Sua resposta: '+esc(a.value)+'</p><p>Resposta certa: <strong>'+esc(q.answer)+'</strong></p><p>'+esc(q.why)+'</p></div>'}).join(''):'<p>Não houve erros nesta tentativa. Muito bem!</p>')+'</section>';
}
function review(){
 const list=due(), skillEntries=Object.entries(data.skills);
 return '<div class="eyebrow">Memória e confiança</div><h1>Minha revisão</h1><p>As questões mudam a cada tentativa. Os erros voltam mais cedo; os acertos espaçam a próxima revisão.</p><section class="panel"><h2>'+ (list.length?'Assuntos para revisar agora':'Nenhuma revisão vencida')+'</h2>'+(list.length?'<div class="category-grid">'+list.map(t=>'<div class="category '+(TYPES[t]?.color||'violet')+'"><b>'+esc(name(t))+'</b><p>Revisão disponível agora.</p></div>').join('')+'</div>':'<p>Você pode fazer uma revisão geral para reforçar a memória, mesmo antes da próxima data.</p>')+actions(btn(list.length?'Revisar meus pontos fracos':'Fazer revisão geral','start','review'),btn('Cartões de memorização','go','flash',true))+'</section>'+(skillEntries.length?'<section class="panel"><h2>Seu histórico por assunto</h2><div class="table-wrap"><table><thead><tr><th>Assunto</th><th>Acertos</th><th>Próxima revisão</th></tr></thead><tbody>'+skillEntries.map(([k,s])=>'<tr><td>'+esc(name(k))+'</td><td>'+s.right+'/'+s.seen+'</td><td>'+(s.due<=Date.now()?'Hoje':new Date(s.due).toLocaleDateString('pt-BR'))+'</td></tr>').join('')+'</tbody></table></div></section>':'');
}
function flash(){
 const t=TYPES[ids[flashIndex]],r=EXAMPLES.find(x=>x.t===ids[flashIndex]);
 return '<div class="eyebrow">Recuperação ativa · cartão '+(flashIndex+1)+' de '+ids.length+'</div><h1>Macetes de memória</h1><p>Tente lembrar o nome da classificação antes de revelar a resposta.</p><section class="panel"><div class="flashcard '+t.color+'"><small>'+(flashRevealed?'Resposta':'Qual é a classificação?')+'</small><h2>'+(flashRevealed?esc(t.name):esc(t.role))+'</h2><div class="sentence">'+sentence(r,'dev',true)+'</div>'+(flashRevealed?'<p>'+esc(t.cue)+'</p>':'')+'</div>'+actions(btn(flashRevealed?'Ocultar resposta':'Mostrar resposta','flashReveal'),btn('Próximo cartão','flashNext','',true))+'</section>'+actions(btn('Voltar à revisão','go','review',true));
}
function exam(){
 return '<div class="eyebrow">Preparação para a prova</div><h1>Simulado final</h1><section class="panel hero"><div class="hero-mark" aria-hidden="true">★</div><h2>18 questões, sem ajuda</h2><p>Todos os seis tipos aparecem na prova. Além da classificação, você vai analisar funções e formas desenvolvidas e reduzidas.</p><div class="stat-grid"><div class="stat"><b>18</b><span>Questões</span></div><div class="stat"><b>6</b><span>Classificações</span></div><div class="stat"><b>'+(data.examBest===null?'—':data.examBest+'%')+'</b><span>Melhor nota</span></div></div><p class="tiny">O gabarito aparece apenas no final. Não há limite de tempo. Cada nova prova seleciona questões variadas do banco.</p>'+actions(session()?.mode==='exam'?btn('Continuar simulado','resume'):btn('Começar simulado','start','exam'),btn('Revisar antes','go','review',true))+'</section><section class="panel"><h2>O que será cobrado</h2>'+typeGrid()+'<p>Também: forma desenvolvida, reduzida de infinitivo e a função sintática de cada oração.</p></section>';
}
function sources(){
 return '<h1>Referências e progresso</h1><section class="panel sources"><h2>Material de estudo</h2><p>As atividades são originais e baseadas em gramática normativa e práticas de aprendizagem pesquisadas.</p>'+SOURCES.map(([n,u])=>'<a href="'+esc(u)+'" target="_blank" rel="noopener noreferrer">'+esc(n)+'</a>').join('')+'</section><section class="panel"><h2>Seu progresso</h2><p>O progresso desta matéria é salvo neste navegador. Ele é independente do site de Matemática.</p><p>As datas de revisão dependem do relógio do dispositivo. Este site não envia dados para terceiros nem sincroniza dispositivos.</p>'+actions(btn('Apagar apenas o progresso de Português','reset','',true),btn('Voltar ao início','go','home',true))+'</section>';
}
function go(v){view=v;render();}
function render(focus=true){
 $('#progress-label').textContent=doneCount()+' de 11 aulas dominadas';$('#progress-bar').style.width=(doneCount()/11*100)+'%';$('#progress-track').setAttribute('aria-valuenow',doneCount());
 const fn={home,trail,lesson,quiz,result:resultPage,review,flash,exam,sources}[view]||home;
 $('#screen').innerHTML=fn();
 document.querySelectorAll('nav [data-go]').forEach(b=>b.classList.toggle('active',b.dataset.go===view));
 if(focus){window.scrollTo(0,0);$('#screen').focus({preventScroll:true});}
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b||b.disabled)return;
 if(b.dataset.go){go(b.dataset.go);return;}
 const action=b.dataset.action,val=b.dataset.value||'';
 switch(action){
  case 'go':go(val);return;
  case 'lesson':lessonID=val;labMode='dev';labReveal=false;go('lesson');return;
  case 'labReveal':labReveal=!labReveal;render(false);return;
  case 'labIsso':labMode=labMode==='isso'?'dev':'isso';render(false);return;
  case 'labForm':labMode=labMode==='red'?'dev':'red';render(false);return;
  case 'startLesson':start('lesson',val);return;
  case 'start':start(val);return;
  case 'resume':if(session()){go('quiz');}else go('home');return;
  case 'answer':answer(val);return;
  case 'next':advance();return;
  case 'flashReveal':flashRevealed=!flashRevealed;render(false);return;
  case 'flashNext':flashIndex=(flashIndex+1)%ids.length;flashRevealed=false;render(false);return;
  case 'reset':if(confirm('Apagar somente as respostas e o progresso de Português neste navegador?')){data=empty();save();result=null;go('home');}return;
 }
});
document.addEventListener('toggle',e=>{if(e.target.id==='question-hint'&&e.target.open){const s=session();if(s){s.hints=s.hints||[];if(!s.hints.includes(s.i))s.hints.push(s.i);save();}}},true);
document.addEventListener('submit',e=>{if(e.target.id==='typed-form'){e.preventDefault();const v=$('#typed-answer').value.trim();if(v)answer(v);}});
render();

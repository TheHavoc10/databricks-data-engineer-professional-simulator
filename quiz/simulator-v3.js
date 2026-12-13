(function(){
"use strict";
const FILES=[...["01","02","03","04","05","06","07","08","09"].map(n=>["quiz/original/"+n+".json","original"]),...["01","02","03"].map(n=>["quiz/advanced/"+n+".json","advanced"]),...["04","05"].map(n=>["quiz/advanced/"+n+".json","refuerzo"]),["quiz/pdf-aportado.json","pdf"],["quiz/examen-2026-70.json","pdf2"],["quiz/examen-3.json","pdf3"]];
const BANKS={all:"Combinado · 337",examen:"Preguntas de examen · 207 (tres PDF)",pdf:"Examen · PDF 1 · 67",pdf2:"Examen · PDF 2 · 70",pdf3:"Preguntas de examen 3 · 70",original:"Originales revisadas · 60",advanced:"Avanzadas sintéticas · 45",refuerzo:"Refuerzo sintético · 25"};
const DOMAINS={"01":"Desarrollo Python y SQL","02":"Ingesta","03":"Transformación y calidad","04":"Observabilidad","05":"Optimización","06":"Seguridad","07":"Gobierno","08":"CI/CD y debugging","09":"Modelado"};
const QUOTAS={"01":14,"02":7,"03":7,"04":6,"05":9,"06":5,"07":3,"08":6,"09":3};
const KEY="de-pro-original-exam-v1";
const ORIGINAL_REVISION="2026-12-hard-scenarios-v2";
let bank=null,loading=null,root=null,clock=null,lastClick=null;
function readState(){try{const v=JSON.parse(localStorage.getItem(KEY)||"{}");return {session:v.session||null,progress:v.progress||{},history:v.history||[],originalRevision:v.originalRevision||null}}catch{return {session:null,progress:{},history:[],originalRevision:null}}}
let st=readState();
function save(){try{localStorage.setItem(KEY,JSON.stringify(st))}catch{}}
function esc(x){return String(x??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function fmt(x){return esc(x).replace(/\x60([^\x60\n]+)\x60/g,"<code>$1</code>").replace(/\n/g,"<br>")}
function shuf(arr){let a=[...arr];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function get(id){return bank.find(q=>q.id===id)}
function multi(q){return q.answer.length>1}
function valid(q,v){return !!v&&[...v].sort().join("")===q.answer}
function score(s){let q=s.ids.map(get),answered=q.filter(x=>s.answers[x.id]).length,correct=q.filter(x=>valid(x,s.answers[x.id])).length;return {total:q.length,answered,correct,percent:q.length?Math.round(correct/q.length*100):0}}
function pool(which){return bank.filter(q=>which==="all"||(which==="examen"&&(q.bankId==="pdf"||q.bankId==="pdf2"||q.bankId==="pdf3"))||q.bankId===which)}
function sample(pool,n){let picked=[],used=new Set();for(const [domain,qty] of Object.entries(QUOTAS)){for(const q of shuf(pool.filter(x=>x.domain===domain)).slice(0,qty))if(!used.has(q.id)){picked.push(q);used.add(q.id)}}for(const q of shuf(pool))if(picked.length<n&&!used.has(q.id)){picked.push(q);used.add(q.id)}return shuf(picked).slice(0,n)}
function selectBanks(id){return '<label>Banco<select id="'+id+'">'+Object.entries(BANKS).map(([v,n])=>'<option value="'+v+'">'+esc(n)+'</option>').join("")+'</select></label>'}
function shell(){return '<div class="oq oq-v3" id="oq-root"><div id="oq-view"><p>Cargando preguntas…</p></div></div>'}
function menu(){
 return '<div class="oq-hero"><div><div class="eyebrow">SIMULADOR PROFESSIONAL 2026</div><h1>337 preguntas en seis bancos + selector de examen</h1><p>Preguntas originales, escenarios avanzados y preguntas del PDF aportado, incluyendo selección múltiple, APIs, comandos y código.</p><div class="oq-tags"><span>207 de examen · 3 PDF</span><span>130 sintéticas</span><span>337 preguntas</span><span>54 de selección múltiple</span></div></div><div class="oq-hero-side"><strong>'+Object.values(st.progress).filter(v=>v.correct) .length+'/337</strong><span>acertadas en modo estudio</span></div></div>'+
 '<div class="oq-pdf-note oq-warning-box"><strong>Nota de fiabilidad</strong><p>«Preguntas de examen» reúne las 67 preguntas aprovechables del primer PDF y las 70 del segundo, además de las 70 del tercero. Las respuestas propuestas pueden tener errores; las dudosas muestran advertencias. El segundo PDF presenta un error de maquetación en su pregunta 67. El primer PDF carecía de las preguntas completas 9, 19 y 64. No se ha verificado su publicación oficial por Databricks.</p></div>'+
 '<div class="oq-setup-grid"><section class="panel oq-setup-card"><div class="oq-mode-icon">◈</div><h2>Modo estudio</h2><p>Escoge banco y bloque. Corrige de inmediato, consulta la explicación y enlaza con la Academia.</p>'+selectBanks("study-bank")+
 '<label>Bloque<select id="study-domain"><option value="all">Todos los bloques</option>'+Object.entries(DOMAINS).map(([k,v])=>'<option value="'+k+'">'+k+' · '+esc(v)+'</option>').join("")+'</select></label><button class="button primary" data-v3="study">Empezar estudio →</button></section>'+
 '<section class="panel oq-setup-card"><div class="oq-mode-icon">⏱</div><h2>Modo examen</h2><p>Selecciona los tres PDF juntos, uno por separado o el banco combinado. Puedes hacer 60 preguntas o todas las del banco elegido.</p>'+selectBanks("exam-bank")+
 '<label>Extensión<select id="exam-size"><option value="60">Hasta 60 preguntas · 2 min/pregunta</option><option value="all">Todas las preguntas del banco seleccionado</option></select></label><div class="oq-timer-explainer">Tiempo: 2 minutos por pregunta. Soluciones ocultas hasta finalizar. Las preguntas múltiples requieren acertar todas las opciones correctas.</div><button class="button primary" data-v3="exam">Iniciar examen →</button></section></div>'+
 '<div class="oq-archive-link"><b>Archivo comunitario anterior</b><p>Los 196 ítems de 2025 permanecen en una sección independiente.</p><a class="button ghost" href="#/archive">Abrir archivo histórico →</a></div>'+
 '<section class="panel oq-history"><h3>Últimos simulacros</h3>'+(st.history.length?st.history.slice(-7).reverse().map(v=>'<div class="oq-history-row"><span>'+esc((v.date||"").slice(0,10))+' · '+esc((BANKS[v.bank]||"Anterior")+(v.previousVersion?" · versión previa":""))+'</span><strong>'+v.correct+'/'+v.total+'</strong><span>'+v.percent+'% · '+v.minutes+' min</span></div>').join(""):'<p class="muted">Aún no hay simulacros finalizados.</p>')+'</section>';
}
function start(mode,source,domain,size="60"){
 let pp=pool(source).filter(q=>mode==="exam"||domain==="all"||q.domain===domain),limit=size==="all"?pp.length:60,set=mode==="exam"?(source==="all"&&limit===60?sample(pp,60):shuf(pp).slice(0,limit)):shuf(pp);
 if(!set.length)return;
 st.session={mode,source,domain,ids:set.map(q=>q.id),index:0,answers:{},checked:{},flags:{},start:Date.now(),deadline:mode==="exam"?Date.now()+set.length*120000:null,finished:false,review:false};
 lastClick=null;save();render();
}
function remain(s){return Math.max(0,Math.ceil((s.deadline-Date.now())/1000))}
function clockText(s){if(s.mode!=="exam")return "SIN LÍMITE";let a=remain(s);return [Math.floor(a/3600),Math.floor(a%3600/60),a%60].map(n=>String(n).padStart(2,"0")).join(":")}
function current(){return get(st.session.ids[st.session.index])}
function question(review){
 let s=st.session,q=current(),selected=s.answers[q.id]||"",reveal=review||s.finished||(s.mode==="study"&&s.checked[q.id]);
 const optionHTML=q.options.map((o,i)=>{const k="ABCDE"[i],picked=selected.includes(k),right=reveal&&q.answer.includes(k),wrong=reveal&&!q.answer.includes(k);
  return '<button data-v3="pick" data-letter="'+k+'" '+(reveal?"disabled":"")+' class="oq-option '+(picked?"picked ":"")+(right?"right ":wrong?"wrong ":"")+'" aria-pressed="'+picked+'"><b class="oq-letter">'+k+'</b><span>'+fmt(o)+'</span>'+(right?'<b class="oq-check-symbol">✓</b>':wrong?'<b class="oq-cross-symbol">×</b>':"")+'</button>'}).join("");
 const why=q.whyWrong&&q.whyWrong.length===q.options.length?q.whyWrong.map((a,i)=>q.answer.includes("ABCDE"[i])?"":'<p><b class="oq-bad">× '+("ABCDE"[i])+'</b> '+fmt(a||"Revisión pendiente.")+'</p>').join(""):'<p>El PDF no contiene una explicación separada de cada distractor. Se conserva únicamente la explicación original.</p>';
 const explain=reveal?'<div class="oq-answer-panel"><div class="oq-answer-title">'+(valid(q,selected)?'<span class="oq-good">✓ Acertada</span>':'<span class="oq-bad">✕ '+(selected?"Incorrecta":"Sin responder")+'</span>')+'<small>Correcta'+(multi(q)?"s":"")+': '+q.answer.split("").join(" + ")+'</small></div>'+((q.bankId==="pdf"||q.bankId==="pdf2"||q.bankId==="pdf3")?(q.originalAnswer&&q.originalAnswer!==q.answer?'<p class="oq-pdf-proposed">Clave corregida mediante revisión técnica: '+esc(q.originalAnswer)+' → '+esc(q.answer)+'. Se conserva la respuesta original del documento.</p>':'<p class="oq-pdf-proposed">Clave propuesta por el documento aportado. Las explicaciones de distractores son editoriales; si hay advertencias, se muestran debajo.</p>'):"")+
 '<p>'+fmt(q.explanation)+'</p>'+(q.reviewWarnings&&q.reviewWarnings.length?'<div class="oq-warning-box"><strong>Revisión técnica prioritaria</strong>'+q.reviewWarnings.map(w=>'<p>'+fmt(w)+'</p>').join('')+'</div>':'')+'<details><summary>Por qué las otras opciones son incorrectas</summary>'+why+'</details><a href="'+esc(q.source)+'" class="oq-official-link" target="_blank" rel="noopener noreferrer">Documentación relacionada ↗</a></div>':"";
 return '<section class="oq-question-card"><div class="oq-qhead"><span class="oq-identity">'+q.id+'</span><span>'+q.objective+'</span><span>'+(q.bankId==="pdf"?"EXAMEN · PDF 1":q.bankId==="pdf2"?"EXAMEN · PDF 2":q.bankId==="pdf3"?"EXAMEN 3":q.bankId==="advanced"?"AVANZADA SINTÉTICA":q.bankId==="refuerzo"?"REFUERZO SINTÉTICO":"ORIGINAL 2026")+'</span><span>Pregunta '+(s.index+1)+'/'+s.ids.length+'</span></div>'+
 '<h2>'+fmt(q.stem)+'</h2>'+(q.code?'<div class="oq-code"><div class="oq-code-header"><span>SQL / PYSPARK / YAML</span><button data-v3="copy" class="oq-copy">Copiar</button></div><pre><code>'+esc(q.code)+'</code></pre></div>':"")+
 (multi(q)?'<div class="oq-multi-notice"><b>SELECCIÓN MÚLTIPLE</b> · Marca '+q.answer.length+' opciones. La pregunta solo puntúa si aciertas todas.</div>':"")+'<div class="oq-options">'+optionHTML+'</div>'+
 (!reveal&&s.mode==="study"?'<div class="oq-check-row"><button data-v3="check" class="button primary" '+(selected.length!==q.answer.length?"disabled":"")+'>Comprobar</button><small>'+(multi(q)?"Elige dos opciones y pulsa comprobar.":"Doble clic sobre una opción para comprobar.")+'</small></div>':"")+explain+'</section>';
}
function grid(review){let s=st.session;return '<aside class="oq-sidebar"><h3>Mapa de preguntas</h3><p>Azul: respondida · verde/rojo: corrección · estrella: revisión</p><div class="oq-grid">'+s.ids.map((id,i)=>{let q=get(id),answered=s.answers[id],checked=review||s.finished||!!s.checked[id],status=checked?(valid(q,answered)?"correct":"incorrect"):(answered?"answered":"pending");return '<button class="oq-grid-button '+status+(i===s.index?" current":"")+(s.flags[id]?" flagged":"")+'" data-v3="goto" data-index="'+i+'">'+(i+1)+'</button>'}).join("")+'</div></aside>'}
function nav(review){let s=st.session;return '<div class="oq-nav"><button class="button ghost" data-v3="'+(review?"review-prev":"prev")+'" '+(s.index===0?"disabled":"")+'>← Anterior</button>'+(review?"":'<button class="button ghost" data-v3="flag">'+(s.flags[current().id]?"★ Marcada":"☆ Marcar")+'</button>')+'<button class="button primary" data-v3="'+(review?"review-next":"next")+'" '+(s.index===s.ids.length-1?"disabled":"")+'>Siguiente →</button></div>'}
function active(){let s=st.session,k=score(s),width=k.total?Math.round(k.answered/k.total*100):0;
 return '<div class="oq-session-top"><div><div class="eyebrow">'+(s.mode==="exam"?"SIMULACRO":"MODO ESTUDIO")+'</div><h1>'+esc(BANKS[s.source]||"Professional")+'</h1></div><div class="oq-session-tools"><span id="oq-clock" class="oq-clock">'+clockText(s)+'</span><button class="button ghost small" data-v3="reset-confirm">Nuevo intento</button><button class="button ghost small" data-v3="exit">Salir</button></div></div>'+
 '<div class="oq-track"><span>Respondidas '+k.answered+'/'+k.total+'</span><div class="oq-track-line"><i style="width:'+width+'%"></i></div><span>'+esc(DOMAINS[current().domain])+'</span></div>'+
 '<div class="oq-layout"><div class="oq-main">'+question(false)+nav(false)+'<div class="oq-finish-row"><button class="button ghost" data-v3="finish">Finalizar y corregir</button></div></div>'+grid(false)+'</div>';
}
function finish(auto){let s=st.session;if(!s||s.finished)return;if(!auto&&!confirm("¿Finalizar el intento? Quedarán "+(score(s).total-score(s).answered)+" preguntas sin responder."))return;
 s.finished=true;s.review=false;let r=score(s);if(s.mode==="exam"){st.history.push({date:new Date().toISOString(),bank:s.source,total:r.total,correct:r.correct,percent:r.percent,minutes:Math.round((Date.now()-s.start)/60000)});st.history=st.history.slice(-30)}save();render()}
function results(){let s=st.session,r=score(s),areas={};
 for(const id of s.ids){let q=get(id),o=(areas[q.domain] ||= {name:DOMAINS[q.domain],n:0,correct:0});o.n++;if(valid(q,s.answers[id]))o.correct++}
 let wrong=s.ids.filter(id=>!valid(get(id),s.answers[id]));
 return '<div class="oq-results"><div class="oq-results-hero"><div class="eyebrow">RESULTADOS</div><h1>'+r.percent+'%</h1><h2>'+r.correct+'/'+r.total+' respuestas correctas</h2><p>La nota es orientativa; las respuestas del PDF son propuestas por el documento, no una clave oficial certificada.</p><button class="button primary" data-v3="reset">Nuevo intento</button></div>'+
 '<section class="panel"><h3>Rendimiento por área</h3>'+Object.entries(areas).sort((a,b)=>a[0].localeCompare(b[0])).map(([k,v])=>'<div class="oq-domain-result"><div><strong>'+k+' · '+esc(v.name)+'</strong><span>'+v.correct+'/'+v.n+'</span></div><div class="oq-domain-bar"><i style="width:'+Math.round(v.correct/v.n*100)+'%"></i></div></div>').join("")+'</section>'+
 '<section class="panel oq-weak-topics"><h3>Objetivos a repasar</h3>'+wrong.slice(0,20).map(id=>{let q=get(id);return '<a class="oq-weak-link" href="#/lesson/'+q.objective+'"><span>'+q.objective+'</span><b>'+esc(q.title)+'</b><span>Repasar →</span></a>'}).join("")+(wrong.length?"":'<p class="oq-good">Sin errores en este intento.</p>')+'</section>'+
 '<section class="panel"><h3>Revisión de preguntas</h3><div class="oq-review-grid">'+s.ids.map((id,i)=>'<button data-v3="review" data-index="'+i+'" class="oq-review-num '+(valid(get(id),s.answers[id])?"correct":"incorrect")+'">'+(i+1)+'</button>').join("")+'</div></section></div>';
}
function reviewing(){return '<div class="oq-review-banner"><button data-v3="back-results" class="button ghost small">← Resultados</button><b>Corrección detallada</b></div><div class="oq-layout"><div class="oq-main">'+question(true)+nav(true)+'</div>'+grid(true)+'</div>'}
function render(){root=document.querySelector("#oq-root");if(!root)return;
 if(st.session&&st.session.mode==="exam"&&!st.session.finished&&remain(st.session)===0){finish(true);return}
 let view=root.querySelector("#oq-view");if(view)view.innerHTML=!st.session?menu():st.session.review?reviewing():st.session.finished?results():active()}
function choose(letter){let s=st.session,q=current();if(s.finished||s.checked[q.id])return;let before=s.answers[q.id]||"",value=letter;
 if(multi(q)){let set=new Set(before.split("").filter(Boolean));if(set.has(letter))set.delete(letter);else if(set.size<q.answer.length)set.add(letter);value=[...set].sort().join("")}
 if(value)s.answers[q.id]=value;else delete s.answers[q.id];
 let t=Date.now(),dbl=!multi(q)&&s.mode==="study"&&lastClick&&lastClick.id===q.id&&lastClick.letter===letter&&t-lastClick.time<500;
 lastClick={id:q.id,letter,time:t};save();if(dbl)check();else render()}
function check(){let s=st.session,q=current(),a=s.answers[q.id];if(s.mode!=="study"||s.checked[q.id]||!a||a.length!==q.answer.length)return;s.checked[q.id]=true;st.progress[q.id]={correct:valid(q,a),seen:new Date().toISOString()};save();render()}
function action(e){let b=e.target.closest("[data-v3]");if(!b)return;let op=b.dataset.v3,s=st.session;
 if(op==="study"){let src=root.querySelector("#study-bank")?.value||"all",domain=root.querySelector("#study-domain")?.value||"all";return start("study",src,domain)}
 if(op==="exam"){let src=root.querySelector("#exam-bank")?.value||"all",size=root.querySelector("#exam-size")?.value||"60";return start("exam",src,"all",size)}
 if(!s)return;
 if(op==="pick")return choose(b.dataset.letter);
 if(op==="check")return check();
 if(op==="copy"){if(navigator.clipboard)navigator.clipboard.writeText(current().code).catch(()=>{});return}
 if(op==="finish")return finish(false);
 if(op==="reset"){st.session=null;save();return render()}
 if(op==="reset-confirm"){if(confirm("¿Descartar este intento?")){st.session=null;save();render()}return}
 if(op==="exit"){location.hash="#/academy";return}
 if(op==="flag")s.flags[current().id]=!s.flags[current().id];
 else if(op==="next"||op==="review-next")s.index=Math.min(s.ids.length-1,s.index+1);
 else if(op==="prev"||op==="review-prev")s.index=Math.max(0,s.index-1);
 else if(op==="goto")s.index=Number(b.dataset.index);
 else if(op==="review"){s.index=Number(b.dataset.index);s.review=true}
 else if(op==="back-results")s.review=false;
 else return;
 lastClick=null;save();render()}
function tick(){if(!st.session||st.session.mode!=="exam"||st.session.finished)return;const t=document.querySelector("#oq-clock");if(t)t.textContent=clockText(st.session);if(remain(st.session)===0)finish(true)}
async function loadBank(){if(bank)return bank;if(!loading)loading=Promise.all(FILES.map(async([path,id])=>{let r=await fetch(path,{cache:"no-cache"});if(!r.ok)throw Error(path+": HTTP "+r.status);let d=await r.json();return d.questions.map(q=>({...q,bankId:id}))})).then(x=>{bank=x.flat();if(bank.length!==337)throw Error("Banco incompleto: "+bank.length+"/337");if(st.originalRevision!==ORIGINAL_REVISION){
 const hadOriginal=!!st.session?.ids?.some(id=>id.startsWith("OF-"));
 if(hadOriginal)st.session=null;
 for(const id of Object.keys(st.progress||{}))if(id.startsWith("OF-"))delete st.progress[id];
 st.history=(st.history||[]).map(h=>(!h.bank||h.bank==="original")?{...h,previousVersion:true}:h);
 st.originalRevision=ORIGINAL_REVISION;
 save();
}let ids=new Set();for(const q of bank){if(ids.has(q.id))throw Error("ID duplicado: "+q.id);ids.add(q.id);if(q.options.length<4||q.options.length>5||!q.answer||q.answer!==[...q.answer].sort().join("")||[...q.answer].some(x=>!"ABCDE".slice(0,q.options.length).includes(x)))throw Error("Opciones inválidas: "+q.id)}return bank}).catch(e=>{loading=null;throw e});return loading}
async function mount(){root=document.querySelector("#oq-root");if(!root)return;if(!root.dataset.bound){root.dataset.bound="1";root.addEventListener("click",action)}
 try{await loadBank();if(!root.isConnected||!location.hash.startsWith("#/simulator"))return;render();if(!clock)clock=setInterval(tick,1000)}
 catch(e){if(root&&root.isConnected)root.querySelector("#oq-view").innerHTML='<div class="panel"><h2>Error al cargar el banco</h2><p>'+esc(e.message)+'</p></div>'}}
if(window.addEventListener)window.addEventListener("keydown",e=>{
 if(!location.hash.startsWith("#/simulator")||!st.session||st.session.finished||e.altKey||e.ctrlKey||e.metaKey)return;
 if(["INPUT","TEXTAREA","SELECT"].includes(document.activeElement?.tagName))return;
 const k=e.key.toLowerCase(),letter={"1":"A","2":"B","3":"C","4":"D","5":"E",a:"A",b:"B",c:"C",d:"D",e:"E"}[k];
 if(letter){e.preventDefault();return choose(letter)}if(k==="enter"){e.preventDefault();return check()}
 if(["arrowright","n"].includes(k))st.session.index=Math.min(st.session.ids.length-1,st.session.index+1);
 else if(["arrowleft","p"].includes(k))st.session.index=Math.max(0,st.session.index-1);
 else if(k==="f")st.session.flags[current().id]=!st.session.flags[current().id];
 else return;
 e.preventDefault();save();render()});
window.DE_ORIGINAL_EXAM={shell,mount};
})();

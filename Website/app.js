(()=>{'use strict';
const app=$('#app'),mn=$('#mods'),bc=$('#bc'),si=$('#q'),sr=$('#res'),root=document.documentElement;
const K='uml-academy-v2',TK='uml-academy-theme';let st={done:[],best:{},days:[],notes:{}},page='home',sub='tut',gq='';
try{st=Object.assign(st,JSON.parse(localStorage.getItem(K)||'{}'))}catch(_){}
try{const v=localStorage.getItem(TK);if(v)root.dataset.theme=v}catch(_){}
const save=()=>{try{localStorage.setItem(K,JSON.stringify(st))}catch(_){}side()};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const mod=id=>T.find(t=>t.id===id),idx=id=>T.findIndex(t=>t.id===id);
let booted=false;
const crumb=t=>{bc.innerHTML=`<button data-go="home">Home</button> / <b>${esc(t)}</b>`;document.title=t==='Overview'?'UML Academy – Software Modeling Made Visual':t+' · UML Academy'};
root.style.fontSize=st.size?st.size+'%':'';
const C={app,st,save:()=>save(),crumb,esc,mod,go:(...a)=>go(...a),T};
function touchDay(){const k=dkey(new Date());st.days=st.days||[];if(!st.days.includes(k)){st.days.push(k);st.days=st.days.slice(-120);try{localStorage.setItem(K,JSON.stringify(st))}catch(_){}}}
function side(){const n=st.done.length,p=Math.round(n/T.length*100);$('#pt').textContent=p+'%';$('#pb').style.width=p+'%';$('#pc').textContent=`${n} of ${T.length} modules completed`;
mn.innerHTML=T.map((t,i)=>`<button class="nl ${page===t.id?'on':''}" data-go="${t.id}" ${page===t.id?'aria-current="page"':''}><span>${i+1}</span>${t.name}<b>${st.done.includes(t.id)?'✓':''}</b></button>`).join('');
document.querySelectorAll('.tools .nl').forEach(b=>b.classList.toggle('on',b.dataset.go===page))}
function go(id,arg){touchDay();if(mod(id))st.last=id;page=id;window._qk=null;sub='tut';closeNav();sr.hidden=true;
if(id==='home')home();else if(mod(id))module(mod(id));else if(PAGES[id])PAGES[id](C,arg);else if(id==='glossary')glossary();else{page='about';about()}
if(booted){const hd=app.querySelector('h1,h2');if(hd){hd.tabIndex=-1;hd.focus({preventScroll:true})}}booted=true;side();window.scrollTo(0,0);try{history.replaceState(null,'',location.pathname+location.search+'#'+page)}catch(_){}}
function home(){crumb('Overview');const nx=T.find(t=>!st.done.includes(t.id))||T[0];
app.innerHTML=`<section class="hero2"><h1>Software modeling, made visual.</h1><p>Learn UML from use cases to activity diagrams. Read short lessons, try an interactive lab for each diagram, then test yourself with a quiz.</p><div class="row"><button class="btn" data-go="${nx.id}">${st.done.length?'Continue with':'Start with'} ${nx.name}</button><button class="btn alt" data-go="quiz">Take a quiz</button></div></section>
${dash(C)}
<h3>Learning path</h3><div class="cards">${T.map((t,i)=>`<button class="card" data-go="${t.id}"><small>Module ${i+1} ${st.done.includes(t.id)?'· ✓ Completed':''}</small><h3>${t.title}</h3><p>${t.sub}</p><small>${EX[t.id].time} · ${EX[t.id].level}</small></button>`).join('')}</div>`}
function module(t){const i=idx(t.id),X=EX[t.id],done=st.done.includes(t.id);crumb(t.title);
app.innerHTML=`<section class="hero"><p class="note">Module ${i+1} of ${T.length} · ${X.time} · ${X.level}</p><h2>${t.title}</h2><p>${t.sub}</p><div class="chips">${t.chips.map(c=>`<span class="chip">${c[0]}: <b>${c[1]}</b></span>`).join('')}</div><div class="panel goals"><b>After this module you can:</b><ul>${X.goals.map(g=>`<li>${g}</li>`).join('')}</ul></div></section>
<div class="subtabs" role="tablist" aria-label="Module sections">${[['tut','📖 Tutorial'],['lab','🔬 Lab'],['tips','⚠ Remember']].map(s=>`<button role="tab" id="tb-${s[0]}" aria-controls="body" tabindex="${s[0]===sub?0:-1}" data-s="${s[0]}" aria-selected="${s[0]===sub}">${s[1]}</button>`).join('')}</div><div id="body" role="tabpanel" tabindex="0" aria-labelledby="tb-${sub}"></div><details class="notes" style="margin-top:14px"><summary>📝 My notes for this module</summary><div><textarea id="nt" placeholder="Write your own notes here. They save automatically in this browser." aria-label="My notes"></textarea></div></details>
<div class="mfoot"><button class="btn ${done?'alt':''}" id="cmp">${done?'✓ Completed (undo)':'Mark as complete'}</button><button class="btn alt" data-quiz="${t.id}">Quiz this topic</button><span class="sp"></span>${i>0?`<button class="btn alt" data-go="${T[i-1].id}">← ${T[i-1].name}</button>`:''}${i<T.length-1?`<button class="btn alt" data-go="${T[i+1].id}">${T[i+1].name} →</button>`:''}</div>`;
const b=$('#body'),draw=()=>{if(sub==='lab')t.lab(b);else b.innerHTML=t[sub].join('')};draw();
const tabs=[...app.querySelectorAll('.subtabs button')],pick=x=>{sub=x.dataset.s;tabs.forEach(y=>{y.setAttribute('aria-selected',y===x);y.tabIndex=y===x?0:-1});b.setAttribute('aria-labelledby',x.id);draw()};tabs.forEach((x,i)=>{x.onclick=()=>pick(x);x.onkeydown=e=>{const k={ArrowRight:i+1,ArrowLeft:i-1,Home:0,End:tabs.length-1}[e.key];if(k==null)return;e.preventDefault();const n=tabs[(k+tabs.length)%tabs.length];n.focus();pick(n)}});
const nt=$('#nt');nt.value=(st.notes||{})[t.id]||'';nt.oninput=()=>{st.notes=st.notes||{};st.notes[t.id]=nt.value;try{localStorage.setItem(K,JSON.stringify(st))}catch(_){}};$('#cmp').onclick=()=>{st.done=done?st.done.filter(x=>x!==t.id):[...st.done,t.id];save();module(t)}}
function glossary(){crumb('Glossary');app.innerHTML=`<section class="hero"><h2>Glossary</h2><p>${GLOSS.length} key terms from the course.</p><input id="gs" type="search" placeholder="Filter terms" aria-label="Filter glossary" value="${esc(gq)}" style="padding:8px 12px;border-radius:9px;border:1px solid var(--line);background:var(--card);color:var(--ink);font:inherit;width:min(360px,100%)"></section><dl class="gl" id="gl"></dl>`;
const r=()=>{const v=$('#gs').value.toLowerCase();$('#gl').innerHTML=GLOSS.filter(g=>(g[0]+g[1]).toLowerCase().includes(v)).map(g=>`<dt>${esc(g[0])}</dt><dd>${esc(g[1])} <button class="btn alt" style="padding:1px 10px;margin-left:6px" data-go="${g[2]}">${mod(g[2]).name}</button></dd>`).join('')||'<p class="note">No term matches. Try a shorter word.</p>'};$('#gs').oninput=r;r();gq=''}
function about(){crumb('About');app.innerHTML=`<section class="hero"><h2>About this course</h2><p>UML Academy is a short, practical introduction to software modeling with UML. It follows the topics of the “Software Modeling – UML” lecture slides.</p></section>
<div class="panel"><h3>Sources</h3><p>Material is based on Lethbridge and Laganière, <i>Object-Oriented Software Engineering: Practical Software Development using UML and Java</i> (2005), and the course slides at <a href="http://www.cs.uoi.gr/~zarras/se.htm" target="_blank" rel="noopener">cs.uoi.gr/~zarras</a>. Diagrams are redrawn for this site.</p></div>
<div class="panel"><h3>How to use it</h3><ul><li>Work through the modules in order: tutorial, lab, then the quiz.</li><li>Mark a module complete to track progress. Progress is saved in this browser only.</li><li>Press <code>/</code> to search. Use the ◐ button to switch light and dark.</li></ul></div>`}
/* nav, search, theme */
const mq=matchMedia('(max-width:860px)'),sbx=$('#sb');
function syncNav(){const o=sbx.classList.contains('open');sbx.inert=mq.matches&&!o;$('#menu').setAttribute('aria-expanded',o)}
function closeNav(){sbx.classList.remove('open');$('#bk').classList.remove('show');syncNav()}
$('#menu').onclick=()=>{sbx.classList.add('open');$('#bk').classList.add('show');syncNav();const f=sbx.querySelector('button');if(f)f.focus()};mq.addEventListener('change',syncNav);syncNav();$('#bk').onclick=closeNav;
$('#theme').onclick=()=>{const d=root.dataset.theme?root.dataset.theme==='dark':matchMedia('(prefers-color-scheme:dark)').matches,v=d?'light':'dark';root.dataset.theme=v;try{localStorage.setItem(TK,v)}catch(_){}};
document.addEventListener('click',e=>{const b=e.target.closest('[data-go]'),q=e.target.closest('[data-quiz]');
if(q){go('quiz',q.dataset.quiz)}else if(b){if(b.dataset.term)gq=b.dataset.term;go(b.dataset.go)}else if(!e.target.closest('.sbox'))sr.hidden=true});
const IDX=[...T.map(t=>({k:'Module',t:t.title,s:t.sub,go:t.id})),...T.flatMap(t=>[...t.tut.concat(t.tips).join('').matchAll(/<summary>(.*?)<\/summary>/g)].map(m=>({k:t.name,t:m[1],s:'Section',go:t.id}))),...GLOSS.map(g=>({k:'Glossary',t:g[0],s:g[1],go:'glossary',term:g[0]}))];
si.oninput=()=>{const v=si.value.trim().toLowerCase();if(!v){sr.hidden=true;return}const r=IDX.filter(x=>(x.t+' '+x.s).toLowerCase().includes(v)).slice(0,8);
sr.hidden=false;sr.innerHTML=r.length?r.map(x=>`<button role="option" data-go="${x.go}" ${x.term?`data-term="${esc(x.term)}"`:''}>${x.t}<small>${x.k} · ${esc(String(x.s).slice(0,70))}</small></button>`).join(''):'<button role="option" disabled>No results. Try another word.</button>'};
document.addEventListener('keydown',e=>{if((e.key==='/'||((e.ctrlKey||e.metaKey)&&e.key==='k'))&&!/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)){e.preventDefault();si.focus()}if(e.key==='Escape'){sr.hidden=true;const was=sbx.classList.contains('open');closeNav();if(was)$('#menu').focus()}});
/* search keyboard + a11y */
si.setAttribute('role','combobox');si.setAttribute('aria-controls','res');si.setAttribute('aria-expanded','false');sr.setAttribute('role','listbox');sr.setAttribute('aria-label','Search results');
si.addEventListener('keydown',e=>{const b=sr.querySelector('button:not([disabled])');if(sr.hidden||!b)return;if(e.key==='ArrowDown'){e.preventDefault();b.focus()}else if(e.key==='Enter'){e.preventDefault();b.click()}});
sr.addEventListener('keydown',e=>{const bs=[...sr.querySelectorAll('button:not([disabled])')],i=bs.indexOf(document.activeElement);if(e.key==='ArrowDown'){e.preventDefault();bs[Math.min(i+1,bs.length-1)].focus()}else if(e.key==='ArrowUp'){e.preventDefault();i>0?bs[i-1].focus():si.focus()}else if(e.key==='Escape'){sr.hidden=true;si.focus()}});
new MutationObserver(()=>si.setAttribute('aria-expanded',String(!sr.hidden))).observe(sr,{attributes:true,attributeFilter:['hidden']});
new MutationObserver(()=>app.querySelectorAll('svg:not([aria-label])').forEach(v=>{const h=v.closest('.panel');const t=h&&h.querySelector('h3');v.setAttribute('aria-label',(t?t.textContent:'Diagram')+' (diagram)')})).observe(app,{childList:true,subtree:true});
/* author */
(()=>{const A=window.AUTHOR_PROFILE||{},el=$('#author'),ok=u=>{try{const x=new URL(String(u||'').trim());return /^https?:$/.test(x.protocol)?x.href:''}catch(_){return ''}};
const links=[['Portfolio',A.portfolioUrl],['LinkedIn',A.linkedinUrl],['GitHub',A.githubUrl]].map(([l,u])=>ok(u)?`<a href="${ok(u)}" target="_blank" rel="noopener noreferrer">${l} ↗</a>`:'').filter(Boolean).join(' · ');
const who=[A.name,A.department,A.university].filter(Boolean).map(esc).join(' · ');el.innerHTML=[who&&`Created by <b>${who}</b>`,links].filter(Boolean).join('<br>')})();
const route=()=>{const h=location.hash.slice(1);go(h&&(h==='home'||mod(h)||['glossary','about',...Object.keys(PAGES)].includes(h))?h:'home')};
addEventListener('hashchange',()=>{if(location.hash.slice(1)!==page)route()});route();
})();

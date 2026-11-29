/* Diagram Builder: build a class diagram from a description and get graded hints */
const SYM={assoc:'──',dassoc:'──▶',aggr:'◇──',comp:'◆──',gen:'──▷',real:'┄┄▷'};
const RTX={assoc:'— is associated with —',dassoc:'→ refers to',aggr:'◇ has part (parts can be shared)',comp:'◆ is composed of (parts not shared)',gen:'▷ is a kind of',real:'┄▷ implements'};
const hasM=t=>t==='assoc'||t==='dassoc'||t==='aggr'||t==='comp';
const pkey=(a,b)=>[a,b].sort().join('|');
const dsc=r=>hasM(r.t)?`${r.a} [${r.ma}] ${SYM[r.t]} [${r.mb}] ${r.b}`:`${r.a} ${SYM[r.t]} ${r.b}`;
const R=(a,b,t,ma,mb,h,mh)=>({a,b,t,ma,mb,h,mh:mh||''});
const BUILD=[
{id:'reg',t:'Course registration',w:630,h:190,cls:[{n:'Course',x:20,y:20},{n:'CourseSection',x:250,y:20},{n:'Registration',x:250,y:120},{n:'Student',x:480,y:120}],
 req:['A course is offered as many sections. Each section belongs to one course.','A section has many registrations.','Each registration belongs to exactly one student. A student can have many registrations.'],
 ref:[R('Course','CourseSection','assoc','1','*','Courses and sections collaborate, but neither owns the other. Use a plain association.','One course, many sections.'),R('CourseSection','Registration','assoc','1','*','Many registrations are recorded for one section.','One section, many registrations.'),R('Registration','Student','assoc','*','1','Each registration has exactly one student.','Many registrations, one student.')]},
{id:'ord',t:'Orders and addresses',w:630,h:140,cls:[{n:'Customer',x:20,y:50},{n:'Order',x:250,y:50},{n:'Address',x:480,y:50}],
 req:['A customer places many orders.','Several orders may be delivered to the same address object.'],
 ref:[R('Customer','Order','assoc','1','*','A customer places many orders.','One customer, many orders.'),R('Order','Address','aggr','*','1','Several orders can share one address. Parts that can be shared are aggregation.','Many orders may use one address.')]},
{id:'bld',t:'Buildings and rooms',w:630,h:140,cls:[{n:'Company',x:20,y:50},{n:'Building',x:250,y:50},{n:'Room',x:480,y:50}],
 req:['A company owns many buildings.','A building creates its own rooms. A room is never shared between buildings.'],
 ref:[R('Company','Building','assoc','1','*','A company owns many buildings.','One company, many buildings.'),R('Building','Room','comp','1','*','The whole creates its parts and no other whole can share them. That is a strong aggregation.','One building, many rooms.')]},
{id:'ani',t:'Animal kingdom',w:630,h:190,cls:[{n:'Animal',x:250,y:20},{n:'LandAnimal',x:100,y:120},{n:'AquaticAnimal',x:400,y:120}],
 req:['LandAnimal and AquaticAnimal are special kinds of Animal.'],
 ref:[R('LandAnimal','Animal','gen','','','The subclass is a kind of the superclass. The triangle points at the general class.'),R('AquaticAnimal','Animal','gen','','','Same idea: the triangle points at Animal.')]},
{id:'cas',t:'The cashier role',w:630,h:190,cls:[{n:'Cashier',i:1,x:250,y:20},{n:'ATM',x:100,y:120},{n:'Employee',x:400,y:120}],
 req:['Cashier is an interface (withdraw, deposit).','Both ATM and Employee can play the cashier role.','ATM and Employee are otherwise unrelated.'],
 ref:[R('ATM','Cashier','real','','','Classes provide an interface with a dashed line and a hollow triangle at the interface.'),R('Employee','Cashier','real','','','Employees can play the same role, so they also provide the interface.')]},
{id:'shop',t:'Online shop (mixed)',w:630,h:190,cls:[{n:'Customer',x:20,y:20},{n:'Order',x:250,y:20},{n:'OrderLine',x:480,y:20},{n:'Address',x:250,y:120},{n:'Product',x:480,y:120}],
 req:['A customer places many orders.','An order consists of many order lines. A line has no meaning without its order and is never shared.','Many order lines can refer to the same product.','Several orders may share one delivery address.'],
 ref:[R('Customer','Order','assoc','1','*','A customer places many orders.','One customer, many orders.'),R('Order','OrderLine','comp','1','*','An order line cannot live without its order and is not shared. Think composition.','One order, many lines.'),R('OrderLine','Product','assoc','*','1','Products exist on their own. Many lines point to one product.','Many lines, one product.'),R('Order','Address','aggr','*','1','The address can be shared by several orders, so it is not composition.','Many orders, one address.')]}];

function bcheck(U,ref){const iss=[],um={},seen=new Set();U.forEach(u=>um[pkey(u.a,u.b)]=u);
const dh=r=>r.t==='aggr'||r.t==='comp'?'The diamond sits at the whole, not at the part.':r.t==='dassoc'?'The arrow points at the class that is referred to.':'The triangle points at the more general type (or the interface).';
ref.forEach(r=>{const k=pkey(r.a,r.b);seen.add(k);const u=um[k];
if(!u){iss.push({r,l1:`A relationship is missing between ${r.a} and ${r.b}.`,l2:r.h,l3:`Add: ${dsc(r)}`});return}
if(u.t!==r.t){iss.push({r,l1:`The kind of relationship between ${r.a} and ${r.b} is not right.`,l2:r.h,l3:`Use: ${dsc(r)}`});return}
const flip=u.a!==r.a;
if(r.t!=='assoc'&&flip){iss.push({r,l1:`The direction between ${r.a} and ${r.b} is reversed.`,l2:dh(r),l3:`Use: ${dsc(r)}`});return}
if(hasM(r.t)){const ma=flip?u.mb:u.ma,mb=flip?u.ma:u.mb,bad=[];if(ma!==r.ma)bad.push(r.a);if(mb!==r.mb)bad.push(r.b);
if(bad.length)iss.push({r,l1:`A multiplicity between ${r.a} and ${r.b} is wrong.`,l2:`Check the number at the ${bad.join(' and ')} end. ${r.mh}`,l3:`Use: ${dsc(r)}`})}});
U.forEach(u=>{if(!seen.has(pkey(u.a,u.b)))iss.push({r:u,x:1,l1:`${u.a} and ${u.b} do not need a relationship.`,l2:'Only draw what the description asks for.',l3:`Remove: ${dsc(u)}`})});
return iss}

function bdraw(S,U){const P={};S.cls.forEach(c=>P[c.n]=c);const W=130,H=40,f=p=>p.map(v=>v.toFixed(1)).join(' ');
let s=S.cls.map(c=>`<g class="bx"><rect x="${c.x}" y="${c.y}" width="${W}" height="${H}" rx="4"/>${c.i?`<text x="${c.x+W/2}" y="${c.y+15}" text-anchor="middle" style="font-size:11px">«interface»</text><text x="${c.x+W/2}" y="${c.y+32}" text-anchor="middle">${c.n}</text>`:`<text x="${c.x+W/2}" y="${c.y+25}" text-anchor="middle">${c.n}</text>`}</g>`).join('');
U.forEach(r=>{const A=P[r.a],B=P[r.b];if(!A||!B)return;const ca=[A.x+W/2,A.y+H/2],cb=[B.x+W/2,B.y+H/2],dx=cb[0]-ca[0],dy=cb[1]-ca[1];
const ed=(c,sx,sy)=>{const t=Math.min((W/2)/Math.abs(sx||1e-9),(H/2)/Math.abs(sy||1e-9));return[c[0]+sx*t,c[1]+sy*t]};
const pa=ed(ca,dx,dy),pb=ed(cb,-dx,-dy),L=Math.hypot(pb[0]-pa[0],pb[1]-pa[1])||1,u=[(pb[0]-pa[0])/L,(pb[1]-pa[1])/L],n=[-u[1],u[0]],at=(p,d,o=0)=>[p[0]+u[0]*d+n[0]*o,p[1]+u[1]*d+n[1]*o];
let a0=pa,b0=pb,dc='';
if(r.t==='aggr'||r.t==='comp'){const p2=at(pa,22);dc=`<path d="M${f(pa)}L${f(at(pa,11,6))}L${f(p2)}L${f(at(pa,11,-6))}z" fill="${r.t==='comp'?'var(--ink)':'var(--card)'}" stroke="var(--ink)" stroke-width="1.4"/>`;a0=p2}
if(r.t==='gen'||r.t==='real'){dc=`<path d="M${f(pb)}L${f(at(pb,-15,8))}L${f(at(pb,-15,-8))}z" fill="var(--card)" stroke="var(--ink)" stroke-width="1.4"/>`;b0=at(pb,-15)}
if(r.t==='dassoc')dc=`<path d="M${f(at(pb,-10,5))}L${f(pb)}L${f(at(pb,-10,-5))}" fill="none" stroke="var(--ink)" stroke-width="1.5"/>`;
s+=`<path class="ln ${r.t==='real'?'dash':''}" d="M${f(a0)}L${f(b0)}"/>${dc}`;
if(hasM(r.t)){const m1=at(pa,r.t==='aggr'||r.t==='comp'?30:16,13),m2=at(pb,-16,13);s+=`<text x="${m1[0].toFixed(1)}" y="${m1[1].toFixed(1)}" text-anchor="middle">${r.ma}</text><text x="${m2[0].toFixed(1)}" y="${m2[1].toFixed(1)}" text-anchor="middle">${r.mb}</text>`}});
return S.w?`<div class="svgw"><svg viewBox="0 0 ${S.w} ${S.h}" style="width:100%;max-width:${S.w}px" role="img" aria-label="Class diagram: ${U.length?U.map(dsc).join('; ').replace(/[«»"]/g,''):'no relationships yet'}">${s}</svg></div>`:''}

PAGES.builder=(C,arg)=>{window._qk=null;clearInterval(QT);C.crumb('Diagram Builder');const{app,st,save}=C;st.build=st.build||{};
let ix=BUILD.findIndex(b=>b.id===arg);if(ix<0)ix=Math.max(0,BUILD.findIndex(b=>!st.build[b.id]));let U=[],lvl=0,checks=0,out='';
const opt=a=>a.map(x=>`<option value="${x}">${x}</option>`).join('');
const view=()=>{const S=BUILD[ix],names=S.cls.map(c=>c.n);
app.innerHTML=`<section class="hero"><h2>Diagram Builder</h2><p>Read the description, build the class diagram, then press Check. Each time you ask, the hint gets more specific. Solved: <b>${Object.keys(st.build).length}</b> / ${BUILD.length}</p><div class="row" id="bs">${BUILD.map((b,i)=>`<button class="btn ${i===ix?'':'alt'}" data-i="${i}">${i+1}. ${b.t}${st.build[b.id]?' ✓':''}</button>`).join('')}</div></section>
<div class="panel"><h3>${S.t}</h3><ul>${S.req.map(q=>`<li>${q}</li>`).join('')}</ul></div>
<div class="panel"><h3>Add a relationship</h3><div class="row"><select id="ba" aria-label="First class">${opt(names)}</select><select id="bt" aria-label="Relationship type">${Object.keys(RTX).map(k=>`<option value="${k}">${RTX[k]}</option>`).join('')}</select><select id="bb" aria-label="Second class">${opt(names)}</select></div>
<div class="row" id="bm"><label>Multiplicity at <b id="la"></b>: <select id="ma">${opt(['','1','0..1','*','1..*'])}</select></label><label>at <b id="lb"></b>: <select id="mb">${opt(['','1','0..1','*','1..*'])}</select></label></div><div class="row"><button class="btn" id="add">Add</button><span class="note" id="bmsg" aria-live="polite"></span></div><p class="note">A multiplicity says how many objects of that class take part in the relationship.</p></div>
<div class="panel"><h3>Your diagram</h3>${bdraw(S,U)}<ul id="bl">${U.length?U.map((u,i)=>`<li>${dsc(u)} <button class="btn alt" style="padding:1px 10px" data-r="${i}" aria-label="Remove ${dsc(u)}">Remove</button></li>`).join(''):'<li class="note">Nothing yet. Add your first relationship above.</li>'}</ul></div>
<div class="row"><button class="btn" id="ck">Check my diagram</button><button class="btn alt" id="hn">More specific hint</button><button class="btn alt" id="sh">Show solution</button><button class="btn alt" id="cl">Clear</button></div><div id="bo" aria-live="polite">${out}</div>`;
const sync=()=>{const t=$('#bt').value;$('#bm').hidden=!hasM(t);$('#la').textContent=$('#ba').value;$('#lb').textContent=$('#bb').value};['ba','bt','bb'].forEach(i=>$('#'+i).onchange=sync);if(names[1])$('#bb').value=names[1];sync();
$('#bs').onclick=e=>{const b=e.target.closest('[data-i]');if(b){ix=+b.dataset.i;U=[];lvl=0;checks=0;out='';view()}};
$('#add').onclick=()=>{const a=$('#ba').value,b=$('#bb').value,t=$('#bt').value,ma=$('#ma').value,mb=$('#mb').value;if(a===b){$('#bmsg').textContent='Choose two different classes.';return}if(hasM(t)&&(!ma||!mb)){$('#bmsg').textContent='Choose both multiplicities.';return}
U=U.filter(u=>pkey(u.a,u.b)!==pkey(a,b));U.push({a,b,t,ma:hasM(t)?ma:'',mb:hasM(t)?mb:''});out='';view()};
$('#bl').onclick=e=>{const b=e.target.closest('[data-r]');if(b){U.splice(+b.dataset.r,1);out='';view()}};
const report=()=>{const iss=bcheck(U,S.ref);if(!U.length){out='<div class="panel"><b class="bad">Add at least one relationship first.</b></div>';return}
if(!iss.length){st.build[S.id]=1;save();out=`<div class="panel"><b class="ok">✓ Correct!</b> You built it with ${checks} check${checks>1?'s':''}.${ix<BUILD.length-1?' <button class="btn" id="nxs">Next scenario ▶</button>':''}</div>`;return}
const good=S.ref.length-iss.filter(i=>!i.x).length;out=`<div class="panel"><b>${good} of ${S.ref.length} relationships are right.</b> Hint level ${lvl} of 3.<ul>${iss.map(i=>`<li class="bad"><span style="color:var(--ink)">${i.l1}${lvl>=2?' '+i.l2:''}${lvl>=3?' <b>'+i.l3+'</b>':''}</span></li>`).join('')}</ul></div>`};
$('#ck').onclick=()=>{checks++;lvl=Math.max(lvl,1);report();view()};$('#hn').onclick=()=>{lvl=Math.min(3,Math.max(lvl,1)+1);report();view()};
$('#sh').onclick=()=>{out=`<div class="panel"><b>One correct solution</b>${bdraw(S,S.ref)}<ul>${S.ref.map(r=>`<li>${dsc(r)}</li>`).join('')}</ul></div>`;view()};
$('#cl').onclick=()=>{U=[];lvl=0;out='';view()};const nx=$('#nxs');if(nx)nx.onclick=()=>{ix++;U=[];lvl=0;checks=0;out='';view()}};view()};

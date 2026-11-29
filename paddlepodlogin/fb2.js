/* PaddlePod feedback round 2, parent and teacher side. Prototype, sample data. */
(function(){
const E=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const F=S.fb;
const H=s=>{let h=2166136261;for(const c of String(s))h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0};

/* ================= HELP ME CHOOSE: one question at a time ================= */
const TREE={
 start:{q:'How old is your swimmer?',o:[['Under 18 months','baby'],['18 months to 3 years','tod'],['3 to 4 years','pre'],['School age, 4 and over','sch']]},
 baby:{res:'Nemo Babies',prog:'Nemo Babies',why:'A gentle first splash with you in the water, with songs, play and plenty of cuddles.'},
 tod:{q:'Have they been in a pool before?',o:[['No, this is their first time','todNew'],['Yes, a few times','tod2']]},
 todNew:{res:'Nemo Toddlers',prog:'Nemo Toddlers',why:'Short, playful lessons with you in the water. A calm first step.'},
 tod2:{q:'How do they feel about the water?',o:[['They love it','todLove'],['A bit unsure','todNew']]},
 todLove:{res:'Nemo Toddlers',prog:'Nemo Toddlers',why:'You stay in with them while they build kicking, floating and confidence.'},
 pre:{q:'Are they happy in the water without you holding them?',o:[['Yes','pre2'],['Not yet','todNew']]},
 pre2:{q:'Can they kick on their front holding a float?',o:[['Yes','sch1y'],['Not yet','preRes']]},
 preRes:{res:'Nemo Pre-school',prog:'Nemo Pre-school',why:'Small groups where they learn to swim with the teacher, with a grown-up close by.'},
 sch:{q:'Can they swim 10 metres without help?',o:[['No','sch1'],['Yes','sch2']]},
 sch1:{q:'Will they put their face in the water?',o:[['Not yet','s1'],['Yes','s2']]},
 sch1y:{res:'Nemo Juniors Stage 1',prog:'Nemo Juniors',why:'They are ready for their first stage of lessons.'},
 sch2:{q:'Which strokes can they swim?',o:[['Just one','s3'],['Two or three','sch3'],['All four','s7']]},
 sch3:{q:'Can they swim 100 metres?',o:[['Not yet','s4'],['Yes','s6']]},
 s1:{res:'Nemo Juniors Stage 1',prog:'Nemo Juniors',why:'First steps: getting comfortable and learning to float.'},
 s2:{res:'Nemo Juniors Stage 2',prog:'Nemo Juniors',why:'Building kicks, floating and breathing.'},
 s3:{res:'Nemo Juniors Stage 3',prog:'Nemo Juniors',why:'Moving from one stroke to a second.'},
 s4:{res:'Nemo Juniors Stage 4',prog:'Nemo Juniors',why:'Improving technique and swimming further.'},
 s6:{res:'Nemo Juniors Stage 6',prog:'Nemo Juniors',why:'Stamina and stroke technique.'},
 s7:{res:'Nemo Juniors Stage 7',prog:'Nemo Juniors',why:'Polishing all four strokes.'}};
let wz={cur:'start',hist:[]};
const DEPTH={start:0,tod:1,pre:1,sch:1,todNew:2,tod2:2,pre2:2,sch1:2,sch2:2,sch3:3};
function wzShow(){const n=TREE[wz.cur];let b;
  if(n.res){b=`<div class="wz-r"><span class="pill green">Our suggestion</span><div class="big">${E(n.res)}</div><p>${E(n.why)}</p><p class="sub">A teacher checks this in the first lesson and can move them if needed.</p><button class="btn navy" data-a="bookModal" data-p="${E(n.prog)}">Find a class</button><button class="btn link" data-a="wzRestart">Start again</button></div>`}
  else b=`<div class="wz"><div class="wz-d">${[0,1,2,3].map(i=>`<i class="${i<=wz.hist.length?'on':''}"></i>`).join('')}</div><h3>${E(n.q)}</h3><div class="wz-o">${n.o.map(o=>`<button data-a="wzPick" data-n="${o[1]}">${E(o[0])} ${ico('arrow',18)}</button>`).join('')}</div></div>`;
  modal('Help me choose a class',b,wz.hist.length&&!n.res?`<button class="btn ghost" data-a="wzBack">${ico('back',16)} Back</button>`:'')}
Object.assign(ACT,{assessModal(){wz={cur:'start',hist:[]};wzShow()},wzPick(d){wz.hist.push(wz.cur);wz.cur=d.n;wzShow()},wzBack(){wz.cur=wz.hist.pop()||'start';wzShow()},wzRestart(){wz={cur:'start',hist:[]};wzShow()}});

/* ================= ABSENCE AND CATCH-UP ================= */
const eligible=k=>/Babies|Toddlers|Pre-school/.test(k.cls)&&(/Babies/.test(k.cls)?F.set.catchBaby:/Toddlers/.test(k.cls)?F.set.catchTod:F.set.catchPre);
const _abs=ACT.absModal;
ACT.absModal=function(d){_abs(d);const n=document.querySelector('#modal .note');if(n)n.innerHTML=ico('info',16)+' The teacher sees this on their register. Baby, toddler and pre-school swimmers can pick a catch-up lesson next.'};
ACT.absSend=function(){const [id,dt]=val('abL').split('|'),k=kidById(id);if(absent(k,dt)){toast('That absence is already reported.');return}
  S.absences.push({sw:k.full,date:dt,reason:val('abR'),cls:k.cls});logIt('Sarah Thompson','Booking',`Reported ${k.name} absent on ${dt} (${val('abR')})`);render();
  if(eligible(k)){const prog=k.cls.replace(/ Stage.*/,''),slots=CLS.map((c,i)=>[c,i]).filter(([c])=>c[0]===prog&&c[3]>0);
    modal('Book a catch-up lesson',`<div class="form"><p>Thanks. ${esc(k.teacher)} knows ${esc(k.name)} will be away on ${esc(dt)}. Would you like a catch-up lesson?</p>${slots.length?`<div class="stack">${slots.map(([c,i],n)=>`<label class="opt"><input type="radio" name="cuS" value="${i}" ${n===0?'checked':''}><span class="grow"><b style="color:var(--navy);font-family:var(--display)">${esc(c[1])} · ${esc(c[2])}</b><span class="sub" style="display:block">${c[3]} space${c[3]>1?'s':''} left</span></span></label>`).join('')}</div>`:`<div class="alert t-amber">${ico('info')}<div class="grow">There are no free catch-up slots this week. We will email you if one opens.</div></div>`}<p class="note">${ico('info',16)} A catch-up is free and only for baby, toddler and pre-school lessons.</p></div>`,
      slots.length?`<button class="btn navy" data-a="cuBook" data-k="${k.id}" data-d="${esc(dt)}">Book catch-up</button><button class="btn ghost" data-a="close">No thanks</button>`:`<button class="btn navy" data-a="close">OK</button>`)}
  else{close();toast(`Thanks. ${k.teacher} knows ${k.name} will be away on ${dt}.`)}};
ACT.cuBook=function(d){const r=document.querySelector('input[name=cuS]:checked');if(!r){toast('Choose a slot.');return}const c=CLS[+r.value],k=kidById(d.k);c[3]--;F.catch.push({sw:k.full,missed:d.d,slot:c[1]+' · '+c[2],st:'Booked'});logIt('Sarah Thompson','Booking',`Booked catch-up for ${k.name}: ${c[1]}, ${c[2]}`);close();render();toast(`Booked. ${k.name} swims ${c[1]} at ${c[2]}.`)};
const _chg=ACT.changeModal;
ACT.changeModal=function(d){_chg(d);const n=document.querySelector('#modal .note');if(n)n.innerHTML=ico('info',16)+' If we approve it, your swimmer moves from their next lesson. A class change is for a new regular time, not for making up a missed lesson. For baby, toddler and pre-school, report the absence and pick a catch-up.'};

/* ================= PAYMENTS: say what is paid for ================= */
const DOWN={Saturday:6,Sunday:0,Monday:1,Tuesday:2,Wednesday:3,Thursday:4,Friday:5};
const lessonsIn=(k,from,to)=>{const out=[];for(let d=new Date(from);d<=to;d.setDate(d.getDate()+1))if(d.getDay()===DOWN[k.day])out.push(d.toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'}));return out};
const _pay=P.pay;
P.pay=function(){const v=_pay(),dd=nextDD();
  const cov=S.kids.map(k=>{const n=lessonsIn(k,new Date(2026,11,1),new Date(2026,11,12));return `<div class="card"><div class="ch"><h3>${esc(k.name)}</h3><span class="sub">${esc(k.cls)} · ${esc(k.day)}s</span></div><div class="cov">
    <div><b>Paid up to</b><span>${esc(k.dates[k.dates.length-1])}. Your 1 November payment covered ${k.dates.length} lessons.</span></div>
    <div><b>Next payment</b><span>${money(k.fee)} on 1 December covers ${n.length} lesson${n.length===1?'':'s'}: ${n.join(' and ')}. Term ends 12 December.</span></div>
    <div><b>Then</b><span>Lessons carry on in the next term until you tell us to stop.</span></div></div></div>`}).join('');
  v.sub='Every payment says which lessons it covers, so you always know where you stand.';
  v.body=`<div class="grid g2">${cov}</div>
  <div class="card"><div class="ch"><h3>If you want to stop lessons</h3></div><div class="stack">
    <div class="alert t-amber">${ico('clock')}<div class="grow"><b>We need ${F.set.notice} days' notice.</b> Cancelling your Direct Debit at the bank does not cancel lessons, and you would still owe for them.</div></div>
    <p>Tell us here and we will work out the last lesson and the last payment for you. Nothing is taken after that.</p>
    <div><button class="btn ghost" data-a="stopModal">Stop or pause lessons</button></div></div></div>`+v.body;return v};
ACT.stopModal=function(){const last=new Date(2026,10,4);last.setDate(last.getDate()+F.set.notice);const ds=last.toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'});
  modal('Stop lessons',`<div class="form"><label class="f">Who is stopping?<select id="spK">${S.kids.map(k=>`<option value="${k.id}">${esc(k.name)} · ${esc(k.cls)}</option>`).join('')}</select></label>
  <div class="cov"><div><b>Today</b><span>Wednesday 4 November</span></div><div><b>Notice</b><span>${F.set.notice} days, ending ${ds}</span></div><div><b>Last lesson</b><span>The first lesson after that date</span></div><div><b>Last payment</b><span>1 December. Nothing after that.</span></div></div>
  <p class="note">${ico('info',16)} Swimmers who carry on are not affected.</p></div>`,`<button class="btn navy" data-a="stopGo">Tell the team</button><button class="btn ghost" data-a="close">Not now</button>`)};
ACT.stopGo=function(){const k=kidById(val('spK'));S.tasks.unshift({id:Date.now(),t:`Parent asked to stop lessons for ${k.full}. Check the last lesson and payment.`,who:'Emma Clarke',pri:'High',due:'This week',st:'To do',c:[]});logIt('Sarah Thompson','Booking',`Asked to stop lessons for ${k.name}`);close();toast('Thanks. We will email you the last lesson date and payment within one working day.')};

/* ================= ACCOUNT: no contact choice ================= */
const _acct=P.acct;
P.acct=function(){const v=_acct(),a=v.body.indexOf('<div class="card"><div class="ch"><h3>How we contact you</h3>'),endTok='Save preferences</button></div></div></div>',b=v.body.indexOf(endTok);
  if(a>-1&&b>-1)v.body=v.body.slice(0,a)+`<div class="card"><div class="ch"><h3>How we contact you</h3></div><p>We email and text you about lessons, payments and changes, so you never miss anything important.</p><div class="stack" style="margin-top:12px"><label class="chk"><input type="checkbox" id="pO" ${S.prefs.offers?'checked':''}> Also send me offers and events</label><div><button class="btn sm navy" data-a="savePrefs">Save</button></div></div></div>`+v.body.slice(b+endTok.length);
  return v};
const _sp=ACT.savePrefs;ACT.savePrefs=function(){const o=document.getElementById('pO');if(o)S.prefs.offers=o.checked;toast('Saved.')};

/* ================= TEACHER: stage on the register, absence, cover ================= */
const stageOf=(cn,name)=>{const m=cn.match(/Stage (\d+)/);if(!m)return /Babies/.test(cn)?'Babies':/Toddlers/.test(cn)?'Toddlers':'Pre-school';let n=+m[1]+((H(name)%3)-1);return 'Stage '+Math.max(1,Math.min(10,n))};
const _reg=T.register;
T.register=function(){const v=_reg(),c=S.classes[S.reg];c.sw.forEach(s=>{const st=stageOf(c.name,s[0]);v.body=v.body.replace(`<b>${s[0]}</b>`,`<b>${s[0]}</b> <span class="stg">${st}</span>`)});return v};
const me=()=>F.ppl.find(p=>p.n==='Jake Robson');
const _time=T.time;
T.time=function(){const v=_time(),p=me(),mine=F.creq.filter(r=>r.from==='Jake Robson');
  v.body+=`<div class="grid g2"><div class="card"><div class="ch"><h3>Report an absence</h3></div><div class="form"><label class="f">Reason<select id="taC">${F.cats.map(c=>`<option>${E(c)}</option>`).join('')}</select></label><div class="two"><label class="f">First day<input type="date" id="taF" value="2026-11-09"></label><label class="f">Last day<input type="date" id="taT" value="2026-11-09"></label></div><label class="f">Anything we should know? (optional)<textarea id="taN" rows="2"></textarea></label><div><button class="btn navy" data-a="taGo">Tell the office</button></div></div></div>
  <div class="card"><div class="ch"><h3>Ask a colleague to cover</h3></div><div class="form"><label class="f">Which class?<select id="tcC">${S.classes.map(c=>`<option>${E(c.name)} · Tue 10 Nov, ${c.time} · ${E(c.venue)}</option>`).join('')}</select></label><label class="f">Who could cover?<select id="tcW">${['Owen Scott','Priya Nair','Ellie Marsh','Hannah Reid'].map(n=>`<option>${n}</option>`).join('')}</select></label><label class="f">Reason<select id="tcR">${F.cats.map(c=>`<option>${E(c)}</option>`).join('')}</select></label><p class="note">${ico('info',16)} A coordinator approves it before anything changes.</p><div><button class="btn navy" data-a="tcGo">Send request</button></div></div></div></div>
  ${mine.length?`<div class="card"><div class="ch"><h3>My cover requests</h3></div>${mine.map(r=>`<div class="row"><div class="grow"><b>${E(r.cls)}</b> · ${E(r.when)}<div class="sub">${E(r.to)} · ${E(r.reason)}</div></div><span class="pill ${r.st==='Approved'?'green':r.st==='Declined'?'red':'amber'}">${r.st==='Waiting'?'Waiting for approval':r.st}</span></div>`).join('')}</div>`:''}
  <div class="card"><div class="ch"><h3>My absence record</h3><span class="sub">${p.abs.reduce((a,x)=>a+x.days,0)} days this year · holiday left: ${p.ent-p.taken-p.booked} of ${p.ent}</span></div>${p.abs.length?p.abs.map(a=>`<div class="row"><div class="grow"><b>${E(a.d)}</b><div class="sub">${a.days} day${a.days>1?'s':''}${a.note?' · '+E(a.note):''}</div></div><span class="pill ${a.cat==='Sickness'?'red':a.cat==='Childcare'?'amber':a.cat==='Course / Training'?'blue':'grey'}">${E(a.cat)}</span></div>`).join(''):'<div class="empty">Nothing recorded this year.</div>'}</div>`;return v};
Object.assign(ACT,{
  taGo(){const f=new Date(val('taF')),t=new Date(val('taT'));if(isNaN(f)||isNaN(t)||t<f){toast('Check the dates.');return}const days=Math.round((t-f)/864e5)+1,fm=x=>x.getDate()+' '+x.toLocaleString('en-GB',{month:'short'}),p=me();
    p.abs.unshift({d:days>1?fm(f)+' to '+fm(t):fm(f),cat:val('taC'),days,note:val('taN'),by:'Jake Robson'});F.off.unshift([p.n,days>1?fm(f)+' to '+fm(t):fm(f),val('taC')]);logIt('Jake Robson','Staff',`Reported ${val('taC').toLowerCase()}, ${days} day${days>1?'s':''}`);render();toast('Thanks. The office knows and will find cover.')},
  tcGo(){const [cls,when,venue]=val('tcC').split(' · ');F.creq.push({id:Date.now(),from:'Jake Robson',to:val('tcW'),cls,when,venue,reason:val('tcR'),st:'Waiting'});logIt('Jake Robson','Staff',`Asked ${val('tcW')} to cover ${cls}`);render();toast('Sent. A coordinator will approve it.')}
});
const h=window.__h0||'';if(h){const p=h.slice(1).split('-');if(VIEWS[p[0]]&&VIEWS[p[0]][p[1]]){S.role=p[0];S.view=p[1]}}
render();
})();

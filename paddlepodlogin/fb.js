/* PaddlePod feedback round 2, admin and staff side. Prototype, sample data. */
(function(){
const E=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const H=s=>{let h=2166136261;for(const c of String(s))h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0};
const FN=['Olivia','Alfie','Mia','Noah','Isla','Leo','Ruby','Harry','Evie','Jack','Zara','Ben','Amelia','Oscar','Freya','Arlo','Maya','Theo','Ella','Finn','Lily','Max','Ivy','Sonny','Poppy','Rory','Daisy','Jude'];
const LN=['Thompson','Price','Walsh','Khan','Bennett','Young','Ford','Hart','Reed','Ellis','Cole','Grant','Hughes','Morgan','Shaw','Wood'];
const PF=['Sarah','Daniel','Tom','Aisha','Laura','Kim','Dan','Becca','Priya','Mark'];
const TEACH=['Jake Robson','Hannah Reid','Owen Scott','Priya Nair','Ellie Marsh'];
const F=S.fb={tab:{mv:'toddlers',wl:'lists',pp:'det'},pp:null,cert:{},sel:{}};
const csv=(name,rows)=>{const b=new Blob([rows.map(r=>r.map(c=>'"'+String(c).replace(/"/g,'""')+'"').join(',')).join('\n')],{type:'text/csv'}),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),500)};
const bar=(v,t,tone)=>`<span class="fbar ${tone||''}"><i style="width:${Math.max(0,Math.min(100,v/t*100))}%"></i></span>`;
const tabs=(key,list,cur)=>`<div class="utabs">${list.map(x=>`<button class="${cur===x[0]?'on':''}" data-a="fbTab" data-k="${key}" data-t="${x[0]}">${x[1]}${x[2]!=null?` <span class="cnt">${x[2]}</span>`:''}</button>`).join('')}</div>`;
const head=(eb,h,sub)=>({eb,h,sub});

/* ================= swimmers (sample) ================= */
F.sw=[];for(let i=0;i<48;i++){const h=H('s'+i),n=FN[h%FN.length]+' '+LN[(h>>6)%LN.length],t=i%4,tc=TEACH[(h>>9)%5];
  let prog,ageM,stage=0,total=8;
  if(t===0){prog='Nemo Toddlers';ageM=20+(h>>3)%16;total=6}
  else if(t===1){prog='Nemo Pre-school';ageM=38+(h>>3)%20;total=6}
  else{stage=1+(h>>3)%9;prog='Nemo Juniors Stage '+stage;ageM=60+stage*8+(h>>5)%6}
  const done=t>1?(h>>7)%9>5?total:(h>>11)%total:(h>>11)%(total+1);
  F.sw.push({n,parent:PF[(h>>4)%PF.length]+' '+n.split(' ')[1],prog,ageM,stage,total,done:Math.min(done,total),last:(h>>13)%41,rate:.4+((h>>15)%10)/10,tc,t})}
const age=m=>m<24?m+' months':Math.floor(m/12)+' yr'+(m%12?' '+m%12+' mo':'');
F.moved={};

/* ================= MOVERS AND BADGES ================= */
const WEEKS=6;
const pred=s=>{if(s.done>=s.total)return ['Ready now','green',0];const p=s.done+s.rate*WEEKS;return p>=s.total?['Likely by 14 Dec','green',1]:p>=s.total-1.5?['Close: needs a push','amber',2]:['Unlikely this term','grey',3]};
const mvLists=()=>({
  toddlers:F.sw.filter(s=>s.prog==='Nemo Toddlers'&&s.ageM>=32&&!F.moved[s.n]).map(s=>({s,to:'Nemo Pre-school',why:`Turns 3 in ${36-s.ageM} month${36-s.ageM>1?'s':''}`})),
  starters:F.sw.filter(s=>s.prog==='Nemo Pre-school'&&s.ageM>=44&&!F.moved[s.n]).map(s=>({s,to:'Nemo Juniors Stage 1',why:'Starts school in September 2027'})),
  stages:F.sw.filter(s=>s.stage&&s.done>=s.total&&s.stage<10&&!F.moved[s.n]).map(s=>({s,to:'Nemo Juniors Stage '+(s.stage+1),why:'All skills ticked'}))});
A.movers=function(){
  const L=mvLists(),t=F.tab.mv,jun=F.sw.filter(s=>s.stage&&!F.moved[s.n]);
  const bad=jun.map(s=>({s,p:pred(s)})).sort((a,b)=>a.p[2]-b.p[2]||b.s.done-a.s.done);
  const cnt=n=>bad.filter(b=>b.p[2]===n).length;
  let body='';
  if(t==='badges'){
    body=`<div class="kpis" style="grid-template-columns:repeat(4,minmax(0,1fr))"><div class="kpi"><span>Ready now</span><b>${cnt(0)}</b></div><div class="kpi"><span>Likely by 14 Dec</span><b>${cnt(1)}</b></div><div class="kpi"><span>Close</span><b>${cnt(2)}</b></div><div class="kpi"><span>Unlikely</span><b>${cnt(3)}</b></div></div>
    <div class="card"><div class="ch"><div><h3>Badge predictions for the end of term</h3><span class="sub">Based on how many skills each swimmer has ticked and how fast they are going. Term ends 14 December, ${WEEKS} weeks to go.</span></div><div class="hrow"><button class="btn sm ghost" data-a="fbBadgeCsv">Download badge order</button><button class="btn sm navy" data-a="go" data-v="progress">Send certificates</button></div></div>
    <div class="tbl"><table class="rt"><thead><tr><th>Swimmer</th><th>Class</th><th>Skills</th><th>Teacher</th><th>Prediction</th></tr></thead><tbody>${bad.map(({s,p})=>`<tr><td><b>${E(s.n)}</b></td><td>${E(s.prog.replace('Nemo ',''))}</td><td>${bar(s.done,s.total,p[1])} <span class="sub">${s.done} of ${s.total}</span></td><td>${E(s.tc)}</td><td><span class="pill ${p[1]}">${p[0]}</span></td></tr>`).join('')}</tbody></table></div></div>`;
  }else{
    const rows=L[t];const nm={toddlers:'Toddlers about to turn 3',starters:'School starters',stages:'Ready for the next stage'}[t];
    body=`<div class="card"><div class="ch"><div><h3>${nm}</h3><span class="sub">${t==='toddlers'?'Swimmers who are nearly 3 and can move from Toddlers into Pre-school.':t==='starters'?'Pre-school swimmers who start school next September and are ready for Juniors.':'Swimmers who have ticked every skill and can move up a stage.'}</span></div>${rows.length?`<div class="hrow"><button class="btn sm ghost" data-a="fbMvMail" data-t="${t}">Email all ${rows.length} parents</button><button class="btn sm navy" data-a="fbMvAll" data-t="${t}">Move all ${rows.length}</button></div>`:''}</div>
    ${rows.length?rows.map(r=>`<div class="row"><div class="av">${E(r.s.n[0])}</div><div class="grow"><b>${E(r.s.n)}</b> <span class="sub">${age(r.s.ageM)} · ${E(r.s.parent)}</span><div class="sub">${E(r.s.prog)} → <b>${E(r.to)}</b> · ${E(r.why)}</div></div><button class="btn sm ghost" data-a="fbMvMail" data-n="${E(r.s.n)}" data-t="${t}">Email parent</button><button class="btn sm navy" data-a="fbMv" data-n="${E(r.s.n)}" data-to="${E(r.to)}">Move</button></div>`).join(''):`<div class="empty">Everyone in this group has been moved. Nice work.</div>`}</div>`;
  }
  return {eb:'Progress',h:'Movers and badges',sub:'See who is ready to move on, and who will earn a badge by the end of term.',body:tabs('mv',[['toddlers','Toddlers',L.toddlers.length],['starters','School starters',L.starters.length],['stages','Stage movers',L.stages.length],['badges','Badges']],t)+body};
};
Object.assign(ACT,{
  fbTab(d){F.tab[d.k]=d.t;render()},
  fbMv(d){F.moved[d.n]=d.to;logIt(ME(),'Booking',`Moved ${d.n} to ${d.to}`);render();toast(`${d.n} moved to ${d.to}. Their parent is told by email.`)},
  fbMvAll(d){const L=mvLists()[d.t];L.forEach(r=>{F.moved[r.s.n]=r.to});logIt(ME(),'Booking',`Moved ${L.length} swimmers up in bulk`);render();toast(`${L.length} swimmers moved. Their parents are told by email.`)},
  fbMvMail(d){toast(d.n?`Email sent to ${d.n}'s parent.`:'Email sent to every parent in this list.')},
  fbBadgeCsv(){const jun=F.sw.filter(s=>s.stage);csv('badge-order-autumn-2026.csv',[['Swimmer','Class','Skills done','Skills needed','Prediction']].concat(jun.map(s=>[s.n,s.prog,s.done,s.total,pred(s)[0]])));toast('Badge order downloaded.')}
});

/* ================= WAITING LISTS, CHANGE REQUESTS, CATCH-UPS ================= */
F.wl=[
 {cls:'Nemo Toddlers',slot:'Sat 09:00',v:'Killingworth',sp:0,hide:false,q:[['Alfie Thompson','Sarah Thompson','2 Nov'],['Freya Hughes','Dan Hughes','30 Oct'],['Arlo Shaw','Kim Shaw','28 Oct']]},
 {cls:'Nemo Babies',slot:'Thu 11:00',v:'Shiremoor',sp:1,hide:false,q:[['Maya Reed','Laura Reed','1 Nov'],['Theo Cole','Tom Cole','29 Oct']]},
 {cls:'Nemo Juniors Stage 3',slot:'Tue 17:00',v:'Killingworth',sp:0,hide:false,q:[['Ella Grant','Becca Grant','3 Nov']]},
 {cls:'Nemo Pre-school',slot:'Sat 11:00',v:'Killingworth',sp:0,hide:true,q:[]},
 {cls:'Nemo Juniors Stage 5',slot:'Wed 17:15',v:'Killingworth',sp:0,hide:false,q:[['Finn Morgan','Mark Morgan','27 Oct'],['Lily Wood','Aisha Wood','26 Oct']]}];
F.catch=[{sw:'Mia Price',missed:'Mon 2 Nov',slot:'Thu 5 Nov, 11:00 · Shiremoor',st:'Booked'}];
const wlSync=()=>S.waits.forEach(w=>{const f=F.wl.find(c=>`${c.cls} · ${c.slot} · ${c.v}`===w.cls);if(f){if(!f.q.some(q=>q[0].split(' ')[0]===w.kid||q[0]===w.kid))f.q.push([w.kid,'Sarah Thompson','Today'])}else if(!F.wl.some(c=>c.extra===w.cls)){const p=w.cls.split(' · ');F.wl.push({cls:p[0],slot:p[1]||'',v:p[2]||'',sp:0,hide:false,extra:w.cls,q:[[w.kid,'Sarah Thompson','Today']]})}});
const wlCount=()=>{wlSync();return F.wl.reduce((a,c)=>a+c.q.length,0)};
A.waitlist=function(){
  wlSync();const t=F.tab.wl,pend=S.changeReqs.filter(r=>r.status==='Pending').length;let body='';
  if(t==='lists'){
    const open=F.wl.filter(c=>c.sp>0&&c.q.length).length;
    body=`${open?`<div class="alert t-green">${ico('star')}<div class="grow"><b>${open} class${open>1?'es have':' has'} a free space and a waiting list.</b> Offer the space to the first person in line.</div></div>`:''}
    <div class="grid g2">${F.wl.map((c,ci)=>`<div class="card ${c.hide?'dim':''}"><div class="ch"><div><div class="eb">${E(c.slot)} · ${E(c.v)}</div><h3>${E(c.cls)}</h3></div><span class="pill ${c.sp?'green':'grey'}">${c.sp?c.sp+' space free':'Full'}</span></div>
      ${c.q.length?c.q.map((q,qi)=>`<div class="row"><div class="av">${qi+1}</div><div class="grow"><b>${E(q[0])}</b><div class="sub">${E(q[1])} · joined ${q[2]}${q.off?' · space offered':''}</div></div>${qi===0&&c.sp&&!q.off?`<button class="btn sm navy" data-a="fbOffer" data-c="${ci}">Offer space</button>`:''}<button class="btn sm ghost" data-a="fbWlDel" data-c="${ci}" data-q="${qi}" aria-label="Remove ${E(q[0])}">Remove</button></div>`).join(''):`<div class="empty">Nobody waiting.</div>`}
      <div class="hrow" style="margin-top:12px"><label class="chk"><input type="checkbox" data-a="fbHide" data-c="${ci}" ${c.hide?'':'checked'}> Parents can join this waiting list</label><div class="grow"></div><button class="btn sm ghost" data-a="fbSpace" data-c="${ci}">${c.sp?'Take space away':'A space has opened'}</button></div></div>`).join('')}</div>`;
  }else if(t==='changes'){
    const abs=n=>S.absences.find(a=>a.sw===n);
    body=`<div class="card"><div class="ch"><div><h3>Class change requests</h3><span class="sub">Approved changes start from the swimmer's next lesson.</span></div></div>
    ${S.changeReqs.length?S.changeReqs.map(r=>{const a=abs(r.sw);return `<div class="row"><div class="grow"><b>${E(r.sw)}</b> <span class="sub">from ${E(r.parent)}, ${E(r.date)}</span><div class="sub">${E(r.from)} → ${E(r.to)}</div>${a&&r.status==='Pending'?`<div class="note" style="margin-top:6px">${ico('alert',16)} ${E(r.sw.split(' ')[0])} reported an absence on ${E(a.date)}. This might be a catch-up in disguise.</div>`:''}${r.status==='Approved'?`<div class="sub">Starts from their next lesson.</div>`:''}</div>${r.status==='Pending'?`<button class="btn sm navy" data-a="appr" data-id="${r.id}" data-s="Approved">Approve</button><button class="btn sm ghost" data-a="appr" data-id="${r.id}" data-s="Declined">Decline</button>`:`<span class="pill ${r.status==='Approved'?'green':'red'}">${E(r.status)}</span>`}</div>`}).join(''):`<div class="empty">No requests.</div>`}</div>`;
  }else{
    body=`<div class="card"><div class="ch"><div><h3>Catch-up lessons</h3><span class="sub">Only for Baby, Toddler and Pre-school classes. Parents choose a slot when they report an absence.</span></div></div>
    ${F.catch.map(c=>`<div class="row"><div class="grow"><b>${E(c.sw)}</b><div class="sub">Missed ${E(c.missed)} · catch-up ${E(c.slot)}</div></div><span class="pill green">${c.st}</span></div>`).join('')||'<div class="empty">No catch-ups booked.</div>'}</div>`;
  }
  return {eb:'Bookings',h:'Waiting lists and requests',sub:'Offer free spaces, hide classes from waiting lists, and approve class changes.',body:tabs('wl',[['lists','Waiting lists',wlCount()],['changes','Class changes',pend||null],['catch','Catch-ups',F.catch.length]],t)+body};
};
Object.assign(ACT,{
  fbOffer(d){const c=F.wl[+d.c],q=c.q[0];c.sp--;q.off=true;if(S.waits[0]&&S.waits[0].kid===q[0].split(' ')[0])S.waits[0].offered=true;logIt(ME(),'Booking',`Offered ${c.cls} space to ${q[1]} for ${q[0]}`);render();toast(`Space offered to ${q[1]}. We hold it for 48 hours.`)},
  fbWlDel(d){const c=F.wl[+d.c],q=c.q.splice(+d.q,1)[0];render();toast(`${q[0]} removed from the list.`)},
  fbHide(d,el){F.wl[+d.c].hide=!el.checked;render();toast(el.checked?'Parents can join this waiting list again.':'Hidden. Parents can no longer join this waiting list.')},
  fbSpace(d){const c=F.wl[+d.c];c.sp=c.sp?0:1;render()}
});

/* ================= STAFF PROFILES, HOLIDAYS, ABSENCE, HR NOTES ================= */
F.cats=['Sickness','Course / Training','Childcare','Other'];
const ST=n=>S.staff.filter(s=>s.n===n).map(s=>({n:s.q,exp:s.exp,st:s.st}));
F.ppl=[
 {n:'Jake Robson',role:'Swim teacher',v:'Killingworth',email:'jake@paddlepod.co.uk',ph:'07700 900456',since:'March 2024',ent:20,taken:8,booked:3,em:{n:'Lucy Robson',rel:'Partner',ph:'07700 900457'},med:'No known conditions.',obs:[{d:'12 Oct 2026',by:'Sam Patel',type:'Lesson observation',note:'Calm, clear instructions. Parents like him. Could use more water time with the shy swimmers.',fu:'Review in January'}],abs:[{d:'14 Sep',cat:'Course / Training',days:1,note:'Swim England update day',by:'Becky Hall'}]},
 {n:'Hannah Reid',role:'Swim teacher and lifeguard',v:'Shiremoor',email:'hannah@paddlepod.co.uk',ph:'07700 900311',since:'January 2025',ent:20,taken:12,booked:0,em:{n:'Mark Reid',rel:'Husband',ph:'07700 900312'},med:'Asthma. Inhaler kept in her bag.',obs:[],abs:[{d:'5 to 6 Nov',cat:'Sickness',days:2,note:'',by:'Emma Clarke'},{d:'20 Oct',cat:'Childcare',days:1,note:'Nursery closed',by:'Becky Hall'}]},
 {n:'Owen Scott',role:'Swim teacher',v:'Killingworth',email:'owen@paddlepod.co.uk',ph:'07700 900548',since:'August 2023',ent:20,taken:15,booked:2,em:{n:'Jean Scott',rel:'Mother',ph:'07700 900549'},med:'None recorded.',obs:[{d:'3 Sep 2026',by:'Sam Patel',type:'Praise',note:'Great with the Juniors Stage 5 group. Parents emailed to say thank you.',fu:''}],abs:[]},
 {n:'Priya Nair',role:'Swim teacher',v:'Both venues',email:'priya@paddlepod.co.uk',ph:'07700 900622',since:'May 2025',ent:20,taken:5,booked:3,em:{n:'Anil Nair',rel:'Brother',ph:'07700 900623'},med:'None recorded.',obs:[],abs:[]},
 {n:'Ellie Marsh',role:'Assistant teacher',v:'Shiremoor',email:'ellie@paddlepod.co.uk',ph:'07700 900734',since:'September 2025',ent:20,taken:9,booked:0,em:{n:'Paul Marsh',rel:'Father',ph:'07700 900735'},med:'None recorded.',obs:[{d:'20 Oct 2026',by:'Sam Patel',type:'Conversation',note:'Safeguarding certificate runs out on 12 Nov. Agreed she books the course this week.',fu:'Check on 9 Nov'}],abs:[]}];
F.ppl.forEach(p=>{p.docs=ST(p.n)});
F.off=[['Hannah Reid','5 to 6 Nov','Sickness'],['Jake Robson','12 Dec','Course / Training']];
const left=p=>p.ent-p.taken-p.booked;
const person=n=>F.ppl.find(p=>p.n===n);
const daysText=n=>n+' day'+(n===1?'':'s');
A.people=function(){
  const p=person(F.pp);
  if(!p){
    const pend=S.hols.filter(h=>h.st==='Pending');
    return {eb:'Team',h:'Staff profiles',sub:'Contact details, holidays, sickness, observations and certificates for every teacher.',body:`
    <div class="grid g2">
      <div class="card"><div class="ch"><h3>Upcoming time off</h3><button class="btn sm" data-a="fbAbsModal">${ico('plus',16)} Record absence</button></div>
        ${F.off.concat(pend.map(h=>[h.n,h.dates,'Waiting for approval'])).map(o=>`<div class="row"><div class="av">${ini(o[0])}</div><div class="grow"><b>${E(o[0])}</b><div class="sub">${E(o[1])}</div></div><span class="pill ${o[2]==='Sickness'?'red':o[2]==='Waiting for approval'?'amber':o[2]==='Holiday'?'purple':'blue'}">${E(o[2])}</span></div>`).join('')}</div>
      <div class="card"><div class="ch"><h3>Holiday left this year</h3><span class="sub">Out of 20 days</span></div>
        ${F.ppl.map(q=>`<div class="row"><div class="grow"><b>${E(q.n)}</b><div class="sub">${q.taken} taken · ${q.booked} booked</div></div>${bar(q.taken+q.booked,q.ent,left(q)<4?'amber':'')}<b class="num" style="min-width:64px;text-align:right">${left(q)} left</b></div>`).join('')}</div>
    </div>
    <div class="card"><div class="ch"><h3>Everyone</h3></div>
      ${F.ppl.map(q=>{const flag=q.docs.some(d=>d.st==='red')?['Certificate expiring','red']:q.docs.some(d=>d.st==='amber')?['Renew soon','amber']:null;return `<button class="row rowb" data-a="fbPerson" data-n="${E(q.n)}"><div class="av">${ini(q.n)}</div><div class="grow"><b>${E(q.n)}</b><div class="sub">${E(q.role)} · ${E(q.v)}</div></div>${flag?`<span class="pill ${flag[1]}">${flag[0]}</span>`:''}${ico('arrow',18)}</button>`}).join('')}</div>`};
  }
  const t=F.tab.pp;let body='';
  if(t==='det') body=`<div class="grid g2"><div class="card"><div class="ch"><h3>Contact</h3></div><div class="row"><span class="sub" style="width:90px">Email</span><div class="grow">${E(p.email)}</div></div><div class="row"><span class="sub" style="width:90px">Mobile</span><div class="grow">${E(p.ph)}</div></div><div class="row"><span class="sub" style="width:90px">Works at</span><div class="grow">${E(p.v)}</div></div><div class="row"><span class="sub" style="width:90px">Joined</span><div class="grow">${E(p.since)}</div></div></div>
    <div class="card"><div class="ch"><h3>Emergency contact and medical</h3>${ico('lock',18)}</div><div class="form">
      <div class="two"><label class="f">Emergency contact<input type="text" id="emN" value="${E(p.em.n)}"></label><label class="f">Relationship<input type="text" id="emR" value="${E(p.em.rel)}"></label></div>
      <label class="f">Their phone number<input type="tel" id="emP" value="${E(p.em.ph)}"></label>
      <label class="f">Medical notes<textarea id="emM" rows="3">${E(p.med)}</textarea></label>
      <p class="note">${ico('lock',16)} Only managers can see this. It is used in an emergency.</p>
      <div><button class="btn navy" data-a="fbPSave">Save</button></div></div></div></div>`;
  if(t==='hol') body=`<div class="kpis" style="grid-template-columns:repeat(4,minmax(0,1fr))"><div class="kpi"><span>Entitlement</span><b>${p.ent}</b></div><div class="kpi"><span>Taken</span><b>${p.taken}</b></div><div class="kpi"><span>Booked</span><b>${p.booked}</b></div><div class="kpi"><span>Left</span><b>${left(p)}</b></div></div>
    <div class="card"><div class="ch"><h3>Sickness and other absence</h3><button class="btn sm" data-a="fbAbsModal" data-n="${E(p.n)}">${ico('plus',16)} Record absence</button></div>
    ${p.abs.length?p.abs.map(a=>`<div class="row"><div class="grow"><b>${E(a.d)}</b><div class="sub">${daysText(a.days)}${a.note?' · '+E(a.note):''} · recorded by ${E(a.by)}</div></div><span class="pill ${a.cat==='Sickness'?'red':a.cat==='Childcare'?'amber':a.cat==='Course / Training'?'blue':'grey'}">${E(a.cat)}</span></div>`).join(''):'<div class="empty">No absences recorded this year.</div>'}
    <p class="note" style="margin-top:12px">${ico('info',16)} ${E(p.n.split(' ')[0])} can see this list in their own staff portal.</p></div>`;
  if(t==='obs') body=`<div class="card"><div class="ch"><div><h3>HR observations</h3><span class="sub">Private notes: lesson observations, conversations, praise and concerns.</span></div><button class="btn sm" data-a="fbObsModal">${ico('plus',16)} Add observation</button></div>
    ${p.obs.length?p.obs.map(o=>`<div class="row"><div class="grow"><b>${E(o.type)}</b> <span class="sub">${E(o.d)} · ${E(o.by)}</span><div>${E(o.note)}</div>${o.fu?`<div class="sub">Follow up: ${E(o.fu)}</div>`:''}</div><span class="pill ${o.type==='Concern'?'red':o.type==='Praise'?'green':'blue'}">${E(o.type)}</span></div>`).join(''):'<div class="empty">No observations yet.</div>'}<p class="note" style="margin-top:12px">${ico('lock',16)} Only managers can see these notes.</p></div>`;
  if(t==='docs') body=`<div class="card"><div class="ch"><h3>Certificates and qualifications</h3><label class="btn sm" for="fbUp">${ico('plus',16)} Upload for ${E(p.n.split(' ')[0])}</label><input type="file" id="fbUp" accept=".pdf,image/*" hidden></div>
    ${p.docs.map(d=>`<div class="row"><div class="av ${d.st==='green'?'g':''}">${ico('clip',17)}</div><div class="grow"><b>${E(d.n)}</b><div class="sub">${d.exp&&d.exp!=='No expiry'?'Expires '+E(d.exp):'No expiry date'}${d.file?' · '+E(d.file):''}</div></div>${d.st==='green'?'<span class="pill green">Valid</span>':d.st==='amber'?'<span class="pill amber">Renew soon</span>':d.st==='new'?'<span class="pill blue">Uploaded, checking</span>':'<span class="pill red">Expires soon</span>'}</div>`).join('')||'<div class="empty">Nothing uploaded yet.</div>'}
    <p class="note" style="margin-top:12px">${ico('info',16)} Teachers can upload their own too. You can add one for them, for example when they hand you a paper copy.</p></div>`;
  return {eb:'Staff profile',h:p.n,sub:`${p.role} · ${p.v}`,body:`<div class="hrow"><button class="btn sm ghost" data-a="fbPerson" data-n="">${ico('back',16)} All staff</button></div>`+tabs('pp',[['det','Details'],['hol','Holiday and absence'],['obs','Observations'],['docs','Certificates']],t)+body};
};
Object.assign(ACT,{
  fbPerson(d){F.pp=d.n||null;F.tab.pp='det';render();scrollTo({top:0})},
  fbPSave(){const p=person(F.pp);p.em={n:val('emN'),rel:val('emR'),ph:val('emP')};p.med=val('emM');logIt(ME(),'Account',`Updated emergency contact and medical notes for ${p.n}`);toast('Saved.')},
  fbAbsModal(d){const n=d.n||F.pp||'';modal('Record an absence',`<div class="form"><label class="f">Who<select id="faW">${F.ppl.map(p=>`<option ${p.n===n?'selected':''}>${E(p.n)}</option>`).join('')}</select></label>
    <label class="f">Reason<select id="faC">${F.cats.map(c=>`<option>${E(c)}</option>`).join('')}</select></label>
    <div class="two"><label class="f">First day<input type="date" id="faF" value="2026-11-05"></label><label class="f">Last day<input type="date" id="faT" value="2026-11-05"></label></div>
    <label class="f">Notes (optional)<textarea id="faN" rows="2"></textarea></label>
    <label class="chk"><input type="checkbox" id="faV" checked> Find cover for their classes</label></div>`,`<button class="btn navy" data-a="fbAbsGo">Save</button><button class="btn ghost" data-a="close">Cancel</button>`)},
  fbAbsGo(){const p=person(val('faW')),f=new Date(val('faF')),t=new Date(val('faT'));if(isNaN(f)||isNaN(t)||t<f){toast('Check the dates.');return}
    const days=Math.round((t-f)/864e5)+1,fm=x=>x.getDate()+' '+x.toLocaleString('en-GB',{month:'short'});
    p.abs.unshift({d:days>1?fm(f)+' to '+fm(t):fm(f),cat:val('faC'),days,note:val('faN'),by:ME()});F.off.unshift([p.n,days>1?fm(f)+' to '+fm(t):fm(f),val('faC')]);
    let made=0;if($('#faV').checked&&window.PPT){const d=(f.getDay()+6)%7;PPT.classesFor(0).filter(c=>c.teacher===p.n&&c.d===d).slice(0,4).forEach(c=>{c.cover=true;S.cover.push({id:Date.now()+made,tid:c.id,cls:c.st,time:fm(f)+', '+PPT.hm(c.t),venue:c.v,sw:c.sw.length,out:p.n+', '+val('faC').toLowerCase(),to:'',d:c.d,t:c.t});made++})}
    logIt(ME(),'Staff',`Recorded ${val('faC').toLowerCase()} for ${p.n}, ${days} day${days>1?'s':''}`);close();render();toast(made?`Saved. ${made} class${made>1?'es need':' needs'} cover. See the Cover page.`:'Saved.')},
  fbObsModal(){modal('Add an observation',`<div class="form"><div class="two"><label class="f">Type<select id="foT"><option>Lesson observation</option><option>Conversation</option><option>Praise</option><option>Concern</option></select></label><label class="f">Follow up (optional)<input type="text" id="foF" placeholder="For example: Review in January"></label></div><label class="f">What did you see or discuss?<textarea id="foN" rows="4"></textarea></label><p class="note">${ico('lock',16)} Only managers can see this.</p></div>`,`<button class="btn navy" data-a="fbObsGo">Save</button><button class="btn ghost" data-a="close">Cancel</button>`)},
  fbObsGo(){if(!val('foN').trim()){toast('Write a short note first.');return}person(F.pp).obs.unshift({d:'4 Nov 2026',by:ME(),type:val('foT'),note:val('foN').trim(),fu:val('foF')});close();render();toast('Observation saved.')}
});
document.addEventListener('change',e=>{if(e.target.id==='fbUp'&&e.target.files&&e.target.files[0]){const p=person(F.pp);p.docs.unshift({n:e.target.files[0].name.replace(/\.[^.]+$/,''),exp:'No expiry',st:'new',file:e.target.files[0].name});logIt(ME(),'Staff',`Uploaded a certificate for ${p.n}`);render();toast('Uploaded for '+p.n.split(' ')[0]+'. Add the expiry date when you have checked it.')}});

/* ================= COVER ================= */
F.creq=[{id:1,from:'Jake Robson',to:'Owen Scott',cls:'Juniors Stage 1',when:'Tue 10 Nov, 17:00',venue:'Killingworth',reason:'Course / Training',st:'Waiting'}];
const dIdx={Mon:0,Tue:1,Wed:2,Thu:3,Fri:4,Sat:5,Sun:6};
const parseWhen=s=>{const m=String(s).match(/(Mon|Tue|Wed|Thu|Fri|Sat|Sun)[^,]*,\s*(\d\d):(\d\d)/);return m?{d:dIdx[m[1]],t:+m[2]*60+ +m[3]}:null};
const busy=(name,w)=>{if(!w||!window.PPT)return false;return PPT.classesFor(0).some(c=>c.teacher===name&&c.d===w.d&&c.t<w.t+30&&c.t+c.dur>w.t)};
const applyCover=(c,name)=>{c.to=name;let done=false;const w=c.tid?null:parseWhen(c.time);if(window.PPT){const cl=c.tid?PPT.findC(c.tid):PPT.classesFor(0).find(x=>w&&x.d===w.d&&x.t===w.t&&x.v===c.venue);if(cl){cl.teacher=name;cl.cover=false;done=true}}return done};
A.cover=function(){
  const need=S.cover.filter(c=>!c.to),done=S.cover.filter(c=>c.to),req=F.creq.filter(r=>r.st==='Waiting');
  const card=c=>{const w=c.tid?{d:c.d,t:c.t}:parseWhen(c.time),out=(c.out||'').split(',')[0];
    return `<div class="card"><div class="ch"><div><div class="eb">${E(c.time)} · ${E(c.venue)}</div><h3>${E(c.cls)}</h3></div><span class="pill red">Needs cover</span></div><p class="sub">${c.sw} swimmers · ${E(c.out)}</p>
    <div class="sub" style="margin-bottom:8px">Pick a teacher. The timetable and their rota change automatically.</div><div class="chips">${TEACH.filter(n=>n!==out).map(n=>{const b=busy(n,w);return `<button class="chip ${b?'off':''}" ${b?'disabled':''} data-a="fbCover" data-id="${c.id}" data-n="${E(n)}">${E(n)}<small>${b?'Teaching then':'Free'}</small></button>`}).join('')}</div></div>`};
  return {eb:'Staff',h:'Cover',sub:'Find a teacher for classes that need one, and approve cover requests from your teachers.',body:`
  ${req.length?`<div class="card"><div class="ch"><h3>Cover requests from teachers</h3>${pillN(req.length)}</div>${req.map(r=>`<div class="row"><div class="grow"><b>${E(r.from)}</b> asks <b>${E(r.to)}</b> to cover<div class="sub">${E(r.cls)} · ${E(r.when)} · ${E(r.reason)}</div></div><button class="btn sm navy" data-a="fbCreq" data-id="${r.id}" data-s="Approved">Approve</button><button class="btn sm ghost" data-a="fbCreq" data-id="${r.id}" data-s="Declined">Decline</button></div>`).join('')}</div>`:''}
  ${need.length?`<div class="grid g2">${need.map(card).join('')}</div>`:`<div class="alert t-green">${ico('check')}<div class="grow"><b>Every class has a teacher.</b></div></div>`}
  ${done.length?`<div class="card"><div class="ch"><h3>Covered</h3></div>${done.map(c=>`<div class="row"><div class="grow"><b>${E(c.cls)}</b> · ${E(c.time)}<div class="sub">${E(c.venue)} · ${E(c.out)}</div></div><span class="pill green">${E(c.to)}</span></div>`).join('')}</div>`:''}`};
};
const pillN=n=>`<span class="pill amber">${n} waiting</span>`;
Object.assign(ACT,{
  fbCover(d){const c=S.cover.find(x=>x.id==d.id),ok=applyCover(c,d.n);logIt(ME(),'Staff',`${d.n} covers ${c.cls}, ${c.time}`);render();toast(`${d.n} covers ${c.cls}.${ok?' Timetable updated.':''} They are told by text.`)},
  fbCreq(d){const r=F.creq.find(x=>x.id==d.id);r.st=d.s;if(d.s==='Approved'){const c={id:Date.now(),cls:r.cls,time:r.when,venue:r.venue,sw:8,out:r.from+', '+r.reason.toLowerCase(),to:''};S.cover.push(c);applyCover(c,r.to)}logIt(ME(),'Staff',`${d.s} cover request: ${r.to} for ${r.from}`);render();toast(d.s==='Approved'?`Approved. ${r.to} covers ${r.cls}.`:'Declined. Both teachers are told.')}
});

/* ================= SKILLS UPDATED REPORT ================= */
A.skillsrep=function(){
  const f=F.tab.sk||'all',jun=F.sw.filter(s=>s.stage),stale=jun.filter(s=>s.last>=21),fresh=jun.filter(s=>s.last<=7);
  const rows=(f==='stale'?stale:f==='fresh'?fresh:jun).slice().sort((a,b)=>b.last-a.last);
  const by=TEACH.map(n=>{const x=jun.filter(s=>s.tc===n);return [n,x.length,x.filter(s=>s.last>=21).length]});
  return {eb:'Progress',h:'Skills updated report',sub:'See which swimmers have had skills updated, and who has been missed.',body:`
  <div class="kpis" style="grid-template-columns:repeat(3,minmax(0,1fr))"><div class="kpi"><span>Swimmers</span><b>${jun.length}</b></div><div class="kpi"><span>Updated this week</span><b>${fresh.length}</b></div><div class="kpi"><span>Not updated in 3 weeks</span><b style="color:var(--red)">${stale.length}</b></div></div>
  <div class="card"><div class="ch"><h3>By teacher</h3></div>${by.map(b=>`<div class="row"><div class="grow"><b>${E(b[0])}</b><div class="sub">${b[1]} swimmers</div></div>${b[2]?`<span class="pill red">${b[2]} not updated in 3 weeks</span>`:'<span class="pill green">All up to date</span>'}</div>`).join('')}</div>
  <div class="card"><div class="ch"><div class="seg">${[['all','Everyone'],['stale','Not updated in 3 weeks'],['fresh','Updated this week']].map(x=>`<button class="${f===x[0]?'on':''}" data-a="fbTab" data-k="sk" data-t="${x[0]}">${x[1]}</button>`).join('')}</div><button class="btn sm ghost" data-a="fbSkCsv">Download</button></div>
  <div class="tbl"><table class="rt"><thead><tr><th>Swimmer</th><th>Class</th><th>Teacher</th><th>Skills ticked</th><th>Last updated</th></tr></thead><tbody>${rows.map(s=>`<tr><td><b>${E(s.n)}</b></td><td>${E(s.prog.replace('Nemo Juniors ','Juniors '))}</td><td>${E(s.tc)}</td><td>${s.done} of ${s.total}</td><td>${s.last===0?'Today':s.last+' days ago'} ${s.last>=21?'<span class="pill red">Missed</span>':''}</td></tr>`).join('')}</tbody></table></div></div>`};
};
ACT.fbSkCsv=function(){csv('skills-updated.csv',[['Swimmer','Class','Teacher','Skills ticked','Skills in stage','Days since last update']].concat(F.sw.filter(s=>s.stage).map(s=>[s.n,s.prog,s.tc,s.done,s.total,s.last])));toast('Downloaded.')};

/* ================= BULK CERTIFICATES (added to Progress & certificates) ================= */
const certRows=()=>F.sw.filter(s=>s.stage&&s.done>=s.total).map(s=>({n:s.n,parent:s.parent,cert:'Stage '+s.stage+' badge and certificate'}));
const _prog=A.progress;
A.progress=function(){const v=_prog();const rows=certRows(),n=rows.filter(r=>F.sel[r.n]!==false&&!F.cert[r.n]).length;
  v.body=`<div class="card"><div class="ch"><div><h3>Send certificates in bulk</h3><span class="sub">Tick the swimmers and send every certificate at once. Best done at the end of term.</span></div><div class="hrow"><button class="btn sm ghost" data-a="fbCertAll">${rows.every(r=>F.sel[r.n]!==false)?'Untick all':'Tick all'}</button><button class="btn sm navy" data-a="fbCertSend" ${n?'':'disabled'}>Send ${n} certificate${n===1?'':'s'}</button></div></div>
  ${rows.map(r=>`<div class="row"><label class="chk" style="flex:1"><input type="checkbox" data-a="fbCertTick" data-n="${E(r.n)}" ${F.sel[r.n]!==false&&!F.cert[r.n]?'checked':''} ${F.cert[r.n]?'disabled':''}> <span><b>${E(r.n)}</b> <span class="sub">${E(r.cert)} · ${E(r.parent)}</span></span></label>${F.cert[r.n]?'<span class="pill green">Sent</span>':''}</div>`).join('')||'<div class="empty">No certificates ready.</div>'}</div>`+v.body;return v};
Object.assign(ACT,{
  fbCertTick(d,el){F.sel[d.n]=el.checked;render()},
  fbCertAll(){const rows=certRows(),all=rows.every(r=>F.sel[r.n]!==false);rows.forEach(r=>F.sel[r.n]=!all);render()},
  fbCertSend(){const rows=certRows().filter(r=>F.sel[r.n]!==false&&!F.cert[r.n]);rows.forEach(r=>F.cert[r.n]=1);logIt(ME(),'Progress',`Sent ${rows.length} certificates in bulk`);render();toast(`${rows.length} certificate${rows.length===1?'':'s'} sent to parents by email.`)}
});

/* ================= CUSTOMERS: edit details, remove a swimmer ================= */
F.cd={};F.swd={};
const _cust=A.cust;
A.cust=function(){const v=_cust();if(!S.cust)return v;const c=S.customers.find(x=>x.id===S.cust);if(!c)return v;const d=F.cd[c.id]||{email:c.name.toLowerCase().replace(/[^a-z]+/g,'.')+'@example.com',mobile:'07700 900'+(100+H(c.id)%900)};
  v.body+=`<div class="card"><div class="ch"><h3>Edit details</h3></div><div class="form"><div class="two"><label class="f">Parent name<input type="text" id="cdN" value="${E(d.name||c.name)}"></label><label class="f">Mobile<input type="tel" id="cdM" value="${E(d.mobile)}"></label></div><label class="f">Email<input type="email" id="cdE" value="${E(d.email)}"></label><div><button class="btn navy" data-a="fbCdSave" data-id="${c.id}">Save details</button></div></div>
  <div class="ch" style="margin-top:18px"><h3>Swimmers</h3></div>${c.sw.split(', ').map(s=>{const x=F.swd[s]||{};return `<div class="row"><div class="av">${E(s[0])}</div><div class="grow"><b>${E(s)}</b><div class="sub">${x.dob?'Born '+E(x.dob)+' · ':''}Medical: ${x.med||'No'}${x.consent===false?' · No photo consent':''}</div></div><button class="btn sm ghost" data-a="fbSwEdit" data-n="${E(s)}">Edit</button><button class="btn sm ghost" data-a="fbRemove" data-n="${E(s)}" data-id="${c.id}">Remove from class</button></div>`}).join('')}</div>`;return v};
Object.assign(ACT,{
  fbCdSave(d){F.cd[d.id]={name:val('cdN'),mobile:val('cdM'),email:val('cdE')};const c=S.customers.find(x=>x.id===d.id);if(val('cdN').trim())c.name=val('cdN').trim();logIt(ME(),'Account',`Updated contact details for ${c.name}`);render();toast('Details saved.')},
  fbSwEdit(d){const x=F.swd[d.n]||{};modal('Edit '+d.n,`<div class="form"><label class="f">Name<input type="text" id="seN" value="${E(d.n)}"></label><div class="two"><label class="f">Date of birth<input type="date" id="seD" value="${E(x.dob||'')}"></label><label class="f">Medical information<select id="seM"><option ${x.med!=='Yes'?'selected':''}>No</option><option ${x.med==='Yes'?'selected':''}>Yes</option></select></label></div><label class="f">Medical notes<textarea id="seT" rows="2">${E(x.note||'')}</textarea></label><label class="chk"><input type="checkbox" id="seC" ${x.consent===false?'':'checked'}> Photo consent given</label></div>`,`<button class="btn navy" data-a="fbSwSave" data-n="${E(d.n)}">Save</button><button class="btn ghost" data-a="close">Cancel</button>`)},
  fbSwSave(d){F.swd[d.n]={dob:val('seD'),med:val('seM'),note:val('seT'),consent:$('#seC').checked};logIt(ME(),'Account',`Updated details for ${d.n}`);close();render();toast('Saved.')},
  fbRemove(d){const fee=34;modal('Remove '+d.n+' from their class',`<div class="form"><label class="f">What is happening?<select id="rmW" data-in="rm"><option value="move">Moving to another class</option><option value="stop">Stopping lessons</option></select></label>
    <div id="rmB"><p class="sub">Moving class? Use the Class changes tab, so the new class and start date are checked.</p></div></div>`,`<button class="btn navy" data-a="fbRmGo" data-n="${E(d.n)}">Continue</button><button class="btn ghost" data-a="close">Cancel</button>`)},
  fbRmGo(d){if(val('rmW')==='move'){close();S.view='waitlist';F.tab.wl='changes';render();return}
    modal('Stop lessons for '+d.n,`<div class="stack"><div class="alert t-amber">${ico('clock')}<div class="grow"><b>We need ${F.set.notice} days' notice.</b> The last lesson is Sat 5 December, and the final payment is on 1 December.</div></div>
    <div class="row"><div class="grow">Direct Debit for ${E(d.n.split(' ')[0])}</div><b>Stops after 1 Dec</b></div><div class="row"><div class="grow">Other swimmers on the account</div><b>Carry on as normal</b></div><div class="row"><div class="grow">Account</div><b>Stays open</b></div>
    <p class="note">${ico('info',16)} Removing someone from a class does not stop payments on its own. This step does, and it makes a task so nothing is missed.</p></div>`,`<button class="btn navy" data-a="fbRmDone" data-n="${E(d.n)}">Confirm and tell the parent</button><button class="btn ghost" data-a="close">Cancel</button>`)},
  fbRmDone(d){S.tasks.unshift({id:Date.now(),t:`Stop Direct Debit for ${d.n} after 1 Dec`,who:ME(),pri:'High',due:'1 Dec',st:'To do',c:[]});logIt(ME(),'Booking',`Cancelled lessons for ${d.n}, last lesson 5 Dec`);close();render();toast(`Done. ${d.n.split(' ')[0]}'s last lesson is 5 Dec. Their parent has an email with the details.`)}
});
document.addEventListener('change',e=>{if(e.target.dataset&&e.target.dataset.in==='rm'){$('#rmB').innerHTML=e.target.value==='move'?'<p class="sub">Moving class? Use the Class changes tab, so the new class and start date are checked.</p>':`<p class="sub">You will see the last lesson date and what happens to payments on the next step.</p>`}});

/* ================= SETTINGS ================= */
F.set={name:'PaddlePod',email:'hello@paddlepod.co.uk',phone:'0191 000 0000',notice:28,hold:48,collect:'1st of the month',chg:'Next lesson',catchBaby:true,catchTod:true,catchPre:true,catchJun:false,marketing:true,secure:true};
const tg=(k,l,sub)=>`<div class="cr"><label class="tgl"><input type="checkbox" data-a="fbSet" data-k="${k}" ${F.set[k]?'checked':''} aria-label="${E(l)}"><span></span></label><div class="grow"><b>${E(l)}</b>${sub?`<div class="sub">${E(sub)}</div>`:''}</div></div>`;
A.settings=function(){const s=F.set;return {eb:'Settings',h:'Settings',sub:'The rules and details the whole system uses. Change one here and it applies everywhere.',body:`
  <div class="grid g2">
  <div class="card"><div class="ch"><h3>Business details</h3></div><div class="form"><label class="f">Business name<input type="text" data-a="fbIn" data-k="name" value="${E(s.name)}"></label><label class="f">Email<input type="email" data-a="fbIn" data-k="email" value="${E(s.email)}"></label><label class="f">Phone<input type="tel" data-a="fbIn" data-k="phone" value="${E(s.phone)}"></label></div></div>
  <div class="card"><div class="ch"><h3>Lesson rules</h3></div><div class="form">
    <label class="f">Days of notice to cancel lessons<input type="number" min="0" data-a="fbIn" data-k="notice" value="${s.notice}"></label>
    <label class="f">Hours we hold a waiting list space<input type="number" min="1" data-a="fbIn" data-k="hold" value="${s.hold}"></label>
    <label class="f">A class change starts<select data-a="fbIn" data-k="chg">${['Next lesson','Start of next month','Start of next term'].map(o=>`<option ${o===s.chg?'selected':''}>${o}</option>`).join('')}</select></label></div></div>
  <div class="card"><div class="ch"><h3>Catch-up lessons</h3><span class="sub">Who can book one after reporting an absence</span></div>${tg('catchBaby','Baby classes')}${tg('catchTod','Toddler classes')}${tg('catchPre','Pre-school classes')}${tg('catchJun','Juniors (school age)','Off. They can ask for a class change instead.')}</div>
  <div class="card"><div class="ch"><h3>Absence reasons for staff</h3><span class="sub">Shown when you record staff absence</span></div><div class="chips">${F.cats.map((c,i)=>`<span class="chip static">${E(c)}${i>3?` <button data-a="fbCatDel" data-i="${i}" aria-label="Remove">×</button>`:''}</span>`).join('')}</div><div class="hrow" style="margin-top:12px;flex-wrap:nowrap"><input type="text" id="fbCat" placeholder="Add another reason" aria-label="New reason"><button class="btn sm navy" data-a="fbCatAdd">Add</button></div></div>
  <div class="card"><div class="ch"><h3>How we contact parents</h3></div><p>Emails and texts about lessons, payments and changes are always sent. Parents cannot switch them off, so important news reaches everyone.</p>${tg('marketing','Ask parents if they want offers and events','Required by law, so this one stays optional for parents.')}</div>
  <div class="card"><div class="ch"><h3>Payments</h3>${isSuper()?'':ico('lock',18)}</div>${isSuper()?`<div class="form"><label class="f">Direct Debit is collected on<select data-a="fbIn" data-k="collect">${['1st of the month','15th of the month'].map(o=>`<option ${o===s.collect?'selected':''}>${o}</option>`).join('')}</select></label></div><p class="note" style="margin-top:12px">${ico('info',16)} Parents see exactly which lessons each payment covers.</p>`:'<p class="sub">Only the super admin can change payment settings.</p>'}</div>
  </div>
  <div class="card"><div class="ch"><h3>Team and access</h3></div><p>Choose who can see what, plan terms, set up pools and move swimmers up in bulk.</p><div class="hrow"><button class="btn navy" data-a="go" data-v="setup">Open team, terms and pools</button><button class="btn ghost" data-a="go" data-v="people">Staff profiles</button></div></div>`};
};
Object.assign(ACT,{fbSet(d,el){F.set[d.k]=el.checked;toast('Saved.')},fbCatAdd(){const v=val('fbCat').trim();if(!v)return;F.cats.push(v);render();toast('Added.')},fbCatDel(d){F.cats.splice(+d.i,1);render()}});
document.addEventListener('change',e=>{const el=e.target;if(el.dataset&&el.dataset.a==='fbIn'){F.set[el.dataset.k]=el.type==='number'?+el.value:el.value;toast('Saved.')}});

/* ================= NAV ================= */
const ins=(nv,after,item)=>{if(nv.some(n=>n[0]===item[0]))return;const i=nv.findIndex(n=>n[0]===after);nv.splice(i<0?nv.length:i+1,0,item)};
[NAV.super,NAV.admin].forEach(nv=>{
  ins(nv,'cust',['waitlist','Waiting lists','list',()=>F.wl.reduce((a,c)=>a+(c.sp&&c.q.length?1:0),0)+S.changeReqs.filter(r=>r.status==='Pending').length]);
  ins(nv,'staff',['people','Staff profiles','users']);ins(nv,'people',['cover','Cover','clip',()=>S.cover.filter(c=>!c.to).length+F.creq.filter(r=>r.st==='Waiting').length]);
  ins(nv,'progress',['movers','Movers and badges','star']);ins(nv,'movers',['skillsrep','Skills report','chart']);
  ins(nv,'brand',['settings','Settings','sliders']);
});
SHORT.waitlist='Waiting';SHORT.people='Staff';SHORT.movers='Movers';SHORT.skillsrep='Skills';SHORT.settings='Settings';SHORT.cover='Cover';
const h=window.__h0||'';if(h){const p=h.slice(1).split('-');if(VIEWS[p[0]]&&VIEWS[p[0]][p[1]]){S.role=p[0];S.view=p[1]}}
render();
})();

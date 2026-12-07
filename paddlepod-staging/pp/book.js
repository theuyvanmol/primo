(function(){
const P=window.PP,$=(s,r=document)=>r.querySelector(s),esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const money=n=>n===0?'Free':'£'+n.toFixed(2);
const fmtD=(iso,o)=>new Date(iso+'T12:00:00').toLocaleDateString('en-GB',o||{weekday:'short',day:'numeric',month:'short'});
const VIMG={Killingworth:P.IMG(30),Shiremoor:P.IMG(42)};const VADD={Killingworth:'Camperdown, NE12 5AB',Shiremoor:'New York Road, NE27 0NB'};
const GRP=[['all','All stages'],['B&T','Baby & Toddler'],['PS','Pre-school'],['J','Juniors']];
let st=null;
const fresh=o=>Object.assign({mode:'book',step:0,land:true,kind:'lesson',venue:'Killingworth',day:0,sessionId:null,grp:'all',pick:[],adults:1,parent:Object.assign({name:'',email:'',phone:''},P.data().family.parent||{}),done:null,add:{name:'',dob:''},err:''},o||{});
const kids=()=>P.data().family.swimmers.map((k,i)=>({i,name:k.name,dob:k.dob,age:P.ageMonths(k.dob)}));
const sess=()=>st.sessionId?P.findSession(st.sessionId):null;
const chosen=()=>kids().filter(k=>st.pick.includes(k.i));
function list(){
 const now=new Date(),hm=String(now.getHours()).padStart(2,'0')+':'+String(now.getMinutes()).padStart(2,'0'),d=P.iso(P.addDays(st.day));
 let l=P.sessions(st.kind,st.venue,d).filter(s=>st.day>0||s.time>hm);
 if(st.kind==='lesson'&&st.grp!=='all')l=l.filter(s=>P.STAGE(s.stage).g===st.grp);return l}
function total(){const s=sess();if(!s)return 0;if(s.kind==='family')return s.price;if(s.kind==='lesson')return s.price*st.pick.length;return s.price*(st.pick.length+st.adults)}
function sum(){const s=sess();const who=chosen().map(k=>k.name).join(', ');
 return `<div class="bk-sum"><h3>Your booking</h3><div class="ln"><span>${esc(P.KINDS.find(k=>k.id===st.kind).name)}</span><span>${esc(st.venue)}</span></div>
 <div class="ln"><span>${s?fmtD(s.date)+' · '+s.time:'Pick a session'}</span><span>${s?esc(s.title):''}</span></div>
 <div class="ln"><span>Who</span><span>${who?esc(who):'Not chosen yet'}${st.kind!=='lesson'&&st.adults?' + '+st.adults+' adult'+(st.adults>1?'s':''):''}</span></div>
 <div class="ln"><span>Booking fee</span><span>£0.00</span></div><div class="ln tot"><span>Total</span><span>${s&&s.left<1?'On waiting list':money(total())}</span></div>
 <p class="em">No booking fee. Test mode: no payment is taken.</p></div>`}
function steps(){return ['Choose','Who’s coming','Check','Done'].map((x,i)=>`<span class="${i===st.step?'on':i<st.step?'done':''}"><b>${i<st.step?'✓':i+1}</b>${x}</span>`).join('')}

function sLand(){return `<div class="bk-card"><h3>Pick your booking</h3><p class="s">Choose lessons or a pay-as-you-go session.</p><div class="bk-pick">
 <button class="bk-pc" data-pick="lesson"><div class="ph" style="background-image:url(${P.IMG(56)})"></div><div class="bd"><h3>Learn to swim classes</h3><p>Nemo Babies, Toddlers, Pre-school and Juniors, plus SwimFit.</p></div></button>
 <button class="bk-pc" data-pick="open"><div class="ph" style="background-image:url(${P.IMG(29)})"></div><div class="bd"><h3>Swim and sensory sessions</h3><p>Open swims, family swims, pool sensory and play.</p></div></button></div></div>`}
function sChoose(){
 const ss=list(),sd=P.addDays(st.day),k=P.KINDS.find(x=>x.id===st.kind);
 const sug=st.kind==='lesson'?kids().flatMap(x=>P.stagesFor(x.age).map(s=>[s,x.name])):[];
 const days=Array.from({length:14},(_,i)=>{const d=P.addDays(i);return `<button class="bk-day ${st.day===i?'on':''}" data-day="${i}"><small>${d.toLocaleDateString('en-GB',{weekday:'short'})}</small><strong>${d.getDate()}</strong><small class="mo">${d.toLocaleDateString('en-GB',{month:'short'})}</small></button>`}).join('');
 return `<div class="bk-card"><h3>What would you like to book?</h3><p class="s">Tap a picture.</p>
 <div class="bk-tiles">${P.KINDS.map(x=>`<button class="bk-tile ${st.kind===x.id?'on':''}" data-kind="${x.id}" style="background-image:url(${x.img})"><i>✓</i><span><b>${x.name}</b><em>${x.note}</em></span></button>`).join('')}</div>
 <h4 class="bk-h">Where?</h4><div class="bk-vtiles">${P.VENUES.map(v=>`<button class="bk-tile v ${st.venue===v?'on':''}" data-ven="${v}" style="background-image:url(${VIMG[v]})"><i>✓</i><span><b>${v}</b><em>${VADD[v]}</em></span></button>`).join('')}</div>
 <h4 class="bk-h">When? <span class="bk-month">${sd.toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long',year:'numeric'})}</span></h4><div class="bk-days">${days}</div>
 ${st.kind==='lesson'?`<div class="bk-row" style="margin:0 0 12px">${GRP.map(g=>`<button class="bk-btn alt" style="padding:8px 16px;min-height:40px;font-size:14px;${st.grp===g[0]?'background:#00223a;color:#fff':''}" data-grp="${g[0]}">${g[1]}</button>`).join('')}</div>`:''}
 ${ss.map(s=>{const lc=s.left===0?'full':s.left<=3?'low':'',lt=s.left===0?'Full · join waiting list':s.left<=3?'Only '+s.left+' left':s.left+' places',m=sug.find(x=>x[0]===s.stage);
  return `<button class="bk-ses ${st.sessionId===s.id?'on':''}" data-ses="${esc(s.id)}"><div class="t">${s.time}</div><div><h4>${esc(s.title)}${m?`<span class="bk-sug">Suggested for ${esc(m[1])}</span>`:''}</h4><small>${esc(s.sub)}</small></div><div class="rt"><span class="bk-left ${lc}">${lt}</span><span class="bk-price">${s.price?money(s.price)+(s.kind==='family'?' / area':s.kind==='lesson'?' / class':' / person'):'Free'}</span></div></button>`}).join('')||'<p>No sessions this day. Try another day or venue.</p>'}
 <div class="bk-row">${st.land?'':''}<button class="bk-btn alt" data-back="1">Back</button><button class="bk-btn" data-go="1" ${sess()?'':'disabled'}>${sess()&&sess().left<1?'Join the waiting list':'Continue'}</button></div></div>`}
function ageNote(s){const out=[];if(!s||s.kind!=='lesson')return'';const stg=P.STAGE(s.stage);
 chosen().forEach(k=>{if(k.age<stg.min-1||(stg.g==='B&T'&&k.age>stg.max+1))out.push(`<div class="bk-note warn"><b>${esc(k.name)} is ${P.ageText(k.age)}.</b> ${esc(s.title)} is usually for ${stg.g==='B&T'?stg.min+'–'+stg.max+' months':'a different age group'}. You can still book; the team will check it before the first lesson.</div>`)});
 const g=P.ageGap(s,chosen().map(k=>k.age));if(g)out.push(`<div class="bk-note warn"><b>Age-gap check.</b> This class would then have a ${g.gap}-month gap between the youngest (${P.ageText(g.youngest)}) and oldest (${P.ageText(g.oldest)}) swimmer. The office will check and may offer a more suitable class before your first lesson.</div>`);
 return out.join('')}
function sWho(){const s=sess(),k=kids(),lesson=st.kind==='lesson',need=s&&s.left<1;
 return `<div class="bk-card"><h3>Who is coming?</h3><p class="s">${need?'This class is full. We will add you to the waiting list and let you know when a place opens.':lesson?'Choose the swimmers, or add one below. Saved on this device only.':'Choose who is coming. Children are optional.'}</p>
 <div class="bk-g2"><div><label>Your name</label><input id="p-n" value="${esc(st.parent.name)}" autocomplete="name"></div><div><label>Phone</label><input id="p-t" value="${esc(st.parent.phone)}" inputmode="tel" autocomplete="tel"></div></div>
 <label>Email for your confirmation</label><input id="p-e" type="email" value="${esc(st.parent.email)}" autocomplete="email">
 <h4 class="bk-h">Swimmers</h4>
 ${k.map(x=>`<button class="bk-kid ${st.pick.includes(x.i)?'on':''}" data-kid="${x.i}"><span class="bk-av">${esc(x.name[0]||'?')}</span><span><b>${esc(x.name)}</b><br><small>${P.ageText(x.age)}</small></span><span class="bk-tick">${st.pick.includes(x.i)?'✓':''}</span></button>`).join('')}
 <div class="bk-g3"><div><label>Swimmer’s first name</label><input id="a-n" value="${esc(st.add.name)}"></div><div><label>Date of birth</label><input id="a-d" type="date" max="${P.iso(new Date())}" value="${esc(st.add.dob)}"></div><button class="bk-btn alt" data-addk="1" style="min-height:48px">Add</button></div>
 ${st.err?`<div class="bk-note warn">${esc(st.err)}</div>`:''}
 ${lesson?'':`<label>Adults</label><select id="adults">${[0,1,2,3,4].map(n=>`<option ${st.adults===n?'selected':''}>${n}</option>`).join('')}</select>`}
 ${ageNote(s)}
 <div class="bk-row"><button class="bk-btn alt" data-go="-1">Back</button><button class="bk-btn" data-go="1">Continue</button></div></div>`}
function sCheck(){const s=sess(),need=s.left<1;
 return `<div class="bk-card"><h3>${need?'Join the waiting list':'Check and confirm'}</h3><p class="s">${esc(s.title)} · ${esc(s.venue)} · ${fmtD(s.date,{weekday:'long',day:'numeric',month:'long'})} at ${s.time}</p>
 <div class="bk-note info"><b>Test booking.</b> This stores your booking in this browser so the team can see it in the staff area. No payment is taken and no email or text is sent yet.</div>
 ${need?`<div class="bk-g2"><div><label>Which days could you do?</label><select id="w-d"><option value="any">Any day</option><option value="weekday">Weekdays</option><option value="weekend">Weekends</option></select></div><div><label>Venue</label><select id="w-v"><option value="Any">Either venue</option>${P.VENUES.map(v=>`<option ${v===st.venue?'selected':''}>${v}</option>`).join('')}</select></div></div>`:''}
 ${ageNote(s)}
 <div class="bk-row"><button class="bk-btn alt" data-go="-1">Back</button><button class="bk-btn" data-confirm="1">${need?'Join waiting list':'Confirm booking ('+money(total())+')'}</button></div></div>`}
function sDone(){const b=st.done;if(b.wait)return `<div class="bk-card bk-ok"><div class="big">✓</div><h3>You are on the waiting list</h3><p class="s">${esc(b.title)} · ${esc(b.venue)}<br>We will let you know when a suitable place opens.</p><div class="bk-row" style="justify-content:center"><button class="bk-btn alt" data-close="1">Close</button></div></div>`;
 return `<div class="bk-card bk-ok"><div class="big">✓</div><h3>${b.status==='check'?'Booked, the team will double-check':'You are booked in'}</h3><p class="s">${esc(b.title)} · ${esc(b.venue)}<br>${fmtD(b.date,{weekday:'long',day:'numeric',month:'long'})} at ${b.time} · ${esc(b.swimmers.map(x=>x.name).join(', ')||'Family')}</p>
 <div class="bk-ref">${b.ref}</div>${b.flags.map(f=>`<div class="bk-note warn" style="text-align:left">${esc(f.text)}</div>`).join('')}
 <div class="bk-row" style="justify-content:center"><button class="bk-btn" data-ics="1">Add to calendar</button><a class="bk-btn alt" style="text-decoration:none;display:inline-grid;place-items:center" href="/customer-zone/">Manage my bookings</a><button class="bk-btn alt" data-new="1">Book another</button></div></div>
 <div class="bk-card"><h3>What happens next</h3><div class="bk-flow"><div><b>1. Booked</b>Your place is held straight away.</div><div><b>2. Register</b>${b.kind==='lesson'?'Your swimmer appears on the class register.':'You appear on the session list.'}</div><div><b>3. Reminder</b>A text and email the day before (not switched on in this test).</div><div><b>4. Changes</b>Move or cancel in the Customer zone.</div></div>
 <p style="margin:14px 0 0"><a href="/staff/" target="_blank" rel="noopener"><b>See this booking in the staff area ↗</b></a></p></div>`}
function sMove(){const b=P.data().bookings.find(x=>x.id===st.bookingId);return `<div class="bk-card"><h3>Move to a different day or venue</h3><p class="s">You keep your current place (${esc(b.title)}, ${fmtD(b.date)} at ${b.time}) until a new one opens. When a suitable place comes up for the same stage, the office will offer you the move.</p>
 <div class="bk-g2"><div><label>Which days?</label><select id="m-d"><option value="any">Any day</option><option value="weekday">Weekdays</option><option value="weekend">Weekends</option></select></div><div><label>Venue</label><select id="m-v"><option value="Any">Either venue</option>${P.VENUES.map(v=>`<option>${v}</option>`).join('')}</select></div></div>
 <div class="bk-row"><button class="bk-btn alt" data-close="1">Cancel</button><button class="bk-btn" data-domove="1">Add me to the move list</button></div></div>`}

function draw(){const e=$('#bk');if(!e)return;const body=st.mode==='move'?sMove():st.land&&st.step===0?sLand():[sChoose,sWho,sCheck,sDone][st.step]();const side=st.mode==='move'||st.land&&st.step===0||st.step>2||!sess()&&st.step>0?'':sum();
 e.innerHTML=`<div class="bk-top"><img src="/wp-content/uploads/2026/09/PaddlePodLogo.png" alt="PaddlePod" style="filter:brightness(0) invert(1)"><span class="tag">BOOKING TEST</span><span class="sp"></span><button class="bk-x" aria-label="Close booking" data-close="1">×</button></div>${st.mode==='move'||st.land&&st.step===0?'':`<div class="bk-steps">${steps()}</div>`}<div class="bk-body ${side?'':'one'}"><div class="bk-main">${body}</div>${side?`<div class="bk-side">${side}</div>`:''}</div>`;
 const b=$('.bk-body',e);if(b)b.scrollTop=0}
function readWho(){const g=id=>{const x=$('#'+id);return x?x.value:null};if(g('p-n')!==null){st.parent={name:g('p-n').trim(),phone:g('p-t').trim(),email:g('p-e').trim()};st.add={name:g('a-n')||'',dob:g('a-d')||''};const a=g('adults');if(a!==null)st.adults=+a}}
function open(o){st=fresh(o);if(o&&o.sessionId){const s=P.findSession(o.sessionId);if(s){st.kind=s.kind;st.venue=s.venue;st.day=Math.max(0,Math.round((new Date(s.date+'T12:00:00')-P.addDays(0))/864e5));st.step=1;st.land=false}}
 else if(o&&(o.kind||o.mode==='move')){st.land=false}
 let e=$('#bk');if(!e){e=document.createElement('div');e.id='bk';e.setAttribute('role','dialog');e.setAttribute('aria-modal','true');document.body.appendChild(e);bind(e)}
 e.classList.add('on');document.documentElement.style.overflow='hidden';draw()}
function close(){const e=$('#bk');if(e)e.classList.remove('on');document.documentElement.style.overflow='';window.dispatchEvent(new CustomEvent('pp-store'))}
function ics(b){const d=new Date(b.date+'T'+b.time+':00'),f=x=>x.toISOString().replace(/[-:]/g,'').slice(0,15)+'Z',e=new Date(d.getTime()+45*6e4);
 const t=['BEGIN:VCALENDAR','VERSION:2.0','BEGIN:VEVENT','SUMMARY:'+b.title+' (PaddlePod)','DTSTART:'+f(d),'DTEND:'+f(e),'LOCATION:PaddlePod '+b.venue,'END:VEVENT','END:VCALENDAR'].join('\r\n');
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:'text/calendar'}));a.download='paddlepod-booking.ics';a.click()}
function bind(e){
 e.addEventListener('click',ev=>{const t=ev.target.closest('button');if(!t)return;const D=t.dataset;
  if(D.close!==undefined)return close();
  if(D.pick){st.land=false;st.kind=D.pick;st.sessionId=null;return draw()}
  if(D.kind){st.kind=D.kind;st.sessionId=null;st.pick=[];return draw()}
  if(D.ven){st.venue=D.ven;st.sessionId=null;return draw()}
  if(D.day){st.day=+D.day;st.sessionId=null;return draw()}
  if(D.grp){st.grp=D.grp;st.sessionId=null;return draw()}
  if(D.ses){st.sessionId=D.ses;return draw()}
  if(D.back){st.land=true;st.sessionId=null;return draw()}
  if(D.kid!==undefined){readWho();const i=+D.kid,x=st.pick.indexOf(i);x<0?st.pick.push(i):st.pick.splice(x,1);return draw()}
  if(D.addk){readWho();const n=st.add.name.trim(),d=st.add.dob;if(!n||!d){st.err='Add a first name and date of birth.';return draw()}st.err='';const fam=P.data().family;fam.swimmers.push({name:n,dob:d});P.save();st.pick.push(fam.swimmers.length-1);st.add={name:'',dob:''};return draw()}
  if(D.go){const dir=+D.go;if(dir>0){if(st.step===1){readWho();const lesson=st.kind==='lesson',people=st.pick.length+(lesson?0:st.adults);
    if(!st.parent.name||!/@/.test(st.parent.email)){st.err='Please add your name and a valid email.';return draw()}
    if(lesson&&!st.pick.length){st.err='Choose or add at least one swimmer.';return draw()}
    if(!lesson&&!people){st.err='Choose at least one adult or child.';return draw()}
    const s=sess();if(s&&s.left>0&&s.kind!=='family'){const need=lesson?st.pick.length:people;if(need>s.left){st.err='Only '+s.left+' place'+(s.left>1?'s':'')+' left in this session.';return draw()}}st.err=''}}
   st.step+=dir;return draw()}
  if(D.confirm){const s=sess(),c=chosen();
   if(s.left<1){const w=P.addWait({kind:s.kind,stage:s.stage||'',sessionId:s.id,title:s.title,venue:$('#w-v')?$('#w-v').value:'Any',day:$('#w-d')?$('#w-d').value:'any',parent:st.parent,swimmers:c.map(k=>({name:k.name,dob:k.dob,age:k.age})),adults:st.adults,type:'full'});st.done={wait:true,title:s.title,venue:s.venue};st.step=3;return draw()}
   const r=P.create({sessionId:s.id,swimmers:c.map(k=>({name:k.name,dob:k.dob,age:k.age})),adults:s.kind==='lesson'?0:st.adults,parent:st.parent});
   if(r.error){st.err=r.error;st.step=0;return draw()}st.done=r.booking;st.step=3;return draw()}
  if(D.ics)return ics(st.done);
  if(D.new){const k=st.kind;st=fresh({kind:k,land:false,parent:st.parent});return draw()}
  if(D.domove){P.addWait({type:'move',bookingId:st.bookingId,kind:'lesson',stage:P.data().bookings.find(x=>x.id===st.bookingId).stage,venue:$('#m-v').value,day:$('#m-d').value,title:'Move request'});close();return alert('Done. You are on the move list. The office will contact you when a suitable place opens.')}
 });
 e.addEventListener('change',ev=>{if(ev.target.id==='adults'){readWho();draw()}});
 document.addEventListener('keydown',ev=>{if(ev.key==='Escape')close()})}

/* inline widget: next available sessions */
function widget(host,o){
 const venues=o.venue?[o.venue]:P.VENUES;let cards=[];venues.forEach(v=>{P.nextSessions(o.kind,v,o.count||3,o.stage).forEach(s=>cards.push(s))});cards.sort((a,b)=>(a.date+a.time)<(b.date+b.time)?-1:1);cards=cards.slice(0,o.count||4);
 host._o=o;host.setAttribute('data-ppw','1');host.innerHTML=`<div class="ppw-in"><div class="e">${esc(o.eyebrow||'BOOK ONLINE')}</div><h2>${esc(o.title||'Next available')}</h2><p class="s">${esc(o.sub||'Live places. Book in two minutes, no booking fee.')}</p><div class="ppw-g">${cards.map(s=>{const lc=s.left===0?'full':s.left<=3?'low':'',lt=s.left===0?'Full':s.left<=3?'Only '+s.left+' left':s.left+' places';return `<div class="ppw-c"><span class="d">${fmtD(s.date)} · ${s.time}</span><b>${esc(s.title)}</b><small>${esc(s.venue)}${s.price?' · '+money(s.price):''}</small><span class="bk-left ${lc}">${lt}</span><button data-ws="${esc(s.id)}">${s.left?'Book this':'Join waiting list'}</button></div>`}).join('')||'<p>No sessions found.</p>'}</div>
 <div class="ppw-more"><button class="y" data-wk="${o.kind}" data-wv="${o.venue||''}" data-wst="${esc(o.stage||'')}">See all times and book</button></div></div>`;
 host.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.ws)open({sessionId:b.dataset.ws});if(b.dataset.wk)open({kind:b.dataset.wk,venue:b.dataset.wv||'Killingworth',grp:o.grp||'all'})}}
window.addEventListener('pp-store',()=>{document.querySelectorAll('[data-ppw]').forEach(h=>{if(h._o)widget(h,h._o)})});
window.PPBook={open,close,widget,isNew:()=>{try{return localStorage.getItem('pp.mode')!=='orig'}catch(e){return true}}};
})();

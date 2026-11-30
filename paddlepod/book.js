(function(){
const $=(s,r=document)=>r.querySelector(s);
const KEY='pp-book-demo-v1';
const KINDS=[
 {id:'lesson',name:'Swimming lessons',note:'Weekly classes by stage'},
 {id:'open',name:'Open swim',note:'Pay as you go, £3.75 each'},
 {id:'family',name:'Family swim',note:'£22 per area, up to 8 people'},
 {id:'sensory',name:'Pool sensory',note:'Calm, quieter session'},
 {id:'play',name:'Play',note:'Under 5s, drop in'}];
const TPL={
 lesson:[['09:00','Babies (0–18 months)','Nemo Baby',14.5,10],['09:30','Toddlers (18–36 months)','Nemo Toddler',14.5,8],['10:15','Pre-school (3–4 years)','Nemo Pre-school',14.5,8],['16:00','Juniors, stage 1','SwimNE Junior',14.5,10],['17:00','Juniors, stage 3','SwimNE Junior',14.5,10]],
 open:[['11:00','Open swim','25m pool',3.75,40],['13:00','Open swim','25m pool',3.75,40],['18:30','Adult lane swim','25m pool',3.75,12]],
 family:[['11:30','Family splash time','Per area, up to 8',22,6],['14:00','Family splash time','Per area, up to 8',22,6]],
 sensory:[['10:30','Pool sensory','Lights, calm, quiet',3.75,14],['15:30','Pool sensory','Lights, calm, quiet',3.75,14]],
 play:[['10:00','Little explorers playtime','Under 5s, drop in',0,30]]};
const VEN=['Killingworth','Shiremoor'];
const KIDS=[{id:'k1',n:'Sam',a:'14 months',stage:'Babies'},{id:'k2',n:'Ava',a:'3 years',stage:'Pre-school'},{id:'k3',n:'Mia',a:'7 years',stage:'Juniors'}];
let st,mine=[];
try{mine=JSON.parse(localStorage.getItem(KEY)||'[]')}catch(e){}
function fresh(o){return Object.assign({step:0,kind:'lesson',venue:'Killingworth',day:0,ses:null,kids:[],adults:1,done:null},o||{})}
const money=n=>n===0?'Free':'£'+n.toFixed(2);
function dateOf(i){const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()+i);return d}
function seed(s){let h=0;for(const c of s)h=(h*31+c.charCodeAt(0))>>>0;return h}
function sessions(){
 const d=dateOf(st.day),we=d.getDay()%6===0;
 const now=new Date(),nm=now.getHours()*60+now.getMinutes();return (TPL[st.kind]||[]).filter((t,i)=>!(we&&st.kind==='lesson'&&i>2)&&!(st.day===0&&(+t[0].slice(0,2))*60+(+t[0].slice(3))<nm)).map((t,i)=>{
  const id=[st.kind,st.venue,st.day,i].join('|'),cap=t[4],taken=Math.min(cap,seed(id)%(cap+3));
  return {id,time:t[0],title:t[1],sub:t[2],price:t[3],left:cap-taken,cap}})}
function need(){const s=sel();if(!s)return 0;return st.kind==='family'?1:st.kids.length+(['lesson'].includes(st.kind)?0:st.adults)}
function sel(){return st.ses&&sessions().find(x=>x.id===st.ses)}
function total(){const s=sel();if(!s)return 0;if(st.kind==='family')return s.price;if(st.kind==='lesson')return s.price*st.kids.length;return s.price*(st.kids.length+st.adults)}
function sum(){const s=sel(),d=dateOf(st.day),k=KINDS.find(x=>x.id===st.kind);
 return `<div class="bk-sum"><h3>Your booking</h3>
 <div class="ln"><span>${k.name}</span><span>${st.venue}</span></div>
 <div class="ln"><span>${s?d.toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'})+' · '+s.time:'Pick a session'}</span><span>${s?s.title:''}</span></div>
 <div class="ln"><span>Who</span><span>${st.kids.length?st.kids.map(i=>KIDS.find(x=>x.id===i).n).join(', '):'Not chosen yet'}${st.kind!=='lesson'&&st.kind!=='family'?' + '+st.adults+' adult'+(st.adults>1?'s':''):''}</span></div>
 <div class="ln"><span>Booking fee</span><span>£0.00</span></div>
 <div class="ln tot"><span>Total</span><span>${money(total())}</span></div>
 <p class="em">No booking fee. The current system adds 4% + 20p to every pay-as-you-go booking.</p></div>`}
function steps(){return ['Choose','Who’s coming','Check & pay','Done'].map((x,i)=>`<span class="${i===st.step?'on':i<st.step?'done':''}"><b>${i<st.step?'✓':i+1}</b>${x}</span>`).join('')}
function sChoose(){
 const ss=sessions(),days=Array.from({length:10},(_,i)=>{const d=dateOf(i);return `<button class="bk-day ${st.day===i?'on':''}" data-day="${i}">${d.toLocaleDateString('en-GB',{weekday:'short'})}<strong>${d.getDate()}</strong></button>`}).join('');
 return `<div class="bk-card"><h3>What would you like to book?</h3><p class="s">Tap one. Everything is in one place.</p>
 <div class="bk-chips">${KINDS.map(k=>`<button class="bk-chip ${st.kind===k.id?'on':''}" data-kind="${k.id}">${k.name}</button>`).join('')}</div>
 <p class="s" style="margin-top:-6px">${KINDS.find(k=>k.id===st.kind).note}</p>
 <div class="bk-chips">${VEN.map(v=>`<button class="bk-chip ${st.venue===v?'on':''}" data-ven="${v}">${v}</button>`).join('')}</div>
 <div class="bk-days">${days}</div>
 ${ss.map(s=>{const lc=s.left===0?'full':s.left<=3?'low':'',lt=s.left===0?'Full · join waiting list':s.left<=3?'Only '+s.left+' left':s.left+' places';
  return `<button class="bk-ses ${st.ses===s.id?'on':''} ${s.left===0?'full':''}" data-ses="${s.id}"><div class="t">${s.time}</div><div><h4>${s.title}</h4><small>${s.sub} · ${st.venue}</small></div><div class="rt"><span class="bk-left ${lc}">${lt}</span> <span class="bk-price">${money(s.price)}</span></div></button>`}).join('')||'<p>No sessions this day.</p>'}
 <div class="bk-row"><button class="bk-btn" data-go="1" ${sel()?'':'disabled'}>${sel()&&sel().left===0?'Join the waiting list':'Continue'}</button></div></div>
 <div class="bk-card"><h3>Not sure which class?</h3><p class="s">Tell us your child’s age and we will point you to the right stage. Staff see the same answers in the PaddlePod system.</p><button class="bk-btn alt" data-help="1">Help me choose</button></div>`}
function sWho(){
 const lesson=st.kind==='lesson',fam=st.kind==='family';
 return `<div class="bk-card"><h3>Who is coming?</h3><p class="s">${fam?'A family swim covers one area, up to 8 people. Choose who is coming.':lesson?'Choose the swimmers. We saved them from last time.':'Choose the children and how many adults.'}</p>
 ${KIDS.map(k=>`<button class="bk-kid ${st.kids.includes(k.id)?'on':''}" data-kid="${k.id}"><span class="bk-av">${k.n[0]}</span><span><b>${k.n}</b><br><small>${k.a} · ${k.stage}</small></span><span class="bk-tick">${st.kids.includes(k.id)?'✓':''}</span></button>`).join('')}
 ${lesson?'':`<label>Adults</label><select data-adults>${[1,2,3,4].map(n=>`<option ${st.adults===n?'selected':''}>${n}</option>`).join('')}</select>`}
 <div class="bk-note">Lesson stage is checked for you. If a child is in the wrong stage, we tell you before you pay.</div>
 <div class="bk-row"><button class="bk-btn alt" data-go="-1">Back</button><button class="bk-btn" data-go="1" ${st.kids.length||(!lesson&&st.adults)?'':'disabled'}>Continue</button></div></div>`}
function sPay(){
 return `<div class="bk-card"><h3>Check and pay</h3><p class="s">Everything on one page. No surprises.</p>
 <div class="bk-grid2"><div><label>Your name</label><input id="bk-n" value="Alex Sample"></div><div><label>Email for your confirmation</label><input id="bk-e" value="alex@example.com"></div></div>
 <div class="bk-note"><b>Demo payment.</b> This preview takes no card details and charges nothing. In the live system, payment would be handled by the payment provider PaddlePod chooses, with Apple Pay and Google Pay.</div>
 <table class="bk-cmp"><tr><th></th><th>Today</th><th>This system</th></tr><tr><td>Booking fee</td><td>4% + 20p</td><td>£0</td></tr><tr><td>Places</td><td>Bytable / DoDays</td><td>One place</td></tr><tr><td>Cancel or move</td><td>Email PaddlePod</td><td>Tap in “My bookings”</td></tr></table>
 <div class="bk-row"><button class="bk-btn alt" data-go="-1">Back</button><button class="bk-btn" data-pay="1">Pay ${money(total())} (demo)</button></div></div>`}
function sDone(){
 const b=st.done;
 return `<div class="bk-card bk-ok"><div class="big">✓</div><h3>${b.wait?'You are on the waiting list':'You are booked in'}</h3><p class="s">${b.what} · ${b.when} · ${b.venue}<br>For ${b.who}</p>
 <div class="bk-ref">${b.ref}</div>
 <p class="s">A confirmation and a reminder text would go to ${b.email}.</p>
 <div class="bk-row" style="justify-content:center"><button class="bk-btn" data-ics="1">Add to calendar</button><button class="bk-btn alt" data-new="1">Book another</button></div></div>
 <div class="bk-card"><h3>What happens next</h3><p class="s">This is the same booking, seen by the team.</p>
 <div class="bk-flow"><div><b>1. Booked</b>Parent confirms on the site.</div><div><b>2. Register</b>Child appears on the class register.</div><div><b>3. Reminder</b>Text sent the day before.</div><div><b>4. Progress</b>Teacher moves stages, parent sees badges.</div></div>
 <a class="bk-staff" href="/paddlepodlogin/" target="_blank" rel="noopener">See it in the PaddlePod staff system ↗</a></div>
 ${mine.length?`<div class="bk-card"><h3>My bookings (this browser)</h3><div class="bk-mine">${mine.slice(0,5).map(m=>`<div><b>${m.what}</b> · ${m.when} · ${m.venue}<br><small>${m.ref} · ${m.who}</small></div>`).join('')}</div></div>`:''}`}
function draw(){
 const el=$('#bk');
 el.innerHTML=`<div class="bk-top"><img src="/paddlepod/assets/acce82d7b9.png" alt="PaddlePod"><span class="tag">BOOKING PREVIEW · DEMO DATA</span><span class="sp"></span><button class="bk-x" aria-label="Close booking" data-close="1">×</button></div><div class="bk-steps">${steps()}</div><div class="bk-body"><div class="bk-main">${[sChoose,sWho,sPay,sDone][st.step]()}</div><div class="bk-side">${st.step<3?sum():''}</div></div>`;
 const m=$('.bk-body',el);if(m)m.scrollTop=0}
function open(o){st=fresh(o);let e=$('#bk');if(!e){e=document.createElement('div');e.id='bk';e.setAttribute('role','dialog');e.setAttribute('aria-modal','true');document.body.appendChild(e);bind(e)}e.classList.add('on');document.documentElement.style.overflow='hidden';draw()}
function close(){const e=$('#bk');if(e)e.classList.remove('on');document.documentElement.style.overflow=''}
function ics(b){const d=dateOf(b.day),[h,m]=b.time.split(':');d.setHours(+h,+m);const f=x=>x.toISOString().replace(/[-:]/g,'').slice(0,15)+'Z',e=new Date(d.getTime()+45*6e4);
 const t=['BEGIN:VCALENDAR','VERSION:2.0','BEGIN:VEVENT','SUMMARY:'+b.what+' (PaddlePod demo)','DTSTART:'+f(d),'DTEND:'+f(e),'LOCATION:PaddlePod '+b.venue,'END:VEVENT','END:VCALENDAR'].join('\r\n');
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:'text/calendar'}));a.download='paddlepod-booking.ics';a.click()}
function bind(e){
 e.addEventListener('click',ev=>{const t=ev.target.closest('button');if(!t)return;const D=t.dataset;
  if(D.close)return close();
  if(D.kind){st.kind=D.kind;st.ses=null;return draw()}
  if(D.ven){st.venue=D.ven;st.ses=null;return draw()}
  if(D.day){st.day=+D.day;st.ses=null;return draw()}
  if(D.ses){const s=sessions().find(x=>x.id===D.ses);st.ses=D.ses;return draw()}
  if(D.kid){const i=st.kids.indexOf(D.kid);i<0?st.kids.push(D.kid):st.kids.splice(i,1);return draw()}
  if(D.go){st.step+=+D.go;return draw()}
  if(D.help){return alert_help()}
  if(D.new){st=fresh();return draw()}
  if(D.ics){return ics(st.done)}
  if(D.pay){const s=sel(),d=dateOf(st.day),b={ref:'PP-'+Math.random().toString(36).slice(2,7).toUpperCase(),what:s.title,when:d.toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'})+' '+s.time,venue:st.venue,who:(st.kids.map(i=>KIDS.find(x=>x.id===i).n).join(', ')||'Family'),email:$('#bk-e').value,wait:s.left===0,day:st.day,time:s.time};
   st.done=b;mine.unshift(b);try{localStorage.setItem(KEY,JSON.stringify(mine.slice(0,20)))}catch(x){}st.step=3;return draw()}});
 e.addEventListener('change',ev=>{if(ev.target.matches('[data-adults]')){st.adults=+ev.target.value;draw()}});
 document.addEventListener('keydown',ev=>{if(ev.key==='Escape')close()})}
function alert_help(){const m=$('#bk .bk-main');m.insertAdjacentHTML('afterbegin',`<div class="bk-card"><h3>Help me choose</h3><p class="s">Under 18 months: Babies. 18–36 months: Toddlers. 3–4 years: Pre-school. Reception and up: Juniors. Not sure? Choose the nearest and the team will check before the first class.</p></div>`)}
function hook(){
 document.addEventListener('click',ev=>{
  const a=ev.target.closest('a[href="#calendar"].btn,a[href*="paddlepod.co.uk/book"],a[href*="bytable"]');
  if(a){ev.preventDefault();ev.stopPropagation();open();return}
  const b=ev.target.closest('[data-session]');
  if(b){ev.preventDefault();ev.stopPropagation();const row=b.closest('.session'),tx=row?row.textContent:'';open({kind:/playtime/i.test(tx)?'play':/calmer|sensory/i.test(tx)?'sensory':/Family swim/i.test(tx)?'family':/first splashes|Swim. Eat/i.test(tx)?'lesson':'open',venue:/Shiremoor/.test(tx)?'Shiremoor':'Killingworth'})}
 },true)}
hook();window.PPBook={open};
})();

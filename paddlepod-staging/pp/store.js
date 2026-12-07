/* PaddlePod booking system: shared data layer (staging build)
   Everything is stored in this browser (localStorage). The website pages and the /staff/ area share it,
   so a booking made on the site appears in the staff area straight away.
   Swap the functions at the bottom for calls to a real database later; the screens will not change. */
(function(){
const KEY='pp.store.v3';
const VENUES=['Killingworth','Shiremoor'];
const ADDR={Killingworth:'Silverbirch Drive, Camperdown Industrial Estate, NE12 5AB',Shiremoor:'Algernon Industrial Estate, New York Road, NE27 0NB'};
const IMG=n=>'/wp-content/uploads/2026/10/Paddlepod-Killingworth-SueToddPhotography-'+n+'.jpg';
const KINDS=[
 {id:'lesson',name:'Swimming lessons',note:'Weekly classes by stage',img:IMG(56)},
 {id:'open',name:'Open swim',note:'£3.75 per person',img:IMG(29)},
 {id:'family',name:'Family swim',note:'£22 per area, up to 8',img:IMG(47)},
 {id:'sensory',name:'Pool sensory',note:'Calm, quiet, softer lights',img:IMG(12)},
 {id:'play',name:'Play areas',note:'Under 5s, drop in',img:IMG(41)}];
/* stages from the observation tracker */
const STAGES=[
 {k:'B&T - 0-9',n:'Babies 0–9 months',g:'B&T',min:0,max:9},{k:'B&T - 9-18',n:'Babies 9–18 months',g:'B&T',min:9,max:18},
 {k:'B&T - 18-30',n:'Toddlers 18–30 months',g:'B&T',min:18,max:30},{k:'B&T - 30-36',n:'Toddlers 30–36 months',g:'B&T',min:30,max:36},
 {k:'PS - Red',n:'Pre-school Red',g:'PS',min:36,max:60},{k:'PS - Orange',n:'Pre-school Orange',g:'PS',min:36,max:60},{k:'PS - Yellow',n:'Pre-school Yellow',g:'PS',min:36,max:60},{k:'PS - Green',n:'Pre-school Green',g:'PS',min:36,max:60},{k:'PS - Blue',n:'Pre-school Blue',g:'PS',min:36,max:60},
 {k:'J - Stage 1',n:'Junior Stage 1',g:'J',min:48,max:200},{k:'J - Stage 2',n:'Junior Stage 2',g:'J',min:48,max:200},{k:'J - Stage 3',n:'Junior Stage 3',g:'J',min:48,max:200},{k:'J - Stage 4',n:'Junior Stage 4',g:'J',min:48,max:200},{k:'J - Stage 5',n:'Junior Stage 5',g:'J',min:48,max:200},{k:'J - Stage 6',n:'Junior Stage 6',g:'J',min:48,max:200},
 {k:'J+ - Stage 7',n:'Junior Stage 7',g:'J+',min:60,max:200},{k:'J+ - Stage 8',n:'Junior Stage 8',g:'J+',min:60,max:200},{k:'J+ - Pre-Comp 9',n:'Pre-Comp 9',g:'J+',min:60,max:200},{k:'J+ - Pre-Comp 10',n:'Pre-Comp 10',g:'J+',min:60,max:200},{k:'J+ - SwimFit',n:'Junior SwimFit',g:'J+',min:60,max:200}];
const STAGE=k=>STAGES.find(s=>s.k===k);
const GROUPS={'B&T':'Baby & Toddler','PS':'Pre-school','J':'Juniors','J+':'Juniors plus'};
const TEACHERS=['Aidan Raftery','Alfie Ward','Alison Cox','Amy Brown','Ashleigh Robinson','Caitlin Lau','Charlotte Payton','David Armstrong','Eleanor Watson','Fiona Auchterlonie','Imogen Saddler','Jack Kirkham','Jessica Coakley Clark','Joanna Outhwaite','Katy Sykes','Kerry Armstrong','Laura Curley','Laura Donkin','Leah Selby','Louise Halliday','Lydia Charlton','Martha Everett','Martha Holland','Megan Cairns','Michelle Corsane','Paige Paterson','Pippa Croucher','Roman Viereckl','Rosie Belcher','Ruby Armstrong','Samantha Patterson','Taylor Gillyon','Zoë Kirkwood'];
const OBSERVERS=['Theresa','Senior Teacher','Mentor','Cover Observer','Zoe','Fiona','Amy'];
const FOCUS=[['safety','Safety & Teacher Position'],['plan','Planning & Preparation'],['comms','Communication'],['prof','Professionalism'],['eng','Engagement & Behaviour Management'],['enth','Enthusiasm & Tempo'],['inc','Progressive, Inclusive & Adapted'],['blabt','BLABT / Knowledge Delivery'],['aids','Use of Aids'],['flow','Overall Lesson Flow']];
const TERM_START='2027-01-05';
const PRICES={lesson:14.5,open:3.75,family:22,sensory:3.75,play:0};
const CAP={lesson:8,open:40,family:6,sensory:14,play:30};

const iso=d=>{const x=new Date(d);return x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0')};
const addDays=(n,from)=>{const d=from?new Date(from):new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()+n);return d};
const hash=s=>{let h=2166136261;for(const c of s){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0};
const rnd=(s,m)=>hash(s)%m;
function ageMonths(dob,at){const b=new Date(dob),a=at?new Date(at):new Date();let m=(a.getFullYear()-b.getFullYear())*12+a.getMonth()-b.getMonth();if(a.getDate()<b.getDate())m--;return Math.max(0,m)}
function ageText(m){if(m<24)return m+' month'+(m===1?'':'s');const y=Math.floor(m/12),r=m%12;return y+' yr'+(y>1?'s':'')+(r&&m<72?' '+r+' mo':'')}

/* ---------- timetable ---------- */
const LESSON_SLOTS={wk:[['09:15','B&T - 0-9'],['09:45','B&T - 9-18'],['10:15','B&T - 18-30'],['10:45','B&T - 30-36'],['11:15','B&T - 18-30'],['15:45','PS - Red'],['16:15','PS - Orange'],['16:45','J - Stage 1'],['17:15','J - Stage 2'],['17:45','J - Stage 3'],['18:15','J - Stage 4'],['18:45','J+ - Stage 7']],
 we:[['08:30','B&T - 0-9'],['09:00','B&T - 9-18'],['09:30','B&T - 18-30'],['10:00','B&T - 30-36'],['10:30','PS - Yellow'],['11:00','PS - Green'],['11:30','J - Stage 1'],['12:00','J - Stage 2'],['12:30','J - Stage 5'],['13:00','J+ - Stage 8']]};
const OTHER={open:{wk:[['11:00','Open swim','25m pool'],['13:00','Open swim','25m pool']],we:[['09:30','Open swim','25m pool'],['14:00','Open swim','25m pool']]},
 family:{wk:[['14:30','Family splash','One area, up to 8']],we:[['11:30','Family splash','One area, up to 8'],['15:00','Family splash','One area, up to 8']]},
 sensory:{wk:[['10:30','Pool sensory','Calm and quiet'],['15:30','Pool sensory','Calm and quiet']],we:[['08:30','Pool sensory','Calm and quiet']]},
 play:{wk:[['10:00','Little explorers play','Under 5s, drop in']],we:[['09:30','Little explorers play','Under 5s, drop in']]}};
function enrolledAges(c){ // seeded children already in class (months)
 const st=STAGE(c.stage);if(!st)return[];const n=c.seedTaken,a=[];
 let lo=st.min,hi=st.max;
 if(c.stage==='B&T - 18-30'){lo=18+rnd(c.id+'w',6);hi=lo+5}else if(st.g==='B&T'){hi=Math.min(st.max,lo+5)}
 for(let i=0;i<n;i++)a.push(lo+rnd(c.id+i,Math.max(1,hi-lo+1)));
 return a}
function build(date,venue){
 const d=new Date(date+'T12:00:00'),dow=d.getDay(),we=dow===0||dow===6,out=[],vi=VENUES.indexOf(venue);
 (we?LESSON_SLOTS.we:LESSON_SLOTS.wk).forEach(([t,sk],i)=>{
  if((hash(venue+dow+sk+t)%5)===0)return; // not every slot runs every day
  const id=['lesson',venue,date,t,sk].join('|'),st=STAGE(sk),cap=st.g==='B&T'?8:10;
  const seedTaken=Math.min(cap,Math.max(0,cap-1-rnd(id,5)+(rnd(id+'x',4)===0?1:0)));
  out.push({id,kind:'lesson',venue,date,time:t,stage:sk,title:st.n,sub:GROUPS[st.g]+' · '+venue,cap,seedTaken,teacher:TEACHERS[hash(id)%TEACHERS.length],price:PRICES.lesson})});
 ['open','family','sensory','play'].forEach(k=>{(OTHER[k][we?'we':'wk']).forEach(([t,ti,sub])=>{
  const id=[k,venue,date,t].join('|'),cap=CAP[k]*(k==='play'?1:1),seedTaken=Math.min(cap,rnd(id,Math.round(cap*.9)));
  out.push({id,kind:k,venue,date,time:t,title:ti,sub,cap,seedTaken,price:PRICES[k]})})});
 return out.sort((a,b)=>a.time<b.time?-1:1)}

/* ---------- storage ---------- */
let S;
function blank(){return{v:3,bookings:[],waits:[],enquiries:[],family:{parent:{},swimmers:[]},cancels:[],
 obs:[{id:'o1',date:'2026-08-18',teacher:'Paige Paterson',observer:'Theresa',time:'',venue:'Shiremoor',stage:'B&T - 0-9',focus:'Overall Lesson Flow',type:'Standard',r:{safety:4,plan:4,comms:4,prof:4,eng:4,enth:4,inc:4,blabt:4,aids:4,flow:4},saw:{},strengths:'',dev:'',follow:false,next:'2027-02-16',done:true,src:'tracker'},
 {id:'o2',date:'2026-08-18',teacher:'Paige Paterson',observer:'Theresa',time:'',venue:'Shiremoor',stage:'PS - Red',focus:'Overall Lesson Flow',type:'Standard',r:{safety:2,plan:3,comms:2,prof:3,eng:2,enth:3,inc:2,blabt:2,aids:2,flow:2},saw:{},strengths:'',dev:'',follow:true,next:'2026-09-29',done:true,src:'tracker'}],
 matrix:{},log:[],training:{},goals:{},moveUp:{},sow:{},examples:false}}
function load(){try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){}if(!S||S.v!==3)S=blank();if(!S.sow)S.sow={}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}window.dispatchEvent(new CustomEvent('pp-store'))}
load();window.addEventListener('storage',e=>{if(e.key===KEY){load();window.dispatchEvent(new CustomEvent('pp-store'))}});

/* ---------- availability ---------- */
function active(b){return b.status!=='cancelled'}
function sessions(kind,venue,date){
 return build(date,venue).filter(s=>!kind||s.kind===kind).map(s=>{
  const bs=S.bookings.filter(b=>active(b)&&b.sessionId===s.id);
  const used=bs.reduce((n,b)=>n+(s.kind==='family'?1:b.swimmers.length+(b.adults||0)),0);
  if(s.kind==='lesson')s.taken=s.seedTaken+bs.reduce((n,b)=>n+b.swimmers.length,0);else s.taken=s.seedTaken+used;
  s.left=Math.max(0,s.cap-s.taken);return s})}
function findSession(id){const p=id.split('|');return sessions(p[0],p[1],p[2]).find(s=>s.id===id)}
function stageOk(s,f){if(!s.stage)return false;return f.split(',').some(x=>x.startsWith('grp:')?STAGE(s.stage).g===x.slice(4):x===s.stage)}
function nextSessions(kind,venue,n,stage){const out=[];for(let i=0;i<21&&out.length<n;i++){const d=iso(addDays(i)),now=new Date();sessions(kind,venue,d).forEach(s=>{if(stage&&!stageOk(s,stage))return;if(i===0&&s.time<String(now.getHours()).padStart(2,'0')+':'+String(now.getMinutes()).padStart(2,'0'))return;if(out.length<n)out.push(s)})}return out}

/* ---------- age-gap rule (18-30 month classes) ---------- */
function ageGap(sess,newAges){
 if(!sess||sess.stage!=='B&T - 18-30')return null;
 const ages=enrolledAges(sess).concat(S.bookings.filter(b=>active(b)&&b.sessionId===sess.id).flatMap(b=>b.swimmers.map(x=>x.age)));
 const all=ages.concat(newAges),gap=Math.max(...all)-Math.min(...all);
 return gap>6?{gap,youngest:Math.min(...all),oldest:Math.max(...all)}:null}
function nextTermAges(sess){const when=new Date(TERM_START+'T12:00:00'),now=new Date();const add=(when.getFullYear()-now.getFullYear())*12+when.getMonth()-now.getMonth();
 return enrolledAges(sess).concat(S.bookings.filter(b=>active(b)&&b.sessionId===sess.id).flatMap(b=>b.swimmers.map(x=>x.age))).map(a=>a+add)}

/* ---------- bookings ---------- */
const ref=()=>'PP-'+Math.random().toString(36).slice(2,7).toUpperCase();
function create(o){ // o:{sessionId,swimmers:[{name,dob,age}],adults,parent}
 const s=findSession(o.sessionId);if(!s)return{error:'Session not found'};
 const need=s.kind==='family'?1:s.kind==='lesson'?o.swimmers.length:o.swimmers.length+(o.adults||0);
 if(s.left<need)return{error:'Not enough places left',session:s};
 const flags=[];if(s.kind==='lesson'){const g=ageGap(s,o.swimmers.map(x=>x.age));if(g)flags.push({t:'agegap',text:'Age gap would be '+g.gap+' months (youngest '+ageText(g.youngest)+', oldest '+ageText(g.oldest)+'). Office to check before the first lesson.'});
  o.swimmers.forEach(x=>{const st=STAGE(s.stage);if(st&&x.age<st.min-1)flags.push({t:'young',text:x.name+' is '+ageText(x.age)+', younger than the usual '+st.n+' range.'});if(st&&st.g==='B&T'&&x.age>st.max+1)flags.push({t:'old',text:x.name+' is '+ageText(x.age)+', older than the usual '+st.n+' range. Office to offer the right class.'})});
  if(S.moveUp[s.stage]&&s.stage==='B&T - 18-30'){}}
 const total=s.kind==='family'?s.price:s.kind==='lesson'?s.price*o.swimmers.length:s.price*(o.swimmers.length+(o.adults||0));
 const b={id:'b'+Date.now()+Math.random().toString(36).slice(2,5),ref:ref(),sessionId:s.id,kind:s.kind,venue:s.venue,date:s.date,time:s.time,title:s.title,stage:s.stage||'',swimmers:o.swimmers,adults:o.adults||0,parent:o.parent,total,status:flags.length?'check':'confirmed',flags,created:new Date().toISOString()};
 S.bookings.unshift(b);S.family.parent=o.parent;o.swimmers.forEach(x=>{if(!S.family.swimmers.find(y=>y.name===x.name&&y.dob===x.dob))S.family.swimmers.push({name:x.name,dob:x.dob})});save();return{booking:b}}
function cancel(id){const b=S.bookings.find(x=>x.id===id);if(!b)return;b.status='cancelled';S.cancels.unshift({ref:b.ref,sessionId:b.sessionId,at:new Date().toISOString()});save()}
function addWait(o){const w=Object.assign({id:'w'+Date.now(),at:new Date().toISOString(),status:'waiting'},o);S.waits.unshift(w);save();return w}
function addEnquiry(o){const e=Object.assign({id:'e'+Date.now(),at:new Date().toISOString(),status:'new'},o);S.enquiries.unshift(e);save();return e}
/* waiting list: a request matches when a class of the same stage has free places on the day/venue wanted */
function waitMatches(w){
 const out=[];for(let i=0;i<28;i++){const d=iso(addDays(i));VENUES.forEach(v=>{if(w.venue&&w.venue!=='Any'&&w.venue!==v)return;
  sessions(w.kind||'lesson',v,d).forEach(s=>{if(w.stage&&s.stage!==w.stage)return;if(s.left<1)return;
   const dow=new Date(d+'T12:00:00').getDay(),we=dow===0||dow===6;if(w.day==='weekend'&&!we)return;if(w.day==='weekday'&&we)return;
   if(s.id===w.sessionId)return;out.push(s)})})}
 return out.slice(0,3)}

/* ---------- staff data helpers ---------- */
function teacherObs(t){return S.obs.filter(o=>o.teacher===t).sort((a,b)=>a.date<b.date?1:-1)}
function avg(list){const v=list.filter(x=>x>0);return v.length?Math.round(v.reduce((a,b)=>a+b,0)/v.length*10)/10:null}
function overall(o){return avg(FOCUS.map(f=>+o.r[f[0]]||0))}
function teacherAvg(t,key){const os=teacherObs(t);return avg(os.map(o=>key?+o.r[key]||0:overall(o)||0))}
function openLogCount(){return S.log.filter(l=>l.kind==='concern'&&l.status!=='resolved').length}
function themes(){ // common development areas across observations + coordinator log
 const m={};S.obs.forEach(o=>FOCUS.forEach(([k,n])=>{const r=+o.r[k];if(r&&r<=2){(m[n]=m[n]||{n,teachers:new Set(),count:0});m[n].teachers.add(o.teacher);m[n].count++}}));
 S.log.filter(l=>l.kind==='concern'&&l.area).forEach(l=>{const n=l.area;(m[n]=m[n]||{n,teachers:new Set(),count:0});m[n].teachers.add(l.teacher);m[n].count++});
 return Object.values(m).map(x=>({n:x.n,teachers:[...x.teachers],count:x.count})).sort((a,b)=>b.teachers.length-a.teachers.length||b.count-a.count)}
function loadExamples(){if(S.examples)return;S.examples=true;const t=(n,x)=>Object.assign({id:'x'+n+Date.now(),example:true},x);
 S.log.unshift(t(1,{date:iso(addDays(-6)),venue:'Killingworth',coordinator:'Zoe',teacher:TEACHERS[3],kind:'concern',area:'Planning & Preparation',note:'EXAMPLE: lesson plan was not poolside at the start of the lesson.',support:'Talked through where plans are kept and why we have them poolside.',follow:'Check the plan is poolside at next shift',due:iso(addDays(2)),status:'open',outcome:''}),
  t(2,{date:iso(addDays(-4)),venue:'Shiremoor',coordinator:'Fiona',teacher:TEACHERS[7],kind:'positive',area:'Communication',note:'EXAMPLE: lovely clear instructions and brilliant praise. Worth sharing with newer teachers.',support:'Thanked in person.',follow:'Ask to mentor a new starter',due:iso(addDays(14)),status:'open',outcome:''}),
  t(3,{date:iso(addDays(-12)),venue:'Killingworth',coordinator:'Zoe',teacher:TEACHERS[11],kind:'concern',area:'Professionalism',note:'EXAMPLE: arrived with very little time to prepare.',support:'Agreed to arrive 15 minutes before first lesson.',follow:'Check arrival time over next three shifts',due:iso(addDays(-2)),status:'open',outcome:''}));
 S.obs.unshift(t(4,{date:iso(addDays(-9)),teacher:TEACHERS[3],observer:'Zoe',time:'16:15',venue:'Killingworth',stage:'J - Stage 2',focus:'Planning & Preparation',type:'Standard',r:{safety:3,plan:2,comms:3,prof:3,eng:3,enth:3,inc:2,blabt:3,aids:3,flow:3},saw:{plan:'EXAMPLE: plan followed loosely, timings unclear.'},strengths:'Good rapport with swimmers.',dev:'Timings and adapting tasks.',follow:true,next:iso(addDays(30)),done:true}));
 S.obs.unshift(t(5,{date:iso(addDays(-3)),teacher:TEACHERS[7],observer:'Fiona',time:'10:15',venue:'Shiremoor',stage:'B&T - 18-30',focus:'Overall Lesson Flow',type:'Standard',r:{safety:4,plan:3,comms:4,prof:4,eng:4,enth:4,inc:3,blabt:3,aids:4,flow:4},saw:{},strengths:'EXAMPLE: excellent warm tone and tempo.',dev:'',follow:false,next:iso(addDays(120)),done:true}));
 S.obs.unshift(t(6,{date:iso(addDays(-20)),teacher:TEACHERS[11],observer:'Amy',time:'17:15',venue:'Killingworth',stage:'J - Stage 3',focus:'Planning & Preparation',type:'Standard',r:{safety:3,plan:2,comms:3,prof:2,eng:3,enth:3,inc:3,blabt:3,aids:3,flow:3},saw:{},strengths:'',dev:'Preparation and planning.',follow:true,next:iso(addDays(10)),done:true}));
 S.matrix[TEACHERS[3]]={'B&T':3,'PS':2,'J':1};S.matrix[TEACHERS[7]]={'B&T':3,'PS':3,'J':3,'J+':2};S.matrix[TEACHERS[11]]={'J':2};
 save()}
function clearExamples(){S.log=S.log.filter(x=>!x.example);S.obs=S.obs.filter(x=>!x.example);S.examples=false;S.matrix={};save()}
function reset(){S=blank();save()}

window.PP={VENUES,ADDR,KINDS,STAGES,STAGE,GROUPS,TEACHERS,OBSERVERS,FOCUS,PRICES,TERM_START,iso,addDays,ageMonths,ageText,sessions,findSession,nextSessions,ageGap,nextTermAges,enrolledAges,create,cancel,addWait,addEnquiry,waitMatches,
 data:()=>S,save,reset,loadExamples,clearExamples,teacherObs,teacherAvg,overall,avg,openLogCount,themes,IMG,
 /* stage suggestion from age in months */
 stagesFor(m){if(m<9)return['B&T - 0-9'];if(m<18)return['B&T - 9-18'];if(m<30)return['B&T - 18-30'];if(m<36)return['B&T - 30-36'];if(m<48)return STAGES.filter(s=>s.g==='PS').map(s=>s.k);return STAGES.filter(s=>['J'].includes(s.g)).map(s=>s.k)}};
})();

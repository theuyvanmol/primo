/* PaddlePod simplicity pass: plain-English menu, everyday items first, first-visit tour, help. */
(function(){
const E=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const U=S.ui={more:false,tour:null};
/* plain English names */
const NAMES={dash:'Home',timetable:'Timetable',planner:'Plan classes',inbox:'Enquiries',cust:'Customers',email:'Emails',sms:'Texts',mkt:'Offers and campaigns',pay:'Payments',books:'Accounts',tasks:'Tasks and notes',staff:'Rota and holidays',people:'Staff details',cover:'Cover',cafe:'Cafe and tills',progress:'Certificates',movers:'Moving up',skillsrep:'Skills check',reports:'Reports',costs:'Cost savings',log:'History',brand:'Website content',settings:'Settings',setup:'Team and access'};
['super','admin'].forEach(r=>NAV[r].forEach(n=>{if(NAMES[n[0]])n[1]=NAMES[n[0]]}));
/* the everyday items; everything else lives under More */
const EVERY={super:['dash','timetable','cust','inbox','waitlist','cover','pay','tasks'],admin:['dash','timetable','cust','inbox','waitlist','cover','tasks']};
TABS.admin=['dash','timetable','cust','inbox'];
const grouped=r=>{const e=EVERY[r]||[];const nv=NAV[r];return [e.map(id=>nv.find(n=>n[0]===id)).filter(Boolean),nv.filter(n=>!e.includes(n[0]))]};
const btn=(n,sz)=>{const c=n[3]?n[3]():0;return `<button class="${n[0]===S.view?'on':''}" data-a="go" data-v="${n[0]}">${ico(n[2],sz)}<span>${n[1]}</span>${c?`<span class="cnt">${c}</span>`:''}</button>`};
/* phone: All sections sheet, in two groups */
ACT.more=function(){const r=S.role,g=grouped(r);
  if(!g[0].length){modal('All sections',`<div class="more">${NAV[r].map(n=>btn(n,24)).join('')}</div>`);return}
  modal('All sections',`<div class="more-h">Every day</div><div class="more">${g[0].map(n=>btn(n,24)).join('')}</div><div class="more-h">Less often</div><div class="more">${g[1].map(n=>btn(n,24)).join('')}</div><div class="hrow" style="margin-top:14px"><button class="btn ghost" data-a="tourOpen">${ico('info',16)} How does this work?</button></div>`)};
/* desktop sidebar: every-day items, then a More fold */
const post=()=>{const sd=document.getElementById('side');if(!sd)return;sd.querySelectorAll('.sb-g,.sb-t,.sb-more,.sb-help').forEach(x=>x.remove());
  const g=grouped(S.role);if(g[0].length){const by={};sd.querySelectorAll('button[data-v]').forEach(b=>by[b.dataset.v]=b);
    const inMore=g[1].some(n=>n[0]===S.view),open=U.more||inMore,anchor=document.createElement('div');sd.appendChild(anchor);
    g[0].forEach(n=>{if(by[n[0]])sd.insertBefore(by[n[0]],anchor)});
    const t=document.createElement('button');t.className='sb-t';t.dataset.a='sbMore';t.setAttribute('aria-expanded',open?'true':'false');t.innerHTML=`<span>${open?'Show less':'More'}</span><i class="ch ${open?'up':''}"></i>`;sd.insertBefore(t,anchor);
    const w=document.createElement('div');w.className='sb-more';w.hidden=!open;g[1].forEach(n=>{if(by[n[0]])w.appendChild(by[n[0]])});sd.insertBefore(w,anchor);anchor.remove()}
  const h=document.createElement('button');h.className='sb-help';h.dataset.a='tourOpen';h.innerHTML=`${ico('info',18)}<span>How does this work?</span>`;sd.appendChild(h)};
const _r=render;render=function(sc){_r(sc);post();tourAuto()};
ACT.sbMore=function(){U.more=!U.more;render()};
/* first-visit tour */
const TOUR={
 super:[['Start at Home','Home shows what needs you today: payments to chase, classes without a teacher and requests to approve. Press any card to deal with it.'],['The menu is short on purpose','The everyday jobs are at the top. Everything else is under More. Press the Help button at the bottom any time to see this again.'],['Moving classes around is safe','Open Timetable, press Sandbox, then drag classes where you want them. Nothing changes for parents until you press Publish.']],
 admin:[['Start at Home','Home shows what needs you today. Press any card to deal with it.'],['The menu is short on purpose','The everyday jobs are at the top. Everything else is under More. Press the Help button at the bottom any time.'],['Moving classes around is safe','Open Timetable, press Sandbox, then drag classes where you want them. Nothing changes until you press Publish.']],
 teacher:[['Today shows your classes','Press a class to open its register.'],['Taking the register','Press Here or Absent next to each swimmer, then Save. Each swimmer\'s stage is shown next to their name.'],['Ticking off skills','Press Skills next to a swimmer. Parents see it straight away.']],
 parent:[['Home shows what is next','Your next lessons, your swimmers\' progress and anything that needs you.'],['Cannot make a lesson?','Press Report an absence. Baby, toddler and pre-school swimmers can book a catch-up straight away.'],['Need anything else?','Press Messages to talk to the team. We reply within one working day.']]};
const seen=r=>{try{return sessionStorage.getItem('pp-tour-'+r)}catch(e){return U['s'+r]}};
const mark=r=>{try{sessionStorage.setItem('pp-tour-'+r,'1')}catch(e){}U['s'+r]=1};
function tourShow(){const t=TOUR[S.role]||TOUR.parent,i=U.tour,s=t[i];
  modal(s[0],`<div class="wz"><div class="wz-d">${t.map((_,k)=>`<i class="${k<=i?'on':''}"></i>`).join('')}</div><p style="font-size:17px;line-height:1.55">${E(s[1])}</p></div>`,
  `${i<t.length-1?`<button class="btn navy" data-a="tourNext">Next</button>`:`<button class="btn navy" data-a="tourEnd">Got it</button>`}${i>0?`<button class="btn ghost" data-a="tourBack">Back</button>`:`<button class="btn ghost" data-a="tourEnd">Skip</button>`}`)}
Object.assign(ACT,{tourOpen(){U.tour=0;tourShow()},tourNext(){U.tour++;tourShow()},tourBack(){U.tour--;tourShow()},tourEnd(){U.tour=null;mark(S.role);close()}});
let guard=0;
function tourAuto(){if(S.view==='login'||seen(S.role)||U.tour!=null||guard)return;guard=1;setTimeout(()=>{guard=0;if(!seen(S.role)&&U.tour==null&&!document.querySelector('#modal .modal')){U.tour=0;tourShow()}},600)}
tourAuto();
const h=window.__h0||'';if(h){const p=h.slice(1).split('-');if(VIEWS[p[0]]&&VIEWS[p[0]][p[1]]){S.role=p[0];S.view=p[1]}}
render();
})();

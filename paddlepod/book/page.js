(function(){
const R=matchMedia('(prefers-reduced-motion:reduce)').matches;
const bb=document.querySelector('.bubbles');
for(let i=0;i<22;i++){const e=document.createElement('i'),s=8+Math.random()*34;e.style.cssText=`left:${Math.random()*100}%;width:${s}px;height:${s}px;animation-duration:${9+Math.random()*12}s;animation-delay:${-Math.random()*14}s;--dx:${(Math.random()*80-40)}px`;bb.appendChild(e)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-book]');if(!b)return;const k=b.dataset.book;window.PPBook.open(k?{kind:k,venue:b.dataset.v||'Killingworth'}:undefined)});
document.getElementById('helpbtn').onclick=()=>{PPBook.open({kind:'lesson'});setTimeout(()=>{const h=document.querySelector('#bk [data-help]');h&&h.click()},60)};
document.getElementById('enq').onsubmit=e=>{e.preventDefault();e.target.querySelector('.thx').hidden=false;e.target.querySelector('button').disabled=true};

// decorative floating shapes
(function(){
const star=c=>`<svg viewBox="0 0 40 40"><path d="M20 2l5 13 14 1-11 9 4 14-12-8-12 8 4-14L1 16l14-1z" fill="${c}"/></svg>`;
const ring=c=>`<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="15" fill="none" stroke="${c}" stroke-width="5"/></svg>`;
const dot=c=>`<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="18" fill="${c}"/></svg>`;
const sq=c=>`<svg viewBox="0 0 60 20"><path d="M2 10q7-10 14 0t14 0 14 0 14 0" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/></svg>`;
const fish=c=>`<svg viewBox="0 0 80 40"><path d="M4 20c14-22 40-22 54 0-14 22-40 22-54 0zM58 20l18-14v28z" fill="${c}"/><circle cx="20" cy="17" r="3" fill="#fff"/></svg>`;
const set={cardsec:[[star,'#fee003',6,12,44,.3,40],[ring,'#03bedb',90,8,60,-.2,-30],[dot,'#ff7a59',3,70,26,.22,0],[sq,'#7b61ff',88,60,90,.18,20],[fish,'#309985',80,85,100,-.28,-10],[star,'#ff7a59',45,4,30,.35,60]],
 easy:[[star,'#fee003',8,22,50,.3,30],[ring,'#ffffff',92,18,64,-.25,0],[dot,'#03bedb',5,78,34,.2,0],[fish,'#fee003',86,72,110,-.3,-8],[sq,'#ffffff',45,92,100,.2,0]],
 two:[[ring,'#ffffff',4,20,70,.25,0],[star,'#ff7a59',94,14,48,-.3,25],[dot,'#7b61ff',90,80,30,.22,0],[sq,'#00223a',8,86,90,-.2,0]],
 stuck:[[star,'#fee003',6,18,40,.28,20],[ring,'#03bedb',48,6,56,-.2,0],[dot,'#ff7a59',94,88,36,.25,0],[fish,'#309985',4,78,100,.3,6],[star,'#b79cff',92,28,34,-.25,-30]]};
for(const k in set){const d=document.querySelector('.'+k+' .deco');if(!d)continue;set[k].forEach(a=>{const e=document.createElement('div');e.dataset.speed=a[5];e.dataset.rot=a[6];e.style.cssText=`left:${a[2]}%;top:${a[3]}%;width:${a[4]}px;opacity:.9`;e.className=a[2]>20&&a[2]<80?'hideM':'';e.innerHTML=a[0](a[1]);d.appendChild(e)})}
})();
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.15});
document.querySelectorAll('.rv').forEach(e=>io.observe(e));
const sp=[...document.querySelectorAll('[data-speed]')];
let tk=0,mx=0;addEventListener('pointermove',e=>{mx=(e.clientX/innerWidth-.5);if(!tk)tk=requestAnimationFrame(frame)},{passive:true});function frame(){tk=0;const vh=innerHeight,y=scrollY;
 if(!R)sp.forEach(e=>{const r=e.parentElement.getBoundingClientRect();if(r.bottom<-200||r.top>vh+200)return;const c=(r.top+r.height/2-vh/2),sd=+e.dataset.speed;const rt=e.dataset.rot?` rotate(${(c*(+e.dataset.rot)/600).toFixed(1)}deg)`:'';e.style.transform=`translate3d(${mx*(+e.dataset.mx||0)}px,${(-c*sd).toFixed(1)}px,0)${rt}`});
 document.querySelector('.h').classList.toggle('solid',true)}
addEventListener('scroll',()=>{if(!tk)tk=requestAnimationFrame(frame)},{passive:true});addEventListener('resize',frame);frame();
})();

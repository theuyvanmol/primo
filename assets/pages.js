(()=>{
const nav=document.querySelector('header.nav'),menuBtn=document.querySelector('.menu-btn,.nav-menu-toggle'),menu=document.getElementById('menu')||document.getElementById('primaryNav');
function closeMenu(){if(!menu||!menuBtn)return;menu.classList.remove('open');menuBtn.setAttribute('aria-expanded','false');document.body.style.overflow=''}
function setMenu(open){if(!menu||!menuBtn)return;menu.classList.toggle('open',open);menuBtn.setAttribute('aria-expanded',String(open));document.body.style.overflow=open?'hidden':''}
menuBtn?.addEventListener('click',()=>setMenu(menuBtn.getAttribute('aria-expanded')!=='true'));
menu?.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
document.addEventListener('pointerdown',e=>{if(menu?.classList.contains('open')&&!menu.contains(e.target)&&!menuBtn.contains(e.target))closeMenu()});
let raf=0;function paint(){raf=0;const y=scrollY,max=document.documentElement.scrollHeight-innerHeight;document.documentElement.style.setProperty('--read-progress',max>0?Math.min(1,y/max):0);nav?.classList.toggle('nav-scrolled',y>35)}
addEventListener('scroll',()=>{if(!raf)raf=requestAnimationFrame(paint)},{passive:true});paint();
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
if(!reduced.matches&&'IntersectionObserver'in window){document.documentElement.classList.add('page-motion');const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.08});document.querySelectorAll('.page-reveal').forEach(e=>observer.observe(e))}
const filter=document.querySelector('.hub-filter:not(.work-filter):not(.work-service-filter)');
if(filter){filter.hidden=false;filter.addEventListener('click',e=>{const b=e.target.closest('[data-hub-filter]');if(!b)return;filter.querySelectorAll('button').forEach(button=>button.setAttribute('aria-pressed',String(button===b)));document.querySelectorAll('[data-topic]').forEach(card=>{card.hidden=b.dataset.hubFilter!=='all'&&card.dataset.topic!==b.dataset.hubFilter});const status=document.getElementById('hubResults');if(status)status.textContent=document.querySelectorAll('[data-topic]:not([hidden])').length+' articles shown'})}
const form=document.getElementById('pageContactForm');
if(form){const st=document.getElementById('contactFormStatus'),btn=form.querySelector('button[type=submit]'),key=form.dataset.sitekey;let wid=null;const say=(t,bad)=>{st.textContent=t;st.style.cssText=bad?'color:#ffb4a3;font-size:15px;font-weight:600':'color:#bfe8c6;font-size:15px;font-weight:600';try{st.scrollIntoView({block:'center',behavior:'smooth'})}catch(e){}};
window.__rcLoad=()=>{if(window.grecaptcha&&grecaptcha.render&&wid===null)wid=grecaptcha.render('contactCaptcha',{sitekey:key,theme:'dark'})};
if(key){const sc=document.createElement('script');sc.src='https://www.google.com/recaptcha/api.js?onload=__rcLoad&render=explicit';sc.async=true;sc.defer=true;document.head.appendChild(sc)}
form.addEventListener('submit',async e=>{e.preventDefault();if(!key){say('The form is not live yet. Please email theuy.vanmol@primo-mc.com.',1);return}const d=new FormData(form),name=(d.get('name')||'').trim(),email=(d.get('email')||'').trim(),msg=(d.get('message')||'').trim();
 if(!name||!/^\S+@\S+\.\S+$/.test(email)||msg.length<10){say('Please add your name, a valid email and a short message (at least 10 characters).',1);return}
 const tok=window.grecaptcha&&wid!==null?grecaptcha.getResponse(wid):'';if(!tok){say('Please tick "I\'m not a robot" before sending.',1);return}
 btn.disabled=true;say('Sending\u2026');
 try{const r=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name,email,company:d.get('company')||'',service:d.get('service')||'',message:msg,marketing:d.get('marketing')==='yes',website:d.get('website')||'',recaptcha:tok})});const j=await r.json().catch(()=>({}));
  if(r.ok&&j.ok){form.reset();if(wid!==null)grecaptcha.reset(wid);say('Thank you. Your message has been sent and we will reply to your email shortly.');btn.textContent='Sent \u2713';return}
  if(wid!==null)grecaptcha.reset(wid);
  say(j.error==='captcha_failed'?'The robot check did not pass. Please try again.':j.error==='rate_limited'?'Too many attempts. Please wait a few minutes and try again.':j.error==='invalid'?'Please check your details and try again.':'Sorry, the form is unavailable right now. Please email theuy.vanmol@primo-mc.com instead.',1)}
 catch(err){say('Network problem. Please try again, or email theuy.vanmol@primo-mc.com.',1)}
 btn.disabled=false})}
const workFilter=document.querySelector('.work-filter'),serviceFilter=document.querySelector('.work-service-filter');
if(workFilter){
 workFilter.hidden=false;if(serviceFilter)serviceFilter.hidden=false;
 const cards=[...document.querySelectorAll('[data-work-card]')],search=document.getElementById('workSearch'),status=document.getElementById('workResults'),more=document.getElementById('workLoadMore');
 const BATCH=15;let shown=BATCH;
 const apply=()=>{
  const q=(search&&search.value||'').trim().toLowerCase();
  const sectorBtn=workFilter.querySelector('[aria-pressed=true]');
  const serviceBtn=serviceFilter&&serviceFilter.querySelector('[aria-pressed=true]');
  const sector=sectorBtn?sectorBtn.dataset.workFilter:'all';
  const service=serviceBtn?serviceBtn.dataset.workService:'all';
  const matched=[];
  cards.forEach(card=>{
   const cats=(card.dataset.cats||'').split('|');
   const hay=((card.dataset.search||'')+' '+(card.dataset.name||'')+' '+(card.dataset.sector||'')).toLowerCase();
   const matchSector=sector==='all'||card.dataset.sector===sector;
   const matchService=service==='all'||(service==='visual'?card.dataset.kind==='visual':service==='seo'?card.dataset.seo==='1':cats.includes(service));
   const matchSearch=!q||hay.includes(q);
   const ok=matchSector&&matchService&&matchSearch;
   card.dataset.match=ok?'1':'0';
   if(ok)matched.push(card);
  });
  cards.forEach(card=>{card.hidden=true});
  matched.slice(0,shown).forEach(card=>{card.hidden=false});
  if(status)status.textContent=Math.min(shown,matched.length)+' of '+matched.length+' UK projects shown';
  if(more){more.hidden=shown>=matched.length;more.textContent=shown>=matched.length?'All matching projects shown':'Load more projects'}
 };
 workFilter.addEventListener('click',e=>{const b=e.target.closest('[data-work-filter]');if(!b)return;workFilter.querySelectorAll('button').forEach(button=>button.setAttribute('aria-pressed',String(button===b)));shown=BATCH;apply()});
 serviceFilter?.addEventListener('click',e=>{const b=e.target.closest('[data-work-service]');if(!b)return;serviceFilter.querySelectorAll('button').forEach(button=>button.setAttribute('aria-pressed',String(button===b)));shown=BATCH;apply()});
 search?.addEventListener('input',()=>{shown=BATCH;apply()});
 more?.addEventListener('click',()=>{shown+=BATCH;apply()});
 apply();
}
})();

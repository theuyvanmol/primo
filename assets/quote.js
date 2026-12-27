(function(){
var root=document.getElementById('qf');if(!root)return;
var form=root.querySelector('#qfForm'),steps=[].slice.call(form.querySelectorAll('.qf-step')),cur=1,total=4,cur_c='GBP',t0=Date.now();
var $=function(s,r){return (r||root).querySelector(s)},$$=function(s,r){return [].slice.call((r||root).querySelectorAll(s))};
var nextB=$('#qfNext'),backB=$('#qfBack'),err=$('#qfError');
function vals(n){return $$('input[name="'+n+'"]:checked',form).map(function(i){return i.value})}
function svc(){return $$('input[name="service"]:checked',form).map(function(i){return{slug:i.value,label:i.getAttribute('data-label')}})}
function budgetLabel(){var c=$('.qf-budget[data-cur="'+cur_c+'"]');var i=c&&c.querySelector('input:checked');return i?i.nextElementSibling.textContent:''}
function show(n){cur=n;steps.forEach(function(s,i){var on=i+1===n;s.hidden=!on;s.classList.toggle('on',on)});
 $('#qfStepLabel').textContent='Step '+n+' of '+total;$('#qfBar').style.width=(n/total*100)+'%';
 $$('#qfSteps li').forEach(function(li,i){li.classList.toggle('on',i+1===n);li.classList.toggle('done',i+1<n)});
 backB.hidden=n===1;nextB.textContent=n===total?'Send my enquiry':'Continue →';err.textContent='';
 var h=steps[n-1].querySelector('h2');if(h){h.setAttribute('tabindex','-1');var r=root.getBoundingClientRect();if(r.top<0)root.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});h.focus({preventScroll:true})}}
function follow(){var sel=svc().map(function(s){return s.slug});$$('.qf-follow').forEach(function(f){f.hidden=sel.indexOf(f.getAttribute('data-for'))<0})}
function summary(){var l=$('#qfSumList'),s=svc();l.innerHTML='';
 if(!s.length){l.innerHTML='<li class="qf-empty">Nothing selected yet.</li>'}else s.forEach(function(x){var li=document.createElement('li');li.textContent=x.label;l.appendChild(li)});
 var m=$('#qfSumMeta'),rows=[['Business',vals('business_type')[0]],['Markets',vals('markets').join(', ')],['Budget',budgetLabel()],['Start',vals('timeline')[0]]].filter(function(r){return r[1]});
 m.innerHTML='';rows.forEach(function(r){var dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=r[0];dd.textContent=r[1];m.appendChild(dt);m.appendChild(dd)})}
form.addEventListener('change',function(){follow();summary()});
$$('.qf-cur button').forEach(function(b){b.addEventListener('click',function(){cur_c=b.getAttribute('data-cur');$$('.qf-cur button').forEach(function(x){x.classList.toggle('on',x===b)});$$('.qf-budget').forEach(function(c){c.hidden=c.getAttribute('data-cur')!==cur_c});summary()})});
try{var q=new URLSearchParams(location.search).get('service');if(q){q.split(',').forEach(function(v){var i=form.querySelector('input[name="service"][value="'+v.replace(/[^a-z-]/g,'')+'"]');if(i)i.checked=true})}}catch(e){}
try{var utm=new URLSearchParams(location.search);['utm_source','utm_medium','utm_campaign','utm_content','utm_term'].forEach(function(k){var el=form.elements[k];if(el)el.value=(utm.get(k)||'').slice(0,120)})}catch(e){}
follow();summary();
function emailOK(v){return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)}
function validate(n){
 if(n===1&&!svc().length)return 'Please choose at least one service so we know where to start.';
 if(n===2){if(!vals('business_type').length)return 'Please tell us what kind of business it is.';if(!vals('markets').length)return 'Please choose at least one market.'}
 if(n===3&&!$('.qf-budget[data-cur="'+cur_c+'"] input:checked')&&true)return 'Please pick an approximate budget. “Not sure yet” is fine.';
 if(n===3&&!vals('timeline').length)return 'Please tell us when you would like to start.';
 if(n===4){var f=form.elements;if(!f.name.value.trim())return 'Please enter your name.';if(!f.business.value.trim())return 'Please enter your business name.';if(!emailOK(f.email.value.trim()))return 'Please enter a valid email address.';var d=f.phone.value.replace(/\D/g,'');if(d.length<7||d.length>15)return 'Please enter a phone number including the country code.';if(!vals('via').length)return 'Please choose how we should reach you.'}
 return ''}
function payload(){var f=form.elements,fu={};svc().forEach(function(s){var a=vals('f_'+s.slug);if(a.length)fu[s.slug]=a[0]});
 var b=$('.qf-budget[data-cur="'+cur_c+'"] input:checked');
 return{services:svc().map(function(s){return s.slug}),followups:fu,business_type:vals('business_type')[0],markets:vals('markets'),stage:vals('stage')[0]||'',currency:cur_c,budget:b?+b.value:-1,timeline:vals('timeline')[0],url:f.url.value.trim(),notes:f.notes.value.trim(),
  name:f.name.value.trim(),business:f.business.value.trim(),email:f.email.value.trim(),phone:f.phone.value.trim(),via:vals('via')[0],marketing:f.marketing.checked,hp:f.hp.value,elapsed:Date.now()-t0,page:location.pathname,
  utm_source:(f.utm_source&&f.utm_source.value)||'',utm_medium:(f.utm_medium&&f.utm_medium.value)||'',utm_campaign:(f.utm_campaign&&f.utm_campaign.value)||'',utm_content:(f.utm_content&&f.utm_content.value)||'',utm_term:(f.utm_term&&f.utm_term.value)||''}}
async function submit(){nextB.disabled=true;var o=nextB.textContent;nextB.textContent='Sending…';err.textContent='';var p=payload();
 try{var r=await fetch(root.getAttribute('data-endpoint'),{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(p)});var j={};try{j=await r.json()}catch(e){}
  if(r.ok&&j.ok){done(p);return}
  if(r.status===503||j.error==='not_configured'){err.innerHTML='Our form is not switched on yet. Please email us at <a href="mailto:'+root.getAttribute('data-fallback')+'">'+root.getAttribute('data-fallback')+'</a> and mention your selection.'}
  else if(r.status===429){err.textContent='That was a few too many tries. Please wait a few minutes and try again.'}
  else err.textContent='Something went wrong sending your enquiry. Please try again, or email us directly.'
 }catch(e){err.textContent='We could not reach the server. Please check your connection and try again.'}
 nextB.disabled=false;nextB.textContent=o}
function done(p){form.hidden=true;$('.qf-progress').hidden=true;var d=$('#qfDone');d.hidden=false;$('#qfDoneName').textContent=p.name.split(' ')[0];$('#qfDoneMail').textContent=p.email;
 var l=$('#qfDoneList');l.innerHTML='';svc().forEach(function(s){var li=document.createElement('li');li.textContent=s.label;l.appendChild(li)});d.focus();root.scrollIntoView({block:'start'})}
nextB.addEventListener('click',function(){var m=validate(cur);if(m){err.textContent=m;return}if(cur<total){show(cur+1);summary()}else submit()});
backB.addEventListener('click',function(){if(cur>1)show(cur-1)});
form.addEventListener('keydown',function(e){if(e.key==='Enter'&&e.target.tagName==='INPUT'&&e.target.type!=='checkbox'&&e.target.type!=='radio'){e.preventDefault();nextB.click()}});
})();

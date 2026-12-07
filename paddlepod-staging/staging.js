/* PaddlePod staging: booking system switch + integration (replaces the original staging.js) */
(function(){
const MODE=()=>{try{return localStorage.getItem('pp.mode')==='orig'?'orig':'new'}catch(e){return'new'}};
const path=location.pathname;
document.querySelectorAll('.uicore-toggle').forEach(b=>b.addEventListener('click',()=>{const m=document.querySelector('.uicore-mobile-menu-overflow');if(m)m.classList.toggle('staging-open');}));
const isBookLink=a=>/book a|book now|book an|book pool|book your|book your first|find a swimming class|book session|gift voucher/i.test(a.textContent)||/\/book\/?$/.test(a.getAttribute('href')||'');
function ctx(a){const t=(a.textContent||'').toLowerCase().trim();const o={};
 if(/\/play\//.test(path))o.kind='play';
 if(/class|lesson|find a swimming/.test(t)||/learn-swim|nemo-swimming-journey/.test(path))o.kind='lesson';
 if(/session|open swim|family|sensory|voucher/.test(t))o.kind=/sensory/.test(t)?'sensory':/family/.test(t)?'family':'open';
 const m=path.match(/nemo-swimming-journey\/(baby|toddler|preschool|junior)/);if(m){o.kind='lesson';o.grp={baby:'B&T',toddler:'B&T',preschool:'PS',junior:'J'}[m[1]]}
 return o}
/* load the booking engine */
const load=(src,type)=>new Promise(r=>{let e;if(type==='css'){e=document.createElement('link');e.rel='stylesheet';e.href=src}else{e=document.createElement('script');e.src=src}e.onload=e.onerror=r;document.head.appendChild(e)});
load('/pp/book.css','css');
load('/pp/store.js').then(()=>load('/pp/book.js')).then(init);
function init(){
 const mode=MODE();
 /* links */
 document.querySelectorAll('a').forEach(a=>{if(isBookLink(a)&&!/#|\/staff|customer-zone/.test(a.getAttribute('href')||'x')||/\/book\/?$/.test(a.getAttribute('href')||'')){a.setAttribute('href',mode==='orig'?'/book/original/':'/book/');a.removeAttribute('target')}});
 if(mode==='new'){document.addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;const h=a.getAttribute('href')||'';if(/^\/book\/?$/.test(h)&&!a.closest('#bk')){e.preventDefault();e.stopPropagation();PPBook.open(ctx(a))}},true)}
 /* switch */
 const sw=document.createElement('div');sw.id='ppsw';sw.innerHTML='<span>Booking</span><button data-m="new" class="'+(mode==='new'?'on':'')+'">New system</button><button data-m="orig" class="'+(mode==='orig'?'on':'')+'">Original</button><a href="/staff/">Staff area</a>';
 sw.onclick=e=>{const b=e.target.closest('button');if(!b)return;try{localStorage.setItem('pp.mode',b.dataset.m)}catch(x){}location.reload()};document.body.appendChild(sw);
 if(mode!=='new')return;
 /* page blocks */
 const foot=document.getElementById('uicore-tb-footer')||document.querySelector('footer');
 const add=(o,cls)=>{if(!foot)return;const h=document.createElement('section');h.className='ppw';foot.parentNode.insertBefore(h,foot);PPBook.widget(h,o);return h};
 const L={kind:'lesson',eyebrow:'BOOK A CLASS',title:'Next lesson places',sub:'Live places across both venues. Pick one and you are booked in two minutes.'};
 const W={kind:'open',eyebrow:'PAY AS YOU GO',title:'Fancy a splash today?',sub:'Open swims from £3.75 per person. No booking fee.'};
 const P={kind:'play',eyebrow:'PLAY AND SENSORY',title:'Play areas and calm pool sensory',sub:'Play areas are drop-in. Pool sensory sessions can be booked here.',count:3};
 const pg=path.replace(/\/$/,'')||'/';
 if(pg==='/')add(L)&&add(W);
 else if(pg==='/swim')add(W)&&add(L);
 else if(pg==='/learn-swim'||pg==='/nemo-swimming-journey')add(L);
 else if(/baby-swimming/.test(pg))add(Object.assign({},L,{title:'Next baby class places',stage:'B&T - 0-9,B&T - 9-18',grp:'B&T'}));
 else if(/toddler-swimming/.test(pg))add(Object.assign({},L,{title:'Next toddler class places',stage:'B&T - 18-30,B&T - 30-36',grp:'B&T'}));
 else if(/preschool-swimming/.test(pg))add(Object.assign({},L,{title:'Next pre-school class places',stage:'grp:PS',grp:'PS'}));
 else if(/junior-swimming/.test(pg))add(Object.assign({},L,{title:'Next junior class places',stage:'grp:J',grp:'J'}));
 else if(/^\/play/.test(pg)){add(Object.assign({},P,{kind:'sensory',title:'Pool sensory sessions',eyebrow:'BOOK ONLINE'}))}
 else if(pg==='/venues'){PP.VENUES.forEach(v=>add(Object.assign({},L,{venue:v,title:v+': next lesson places',count:3})))}
 else if(pg==='/customer-zone'){const h=document.createElement('section');h.className='ppw';foot.parentNode.insertBefore(h,foot);myBookings(h)}
 /* forms: save enquiries so the team sees them in the staff area */
 document.addEventListener('submit',e=>{e.preventDefault();const f=e.target;const d={};new FormData(f).forEach((v,k)=>{if(!/nonce|_wp|__fluent|http_referer/.test(k))d[k]=v});
  const em=Object.entries(d).find(([k])=>/email/i.test(k));if(em&&!/@/.test(em[1])){alert('Please add a valid email address.');return}
  const nm=[d['names[first_name]'],d['names[last_name]']].filter(Boolean).join(' ');const lg=f.querySelector('legend');
  PP.addEnquiry({form:lg?lg.textContent.trim():'Website form',name:nm,email:em?em[1]:'',fields:d});
  const ok=document.createElement('div');ok.style.cssText='background:#e3f5ef;color:#1c6b5a;padding:18px;border-radius:14px;font-weight:600';ok.textContent='Thank you. We have your message. (Test mode: the team can see it in the staff area.)';f.replaceWith(ok)},true);
}
/* customer zone: my bookings */
function myBookings(h){
 const draw=()=>{const D=PP.data(),bs=D.bookings,ws=D.waits;const row=b=>`<div class="ppw-c" style="margin-bottom:10px;${b.status==='cancelled'?'opacity:.55':''}"><span class="d">${b.ref} · ${b.status==='check'?'Being checked by the team':b.status}</span><b>${b.title}</b><small>${b.venue} · ${new Date(b.date+'T12:00:00').toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long'})} at ${b.time} · ${b.swimmers.map(x=>x.name).join(', ')||'Family'}</small>${b.status==='cancelled'?'':`<div style="display:flex;gap:8px;flex-wrap:wrap">${b.kind==='lesson'?`<button data-mv="${b.id}">Move to another day or venue</button>`:''}<button data-cx="${b.id}" style="background:#fde4e4">Cancel</button></div>`}</div>`;
  h.innerHTML=`<div class="ppw-in"><div class="e">CUSTOMER ZONE</div><h2>My bookings</h2><p class="s">Everything you have booked on this device. Move or cancel in one tap.</p>${bs.length?bs.map(row).join(''):'<p>No bookings yet.</p>'}${ws.length?`<h2 style="font-size:22px;margin-top:18px">Waiting and move list</h2>${ws.map(w=>`<div class="ppw-c" style="margin-bottom:10px"><span class="d">${w.type==='move'?'Move request':'Waiting list'}</span><b>${w.title||''}</b><small>${w.venue||'Either venue'} · ${w.day||'any day'}</small></div>`).join('')}`:''}<div class="ppw-more"><button class="y" id="nb">Book something new</button></div></div>`;
  h.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.id==='nb')PPBook.open();if(b.dataset.cx&&confirm('Cancel this booking?')){PP.cancel(b.dataset.cx);draw()}if(b.dataset.mv)PPBook.open({mode:'move',bookingId:b.dataset.mv})}};
 draw();window.addEventListener('pp-store',draw)}
})();

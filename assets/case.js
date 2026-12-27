(function(){
var d=document,els=[].slice.call(d.querySelectorAll('.cs-r'));
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
var box=d.createElement('div');box.className='cs-lightbox';box.hidden=true;box.innerHTML='<button type="button" class="cs-lightbox-close" aria-label="Close preview">Close</button><img alt="">';d.body.appendChild(box);
function closeBox(){box.hidden=true;d.body.style.overflow=''}
box.addEventListener('click',function(e){if(e.target===box||e.target.classList.contains('cs-lightbox-close'))closeBox()});
d.addEventListener('keydown',function(e){if(e.key==='Escape')closeBox()});
d.addEventListener('click',function(e){var b=e.target.closest('[data-zoom]');if(!b)return;var img=box.querySelector('img');img.src=b.getAttribute('data-zoom');img.alt=(b.querySelector('img')||{}).alt||'Project preview';box.hidden=false;d.body.style.overflow='hidden'});
if(!('IntersectionObserver' in window)||reduce){els.forEach(function(e){e.classList.add('in')});return}
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px',threshold:.08});
els.forEach(function(e){io.observe(e)});
var ms=[].slice.call(d.querySelectorAll('.cs-m')),t=false;
function tick(){t=false;var h=innerHeight;ms.forEach(function(m){var r=m.getBoundingClientRect();if(r.bottom<-50||r.top>h+50)return;var p=parseFloat(m.dataset.p||.08),c=(r.top+r.height/2-h/2)/h;m.style.setProperty('--py',(-c*p*120).toFixed(1)+'px')})}
addEventListener('scroll',function(){if(!t){t=true;requestAnimationFrame(tick)}},{passive:true});tick();
})();

(function(){
const R=matchMedia('(prefers-reduced-motion:reduce)').matches;
const bb=document.querySelector('.bubbles');
for(let i=0;i<22;i++){const e=document.createElement('i'),s=8+Math.random()*34;e.style.cssText=`left:${Math.random()*100}%;width:${s}px;height:${s}px;animation-duration:${9+Math.random()*12}s;animation-delay:${-Math.random()*14}s;--dx:${(Math.random()*80-40)}px`;bb.appendChild(e)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-book]');if(!b)return;const k=b.dataset.book;window.PPBook.open(k?{kind:k,venue:b.dataset.v||'Killingworth'}:undefined)});
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.15});
document.querySelectorAll('.rv').forEach(e=>io.observe(e));
const sp=[...document.querySelectorAll('[data-speed]')],fl=document.getElementById('fl'),prog=document.getElementById('prog'),fish=document.getElementById('fish'),track=document.querySelector('.track');
let tk=0;function frame(){tk=0;const vh=innerHeight,y=scrollY;
 if(!R)sp.forEach(e=>{const r=e.parentElement.getBoundingClientRect();if(r.bottom<-200||r.top>vh+200)return;const c=(r.top+r.height/2-vh/2),sd=+e.dataset.speed;e.style.transform=`translate3d(0,${(-c*sd).toFixed(1)}px,0)`});
 fl.classList.toggle('on',y>vh*.7);document.querySelector('.h').classList.toggle('solid',y>60);
 const tr=track.getBoundingClientRect(),p=Math.max(0,Math.min(1,(vh*.55-tr.top)/tr.height));prog.style.height=p*100+'%';fish.style.top=p*100+'%'}
addEventListener('scroll',()=>{if(!tk)tk=requestAnimationFrame(frame)},{passive:true});addEventListener('resize',frame);frame();
})();

/* One hero, one scheduled paint. No global scroll interception. */
(()=>{'use strict';const hero=document.querySelector('.our-work-cinematic');if(!hero)return;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');let frame=0;
function paint(){frame=0;const y=hero.getBoundingClientRect().top;hero.style.setProperty('--hero-drift',reduced.matches?'0px':`${Math.max(-30,Math.min(30,-y*.045))}px`)}
function schedule(){if(!frame)frame=requestAnimationFrame(paint)}
addEventListener('scroll',schedule,{passive:true});reduced.addEventListener('change',schedule);paint();})();

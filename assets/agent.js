/* PRIMO AI assistant (ElevenLabs Agents widget). Loads only when an agent id is configured, after the page is idle. */
(()=>{const me=document.currentScript,id=me&&me.dataset.agent;if(!id||document.querySelector('elevenlabs-convai'))return;
let done=false;
const paint=el=>{
 const root=el.shadowRoot;if(!root||root.getElementById('primo-agent-skin'))return;
 const s=document.createElement('style');s.id='primo-agent-skin';
 s.textContent=':host{--el-bg:#121214;--el-fg:#f4f3f0}button,[role=button]{background:#161618!important;color:#f4f3f0!important;border:1px solid #ffffff24!important;box-shadow:0 12px 30px -16px #000!important}';
 root.appendChild(s);
};
const openVoice=el=>{
 const root=el.shadowRoot;if(!root)return;
 const btn=[...root.querySelectorAll('button,[role=button]')].find(b=>/start|talk|voice|chat/i.test((b.textContent||'')+(b.getAttribute('aria-label')||'')))||root.querySelector('button');
 if(btn)btn.click();
};
const load=()=>{if(done)return;done=true;
 const el=document.createElement('elevenlabs-convai');el.setAttribute('agent-id',id);el.setAttribute('variant','compact');el.setAttribute('action-text','Talk to PRIMO');el.setAttribute('start-call-text','Start voice chat');el.setAttribute('end-call-text','End chat');document.body.appendChild(el);document.documentElement.classList.add('has-agent');
 if(document.body.classList.contains('curate')||document.body.classList.contains('page-shell')){
  const fab=document.createElement('button');fab.type='button';fab.className='primo-voice';fab.setAttribute('aria-label','Start voice chat');fab.textContent='Voice';
  fab.addEventListener('click',()=>openVoice(el));document.body.appendChild(fab);
 }
 const s=document.createElement('script');s.src='https://elevenlabs.io/convai-widget/index.js';s.async=true;s.type='text/javascript';
 s.onload=()=>{paint(el);setTimeout(()=>paint(el),800);setTimeout(()=>paint(el),2000)};
 s.onerror=()=>{el.remove();document.querySelector('.primo-voice')?.remove();document.documentElement.classList.remove('has-agent')};document.body.appendChild(s)};
/* load after the page and intro settle, never during the first scroll */
const go=()=>(window.requestIdleCallback||setTimeout)(()=>setTimeout(load,innerWidth<900?9000:5000),{timeout:12000});
if(document.readyState==='complete')go();else addEventListener('load',go,{once:true})})()

const boot=document.createElement('div');
boot.id='boot-screen';boot.setAttribute('role','dialog');boot.setAttribute('aria-modal','true');boot.setAttribute('aria-label','Portfolio startup');
boot.innerHTML=`<div class="boot-panel">
  <div class="boot-brand">
    <svg class="boot-monitor" viewBox="0 0 64 60" aria-hidden="true" shape-rendering="crispEdges">
      <path fill="#17172b" d="M8 3h44l6 6v34H7zM4 45h52l5 9v4H2v-8z"/>
      <path fill="#bfc0d2" d="M9 5h42l4 4v31H9zM6 47h48l4 6H4z"/>
      <path fill="#626780" d="M13 9h36v26H13zM6 54h50v3H6z"/>
      <path fill="#39385f" d="M16 12h30v20H16z"/>
      <path fill="#b48fc8" d="M19 16h15v3H19zm0 6h22v3H19zm0 5h10v2H19z"/>
      <path fill="#74768e" d="M14 48h29v2H14z"/><path fill="#80be91" d="M47 36h4v2h-4z"/>
    </svg>
    <div><h2>Suraj's Desktop</h2><p>Retro Portfolio System</p></div>
  </div>
  <div class="boot-log" aria-live="off"></div>
  <div class="boot-progress" role="progressbar" aria-label="Starting desktop" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i></i></div>
  <div class="boot-footer"><span class="boot-status">Starting…</span><button type="button">Skip startup</button></div>
</div>`;
document.body.append(boot);
document.body.classList.add('boot-active');
const bootTargets=[document.querySelector('#desktop'),document.querySelector('#taskbar'),document.querySelector('.desktop-helper')].filter(Boolean);
bootTargets.forEach(el=>el.inert=true);
const bootLog=boot.querySelector('.boot-log'),bar=boot.querySelector('.boot-progress'),fill=bar.querySelector('i'),bootStatus=boot.querySelector('.boot-status'),enter=boot.querySelector('button');
const messages=['Initializing desktop shell…','Loading portfolio applications…','Preparing window manager…','Welcome, visitor. Desktop ready.'];
let finished=false,loaded=document.readyState==='complete',timer,auto;
window.addEventListener('load',()=>{loaded=true},{once:true});
function closeBoot(){
  if(finished)return;finished=true;clearInterval(timer);clearTimeout(auto);
  boot.remove();document.body.classList.remove('boot-active');
  bootTargets.forEach(el=>el.inert=false);
  document.removeEventListener('keydown',bootKeys);
}
function bootKeys(e){if(e.key==='Escape'){e.preventDefault();closeBoot()}}
document.addEventListener('keydown',bootKeys);
enter.onclick=closeBoot;enter.focus();
const start=performance.now(),duration=matchMedia('(prefers-reduced-motion:reduce)').matches?700:2200;
let lastStep=-1;
function tick(){
  const elapsed=performance.now()-start;
  const percent=Math.min(loaded?100:96,Math.floor(elapsed/duration*100));
  fill.style.width=percent+'%';bar.setAttribute('aria-valuenow',String(percent));
  const step=percent===100?3:Math.min(2,Math.floor(percent/33));
  if(step!==lastStep){lastStep=step;bootLog.textContent='';messages.slice(0,step+1).forEach(m=>{const line=document.createElement('div');line.textContent='> '+m;bootLog.append(line)})}
  bootStatus.textContent=percent===100?'Welcome · Ready': 'Loading '+percent+'%';
  if(percent===100){clearInterval(timer);enter.textContent='Enter desktop →';auto=setTimeout(closeBoot,1100)}
}
timer=setInterval(tick,60);tick();

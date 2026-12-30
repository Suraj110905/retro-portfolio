const $ = s => document.querySelector(s);
const apps = [
  ['Home','▣'],['Projects','📁'],['Experience','💼'],['Resume','PDF'],['About','👤'],['Education','🎓'],['Contact','✉']
];
const projects = [
  ['DataFlow','Automated sales data pipeline','Data analytics'],
  ['Voice-Based Food Ordering Assistant','Voice enabled ordering application','Full stack'],
  ['WhatsApp Chat Analyzer','Interactive chat analytics dashboard','Analytics']
];
const skills = ['Python','Java','SQL','FastAPI','React','Pandas','NumPy','Streamlit','Plotly','Git'];
const skillMarks = {'React':'⚛','Python':'🐍','Java':'J','SQL':'▤','FastAPI':'ϟ','Pandas':'▥','NumPy':'▦','Streamlit':'▰','Plotly':'▥','Git':'◆'};
const skillColors = {'React':'#69d5e9','Python':'#e4c66b','Java':'#ef9978','SQL':'#81b5ce','FastAPI':'#62d4b1','Pandas':'#bda4e8','NumPy':'#70c9ef','Streamlit':'#f47c89','Plotly':'#95b3ef','Git':'#ee7656'};
const positions = {
  Introduction:[13.4,22.1,40], 'Tech Stack':[61,7.5,32], 'Featured Projects':[56,52.3,37.5],
  Projects:[14,22,77], Experience:[14,22,75],
  About:[14,22,73], Contact:[14,22,70], Settings:[22,18,43]
};
positions.Education=[14,22,73];
positions.Resume=[17,8,66];
const projectDetails={
  'DataFlow':['Python, Pandas, SQL, SQLite, Streamlit, Plotly, Pytest','Built an ETL pipeline that validates eight required columns, removes duplicates and handles invalid values.','Loaded data into SQLite and wrote seven SQL queries for revenue, products, categories, cities and monthly trends.','Created a filterable dashboard and wrote seven Pytest unit and integration tests.'],
  'Voice-Based Food Ordering Assistant':['Python, FastAPI, React, MongoDB, Groq LLaMA 3.1','Built voice input and keyword based order processing for cart actions.','Integrated conversational replies and personalized recommendations.','Created over 30 REST endpoints for ordering, favorites, order history, wallet and login.'],
  'WhatsApp Chat Analyzer':['Python, Pandas, Streamlit, VADER, Plotly','Parsed Android and iOS chat exports into structured Pandas DataFrames.','Built dashboards for sentiment, response times, emojis, word frequency and group interactions.']
};
const windows = new Map();
let z = 5, active = '';
function avatar(){ return '<img class="avatar" src="portrait.png" alt="Illustrated portrait">'; }
function content(name){
  const section=sectionContent(name);if(section!==null)return section;
  if(name==='Projects') return explorerMarkup();
  if(name==='Introduction') return `${avatar()}<p class="intro-kicker">SOFTWARE · AI · DATA</p>
    <div class="intro-story"><h2>Hi, I'm Suraj Kumar.</h2>
    <p>I'm a Computer Science undergraduate who turns ideas into practical software, AI tools and data experiences.</p>
    <p>From voice powered applications to automated data pipelines, I enjoy building solutions that make complex tasks feel simple.</p></div>
    <button class="bevel" data-open="Projects">Explore my projects →</button> <button class="bevel" data-open="About">My story →</button>`;
  if(name==='Tech Stack') return techMarkup();
  if(name==='Featured Projects'||name==='Projects') return projects.map(([title,desc,date])=>`<button class="project" data-open="Project: ${title}"><b>${title}</b><small>${desc}</small><span class="project-side">${date}<span class="view">View →</span></span></button>`).join('');
  if(name.startsWith('Project: ')){
    const p=projects.find(p=>p[0]===name.slice(9));
    const details=projectDetails[p[0]];
    return `<h2>${p[0]}</h2><p class="muted">${details[0]}</p><ul>${details.slice(1).map(d=>`<li>${d}</li>`).join('')}</ul><button class="bevel" data-open="Projects">← All projects</button>`;
  }
  if(name.startsWith('Skill: ')) return `<h2>${name.slice(7)}</h2><p>Explore how this technology fits into my development work.</p><button class="bevel" data-open="Tech Stack">← Tech Stack</button>`;
  if(name==='About') return `${avatar()}<h2>Suraj Kumar</h2><p>Computer Science undergraduate at SAGE University with a CGPA of 9.16/10. I work with Python, Java, SQL and FastAPI on software and data projects.</p><p>My experience includes an AI internship and collaborative development. I won a prompt engineering competition and trained over 150 students in GitHub.</p><button class="bevel" data-open="Resume">View resume →</button> <button class="bevel" data-open="Contact">Contact</button>`;
  if(name==='Experience') return '<h2>AI and Deep Learning Intern</h2><p class="muted">UptoSkills · May 2025 – Aug 2025 · Remote</p><ul><li>Collaborated with engineering teams to integrate AI features into existing applications.</li><li>Automated data processing and reporting with Python scripts.</li><li>Debugged and improved chatbot backend logic and conversation flow.</li></ul>';
  if(name==='Education') return '<h2>SAGE University</h2><p>B.Tech in Computer Science Engineering</p><p class="muted">Bhopal, MP · 2023 – 2027 · CGPA 9.16/10</p><h3>AIWC Academy of Excellence</h3><p>Class XII · CBSE · 62% · 2023</p><p>Class X · CBSE · 73.2% · 2021</p>';
  if(name==='Resume') return '<div class="resume-actions"><a class="bevel" href="Suraj-Kumar-Resume.pdf" target="_blank" rel="noopener">Open PDF ↗</a><a class="bevel" href="Suraj-Kumar-Resume.pdf" download>Download PDF ↓</a></div><object class="resume-viewer" data="Suraj-Kumar-Resume.pdf#toolbar=0" type="application/pdf"><p>Use Open PDF to view the resume.</p></object>';
  if(name==='Settings') return '<p>Choose a desktop palette</p><div class="chips"><button class="chip" data-theme="purple">Purple</button><button class="chip" data-theme="blue">Blue</button><button class="chip" data-theme="green">Green</button></div><p><button class="bevel" id="reset">Reset desktop</button></p>';
  return '';
}
function desktopView(name){
  const overview=['Introduction','Tech Stack','Featured Projects','Home'].includes(name);
  const desktop=$('#desktop'),heading=desktop.querySelector('h1');
  desktop.classList.toggle('app-view',!overview);
  heading.textContent=overview?'Home':name.startsWith('Certification: ')?'Certifications':name.startsWith('Skill: ')?'Skills':name;
  heading.classList.toggle('app-heading',!overview);
  windows.forEach((w,n)=>w.classList.toggle('active-window',n===name));
}
function revealNext(){
  const next=[...windows.entries()].filter(([,w])=>!w.hidden).sort((a,b)=>Number(b[1].style.zIndex)-Number(a[1].style.zIndex))[0];
  if(next)focus(next[0]);else desktopView('Home');
}
function focus(name,navigate=false){
  const w=windows.get(name); if(!w)return;
  w.hidden=false; w.style.zIndex=++z; active=name;
  windows.forEach(el=>el.classList.remove('mobile-active'));
  w.classList.add('mobile-active'); desktopView(name);renderTasks();
  if(navigate && innerWidth>760)requestAnimationFrame(()=>{
    if(!w.isConnected || w.hidden)return;
    const desk=$('#desktop').getBoundingClientRect(),r=w.getBoundingClientRect();
    if(r.width && r.height){
      if(r.right>desk.right || r.left<desk.left)
        w.style.left=Math.max(0,Math.min(r.left-desk.left,desk.width-r.width))+'px';
      if(r.bottom>desk.bottom || r.top<desk.top)
        w.style.top=Math.max(0,Math.min(r.top-desk.top,desk.height-r.height))+'px';
    }
  });
  if(navigate&&innerWidth<=760)requestAnimationFrame(()=>window.scrollTo(0,0));
}
function open(name){
  if(name==='Home'){home();return}
  if(name.startsWith('Project: ')){
    const project=explorerProjects.find(p=>p.name===name.slice(9));
    if(project){open('Projects');explorerNavigate(project.id)}
    return;
  }
  if(windows.has(name)){focus(name,true);return}
  const [x,y,width]=positions[name]||(name.startsWith('Certification: ')?[14,12,73]:[23,18,49]);
  const w=document.createElement('section'); w.className='window';w.dataset.name=name;
  w.style.cssText=`left:${x}%;top:${y}%;width:${width}%`;
  if(innerWidth<=760){w.style.left='4%';w.style.top='35%'}
  w.setAttribute('aria-label',name);
  w.innerHTML=`<div class="title"><span></span><div class="controls"><button aria-label="Minimize" data-action="min">−</button><button aria-label="Maximize or restore" data-action="max">□</button><button aria-label="Close" data-action="close">×</button></div></div><div class="content"></div>`;
  w.querySelector('.title span').textContent=name==='Projects'?'Projects - Portfolio':name==='Contact'?'Contact - New Message':name;
  w.querySelector('.content').innerHTML=content(name);
  $('#windows').append(w); windows.set(name,w);
  if(name==='Projects')explorerRender();
  if(name==='Tech Stack')renderTechInspector();
  w.addEventListener('pointerdown',()=>focus(name));
  w.querySelectorAll('[data-action]').forEach(b=>b.onclick=()=>{
    if(b.dataset.action==='min'){w.hidden=true;revealNext();renderTasks()}
    if(b.dataset.action==='max'){w.classList.toggle('maximized');focus(name)}
    if(b.dataset.action==='close'){w.remove();windows.delete(name);renderTasks();if(!windows.size)home();else revealNext()}
  });
  const title=w.querySelector('.title');
  title.addEventListener('pointerdown',e=>{
    if(innerWidth<=760||e.target.closest('button')||w.classList.contains('maximized')||e.button!==0)return;
    const desk=$('#desktop').getBoundingClientRect(), rect=w.getBoundingClientRect();
    const dx=e.clientX-rect.left,dy=e.clientY-rect.top;
    title.setPointerCapture(e.pointerId);
    title.onpointermove=m=>{
      w.style.left=Math.max(0,Math.min(desk.width-rect.width,m.clientX-desk.left-dx))+'px';
      w.style.top=Math.max(0,Math.min(desk.height-rect.height,m.clientY-desk.top-dy))+'px';
    };
    title.onpointerup=title.onpointercancel=()=>{title.onpointermove=null};
  });
  focus(name,true);
}
function renderTasks(){
  const tasks=$('#tasks');tasks.replaceChildren();
  windows.forEach((w,name)=>{
    const b=document.createElement('button');
    const iconName=name==='Featured Projects'?'Projects':name==='Introduction'?'About':name==='Tech Stack'?'Skills':apps.some(a=>a[0]===name)?name:'Projects';
    const icon=document.createElement('img');
    icon.src=name==='Resume'?'pdf-icon.svg':'task-'+iconName+'.png';icon.alt='';icon.className='task-icon';
    const label=document.createElement('span');label.textContent=name;
    b.append(icon,label);
    b.classList.toggle('task-minimized',w.hidden);
    b.onclick=()=>focus(name,true);tasks.append(b);
  });
}
function home(){
  windows.forEach(w=>w.remove());windows.clear();
  ['Introduction','Tech Stack','Featured Projects'].forEach(open);
  focus('Introduction');
}
$('#icons').innerHTML=apps.map(([name])=>`<button class="icon" data-open="${name}">${pixelIcon(name)}<span>${name}</span></button>`).join('');
$('#icons').insertAdjacentHTML('beforeend','<span class="hits">1,248 hits</span>');
let starSeed=71;
function starRandom(){starSeed=(starSeed*16807)%2147483647;return (starSeed-1)/2147483646}
for(let i=0;i<85;i++){
  const star=document.createElement('i');
  const sparkle=i%9===0;
  star.className='star'+(sparkle?' sparkle':'');
  star.style.cssText=`left:${starRandom()*100}%;top:${starRandom()*43}%;--size:${sparkle?8:2+Math.floor(starRandom()*2)}px;--duration:${1.4+starRandom()*3.8}s;--delay:-${starRandom()*6}s`;
  $('#stars').append(star);
}
document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.open)open(b.dataset.open);
  if(b.dataset.theme){document.documentElement.dataset.theme=b.dataset.theme;localStorage.setItem('theme',b.dataset.theme)}
  if(b.id==='reset')home();
});
const startMenu=document.createElement('div');
startMenu.id='start-menu';startMenu.hidden=true;
startMenu.innerHTML=['Home','Projects','Experience','Resume','About','Education','Contact','Settings'].map(n=>`<button data-open="${n}">${n}</button>`).join('');
document.body.append(startMenu);
$('#start').innerHTML='<span class="start-mark" aria-hidden="true"></span> Start';
$('#start').onclick=()=>{startMenu.hidden=!startMenu.hidden};
startMenu.addEventListener('click',()=>{startMenu.hidden=true});
document.addEventListener('pointerdown',e=>{if(!startMenu.contains(e.target)&&!$('#start').contains(e.target))startMenu.hidden=true});
$('#settings').onclick=()=>open('Settings');
// Desktop system tray
const tray=document.createElement('div');tray.className='system-tray';
tray.innerHTML=`
  <button class="tray-button" id="volume-button" aria-label="Volume controls" aria-expanded="false" title="Volume">
    <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#22243a" d="M2 9h5l6-5v16l-6-5H2z"/><path fill="#d8d8e4" d="M3 10h5l4-4v12l-4-4H3z"/><path class="sound-waves" fill="none" stroke="#30344b" stroke-width="2" d="M15 8q5 4 0 8m3-11q8 7 0 14"/><path class="mute-cross" stroke="#a23945" stroke-width="2.5" d="m16 9 6 6m0-6-6 6" hidden/></svg>
  </button>
  <button class="tray-button" id="desktop-button" aria-label="Show or restore desktop windows" title="Show Desktop">
    <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#30334a" d="M2 4h16v13H2zm4 4h16v13H6z"/><path fill="#b7bfd1" d="M3 5h14v10H3zm4 4h14v10H7z"/><path fill="#537e9a" d="M8 11h12v7H8z"/></svg>
  </button>`;
$('#clock').before(tray);tray.append($('#clock'));
$('#settings').remove();
const volumePanel=document.createElement('div');volumePanel.id='volume-panel';volumePanel.className='tray-popup';volumePanel.hidden=true;
volumePanel.innerHTML='<strong>Volume Control</strong><label for="volume-range">Volume</label><input id="volume-range" type="range" min="0" max="100"><label class="mute-label"><input id="mute-toggle" type="checkbox"> Mute</label><button class="bevel" id="sound-preview">Play sound</button>';
document.body.append(volumePanel);
let volume=Number(localStorage.getItem('volume')??60),muted=localStorage.getItem('muted')==='true';
function updateVolume(){
  $('#volume-range').value=volume;$('#mute-toggle').checked=muted;
  $('.sound-waves').style.display=muted||volume===0?'none':'';
  $('.mute-cross').style.display=muted||volume===0?'':'none';
  $('#volume-button').title=muted||volume===0?'Volume muted':'Volume '+volume+'%';
  localStorage.setItem('volume',String(volume));localStorage.setItem('muted',String(muted));
}
$('#volume-range').oninput=e=>{volume=Number(e.target.value);muted=false;updateVolume()};
$('#mute-toggle').onchange=e=>{muted=e.target.checked;updateVolume()};
$('#sound-preview').onclick=()=>{
  if(muted||!volume)return;
  const AudioContextClass=window.AudioContext||window.webkitAudioContext;
  if(!AudioContextClass)return;
  const audio=new AudioContextClass(),gain=audio.createGain();
  gain.connect(audio.destination);
  const now=audio.currentTime;
  gain.gain.setValueAtTime(0,now);
  gain.gain.linearRampToValueAtTime(volume/100*.12,now+.025);
  gain.gain.exponentialRampToValueAtTime(.001,now+.24);
  const tone=audio.createOscillator();tone.type='sine';
  tone.frequency.setValueAtTime(660,now);tone.frequency.setValueAtTime(880,now+.10);
  tone.connect(gain);tone.start(now);tone.stop(now+.25);tone.onended=()=>audio.close();
};
$('#volume-button').onclick=()=>{
  volumePanel.hidden=!volumePanel.hidden;
  $('#volume-button').setAttribute('aria-expanded',String(!volumePanel.hidden));
  datePanel.hidden=true;
};
const datePanel=document.createElement('div');datePanel.className='tray-popup';datePanel.id='date-panel';datePanel.hidden=true;
document.body.append(datePanel);
$('#clock').tabIndex=0;$('#clock').setAttribute('role','button');$('#clock').title='Show date';
function toggleDate(){
  datePanel.textContent=new Date().toLocaleDateString([], {weekday:'long',month:'long',day:'numeric',year:'numeric'});
  datePanel.hidden=!datePanel.hidden;volumePanel.hidden=true;$('#volume-button').setAttribute('aria-expanded','false');
}
$('#clock').onclick=toggleDate;
$('#clock').onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();toggleDate()}};
let desktopSnapshot=null;
$('#desktop-button').onclick=()=>{
  if(desktopSnapshot){
    desktopSnapshot.forEach((wasHidden,w)=>{if(w.isConnected)w.hidden=wasHidden});
    desktopSnapshot=null;
  }else{
    desktopSnapshot=new Map();
    windows.forEach(w=>{desktopSnapshot.set(w,w.hidden);w.hidden=true});
  }
  renderTasks();
};
document.addEventListener('pointerdown',e=>{
  if(!volumePanel.contains(e.target)&&!$('#volume-button').contains(e.target)){
    volumePanel.hidden=true;$('#volume-button').setAttribute('aria-expanded','false');
  }
  if(!datePanel.contains(e.target)&&!$('#clock').contains(e.target))datePanel.hidden=true;
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){volumePanel.hidden=true;datePanel.hidden=true;$('#volume-button').setAttribute('aria-expanded','false')}
});
updateVolume();
document.documentElement.dataset.theme=localStorage.getItem('theme')||'purple';
function clock(){const d=new Date();$('#clock').textContent=d.toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'});}
clock();setInterval(clock,1000);
home();
if(innerWidth<=760)focus('Introduction');


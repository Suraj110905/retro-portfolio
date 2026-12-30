const explorerProjects=[
  {
    id:'dataflow',name:'DataFlow',subtitle:'Automated Sales Data Pipeline',
    type:'Data analytics',stack:['Python','Pandas','SQL','SQLite','Streamlit','Plotly','Pytest'],
    repo:'https://github.com/Suraj110905/DataFlow-Automated-Sales-Data-Pipeline',
    problem:'Sales data can contain missing values, duplicates and inconsistent columns, making reporting difficult.',
    solution:'A modular ETL pipeline validates eight required columns, cleans records and calculates revenue with Pandas before loading data into SQLite.',
    features:['Seven SQL queries covering revenue, top products, categories, cities and monthly trends.','A Streamlit and Plotly dashboard with date, city and category filters.','Seven Pytest unit and integration tests.'],
    art:'chart'
  },
  {
    id:'voice',name:'Voice-Based Food Ordering Assistant',subtitle:'Conversational ordering application',
    type:'Full stack',stack:['Python','FastAPI','React','MongoDB','Groq LLaMA 3.1'],
    repo:'https://github.com/Suraj110905/Voice-Based-Food-Ordering-Assistant',
    problem:'A food ordering interface needs to handle spoken requests alongside cart and account actions.',
    solution:'A full stack application accepts voice input through the Web Speech API, processes keywords for cart actions and uses an LLM for conversational replies.',
    features:['Personalized recommendations and combo suggestions.','Over 30 FastAPI REST endpoints for ordering, favorites, order history, wallet and login.','MongoDB storage and JWT based login.'],
    art:'voice'
  },
  {
    id:'whatsapp',name:'WhatsApp Chat Analyzer',subtitle:'Interactive chat analytics dashboard',
    type:'Analytics',stack:['Python','Pandas','Streamlit','VADER','Plotly'],
    repo:'https://github.com/Suraj110905/Projects-On-Python/tree/main/whatsapp-chat-analyzer',
    problem:'Exported chat files are difficult to explore for patterns in conversation and participation.',
    solution:'The application parses Android and iOS chat exports with regular expressions and converts them into structured Pandas DataFrames.',
    features:['Sentiment analysis using VADER.','Response time, emoji and word frequency analysis.','Interactive dashboards showing group interaction patterns.'],
    art:'chat'
  }
];
const explorerHistory=['root'];
let explorerIndex=0;
function explorerPath(id){return 'C:\\Suraj\\Projects'+(id==='root'?'':'\\'+explorerProjects.find(p=>p.id===id).name)}
function explorerFolder(){
  return '<svg class="folder-art" viewBox="0 0 48 40" aria-hidden="true" shape-rendering="crispEdges"><path fill="#322b41" d="M2 8h17l4 4h21v23H2z"/><path fill="#a57a40" d="M4 10h14l4 4h19v17H4z"/><path fill="#302a3b" d="M2 17h45l-5 19H2z"/><path fill="#dfb762" d="M4 19h40l-4 15H4z"/><path fill="#f5d58a" d="M5 19h37v3H5z"/><path fill="#b78b45" d="M5 32h34v2H5z"/></svg>';
}
function explorerIllustration(p){
  let art='';
  if(p.art==='chart') art='<div class="mini-chart"><i style="height:32%"></i><i style="height:58%"></i><i style="height:44%"></i><i style="height:80%"></i><i style="height:68%"></i><i style="height:95%"></i></div>';
  if(p.art==='voice') art='<div class="mini-voice"><span>♪</span><div>Voice request</div><div>Order placed ✓</div></div>';
  if(p.art==='chat') art='<div class="mini-chat"><span>Message activity</span><div>▂ ▅ ▃ ▇ ▆ ▄</div><span>Sentiment trends</span></div>';
  return `<div class="case-art ${p.art}" role="img" aria-label="Illustrative project preview"><div class="mini-title">▣ &nbsp;${p.name}</div>${art}</div><small class="art-caption">Illustrative preview</small>`;
}
function projectCover(p){
  if(p.art==='chart')return `<svg viewBox="0 0 240 130" class="gallery-cover" aria-hidden="true"><rect width="240" height="130" fill="#292844"/><rect x="12" y="12" width="216" height="106" fill="#c3bfd5" stroke="#222239" stroke-width="3"/><rect x="16" y="16" width="208" height="15" fill="#6d5189"/><rect x="20" y="36" width="43" height="75" fill="#777291"/><g fill="#a49cbc"><rect x="25" y="42" width="30" height="4"/><rect x="25" y="52" width="24" height="4"/></g><g stroke="#928ca7" stroke-width="1"><path d="M72 54h143M72 71h143M72 88h143M72 105h143"/></g><g fill="#78509b"><rect x="78" y="82" width="15" height="23"/><rect x="101" y="68" width="15" height="37"/><rect x="124" y="74" width="15" height="31"/><rect x="147" y="53" width="15" height="52"/><rect x="170" y="61" width="15" height="44"/><rect x="193" y="40" width="15" height="65"/></g></svg>`;
  if(p.art==='voice')return `<svg viewBox="0 0 240 130" class="gallery-cover" aria-hidden="true"><rect width="240" height="130" fill="#242842"/><g stroke="#4b5272" stroke-width="1"><path d="M0 30h240M0 55h240M0 80h240M0 105h240M30 0v130M65 0v130M100 0v130M135 0v130M170 0v130M205 0v130"/></g><circle cx="120" cy="64" r="42" fill="#38365e" stroke="#b891ce" stroke-width="3"/><rect x="110" y="31" width="20" height="44" rx="10" fill="#c09dd7"/><path d="M100 59v7a20 20 0 0040 0v-7M120 86v13m-13 0h26" fill="none" stroke="#e2c6eb" stroke-width="4"/><path d="M20 63h12l5-13 7 28 7-19 6 8h15m96-5h13l6-11 7 24 7-16 6 5h13" fill="none" stroke="#63bdcd" stroke-width="3"/></svg>`;
  return `<svg viewBox="0 0 240 130" class="gallery-cover" aria-hidden="true"><rect width="240" height="130" fill="#302b49"/><rect x="15" y="12" width="210" height="106" fill="#c8c5d6" stroke="#24243c" stroke-width="3"/><rect x="19" y="16" width="202" height="14" fill="#58658b"/><g fill="#73638e"><rect x="25" y="38" width="72" height="12"/><rect x="112" y="54" width="94" height="12"/><rect x="25" y="70" width="65" height="12"/></g><path d="M26 105l23-12 21 5 24-9 25 7 23-15 23 8 21-12 23 4" fill="none" stroke="#79509b" stroke-width="3"/></svg>`;
}
function explorerMarkup(){
  return '<div class="explorer"></div>';
}
function explorerRender(){
  const root=document.querySelector('.window[data-name="Projects"] .explorer');
  if(!root)return;
  const id=explorerHistory[explorerIndex],p=explorerProjects.find(x=>x.id===id);
  const body=p?`<article class="case-study">
      <button class="explorer-back" data-explorer="root">← All projects</button>
      <h2>${p.name}</h2><p class="case-subtitle">${p.subtitle}</p>
      ${explorerIllustration(p)}
      <h3>Problem</h3><p>${p.problem}</p><h3>Solution</h3><p>${p.solution}</p>
      <h3>Features</h3><ul>${p.features.map(f=>`<li>${f}</li>`).join('')}</ul>
      <h3>Technology</h3><div class="case-tags">${p.stack.map(brandBadge).join('')}</div>
      <a class="bevel repo-link" href="${p.repo}" target="_blank" rel="noopener noreferrer">↗ View GitHub repository</a>
    </article>`:
    `<div class="folder-heading">Project folders</div><div class="folder-grid">${explorerProjects.filter(x=>!explorerFilter||explorerFilter==='All'||x.type===explorerFilter).map(x=>
      `<article class="gallery-card"><button class="cover-button" data-explorer="${x.id}" aria-label="Open ${x.name}">${projectCover(x)}</button><b>${x.name}</b><small>${x.subtitle}</small><div class="gallery-tags">${x.stack.slice(0,3).map(brandBadge).join('')}</div><div class="gallery-actions"><a href="${x.repo}" target="_blank" rel="noopener noreferrer">GitHub</a><button data-explorer="${x.id}">View →</button></div></article>`).join('')}</div>`;
  root.innerHTML=`
    <div class="explorer-toolbar">
      <button data-explorer="back" ${explorerIndex===0?'disabled':''}>← Back</button>
      <button data-explorer="forward" ${explorerIndex===explorerHistory.length-1?'disabled':''}>Forward →</button>
      <button data-explorer="up" ${id==='root'?'disabled':''}>↑ Up</button>
      <button data-explorer="refresh" aria-label="Refresh folder">↻</button>
    </div>
    <form class="explorer-address"><label for="folder-address">Address</label><input id="folder-address" value="${explorerPath(id)}" spellcheck="false"><button type="submit">Go</button></form>
    <div class="explorer-main">
      <aside class="explorer-nav"><b>Folders</b>
        <button data-explorer="root">${explorerFolder()} Projects</button>
        <div class="folder-tree">${explorerProjects.map(x=>`<button data-explorer="${x.id}" class="${id===x.id?'selected':''}">${x.name}</button>`).join('')}</div>
        <b>Desktop</b><button data-open="Home">▣ Home</button><button data-open="Resume">▤ Resume</button>
      </aside><div class="explorer-body">${body}</div>
    </div>
    ${p?'':`<div class="gallery-filters">${['All','Data analytics','Full stack','Analytics'].map(t=>`<button data-filter="${t}" class="${(explorerFilter||'All')===t?'chosen':''}">${t}</button>`).join('')}</div>`}
    <div class="explorer-status">${p?'Project case study':'3 project folders'} <span>Retro Explorer</span></div>`;
}
let explorerFilter='All';
function explorerNavigate(id){
  if(id!=='root'&&!explorerProjects.some(p=>p.id===id))return;
  if(explorerHistory[explorerIndex]!==id){
    explorerHistory.splice(explorerIndex+1);
    explorerHistory.push(id);explorerIndex++;
  }
  explorerRender();
  if(innerWidth<=760)requestAnimationFrame(()=>window.scrollTo(0,0));
}
document.addEventListener('click',e=>{
  const filter=e.target.closest('[data-filter]');
  if(filter){explorerFilter=filter.dataset.filter;explorerRender();return}
  const b=e.target.closest('[data-explorer]');if(!b)return;
  const action=b.dataset.explorer;
  if(action==='back')explorerIndex=Math.max(0,explorerIndex-1);
  else if(action==='forward')explorerIndex=Math.min(explorerHistory.length-1,explorerIndex+1);
  else if(action==='up')return explorerNavigate('root');
  else if(action!=='refresh')return explorerNavigate(action);
  explorerRender();
});
document.addEventListener('submit',e=>{
  if(!e.target.matches('.explorer-address'))return;
  e.preventDefault();
  const value=e.target.querySelector('input').value.trim().replace(/[\\/]+$/,'').toLowerCase();
  const match=['root',...explorerProjects.map(p=>p.id)].find(id=>explorerPath(id).toLowerCase()===value);
  if(match)explorerNavigate(match);
  else {const input=e.target.querySelector('input');input.setCustomValidity('Folder not found. Use a path shown in the folder tree.');input.reportValidity();input.oninput=()=>input.setCustomValidity('')}
});

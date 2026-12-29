const techDetails=[
  ['Python','#f0ca62','Core language for ETL pipelines, data processing, AI features and tests.',['dataflow','voice','whatsapp']],
  ['FastAPI','#61d6b7','Used to build REST endpoints for the voice ordering assistant.',['voice']],
  ['React','#78d6ed','Used for the interactive interface of the food ordering application.',['voice']],
  ['SQL','#9db8df','Used for sales queries covering revenue, products, cities and trends.',['dataflow']],
  ['Pandas','#c6a5e8','Used to clean sales records and structure exported chat messages.',['dataflow','whatsapp']],
  ['Streamlit','#f18c98','Used to present interactive sales and chat analytics dashboards.',['dataflow','whatsapp']],
  ['MySQL','#8fc7dc','Listed among the database technologies in Suraj’s resume. ',[]],
  ['MongoDB','#83c886','Stores application data for the voice ordering assistant.',['voice']],
  ['Plotly','#9db5f3','Used to visualize sales trends and chat activity.',['dataflow','whatsapp']],
  ['SQLite','#86c8df','Used to store validated sales data for SQL analysis.',['dataflow']],
  ['Pytest','#8fd1bc','Used for unit and integration tests of the sales pipeline.',['dataflow']]
];
let selectedTech='Python';
function techIcon(name){return brandLogo(name,"tech-icon")}
function techMarkup(){
  return `<div class="tech-stack">
    <p class="tech-caption">Technologies &amp; tools I specialize in:</p>
    <div class="tech-compact">${techDetails.slice(0,8).map(([name])=>`<button data-tech="${name}" title="Inspect ${name}" aria-label="Inspect ${name}">${techIcon(name)}<span>${name}</span></button>`).join('')}</div>
    <div class="tech-full"></div>
  </div>`;
}
function renderTechInspector(){
  const root=document.querySelector('.window[data-name="Tech Stack"] .tech-full');if(!root)return;
  const [name,color,usage,ids]=techDetails.find(t=>t[0]===selectedTech);
  const related=ids.map(id=>explorerProjects.find(p=>p.id===id)).filter(Boolean);
  root.innerHTML=`<div class="tech-list"><h3>Technology Stack</h3>
    ${techDetails.map(([n,c,,p])=>`<button class="tech-row ${n===name?'selected':''}" data-tech="${n}" aria-pressed="${n===name}">${techIcon(n)}<b>${n}</b><i class="tech-meter" aria-hidden="true" style="--coverage:${p.length/3*100}%"></i><small>${p.length} project${p.length===1?'':'s'}</small></button>`).join('')}</div>
    <section class="tech-inspector"><h3>Inspector: ${name}</h3><div class="inspect-name">${techIcon(name)}<b>${name}</b></div>
    <h4>Role usage</h4><p>${usage}</p><h4>Linked projects</h4>
    ${related.length?related.map(p=>`<button class="inspect-project" data-open="Project: ${p.name}">📁 <span><b>${p.name}</b><small>${p.subtitle}</small></span></button>`).join(''):'<p class="tech-empty">No linked project in the current portfolio.</p>'}
    <div class="section-actions"><button class="bevel" data-open="Projects">View Projects</button>
    ${related[0]?`<a class="bevel" href="${related[0].repo}" target="_blank" rel="noopener noreferrer">Browse Code ↗</a>`:''}</div></section>`;
}
let techTitleStart=null;
document.addEventListener('pointerdown',e=>{
  if(e.target.closest('.window[data-name="Tech Stack"] .title')&&!e.target.closest('button'))
    techTitleStart={x:e.clientX,y:e.clientY};
  else techTitleStart=null;
});
document.addEventListener('click',e=>{
  const w=e.target.closest('.window[data-name="Tech Stack"]');
  const b=e.target.closest('[data-tech]');
  const compactArea=e.target.closest('.content');
  if(w&&!w.classList.contains('maximized')&&techTitleStart&&!e.target.closest('button')&&
     e.target.closest('.title')&&Math.hypot(e.clientX-techTitleStart.x,e.clientY-techTitleStart.y)<5){
    w.classList.add('maximized');renderTechInspector();return;
  }
  if(!b&&!(w&&compactArea&&!w.classList.contains('maximized')))return;
  if(b)selectedTech=b.dataset.tech;
  if(w&&!w.classList.contains('maximized'))w.classList.add('maximized');
  renderTechInspector();
});


const certificates=[
  {title:'Advanced Python',issuer:'Ace Academy',focus:'Advanced Python programming and application development.',color:'#9675bc'},
  {title:'Data Analytics',issuer:'Coursera',focus:'Data analysis and interpreting data to support decisions.',color:'#5b91b7',link:'https://www.coursera.org/user/603c63caa06326ff5bc31c18ff2dba35'},
  {title:'GenAI Fundamentals & Prompt Engineering',issuer:'Sunstone',focus:'Foundations of generative AI and writing effective prompts.',color:'#b77d9f'}
];
function certificatePreview(cert){
  return `<div class="certificate-preview" style="--cert-color:${cert.color}" aria-hidden="true">
    <div class="cert-paper"><span class="cert-rule"></span><b>${cert.title}</b><small>${cert.issuer}</small><i>◆</i></div>
  </div>`;
}
function sectionContent(name){
  if(name.startsWith('Certification: ')){
    const cert=certificates.find(c=>c.title===name.slice(15));
    if(!cert)return null;
    return `<div class="certificate-detail">
      ${certificatePreview(cert)}
      <div><p class="story-eyebrow">CERTIFICATION SUMMARY</p><h2>${cert.title}</h2>
      <p class="cert-issuer">${cert.issuer}</p><h3>Focus areas</h3><p>${cert.focus}</p>
      <div class="section-actions"><button class="bevel" data-open="Resume">View resume</button>
      ${cert.link?`<a class="bevel" href="${cert.link}" target="_blank" rel="noopener noreferrer">Coursera profile ↗</a>`:''}
      <button class="bevel" data-open="Experience">← Experience</button></div></div></div>`;
  }
  if(name==='Education'){
    const records=[
      ['B.Tech in Computer Science Engineering','SAGE University · Bhopal, MP · 2023 – 2027',9.16,10,'CGPA'],
      ['Class XII · CBSE','AIWC Academy of Excellence · Jharkhand · 2023',62,100,'Score'],
      ['Class X · CBSE','AIWC Academy of Excellence · Jharkhand · 2021',73.2,100,'Score']
    ];
    return `<div class="education-panel"><h2>Academic History &amp; Degrees</h2>
      <div class="academic-timeline">${records.map(([title,school,score,max,label])=>`
        <article class="academic-record"><h3>${title}</h3><p>${school}</p>
        <div class="academic-score"><span>${label} ${score}${max===100?'%':' / '+max}</span>
        <div class="score-track" role="progressbar" aria-label="${title} ${label}" aria-valuemin="0" aria-valuemax="${max}" aria-valuenow="${score}"><i style="width:${score/max*100}%"></i></div></div></article>`).join('')}</div>
      <h3 class="focus-title">Focus Areas &amp; Badges</h3><div class="case-tags">
      ${['Computer Science','OOP','DBMS','Data Analytics','Python','AI Fundamentals'].map(s=>`<span>${s}</span>`).join('')}</div>
    </div>`;
  }
  if(name==='Experience')return `<div class="experience-layout"><div class="timeline">
    <h2>Work Experience</h2><article><b>AI and Deep Learning Intern</b><small>UptoSkills · May 2025 – Aug 2025 · Remote</small>
    <ul><li>Collaborated with engineering teams to integrate AI features into existing applications.</li><li>Automated data processing and reporting with Python scripts.</li><li>Improved chatbot backend logic and conversation flow.</li></ul></article>
    <div class="section-actions"><button class="bevel" data-open="Resume">View Full Resume</button><a class="bevel" href="https://github.com/Suraj110905" target="_blank" rel="noopener noreferrer">GitHub Activity ↗</a></div>
    </div><aside class="cert-panel cert-strip"><h3><img class="cert-heading-icon" src="certificate-icon.svg" alt=""> Certifications</h3>
      <p class="cert-hint">Select a certification to enlarge its preview.</p><div class="cert-strip-items">
      ${certificates.map(c=>`<button class="cert-card" data-open="Certification: ${c.title}" title="Enlarge ${c.title} preview">
        <b>${c.title}</b>
      </button>`).join('')}</div></aside></div>`;
  if(name==='About')return `<div class="about-layout"><aside class="profile-panel">${avatar()}<h3>Profile</h3><p><b>Name</b> Suraj Kumar</p><p><b>Focus</b> Software, AI &amp; Data</p><p><b>Base</b> Jharkhand, India</p><p><b>Education</b> SAGE University</p></aside>
    <div class="bio-panel story-bio"><p class="story-eyebrow">ABOUT ME</p><h2>Hi, I'm Suraj Kumar.</h2>
    <p class="story-role">Software Developer · AI &amp; Data Enthusiast</p>
    <p>I'm a Computer Science undergraduate at SAGE University, drawn to the point where software, data and practical problem solving meet. I like taking an idea from its first sketch to a working application people can use.</p>
    <p>My projects have taken me from building an automated sales data pipeline to creating a voice based food ordering assistant. Along the way, I've worked with Python, FastAPI, React, SQL and tools for interactive data analysis.</p>
    <p>During my AI and Deep Learning internship at UptoSkills, I collaborated with engineering teams, automated reporting with Python and improved chatbot backend logic. That experience sharpened my interest in building reliable, useful software with others.</p>
    <p>I'm currently pursuing my B.Tech in Computer Science Engineering and looking to grow as a software developer through projects that solve real problems.</p>
    <div class="section-actions"><button class="bevel" data-open="Projects">Explore my work →</button><button class="bevel" data-open="Resume">View resume →</button><button class="bevel" data-open="Contact">Get in touch →</button></div></div></div>`;
  if(name==='Contact')return `<div class="dispatch-panel">
    <div class="dispatch-header"><div><span>&gt;_</span> CONTACT SERVICE <em>[READY]</em></div>
    <div><span>&gt;_</span> LOC: East Singhbhum, Jharkhand / Bhopal, MP</div>
    <div><span>&gt;_</span> STATUS: <em>COMPOSER ONLINE</em></div></div>
    <div class="dispatch-layout">
      <aside class="dispatch-box"><h3>[ SOCIALS &amp; LINKS ]</h3>
        <a class="social-card" href="https://github.com/Suraj110905" target="_blank" rel="noopener noreferrer">${brandLogo('GitHub')}<b>GitHub Profile ↗</b></a>
        <a class="social-card" href="https://www.linkedin.com/in/suraj110905/" target="_blank" rel="noopener noreferrer">${brandLogo('LinkedIn')}<b>LinkedIn Profile ↗</b></a>
        <button class="social-card" type="button" id="focus-message"><img class="mail-button-icon" src="mail-art.svg" alt=""><b>Write Message</b></button>
        <button class="social-card" id="copy-email"><i class="social-symbol">▣</i><b>Copy Email</b></button>
        <small id="copy-status" aria-live="polite"></small><div class="dispatch-mail-art" aria-hidden="true"><img src="mail-art.svg" alt=""></div>
      </aside>
      <section class="dispatch-box"><h3>[ DISPATCH MESSAGE ]</h3>
        <form id="contact-form" action="https://formspree.io/f/mwlbywqg" method="post" onsubmit="sendContactMessage(event)">
          <label>NAME: <input name="sender" required placeholder="Your Name"></label>
          <label>EMAIL: <input name="email" type="email" required placeholder="your.email@example.com"></label>
          <label>SUBJ: <input name="subject" required value="Portfolio Inquiry"></label>
          <label class="message-label">MESSAGE BODY: <textarea name="message" rows="5" required placeholder="Hi Suraj, I checked out your portfolio and wanted to discuss…"></textarea></label>
          <div class="dispatch-actions"><button class="bevel" type="submit" title="Send message (Ctrl+Enter)">⚡ Send Message</button><button class="bevel" type="reset">Clear</button></div>
          <div class="contact-feedback" id="contact-feedback" role="status" hidden></div>
        </form>
      </section>
    </div>
    <div class="dispatch-status" id="dispatch-status" aria-live="polite">Dispatch: Formspree | Mode: Compose | Status: Ready</div>
  </div>`;
  return null;
}
async function sendContactMessage(e){
  e.preventDefault();
  const form=e.currentTarget||e.target,button=form.querySelector('[type="submit"]'),statusLine=$('#dispatch-status'),feedback=form.querySelector('#contact-feedback');
  if(button.disabled)return;
  const fields=new FormData(form),label=button.textContent;
  feedback.hidden=true;
  button.disabled=true;button.textContent='Sending…';
  if(statusLine){statusLine.textContent='Dispatch: Formspree | Status: Sending…';statusLine.dataset.state='sending'}
  try{
    const response=await fetch(form.action,{
      method:'POST',body:fields,headers:{Accept:'application/json'}
    });
    if(!response.ok)throw new Error('Submission failed');
    form.reset();
    if(statusLine){statusLine.textContent='Message sent successfully. Thank you!';statusLine.dataset.state='success'}
    feedback.hidden=false;feedback.dataset.state='success';feedback.textContent='✓ Message sent successfully. Thank you for reaching out!';
  }catch{
    if(statusLine){statusLine.textContent='Message could not be sent. Please try again.';statusLine.dataset.state='error'}
    feedback.hidden=false;feedback.dataset.state='error';feedback.textContent='Message could not be sent. Please try again.';
  }finally{
    button.disabled=false;button.textContent=label;
  }
}
document.addEventListener('keydown',e=>{
  if(e.ctrlKey&&e.key==='Enter'&&e.target.closest('#contact-form')){
    e.preventDefault();e.target.closest('#contact-form').requestSubmit();
  }
});
document.addEventListener('click',async e=>{
  if(e.target.closest('#focus-message')){
    const form=$('#contact-form');form?.querySelector('[name="sender"]')?.focus();return;
  }
  if(!e.target.closest('#copy-email'))return;
  try{await navigator.clipboard.writeText('suraj110905@gmail.com');$('#copy-status').textContent='Email copied'}
  catch{$('#copy-status').textContent='Copy unavailable. Use Email Me.'}
});

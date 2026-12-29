const helper=document.createElement('aside');
helper.className='desktop-helper';helper.setAttribute('aria-label','Clippy portfolio guide');
helper.innerHTML=`
  <div class="helper-bubble" id="helper-bubble">
    <header class="helper-header"><b>Clippy</b><button class="helper-close" aria-label="Close Clippy">×</button></header>
    <div class="helper-inner">
      <p class="helper-greeting">Hi, I'm Clippy! I can help you explore Suraj's projects, experience, skills and education. Ask me a question or pick one below.</p>
      <div class="helper-conversation" aria-live="polite" aria-label="Conversation"></div>
      <div class="helper-links"></div>
      <form class="helper-form"><input aria-label="Ask Clippy about Suraj" placeholder="Ask Clippy about Suraj" maxlength="250" required><button type="submit">Ask</button></form>
    </div>
  </div>
  <button class="helper-character" aria-label="Open Clippy" aria-controls="helper-bubble" aria-expanded="true"><img src="assistant.svg" alt=""></button>`;
document.body.append(helper);
const helperBubble=helper.querySelector('.helper-bubble');
const helperButton=helper.querySelector('.helper-character');
const conversation=helper.querySelector('.helper-conversation');
const suggestions=[
  ['What experience does Suraj have?','experience'],
  ['What projects has he built?','projects'],
  ['What skills does he use?','skills'],
  ['Tell me about his education','education'],
  ['How can I contact Suraj?','contact']
];
const replies={
  experience:{text:'Suraj worked as an AI and Deep Learning Intern at UptoSkills from May to August 2025. He collaborated on AI features, automated reporting with Python and improved chatbot backend logic.',open:'Experience'},
  projects:{text:'Suraj built DataFlow, an automated sales data pipeline; a voice based food ordering assistant using FastAPI and React; and WhatsApp Chat Analyzer, a dashboard for exploring chat activity. Open Projects for the case studies.',open:'Projects'},
  skills:{text:'His toolkit includes Python, Java, SQL, FastAPI, React, Pandas, NumPy, Streamlit and Plotly. He also works with SQLite, MySQL, MongoDB, Git and Pytest.',open:'Tech Stack'},
  education:{text:'Suraj is pursuing a B.Tech in Computer Science Engineering at SAGE University, Bhopal, from 2023 to 2027. His CGPA is 9.16 out of 10.',open:'Education'},
  contact:{text:'You can reach Suraj at suraj110905@gmail.com. The Contact window also includes his LinkedIn and GitHub profiles.',open:'Contact'},
  resume:{text:'His resume is available as a PDF. Open the Resume window to view it or download a copy.',open:'Resume'},
  dataflow:{text:'DataFlow validates eight required columns, cleans sales records with Pandas and loads them into SQLite. Its Streamlit and Plotly dashboard includes filters, and the project has seven Pytest tests.',open:'Projects'},
  voice:{text:'The Voice-Based Food Ordering Assistant combines Web Speech input, React, FastAPI and MongoDB. It supports conversational recommendations and over 30 REST endpoints for ordering and account features.',open:'Projects'},
  whatsapp:{text:'WhatsApp Chat Analyzer parses Android and iOS chat exports into Pandas DataFrames. It uses VADER and Plotly to explore sentiment, response times, word frequency and group activity.',open:'Projects'},
  achievements:{text:'Suraj has certifications in Advanced Python, Data Analytics and GenAI fundamentals and prompt engineering. His resume also lists a prompt battle win and GitHub training for over 150 students.',open:'Resume'},
  fallback:{text:'I can answer questions about Suraj’s experience, projects, skills, education, resume and contact details. Try one of those topics or use the buttons below.'}
};
function showHelper(show){
  helperBubble.hidden=!show;helperButton.setAttribute('aria-expanded',String(show));
  if(!show)sessionStorage.setItem('helper-dismissed','true');
}
function identifyQuestion(question){
  const q=question.toLowerCase();
  if(/dataflow|data flow|sales|etl/.test(q))return 'dataflow';
  if(/voice|food|ordering/.test(q))return 'voice';
  if(/whatsapp|chat analyzer|chat analysis/.test(q))return 'whatsapp';
  if(/resume|cv\b/.test(q))return 'resume';
  if(/contact|email|linkedin|reach|chat with|hire/.test(q))return 'contact';
  if(/experience|intern|work history|years/.test(q))return 'experience';
  if(/education|degree|college|university|cgpa|school/.test(q))return 'education';
  if(/skill|language|technology|tech stack|tools/.test(q))return 'skills';
  if(/achievement|certif|award|competition/.test(q))return 'achievements';
  if(/project|built|portfolio|work/.test(q))return 'projects';
  return 'fallback';
}
function askClippy(question,key=identifyQuestion(question)){
  const answer=replies[key]||replies.fallback;
  conversation.replaceChildren();
  const asked=document.createElement('p');asked.className='helper-question';asked.textContent=question;
  const response=document.createElement('p');response.className='helper-answer';response.textContent=answer.text;
  conversation.append(asked,response);
  if(answer.open){
    const link=document.createElement('button');link.textContent='Open '+answer.open+' →';link.dataset.open=answer.open;
    link.onclick=()=>showHelper(false);conversation.append(link);
  }
}
const links=helper.querySelector('.helper-links');
suggestions.forEach(([label,key])=>{
  const b=document.createElement('button');b.textContent=label;
  b.onclick=()=>askClippy(label,key);links.append(b);
});
helper.querySelector('.helper-form').onsubmit=e=>{
  e.preventDefault();const input=e.currentTarget.querySelector('input');
  if(input.value.trim()){askClippy(input.value.trim());input.value=''}
};
if(sessionStorage.getItem('helper-dismissed')==='true')showHelper(false);
if(matchMedia('(max-width:760px)').matches)showHelper(false);
helperButton.onclick=()=>showHelper(helperBubble.hidden);
helper.querySelector('.helper-close').onclick=()=>showHelper(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!helperBubble.hidden)showHelper(false)});

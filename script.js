
// ── STORAGE KEYS ──────────────────────────────
const KEYS={
  projects:'pk_projects', messages:'pk_messages',
  uploads:'pk_user_uploads', adminFiles:'pk_admin_files', skills:'pk_skills'
};
const ls={
  get:(k,d)=>{try{const v=localStorage.getItem(k);return v?JSON.parse(v):d;}catch{return d;}},
  set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));}catch(e){console.warn(e);}}
};

// ── DEFAULT DATA ──────────────────────────────
const DEF_PROJECTS=[
  {id:1,emoji:'🏥',cat:'Web Application',title:'Hospital Management System',
   short:'Full-stack system for patient records, appointments & billing.',
   desc:'A comprehensive hospital management system built for a regional clinic. Features include patient registration, appointment scheduling, lab results tracking, billing & invoicing, and role-based staff access. Integrated with M-Pesa payment gateway for local payment processing.',
   tech:['Python','Django','PostgreSQL','React','Tailwind','M-Pesa API'],github:'#',demo:'#'},
  {id:2,emoji:'🌐',cat:'Networking',title:'Campus Network Design',
   short:'Multi-building university campus network — designed, simulated & documented.',
   desc:'Final-year project involving the complete design, simulation, and documentation of a campus-wide network for a 4-building university. Implemented VLANs, OSPF routing, firewall policies, and redundant links using Cisco Packet Tracer. Presented to a panel of industry experts.',
   tech:['Cisco Packet Tracer','OSPF','VLANs','Firewall','Documentation'],github:'#',demo:''},
  {id:3,emoji:'🌿',cat:'Mobile + API',title:'Agri-Connect Platform',
   short:'Marketplace connecting smallholder farmers to buyers with live pricing.',
   desc:"Mobile-first platform for Kenyan farmers to list produce, check real-time market prices, and connect directly with bulk buyers. Built a REST API backend in Node.js and a React Native mobile app. Integrated SMS notifications via Africa's Talking API.",
   tech:['Node.js','Express','React Native','MongoDB',"Africa's Talking",'JWT'],github:'#',demo:'#'},
  {id:4,emoji:'🔒',cat:'Cybersecurity',title:'Vulnerability Assessment Tool',
   short:'Python CLI for automated network scanning & PDF vulnerability reports.',
   desc:'Python-based CLI tool that performs automated network scanning, identifies open ports, checks for known CVEs, and generates formatted PDF reports. Uses Nmap integration and the NVD database for vulnerability lookups.',
   tech:['Python','Nmap','SQLite','ReportLab','REST APIs','Linux'],github:'#',demo:''},
  {id:5,emoji:'📊',cat:'Data Science / ML',title:'Student Performance Predictor',
   short:'ML model predicting academic outcomes from grades & behaviour data.',
   desc:'Academic project using machine learning to predict student exam performance based on attendance, past grades, and engagement metrics. Trained multiple classification models and built a web dashboard for administrators to view predictions and flag at-risk students. Achieved 88% accuracy.',
   tech:['Python','Scikit-learn','Pandas','Flask','Chart.js','SQLite'],github:'#',demo:'#'},
  {id:6,emoji:'🖥️',cat:'Automation',title:'IT Asset Management System',
   short:'Web app for tracking company hardware, maintenance & assignments.',
   desc:'Built for a medium-sized company to track all IT hardware across departments. Features include asset registration with QR code generation, assignment tracking, maintenance scheduling with email alerts, and reporting dashboards. Replaced a legacy Excel-based system.',
   tech:['PHP','Laravel','MySQL','Vue.js','QR Code','SMTP'],github:'#',demo:''},
];

const DEF_SKILLS=[
  {name:'Python / Django',pct:90},{name:'JavaScript / React',pct:85},
  {name:'Node.js / Express',pct:80},{name:'PostgreSQL / MySQL',pct:82},
  {name:'Docker & Linux',pct:76},{name:'Networking / CCNA',pct:78},
  {name:'Cloud (AWS/Firebase)',pct:70},{name:'Cybersecurity',pct:72},
];

// ── HELPERS ───────────────────────────────────
function fmtBytes(b){
  if(b<1024)return b+' B';
  if(b<1024**2)return(b/1024).toFixed(1)+' KB';
  return(b/1024**2).toFixed(1)+' MB';
}
function fmtDate(iso){
  return new Date(iso).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'});
}
function fileEmoji(n){
  const e=(n.split('.').pop()||'').toLowerCase();
  return{pdf:'📄',doc:'📝',docx:'📝',xls:'📊',xlsx:'📊',ppt:'📑',pptx:'📑',zip:'📦',rar:'📦',png:'🖼️',jpg:'🖼️',jpeg:'🖼️'}[e]||'📎';
}
function toast(msg,type='ok'){
  const t=document.getElementById('toast');
  t.className='toast '+type;
  t.textContent=(type==='ok'?'✓ ':'✕ ')+msg;
  t.classList.add('show');
  clearTimeout(t._t);
  t._t=setTimeout(()=>t.classList.remove('show'),3500);
}

// ── SKILLS ────────────────────────────────────
function renderSkills(){
  const skills=ls.get(KEYS.skills,DEF_SKILLS);
  document.getElementById('skillsCol').innerHTML=skills.map(s=>`
    <div class="sk-row">
      <span class="sk-name">${s.name}</span>
      <div class="sk-bar"><div class="sk-fill" style="width:${s.pct}%"></div></div>
      <span class="sk-pct">${s.pct}%</span>
    </div>`).join('');
}

// ── PROJECTS ──────────────────────────────────
function renderProjects(){
  const projects=ls.get(KEYS.projects,DEF_PROJECTS);
  document.getElementById('projGrid').innerHTML=projects.map(p=>`
    <div class="proj-card reveal" onclick="openMod(${p.id})">
      <div class="proj-img">${p.emoji||'💻'}</div>
      <div class="proj-body">
        <div class="proj-cat">${p.cat}</div>
        <div class="proj-name">${p.title}</div>
        <div class="proj-short">${p.short}</div>
        <div class="proj-chips">${p.tech.slice(0,4).map(t=>`<span class="chip">${t}</span>`).join('')}</div>
      </div>
      <div class="proj-foot">View Details <span>→</span></div>
    </div>`).join('');
  reObserve();
}

function openMod(id){
  const p=ls.get(KEYS.projects,DEF_PROJECTS).find(x=>x.id===id);
  if(!p)return;
  document.getElementById('mCat').textContent=p.cat;
  document.getElementById('mTitle').textContent=p.title;
  document.getElementById('mDesc').textContent=p.desc;
  document.getElementById('mTech').innerHTML=p.tech.map(t=>`<span class="chip">${t}</span>`).join('');
  document.getElementById('mLinks').innerHTML=
    (p.github?`<a href="${p.github}" target="_blank" class="btn btn-dark" style="font-size:.7rem;padding:10px 20px;">GitHub ↗</a>`:'')
    +(p.demo?`<a href="${p.demo}" target="_blank" class="btn btn-outline" style="font-size:.7rem;padding:10px 20px;">Live Demo ↗</a>`:'');
  document.getElementById('projModal').classList.add('open');
  document.body.style.overflow='hidden';
}
function closeMod(){
  document.getElementById('projModal').classList.remove('open');
  document.body.style.overflow='';
}

// ── DOWNLOADS ─────────────────────────────────
function renderDownloads(){
  const files=ls.get(KEYS.adminFiles,[]);
  const grid=document.getElementById('dlGrid');
  if(!files.length){
    grid.innerHTML='<div class="empty-box">📂 No files shared yet. Check back soon.</div>';
    return;
  }
  grid.innerHTML=files.map(f=>`
    <div class="dl-card">
      <div class="dl-icon">${fileEmoji(f.name)}</div>
      <div class="dl-info">
        <div class="dl-name" title="${f.name}">${f.name}</div>
        <div class="dl-meta">${f.size} · ${f.date}</div>
      </div>
      <button class="dl-btn" onclick="dlFile('${f.id}')">↓ Download</button>
    </div>`).join('');
}

function dlFile(id){
  const f=ls.get(KEYS.adminFiles,[]).find(x=>x.id===id);
  if(!f){toast('File not found','err');return;}
  const a=document.createElement('a');
  a.href=f.data;a.download=f.name;a.click();
  toast(`Downloading "${f.name}"…`);
}

// ── FILE UPLOAD FORM ──────────────────────────
let selFile=null;

function onFileChange(inp){
  const f=inp.files[0];
  if(!f)return;
  if(f.size>5*1024*1024){toast('File exceeds 5 MB limit.','err');inp.value='';return;}
  selFile=f;
  document.getElementById('fcName').textContent=f.name;
  document.getElementById('fcSz').textContent=fmtBytes(f.size);
  document.getElementById('fileChip').classList.add('show');
  document.getElementById('dropZone').style.borderColor='var(--accent)';
}

function clearFile(){
  selFile=null;
  document.getElementById('fFile').value='';
  document.getElementById('fileChip').classList.remove('show');
  document.getElementById('dropZone').style.borderColor='';
}

// drag-drop
const dz=document.getElementById('dropZone');
dz.addEventListener('dragover',e=>{e.preventDefault();dz.classList.add('drag');});
dz.addEventListener('dragleave',()=>dz.classList.remove('drag'));
dz.addEventListener('drop',e=>{
  e.preventDefault();dz.classList.remove('drag');
  const f=e.dataTransfer.files[0];
  if(f){document.getElementById('fFile').files=e.dataTransfer.files;onFileChange(document.getElementById('fFile'));}
});

async function submitForm(e){
  e.preventDefault();
  const btn=document.getElementById('subBtn');
  btn.disabled=true;btn.textContent='Sending…';

  let att=null;
  if(selFile){
    att=await new Promise((res,rej)=>{
      const r=new FileReader();
      r.onload=()=>res({name:selFile.name,size:fmtBytes(selFile.size),type:selFile.type,data:r.result});
      r.onerror=rej;
      r.readAsDataURL(selFile);
    }).catch(()=>null);
  }

  const iso=new Date().toISOString();
  const msg={
    id:Date.now(),
    name:document.getElementById('fName').value.trim(),
    email:document.getElementById('fEmail').value.trim(),
    phone:document.getElementById('fPhone').value.trim(),
    subject:document.getElementById('fSub').value,
    message:document.getElementById('fMsg').value.trim(),
    attachment:att,
    date:fmtDate(iso),iso,read:false
  };

  const msgs=ls.get(KEYS.messages,[]);
  msgs.unshift(msg);
  ls.set(KEYS.messages,msgs);

  if(att){
    const ups=ls.get(KEYS.uploads,[]);
    ups.unshift({id:msg.id,sender:msg.name,email:msg.email,file:att,date:msg.date,iso,msgId:msg.id});
    ls.set(KEYS.uploads,ups);
  }

  document.getElementById('cForm').reset();
  clearFile();
  document.getElementById('formOk').classList.add('show');
  btn.disabled=false;btn.innerHTML='Send Message <span>→</span>';
  setTimeout(()=>document.getElementById('formOk').classList.remove('show'),7000);
}

// ── NAV ───────────────────────────────────────
window.addEventListener('scroll',()=>document.getElementById('mainNav').classList.toggle('scrolled',scrollY>40));
document.getElementById('hbg').addEventListener('click',function(){
  this.classList.toggle('open');
  document.getElementById('mobileNav').classList.toggle('open');
});
function closeMob(){
  document.getElementById('hbg').classList.remove('open');
  document.getElementById('mobileNav').classList.remove('open');
}

// ── SCROLL REVEAL ─────────────────────────────
const obs=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('in');});},{threshold:.08,rootMargin:'0px 0px -36px 0px'});
function reObserve(){document.querySelectorAll('.reveal:not(.in)').forEach(el=>obs.observe(el));}
reObserve();

// skill bar animation
const skObs=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){e.target.querySelectorAll('.sk-fill').forEach(b=>b.style.transform='scaleX(1)');skObs.unobserve(e.target);}});},{threshold:.3});
document.querySelectorAll('.skills-col').forEach(el=>skObs.observe(el));

// ── INIT ──────────────────────────────────────
renderSkills();
renderProjects();
renderDownloads();
setInterval(renderDownloads,5000); // auto-refresh downloads
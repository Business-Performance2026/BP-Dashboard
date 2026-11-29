/* Business Performance Platform — v1
   12-Week Plan + PAM Documentation. Runs in Preview mode (browser storage) or Firebase mode. */
(function(){
"use strict";

/* ================= helpers ================= */
const $=s=>document.querySelector(s);
const esc=v=>String(v==null?"":v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const clone=o=>JSON.parse(JSON.stringify(o));
const fmt=v=>v==null||isNaN(v)?"—":(Math.round(v*10)/10).toFixed(1)+"%";
const pctTxt=v=>v==null?"-":(Math.round(v*100)/100)+"%";
const today=()=>new Date().toISOString().slice(0,10);
const nowStr=()=>new Date().toLocaleString("en-GB",{day:"numeric",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit"});
const t=window.T;
let lang=(()=>{try{return localStorage.getItem("bpp.lang")||"en"}catch(e){return "en"}})();
T.set(lang);

const ICON={
 home:'<path d="M3 9.5L10 3.5l7 6V17h-4.5v-4.5h-5V17H3z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>',
 cal:'<rect x="3" y="4.5" width="14" height="12.5" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M3 8h14M7 3v3M13 3v3M6 11h1.5M9.3 11h1.5M12.5 11H14M6 14h1.5M9.3 14h1.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>',
 layers:'<path d="M10 3l7 3.5-7 3.5-7-3.5zM3 10l7 3.5 7-3.5M3 13.5L10 17l7-3.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>',
 docs:'<path d="M5 2.5h7l3.5 3.5v11.5H5z M12 2.5V6h3.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>',
 rep:'<path d="M5 2.5h7l3.5 3.5v11.5H5z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M8 14v-2M10.5 14V9.5M13 14v-3.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>',
 bars:'<path d="M4 17V9M10 17V4M16 17v-6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
 up:'<path d="M10 13V3.5M6 7.3l4-4 4 4M3.5 12.5v4h13v-4" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',
 set:'<circle cx="10" cy="10" r="2.6" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M10 2.5v2.2M10 15.3v2.2M2.5 10h2.2M15.3 10h2.2M4.7 4.7l1.6 1.6M13.7 13.7l1.6 1.6M4.7 15.3l1.6-1.6M13.7 6.3l1.6-1.6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>',
 target:'<circle cx="10" cy="10" r="7" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="10" cy="10" r="3.6" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M10 10l6-6M14 4h2v2" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round"/>',
 shield:'<path d="M10 2.8l6 2.4v4.6c0 3.6-2.6 6.2-6 7.4-3.4-1.2-6-3.8-6-7.4V5.2z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><path d="M7.3 10l2 2 3.6-4" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>',
 users:'<circle cx="8" cy="7" r="3" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M2.5 17c.8-3 3-4.5 5.5-4.5s4.7 1.5 5.5 4.5M13.5 4.5a2.7 2.7 0 010 5.2M15.5 12.8c1 .7 1.7 2 2 3.7" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>',
 drop:'<path d="M10 2.5c3 4 5 6.6 5 9.2a5 5 0 01-10 0c0-2.6 2-5.2 5-9.2z" fill="none" stroke="currentColor" stroke-width="1.5"/>',
 pin:'<path d="M10 17.5s5.5-5.2 5.5-9.3a5.5 5.5 0 00-11 0c0 4.1 5.5 9.3 5.5 9.3z" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="10" cy="8.2" r="2" fill="none" stroke="currentColor" stroke-width="1.5"/>',
 tank:'<path d="M3 8.5L10 4l7 4.5M4.5 8.5V16h11V8.5M7.5 16v-4h5v4" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>',
 leaf:'<path d="M4 16c0-7 4.5-11 12-11.5C15.5 12 11.5 16 4 16zM4 16l6-6" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>',
 filter:'<path d="M3 4h14l-5.5 6.5V16l-3 1.5v-7z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>',
 search:'<circle cx="8.8" cy="8.8" r="5.3" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12.8 12.8l4 4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
 bell:'<path d="M5 14V9a5 5 0 0110 0v5l1.5 1.5h-13zM8 17.5h4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>',
 out:'<path d="M8 4H4.5v12H8M12 6.5L15.5 10 12 13.5M15.5 10H7.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>',
 menu:'<path d="M3 5.5h14M3 10h14M3 14.5h14" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
 plus:'<path d="M10 4v12M4 10h12" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
 edit:'<path d="M4 16l1-4 8.5-8.5 3 3L8 15z M11.5 5.5l3 3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>',
 globe:'<circle cx="10" cy="10" r="7.2" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M2.8 10h14.4M10 2.8c2.2 2.2 2.2 12.2 0 14.4M10 2.8c-2.2 2.2-2.2 12.2 0 14.4" fill="none" stroke="currentColor" stroke-width="1.3"/>'
};
const ic=(k,s=18)=>`<svg viewBox="0 0 20 20" width="${s}" height="${s}" aria-hidden="true">${ICON[k]||""}</svg>`;
const LOGO=(s=44)=>`<svg width="${s}" height="${s*52/46}" viewBox="0 0 46 52" aria-hidden="true"><defs><linearGradient id="lg${s}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F3D88E"/><stop offset=".55" stop-color="#C9A24A"/><stop offset="1" stop-color="#8E6A22"/></linearGradient></defs><path d="M23 2C31 13 40 22 40 32a17 17 0 01-34 0C6 22 15 13 23 2z" fill="url(#lg${s})"/><path d="M27 18c4 5 6 9 6 13a10 10 0 01-6 9c2-5 2-10 0-22z" fill="#fff" opacity=".55"/></svg>`;

function toast(msg){const el=$("#toast");el.textContent=msg;el.hidden=false;clearTimeout(toast._t);toast._t=setTimeout(()=>el.hidden=true,2600)}
function download(blob,name){const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1500)}

/* ================= storage ================= */
const Store={
  mode:"local", user:null, db:null, auth:null,
  fbReady(){const c=window.FIREBASE_CONFIG||{};return !!(c.apiKey&&c.projectId)},
  async loadScript(src){return new Promise((res,rej)=>{const s=document.createElement("script");s.src=src;s.onload=res;s.onerror=rej;document.head.appendChild(s)})},
  async init(){
    if(this.fbReady()){
      const base="lib/"; // Firebase 10.12.2 compat builds, bundled with the app
      if(!window.firebase){await this.loadScript(base+"firebase-app-compat.js");
      await this.loadScript(base+"firebase-auth-compat.js");
      await this.loadScript(base+"firebase-firestore-compat.js");}
      firebase.initializeApp(window.FIREBASE_CONFIG);
      this.auth=firebase.auth(); this.db=firebase.firestore(); this.mode="firebase";
    }
  },
  onAuth(cb){
    if(this.mode==="firebase"){this.auth.onAuthStateChanged(u=>{this.user=u?{email:u.email,uid:u.uid}:null;cb(this.user)})}
    else{let u=null;try{u=JSON.parse(sessionStorage.getItem("bpp.user")||"null")}catch(e){}this.user=u;cb(u)}
  },
  async signIn(email,pass){
    if(this.mode==="firebase"){await this.auth.signInWithEmailAndPassword(email,pass);return}
    if(!email||!pass) throw new Error(t("Enter your email and password."));
    this.user={email};try{sessionStorage.setItem("bpp.user",JSON.stringify(this.user))}catch(e){}
  },
  async resetPassword(email){if(this.mode==="firebase") await this.auth.sendPasswordResetEmail(email); else throw new Error(t("Password reset works once Firebase is connected."))},
  async signOut(){if(this.mode==="firebase") await this.auth.signOut(); try{sessionStorage.removeItem("bpp.user")}catch(e){} this.user=null},
  async load(){
    if(this.mode==="firebase"){
      const ref=this.db.collection("bpp").doc("main");const snap=await ref.get();
      if(snap.exists){const d=snap.data();return JSON.parse(d.json)}
      const s=clone(window.SEED);await ref.set({json:JSON.stringify(s),updated:new Date().toISOString()});return s;
    }
    try{const raw=localStorage.getItem("bpp.data");if(raw)return JSON.parse(raw)}catch(e){}
    return clone(window.SEED);
  },
  async save(state){
    state.updated=new Date().toISOString();
    if(this.mode==="firebase"){await this.db.collection("bpp").doc("main").set({json:JSON.stringify(state),updated:state.updated,by:this.user&&this.user.email||""});return}
    try{localStorage.setItem("bpp.data",JSON.stringify(state))}catch(e){}
  }
};

/* ================= state & calculations ================= */
let S=null;                     // app data
const VIEWS={},BIND={};
const UI={view:"dashboard",sprint:null,open:{},docF:{section:"",type:"",focal:"",status:"",q:""},planF:{status:"",dep:""},rep:{type:"sprint",sprint:null},imp:null,menu:false};
let saveTimer=null;
function persist(msg){clearTimeout(saveTimer);saveTimer=setTimeout(async()=>{try{await Store.save(S);toast(msg||t("Saved"))}catch(e){toast(t("Could not save: ")+fbMsg(e))}},350)}
function log(text,kind){S.log=S.log||[];S.log.unshift({at:new Date().toISOString(),by:Store.user&&Store.user.email||"",text,kind:kind||"info"});S.log=S.log.slice(0,300)}

const sprints=()=>S.cycle.sprints;
function defaultSprint(){const d=today();const sp=sprints();for(const s of sp){if(d<=s.due)return s.n}return sp[sp.length-1].n}
const target=n=>n/sprints().length*100;
function pv(n,taskId){const p=S.progress[n]&&S.progress[n][taskId];return p||{v:0,j:""}}
function goalAvg(g,n){const vals=g.tasks.map(tk=>pv(n,tk.id).v).filter(v=>v!=null);if(!vals.length)return null;return vals.reduce((a,b)=>a+b,0)/vals.length}
function cycleAvg(n){const a=S.goals.map(g=>goalAvg(g,n)).filter(v=>v!=null);return a.length?a.reduce((x,y)=>x+y,0)/a.length:0}
function status(v,n){if(v==null)return "gray";if(v>=99.95)return "done";const tg=target(n);if(v>=tg-0.5)return "ok";if(v>=tg-10.5)return "warn";return "bad"}
const SLBL={done:"Completed",ok:"On Track",warn:"At Risk",bad:"Delayed",gray:"No data"};
const SCOL={done:"#2E9E44",ok:"#1E63C8",warn:"#E8821E",bad:"#D23B2E",gray:"#9AA6BA"};
const stPill=s=>`<span class="st ${s}">${s==="done"?"✓":'<span class="dot"></span>'} ${t(SLBL[s])}</span>`;
const depCls=d=>/External/i.test(d)?"ext":(/SCM/i.test(d)?"scm":"");
const sprintHasData=n=>!!S.progress[n]&&Object.keys(S.progress[n]).length>0;
// Each goal's tasks are spread over the sprints (6 tasks = one per sprint). A task is due by its sprint.
function dueSprint(taskId){const f=findTask(taskId);if(!f.g)return 1;const m=f.g.tasks.length,N=sprints().length,i=f.g.tasks.indexOf(f.tk);return Math.min(N,Math.ceil((i+1)*N/m))}
const needsJust=(n,taskId)=>{const p=pv(n,taskId);return p.v!=null&&p.v<100&&dueSprint(taskId)<=n&&!String(p.j||"").trim()};
function goalIcon(g){const s=g.title.toLowerCase();if(/reservoir/.test(s))return "tank";if(/gis/.test(s))return "pin";if(/climate/.test(s))return "leaf";if(/filter|variation/.test(s))return "filter";if(/register/.test(s))return "layers";if(/water|wastewater|nrw|wellfield/.test(s))return "drop";return "target"}
const sections=()=>{const order=["Asset Planning","Asset Engineering","Asset Performance","RDI","SMAC"];const ex=[...new Set(S.docs.map(d=>d.section))];return order.filter(x=>ex.includes(x)).concat(ex.filter(x=>!order.includes(x)))};
const uniq=k=>[...new Set(S.docs.map(d=>d[k]).filter(Boolean))].sort();

/* ================= rendering shell ================= */
const NAV=[["dashboard","home","Dashboard"],["plan","cal","12-Week Plan"],["docs","docs","PAM Documentation"],0,["reports","rep","Reports"],["import","up","Data Import"],["settings","set","Settings"]];
const TITLES={dashboard:"Business Performance Overview",plan:"12-Week Plan",docs:"PAM Documentation",reports:"Reports",import:"Data Import",settings:"Settings"};

function render(){
  document.documentElement.lang=lang;document.documentElement.dir=lang==="ar"?"rtl":"ltr";
  if(!Store.user){renderLogin();return}
  if(!S){$("#root").innerHTML=`<div class="empty" style="padding:80px">${t("Loading…")}</div>`;return}
  const v=UI.view, big=v==="dashboard";
  const n=UI.sprint, sp=sprints().find(s=>s.n===n);
  const initials=(Store.user.email||"U").slice(0,2).toUpperCase();
  const sprintSel=`<label class="pick">${ic("cal")}<span>${esc(S.cycle.name)} ·</span><select id="pickSprint" aria-label="${t("Sprint")}">${sprints().map(s=>`<option value="${s.n}" ${s.n===n?"selected":""}>${t("Sprint")} ${s.n}</option>`).join("")}</select></label>`;
  $("#root").innerHTML=`<div class="app ${UI.menu?"menu-open":""}">
  <aside class="side"><div class="brand">${LOGO(44)}<b>Business<br>Performance<br>Platform</b></div>
   ${NAV.map(x=>x?`<a class="nav ${x[0]===v?"on":""}" href="#${x[0]}">${ic(x[1],19)}${t(x[2])}</a>`:"<hr>").join("")}
   <div class="mode">${Store.mode==="firebase"?`<b>${t("Live")}</b> · Firebase`:`<b>${t("Preview mode")}</b><br>${t("Data is saved in this browser only.")}`}</div>
   <div class="sky"></div></aside>
  <div class="main">
   <div class="banner ${big?"":"sm"}">
    <button class="ibtn menu-btn" id="menuBtn" aria-label="Menu">${ic("menu",20)}</button>
    <div style="min-width:0">${big?`<div class="hi">${t(greet())}, ${esc(nameOf(Store.user.email))}</div>`:""}<h1>${t(TITLES[v])}</h1>
     <div class="meta">${esc(S.cycle.name)} &nbsp;|&nbsp; ${big?t("12-Week Plan"):`${t("Sprint")} ${n} · <span class="ltr">${esc(shortPeriod(sp))}</span>`}</div></div>
    <div class="right"><div class="icons">
      <button class="ibtn lang" id="langBtn" title="${lang==="en"?"العربية":"English"}">${ic("globe",17)}${lang==="en"?"عربي":"EN"}</button>
      <button class="ibtn" id="bellBtn" title="${t("Needs attention")}">${ic("bell",19)}${alerts().length?"<em></em>":""}</button>
      <button class="ibtn" id="outBtn" title="${t("Sign out")}">${ic("out",19)}</button>
      <span class="avatar" title="${esc(Store.user.email)}">${esc(initials)}</span></div>
      <div class="picks">${sprintSel}<span class="pick ltr">${esc(rangeTxt())}</span></div></div>
   </div>
   <div class="content" id="view">${VIEWS[v]()}</div>
  </div></div>`;
  bindShell();BIND[v]&&BIND[v]();
}
function greet(){const h=new Date().getHours();return h<12?"Good Morning":(h<17?"Good Afternoon":"Good Evening")}
function nameOf(e){const n=(e||"").split("@")[0].replace(/[._]/g," ");return n.replace(/\b\w/g,c=>c.toUpperCase())}
function fmtDate(iso){const d=new Date(iso+"T00:00:00");return d.toLocaleDateString("en-GB",{day:"numeric",month:"short"})}
function rangeTxt(){return fmtDate(S.cycle.start)+" – "+fmtDate(S.cycle.end)+" "+S.cycle.end.slice(0,4)}
function shortPeriod(sp){return sp?fmtDate(sp.start)+" – "+fmtDate(sp.end)+" "+sp.end.slice(0,4):""}
function bindShell(){
  $("#langBtn").onclick=()=>{lang=lang==="en"?"ar":"en";try{localStorage.setItem("bpp.lang",lang)}catch(e){}T.set(lang);render()};
  $("#outBtn").onclick=async()=>{await Store.signOut();S=null;render()};
  $("#bellBtn").onclick=()=>showAlerts();
  $("#menuBtn").onclick=()=>{UI.menu=!UI.menu;render()};
  $("#pickSprint").onchange=e=>{UI.sprint=+e.target.value;render()};
  document.querySelectorAll(".nav").forEach(a=>a.addEventListener("click",()=>{UI.menu=false}));
}
function alerts(){
  const n=UI.sprint,out=[];
  S.goals.forEach(g=>{g.tasks.forEach((tk,i)=>{if(needsJust(n,tk.id))out.push({k:"warn",text:`${g.no}.${i+1} ${tk.title} — ${t("justification missing")}`,goal:g.id})})});
  const sp=sprints().find(s=>s.n===n);const days=Math.round((new Date(sp.due)-new Date(today()))/864e5);
  if(days>=0&&days<=7)out.unshift({k:"due",text:`${t("Sprint")} ${n} ${t("report due")} ${sp.deadline} (${days} ${t("days")})`});
  const outd=S.docs.filter(d=>d.status!=="Updated").length;if(outd)out.push({k:"doc",text:`${outd} ${t("PAM documents outdated")}`});
  return out;
}
function showAlerts(){const a=alerts();modal(t("Needs attention"),a.length?`<div class="upd">${a.map(x=>`<div>${x.k==="doc"?ic("docs",18):`<span style="color:${x.k==="due"?"#1E63C8":"#E8821E"}">${ic(x.k==="due"?"cal":"bell",18)}</span>`}<span>${esc(x.text)}</span><small></small></div>`).join("")}</div>`:`<div class="empty">${t("Nothing needs attention.")}</div>`,null)}

/* ================= login ================= */
function renderLogin(){
  const bars=S?"" :"";
  $("#root").innerHTML=`<div class="login"><div class="login-l"><div style="display:flex;gap:14px;align-items:center">${LOGO(46)}<b style="color:#fff;font-size:22px;line-height:1.15">Business Performance<br>Platform</b></div>
   <div class="grow"></div><h2>${t("Documents, sprint plans and CEO reports in one place.")}</h2>
   <p>${t("Planning & Asset Management · track PAM documentation with every section, update the 12-week plan sprint by sprint, and export the sprint report in the official form.")}</p></div>
  <div class="login-r"><form class="form" id="loginForm" novalidate>
   <div style="display:flex;justify-content:flex-end"><button type="button" class="btn sm" id="langBtn2">${ic("globe",16)} ${lang==="en"?"عربي":"English"}</button></div>
   <div><h2>${t("Sign in")}</h2><p style="margin-top:4px">${t("Use the work email your admin registered.")}</p></div>
   ${Store.mode==="local"?`<div class="note">${t("Preview mode: any email and password will open the app. Real accounts start once Firebase is connected.")}</div>`:""}
   <div class="field"><label for="em">${t("Email")}</label><input class="in ltr" id="em" type="email" autocomplete="username" placeholder="name@company.om" required></div>
   <div class="field"><label for="pw">${t("Password")}</label><input class="in" id="pw" type="password" autocomplete="current-password" required></div>
   <div class="err" id="lerr" hidden></div>
   <button class="btn gold" type="submit" style="justify-content:center;padding:12px;font-size:15px">${t("Sign in")}</button>
   <button class="btn" type="button" id="forgot" style="justify-content:center;border:0">${t("Forgot password?")}</button>
  </form></div></div>`;
  $("#langBtn2").onclick=()=>{lang=lang==="en"?"ar":"en";try{localStorage.setItem("bpp.lang",lang)}catch(e){}T.set(lang);render()};
  $("#loginForm").onsubmit=async e=>{e.preventDefault();const er=$("#lerr");er.hidden=true;
    try{await Store.signIn($("#em").value.trim(),$("#pw").value);if(Store.mode==="local")await boot()}catch(x){er.textContent=fbMsg(x);er.hidden=false}};
  $("#forgot").onclick=async()=>{const er=$("#lerr");try{await Store.resetPassword($("#em").value.trim());er.textContent=t("Reset email sent.");er.hidden=false}catch(x){er.textContent=fbMsg(x);er.hidden=false}};
}

/* ================= dashboard ================= */
function donut(segs,center,label,size=150){
  const r=size/2-14,c=2*Math.PI*r,tot=segs.reduce((a,s)=>a+s[1],0)||1;let off=0,g="";
  segs.forEach(s=>{const l=c*s[1]/tot;if(l>0)g+=`<circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="${s[0]}" stroke-width="20" stroke-dasharray="${l} ${c}" stroke-dashoffset="${-off}" transform="rotate(-90 ${size/2} ${size/2})"/>`;off+=l});
  return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" style="flex:none" role="img"><circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="#EDF0F5" stroke-width="20"/>${g}<text x="${size/2}" y="${size/2+4}" text-anchor="middle" font-size="26" font-weight="700" fill="#14244A">${center}</text><text x="${size/2}" y="${size/2+24}" text-anchor="middle" font-size="13" fill="#14244A">${label}</text></svg>`;
}

VIEWS.dashboard=()=>{
  const n=UI.sprint,cur=cycleAvg(n),tg=target(n);
  const st={done:0,ok:0,warn:0,bad:0,gray:0};S.goals.forEach(g=>st[status(goalAvg(g,n),n)]++);
  const onTrack=st.done+st.ok;
  const upd=S.docs.filter(d=>d.status==="Updated").length,tot=S.docs.length;
  const sp=sprints().find(s=>s.n===n);
  const diff=cur-tg;
  const k=(icon,lab,val,sub,cls)=>`<div class="card kc"><span class="ki">${ic(icon,54)}</span><div style="min-width:0"><div class="lab">${lab}</div><div class="val num">${val}</div><div class="sub ${cls||""}">${sub}</div></div></div>`;
  const kpis=`<div class="grid g4">
   ${k("target",t("Overall Progress"),fmt(cur),`${diff>=-0.05?"▲":"▼"} ${Math.abs(diff).toFixed(1)} ${t("pts vs. target")} ${fmt(tg)}`,diff>=-0.05?"up":"down")}
   ${k("layers",t("Projects"),S.goals.length,`${onTrack} ${t("On Track")} | ${st.bad} ${t("Delayed")} | ${st.warn} ${t("At Risk")}`)}
   ${k("docs",t("PAM Documents"),tot,`${upd} ${t("Updated")} | ${tot-upd} ${t("Outdated")}`)}
   ${k("cal",t("Next Submission"),`<span style="font-size:24px">${esc(sp.deadline.replace(/ \d{4}$/,""))}</span>`,`${t("Sprint")} ${n} ${t("report")} · CEO ${esc(sp.ceo)}`)}</div>`;
  // task breakdown
  const cnt={done:0,prog:0,ns:0,na:0};S.goals.forEach(g=>g.tasks.forEach(tk=>{const v=pv(n,tk.id).v;if(v==null)cnt.na++;else if(v>=100)cnt.done++;else if(v>0)cnt.prog++;else cnt.ns++}));
  const cyc=`<div class="card"><h3>${esc(S.cycle.name)} – ${t("Progress")}<span class="aside">${t("Sprint")} ${n}</span></h3><div class="donutrow">${donut([["#2E9E44",cnt.done],["#3D86E6",cnt.prog],["#E8821E",cnt.ns],["#9AA6BA",cnt.na]],fmt(cur),t("Overall"))}
    <div class="lg"><div><i style="background:#2E9E44"></i>${t("Completed tasks")}<b class="num">${cnt.done}</b></div><div><i style="background:#3D86E6"></i>${t("In progress")}<b class="num">${cnt.prog}</b></div><div><i style="background:#E8821E"></i>${t("Not started")}<b class="num">${cnt.ns}</b></div><div><i style="background:#9AA6BA"></i>${t("Not applicable")}<b class="num">${cnt.na}</b></div></div></div></div>`;
  const N=sprints().length,curIdx=sprints().findIndex(s=>s.n===n);
  const chev=`<div class="card"><h3>${t("Sprint Timeline")} (${N} ${t("Sprints")} – ${N*2} ${t("Weeks")})</h3><div class="chev"><span class="flag" style="left:${lang==="ar"?100-((curIdx+.5)/N)*100:((curIdx+.5)/N)*100}%">${t("Selected Sprint")}</span>
    ${sprints().map((s,i)=>{const has=sprintHasData(s.n);const cls=s.n===n?"cur":(has&&s.n<n?"done":(has?"done":"next"));return `<button data-sp="${s.n}" class="${cls}" title="${t("Sprint")} ${s.n}"><b>S${s.n}</b><small>W${i*2+1}–W${i*2+2}</small><strong class="num">${has?fmt(cycleAvg(s.n)):"—"}</strong></button>`}).join("")}</div>
    <div class="chevfoot">${sprints().map(s=>`<span>${s.n===n?`<b style="color:#1E63C8">${t("Due")} ${esc(fmtDate(s.due))}</b>`:(sprintHasData(s.n)?`<b style="color:#24903A">✓ ${t("Has data")}</b>`:"🔒 "+esc(fmtDate(s.start)))}</span>`).join("")}</div>
    <div style="font-size:12px;color:var(--mut);margin-top:10px">${t("Cumulative average of all projects at the end of each sprint. Click a sprint to view it.")}</div></div>`;
  const docd=`<div class="card"><h3>${t("PAM Documentation Status")}</h3><div class="donutrow">${donut([["#2E9E44",upd],["#E8821E",tot-upd]],Math.round(upd/(tot||1)*100)+"%",t("Updated"))}
    <div class="lg"><div><i style="background:#2E9E44"></i>${t("Updated")}<b class="num">${upd}</b></div><div><i style="background:#E8821E"></i>${t("Outdated")}<b class="num">${tot-upd}</b></div></div></div></div>`;
  const prev=n>1?n-1:null;
  const rows=S.goals.map(g=>{const v=goalAvg(g,n),s=status(v,n),d=prev?(v||0)-(goalAvg(g,prev)||0):0;
    const tr=!prev?"":(d>8?`<span style="color:#2E9E44">↗</span>`:(d>0.05?`<span style="color:#56627A">→</span>`:(v>=99.95?`<span style="color:#2E9E44">✓</span>`:`<span style="color:#D23B2E">↘</span>`)));
    return {g,v,s,html:`<tr class="click" data-goal="${g.id}"><td style="color:var(--navy)">${ic(goalIcon(g),18)}</td><td title="${esc(g.title)}"><span class="pn">${g.no}. ${esc(g.title)}</span></td><td><div class="pbx"><span class="bar"><i style="width:${v||0}%;background:${SCOL[s]}"></i></span><b class="num">${fmt(v)}</b></div></td><td>${stPill(s)}</td><td style="font-size:17px;text-align:center">${tr}</td></tr>`}});
  const order={bad:0,warn:1,ok:2,done:3,gray:4};rows.sort((a,b)=>order[a.s]-order[b.s]||(a.v||0)-(b.v||0));
  const ptab=`<div class="card"><h3>${t("Projects Status")} (${S.goals.length})<span class="aside">${t("Sprint")} ${n}${prev?` · ${t("trend vs. Sprint")} ${prev}`:""}</span></h3><div class="scrolly"><table class="pt"><colgroup><col style="width:30px"><col><col style="width:136px"><col style="width:108px"><col style="width:40px"></colgroup><thead><tr><th></th><th>${t("Project")}</th><th>${t("Progress")}</th><th>${t("Status")}</th><th>${t("Trend")}</th></tr></thead><tbody>${rows.map(r=>r.html).join("")}</tbody></table></div>
    <a class="btn sm" href="#plan" style="margin-top:12px;border:0;padding-inline-start:0">${t("View all projects")} →</a></div>`;
  const types={};S.docs.forEach(d=>{types[d.type]=types[d.type]||{n:0,o:0};types[d.type].n++;if(d.status!=="Updated")types[d.type].o++});
  const TI={Format:"docs",Procedure:"layers",Guideline:"pin",Manual:"rep",Specification:"set",Policy:"shield"};
  const dtype=`<div class="card"><h3>${t("PAM Documents by Type")}<span class="aside">${tot} ${t("documents")}</span></h3><div class="rows">${Object.entries(types).sort((a,b)=>b[1].n-a[1].n).map(([ty,x])=>`<button class="rowtile light" data-dtype="${esc(ty)}">${ic(TI[ty]||"docs",20)}<span style="color:var(--navy);font-size:13.5px;font-weight:500;text-align:start">${esc(ty)}</span><b class="num">${x.n}</b><span>${x.o} ${t("outdated")}</span></button>`).join("")}</div></div>`;
  const SECC=["linear-gradient(135deg,#3A86E8,#1E5FC2)","linear-gradient(135deg,#3CAE62,#24894A)","linear-gradient(135deg,#D6AE57,#AE8433)","linear-gradient(135deg,#8E5CC8,#6B3FA8)","linear-gradient(135deg,#2B3F73,#14244A)","linear-gradient(135deg,#4E9AA8,#2C6E7A)"];
  const SECI=["cal","set","bars","target","shield","docs"];
  const dsec=`<div class="card"><h3>${t("PAM Documents by Section")}<span class="aside">${t("updated / total")}</span></h3><div class="rows">${sections().map((s,i)=>{const nn=S.docs.filter(d=>d.section===s).length,u=S.docs.filter(d=>d.section===s&&d.status==="Updated").length;return `<button class="rowtile" data-dsec="${esc(s)}" style="background:${SECC[i%SECC.length]}">${ic(SECI[i%SECI.length],22)}<span style="font-size:13.5px;font-weight:500">${esc(s)}</span><b class="num ltr">${u} / ${nn}</b></button>`}).join("")}</div></div>`;
  // cumulative chart
  const W=520,H=230,L=40,R=16,T=26,B=28,weeks=N*2,cw=W-L-R,chh=H-T-B,x=w=>L+(w-1)*(cw/(weeks-1)),y=v=>T+chh-(v/100)*chh;let g="";
  [0,20,40,60,80,100].forEach(v=>{g+=`<line x1="${L}" x2="${W-R}" y1="${y(v)}" y2="${y(v)}" stroke="#E8ECF2"/><text x="${L-8}" y="${y(v)+4}" font-size="11" fill="#14244A" text-anchor="end">${v}%</text>`});
  for(let w=1;w<=weeks;w++)g+=`<text x="${x(w)}" y="${H-8}" font-size="11" fill="#14244A" text-anchor="middle">W${w}</text>`;
  const pts=[[1,0]].concat(sprints().filter(s=>sprintHasData(s.n)&&s.n<=n).map(s=>[s.n*2,cycleAvg(s.n)]));
  const plan=[[1,0]].concat(sprints().map(s=>[s.n*2,target(s.n)]));
  g+=`<polyline points="${plan.map(p=>x(p[0])+","+y(p[1])).join(" ")}" fill="none" stroke="#9AA6BA" stroke-width="1.6" stroke-dasharray="5 4"/>`;
  if(pts.length>1){g+=`<path d="M${x(1)},${y(0)} ${pts.map(p=>`L${x(p[0])},${y(p[1])}`).join(" ")} L${x(pts[pts.length-1][0])},${y(0)}Z" fill="#3D86E6" opacity=".18"/><polyline points="${pts.map(p=>x(p[0])+","+y(p[1])).join(" ")}" fill="none" stroke="#1E63C8" stroke-width="2.6"/>`;
    pts.forEach(p=>{g+=`<circle cx="${x(p[0])}" cy="${y(p[1])}" r="4" fill="#fff" stroke="#1E63C8" stroke-width="2"/>`});
    const lp=pts[pts.length-1];const bx=Math.min(x(lp[0])-26,W-R-52);g+=`<rect x="${bx}" y="${y(lp[1])-30}" width="52" height="21" rx="4" fill="#1E63C8"/><text x="${bx+26}" y="${y(lp[1])-15}" font-size="12.5" font-weight="700" fill="#fff" text-anchor="middle">${fmt(lp[1])}</text>`}
  const cum=`<div class="card"><h3>${t("12-Week Plan – Cumulative Progress")}<span class="aside">– – ${t("planned")}</span></h3><svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="${t("Cumulative progress")}" style="direction:ltr">${g}</svg></div>`;
  const okI='<svg width="18" height="18" viewBox="0 0 20 20"><circle cx="10" cy="10" r="9" fill="#2E9E44"/><path d="M6 10.2l2.7 2.6L14 7.5" stroke="#fff" stroke-width="2" fill="none"/></svg>';
  const wnI='<svg width="18" height="18" viewBox="0 0 20 20"><path d="M10 2l8.5 15h-17z" fill="#E8821E"/><path d="M10 8v4.2M10 14.5v.2" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>';
  const inI=`<span style="color:#1E63C8">${ic("edit",18)}</span>`;
  let ups=(S.log||[]).slice(0,5).map(l=>({i:l.kind==="warn"?wnI:(l.kind==="ok"?okI:inI),text:l.text,when:new Date(l.at).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"})}));
  if(ups.length<5){const extra=[];S.goals.forEach(g=>g.tasks.forEach((tk,i)=>{const p=pv(n,tk.id);if(p.j)extra.push({i:wnI,text:`${g.no}.${i+1} ${tk.title}: ${p.j}`,when:`${t("Sprint")} ${n}`})}));
    S.goals.forEach(g=>{if((goalAvg(g,n)||0)>=99.95)extra.push({i:okI,text:`${g.title} – ${t("completed")}`,when:`${t("Sprint")} ${n}`})});ups=ups.concat(extra).slice(0,5)}
  const ru=`<div class="card"><h3>${t("Recent Updates")}</h3><div class="upd">${ups.length?ups.map(u=>`<div>${u.i}<span>${esc(u.text)}</span><small>${esc(u.when)}</small></div>`).join(""):`<div class="empty">${t("No updates yet.")}</div>`}</div></div>`;
  const qa=`<div class="card"><h3>${t("Quick Actions")}</h3><div class="qa">
    <button data-qa="add">${ic("plus",26)}${t("Add Project")}</button><button data-qa="plan">${ic("layers",26)}${t("Update Progress")}</button>
    <button data-qa="import">${ic("up",26)}<span>${t("Import Data")}<small>(Word / Excel)</small></span></button><button data-qa="report">${ic("rep",26)}<span>${t("Generate Report")}<small>(${t("CEO Format")})</small></span></button></div></div>`;
  return `${kpis}<div class="grid g3a">${cyc}${chev}${docd}</div><div class="grid g3b">${ptab}${dtype}${dsec}</div><div class="grid g3c">${cum}${ru}${qa}</div>`;
};
BIND.dashboard=()=>{
  document.querySelectorAll("[data-sp]").forEach(b=>b.onclick=()=>{UI.sprint=+b.dataset.sp;render()});
  document.querySelectorAll("[data-goal]").forEach(r=>r.onclick=()=>{UI.open={[r.dataset.goal]:true};location.hash="plan"});
  document.querySelectorAll("[data-dtype]").forEach(b=>b.onclick=()=>{UI.docF={section:"",type:b.dataset.dtype,focal:"",status:"",q:""};location.hash="docs"});
  document.querySelectorAll("[data-dsec]").forEach(b=>b.onclick=()=>{UI.docF={section:b.dataset.dsec,type:"",focal:"",status:"",q:""};location.hash="docs"});
  document.querySelectorAll("[data-qa]").forEach(b=>b.onclick=()=>{const a=b.dataset.qa;if(a==="add")editGoal(null);else location.hash=a==="plan"?"plan":(a==="import"?"import":"reports")});
};

/* ================= 12-week plan ================= */
VIEWS.plan=()=>{
  const n=UI.sprint,tg=target(n);
  const tabs=sprints().map(s=>{const has=sprintHasData(s.n);return `<button class="tab ${s.n===n?"on":""}" data-sp="${s.n}"><b>${t("Sprint")} ${s.n}</b><small class="ltr">${esc(fmtDate(s.start))} – ${esc(fmtDate(s.end))}</small><small class="${has?"ok":""}">${has?fmt(cycleAvg(s.n)):t("No data yet")}</small></button>`}).join("");
  const F=UI.planF;
  const deps=[...new Set(S.goals.map(g=>g.dep))];
  let list=S.goals.filter(g=>(!F.dep||g.dep===F.dep)&&(!F.status||status(goalAvg(g,n),n)===F.status));
  const missing=S.goals.reduce((a,g)=>a+g.tasks.filter(tk=>needsJust(n,tk.id)).length,0);
  const tools=`<div class="card" style="padding:12px 14px"><div class="toolbar">
    <label class="filt"><span>${t("Status")}</span><select id="fSt"><option value="">${t("All")}</option>${["done","ok","warn","bad"].map(s=>`<option value="${s}" ${F.status===s?"selected":""}>${t(SLBL[s])}</option>`).join("")}</select></label>
    <label class="filt"><span>${t("Dependency")}</span><select id="fDep"><option value="">${t("All")}</option>${deps.map(d=>`<option ${F.dep===d?"selected":""}>${esc(d)}</option>`).join("")}</select></label>
    <span style="font-size:12.5px;color:var(--mut)">${S.goals.length} ${t("projects")} · ${S.goals.reduce((a,g)=>a+g.tasks.length,0)} ${t("tasks")} · ${t("target this sprint")} ${fmt(tg)}</span>
    <span class="sp"></span>
    ${n>1?`<button class="btn" id="copyPrev">${t("Copy from Sprint")} ${n-1}</button>`:""}
    <button class="btn" id="addGoal">${ic("plus",16)} ${t("Add project")}</button>
    <a class="btn pri" href="#reports">${t("Preview report")}</a></div></div>
    ${missing?`<div class="note warn">${missing} ${t("task(s) are due by this sprint but not complete and have no justification of delay. They are highlighted in red.")}</div>`:""}`;
  const items=list.map(g=>{const v=goalAvg(g,n),s=status(v,n),open=!!UI.open[g.id];
    const na=g.tasks.filter(tk=>pv(n,tk.id).v==null).length;
    const head=`<button class="proj-h" data-toggle="${g.id}" aria-expanded="${open}"><span class="no">${String(g.no).padStart(2,"0")}</span><span class="ttl">${esc(g.title)}<small>${g.tasks.length} ${t("tasks")} · ${esc(g.dep)}</small></span>
      <span class="bar pbar"><i style="width:${v||0}%;background:${SCOL[s]}"></i><b style="inset-inline-start:${tg}%"></b></span><span class="pst">${na?`<span class="st gray">${na} ${t("N/A")}</span> `:""}${stPill(s)}</span><span class="avg num">${fmt(v)}</span><span style="color:var(--mut)">${open?"▴":"▾"}</span></button>`;
    if(!open)return `<div class="proj">${head}</div>`;
    const rows=g.tasks.map((tk,i)=>{const p=pv(n,tk.id),req=needsJust(n,tk.id);return `<tr><td class="tn">${g.no}.${i+1}</td><td style="min-width:220px">${esc(tk.title)}</td><td><span class="dep ${depCls(g.dep)}">${esc(g.dep)}</span></td>
      <td><div class="pctin"><input class="in num" inputmode="decimal" data-pct="${tk.id}" value="${p.v==null?"-":Math.round(p.v*100)/100}" aria-label="${t("Progress (%)")} ${g.no}.${i+1}"><span class="bar"><i style="width:${p.v||0}%;background:${(p.v||0)>=100?"#2E9E44":"#1E63C8"}"></i></span></div></td>
      <td style="width:36%"><textarea class="in ${req?"req":""}" rows="1" data-just="${tk.id}" placeholder="${req?t("Justification required: task due by Sprint")+" "+dueSprint(tk.id):(p.v!=null&&p.v<100?t("Due in Sprint")+" "+dueSprint(tk.id):"—")}" aria-label="${t("Justification of delay")}">${esc(p.j||"")}</textarea></td></tr>`}).join("");
    const vals=g.tasks.map(tk=>pv(n,tk.id).v).filter(x=>x!=null);
    return `<div class="proj open">${head}<div class="proj-b"><div class="tablewrap"><table class="t"><thead><tr><th>#</th><th>${t("Task")}</th><th>${t("Dependency")}</th><th>${t("Progress (%)")}</th><th>${t("Justification of delay")}</th></tr></thead><tbody>${rows}</tbody></table></div>
      <div class="proj-f"><span>${t("Average")} <span class="formula ltr">(${vals.map(x=>Math.round(x*10)/10).join("+")||0}) ÷ ${vals.length||1} = ${fmt(v)}</span></span><span>${t("Type - for a task that is not applicable (e.g. moved to O&M).")}</span><span class="sp"></span><button class="btn sm" data-edit="${g.id}">${ic("edit",15)} ${t("Edit project")}</button></div></div></div>`}).join("");
  return `<div class="tabs">${tabs}</div>${tools}<div class="grid" style="gap:10px">${items||`<div class="card empty">${t("No projects match the filters.")}</div>`}</div>`;
};
BIND.plan=()=>{
  const n=UI.sprint;
  document.querySelectorAll("[data-sp]").forEach(b=>b.onclick=()=>{UI.sprint=+b.dataset.sp;render()});
  document.querySelectorAll("[data-toggle]").forEach(b=>b.onclick=()=>{UI.open[b.dataset.toggle]=!UI.open[b.dataset.toggle];render()});
  $("#fSt").onchange=e=>{UI.planF.status=e.target.value;render()};
  $("#fDep").onchange=e=>{UI.planF.dep=e.target.value;render()};
  $("#addGoal").onclick=()=>editGoal(null);
  const cp=$("#copyPrev");if(cp)cp.onclick=()=>confirmBox(t("Copy all progress and justifications from Sprint")+" "+(n-1)+" "+t("into Sprint")+" "+n+"? "+t("Current values in this sprint will be replaced."),()=>{S.progress[n]=clone(S.progress[n-1]||{});log(`${t("Sprint")} ${n}: ${t("copied from Sprint")} ${n-1}`);persist();render()});
  document.querySelectorAll("[data-edit]").forEach(b=>b.onclick=()=>editGoal(b.dataset.edit));
  const setP=(id,patch,msg)=>{S.progress[n]=S.progress[n]||{};S.progress[n][id]=Object.assign({v:0,j:""},S.progress[n][id],patch);persist(msg)};
  document.querySelectorAll("[data-pct]").forEach(inp=>inp.onchange=()=>{
    const raw=inp.value.trim();let v;if(raw==="-"||raw==="–"||raw.toLowerCase()==="n/a")v=null;else{v=parseFloat(raw.replace("%",""));if(isNaN(v)){toast(t("Enter a number from 0 to 100, or - for not applicable."));inp.value=pv(n,inp.dataset.pct).v??"-";return}v=Math.max(0,Math.min(100,v))}
    const old=pv(n,inp.dataset.pct).v;const tk=findTask(inp.dataset.pct);setP(inp.dataset.pct,{v});
    log(`${tk.label} ${t("progress")} ${pctTxt(old)} → ${pctTxt(v)} (${t("Sprint")} ${n})`,v!=null&&v>=100?"ok":"info");render()});
  document.querySelectorAll("[data-just]").forEach(tx=>{tx.onchange=()=>{const tk=findTask(tx.dataset.just);setP(tx.dataset.just,{j:tx.value.trim()});if(tx.value.trim())log(`${tk.label} ${t("justification")}: ${tx.value.trim()}`,"warn");render()};
    tx.style.height="auto";tx.style.height=Math.max(38,tx.scrollHeight+2)+"px";tx.oninput=()=>{tx.style.height="auto";tx.style.height=tx.scrollHeight+2+"px"}});
};
function findTask(id){for(const g of S.goals){const i=g.tasks.findIndex(x=>x.id===id);if(i>=0)return {g,tk:g.tasks[i],label:`${g.no}.${i+1}`}}return {label:id}}
function editGoal(id){
  const g=id?S.goals.find(x=>x.id===id):{id:"g"+Date.now(),no:Math.max(0,...S.goals.map(x=>x.no))+1,title:"",dep:"Internal",tasks:Array.from({length:6},(_,i)=>({id:"t"+Date.now()+"_"+i,title:""}))};
  const deps=["Internal","Internal + SCM","Internal/External","External"];
  const body=`<div class="field"><label for="gNo">${t("Goal no.")}</label><input class="in" id="gNo" type="number" min="1" value="${g.no}"></div>
   <div class="field"><label for="gT">${t("Project / goal title")}</label><input class="in" id="gT" value="${esc(g.title)}"></div>
   <div class="field"><label for="gD">${t("Dependency")}</label><select class="in" id="gD">${[...new Set(deps.concat([g.dep]))].map(d=>`<option ${d===g.dep?"selected":""}>${esc(d)}</option>`).join("")}</select></div>
   <div class="field"><label>${t("Tasks (one per line)")}</label><textarea class="in" id="gTasks" rows="7">${esc(g.tasks.map(x=>x.title).join("\n"))}</textarea></div>
   ${id?`<button class="btn danger" id="gDel" type="button">${t("Delete project")}</button>`:""}`;
  modal(id?t("Edit project"):t("Add project"),body,()=>{
    const title=$("#gT").value.trim();if(!title){toast(t("Enter a project title."));return false}
    const lines=$("#gTasks").value.split("\n").map(s=>s.trim()).filter(Boolean);if(!lines.length){toast(t("Add at least one task."));return false}
    g.no=+$("#gNo").value||g.no;g.title=title;g.dep=$("#gD").value;
    g.tasks=lines.map((ttl,i)=>g.tasks[i]?Object.assign(g.tasks[i],{title:ttl}):{id:g.id+"."+Date.now()+i,title:ttl});
    if(!id){S.goals.push(g);UI.open={[g.id]:true}}
    S.goals.sort((a,b)=>a.no-b.no);log(`${id?t("Project edited"):t("Project added")}: ${g.title}`);persist();render();return true});
  const del=$("#gDel");if(del)del.onclick=()=>{closeModal();confirmBox(t("Delete this project and all its progress?"),()=>{S.goals=S.goals.filter(x=>x.id!==id);log(`${t("Project deleted")}: ${g.title}`,"warn");persist();render()})};
}

/* ================= PAM documents ================= */
function docList(){const F=UI.docF,q=F.q.toLowerCase();return S.docs.filter(d=>(!F.section||d.section===F.section)&&(!F.type||d.type===F.type)&&(!F.focal||d.focal===F.focal)&&(!F.status||d.status===F.status)&&(!q||(d.title+" "+d.number+" "+(d.comment||"")).toLowerCase().includes(q)))}
VIEWS.docs=()=>{
  const F=UI.docF,secs=sections();
  const tile=(s,label)=>{const arr=s?S.docs.filter(d=>d.section===s):S.docs,u=arr.filter(d=>d.status==="Updated").length;return `<button class="${F.section===s?"on":""}" data-sec="${esc(s)}"><small>${esc(label)}</small><b class="num">${arr.length}</b><small>${u} ${t("updated")} · <span class="o">${arr.length-u} ${t("outdated")}</span></small></button>`};
  const list=docList();
  const sel=(id,label,key,opts)=>`<label class="filt"><span>${label}</span><select id="${id}"><option value="">${t("All")}</option>${opts.map(o=>`<option ${F[key]===o?"selected":""}>${esc(o)}</option>`).join("")}</select></label>`;
  const rows=list.map(d=>`<tr><td class="num" style="color:var(--mut)">${S.docs.indexOf(d)+1}</td><td class="docnum">${esc(d.number)}</td><td style="min-width:240px">${esc(d.title)}</td><td>${esc(d.type)}</td><td>${esc(d.section)}</td><td style="color:#3E525C">${esc(d.focal)}</td>
    <td><select class="stsel ${esc(d.status)}" data-st="${d.id}" aria-label="${t("Status")}">${["Outdated","Updated"].map(s=>`<option value="${s}" ${d.status===s?"selected":""}>${t(s)}</option>`).join("")}</select></td>
    <td><input class="in cmt" data-cm="${d.id}" value="${esc(d.comment||"")}" placeholder="${t("Add comment")}" aria-label="${t("Comment")}"></td>
    <td><button class="btn sm" data-ed="${d.id}" title="${t("Edit")}">${ic("edit",15)}</button></td></tr>`).join("");
  return `<div class="secsum">${tile("",t("All sections"))}${secs.map(s=>tile(s,s)).join("")}</div>
  <div class="card" style="padding:0"><div class="toolbar" style="padding:12px 14px;border-bottom:1px solid var(--line)">
    ${sel("fType",t("Type"),"type",uniq("type"))}${sel("fFocal",t("Focal point"),"focal",uniq("focal"))}
    <label class="filt"><span>${t("Status")}</span><select id="fStat"><option value="">${t("All")}</option>${["Outdated","Updated"].map(s=>`<option value="${s}" ${F.status===s?"selected":""}>${t(s)}</option>`).join("")}</select></label>
    <label class="filt">${ic("search",15)}<input id="fQ" value="${esc(F.q)}" placeholder="${t("Search title or number…")}"></label>
    ${(F.section||F.type||F.focal||F.status||F.q)?`<button class="btn sm" id="fClear">${t("Clear filters")}</button>`:""}
    <span class="sp"></span><button class="btn" id="xlsOut">${t("Export Excel")}</button><button class="btn pri" id="addDoc">${ic("plus",16)} ${t("Add document")}</button></div>
  <div class="tablewrap" style="border-radius:0 0 14px 14px"><table class="t"><thead><tr><th>#</th><th>${t("Number")}</th><th>${t("Document title")}</th><th>${t("Type")}</th><th>${t("Section")}</th><th>${t("Focal point")}</th><th>${t("Status")}</th><th>${t("Comment")}</th><th></th></tr></thead><tbody>${rows||`<tr><td colspan="9" class="empty">${t("No documents match the filters.")}</td></tr>`}</tbody></table></div>
  <div style="padding:10px 14px;font-size:12.5px;color:var(--mut)">${t("Showing")} ${list.length} ${t("of")} ${S.docs.length}</div></div>`;
};
BIND.docs=()=>{
  document.querySelectorAll("[data-sec]").forEach(b=>b.onclick=()=>{UI.docF.section=b.dataset.sec;render()});
  const on=(id,k)=>{$(id).onchange=e=>{UI.docF[k]=e.target.value;render()}};on("#fType","type");on("#fFocal","focal");on("#fStat","status");
  let qt;$("#fQ").oninput=e=>{clearTimeout(qt);qt=setTimeout(()=>{UI.docF.q=e.target.value;render();const i=$("#fQ");i.focus();i.setSelectionRange(i.value.length,i.value.length)},300)};
  const c=$("#fClear");if(c)c.onclick=()=>{UI.docF={section:"",type:"",focal:"",status:"",q:""};render()};
  document.querySelectorAll("[data-st]").forEach(s=>s.onchange=()=>{const d=S.docs.find(x=>x.id===s.dataset.st);const old=d.status;d.status=s.value;d.changed=today();log(`${d.number} ${d.title}: ${t(old)} → ${t(d.status)}`,d.status==="Updated"?"ok":"warn");persist();render()});
  document.querySelectorAll("[data-cm]").forEach(i=>i.onchange=()=>{const d=S.docs.find(x=>x.id===i.dataset.cm);d.comment=i.value.trim();log(`${d.number}: ${t("comment")} "${d.comment}"`);persist()});
  document.querySelectorAll("[data-ed]").forEach(b=>b.onclick=()=>editDoc(b.dataset.ed));
  $("#addDoc").onclick=()=>editDoc(null);
  $("#xlsOut").onclick=()=>exportDocsXlsx(docList());
};
function editDoc(id){
  const d=id?S.docs.find(x=>x.id===id):{id:"d"+Date.now(),focal:"",section:UI.docF.section||"",division:"PAM",sub:"",type:"",title:"",number:"",status:"Outdated",comment:""};
  const dl=(lid,arr)=>`<datalist id="${lid}">${arr.map(x=>`<option value="${esc(x)}">`).join("")}</datalist>`;
  const f=(k,label,list)=>`<div class="field"><label for="d_${k}">${label}</label><input class="in" id="d_${k}" value="${esc(d[k]||"")}" ${list?`list="dl_${k}"`:""}>${list?dl("dl_"+k,list):""}</div>`;
  const body=`${f("title",t("Document title"))}<div class="grid" style="grid-template-columns:1fr 1fr;gap:12px">${f("number",t("Number"))}${f("type",t("Type"),uniq("type"))}${f("section",t("Section"),sections())}${f("focal",t("Focal point"),uniq("focal"))}${f("division",t("Division"),uniq("division"))}${f("sub",t("Sub-Division"),uniq("sub"))}</div>
   <div class="field"><label for="d_status">${t("Status")}</label><select class="in" id="d_status">${["Outdated","Updated"].map(s=>`<option value="${s}" ${d.status===s?"selected":""}>${t(s)}</option>`).join("")}</select></div>${f("comment",t("Comment"))}
   ${id?`<button class="btn danger" id="dDel" type="button">${t("Delete document")}</button>`:""}`;
  modal(id?t("Edit document"):t("Add document"),body,()=>{
    const v=k=>$("#d_"+k).value.trim();if(!v("title")){toast(t("Enter a document title."));return false}
    ["title","number","type","section","focal","division","sub","comment","status"].forEach(k=>d[k]=v(k));
    if(!id)S.docs.push(d);log(`${id?t("Document edited"):t("Document added")}: ${d.number} ${d.title}`);persist();render();return true});
  const del=$("#dDel");if(del)del.onclick=()=>{closeModal();confirmBox(t("Delete this document?"),()=>{S.docs=S.docs.filter(x=>x.id!==id);log(`${t("Document deleted")}: ${d.number} ${d.title}`,"warn");persist();render()})};
}
function exportDocsXlsx(list){
  const rows=list.map((d,i)=>({"#":i+1,"Focal Point":d.focal,"Section":d.section,"Division":d.division,"Sub-Division":d.sub,"Document Type":d.type,"Document Title":d.title,"Document Number":d.number,"Status":d.status,"Comment":d.comment||""}));
  const wb=XLSX.utils.book_new();const ws=XLSX.utils.json_to_sheet(rows);ws["!cols"]=[{wch:4},{wch:28},{wch:18},{wch:9},{wch:16},{wch:14},{wch:60},{wch:16},{wch:10},{wch:30}];
  XLSX.utils.book_append_sheet(wb,ws,"All Documents");
  sections().forEach(s=>{const r=rows.filter(x=>x.Section===s);if(r.length)XLSX.utils.book_append_sheet(wb,XLSX.utils.json_to_sheet(r),s.slice(0,31))});
  const out=XLSX.write(wb,{bookType:"xlsx",type:"array"});download(new Blob([out],{type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"}),`PAM Documents ${today()}.xlsx`);
}

/* ================= reports ================= */
VIEWS.reports=()=>{
  const R=UI.rep;if(!R.sprint)R.sprint=UI.sprint;const n=R.sprint;
  const missing=S.goals.reduce((a,g)=>a.concat(g.tasks.map((tk,i)=>needsJust(n,tk.id)?`${g.no}.${i+1}`:null).filter(Boolean)),[]);
  const opts=`<div class="card"><div class="field"><label>${t("Report")}</label>
    <button class="radio ${R.type==="sprint"?"on":""}" data-rt="sprint"><i></i>${t("Sprint progress report (CEO form)")}</button>
    <button class="radio ${R.type==="docs"?"on":""}" data-rt="docs"><i></i>${t("PAM documents status")}</button></div>
    ${R.type==="sprint"?`<div class="field" style="margin-top:8px"><label for="rSp">${t("Sprint")}</label><select class="in" id="rSp">${sprints().map(s=>`<option value="${s.n}" ${s.n===n?"selected":""}>${t("Sprint")} ${s.n} · ${esc(fmtDate(s.start))} – ${esc(fmtDate(s.end))}</option>`).join("")}</select></div>
    ${missing.length?`<div class="note warn" style="margin-top:12px">${missing.length} ${t("task(s) due but not complete have no justification")} (${missing.slice(0,6).join(", ")}${missing.length>6?"…":""}). ${t("Add them before submitting.")}</div>`:`<div class="note" style="margin-top:12px">${t("All due tasks that are not complete have a justification.")}</div>`}
    <div style="display:grid;gap:8px;margin-top:14px"><button class="btn pri" id="wordOut" style="justify-content:center">${t("Export Word (.docx)")}</button><button class="btn" id="pdfOut" style="justify-content:center">${t("Print / Save as PDF")}</button></div>
    <p style="font-size:12px;color:var(--mut);margin:10px 0 0">${t("The Word file is built from your original form, so the layout stays the same.")}</p>`
    :`<div style="display:grid;gap:8px;margin-top:14px"><button class="btn pri" id="xlsOut2" style="justify-content:center">${t("Export Excel (.xlsx)")}</button><button class="btn" id="pdfOut" style="justify-content:center">${t("Print / Save as PDF")}</button></div>`}</div>`;
  return `<div class="rep">${opts}<div class="paper-wrap">${R.type==="sprint"?sprintPaper(n):docsPaper()}</div></div>`;
};
function sprintPaper(n){
  const sp=sprints().find(s=>s.n===n),c=S.cycle;let body="";
  S.goals.forEach(g=>{const avg=goalAvg(g,n);g.tasks.forEach((tk,i)=>{const p=pv(n,tk.id);
    body+=`<tr>${i===0?`<td class="c g" rowspan="${g.tasks.length}">${g.no}</td><td class="g" rowspan="${g.tasks.length}">${esc(g.title)}</td>`:""}<td>${g.no}.${i+1}) ${esc(tk.title)}</td>${i===0?`<td class="c" rowspan="${g.tasks.length}">${esc(g.dep)}</td>`:""}<td class="c">${pctTxt(p.v)}</td>${i===0?`<td class="c g" rowspan="${g.tasks.length}">${avg==null?"-":(Math.round(avg*100)/100)+"%"}</td>`:""}<td>${esc(p.j||"")}</td></tr>`})});
  return `<div class="paper"><div class="t1">${esc(c.title)}<br>Sprints' Progress Reporting Form</div>
   <table class="wt"><tr><td colspan="7" class="hd">Sprint -${n} Execution Progress Report</td></tr>
   <tr class="meta"><td colspan="3">Division: ${esc(c.division)}</td><td colspan="2">GM In Charge: ${esc(c.gm)}</td><td colspan="2">Focal Point: ${esc(c.focal)}</td></tr>
   <tr class="meta"><td colspan="3">Sprint-${n} Period: ${esc(sp.period)}</td><td colspan="2">Submission Deadline: ${esc(sp.deadline)}</td><td colspan="2">Submission: ${esc(sp.ceo)}</td></tr>
   <tr><th style="width:4%">No.</th><th style="width:21%">Goals</th><th>Tasks</th><th style="width:10%">Dependencies</th><th style="width:7%">Progress (%)</th><th style="width:7%">Average %</th><th style="width:17%">Justifications Of Delay (If Any)</th></tr>${body}</table></div>`;
}
function docsPaper(){
  const rows=S.docs.map((d,i)=>`<tr><td class="c">${i+1}</td><td>${esc(d.section)}</td><td>${esc(d.focal)}</td><td>${esc(d.type)}</td><td>${esc(d.title)}</td><td>${esc(d.number)}</td><td class="c">${esc(d.status)}</td><td>${esc(d.comment||"")}</td></tr>`).join("");
  const sum=sections().map(s=>{const a=S.docs.filter(d=>d.section===s),u=a.filter(d=>d.status==="Updated").length;return `<tr><td>${esc(s)}</td><td class="c">${a.length}</td><td class="c">${u}</td><td class="c">${a.length-u}</td><td class="c">${Math.round(u/a.length*100)}%</td></tr>`}).join("");
  return `<div class="paper"><div class="t1">PAM Documentation Status Report<br><span style="font-weight:400">${esc(S.cycle.division)} · ${new Date().toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"})}</span></div>
   <table class="wt" style="margin-bottom:14px;max-width:600px"><tr><th>Section</th><th>Total</th><th>Updated</th><th>Outdated</th><th>% Updated</th></tr>${sum}</table>
   <table class="wt"><tr><th>#</th><th>Section</th><th>Focal Point</th><th>Type</th><th>Document Title</th><th>Number</th><th>Status</th><th>Comment</th></tr>${rows}</table></div>`;
}
BIND.reports=()=>{
  document.querySelectorAll("[data-rt]").forEach(b=>b.onclick=()=>{UI.rep.type=b.dataset.rt;render()});
  const s=$("#rSp");if(s)s.onchange=e=>{UI.rep.sprint=+e.target.value;render()};
  const w=$("#wordOut");if(w)w.onclick=async()=>{w.disabled=true;try{await exportSprintDocx(UI.rep.sprint);toast(t("Word file ready"))}catch(e){toast(t("Export failed: ")+e.message);console.error(e)}w.disabled=false};
  const p=$("#pdfOut");if(p)p.onclick=()=>window.print();
  const x=$("#xlsOut2");if(x)x.onclick=()=>exportDocsXlsx(S.docs);
};

/* ---- Word export: fill the original form (template.docx) ---- */
const WNS="http://schemas.openxmlformats.org/wordprocessingml/2006/main";
const kids=(el,name)=>Array.from(el.childNodes).filter(c=>c.nodeType===1&&c.localName===name);
function setCellText(doc,tc,text){
  const ps=kids(tc,"p");let p=ps[0];if(!p){p=doc.createElementNS(WNS,"w:p");tc.appendChild(p)}
  ps.slice(1).forEach(x=>tc.removeChild(x));
  const runs=kids(p,"r");let r=runs.find(x=>kids(x,"t").length)||runs[0];
  runs.forEach(x=>{if(x!==r)p.removeChild(x)});
  if(!r){r=doc.createElementNS(WNS,"w:r");const ppr=kids(p,"pPr")[0];const rpr=ppr&&kids(ppr,"rPr")[0];if(rpr){const nr=doc.createElementNS(WNS,"w:rPr");Array.from(rpr.childNodes).forEach(ch=>nr.appendChild(ch.cloneNode(true)));r.appendChild(nr)}p.appendChild(r)}
  Array.from(r.childNodes).forEach(ch=>{if(ch.nodeType===1&&ch.localName!=="rPr")r.removeChild(ch)});
  const lines=String(text==null?"":text).split("\n");
  lines.forEach((ln,i)=>{if(i){r.appendChild(doc.createElementNS(WNS,"w:br"))}const tt=doc.createElementNS(WNS,"w:t");tt.setAttributeNS("http://www.w3.org/XML/1998/namespace","xml:space","preserve");tt.textContent=ln;r.appendChild(tt)});
}
async function exportSprintDocx(n){
  const buf=window.TEMPLATE_DOCX_B64?Uint8Array.from(atob(window.TEMPLATE_DOCX_B64),ch=>ch.charCodeAt(0)):await (await fetch("template.docx")).arrayBuffer();
  const zip=await JSZip.loadAsync(buf);const xml=await zip.file("word/document.xml").async("string");
  const doc=new DOMParser().parseFromString(xml,"application/xml");const body=doc.getElementsByTagNameNS(WNS,"body")[0];
  const children=Array.from(body.childNodes).filter(c=>c.nodeType===1);
  const tIdx=children.map((c,i)=>c.localName==="tbl"?i:-1).filter(i=>i>=0);
  const base=Math.min(n,tIdx.length)-1;const keepFrom=base>0?tIdx[base-1]+1:0,keepTo=tIdx[base];
  children.forEach((c,i)=>{if(c.localName==="sectPr")return;if(i<keepFrom||i>keepTo)body.removeChild(c)});
  // drop trailing page-break / section-break paragraphs at the start
  const tbl=children[keepTo];const rows=kids(tbl,"tr");
  const sp=sprints().find(s=>s.n===n),c=S.cycle;
  const tcs=r=>kids(r,"tc");
  setCellText(doc,tcs(rows[0])[tcs(rows[0]).length-1],`Sprint -${n} Execution Progress Report`);
  const r1=tcs(rows[1]);setCellText(doc,r1[0],`Division:  ${c.division}`);setCellText(doc,r1[1],`GM In Charge: ${c.gm}`);setCellText(doc,r1[2],`Focal Point : ${c.focal}`);
  const r2=tcs(rows[2]);setCellText(doc,r2[0],`Sprint-${n} Period: ${sp.period}`);setCellText(doc,r2[1],`Submission Deadline: ${sp.deadline}`);setCellText(doc,r2[2],`Submission: ${sp.ceo}`);
  // prototype rows: first task row (restart) and second (continue)
  const protoStart=rows[4],protoCont=rows[5];
  rows.slice(4).forEach(r=>tbl.removeChild(r));
  S.goals.forEach(g=>{const avg=goalAvg(g,n);g.tasks.forEach((tk,i)=>{
    const row=(i===0?protoStart:protoCont).cloneNode(true);const cs=tcs(row);const p=pv(n,tk.id);
    if(i===0){setCellText(doc,cs[0],String(g.no));setCellText(doc,cs[1],g.title);setCellText(doc,cs[3],g.dep);setCellText(doc,cs[5],avg==null?"-":(Math.round(avg*100)/100)+"%")}
    else{[0,1,3,5].forEach(k=>setCellText(doc,cs[k],""))}
    setCellText(doc,cs[2],`${g.no}.${i+1}) ${tk.title}`);setCellText(doc,cs[4],p.v==null?"-":(Math.round(p.v*100)/100)+"%");setCellText(doc,cs[6],p.j||"");
    if(g.tasks.length===1){cs.forEach(cc=>{const pr=kids(cc,"tcPr")[0];if(pr)kids(pr,"vMerge").forEach(vm=>pr.removeChild(vm))})}
    tbl.appendChild(row)})});
  zip.file("word/document.xml",new XMLSerializer().serializeToString(doc));
  const blob=await zip.generateAsync({type:"blob",mimeType:"application/vnd.openxmlformats-officedocument.wordprocessingml.document"});
  download(blob,`12 Weeks Plan ${c.name} sprint ${n} - PAM.docx`);
  log(`${t("Sprint")} ${n} ${t("report exported to Word")}`,"ok");persist(t("Word file ready"));
}

/* ================= import ================= */
async function readDocxTables(file){
  const zip=await JSZip.loadAsync(await file.arrayBuffer());const xml=await zip.file("word/document.xml").async("string");
  const doc=new DOMParser().parseFromString(xml,"application/xml");
  const txt=el=>Array.from(el.getElementsByTagNameNS(WNS,"t")).map(x=>x.textContent).join("").replace(/\s+/g," ").trim();
  return Array.from(doc.getElementsByTagNameNS(WNS,"tbl")).map(tb=>kids(tb,"tr").map(r=>kids(r,"tc").map(c=>({text:txt(c),cont:(()=>{const pr=kids(c,"tcPr")[0];const vm=pr&&kids(pr,"vMerge")[0];return !!vm&&vm.getAttributeNS(WNS,"val")!=="restart"&&vm.getAttribute("w:val")!=="restart"})()}))));
}
function parsePct(s){s=(s||"").trim();if(/^[-–]$/.test(s))return null;const m=s.match(/[\d.]+/);return m?Math.min(100,parseFloat(m[0])):0}
async function importFile(file){
  const name=file.name.toLowerCase();
  if(name.endsWith(".docx")){
    const tables=await readDocxTables(file);const sprintsFound={};
    tables.forEach(rows=>{const head=rows.slice(0,3).map(r=>r.map(c=>c.text).join(" ")).join(" ");const m=head.match(/Sprint\s*-?\s*(\d+)\s*Execution/i);if(!m)return;const n=+m[1];
      const data={};let g=null,k=0;
      rows.forEach(r=>{if(r.length<7)return;const no=r[0].text;if(/^\d+$/.test(no)&&!r[0].cont){g=+no;k=0}else if(!r[0].cont||g==null)return;
        if(!/^\d+$/.test(no)&&!r[0].cont)return;k++;const goal=S.goals.find(x=>x.no===g);const tk=goal&&goal.tasks[k-1];
        data[`${g}.${k}`]={goal:g,k,task:r[2].text,v:parsePct(r[4].text),j:r[6].text,id:tk&&tk.id,matched:!!tk}});
      sprintsFound[n]=data});
    const ns=Object.keys(sprintsFound).map(Number).sort((a,b)=>a-b);
    if(!ns.length)throw new Error(t("No sprint tables were found in this Word file."));
    UI.imp={kind:"plan",file:file.name,found:sprintsFound,sprints:ns,sel:ns.includes(UI.sprint)?UI.sprint:ns[ns.length-1],skip:{}};
  }else if(/\.(xlsx|xls|csv)$/.test(name)){
    const wb=XLSX.read(await file.arrayBuffer(),{type:"array"});
    const sh=wb.Sheets["All Documents"]||wb.Sheets[wb.SheetNames[0]];const rows=XLSX.utils.sheet_to_json(sh,{defval:""});
    const pick=(r,...ks)=>{for(const k of Object.keys(r)){const kk=k.toLowerCase().trim();if(ks.some(x=>kk===x))return String(r[k]).trim()}return ""};
    const items=rows.map(r=>({title:pick(r,"document title","title"),number:pick(r,"document number","number"),section:pick(r,"section"),focal:pick(r,"focal point","focal"),type:pick(r,"document type","type"),division:pick(r,"division"),sub:pick(r,"sub-division","sub division"),status:pick(r,"status")||"Outdated",comment:pick(r,"comment","comments")})).filter(x=>x.title);
    if(!items.length)throw new Error(t("No document rows found. The sheet needs a 'Document Title' column."));
    const changes=items.map(it=>{const d=S.docs.find(x=>x.title.trim().toLowerCase()===it.title.toLowerCase()&&(!it.number||x.number===it.number))||S.docs.find(x=>x.title.trim().toLowerCase()===it.title.toLowerCase());
      if(!d)return {kind:"new",it};const diff=[];["status","comment","focal","section","type","number"].forEach(k=>{if(it[k]&&String(d[k]||"")!==it[k])diff.push(k)});if(it.comment===""&&d.comment)diff.push("comment");return diff.length?{kind:"change",d,it,diff}:null}).filter(Boolean);
    UI.imp={kind:"docs",file:file.name,count:items.length,changes,skip:{}};
  }else if(name.endsWith(".pdf")){throw new Error(t("PDF import is planned for the next version. Please use the Word or Excel file for now."))}
  else throw new Error(t("Unsupported file. Use Word (.docx) or Excel (.xlsx)."));
}
function planChanges(){const I=UI.imp,n=I.sel,data=I.found[n];const out=[];
  Object.values(data).forEach(r=>{if(!r.matched){out.push({key:`${r.goal}.${r.k}`,r,unmatched:true});return}const cur=pv(n,r.id);const vChg=(cur.v==null?null:Math.round(cur.v*100)/100)!==(r.v==null?null:Math.round(r.v*100)/100);const jChg=(cur.j||"").trim()!==(r.j||"").trim();if(vChg||jChg)out.push({key:`${r.goal}.${r.k}`,r,cur,vChg,jChg})});return out}
VIEWS.import=()=>{
  const I=UI.imp;
  const left=`<div class="grid" style="gap:16px"><div class="card"><h3>${t("File")}</h3><label class="drop" id="drop" for="fileIn">${ic("up",30)}<b style="color:var(--navy)">${t("Drop a file here or click to choose")}</b>
     <div class="fmt"><span class="dep">Word .docx</span><span class="dep">Excel .xlsx</span><span class="dep" title="${t("Next version")}">PDF (${t("next version")})</span></div></label><input type="file" id="fileIn" accept=".docx,.xlsx,.xls,.csv,.pdf" hidden>
     ${I?`<div style="margin-top:12px;font-size:13px"><b>${esc(I.file)}</b></div>`:""}</div>
   <div class="card"><h3>${t("What you can import")}</h3><div style="font-size:13px;color:var(--mut);display:grid;gap:8px">
     <div><b style="color:var(--navy)">${t("12-Week Plan (Word)")}</b><br>${t("The sprint progress form. Each 'Sprint -N Execution Progress Report' table is read and matched by goal number and task order.")}</div>
     <div><b style="color:var(--navy)">${t("PAM Documents (Excel)")}</b><br>${t("The master sheet with a 'Document Title' column. Documents are matched by title and number.")}</div></div></div></div>`;
  let right=`<div class="card empty">${t("Choose a file to see what will change before anything is saved.")}</div>`;
  if(I&&I.kind==="plan"){
    const ch=planChanges(),sel=ch.filter(c=>!c.unmatched&&!I.skip[c.key]).length;
    const rows=ch.map(c=>{if(c.unmatched)return `<tr class="warnrow"><td></td><td class="num">${esc(c.key)}</td><td>${esc(c.r.task)}</td><td colspan="2" style="color:#7A4A0F">${t("Not matched to a task in the app. Add the task first, then import again.")}</td></tr>`;
      return `<tr><td><input type="checkbox" data-sk="${c.key}" ${I.skip[c.key]?"":"checked"} aria-label="${t("Include")}"></td><td class="num">${esc(c.key)}</td><td>${esc(c.r.task)}</td>
      <td class="num">${c.vChg?`<span class="old">${pctTxt(c.cur.v)}</span><span class="arrow">→</span><b>${pctTxt(c.r.v)}</b>`:`<span style="color:var(--mut)">${pctTxt(c.r.v)}</span>`}</td><td>${c.jChg?esc(c.r.j||t("(justification removed)")):`<span style="color:#9AA6BA">—</span>`}</td></tr>`}).join("");
    right=`<div class="card" style="padding:0"><div class="toolbar" style="padding:12px 14px;border-bottom:1px solid var(--line)"><b>${t("Review changes")}</b>
      <label class="filt"><span>${t("Sprint")}</span><select id="impSp">${I.sprints.map(s=>`<option value="${s}" ${s===I.sel?"selected":""}>${t("Sprint")} ${s}</option>`).join("")}</select></label>
      <span class="st ok">${ch.filter(c=>!c.unmatched).length} ${t("changes")}</span><span class="sp"></span>
      <button class="btn" id="impCancel">${t("Cancel")}</button><button class="btn pri" id="impApply" ${sel?"":"disabled"}>${t("Save")} ${sel} ${t("changes to Sprint")} ${I.sel}</button></div>
      <div class="found" style="padding:12px 14px"><div><b>${I.sprints.length}</b><small>${t("sprint tables found")}</small></div><div><b>${Object.keys(I.found[I.sel]).length}</b><small>${t("tasks read in Sprint")} ${I.sel}</small></div></div>
      <div class="tablewrap" style="max-height:520px;overflow:auto"><table class="t"><thead><tr><th></th><th>${t("Task")}</th><th></th><th>${t("Progress")}</th><th>${t("Justification")}</th></tr></thead><tbody>${rows||`<tr><td colspan="5" class="empty">${t("No differences. This sprint already matches the file.")}</td></tr>`}</tbody></table></div></div>`;
  }else if(I&&I.kind==="docs"){
    const sel=I.changes.filter((c,i)=>!I.skip[i]).length;
    const rows=I.changes.map((c,i)=>`<tr><td><input type="checkbox" data-sk="${i}" ${I.skip[i]?"":"checked"}></td><td>${c.kind==="new"?`<span class="st ok">${t("New")}</span>`:`<span class="st warn">${t("Change")}</span>`}</td><td class="docnum">${esc(c.it.number)}</td><td>${esc(c.it.title)}</td>
      <td>${c.kind==="new"?esc(c.it.section):c.diff.map(k=>`${t(k)}: <span class="old">${esc(c.d[k]||"—")}</span><span class="arrow">→</span><b>${esc(c.it[k]||"—")}</b>`).join("<br>")}</td></tr>`).join("");
    right=`<div class="card" style="padding:0"><div class="toolbar" style="padding:12px 14px;border-bottom:1px solid var(--line)"><b>${t("Review changes")}</b><span class="st ok">${I.count} ${t("rows read")}</span><span class="sp"></span>
      <button class="btn" id="impCancel">${t("Cancel")}</button><button class="btn pri" id="impApply" ${sel?"":"disabled"}>${t("Save")} ${sel} ${t("changes")}</button></div>
      <div class="tablewrap" style="max-height:520px;overflow:auto"><table class="t"><thead><tr><th></th><th></th><th>${t("Number")}</th><th>${t("Document title")}</th><th>${t("Change")}</th></tr></thead><tbody>${rows||`<tr><td colspan="5" class="empty">${t("No differences. The documents already match the file.")}</td></tr>`}</tbody></table></div></div>`;
  }
  return `<div class="imp">${left}${right}</div>`;
};
BIND.import=()=>{
  const fi=$("#fileIn"),dr=$("#drop");
  const go=async f=>{if(!f)return;try{await importFile(f);render()}catch(e){toast(e.message);console.error(e)}};
  fi.onchange=()=>go(fi.files[0]);
  dr.ondragover=e=>{e.preventDefault();dr.classList.add("over")};dr.ondragleave=()=>dr.classList.remove("over");
  dr.ondrop=e=>{e.preventDefault();dr.classList.remove("over");go(e.dataTransfer.files[0])};
  const I=UI.imp;if(!I)return;
  const sp=$("#impSp");if(sp)sp.onchange=e=>{I.sel=+e.target.value;I.skip={};render()};
  document.querySelectorAll("[data-sk]").forEach(c=>c.onchange=()=>{I.skip[c.dataset.sk]=!c.checked;render()});
  $("#impCancel").onclick=()=>{UI.imp=null;render()};
  $("#impApply").onclick=()=>{
    if(I.kind==="plan"){const n=I.sel;S.progress[n]=S.progress[n]||{};let c=0;planChanges().forEach(ch=>{if(ch.unmatched||I.skip[ch.key])return;S.progress[n][ch.r.id]={v:ch.r.v,j:ch.r.j||""};c++});
      log(`${t("Imported")} ${c} ${t("changes into Sprint")} ${n} ${t("from")} ${I.file}`,"ok");UI.sprint=n;toast(`${c} ${t("changes saved")}`)}
    else{let c=0;I.changes.forEach((ch,i)=>{if(I.skip[i])return;if(ch.kind==="new"){S.docs.push(Object.assign({id:"d"+Date.now()+i,division:"PAM"},ch.it))}else{ch.diff.forEach(k=>ch.d[k]=ch.it[k])}c++});
      log(`${t("Imported")} ${c} ${t("document changes from")} ${I.file}`,"ok");toast(`${c} ${t("changes saved")}`)}
    UI.imp=null;persist();render()};
};

/* ================= settings ================= */
VIEWS.settings=()=>{
  const c=S.cycle;
  const f=(k,label)=>`<div class="field"><label for="c_${k}">${label}</label><input class="in" id="c_${k}" value="${esc(c[k])}"></div>`;
  return `<div class="grid g3c" style="grid-template-columns:minmax(0,1.2fr) minmax(0,1fr)">
  <div class="card"><h3>${t("Cycle details")}<span class="aside">${t("Used on the CEO report")}</span></h3><div class="grid" style="grid-template-columns:1fr 1fr;gap:12px">
   ${f("name",t("Cycle name"))}${f("division",t("Division"))}${f("gm",t("GM in charge"))}${f("focal",t("Focal point"))}</div>
   <div class="field" style="margin-top:12px"><label for="c_title">${t("Report title")}</label><input class="in" id="c_title" value="${esc(c.title)}"></div>
   <h3 style="margin-top:18px">${t("Sprints")}</h3><div class="tablewrap"><table class="t"><thead><tr><th>#</th><th>${t("Start")}</th><th>${t("End")}</th><th>${t("Submission deadline")}</th><th>${t("Deadline (text on report)")}</th><th>${t("To CEO (text on report)")}</th></tr></thead><tbody>
   ${c.sprints.map((s,i)=>`<tr><td>${s.n}</td><td><input class="in" type="date" data-sp="${i}" data-k="start" value="${s.start}"></td><td><input class="in" type="date" data-sp="${i}" data-k="end" value="${s.end}"></td><td><input class="in" type="date" data-sp="${i}" data-k="due" value="${s.due}"></td><td><input class="in" data-sp="${i}" data-k="deadline" value="${esc(s.deadline)}"></td><td><input class="in" data-sp="${i}" data-k="ceo" value="${esc(s.ceo)}"></td></tr>`).join("")}</tbody></table></div>
   <div style="margin-top:12px"><button class="btn pri" id="saveCycle">${t("Save cycle details")}</button></div></div>
  <div class="grid" style="gap:16px;align-content:start">
   <div class="card"><h3>${t("Connection")}</h3>${Store.mode==="firebase"?`<div class="note">${t("Connected to Firebase. Data is shared across devices.")}<br><span class="ltr">${esc((window.FIREBASE_CONFIG||{}).projectId)}</span></div>`:
     `<div class="note warn">${t("Preview mode. Data is saved in this browser only. Add your Firebase settings in firebase-config.js to go live with real logins.")}</div>`}
     <p style="font-size:13px;color:var(--mut)">${t("Signed in as")} <b class="ltr">${esc(Store.user.email)}</b></p></div>
   <div class="card"><h3>${t("Users & access")}</h3><p style="font-size:13px;color:var(--mut);margin:0">${t("Phase 2: accounts for each focal point with section-based permissions. For now the admin account manages everything.")}</p></div>
   <div class="card"><h3>${t("Backup")}</h3><div class="toolbar"><button class="btn" id="bkOut">${t("Download backup (.json)")}</button><label class="btn" for="bkIn">${t("Restore from backup")}</label><input type="file" id="bkIn" accept=".json" hidden></div>
     <div class="toolbar" style="margin-top:10px"><button class="btn danger" id="reset">${t("Reset to original data")}</button></div></div>
   <div class="card"><h3>${t("Activity log")}</h3><div class="upd" style="max-height:260px;overflow:auto">${(S.log||[]).slice(0,40).map(l=>`<div><span style="color:var(--mut)">${ic("edit",16)}</span><span>${esc(l.text)}<br><small>${esc(l.by)}</small></span><small>${new Date(l.at).toLocaleString("en-GB",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})}</small></div>`).join("")||`<div class="empty">${t("No activity yet.")}</div>`}</div></div>
  </div></div>`;
};
BIND.settings=()=>{
  $("#saveCycle").onclick=()=>{const c=S.cycle;["name","division","gm","focal","title"].forEach(k=>c[k]=$("#c_"+k).value.trim());
    document.querySelectorAll("[data-sp][data-k]").forEach(i=>{c.sprints[+i.dataset.sp][i.dataset.k]=i.value});
    c.start=c.sprints[0].start;log(t("Cycle details updated"));persist();render()};
  $("#bkOut").onclick=()=>download(new Blob([JSON.stringify(S,null,1)],{type:"application/json"}),`bpp-backup-${today()}.json`);
  $("#bkIn").onchange=async e=>{const f=e.target.files[0];if(!f)return;try{const d=JSON.parse(await f.text());if(!d.goals||!d.docs)throw new Error("bad");confirmBox(t("Replace all current data with this backup?"),()=>{S=d;log(t("Restored from backup"),"warn");persist();render()})}catch(x){toast(t("This is not a valid backup file."))}};
  $("#reset").onclick=()=>confirmBox(t("Reset all data to the original Word and Excel files? Your changes will be lost."),()=>{S=clone(window.SEED);log(t("Data reset to original files"),"warn");persist();render()});
};

/* ================= modal ================= */
function modal(title,body,onOk){
  $("#modal-root").innerHTML=`<div class="modal-bg" id="mbg"><div class="modal" role="dialog" aria-modal="true" aria-label="${esc(title)}"><header><h3>${esc(title)}</h3><button id="mx" aria-label="${t("Close")}">×</button></header><div class="body">${body}</div>
   <footer>${onOk?`<button class="btn" id="mc">${t("Cancel")}</button><button class="btn pri" id="mok">${t("Save")}</button>`:`<button class="btn" id="mc">${t("Close")}</button>`}</footer></div></div>`;
  $("#mx").onclick=closeModal;$("#mc").onclick=closeModal;$("#mbg").onclick=e=>{if(e.target.id==="mbg")closeModal()};
  if(onOk)$("#mok").onclick=()=>{if(onOk()!==false)closeModal()};
  const first=$("#modal-root input,#modal-root select,#modal-root textarea");if(first)first.focus();
}
function closeModal(){$("#modal-root").innerHTML=""}
function confirmBox(msg,yes){modal(t("Please confirm"),`<p style="margin:0">${esc(msg)}</p>`,()=>{yes();return true});const b=$("#mok");if(b)b.textContent=t("Yes, continue")}
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal()});

/* ================= boot ================= */
function route(){const h=(location.hash||"#dashboard").slice(1);UI.view=VIEWS[h]?h:"dashboard";UI.menu=false;render();window.scrollTo(0,0)}
function fbMsg(e){const c=(e&&e.code)||"";const M={"auth/invalid-credential":"Wrong email or password.","auth/wrong-password":"Wrong email or password.","auth/user-not-found":"No account with this email. Ask the admin to add you.","auth/invalid-email":"Enter a valid email address.","auth/too-many-requests":"Too many attempts. Try again in a few minutes.","auth/network-request-failed":"No connection. Check your internet and try again.","auth/unauthorized-domain":"This website address is not allowed yet. Add it in Firebase: Authentication > Settings > Authorized domains.","permission-denied":"The database refused access. Publish firestore.rules in Firebase: Firestore > Rules.","failed-precondition":"The Firestore database is not created yet. Create it in Firebase: Firestore Database > Create database.","not-found":"The Firestore database is not created yet. Create it in Firebase: Firestore Database > Create database.","unavailable":"Could not reach the database. Check your connection and that Firestore is created."};return M[c]?t(M[c]):((e&&e.message)||String(e))}
async function boot(){try{S=await Store.load()}catch(e){console.error(e);S=null;$("#root").innerHTML=`<div style="max-width:560px;margin:80px auto;padding:0 16px"><div class="card"><h3>${t("Could not open the data")}</h3><div class="note bad">${esc(fbMsg(e))}</div><div class="toolbar" style="margin-top:14px"><button class="btn pri" onclick="location.reload()">${t("Try again")}</button></div></div></div>`;return}
  if(!S.progress)S=clone(window.SEED);UI.sprint=UI.sprint||defaultSprint();UI.rep.sprint=null;render()}
window.addEventListener("hashchange",route);
(async()=>{
  try{await Store.init()}catch(e){console.error(e);toast("Firebase could not load. Using preview mode.")}
  Store.onAuth(async u=>{if(u){await boot()}else{S=null;render()}});
  const h=(location.hash||"").slice(1);if(VIEWS[h])UI.view=h;
})();
})();

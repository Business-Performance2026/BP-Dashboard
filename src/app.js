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
      if(window.BPP_EMULATOR){this.auth.useEmulator("http://127.0.0.1:9099");this.db.useEmulator("127.0.0.1",8085)} // local testing only
    }
  },
  onAuth(cb){
    if(this.mode==="firebase"){this.auth.onAuthStateChanged(u=>{this.user=u?{email:u.email,uid:u.uid,name:u.displayName||""}:null;cb(this.user)})}
    else{let u=null;try{u=JSON.parse(sessionStorage.getItem("bpp.user")||"null")}catch(e){}this.user=u;cb(u)}
  },
  async signIn(email,pass){
    if(this.mode==="firebase"){await this.auth.signInWithEmailAndPassword(email,pass);return}
    if(!email||!pass) throw new Error(t("Enter your email and password."));
    this.user={email};try{sessionStorage.setItem("bpp.user",JSON.stringify(this.user))}catch(e){}
  },
  async signUp(name,email,pass){
    if(!name||!email||!pass) throw new Error(t("Fill in your name, email and password."));
    if(this.mode!=="firebase"){this.user={email,name};try{sessionStorage.setItem("bpp.user",JSON.stringify(this.user))}catch(e){}return}
    this.signingUp=true;
    try{const cr=await this.auth.createUserWithEmailAndPassword(email,pass);try{await cr.user.updateProfile({displayName:name})}catch(e){}
      await this.db.collection("users").doc(cr.user.uid).set({email,name,status:"pending",role:"member",created:new Date().toISOString()}).catch(()=>{});
      if(this.user)this.user.name=name;}
    finally{this.signingUp=false}
  },
  // Access: admin (admins/{uid}), approved member (users/{uid}.status), or waiting for approval.
  ADMIN_CUTOFF:"2026-11-30T01:30:00Z", // accounts created before sign-up existed may claim the first admin seat
  async access(){
    if(this.mode!=="firebase"){let a=null;try{a=JSON.parse(localStorage.getItem("bpp.access")||"null")}catch(e){}return a||{role:"admin"}} // preview: bpp.access lets you try a role
    const u=this.auth.currentUser,uid=u.uid,db=this.db;
    try{const a=await db.collection("admins").doc(uid).get();if(a.exists)return {role:"admin"}}
    catch(e){if(e&&e.code==="permission-denied")return {role:"admin",legacy:true};throw e}
    const ud=await db.collection("users").doc(uid).get().catch(()=>null);
    if(ud&&ud.exists){const d=ud.data();return d.status==="approved"?{role:d.role==="exec"?"exec":"member",perms:d.perms||{}}:{role:"none",status:d.status||"pending"}}
    const created=u.metadata&&u.metadata.creationTime?new Date(u.metadata.creationTime):new Date();
    if(created<new Date(this.ADMIN_CUTOFF)){try{const b=db.batch();b.set(db.collection("admins").doc(uid),{email:u.email,since:new Date().toISOString()});b.set(db.collection("meta").doc("setup"),{admin:uid,at:new Date().toISOString()});await b.commit();return {role:"admin"}}catch(e){}}
    await db.collection("users").doc(uid).set({email:u.email,name:u.displayName||"",status:"pending",role:"member",created:new Date().toISOString()}).catch(()=>{});
    return {role:"none",status:"pending"};
  },
  async listUsers(){if(this.mode!=="firebase")return [];const q=await this.db.collection("users").get();return q.docs.map(d=>Object.assign({uid:d.id},d.data()))},
  async setUser(uid,patch){await this.db.collection("users").doc(uid).update(patch)},
  // Admin adds an employee: creates the login on a second Firebase app (the admin stays signed in),
  // saves their access, and emails them a link to set their own password.
  async addUser(name,email,role,perms){
    let app2=firebase.apps.find(a=>a.name==="adder");const fresh=!app2;if(fresh)app2=firebase.initializeApp(window.FIREBASE_CONFIG,"adder");const a2=app2.auth();if(fresh&&window.BPP_EMULATOR)a2.useEmulator("http://127.0.0.1:9099");
    const pw=Array.from(crypto.getRandomValues(new Uint8Array(18)),b=>b.toString(36)).join("").slice(0,24)+"A9!";
    const cr=await a2.createUserWithEmailAndPassword(email,pw);try{await cr.user.updateProfile({displayName:name})}catch(e){}
    const doc={email,name,status:"approved",role,perms,created:new Date().toISOString(),by:this.user.email,at:new Date().toISOString()};
    await this.db.collection("users").doc(cr.user.uid).set(doc);
    try{await a2.sendPasswordResetEmail(email)}catch(e){}
    await a2.signOut().catch(()=>{});return Object.assign({uid:cr.user.uid},doc)},
  async resetPassword(email){if(this.mode==="firebase") await this.auth.sendPasswordResetEmail(email); else throw new Error(t("Password reset works once Firebase is connected."))},
  async signOut(){if(this.mode==="firebase") await this.auth.signOut(); try{sessionStorage.removeItem("bpp.user")}catch(e){} this.user=null},
  // Data lives in one document per section (bpp/plan, bpp/docs, bpp/bsc, bpp/kpi) plus bpp/log,
  // so Firestore rules can give each person only the sections they are allowed to see or edit.
  _last:{},
  secData(st,k){return k==="plan"?{cycles:st.cycles}:k==="docs"?{docs:st.docs,docsLib:st.docsLib}:k==="log"?{log:st.log}:{[k]:st[k]}},
  async load(){
    if(this.mode==="firebase"){
      const col=this.db.collection("bpp"),out={version:2},keys=SECS.filter(k=>canView(k)).concat("log");this._last={};
      const snaps=await Promise.all(keys.map(k=>col.doc(k).get()));
      if(isAdmin()&&!snaps[0].exists){ // first run after the split: copy the old single document into section documents
        const m=await col.doc("main").get();const st=migrate(m.exists?JSON.parse(m.data().json):clone(window.SEED));
        const b=this.db.batch();keys.forEach(k=>{const j=JSON.stringify(this.secData(st,k));this._last[k]=j;b.set(col.doc(k),{json:j,updated:new Date().toISOString(),by:this.user.email})});await b.commit();return st}
      snaps.forEach((sn,i)=>{if(sn.exists){this._last[keys[i]]=sn.data().json;Object.assign(out,JSON.parse(sn.data().json))}});
      return out;
    }
    try{const raw=localStorage.getItem("bpp.data");if(raw)return JSON.parse(raw)}catch(e){}
    return clone(window.SEED);
  },
  async save(state){
    state.updated=new Date().toISOString();
    if(this.mode==="firebase"){const col=this.db.collection("bpp"),b=this.db.batch();let n=0;
      SECS.filter(k=>canEdit(k)).concat("log").forEach(k=>{const j=JSON.stringify(this.secData(state,k));if(j!==this._last[k]){b.set(col.doc(k),{json:j,updated:state.updated,by:this.user&&this.user.email||""});n++}});
      if(n){await b.commit();SECS.concat("log").forEach(k=>{if(k==="log"||canEdit(k))this._last[k]=JSON.stringify(this.secData(state,k))})}return}
    try{localStorage.setItem("bpp.data",JSON.stringify(state))}catch(e){}
  }
};

/* ================= state & calculations ================= */
let S=null;                     // app data
const VIEWS={},BIND={};
const UI={nav:{},view:"dashboard",cycle:null,sprint:null,open:{},docF:{section:"",type:"",focal:"",status:"",q:""},planF:{status:"",dep:""},trRep:{bsc:{type:"summary",goal:"",status:"",ty:""},kpi:{type:"summary",goal:"",status:"",ty:""}},trEdit:null,trF:{},rep:{group:null,type:null,sprint:null},imp:null,menu:false};
let saveTimer=null;
function persist(msg){clearTimeout(saveTimer);saveTimer=setTimeout(async()=>{try{await Store.save(S);toast(msg||t("Saved"))}catch(e){toast(t("Could not save: ")+fbMsg(e))}},350)}
function log(text,kind){S.log=S.log||[];S.log.unshift({at:new Date().toISOString(),by:Store.user&&Store.user.email||"",text,kind:kind||"info"});S.log=S.log.slice(0,300)}

/* ---- cycles: S.cycles[] = {id,no,name,title,start,end,division,gm,focal,sprints,goals,progress} ---- */
const latestCycle=()=>S.cycles.reduce((a,c)=>!a||c.no>a.no?c:a,null);
const C=()=>S.cycles.find(c=>c.id===UI.cycle)||latestCycle();
const isLatest=()=>C()===latestCycle();
const cyclesDesc=()=>S.cycles.slice().sort((a,b)=>b.no-a.no);
function migrate(d){
  if(!d)return d;
  if(!d.cycles){const c=Object.assign({},d.cycle||{});const m=String(c.name||"").match(/\d+/);c.no=m?+m[0]:8;c.id="c"+c.no;c.goals=d.goals||[];c.progress=d.progress||{};
    d={version:2,cycles:[c],docs:d.docs||[],log:d.log||[],updated:d.updated};}
  d.cycles.forEach(c=>{c.goals=c.goals||[];c.progress=c.progress||{};c.sprints=c.sprints||[];if(!c.id)c.id="c"+c.no});
  Object.values(TR).forEach(x=>x.migrate(d));
  return d;
}
const sprints=()=>C().sprints;
function defaultSprint(){const sp=sprints();if(!sp.length)return 1;
  if(isLatest()){const d=today();if(d<=sp[sp.length-1].due&&d>=sp[0].start){for(const s of sp){if(d<=s.due){if(sprintHasData(s.n))return s.n;break}}}}
  // the running sprint has no numbers yet: open the last reported one instead of an empty page
  const withData=sp.filter(s=>sprintHasData(s.n));if(withData.length)return withData[withData.length-1].n;
  const d=today();for(const s of sp){if(d<=s.due)return s.n}return sp[sp.length-1].n}
function viewCycle(id){UI.cycle=id;UI.sprint=defaultSprint();UI.rep.sprint=null;UI.open={};}
// sprint to submit next: the first one of the latest cycle that is still open, else the selected one
const nextSub=n=>(isLatest()&&sprints().find(s=>s.due&&s.due>=today()))||sprints().find(s=>s.n===n);
// weeks a sprint covers, counted from the start of the cycle (2-week and 3-week sprints)
function sprintWeeks(s){const a=sprints()[0].start,w=d=>Math.floor(Math.round((new Date(d+"T00:00:00")-new Date(a+"T00:00:00"))/864e5)/7),i=sprints().indexOf(s),f=w(s.start)+1,l=w(s.due);
  return f>0&&l>=f?[f,l]:[i*2+1,i*2+2]}
const target=n=>n/sprints().length*100;
function pv(n,taskId){const p=C().progress[n]&&C().progress[n][taskId];return p||{v:0,j:""}}
function goalAvg(g,n){const vals=g.tasks.map(tk=>pv(n,tk.id).v).filter(v=>v!=null);if(!vals.length)return null;return vals.reduce((a,b)=>a+b,0)/vals.length}
function cycleAvg(n){const a=C().goals.map(g=>goalAvg(g,n)).filter(v=>v!=null);return a.length?a.reduce((x,y)=>x+y,0)/a.length:0}
function status(v,n){if(v==null)return "gray";if(v>=99.95)return "done";const tg=target(n);if(v>=tg-0.5)return "ok";if(v>=tg-10.5)return "warn";return "bad"}
const SLBL={done:"Completed",ok:"On Track",warn:"At Risk",bad:"Delayed",gray:"No data"};
const SCOL={done:"#2E9E44",ok:"#1E63C8",warn:"#E8821E",bad:"#D23B2E",gray:"#9AA6BA"};
const stPill=s=>`<span class="st ${s}">${s==="done"?"✓":'<span class="dot"></span>'} ${t(SLBL[s])}</span>`;
const depCls=d=>/External/i.test(d)?"ext":(/SCM/i.test(d)?"scm":"");
const sprintHasData=n=>!!C().progress[n]&&Object.keys(C().progress[n]).length>0;
// Each goal's tasks are spread over the sprints (6 tasks = one per sprint). A task is due by its sprint.
function dueSprint(taskId){const f=findTask(taskId);if(!f.g)return 1;const m=f.g.tasks.length,N=sprints().length,i=f.g.tasks.indexOf(f.tk);return Math.min(N,Math.ceil((i+1)*N/m))}
const needsJust=(n,taskId)=>{if(!sprintHasData(n))return false;const p=pv(n,taskId);return p.v!=null&&p.v<100&&dueSprint(taskId)<=n&&!String(p.j||"").trim()};
function goalIcon(g){const s=g.title.toLowerCase();if(/reservoir/.test(s))return "tank";if(/gis/.test(s))return "pin";if(/climate/.test(s))return "leaf";if(/filter|variation/.test(s))return "filter";if(/register/.test(s))return "layers";if(/water|wastewater|nrw|wellfield/.test(s))return "drop";return "target"}
const sections=()=>{const order=["Asset Planning","Asset Engineering","Asset Performance","RDI","SMAC"];const ex=[...new Set(S.docs.map(d=>d.section).filter(Boolean))];return order.filter(x=>ex.includes(x)).concat(ex.filter(x=>!order.includes(x)))};
const uniq=k=>[...new Set(S.docs.map(d=>d[k]).filter(Boolean))].sort();

/* ================= rendering shell ================= */
// Menu: groups open with an arrow. A group with a page (go) opens that page too.
const NAV=[{k:"dashboard",i:"home",l:"Dashboard"},
  {g:"plan",go:"plan-overview",i:"cal",l:"12-Week Plan",kids:[["plan-overview","home","Overview"],["plan","cal","Plan & progress"],["plan-import","up","Import file"],["reports-plan","rep","12-Week Plan Reports"]]},
  {g:"docs",go:"docs-overview",i:"docs",l:"PAM Documentation",kids:[["docs-overview","home","Overview"],["docs","docs","Documents"],["docs-import","up","Import file"],["reports-docs","rep","PAM Reports"]]},
  {g:"bsc",go:"bsc",i:"target",l:"BSC",kids:()=>TR.bsc.kids()},
  {g:"kpi",go:"kpi",i:"bars",l:"KPIs",kids:()=>TR.kpi.kids()},0,
  {k:"settings",i:"set",l:"Settings"}];
const TITLES={dashboard:"Business Performance Overview",plan:"12-Week Plan","plan-overview":"12-Week Plan · Overview","docs-overview":"PAM Documentation · Overview","plan-import":"12-Week Plan · Import file",docs:"PAM Documentation","docs-import":"PAM Documentation · Import file","reports-plan":"Reports · 12-Week Plan","reports-docs":"Reports · PAM Documentation",bsc:"BSC · Balanced Scorecard","bsc-goal":"BSC","bsc-reports":"BSC · Reports",kpi:"KPIs & Initiatives","kpi-goal":"KPIs","kpi-reports":"KPIs · Reports",settings:"Settings"};
const ctxOf=v=>v==="dashboard"?"both":/^(bsc|kpi)/.test(v)?"bsc":(/^docs|reports-docs/.test(v)?"docs":"plan");
const kidsOf=x=>typeof x.kids==="function"?x.kids():x.kids;
const trOf=v=>TR[(v.match(/^(bsc|kpi)/)||[])[1]];
const vk=v=>{const m=v.match(/^(bsc|kpi)-g-/);return m?m[1]+"-goal":v};
const groupOf=v=>{for(const x of NAV){if(x&&x.kids&&kidsOf(x).some(k=>k[0]===v))return x.g}return null};
const HUB={plan:"plan-overview",docs:"docs-overview",bsc:"bsc",kpi:"kpi"};
function navHtml(v){const A=alerts(),cnt=k=>A.filter(a=>a.sec===k&&a.sev!=="info").length,sv=secOf(v);
  return NAV.map(x=>{if(!x)return "<hr>";if(!x.kids){if(!canSee(x.k))return "";return `<a class="nav ${x.k===v?"on":""}" href="#${x.k}">${ic(x.i,19)}${t(x.l)}</a>`}
    if(!canSee(x.go))return "";const nb=SECS.includes(x.g)?cnt(x.g):0;
    return `<a class="nav ${sv===x.g?"on":""}" href="#${x.go}">${ic(x.i,19)}<span style="flex:1">${t(x.l)}</span>${nb?`<b class="nbadge" style="background:${XC[x.g][0]}" title="${nb} ${t("alerts")}">${nb}</b>`:""}</a>`}).join("")}
// back link on every page inside a section (the section page itself has none)
function backBar(v){const k=secOf(v);if(!SECS.includes(k)||v===HUB[k])return "";return `<a class="backlink" href="#${HUB[k]}" style="--c1:${XC[k][0]}">${lang==="ar"?"→":"←"} ${t("Back to")} ${t(SEC_L[k])}</a>`}
// ---- section cards (navigation only) ----
function hcard(o){const pc=o.pct;return `<a class="hcard" href="#${o.href}" ${o.attr||""} style="--c1:${o.c[0]};--c2:${o.c[1]}"><div class="hc-top">${o.top||""}<span style="flex:1"></span>${o.al?`<span class="hc-al" title="${o.al} ${t("alerts")}">${ic("bell",13)}${o.al}</span>`:""}</div>
  <b class="hc-t" dir="auto">${esc(o.title)}</b>${o.sub?`<span class="hc-s" dir="auto">${esc(o.sub)}</span>`:""}<span style="flex:1"></span>
  ${pc!==undefined?`<div class="hc-p"><b class="num">${pc==null?"—":Math.round(pc)+"%"}</b><span>${o.foot||""}</span></div><div class="hc-bar"><i style="width:${pc==null?0:Math.max(0,Math.min(100,pc))}%"></i></div>`:o.foot?`<div class="hc-p"><span>${o.foot}</span></div>`:""}</a>`}
function hlink(href,icon,title,sub,c,attr){return `<a class="hlink" href="#${href}" ${attr||""} style="--c1:${c[0]};--c2:${c[1]}"><span class="hl-i">${ic(icon,24)}</span><span><b>${esc(title)}</b><small>${esc(sub)}</small></span><span class="hl-go">${lang==="ar"?"‹":"›"}</span></a>`}
const hhead=(title,extra)=>`<div class="hhead"><h3>${title}</h3>${extra||""}</div>`;
function pickersHtml(v){const cx=ctxOf(v),F=UI.docF;
  const cyc=`<label class="pick">${ic("layers")}<select id="pickCycle" aria-label="${t("Cycle")}">${cyclesDesc().map(c=>`<option value="${c.id}" ${c===C()?"selected":""}>${esc(c.name)}${c===latestCycle()?" · "+t("latest"):""}</option>`).join("")}</select></label>`;
  const spr=`<label class="pick">${ic("cal")}<select id="pickSprint" aria-label="${t("Sprint")}">${sprints().map(s=>`<option value="${s.n}" ${s.n===UI.sprint?"selected":""}>${t("Sprint")} ${s.n}</option>`).join("")}</select></label>`;
  const sec=`<label class="pick">${ic("docs")}<select id="pickSec" aria-label="${t("Section")}"><option value="">${t("All sections")}</option>${sections().map(s=>`<option ${F.section===s?"selected":""}>${esc(s)}</option>`).join("")}</select></label>`;
  const sta=`<label class="pick">${ic("filter")}<select id="pickSta" aria-label="${t("Status")}"><option value="">${t("All statuses")}</option>${["Updated","Outdated"].map(s=>`<option value="${s}" ${F.status===s?"selected":""}>${t(s)}</option>`).join("")}</select></label>`;
  if(cx==="plan")return cyc+spr+`<span class="pick ltr">${esc(rangeTxt())}</span>`;
  if(cx==="docs")return sec+sta;
  if(cx==="bsc")return "";
  return `<div class="pgrp"><small>${t("12-Week Plan")}</small>${cyc}${spr}</div>`}

function render(){
  document.documentElement.lang=lang;document.documentElement.dir=lang==="ar"?"rtl":"ltr";
  if(!Store.user){renderLogin();return}
  if(!S){$("#root").innerHTML=`<div class="empty" style="padding:80px">${t("Loading…")}</div>`;return}
  const v=UI.view, big=v==="dashboard";
  const n=UI.sprint, sp=sprints().find(s=>s.n===n);
  const initials=(Store.user.email||"U").slice(0,2).toUpperCase();
  $("#root").innerHTML=`<div class="app ${UI.menu?"menu-open":""}">
  <aside class="side"><div class="brand"><span class="nama-logo" role="img" aria-label="Nama Water Services"></span></div>
   ${navHtml(v)}
   ${Store.mode==="firebase"?"":`<div class="mode"><b>${t("Preview mode")}</b><br>${t("Data is saved in this browser only.")}</div>`}
   <div class="sky"></div></aside>
  <div class="main">
   <div class="banner ${big?"":"sm"}">
    <button class="ibtn menu-btn" id="menuBtn" aria-label="Menu">${ic("menu",20)}</button>
    <div style="min-width:0">${big?`<div class="hi">${t(greet())}, ${esc(nameOf(Store.user.email))}</div>`:""}<h1>${/-goal$/.test(vk(v))?esc(trOf(v).cfg.label)+" · "+esc((trOf(v).goal(v.replace(/^\w+-g-/,""))||(UI.trEdit&&UI.trEdit.draft)||{}).title||t("New goal")):TITLES[v].split(" · ").map(x=>t(x)).join(" · ")}</h1>
     ${big?"":`<div class="meta">${ctxOf(v)==="bsc"?esc(trOf(v).meta(v)):ctxOf(v)==="docs"?`${docList().length} ${t("of")} ${S.docs.length} ${t("documents")}${UI.docF.section?" · "+esc(UI.docF.section):""}`:`${esc(C().name)} &nbsp;|&nbsp; ${`${t("Sprint")} ${n} · <span class="ltr">${esc(shortPeriod(sp))}</span>`}`}</div>`}</div>
    <div class="right"><div class="icons">
      <button class="ibtn lang" id="langBtn" title="${lang==="en"?"العربية":"English"}">${ic("globe",17)}${lang==="en"?"عربي":"EN"}</button>
      <button class="ibtn" id="bellBtn" title="${t("Alerts")}">${ic("bell",19)}${(n=>n?`<em class="cnt">${n>99?"99+":n}</em>`:"")(alerts().filter(a=>a.sev!=="info").length)}</button>
      <button class="ibtn" id="outBtn" title="${t("Sign out")}">${ic("out",19)}</button>
      <span class="avatar" title="${esc(Store.user.email)}">${esc(initials)}</span></div>
      <div class="picks">${pickersHtml(v)}</div></div>
   </div>
   <div class="content ${roView(v)?"ro":""}" id="view">${backBar(v)}${roView(v)?`<div class="note ronote">${ic("shield",16)} ${t("View only. You can see this section but not change it.")}</div>`:""}${alertStrip(v)}${!isLatest()&&(ctxOf(v)==="plan"||ctxOf(v)==="both")?`<div class="note warn" style="display:flex;gap:10px;align-items:center;flex-wrap:wrap">${t("You are viewing an earlier cycle:")} <b>${esc(C().name)}</b><span class="sp" style="flex:1"></span><button class="btn sm" id="toLatest">${t("Back to")} ${esc(latestCycle().name)}</button></div>`:""}${VIEWS[vk(v)]()}</div>
  </div>${tabbarHtml(v)}</div>`;
  bindShell();BIND[vk(v)]&&BIND[vk(v)]();
  if(roView(v))document.querySelectorAll("#view [data-pct],#view [data-just],#view [data-st],#view [data-cm],#view [data-tf],#view [data-gf]").forEach(el=>el.disabled=true);
  document.querySelectorAll("#view [data-popen]").forEach(a=>a.onclick=()=>{UI.open={[a.dataset.popen]:true}});
  document.querySelectorAll("#view [data-psec]").forEach(a=>a.onclick=()=>{UI.docF={section:a.dataset.psec,type:"",focal:"",status:"",q:""}});
  const ab=$("#alTog");if(ab)ab.onclick=()=>{UI.alOpen=!UI.alOpen;render()};
  document.querySelectorAll("#view [data-algo]").forEach(b=>b.onclick=()=>{location.hash=b.dataset.algo});
}
const roView=v=>!/^(reports|settings|dashboard)/.test(v)&&!/-reports$/.test(v)&&!canEdit(secOf(v));
/* ---- phones: bottom tab bar (Reports · DOC · Dashboard · 12W · More) ---- */
function tabbarHtml(v){const grp=groupOf(v);
  const tab=(id,icon,label,on,attr)=>{const g=(attr.match(/data-go="([^"]+)"/)||[])[1];if(g&&!canSee(g))return `<span class="tb"></span>`;return `<button class="tb ${on?"on":""}" ${attr}>${ic(icon,22)}<span>${label}</span></button>`};
  const sheet=UI.sheet?sheetHtml(UI.sheet):"";
  return `<nav class="tabbar" aria-label="${t("Main menu")}">
   ${tab("rep","rep",t("Reports"),/reports/.test(v),'data-sheet="reports"')}
   ${tab("docs","docs","DOC",grp==="docs"||v==="docs",'data-go="docs-overview"')}
   <button class="tb home ${v==="dashboard"?"on":""}" data-go="${homeView()}" aria-label="${t("Dashboard")}"><i>${ic("home",26)}</i></button>
   ${tab("plan","cal","12W",grp==="plan"||v==="plan",'data-go="plan-overview"')}
   ${tab("more","menu",t("More"),/^(bsc|kpi)/.test(v),'data-sheet="more"')}
  </nav>${sheet}`}
function sheetHtml(k){const it=(go,icon,label,extra)=>go&&!canSee(go)?"":`<button class="sh-it" ${go?`data-go="${go}"`:""} ${extra||""}>${ic(icon,20)}<span>${label}</span></button>`;
  const body=k==="reports"?it("reports-plan","cal",t("12-Week Plan"))+it("reports-docs","docs",t("PAM Documentation"))+it("bsc-reports","target","BSC")+it("kpi-reports","bars","KPIs")
   :it("bsc","target","BSC")+it("kpi","bars","KPIs")+it("plan-import","up",t("12-Week Plan")+" · "+t("Import file"))+it("docs-import","up",t("PAM Documentation")+" · "+t("Import file"))+it("settings","set",t("Settings"))+it("","globe",lang==="en"?"العربية":"English",'data-lang="1"')+it("","out",t("Sign out"),'data-signout="1"');
  return `<div class="sheet-bg" id="sheetBg"><div class="sheet" role="dialog" aria-label="${k==="reports"?t("Reports"):t("More")}"><div class="sh-grip"></div><b class="sh-t">${k==="reports"?t("Reports"):t("More")}</b>${body}</div></div>`}
function bindTabbar(){
  document.querySelectorAll(".tabbar [data-go],.sheet [data-go]").forEach(b=>b.onclick=()=>{UI.sheet=null;if(location.hash==="#"+b.dataset.go)render();else location.hash=b.dataset.go});
  document.querySelectorAll(".tabbar [data-sheet]").forEach(b=>b.onclick=()=>{UI.sheet=UI.sheet===b.dataset.sheet?null:b.dataset.sheet;render()});
  const bg=$("#sheetBg");if(bg)bg.onclick=e=>{if(e.target.id==="sheetBg"){UI.sheet=null;render()}};
  const lg=document.querySelector(".sheet [data-lang]");if(lg)lg.onclick=()=>{UI.sheet=null;$("#langBtn").click()};
  const so=document.querySelector(".sheet [data-signout]");if(so)so.onclick=()=>{UI.sheet=null;$("#outBtn").click()};
}
function greet(){const h=new Date().getHours();return h<12?"Good Morning":(h<17?"Good Afternoon":"Good Evening")}
function nameOf(e){const n=(e||"").split("@")[0].replace(/[._]/g," ");return n.replace(/\b\w/g,c=>c.toUpperCase())}
function fmtDate(iso){const d=new Date(iso+"T00:00:00");return d.toLocaleDateString("en-GB",{day:"numeric",month:"short"})}
function rangeTxt(){return fmtDate(C().start)+" – "+fmtDate(C().end)+" "+C().end.slice(0,4)}
function shortPeriod(sp){return sp?fmtDate(sp.start)+" – "+fmtDate(sp.end)+" "+sp.end.slice(0,4):""}
function bindShell(){
  $("#langBtn").onclick=()=>{lang=lang==="en"?"ar":"en";try{localStorage.setItem("bpp.lang",lang)}catch(e){}T.set(lang);render()};
  $("#outBtn").onclick=async()=>{await Store.signOut();S=null;render()};
  $("#bellBtn").onclick=()=>showAlerts();
  $("#menuBtn").onclick=()=>{UI.menu=!UI.menu;render()};
  const on=(id,f)=>{const el=$(id);if(el)el.onchange=f};
  on("#pickSprint",e=>{UI.sprint=+e.target.value;UI.rep.sprint=null;render()});
  on("#pickCycle",e=>{viewCycle(e.target.value);render()});
  on("#pickSec",e=>{UI.docF.section=e.target.value;render()});
  on("#pickSta",e=>{UI.docF.status=e.target.value;render()});
  document.querySelectorAll("[data-grp-nav]").forEach(b=>b.onclick=()=>{const g=b.dataset.grpNav,x=NAV.find(n=>n&&n.g===g);const open=b.classList.contains("open");
    if(x.go&&canSee(x.go)&&groupOf(UI.view)!==g){UI.nav[g]=true;location.hash=x.go;return}UI.nav[g]=!open;render()});
  document.querySelectorAll(".nav").forEach(a=>a.addEventListener("click",()=>{UI.menu=false}));
  bindTabbar();
  const tl=$("#toLatest");if(tl)tl.onclick=()=>{viewCycle(latestCycle().id);render()};
}
// Alerts: one list for the whole app; each person sees only the sections they can open.
// sev: bad = overdue / below target, warn = due within 3 days or needs action, info = housekeeping
const daysTo=d=>Math.round((new Date(d+"T00:00:00")-new Date(today()+"T00:00:00"))/864e5);
function alerts(){if(!S)return [];const out=[],add=(sec,sev,text,go,tag)=>out.push({sec,sev,text,go,tag});
  if(isAdmin()){const pend=(UI.users||[]).filter(u=>u.status==="pending").length;if(pend)add("admin","warn",`${pend} ${t("new account(s) waiting for your approval (Settings)")}`,"settings")}
  if(canView("plan")&&S.cycles.length){const c=latestCycle(),sp=c.sprints,td=today();
    const cur=c===C()?UI.sprint:null,withData=sp.filter(x=>c.progress[x.n]&&Object.keys(c.progress[x.n]).length),ld=withData.length?withData[withData.length-1].n:null;
    const N=sp.length,dueOf=(g,tk)=>Math.min(N,Math.ceil((g.tasks.indexOf(tk)+1)*N/g.tasks.length));
    c.goals.forEach(g=>g.tasks.forEach((tk,i)=>{const ds=sp[dueOf(g,tk)-1];if(!ds)return;const p=ld?((c.progress[ld]||{})[tk.id]||{}).v:0;if(p!=null&&p>=100)return;
      if(ds.end<td)add("plan","bad",`${g.no}.${i+1} ${tk.title} — ${t("overdue")} (${t("Sprint")} ${ds.n}, ${p==null?0:Math.round(p)}%)`,"plan");
      else if(daysTo(ds.end)<=3)add("plan","warn",`${g.no}.${i+1} ${tk.title} — ${t("due in")} ${daysTo(ds.end)} ${t("days")}`,"plan")}));
    if(ld){const tg=ld/N*100;c.goals.forEach(g=>{const vs=g.tasks.map(tk=>((c.progress[ld]||{})[tk.id]||{}).v).filter(v=>v!=null),v=vs.length?vs.reduce((a,b)=>a+b,0)/vs.length:null;if(v!=null&&v<100&&v<tg-0.05)add("plan","bad",`${g.no}. ${g.title} — ${t("below target")} (${Math.round(v)}% / ${Math.round(tg)}%)`,"plan-overview","Behind")})}
    sp.forEach(x=>{const d=daysTo(x.due);if(d>=0&&d<=3)add("plan","warn",`${t("Sprint")} ${x.n} ${t("report due")} ${x.deadline} (${d} ${t("days")})`,"reports-plan")});
    if(cur&&c===C())c.goals.forEach(g=>g.tasks.forEach((tk,i)=>{if(needsJust(cur,tk.id))add("plan","warn",`${g.no}.${i+1} ${tk.title} — ${t("justification missing")}`,"plan")}))}
  if(canView("docs")){sections().forEach(sc=>{const n=S.docs.filter(d=>d.section===sc&&d.status!=="Updated").length;if(n)add("docs","bad",`${sc}: ${n} ${t("PAM documents outdated")}`,"docs-overview","Outdated")})}
  ["bsc","kpi"].forEach(k=>{if(!canView(k)||!S[k])return;const lab=k==="bsc"?"BSC":"KPI";let nod=0;
    S[k].goals.forEach(g=>{const no=String(g.no||0).padStart(2,"0");
      if(g.due&&g.status!=="Completed"){const d=daysTo(g.due);if(d<0)add(k,"bad",`${lab} ${no} ${g.title} — ${t("overdue since")} ${fmtDate(g.due)}`,k+"-g-"+g.id);else if(d<=3)add(k,"warn",`${lab} ${no} ${g.title} — ${t("due in")} ${d} ${t("days")}`,k+"-g-"+g.id)}
      (g.tasks||[]).forEach(tk=>{if(tk.status==="Completed")return;if(!tk.due){nod++;return}const d=daysTo(tk.due);
        if(d<0)add(k,"bad",`${lab} ${no} · ${tk.title} — ${t("overdue since")} ${fmtDate(tk.due)}`,k+"-g-"+g.id);else if(d<=3)add(k,"warn",`${lab} ${no} · ${tk.title} — ${t("due in")} ${d} ${t("days")}`,k+"-g-"+g.id)})});
    if(nod)add(k,"info",`${nod} ${t("open tasks have no due date, so they cannot raise alerts")}`,k)});
  const o={bad:0,warn:1,info:2};return out.sort((a,b)=>o[a.sev]-o[b.sev]);
}
const AL_C=new Proxy({},{get:(o,k)=>k==="admin"?["#01474D","#01474D"]:XC[k]});
const alRow=x=>`<button class="alrow ${x.sev}" data-algo="${esc(x.go)}" style="--c1:${AL_C[x.sec][0]}"><i></i><span dir="auto">${esc(x.text)}</span><small>${t(x.tag||(x.sev==="bad"?"Overdue":x.sev==="warn"?"Soon":"Info"))}</small></button>`;
function showAlerts(){const A=alerts();const groups=["admin"].concat(SECS).map(k=>[k,A.filter(a=>a.sec===k)]).filter(g=>g[1].length);
  modal(t("Alerts"),groups.length?`<div class="algrp">${groups.map(([k,L])=>`<section style="--c1:${AL_C[k][0]}"><h4>${k==="admin"?ic("users",16):ic(XI[k],16)} ${t(k==="admin"?"Accounts":SEC_L[k])}<b>${L.filter(a=>a.sev!=="info").length}</b></h4>${L.map(alRow).join("")}</section>`).join("")}</div>`:`<div class="empty">${t("Nothing needs attention.")}</div>`,null);
  document.querySelectorAll("#modal-root [data-algo]").forEach(b=>b.onclick=()=>{closeModal();location.hash=b.dataset.algo})}
// list at the top of each section's main pages
function alertStrip(v){if(!/^(plan-overview|plan|docs-overview|docs|bsc|kpi)$/.test(v))return "";const k=secOf(v),L=alerts().filter(a=>a.sec===k);if(!L.length)return "";
  const nb=L.filter(a=>a.sev==="bad").length,nw=L.filter(a=>a.sev==="warn").length,open=!!UI.alOpen,show=open?L:L.slice(0,3);
  return `<div class="card alstrip" style="--c1:${AL_C[k][0]}"><div class="alhead">${ic("bell",18)}<b>${t("Alerts")}</b>${nb?`<span class="st bad">${nb} ${t("Urgent")}</span>`:""}${nw?`<span class="st warn">${nw} ${t("Soon")}</span>`:""}<span style="flex:1"></span>${L.length>3?`<button class="btn sm" id="alTog">${open?t("Show less"):t("Show all")+" ("+L.length+")"}</button>`:""}</div>${show.map(alRow).join("")}</div>`}

/* ================= login ================= */
function renderLogin(){
  const up=UI.authMode==="up";
  $("#root").innerHTML=`<div class="login"><div class="login-l"><div style="display:grid;gap:14px;justify-items:start"><span class="nama-logo" role="img" aria-label="Nama Water Services" style="width:180px;height:112px"></span></div>
   <div class="grow"></div><h2>${t("Documents, sprint plans and CEO reports in one place.")}</h2>
   <p>${t("Planning & Asset Management · track PAM documentation with every section, update the 12-week plan sprint by sprint, and export the sprint report in the official form.")}</p></div>
  <div class="login-r"><form class="form" id="loginForm" novalidate>
   <div style="display:flex;justify-content:flex-end"><button type="button" class="btn sm" id="langBtn2">${ic("globe",16)} ${lang==="en"?"عربي":"English"}</button></div>
   <div class="authtabs" role="tablist"><button type="button" class="${up?"":"on"}" data-am="in">${t("Sign in")}</button><button type="button" class="${up?"on":""}" data-am="up">${t("Create account")}</button></div>
   <div><h2>${up?t("Create account"):t("Sign in")}</h2><p style="margin-top:4px">${up?t("Use your work email. The admin approves new accounts before they can open the platform."):t("Use the work email your admin registered.")}</p></div>
   ${Store.mode==="local"?`<div class="note">${t("Preview mode: any email and password will open the app. Real accounts start once Firebase is connected.")}</div>`:""}
   ${up?`<div class="field"><label for="nm">${t("Full name")}</label><input class="in" id="nm" autocomplete="name" required></div>`:""}
   <div class="field"><label for="em">${t("Email")}</label><input class="in ltr" id="em" type="email" autocomplete="username" placeholder="name@company.om" required></div>
   <div class="field"><label for="pw">${t("Password")}</label><input class="in" id="pw" type="password" autocomplete="${up?"new-password":"current-password"}" required></div>
   ${up?`<div class="field"><label for="pw2">${t("Confirm password")}</label><input class="in" id="pw2" type="password" autocomplete="new-password" required></div>`:""}
   <div class="err" id="lerr" hidden></div>
   <button class="btn gold" type="submit" style="justify-content:center;padding:12px;font-size:15px">${up?t("Create account"):t("Sign in")}</button>
   ${up?"":`<button class="btn" type="button" id="forgot" style="justify-content:center;border:0">${t("Forgot password?")}</button>`}
  </form></div></div>`;
  $("#langBtn2").onclick=()=>{lang=lang==="en"?"ar":"en";try{localStorage.setItem("bpp.lang",lang)}catch(e){}T.set(lang);render()};
  document.querySelectorAll("[data-am]").forEach(b=>b.onclick=()=>{UI.authMode=b.dataset.am;render()});
  $("#loginForm").onsubmit=async e=>{e.preventDefault();const er=$("#lerr");er.hidden=true;const btn=e.target.querySelector("button[type=submit]");
    try{btn.disabled=true;
      if(up){const pw=$("#pw").value;if(pw.length<6)throw new Error(t("Use at least 6 characters for the password."));if(pw!==$("#pw2").value)throw new Error(t("The passwords do not match."));
        await Store.signUp($("#nm").value.trim(),$("#em").value.trim(),pw);UI.authMode="in";await boot()}
      else{await Store.signIn($("#em").value.trim(),$("#pw").value);if(Store.mode==="local")await boot()}}
    catch(x){er.textContent=fbMsg(x);er.hidden=false;btn.disabled=false}};
  const fg=$("#forgot");if(fg)fg.onclick=async()=>{const er=$("#lerr");try{await Store.resetPassword($("#em").value.trim());er.textContent=t("Reset email sent. If you do not see it, check the Spam folder.");er.hidden=false}catch(x){er.textContent=fbMsg(x);er.hidden=false}};
}

/* ================= dashboard ================= */
function donut(segs,center,label,size=150){
  const r=size/2-14,c=2*Math.PI*r,tot=segs.reduce((a,s)=>a+s[1],0)||1;let off=0,g="";
  segs.forEach(s=>{const l=c*s[1]/tot;if(l>0)g+=`<circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="${s[0]}" stroke-width="20" stroke-dasharray="${l} ${c}" stroke-dashoffset="${-off}" transform="rotate(-90 ${size/2} ${size/2})"/>`;off+=l});
  return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" style="flex:none" role="img"><circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="#EDF0F5" stroke-width="20"/>${g}<text x="${size/2}" y="${size/2+4}" text-anchor="middle" font-size="26" font-weight="700" fill="#01474D">${center}</text><text x="${size/2}" y="${size/2+24}" text-anchor="middle" font-size="13" fill="#01474D">${label}</text></svg>`;
}

function dashParts(){
  const n=UI.sprint,cur=cycleAvg(n),tg=target(n);
  const st={done:0,ok:0,warn:0,bad:0,gray:0};C().goals.forEach(g=>st[status(goalAvg(g,n),n)]++);
  const onTrack=st.done+st.ok;
  const DS=UI.docF.section,DD=DS?S.docs.filter(d=>d.section===DS):S.docs;
  const upd=DD.filter(d=>d.status==="Updated").length,tot=DD.length;
  const sp=sprints().find(s=>s.n===n);
  const ns=nextSub(n),diff=cur-tg;
  const k=(icon,lab,val,sub,cls)=>`<div class="card kc"><span class="ki">${ic(icon,54)}</span><div style="min-width:0"><div class="lab">${lab}</div><div class="val num">${val}</div><div class="sub ${cls||""}">${sub}</div></div></div>`;
  const kpis=`<div class="grid g4">
   ${k("target",t("Overall Progress"),fmt(cur),`${diff>=-0.05?"▲":"▼"} ${Math.abs(diff).toFixed(1)} ${t("pts vs. target")} ${fmt(tg)}`,diff>=-0.05?"up":"down")}
   ${k("layers",t("Projects"),C().goals.length,`${onTrack} ${t("On Track")} | ${st.bad} ${t("Delayed")} | ${st.warn} ${t("At Risk")}`)}
   ${k("docs",DS?esc(DS):t("PAM Documents"),tot,`${upd} ${t("Updated")} | ${tot-upd} ${t("Outdated")}`)}
   ${k("cal",t("Next Submission"),`<span style="font-size:24px">${esc(ns.deadline.replace(/ \d{4}$/,""))}</span>`,`${t("Sprint")} ${ns.n} ${t("report")} · CEO ${esc(ns.ceo)}`)}</div>`;
  // task breakdown
  const cnt={done:0,prog:0,ns:0,na:0};C().goals.forEach(g=>g.tasks.forEach(tk=>{const v=pv(n,tk.id).v;if(v==null)cnt.na++;else if(v>=100)cnt.done++;else if(v>0)cnt.prog++;else cnt.ns++}));
  const cyc=`<div class="card"><h3>${esc(C().name)} – ${t("Progress")}<span class="aside">${t("Sprint")} ${n}</span></h3><div class="donutrow">${donut([["#2E9E44",cnt.done],["#3D86E6",cnt.prog],["#E8821E",cnt.ns],["#9AA6BA",cnt.na]],fmt(cur),t("Overall"))}
    <div class="lg"><div><i style="background:#2E9E44"></i>${t("Completed tasks")}<b class="num">${cnt.done}</b></div><div><i style="background:#3D86E6"></i>${t("In progress")}<b class="num">${cnt.prog}</b></div><div><i style="background:#E8821E"></i>${t("Not started")}<b class="num">${cnt.ns}</b></div><div><i style="background:#9AA6BA"></i>${t("Not applicable")}<b class="num">${cnt.na}</b></div></div></div></div>`;
  const N=sprints().length,curIdx=sprints().findIndex(s=>s.n===n);
  const chev=`<div class="card"><h3>${t("Sprint Timeline")} (${N} ${t("Sprints")} – ${sprintWeeks(sprints()[N-1])[1]} ${t("Weeks")})</h3><div class="chev"><span class="flag" style="left:${lang==="ar"?100-((curIdx+.5)/N)*100:((curIdx+.5)/N)*100}%">${t("Selected Sprint")}</span>
    ${sprints().map((s,i)=>{const has=sprintHasData(s.n);const cls=s.n===n?"cur":(has&&s.n<n?"done":(has?"done":"next"));return `<button data-sp="${s.n}" class="${cls}" title="${t("Sprint")} ${s.n}"><b>S${s.n}</b><small>W${sprintWeeks(s).join("–W")}</small><strong class="num">${has?fmt(cycleAvg(s.n)):"—"}</strong></button>`}).join("")}</div>
    <div class="chevfoot">${sprints().map(s=>`<span>${s.n===n?`<b style="color:#1E63C8">${t("Due")} ${esc(fmtDate(s.due))}</b>`:(sprintHasData(s.n)?`<b style="color:#24903A">✓ ${t("Has data")}</b>`:"🔒 "+esc(fmtDate(s.start)))}</span>`).join("")}</div>
    <div style="font-size:12px;color:var(--mut);margin-top:10px">${t("Cumulative average of all projects at the end of each sprint. Click a sprint to view it.")}</div></div>`;
  const docd=`<div class="card"><h3>${t("PAM Documentation Status")}${DS?`<span class="aside">${esc(DS)}</span>`:""}</h3><div class="donutrow">${donut([["#2E9E44",upd],["#E8821E",tot-upd]],Math.round(upd/(tot||1)*100)+"%",t("Updated"))}
    <div class="lg"><div><i style="background:#2E9E44"></i>${t("Updated")}<b class="num">${upd}</b></div><div><i style="background:#E8821E"></i>${t("Outdated")}<b class="num">${tot-upd}</b></div></div></div></div>`;
  const prev=n>1?n-1:null;
  const rows=C().goals.map(g=>{const v=goalAvg(g,n),s=status(v,n),d=prev?(v||0)-(goalAvg(g,prev)||0):0;
    const tr=!prev?"":(d>8?`<span style="color:#2E9E44">↗</span>`:(d>0.05?`<span style="color:#56627A">→</span>`:(v>=99.95?`<span style="color:#2E9E44">✓</span>`:`<span style="color:#D23B2E">↘</span>`)));
    return {g,v,s,html:`<tr class="click" data-goal="${g.id}"><td style="color:var(--navy)">${ic(goalIcon(g),18)}</td><td title="${esc(g.title)}"><span class="pn">${g.no}. ${esc(g.title)}</span></td><td><div class="pbx"><span class="bar"><i style="width:${v||0}%;background:${SCOL[s]}"></i></span><b class="num">${fmt(v)}</b></div></td><td>${stPill(s)}</td><td style="font-size:17px;text-align:center">${tr}</td></tr>`}});
  const order={bad:0,warn:1,ok:2,done:3,gray:4};rows.sort((a,b)=>order[a.s]-order[b.s]||(a.v||0)-(b.v||0));
  const ptab=`<div class="card"><h3>${t("Projects Status")} (${C().goals.length})<span class="aside">${t("Sprint")} ${n}${prev?` · ${t("trend vs. Sprint")} ${prev}`:""}</span></h3><div class="scrolly"><table class="pt"><colgroup><col style="width:30px"><col><col style="width:136px"><col style="width:108px"><col style="width:40px"></colgroup><thead><tr><th></th><th>${t("Project")}</th><th>${t("Progress")}</th><th>${t("Status")}</th><th>${t("Trend")}</th></tr></thead><tbody>${rows.map(r=>r.html).join("")}</tbody></table></div>
    <a class="btn sm" href="#plan" style="margin-top:12px;border:0;padding-inline-start:0">${t("View all projects")} →</a></div>`;
  const types={};DD.forEach(d=>{types[d.type]=types[d.type]||{n:0,o:0};types[d.type].n++;if(d.status!=="Updated")types[d.type].o++});
  const TI={Format:"docs",Procedure:"layers",Guideline:"pin",Manual:"rep",Specification:"set",Policy:"shield","Standard Drawing":"bars","Work Instruction":"edit"};
  const dtype=`<div class="card"><h3>${t("PAM Documents by Type")}<span class="aside">${DS?esc(DS)+" · ":""}${tot} ${t("documents")}</span></h3><div class="rows">${Object.entries(types).sort((a,b)=>b[1].n-a[1].n).map(([ty,x])=>`<button class="rowtile light" data-dtype="${esc(ty)}">${ic(TI[ty]||"docs",20)}<span style="color:var(--navy);font-size:13.5px;font-weight:500;text-align:start">${esc(ty)}</span><b class="num">${x.n}</b><span>${x.o} ${t("outdated")}</span></button>`).join("")}</div></div>`;
  const SECC=["linear-gradient(135deg,#3A86E8,#1E5FC2)","linear-gradient(135deg,#3CAE62,#24894A)","linear-gradient(135deg,#D6AE57,#AE8433)","linear-gradient(135deg,#8E5CC8,#6B3FA8)","linear-gradient(135deg,#0B6B71,#01474D)","linear-gradient(135deg,#4E9AA8,#2C6E7A)"];
  const SECI=["cal","set","bars","target","shield","docs"];
  const dsec=`<div class="card"><h3>${t("PAM Documents by Section")}<span class="aside">${t("updated / total")}</span></h3><div class="rows">${sections().map((s,i)=>{const nn=S.docs.filter(d=>d.section===s).length,u=S.docs.filter(d=>d.section===s&&d.status==="Updated").length;return `<button class="rowtile ${DS&&DS!==s?"dim":""}" data-dsec="${esc(s)}" style="background:${SECC[i%SECC.length]}">${ic(SECI[i%SECI.length],22)}<span style="font-size:13.5px;font-weight:500">${esc(s)}</span><b class="num ltr">${u} / ${nn}</b></button>`}).join("")}</div></div>`;
  // cumulative chart
  const W=520,H=230,L=40,R=16,T=26,B=28,weeks=N*2,cw=W-L-R,chh=H-T-B,x=w=>L+(w-1)*(cw/(weeks-1)),y=v=>T+chh-(v/100)*chh;let g="";
  [0,20,40,60,80,100].forEach(v=>{g+=`<line x1="${L}" x2="${W-R}" y1="${y(v)}" y2="${y(v)}" stroke="#E8ECF2"/><text x="${L-8}" y="${y(v)+4}" font-size="11" fill="#01474D" text-anchor="end">${v}%</text>`});
  for(let w=1;w<=weeks;w++)g+=`<text x="${x(w)}" y="${H-8}" font-size="11" fill="#01474D" text-anchor="middle">W${w}</text>`;
  const pts=[[1,0]].concat(sprints().filter(s=>sprintHasData(s.n)&&s.n<=n).map(s=>[s.n*2,cycleAvg(s.n)]));
  const plan=[[1,0]].concat(sprints().map(s=>[s.n*2,target(s.n)]));
  g+=`<polyline points="${plan.map(p=>x(p[0])+","+y(p[1])).join(" ")}" fill="none" stroke="#9AA6BA" stroke-width="1.6" stroke-dasharray="5 4"/>`;
  if(pts.length>1){g+=`<path d="M${x(1)},${y(0)} ${pts.map(p=>`L${x(p[0])},${y(p[1])}`).join(" ")} L${x(pts[pts.length-1][0])},${y(0)}Z" fill="#3D86E6" opacity=".18"/><polyline points="${pts.map(p=>x(p[0])+","+y(p[1])).join(" ")}" fill="none" stroke="#1E63C8" stroke-width="2.6"/>`;
    pts.forEach(p=>{g+=`<circle cx="${x(p[0])}" cy="${y(p[1])}" r="4" fill="#fff" stroke="#1E63C8" stroke-width="2"/>`});
    const lp=pts[pts.length-1];const bx=Math.min(x(lp[0])-26,W-R-52);g+=`<rect x="${bx}" y="${y(lp[1])-30}" width="52" height="21" rx="4" fill="#1E63C8"/><text x="${bx+26}" y="${y(lp[1])-15}" font-size="12.5" font-weight="700" fill="#fff" text-anchor="middle">${fmt(lp[1])}</text>`}
  const cum=`<div class="card"><h3>${t("12-Week Plan – Cumulative Progress")}<span class="aside">– – ${t("planned")}</span></h3><svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="${t("Cumulative progress")}" style="direction:ltr">${g}</svg></div>`;
  // PAM documents: cumulative share of updated documents, week by week (last 12 weeks)
  const docCum=(()=>{const W2=520,H2=230,L2=40,R2=16,T2=26,B2=28,NW=12,end=today();const wk=Array.from({length:NW+1},(_,i)=>addDays(end,-7*(NW-i)));
    const val=e=>tot?DD.filter(d=>d.status==="Updated"&&(!d.changed||d.changed<=e)).length/tot*100:0;
    const pts=wk.map((e,i)=>[i,val(e)]),cw=W2-L2-R2,chh=H2-T2-B2,x=i=>L2+i*(cw/NW),y=v=>T2+chh-(v/100)*chh;let g="";
    [0,20,40,60,80,100].forEach(v=>{g+=`<line x1="${L2}" x2="${W2-R2}" y1="${y(v)}" y2="${y(v)}" stroke="#E8ECF2"/><text x="${L2-8}" y="${y(v)+4}" font-size="11" fill="#01474D" text-anchor="end">${v}%</text>`});
    wk.forEach((e,i)=>{if(i%2===0)g+=`<text x="${x(i)}" y="${H2-8}" font-size="10.5" fill="#01474D" text-anchor="${i===NW?"end":(i===0?"start":"middle")}">${esc(fmtDate(e))}</text>`});
    g+=`<line x1="${L2}" x2="${W2-R2}" y1="${y(100)}" y2="${y(100)}" stroke="#9AA6BA" stroke-width="1.4" stroke-dasharray="5 4"/>`;
    g+=`<path d="M${x(0)},${y(0)} ${pts.map(p=>`L${x(p[0])},${y(p[1])}`).join(" ")} L${x(NW)},${y(0)}Z" fill="#2E9E44" opacity=".16"/><polyline points="${pts.map(p=>x(p[0])+","+y(p[1])).join(" ")}" fill="none" stroke="#24903A" stroke-width="2.6"/>`;
    pts.forEach((p,i)=>{if(i===NW||i===0||pts[i-1][1]!==p[1])g+=`<circle cx="${x(p[0])}" cy="${y(p[1])}" r="3.6" fill="#fff" stroke="#24903A" stroke-width="2"/>`});
    const lp=pts[NW];const bx=Math.min(x(NW)-26,W2-R2-52);g+=`<rect x="${bx}" y="${Math.max(2,y(lp[1])-30)}" width="52" height="21" rx="4" fill="#24903A"/><text x="${bx+26}" y="${Math.max(2,y(lp[1])-30)+15}" font-size="12.5" font-weight="700" fill="#fff" text-anchor="middle">${Math.round(lp[1])}%</text>`;
    return `<div class="card"><h3>${t("PAM Documentation – Cumulative Progress")}<span class="aside">${DS?esc(DS)+" · ":""}${upd} / ${tot} ${t("updated")} · – – ${t("goal")} 100%</span></h3><svg viewBox="0 0 ${W2} ${H2}" width="100%" role="img" aria-label="${t("PAM Documentation – Cumulative Progress")}" style="direction:ltr">${g}</svg></div>`})();
  return {n,cur,tg,diff,st,onTrack,sp,ns,upd,tot,DS,cnt,k,cyc,chev,docd,ptab,dtype,dsec,cum,docCum};
}
/* ---- section overviews (what the old dashboard showed, split by section) ---- */
VIEWS["plan-overview"]=()=>{const P=dashParts(),k=P.k,n=P.n,sp=sprints(),c=C(),col=XC.plan;
  const card=(title,aside,body,icon)=>xcard("plan",title,aside,body,icon);
  const gz=`<div class="card xg" style="--c1:${col[0]};--c2:${col[1]}"><div class="xg-h"><span class="xic">${ic("cal",20)}</span>${t("Overall Progress")}<span class="aside">${t("Sprint")} ${n}</span></div>`+gauge(P.cur,col[0],col[1],t("Overall Progress"))+`<div class="xg-s">${t("target")} <b class="ltr">${fmt(P.tg)}</b> · <b class="ltr" style="color:${P.diff>=-0.05?"#24903A":"#D23B2E"}">${P.diff>=-0.05?"▲":"▼"} ${Math.abs(P.diff).toFixed(1)}</b> ${t("pts vs. target")}</div></div>`;
  const st=P.st,prj=xdonut("plan",t("Projects"),[["#2E9E44",st.done],["#2F80ED",st.ok],["#E8821E",st.warn],["#D23B2E",st.bad]],c.goals.length,t("Projects"),[[t("Completed"),"#2E9E44",st.done],[t("On Track"),"#2F80ED",st.ok],[t("At Risk"),"#E8821E",st.warn],[t("Delayed"),"#D23B2E",st.bad]],"layers");
  const spr=card(`${t("12-Week Plan")} – ${t("progress by sprint")}`,`${esc(c.name)}`,sprintStrip(n),"bars");
  const pts=[[0,0]].concat(sp.filter(s=>sprintHasData(s.n)&&s.n<=n).map(s=>[s.n,cycleAvg(s.n)])),plan=[[0,0]].concat(sp.map(s=>[s.n,target(s.n)]));
  const crv=card(t("12-Week Plan – Cumulative Progress"),`– – ${t("planned")}`,curve([{pts:plan,c:"#9AA6BA",dash:true},{pts,c:col[0],fill:true}],["Start"].concat(sp.map(s=>"S"+s.n)),{h:240},"bars"));
  const G=c.goals.slice().sort((a,b)=>a.no-b.no);
  const pb=card(t("Progress by project"),`${t("Sprint")} ${n}`,bars3d(G.map(g=>{const v=goalAvg(g,n),s2=status(v,n);return {x:String(g.no),v,c:SCOL[s2],txt:v==null?"—":Math.round(v)+"%",tip:`${g.no}. ${g.title}`}}),{h:250,bw:30})+legend([[t("Completed"),SCOL.done],[t("On Track"),SCOL.ok],[t("At Risk"),SCOL.warn],[t("Delayed"),SCOL.bad]]));
  return `<div class="grid g4">${k("target",t("Overall Progress"),fmt(P.cur),`${P.diff>=-0.05?"▲":"▼"} ${Math.abs(P.diff).toFixed(1)} ${t("pts vs. target")} ${fmt(P.tg)}`,P.diff>=-0.05?"up":"down")}
   ${k("layers",t("Projects"),c.goals.length,`${P.onTrack} ${t("On Track")} | ${P.st.bad} ${t("Delayed")} | ${P.st.warn} ${t("At Risk")}`)}
   ${k("shield",t("Completed tasks"),P.cnt.done,`${P.cnt.prog} ${t("In progress")} | ${P.cnt.ns} ${t("Not started")}`)}
   ${k("cal",t("Next Submission"),`<span style="font-size:24px">${esc(P.ns.deadline.replace(/ \d{4}$/,""))}</span>`,`${t("Sprint")} ${P.ns.n} ${t("report")} · CEO ${esc(P.ns.ceo)}`)}</div>
   ${planCards(n)}
   <div class="grid g3e">${gz}${prj}${P.cyc}</div><div class="ov-full">${spr}</div><div class="grid g2e">${crv}${pb}</div><div class="ov-full">${P.chev}</div><div class="ov-full">${P.ptab}</div>`};
function planCards(n){const c=C(),col=XC.plan,A=alerts().filter(a=>a.sec==="plan");
  const links=hlink("plan","cal",t("Plan & progress"),t("All projects, tasks and sprint progress"),col)+(canEdit("plan")?hlink("plan-import","up",t("Import file"),t("Word sprint report"),col):"")+hlink("reports-plan","rep",t("12-Week Plan Reports"),t("CEO sprint form, cycle summary"),col);
  const G=c.goals.slice().sort((a,b)=>a.no-b.no).map(g=>{const v=goalAvg(g,n),st=status(v,n),al=A.filter(a=>new RegExp("^"+g.no+"\\.").test(a.text)&&a.sev!=="info").length;
    return hcard({href:"plan",attr:`data-popen="${g.id}"`,c:[SCOL[st]==="#9AA6BA"?col[0]:SCOL[st],col[1]],top:`<span class="hc-no" style="background:${col[0]}">${g.no}</span>${stPill(st)}`,title:g.title,sub:g.dep?g.dep:"",pct:v,foot:`${g.tasks.length} ${t("tasks")} · ${t("Sprint")} ${n}`,al})}).join("");
  return `<div class="hlinks">${links}</div>${hhead(`${t("Projects")} <span class="aside">${c.goals.length}</span>`)}<div class="hcards">${G}</div>`}
VIEWS["docs-overview"]=()=>{const P=dashParts(),k=P.k,pc=P.tot?Math.round(P.upd/P.tot*100):0,col=XC.docs,docs=P.DS?S.docs.filter(d=>d.section===P.DS):S.docs;
  const card=(title,aside,body,icon)=>xcard("docs",title,aside,body,icon);
  const PT=pamTotals();
  const gz=P.DS?`<div class="card xg" style="--c1:${col[0]};--c2:${col[1]}"><div class="xg-h"><span class="xic">${ic("docs",20)}</span>${t("Updated")}<span class="aside">${esc(P.DS)}</span></div>`+gauge(P.tot?P.upd/P.tot*100:0,col[0],col[1],t("Updated"))+`<div class="xg-s"><b>${P.upd}</b> / ${P.tot} ${t("documents updated")}</div></div>`
   :`<div class="card xg" style="--c1:${col[0]};--c2:${col[1]}"><div class="xg-h"><span class="xic">${ic("docs",20)}</span>${t("Completion")}<span class="aside">${t("All documents")}</span></div>`+gauge(PT.pct,col[0],col[1],t("Completion"))+`<div class="xg-s"><b>${PT.closed}</b> ${t("closed")} / ${PT.all} · <b>${PT.remaining}</b> ${t("remaining")}</div></div>`;
  const sb=card(`${t("PAM Documentation")} – ${t("by section")}`,t("updated / total"),secBars(S.docs),"layers");
  const secs=sections(),mx=Math.max(4,Math.ceil(Math.max(1,...secs.map(s=>S.docs.filter(d=>d.section===s).length))/4)*4);
  const pam=card(`${t("PAM Documents")} – ${t("by section")}`,t("updated / total"),bars3d(secs.map(s=>{const a=S.docs.filter(d=>d.section===s),u=a.filter(d=>d.status==="Updated").length;return {x:s,segs:[{v:u,c:"#2E9E44"},{v:a.length-u,c:col[0]}],txt:`${u}/${a.length}`}}),{max:mx,unit:"",h:240,rot:true})+legend([[t("Updated"),"#2E9E44"],[t("Outdated"),col[0]]]),"bars");
  return `<div class="grid g4">${P.DS?`${k("docs",esc(P.DS),P.tot,`${S.docs.length} ${t("documents")}`)}
   ${k("shield",t("Updated"),P.upd,`${pc}% ${t("of documents")}`,"up")}
   ${k("bell",t("Outdated"),P.tot-P.upd,`${100-pc}% ${t("of documents")}`,P.tot-P.upd?"down":"")}
   ${k("layers",t("Sections"),sections().length,`${S.docs.length} ${t("documents")}`)}`
   :`${k("docs",t("Total documents"),PT.all,t("PAM register"))}
   ${k("shield",t("Closed"),PT.closed,t("up to date"),"up")}
   ${k("bell",t("Remaining"),PT.remaining,t("still outdated"),PT.out?"down":"")}
   ${k("target",t("Completion"),Math.round(PT.pct*10)/10+"%",`${PT.closed} / ${PT.all}`,"up")}`}</div>
   ${docCards()}
   <div class="grid g3e">${gz}${P.docd}${sb}</div><div class="grid g2e">${pam}${P.docCum}</div><div class="ov-full">${P.dtype}</div>`};
function docCards(){const col=XC.docs;
  const links=hlink("docs","docs",t("All documents"),`${S.docs.length} ${t("documents")}`,col,`data-psec=""`)+(canEdit("docs")?hlink("docs-import","up",t("Import file"),t("Master Excel"),col):"")+hlink("reports-docs","rep",t("PAM Reports"),t("Status report, master Excel"),col);
  const C2=sections().map(sc=>{const a=S.docs.filter(d=>d.section===sc),u=a.filter(d=>d.status==="Updated").length,fp=[...new Set(a.map(d=>d.focal).filter(Boolean))].join(" · ");
    return hcard({href:"docs",attr:`data-psec="${esc(sc)}"`,c:col,top:`<span class="hc-ic">${ic("docs",16)}</span><span class="hc-n">${a.length} ${t("documents")}</span>`,title:sc,sub:fp,pct:a.length?u/a.length*100:null,foot:`${u} ${t("Updated")} · ${a.length-u} ${t("Outdated")}`,al:a.length-u})}).join("");
  return `<div class="hlinks">${links}</div>${hhead(`${t("Sections")} <span class="aside">${sections().length}</span>`)}<div class="hcards">${C2}</div>`}
BIND["plan-overview"]=()=>_bindDash();BIND["docs-overview"]=()=>_bindDash();
BIND.dashboard=()=>{
  document.querySelectorAll("[data-sp]").forEach(b=>b.onclick=()=>{UI.sprint=+b.dataset.sp;render()});
  document.querySelectorAll("[data-goal]").forEach(r=>r.onclick=()=>{UI.open={[r.dataset.goal]:true};location.hash="plan"});
  document.querySelectorAll("[data-dtype]").forEach(b=>b.onclick=()=>{UI.docF={section:UI.docF.section,type:b.dataset.dtype,focal:"",status:"",q:""};location.hash="docs"});
  document.querySelectorAll("[data-dsec]").forEach(b=>b.onclick=()=>{UI.docF={section:b.dataset.dsec,type:"",focal:"",status:"",q:""};location.hash="docs"});
};

/* ---- infographic charts (SVG): 3D columns, smooth curves, gauges ---- */
const XC={plan:["#2F80ED","#1B4FB5"],docs:["#F2A93B","#C26D0C"],bsc:["#8B5CF6","#5A2DB6"],kpi:["#14B8A6","#0B776B"]};
let _gid=0;
function shade(hex,p){const n=parseInt(hex.slice(1),16);let r=n>>16,g=n>>8&255,b=n&255;const f=x=>Math.round(p<0?x*(1+p):x+(255-x)*p);return "#"+[f(r),f(g),f(b)].map(x=>Math.max(0,Math.min(255,x)).toString(16).padStart(2,"0")).join("")}
// items: [{x:"label", segs:[{v,c}] } or {x, v, c, txt}]; opts: {max,h,unit,target:[values per item],tip}
function bars3d(items,o={}){
  const W=o.w||560,H=o.h||250,L=40,R=14,T=26,B=o.rot?58:34,max=o.max||100,cw=W-L-R,chh=H-T-B,n=Math.max(1,items.length),slot=cw/n,bw=Math.min(o.bw||44,slot*.56),d=Math.min(14,bw*.32),dy=d*.6;
  const y=v=>T+chh-(Math.max(0,Math.min(max,v))/max)*chh;let g=`<defs>`;const uid="g"+(++_gid);
  g+=`</defs>`;
  [0,25,50,75,100].map(p=>p*max/100).forEach(v=>{g+=`<line x1="${L}" x2="${W-R}" y1="${y(v)}" y2="${y(v)}" stroke="#E8ECF2"/><text x="${L-8}" y="${y(v)+4}" font-size="10.5" fill="#56627A" text-anchor="end">${Math.round(v)}${o.unit==null?"%":o.unit}</text>`});
  g+=`<polygon points="${L},${y(0)} ${L+d},${y(0)-dy} ${W-R+0},${y(0)-dy} ${W-R-d},${y(0)}" fill="#E9EDF3"/>`;
  items.forEach((it,i)=>{const x0=L+i*slot+(slot-bw-d)/2;let base=y(0);const segs=it.segs||[{v:it.v==null?0:it.v,c:it.c}];let acc=0;
    segs.forEach((s,j)=>{if(!s.v)return;const top=y(acc+s.v),bot=y(acc);acc+=s.v;const c=s.c,id=uid+"_"+i+"_"+j;
      g+=`<linearGradient id="${id}" x1="0" x2="1"><stop offset="0" stop-color="${shade(c,.12)}"/><stop offset="1" stop-color="${shade(c,-.08)}"/></linearGradient>`;
      g+=`<rect x="${x0}" y="${top}" width="${bw}" height="${Math.max(0,bot-top)}" fill="url(#${id})"/>`;
      g+=`<polygon points="${x0+bw},${top} ${x0+bw+d},${top-dy} ${x0+bw+d},${bot-dy} ${x0+bw},${bot}" fill="${shade(c,-.3)}"/>`;
      if(j===segs.length-1||acc>=segs.reduce((a,z)=>a+(z.v||0),0))g+=`<polygon points="${x0},${top} ${x0+d},${top-dy} ${x0+bw+d},${top-dy} ${x0+bw},${top}" fill="${shade(c,.35)}"/>`});
    const tot=segs.reduce((a,z)=>a+(z.v||0),0);
    if(!tot)g+=`<polygon points="${x0},${base} ${x0+d},${base-dy} ${x0+bw+d},${base-dy} ${x0+bw},${base}" fill="#D5DBE5"/>`;
    if(o.target&&o.target[i]!=null){const ty=y(o.target[i]);g+=`<line x1="${x0-5}" x2="${x0+bw+d+5}" y1="${ty-dy/2}" y2="${ty-dy/2}" stroke="#01474D" stroke-width="2" stroke-dasharray="4 3"/>`}
    g+=`<text x="${x0+(bw+d)/2}" y="${y(tot)-dy-7}" font-size="${n>10?9.5:12}" font-weight="700" fill="#01474D" text-anchor="middle">${esc(it.txt!=null?it.txt:(it.v==null&&!it.segs?"—":Math.round(tot)+(o.unit==null?"%":o.unit)))}</text>`;
    const lx=x0+(bw+d)/2,ly=H-B+16;
    g+=o.rot?`<text x="${lx}" y="${ly}" font-size="10.5" fill="#01474D" text-anchor="end" transform="rotate(-28 ${lx} ${ly})">${esc(it.x)}</text>`:`<text x="${lx}" y="${ly}" font-size="11" font-weight="600" fill="#01474D" text-anchor="middle">${esc(it.x)}</text>`;
    if(it.tip)g+=`<rect x="${x0}" y="${T}" width="${bw+d}" height="${chh}" fill="transparent"><title>${esc(it.tip)}</title></rect>`});
  return `<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" style="direction:ltr;display:block">${g}</svg>`}
function smoothPath(p){if(p.length<2)return "";let s=`M${p[0][0]},${p[0][1]}`;for(let i=0;i<p.length-1;i++){const p0=p[i-1]||p[i],p1=p[i],p2=p[i+1],p3=p[i+2]||p2;
  s+=` C${p1[0]+(p2[0]-p0[0])/6},${p1[1]+(p2[1]-p0[1])/6} ${p2[0]-(p3[0]-p1[0])/6},${p2[1]-(p3[1]-p1[1])/6} ${p2[0]},${p2[1]}`}return s}
// series: [{pts:[[x,v]],c,dash,fill,label}], xs: labels by x index (0..N)
function curve(series,xs,o={}){const W=o.w||560,H=o.h||250,L=40,R=16,T=24,B=30,N=xs.length-1,cw=W-L-R,chh=H-T-B,x=i=>L+i*cw/Math.max(1,N),y=v=>T+chh-(v/100)*chh;let g="";const uid="c"+(++_gid);
  [0,25,50,75,100].forEach(v=>{g+=`<line x1="${L}" x2="${W-R}" y1="${y(v)}" y2="${y(v)}" stroke="#E8ECF2"/><text x="${L-8}" y="${y(v)+4}" font-size="10.5" fill="#56627A" text-anchor="end">${v}%</text>`});
  xs.forEach((l,i)=>{if(l)g+=`<text x="${x(i)}" y="${H-9}" font-size="10.5" fill="#01474D" text-anchor="${i===0?"start":i===N?"end":"middle"}">${esc(l)}</text>`});
  series.forEach((s,k)=>{const P=s.pts.map(p=>[x(p[0]),y(p[1])]);if(P.length<2)return;const path=smoothPath(P);
    if(s.fill)g+=`<linearGradient id="${uid}${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${s.c}" stop-opacity=".35"/><stop offset="1" stop-color="${s.c}" stop-opacity="0"/></linearGradient><path d="${path} L${P[P.length-1][0]},${y(0)} L${P[0][0]},${y(0)}Z" fill="url(#${uid}${k})"/>`;
    g+=`<path d="${path}" fill="none" stroke="${s.c}" stroke-width="${s.dash?1.8:3}" ${s.dash?'stroke-dasharray="6 5"':""} stroke-linecap="round"/>`;
    if(!s.dash){P.forEach(p=>{g+=`<circle cx="${p[0]}" cy="${p[1]}" r="4.2" fill="#fff" stroke="${s.c}" stroke-width="2.4"/>`});const lp=P[P.length-1],v=s.pts[s.pts.length-1][1];const bx=Math.min(lp[0]-27,W-R-54);
      g+=`<rect x="${bx}" y="${Math.max(2,lp[1]-32)}" width="54" height="22" rx="6" fill="${s.c}"/><text x="${bx+27}" y="${Math.max(2,lp[1]-32)+15.5}" font-size="12.5" font-weight="700" fill="#fff" text-anchor="middle">${(Math.round(v*10)/10)}%</text>`}});
  return `<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" style="direction:ltr;display:block">${g}</svg>`}
function gauge(p,c1,c2,label,sub){const W=220,H=124,cx=110,cy=112,r=86,sw=16,v=p==null?0:Math.max(0,Math.min(100,p)),uid="ga"+(++_gid);
  const pt=a=>[cx+r*Math.cos(Math.PI*(1-a)),cy-r*Math.sin(Math.PI*(1-a))];const [x1,y1]=pt(0),[x2,y2]=pt(1),[xv,yv]=pt(v/100);
  const ang=Math.PI*(1-v/100),nx=cx+(r-26)*Math.cos(ang),ny=cy-(r-26)*Math.sin(ang);
  let ticks="";for(let i=0;i<=10;i++){const a=Math.PI*(1-i/10),o=r+sw/2+3,ii=r+sw/2+(i%5?7:11);ticks+=`<line x1="${cx+o*Math.cos(a)}" y1="${cy-o*Math.sin(a)}" x2="${cx+ii*Math.cos(a)}" y2="${cy-ii*Math.sin(a)}" stroke="#B8C2D1" stroke-width="${i%5?1:1.6}"/>`}
  return `<svg viewBox="0 0 ${W} ${H}" width="100%" style="direction:ltr;display:block;max-width:230px;margin:0 auto" role="img" aria-label="${esc(label)} ${p==null?"—":Math.round(p)+"%"}"><defs><linearGradient id="${uid}" x1="0" x2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs>
   <path d="M${x1},${y1} A${r},${r} 0 0 1 ${x2},${y2}" fill="none" stroke="#EDF0F5" stroke-width="${sw}" stroke-linecap="round"/>
   ${v>0?`<path d="M${x1},${y1} A${r},${r} 0 0 1 ${xv},${yv}" fill="none" stroke="url(#${uid})" stroke-width="${sw}" stroke-linecap="round"/>`:""}
   ${v>0?`<circle cx="${xv}" cy="${yv}" r="7" fill="#fff" stroke="${c2}" stroke-width="3"/>`:""}
   <text x="${cx}" y="${cy-10}" font-size="32" font-weight="700" fill="#01474D" text-anchor="middle">${p==null?"—":(Math.round(p*10)/10)+"%"}</text>
</svg>`}
function legend(parts){return `<div class="xleg">${parts.map(p=>`<span><i style="background:${p[1]}"></i>${esc(p[0])}${p[2]!=null?` <b class="num">${p[2]}</b>`:""}</span>`).join("")}</div>`}
function numLegend(items){return `<ol class="nleg">${items.map(x=>`<li><b>${esc(x.n)}</b><span dir="auto">${esc(x.t)}</span></li>`).join("")}</ol>`}
const BSC_STATUSES=["Completed","Ongoing","On hold","Not started"];
const ST_COL={"Completed":"#2E9E44","On hold":"#E8821E","Not started":"#9AA6BA"};
const xAvg=a=>{const v=a.map(g=>g.progress).filter(x=>x!=null);return v.length?v.reduce((x,y)=>x+y,0)/v.length:null};
// status donut + 3D bars for a BSC/KPI list (used by the dashboard and the section overviews)
function trCharts(arr,key,o={}){const col=XC[key][0],cnt=s=>arr.filter(g=>g.status===s).length,sorted=arr.slice().sort((a,b)=>(a.no||0)-(b.no||0));
  const segs=BSC_STATUSES.map(s=>[ST_COL[s]||col,cnt(s)]);
  const donutCard=`<div class="donutrow">${donut(segs,xPct(xAvg(arr)),t("Average"))}<div class="lg">${BSC_STATUSES.map(s=>`<div><i style="background:${ST_COL[s]||col}"></i>${t(s)}<b class="num">${cnt(s)}</b></div>`).join("")}${o.types?o.types.map(ty=>`<div><i style="background:#fff;border:2px solid ${col}"></i>${t(ty+"s")}<b class="num">${arr.filter(g=>g.type===ty).length}</b></div>`).join(""):""}</div></div>`;
  const bars=bars3d(sorted.map(g=>({x:String(g.no).padStart(2,"0"),v:g.progress,c:ST_COL[g.status]&&g.status!=="Not started"?ST_COL[g.status]:(o.types&&g.type===o.types[1]?shade(col,-.25):col),tip:`${g.no}. ${g.title}`})),{h:o.h||250});
  return {donutCard,bars,leg:numLegend(sorted.map(g=>({n:String(g.no).padStart(2,"0"),t:g.title+(g.type?` (${t(g.type)})`:"")})))}}
const xPct=v=>v==null?"—":Math.round(v)+"%";
const XI={plan:"cal",docs:"docs",bsc:"layers",kpi:"target"};
// PAM: the full register has more documents than the app tracks. Closed ones (already finished) count as done.
// The PAM register holds 264 documents. Every document not still "Outdated" in the app counts as closed:
// closed = total − outdated, remaining = outdated. Updating a document moves it from remaining to closed.
// Completion of the whole PAM register: every document in the app (the closed library documents plus the ones under review).
function pamTotals(){const n=S.docs.length,u=S.docs.filter(d=>d.status==="Updated").length,out=n-u;return {closed:u,remaining:out,upd:u,out,all:n,done:u,pct:n?u/n*100:0}}
// Adds the closed PAM library documents (src/pamlib.js) once; documents already in the app (same number) are kept as they are.
function mergeLib(){const L=window.PAM_LIB||[];if(!L.length||!S.docs||S.docsLib===1)return false;const nm=x=>String(x||"").toUpperCase().replace(/[^A-Z0-9]/g,"");
  const have=new Set(S.docs.map(d=>nm(d.number)).filter(Boolean)),ids=new Set(S.docs.map(d=>d.id));L.forEach(d=>{if(ids.has(d.id)||(d.number&&have.has(nm(d.number))))return;S.docs.push(clone(d))});S.docsLib=1;return true}
const xcard=(key,title,aside,body,icon,cls)=>`<div class="card xcard ${cls||""}" style="--c1:${XC[key][0]};--c2:${XC[key][1]}"><h3><span class="xic">${ic(icon||XI[key],18)}</span>${title}${aside?`<span class="aside">${aside}</span>`:""}</h3>${body}</div>`;
const xgcard=(key,href,title,p,sub)=>`<a class="card xg" href="#${href}" style="--c1:${XC[key][0]};--c2:${XC[key][1]}"><div class="xg-h"><span class="xic">${ic(XI[key],20)}</span>${title}</div>${gauge(p,XC[key][0],XC[key][1],title)}<div class="xg-s">${sub}</div></a>`;
const xdonut=(key,title,segs,center,label,lg,icon)=>xcard(key,title,"",`<div class="xdn">${donut(segs,center,label,120)}${legend(lg)}</div>`,icon);
function sprintStrip(n){const sp=sprints(),N=sp.length;
  return `<div class="xstrip" style="--n:${N}">${sp.map((s,i)=>{const has=sprintHasData(s.n),v=has?cycleAvg(s.n):null,f=N>1?i/(N-1):1,bg=`color-mix(in srgb,#0B3A8F ${Math.round(12+f*88)}%,#D6E7FC)`;
    return `<div class="xs${s.n===n?" on":""}"><span>S${s.n}</span><b style="background:${bg};color:${f>.35?"#fff":"#0B3A8F"}">${has?Math.round(v)+"%":"—"}</b><small>${t("target")} ${Math.round(target(s.n))}%</small></div>`}).join("")}</div>`}
function secBars(docs){return `<div class="xsec">${sections().map(sc=>{const a=docs.filter(d=>d.section===sc),u=a.filter(d=>d.status==="Updated").length,p=a.length?u/a.length*100:0;
  return `<button class="xsb" data-dsec="${esc(sc)}"><span dir="auto">${esc(sc)}</span><b class="num" dir="ltr">${u} / ${a.length}</b><i><em style="width:${p}%"></em></i></button>`}).join("")}</div>`}

/* ---- executive dashboard (infographic) ---- */
VIEWS.dashboard=()=>{
  const n=UI.sprint,cur=cycleAvg(n),tg=target(n),c=C(),sp=sprints();
  const st={done:0,ok:0,warn:0,bad:0,gray:0};c.goals.forEach(g=>st[status(goalAvg(g,n),n)]++);
  const docs=S.docs,upd=docs.filter(d=>d.status==="Updated").length,PT=pamTotals(),dp=PT.pct;
  const B=S.bsc.goals,K=S.kpi.goals,bAvg=xAvg(B),kAvg=xAvg(K);
  const card=(key,title,aside,body,icon)=>xcard(key,title,aside,body,icon),gcard=xgcard;
  const gauges=`<div class="xgauges">
   ${gcard("plan","plan-overview",t("12-Week Plan"),cur,`${esc(c.name)} · ${t("Sprint")} ${n} · ${t("target")} <b class="ltr">${fmt(tg)}</b>`)}
   ${gcard("docs","docs-overview",t("PAM Documentation"),dp,`<b>${PT.done}</b> / ${PT.all} ${t("documents completed")}`)}
   ${gcard("bsc","bsc","BSC",bAvg,`${B.filter(g=>g.status==="Completed").length} / ${B.length} ${t("goals completed")}`)}
   ${gcard("kpi","kpi",t("KPIs & Initiatives"),kAvg,`${K.filter(g=>g.status==="Completed").length} / ${K.length} ${t("items completed")}`)}</div>`;
  // section comparison (3D) + 12-week curve
  const comp=bars3d([{x:t("12-Week Plan"),v:cur,c:XC.plan[0],txt:fmt(cur)},{x:"PAM",v:dp,c:XC.docs[0]},{x:"BSC",v:bAvg,c:XC.bsc[0]},{x:"KPIs",v:kAvg,c:XC.kpi[0]}],{bw:64,h:230});
  const pts=[[0,0]].concat(sp.filter(s=>sprintHasData(s.n)&&s.n<=n).map(s=>[s.n,cycleAvg(s.n)])),plan=[[0,0]].concat(sp.map(s=>[s.n,target(s.n)]));
  const crv=curve([{pts:plan,c:"#9AA6BA",dash:true},{pts,c:XC.plan[0],fill:true}],["Start"].concat(sp.map(s=>"S"+s.n)),{h:230});
  const row2=`<div class="grid g2e">${card("plan",t("Progress by section"),t("average %"),comp,"users")}${card("plan",`${t("12-Week Plan")} – ${t("Cumulative Progress")}`,`– – ${t("planned")}`,crv,"bars")}</div>`;
  // donuts
  const dn=xdonut;
  const tr=K.length?null:null;
  const bs=BSC_STATUSES,cnt=(a,s)=>a.filter(g=>g.status===s).length;
  const donuts=`<div class="grid g4d">
   ${dn("plan",`${t("12-Week Plan")} · ${t("Projects")}`,[["#2E9E44",st.done],["#2F80ED",st.ok],["#E8821E",st.warn],["#D23B2E",st.bad]],c.goals.length,t("Projects"),[[t("Completed"),"#2E9E44",st.done],[t("On Track"),"#2F80ED",st.ok],[t("At Risk"),"#E8821E",st.warn],[t("Delayed"),"#D23B2E",st.bad]])}
   ${dn("docs",t("PAM Documentation"),[["#2E9E44",PT.closed],[XC.docs[0],PT.remaining]],PT.all,t("documents"),[[t("Closed"),"#2E9E44",PT.closed],[t("Remaining"),XC.docs[0],PT.remaining]])}
   ${dn("bsc","BSC",bs.map(s=>[ST_COL[s]||XC.bsc[0],cnt(B,s)]),B.length,t("goals"),bs.map(s=>[t(s),ST_COL[s]||XC.bsc[0],cnt(B,s)]))}
   ${dn("kpi",t("KPIs & Initiatives"),[[XC.kpi[0],K.filter(g=>g.type==="KPI").length],[shade(XC.kpi[0],-.35),K.filter(g=>g.type==="Initiative").length]],K.length,t("items"),[["KPIs",XC.kpi[0],K.filter(g=>g.type==="KPI").length],[t("Initiatives"),shade(XC.kpi[0],-.35),K.filter(g=>g.type==="Initiative").length],[t("Completed"),"#2E9E44",cnt(K,"Completed")]])}</div>`;
  // per-item 3D bars
  const bc=trCharts(B,"bsc",{h:210}),kc=trCharts(K,"kpi",{types:["KPI","Initiative"],h:210});
  const row4=`<div class="grid g2e">${card("bsc",`BSC – ${t("Progress by goal")}`,`<a href="#bsc-reports">${t("Details")}</a>`,bc.bars,"target")}${card("kpi",`${t("KPIs & Initiatives")} – ${t("Progress by item")}`,`<a href="#kpi-reports">${t("Details")}</a>`,kc.bars+legend([["KPI",XC.kpi[0]],[t("Initiative"),shade(XC.kpi[0],-.25)],[t("Completed"),"#2E9E44"]]),"bars")}</div>`;
  // PAM by section (progress bars) + 12-week sprint progression strip
  const row5=`<div class="card xcard xsplit"><div style="--c1:${XC.docs[0]};--c2:${XC.docs[1]}"><h3><span class="xic">${ic("docs",18)}</span>${t("PAM Documentation")} – ${t("by section")}<span class="aside">${t("updated / total")}</span></h3>${secBars(docs)}</div><div style="--c1:${XC.plan[0]};--c2:${XC.plan[1]}"><h3><span class="xic">${ic("bars",18)}</span>${t("12-Week Plan")} – ${t("progress by sprint")}</h3>${sprintStrip(n)}</div></div>`;
  return `<div class="xhead"><div><b>${t("Executive summary")}</b><span>${t("Planning & Asset Management")} · ${new Date().toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"})}</span></div><button class="btn" id="xPrint">${t("Print / Save as PDF")}</button></div>${gauges}${row2}${donuts}${row4}${row5}`;
};
const _bindDash=BIND.dashboard;
BIND.dashboard=()=>{_bindDash();document.querySelectorAll("[data-href]").forEach(r=>r.onclick=()=>{location.hash=r.dataset.href});const p=$("#xPrint");if(p)p.onclick=()=>window.print()};

/* ================= 12-week plan ================= */
VIEWS.plan=()=>{
  const n=UI.sprint,tg=target(n);
  const tabs=sprints().map(s=>{const has=sprintHasData(s.n);return `<button class="tab ${s.n===n?"on":""}" data-sp="${s.n}"><b>${t("Sprint")} ${s.n}</b><small class="ltr">${esc(fmtDate(s.start))} – ${esc(fmtDate(s.end))}</small><small class="${has?"ok":""}">${has?fmt(cycleAvg(s.n)):t("No data yet")}</small></button>`}).join("");
  const F=UI.planF;
  const deps=[...new Set(C().goals.map(g=>g.dep))];
  let list=C().goals.filter(g=>(!F.dep||g.dep===F.dep)&&(!F.status||status(goalAvg(g,n),n)===F.status));
  const missing=C().goals.reduce((a,g)=>a+g.tasks.filter(tk=>needsJust(n,tk.id)).length,0);
  const tools=`<div class="card" style="padding:12px 14px"><div class="toolbar">
    <label class="filt"><span>${t("Status")}</span><select id="fSt"><option value="">${t("All")}</option>${["done","ok","warn","bad"].map(s=>`<option value="${s}" ${F.status===s?"selected":""}>${t(SLBL[s])}</option>`).join("")}</select></label>
    <label class="filt"><span>${t("Dependency")}</span><select id="fDep"><option value="">${t("All")}</option>${deps.map(d=>`<option ${F.dep===d?"selected":""}>${esc(d)}</option>`).join("")}</select></label>
    <span style="font-size:12.5px;color:var(--mut)">${C().goals.length} ${t("projects")} · ${C().goals.reduce((a,g)=>a+g.tasks.length,0)} ${t("tasks")} · ${t("target this sprint")} ${fmt(tg)}</span>
    <span class="sp"></span>
    ${n>1?`<button class="btn" id="copyPrev">${t("Copy from Sprint")} ${n-1}</button>`:""}
    <button class="btn" id="addGoal">${ic("plus",16)} ${t("Add project")}</button>
    <a class="btn pri" href="#reports-plan" id="prevRep">${t("Preview report")}</a></div></div>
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
  $("#prevRep").onclick=()=>{UI.rep.group="plan";UI.rep.type="sprint";UI.rep.sprint=UI.sprint};
  const cp=$("#copyPrev");if(cp)cp.onclick=()=>confirmBox(t("Copy all progress and justifications from Sprint")+" "+(n-1)+" "+t("into Sprint")+" "+n+"? "+t("Current values in this sprint will be replaced."),()=>{C().progress[n]=clone(C().progress[n-1]||{});log(`${t("Sprint")} ${n}: ${t("copied from Sprint")} ${n-1}`);persist();render()});
  document.querySelectorAll("[data-edit]").forEach(b=>b.onclick=()=>editGoal(b.dataset.edit));
  const setP=(id,patch,msg)=>{C().progress[n]=C().progress[n]||{};C().progress[n][id]=Object.assign({v:0,j:""},C().progress[n][id],patch);persist(msg)};
  document.querySelectorAll("[data-pct]").forEach(inp=>inp.onchange=()=>{
    const raw=inp.value.trim();let v;if(raw==="-"||raw==="–"||raw.toLowerCase()==="n/a")v=null;else{v=parseFloat(raw.replace("%",""));if(isNaN(v)){toast(t("Enter a number from 0 to 100, or - for not applicable."));inp.value=pv(n,inp.dataset.pct).v??"-";return}v=Math.max(0,Math.min(100,v))}
    const old=pv(n,inp.dataset.pct).v;const tk=findTask(inp.dataset.pct);setP(inp.dataset.pct,{v});
    log(`${tk.label} ${t("progress")} ${pctTxt(old)} → ${pctTxt(v)} (${t("Sprint")} ${n})`,v!=null&&v>=100?"ok":"info");render()});
  document.querySelectorAll("[data-just]").forEach(tx=>{tx.onchange=()=>{const tk=findTask(tx.dataset.just);setP(tx.dataset.just,{j:tx.value.trim()});if(tx.value.trim())log(`${tk.label} ${t("justification")}: ${tx.value.trim()}`,"warn");render()};
    tx.style.height="auto";tx.style.height=Math.max(38,tx.scrollHeight+2)+"px";tx.oninput=()=>{tx.style.height="auto";tx.style.height=tx.scrollHeight+2+"px"}});
};
function findTask(id){for(const g of C().goals){const i=g.tasks.findIndex(x=>x.id===id);if(i>=0)return {g,tk:g.tasks[i],label:`${g.no}.${i+1}`}}return {label:id}}
function editGoal(id){
  const g=id?C().goals.find(x=>x.id===id):{id:"g"+Date.now(),no:Math.max(0,...C().goals.map(x=>x.no))+1,title:"",dep:"Internal",tasks:Array.from({length:6},(_,i)=>({id:"t"+Date.now()+"_"+i,title:""}))};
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
    if(!id){C().goals.push(g);UI.open={[g.id]:true}}
    C().goals.sort((a,b)=>a.no-b.no);log(`${id?t("Project edited"):t("Project added")}: ${g.title}`);persist();render();return true});
  const del=$("#gDel");if(del)del.onclick=()=>{closeModal();confirmBox(t("Delete this project and all its progress?"),()=>{C().goals=C().goals.filter(x=>x.id!==id);log(`${t("Project deleted")}: ${g.title}`,"warn");persist();render()})};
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
    <label class="filt">${ic("search",15)}<input id="fQ" value="${esc(F.q)}" placeholder="${t("Search title or number…")}"></label>
    ${(F.section||F.type||F.focal||F.status||F.q)?`<button class="btn sm" id="fClear">${t("Clear filters")}</button>`:""}
    <span class="sp"></span><button class="btn" id="xlsOut">${t("Export Excel")}</button><button class="btn pri" id="addDoc">${ic("plus",16)} ${t("Add document")}</button></div>
  <div class="tablewrap" style="border-radius:0 0 14px 14px"><table class="t"><thead><tr><th>#</th><th>${t("Number")}</th><th>${t("Document title")}</th><th>${t("Type")}</th><th>${t("Section")}</th><th>${t("Focal point")}</th><th>${t("Status")}</th><th>${t("Comment")}</th><th></th></tr></thead><tbody>${rows||`<tr><td colspan="9" class="empty">${t("No documents match the filters.")}</td></tr>`}</tbody></table></div>
  <div style="padding:10px 14px;font-size:12.5px;color:var(--mut)">${t("Showing")} ${list.length} ${t("of")} ${S.docs.length}</div></div>`;
};
BIND.docs=()=>{
  document.querySelectorAll("[data-sec]").forEach(b=>b.onclick=()=>{UI.docF.section=b.dataset.sec;render()});
  const on=(id,k)=>{$(id).onchange=e=>{UI.docF[k]=e.target.value;render()}};on("#fType","type");on("#fFocal","focal");
  let qt;$("#fQ").oninput=e=>{clearTimeout(qt);qt=setTimeout(()=>{UI.docF.q=e.target.value;render();const i=$("#fQ");i.focus();i.setSelectionRange(i.value.length,i.value.length)},300)};
  const c=$("#fClear");if(c)c.onclick=()=>{UI.docF={section:"",type:"",focal:"",status:"",q:""};render()};
  document.querySelectorAll("[data-st]").forEach(s=>s.onchange=()=>{const d=S.docs.find(x=>x.id===s.dataset.st);const old=d.status;d.status=s.value;d.changed=today();log(`${d.number} ${d.title}: ${t(old)} → ${t(d.status)}`,d.status==="Updated"?"ok":"warn");persist();render()});
  document.querySelectorAll("[data-cm]").forEach(i=>i.onchange=()=>{const d=S.docs.find(x=>x.id===i.dataset.cm);d.comment=i.value.trim();log(`${d.number}: ${t("comment")} "${d.comment}"`);persist()});
  document.querySelectorAll("[data-ed]").forEach(b=>b.onclick=()=>editDoc(b.dataset.ed));
  $("#addDoc").onclick=()=>editDoc(null);
  $("#xlsOut").onclick=()=>exportDocsXlsx(docList()).catch(e=>{toast(t("Export failed: ")+e.message);console.error(e)});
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
    const oldSt=d.status;["title","number","type","section","focal","division","sub","comment","status"].forEach(k=>d[k]=v(k));if(d.status!==oldSt)d.changed=today();
    if(!id)S.docs.push(d);log(`${id?t("Document edited"):t("Document added")}: ${d.number} ${d.title}`);persist();render();return true});
  const del=$("#dDel");if(del)del.onclick=()=>{closeModal();confirmBox(t("Delete this document?"),()=>{S.docs=S.docs.filter(x=>x.id!==id);log(`${t("Document deleted")}: ${d.number} ${d.title}`,"warn");persist();render()})};
}
const xq=v=>String(v==null?"":v).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g,"");
const xcol=i=>String.fromCharCode(65+i);
// Fill the approved master workbook (All Documents + Summary + section sheets) and keep its styles, dropdown and formulas
async function exportDocsXlsx(list){
  if(!window.TEMPLATE_XLSX_B64)throw new Error("Excel template missing");
  const zip=await JSZip.loadAsync(Uint8Array.from(atob(window.TEMPLATE_XLSX_B64),ch=>ch.charCodeAt(0)));
  const wbx=await zip.file("xl/workbook.xml").async("string"),rels=await zip.file("xl/_rels/workbook.xml.rels").async("string");
  const sheets={};wbx.replace(/<sheet name="([^"]+)" sheetId="\d+"[^>]*r:id="(rId\d+)"\/>/g,(m,nm,rid)=>{const tg=(rels.match(new RegExp('Id="'+rid+'"[^>]*Target="([^"]+)"'))||rels.match(new RegExp('Target="([^"]+)"[^>]*Id="'+rid+'"'))||[])[1];if(tg)sheets[nm.replace(/&amp;/g,"&")]="xl/"+tg.replace(/^\/?xl\//,"");return m});
  const docs=list,N=docs.length,cols=["focal","section","division","sub","type","title","number","status","comment"];
  const istr=(ref,s,v)=>v===""||v==null?`<c r="${ref}" s="${s}"/>`:`<c r="${ref}" s="${s}" t="inlineStr"><is><t xml:space="preserve">${xq(v)}</t></is></c>`;
  const rowOpen=(r,ht)=>`<row r="${r}" customFormat="false" ht="${ht||15}" hidden="false" customHeight="false" outlineLevel="0" collapsed="false">`;
  const setRange=(x,last)=>x.replace(/<dimension ref="A1:J\d+"\/>/,`<dimension ref="A1:J${last}"/>`).replace(/<autoFilter ref="A1:J\d+">/,`<autoFilter ref="A1:J${last}">`).replace(/sqref="I2:I\d+"/g,`sqref="I2:I${Math.max(2,last)}"`);
  let wbNew=wbx;const lastOf={};
  // each section has its own row colours in the master: read them from row 2 of its sheet
  const secStyle={};for(const nm of Object.keys(sheets)){if(nm==="All Documents"||nm==="Summary")continue;const x=await zip.file(sheets[nm]).async("string");const r2=(x.match(/<row r="2"[\s\S]*?<\/row>/)||[""])[0];const st=[];r2.replace(/<c r="([A-J])2" s="(\d+)"/g,(m,c,v)=>{st[c.charCodeAt(0)-65]=v;return m});if(st.length===10)secStyle[nm]=st}
  const styleOf=sec=>secStyle[sec]||["2","2","2","2","2","2","3","2","33","3"];
  // All Documents
  {const f=sheets["All Documents"];let x=await zip.file(f).async("string");const head=x.match(/<row r="1"[\s\S]*?<\/row>/)[0];
    const rows=docs.map((d,i)=>{const r=i+2,st=styleOf(d.section).slice();st[8]="4";return rowOpen(r)+`<c r="A${r}" s="${st[0]}" t="n"><v>${i+1}</v></c>`+cols.map((k,j)=>istr(xcol(j+1)+r,st[j+1],d[k]||(k==="division"?"PAM":""))).join("")+"</row>"}).join("");
    x=x.replace(/<sheetData>[\s\S]*<\/sheetData>/,`<sheetData>${head}${rows}</sheetData>`);x=setRange(x,N+1);lastOf["All Documents"]=N+1;zip.file(f,x)}
  // section sheets (formula-linked to All Documents by title)
  for(const nm of Object.keys(sheets)){if(nm==="All Documents"||nm==="Summary")continue;const f=sheets[nm];let x=await zip.file(f).async("string");const head=x.match(/<row r="1"[\s\S]*?<\/row>/)[0];
    const sd=docs.filter(d=>d.section===nm);const ref=c=>`INDEX(&apos;All Documents&apos;!$${c}$2:$${c}$500,MATCH($G{R},&apos;All Documents&apos;!$G$2:$G$500,0))`;
    const fc=(c,r,s,val,wrap)=>`<c r="${c}${r}" s="${s}" t="str"><f aca="false">${(wrap?`IF(${ref(c)}=&quot;&quot;,&quot;&quot;,${ref(c)})`:ref(c)).replace(/\{R\}/g,r)}</f><v>${xq(val)}</v></c>`;
    const q=styleOf(nm);const rows=sd.map((d,i)=>{const r=i+2;return rowOpen(r)+`<c r="A${r}" s="${q[0]}" t="n"><v>${i+1}</v></c>`+fc("B",r,q[1],d.focal)+fc("C",r,q[2],d.section)+fc("D",r,q[3],d.division||"PAM")+fc("E",r,q[4],d.sub)+fc("F",r,q[5],d.type)+istr("G"+r,q[6],d.title)+fc("H",r,q[7],d.number)+fc("I",r,q[8],d.status)+fc("J",r,q[9],d.comment||"",true)+"</row>"}).join("");
    x=x.replace(/<sheetData>[\s\S]*<\/sheetData>/,`<sheetData>${head}${rows}</sheetData>`);x=setRange(x,Math.max(1,sd.length+1));lastOf[nm]=Math.max(1,sd.length+1);zip.file(f,x)}
  // Summary: refresh cached values of its formulas
  {const f=sheets["Summary"];if(f){let x=await zip.file(f).async("string");const val={};const colKey={C:"section",F:"type",I:"status"};
    const cnt=crit=>docs.filter(d=>crit.every(([k,v])=>String(d[k]||"")===v)).length;
    x=x.replace(/<c r="([A-Z]+)(\d+)"([^>]*)><f aca="false">([^<]*)<\/f><v>[^<]*<\/v><\/c>/g,(m,cl,rw,attrs,fm)=>{let v=0;const F=fm.replace(/&apos;/g,"'").replace(/&quot;/g,'"');
      if(/^COUNTIFS/.test(F)){const crit=[];F.replace(/!\$([A-Z])\$2:\$[A-Z]\$500,"([^"]*)"/g,(mm,c,vv)=>{crit.push([colKey[c]||c,vv]);return mm});v=cnt(crit)}
      else if(/^SUM\(([A-Z])(\d+):([A-Z])(\d+)\)/.test(F)){const [,c1,r1,c2,r2]=F.match(/^SUM\(([A-Z])(\d+):([A-Z])(\d+)\)/);for(let c=c1.charCodeAt(0);c<=c2.charCodeAt(0);c++)for(let r=+r1;r<=+r2;r++)v+=val[String.fromCharCode(c)+r]||0}
      else if(/^IFERROR\(([A-Z]+\d+)\/\(([A-Z]+\d+)\+([A-Z]+\d+)\),0\)/.test(F)){const [,a1,b1,c1]=F.match(/^IFERROR\(([A-Z]+\d+)\/\(([A-Z]+\d+)\+([A-Z]+\d+)\),0\)/);const den=(val[b1]||0)+(val[c1]||0);v=den?(val[a1]||0)/den:0}
      val[cl+rw]=v;return `<c r="${cl}${rw}"${attrs}><f aca="false">${fm}</f><v>${v}</v></c>`});zip.file(f,x)}}
  // filter ranges + recalculate when opened
  Object.entries(lastOf).forEach(([nm,last])=>{const q=nm.includes(" ")?`&apos;${xq(nm)}&apos;`:xq(nm);wbNew=wbNew.replace(new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"!\\$A\\$1:\\$J\\$\\d+"),`${q}!$A$1:$J$${last}`)});
  wbNew=wbNew.replace(/<calcPr([^>]*?)\/>/,(m,a)=>`<calcPr${a.replace(/\s*fullCalcOnLoad="[^"]*"/,"")} fullCalcOnLoad="1"/>`);
  zip.file("xl/workbook.xml",wbNew);
  const blob=await zip.generateAsync({type:"blob",mimeType:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"});
  download(blob,`PAM Documents ${today()}.xlsx`);
}

/* ================= BSC & KPIs: one tracker per section (goal/item pages with tasks, reports) ================= */
const TR={};
function Tracker(cfg){const K=cfg.key,D=()=>S[K],W=cfg.words||{},tt=s=>t(W[s]||s),TY=cfg.types||null,ONE=cfg.one||"Goal",MANY=cfg.many||"Goals";
// D().goals[] = {id,no,title,subtitle,owner,due,status,progress(0-100|null),tasks:[{id,title,status,progress,due,owner,note,updated}]}
const BSC_ST=["Not started","Ongoing","On hold","Completed"];
const BSC_CLS={"Not started":"gray","Ongoing":"ok","On hold":"warn","Completed":"done"};
const bscGoals=()=>D().goals.slice().sort((a,b)=>(a.no||0)-(b.no||0));
const bscGoal=id=>D().goals.find(g=>g.id===id);
const bscNo=n=>String(n||0).padStart(2,"0");
const bscPct=v=>v==null||v===""||isNaN(v)?null:Math.max(0,Math.min(100,Math.round(+v)));
const bscP=v=>v==null?"—":v+"%";
const bscPill=s=>`<span class="st ${BSC_CLS[s]||"gray"}">${tt(s||"—")}</span>`;
const tyPill=g=>TY&&g.type?`<span class="ty ${g.type===TY[0]?"a":"b"}">${tt(g.type)}</span>`:"";
const tyF=()=>UI.trF[K]||"";
const bscDone=g=>g.tasks.filter(k=>k.status==="Completed").length;
function bscAvg(arr){const v=arr.map(k=>k.progress).filter(x=>x!=null);return v.length?v.reduce((a,b)=>a+b,0)/v.length:null}
function bscLast(g){const d=g.tasks.map(k=>k.updated||"").concat(g.updated||"").filter(Boolean).sort();return d.length?d[d.length-1]:""}
const fmtD=d=>d?new Date(d+"T00:00:00").toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"}):"";
function bscMigrate(d){
  if(!d[K])d[K]={};
  if(!Array.isArray(d[K].goals)){
    const old=Array.isArray(d[K].tasks)?d[K].tasks:clone(cfg.seed||[]);
    d[K]={goals:old.map(g=>({id:g.id,no:g.no,title:g.title,subtitle:g.subtitle||"",owner:g.owner||"",due:g.due||"",status:g.status||"Ongoing",progress:g.progress==null?null:g.progress,type:g.type||(TY?TY[0]:""),note:g.note||"",
      tasks:(g.tasks&&g.tasks.length&&g.tasks[0].title!=null?g.tasks:(g.updates||[]).map(u=>({id:u.id,title:u.text,status:g.status==="Completed"?"Completed":"Ongoing",progress:null,due:"",owner:"",note:"",updated:u.date||""})))}))};
  }
  d[K].goals.forEach(g=>{g.tasks=g.tasks||[]});
}
const bscKids=()=>[[K,"layers","Overview"]].concat(bscGoals().map(g=>[K+"-g-"+g.id,"target",`${g.no}. ${g.title}`])).concat([[K+"-reports","rep",cfg.label+" Reports"]]);
function bscMeta(v){
  if(v===K+"-reports")return `${D().goals.length} ${tt("goals")}`;
  const g=v.startsWith(K+"-g-")&&bscGoal(v.slice(K.length+3));if(g)return `${tt("Goal")} ${bscNo(g.no)} · ${g.tasks.length} ${tt("tasks")} · ${bscDone(g)} ${tt("Completed")}`;
  const a=D().goals,c=s=>a.filter(k=>k.status===s).length;return `${a.length} ${tt("goals")} · ${c("Ongoing")} ${tt("Ongoing")} · ${c("Completed")} ${tt("Completed")}`}
function bscBar(p,cls){return `<div class="pbx bsc-pbx"><span class="bar ${cls||""}"><i style="width:${p||0}%"></i></span><b class="num ltr">${bscP(p)}</b></div>`}

/* ---- overview: list of goals (open one to see and edit its tasks) ---- */
VIEWS[K]=()=>{
  const every=bscGoals(),all=every.filter(g=>!tyF()||g.type===tyF()),cnt=s=>all.filter(k=>k.status===s).length,avg=bscAvg(all),nT=all.reduce((a,g)=>a+g.tasks.length,0),td=all.reduce((a,g)=>a+bscDone(g),0);
  const k=(icon,lab,val,sub)=>`<div class="card kc"><span class="ki">${ic(icon,46)}</span><div style="min-width:0"><div class="lab">${lab}</div><div class="val num">${val}</div><div class="sub">${sub}</div></div></div>`;
  const kpis=`<div class="grid g4" style="margin-bottom:16px">${k("target",tt("Goals"),all.length,TY?TY.map(x=>`${every.filter(g=>g.type===x).length} ${tt(x+"s")}`).join(" | "):`${cnt("Ongoing")} ${tt("Ongoing")} | ${cnt("Completed")} ${tt("Completed")}${cnt("On hold")?` | ${cnt("On hold")} ${tt("On hold")}`:""}`)}
    ${k("bars",tt("Average progress"),avg==null?"—":Math.round(avg)+"%",tt("of goals with a progress value"))}
    ${k("layers",tt("Tasks"),nT,`${td} ${tt("Completed")} | ${nT-td} ${tt("open")}`)}
    ${k("cal",tt("Last update"),`<span style="font-size:22px">${esc(fmtD(all.map(bscLast).filter(Boolean).sort().pop()||"")||"—")}</span>`,tt("latest task update"))}</div>`;
  const rows=all.map(g=>{const cls=BSC_CLS[g.status]||"gray";return `<tr class="click" data-bgo="${g.id}"><td><span class="bsc-no ${cls} num">${bscNo(g.no)}</span></td><td><b dir="auto" class="bsc-tt">${esc(g.title)}</b><div class="bsc-ds" dir="auto">${esc(g.subtitle||"")}</div></td>
    ${TY?`<td>${tyPill(g)}</td>`:""}<td>${bscPill(g.status)}</td><td>${bscBar(g.progress,cls)}</td><td class="num c">${bscDone(g)} / ${g.tasks.length}</td><td class="ltr" style="color:var(--mut);white-space:nowrap">${esc(fmtD(bscLast(g))||"—")}</td><td class="bsc-go">›</td></tr>`}).join("");
  const ch=trCharts(all,K,{types:TY}),cc=(title,body,icon)=>xcard(K,title,"",body,icon);
  const charts=`<div class="grid g2t" style="margin-bottom:16px">${cc(tt("Status"),ch.donutCard,"target")}${cc(tt("Progress by item"),ch.bars+ch.leg,"bars")}</div>`;
  const A=alerts().filter(a=>a.sec===K&&a.sev!=="info"),col=XC[K];
  const cards=all.map(g=>{const cls=BSC_CLS[g.status]||"gray";return hcard({href:K+"-g-"+g.id,c:[g.status==="Completed"?"#2E9E44":col[0],col[1]],top:`<span class="bsc-no ${cls} num">${bscNo(g.no)}</span>${bscPill(g.status)}${tyPill(g)}`,title:g.title,sub:g.subtitle||g.owner||"",pct:g.progress,foot:`${bscDone(g)} / ${g.tasks.length} ${tt("Tasks done")}${g.due?" · "+esc(fmtD(g.due)):""}`,al:A.filter(a=>a.go===K+"-g-"+g.id).length})}).join("");
  const tools=`${TY?`<div class="segs">${[""].concat(TY).map(x=>`<button class="${tyF()===x?"on":""}" data-tyf="${x}">${x?tt(x+"s"):tt("All")}</button>`).join("")}</div>`:""}<button class="btn pri" id="bAdd">${ic("plus",16)} ${tt("Add goal")}</button>`;
  return `${kpis}<div class="hlinks">${hlink(K+"-reports","rep",cfg.label+" "+t("Reports"),tt("Accurate reports, export to PDF and Excel"),col)}</div>
   ${hhead(`${tt("BSC goals")} <span class="aside">${all.length}</span>`,tools)}<div class="hcards">${cards||`<div class="card empty">${tt("No BSC goals yet. Add the first one.")}</div>`}</div>
   <div style="margin-top:16px">${charts}</div>`;
};
BIND[K]=()=>{
  document.querySelectorAll("[data-tyf]").forEach(b=>b.onclick=()=>{UI.trF[K]=b.dataset.tyf;render()});
  document.querySelectorAll("[data-bgo]").forEach(r=>r.onclick=()=>{location.hash=K+"-g-"+r.dataset.bgo});
  $("#bAdd").onclick=()=>{const g={id:"b"+Date.now(),no:D().goals.reduce((m,x)=>Math.max(m,x.no||0),0)+1,title:"",subtitle:"",owner:"",due:"",status:"Ongoing",progress:0,type:TY?(tyF()||TY[0]):"",note:"",tasks:[],isNew:true};
    UI.trEdit={id:g.id,draft:g};location.hash=K+"-g-"+g.id};
};

/* ---- goal page: read-only until the Edit button is pressed ---- */
VIEWS[K+"-goal"]=()=>{
  const id=UI.view.slice(K.length+3),E=UI.trEdit&&UI.trEdit.id===id?UI.trEdit:null,g=E?E.draft:bscGoal(id);
  if(!g)return `<div class="card empty">${tt("This goal was not found.")} <a href="#${K}">${tt("Back to BSC")}</a></div>`;
  const cls=BSC_CLS[g.status]||"gray",i=(k,v,ex)=>`<input class="in" data-gf="${k}" value="${esc(v==null?"":v)}" ${ex||""}>`;
  const stSel=(v,attr)=>`<select class="in" ${attr}>${BSC_ST.map(s=>`<option value="${s}" ${v===s?"selected":""}>${tt(s)}</option>`).join("")}</select>`;
  const nav=bscGoals(),ix=nav.findIndex(x=>x.id===id),prev=nav[ix-1],next=nav[ix+1];
  if(!E){
    const rows=g.tasks.map((k,j)=>`<tr><td class="num c" style="color:var(--mut)">${g.no}.${j+1}</td><td dir="auto" style="min-width:220px">${esc(k.title)}</td><td>${bscPill(k.status)}</td><td>${bscBar(k.progress,BSC_CLS[k.status])}</td><td class="ltr" style="white-space:nowrap">${esc(fmtD(k.due)||"—")}</td><td dir="auto">${esc(k.owner||"—")}</td><td dir="auto" style="color:#3E525C">${esc(k.note||"")}</td><td class="ltr" style="color:var(--mut);white-space:nowrap">${esc(fmtD(k.updated)||"—")}</td></tr>`).join("");
    return `<div class="card bsc-head ${cls}"><div class="bsc-hrow"><span class="bsc-no big ${cls} num">${bscNo(g.no)}</span><div style="min-width:0;flex:1"><h2 dir="auto">${esc(g.title)}</h2>${g.subtitle?`<p dir="auto">${esc(g.subtitle)}</p>`:""}</div>
      <button class="btn pri" id="gEdit">${ic("edit",16)} ${tt("Edit")}</button></div>
      <div class="bsc-facts">${TY?`<div><small>${tt("Type")}</small>${tyPill(g)}</div>`:""}<div><small>${tt("Status")}</small>${bscPill(g.status)}</div><div style="min-width:200px;flex:1"><small>${tt("Progress")}</small>${bscBar(g.progress,cls)}</div>
       <div><small>${tt("Tasks done")}</small><b class="num">${bscDone(g)} / ${g.tasks.length}</b></div><div><small>${tt("Focal point")}</small><b dir="auto">${esc(g.owner||"—")}</b></div><div><small>${tt("Due")}</small><b class="ltr">${esc(fmtD(g.due)||"—")}</b></div>${g.note?`<div style="flex-basis:100%"><small>${tt("Note")}</small><span dir="auto">${esc(g.note)}</span></div>`:""}</div>
      ${g.status==="Completed"&&g.progress!=null&&g.progress<100?`<div class="note warn" style="margin-top:12px">${tt("Marked completed but progress is")} <b class="ltr">${g.progress}%</b>. ${tt("Press Edit to correct it.")}</div>`:""}</div>
     <div class="card" style="padding:0;margin-top:16px"><div class="toolbar" style="padding:12px 16px;border-bottom:1px solid var(--line)"><b style="font-size:15px">${tt("Tasks")}</b><span class="sp"></span>
      ${prev?`<a class="btn sm" href="#${K}-g-${prev.id}">‹ ${bscNo(prev.no)}</a>`:""}${next?`<a class="btn sm" href="#${K}-g-${next.id}">${bscNo(next.no)} ›</a>`:""}</div>
     <div class="tablewrap" style="border-radius:0 0 14px 14px"><table class="t"><thead><tr><th>#</th><th>${tt("Task")}</th><th>${tt("Status")}</th><th style="width:150px">${tt("Progress")}</th><th>${tt("Due")}</th><th>${tt("Owner")}</th><th>${tt("Notes")}</th><th>${tt("Last update")}</th></tr></thead>
     <tbody>${rows||`<tr><td colspan="8" class="empty">${tt("No tasks yet. Press Edit to add tasks.")}</td></tr>`}</tbody></table></div></div>`;
  }
  const trows=g.tasks.map((k,j)=>`<tr data-tid="${k.id}"><td class="num c" style="color:var(--mut)">${g.no}.${j+1}</td><td><textarea class="in" data-tf="title" rows="1" dir="auto">${esc(k.title)}</textarea></td><td>${stSel(k.status,'data-tf="status"')}</td>
    <td><input class="in num" type="number" min="0" max="100" data-tf="progress" value="${k.progress==null?"":k.progress}" placeholder="—" style="width:72px"></td><td><input class="in ltr" type="date" data-tf="due" value="${esc(k.due||"")}"></td>
    <td><input class="in" data-tf="owner" value="${esc(k.owner||"")}" dir="auto"></td><td><textarea class="in" data-tf="note" rows="1" dir="auto">${esc(k.note||"")}</textarea></td>
    <td><div style="display:flex;gap:4px"><button class="btn sm ico" data-tup="${j}" title="${tt("Move up")}" ${j?"":"disabled"}>↑</button><button class="btn sm danger ico" data-tdel="${j}" title="${tt("Delete task")}">×</button></div></td></tr>`).join("");
  return `<div class="card bsc-head editing"><div class="bsc-hrow"><span class="bsc-no big ${cls} num">${bscNo(g.no)}</span><b style="flex:1;font-size:16px">${g.isNew?tt("New goal"):tt("Editing goal")}</b>
     <button class="btn" id="gCancel">${tt("Cancel")}</button><button class="btn pri" id="gSave">${tt("Save")}</button></div>
    <div class="bsc-form"><div class="field"><label>${tt("No.")}</label>${i("no",g.no,'type="number" min="1"')}</div><div class="field" style="grid-column:span 3"><label>${tt("Goal title")}</label>${i("title",g.title,'dir="auto"')}</div>
     <div class="field" style="grid-column:1/-1"><label>${tt("Description")}</label>${i("subtitle",g.subtitle,'dir="auto"')}</div>
     <div class="field"><label>${tt("Status")}</label>${stSel(g.status,'data-gf="status"')}</div><div class="field"><label>${tt("Progress (%)")}</label>${i("progress",g.progress==null?"":g.progress,'type="number" min="0" max="100" placeholder="—"')}</div>
     <div class="field"><label>${tt("Focal point")}</label>${i("owner",g.owner,'dir="auto"')}</div><div class="field"><label>${tt("Due")}</label>${i("due",g.due,'type="date"')}</div>
     ${TY?`<div class="field"><label>${tt("Type")}</label><select class="in" data-gf="type">${TY.map(x=>`<option value="${x}" ${g.type===x?"selected":""}>${tt(x)}</option>`).join("")}</select></div>`:""}<div class="field" style="grid-column:${TY?"span 3":"1/-1"}"><label>${tt("Note")}</label>${i("note",g.note,'dir="auto"')}</div></div>
    <p class="bsc-help">${tt("Leave progress empty to calculate it from the tasks' progress.")} <button class="lnk" id="gCalc">${tt("Calculate from tasks now")}</button></p></div>
   <div class="card" style="padding:0;margin-top:16px"><div class="toolbar" style="padding:12px 16px;border-bottom:1px solid var(--line)"><b style="font-size:15px">${tt("Tasks")}</b><span class="sp"></span><button class="btn" id="tAdd">${ic("plus",15)} ${tt("Add task")}</button></div>
   <div class="tablewrap" style="border-radius:0"><table class="t bsc-et"><thead><tr><th>#</th><th style="min-width:220px">${tt("Task")}</th><th>${tt("Status")}</th><th>${tt("Progress (%)")}</th><th>${tt("Due")}</th><th>${tt("Owner")}</th><th style="min-width:180px">${tt("Notes")}</th><th></th></tr></thead>
   <tbody>${trows||`<tr><td colspan="8" class="empty">${tt("No tasks yet. Press Add task.")}</td></tr>`}</tbody></table></div>
   <div class="toolbar" style="padding:12px 16px">${g.isNew?"":`<button class="btn danger" id="gDel">${tt("Delete goal")}</button>`}<span class="sp"></span><button class="btn" id="gCancel2">${tt("Cancel")}</button><button class="btn pri" id="gSave2">${tt("Save")}</button></div></div>`;
};
function bscCollect(){const E=UI.trEdit;if(!E)return;const g=E.draft;
  document.querySelectorAll("[data-gf]").forEach(el=>{const k=el.dataset.gf;let v=el.value;if(k==="no")v=+v||g.no;else if(k==="progress")v=bscPct(v);else v=String(v).trim();g[k]=v});
  document.querySelectorAll("tr[data-tid]").forEach(r=>{const k=g.tasks.find(x=>x.id===r.dataset.tid);if(!k)return;const o=JSON.stringify(k);
    r.querySelectorAll("[data-tf]").forEach(el=>{const f=el.dataset.tf;k[f]=f==="progress"?bscPct(el.value):String(el.value).trim()});
    if(JSON.stringify(k)!==o)k.dirty=true})}
BIND[K+"-goal"]=()=>{
  const id=UI.view.slice(K.length+3);const ed=$("#gEdit");
  if(ed){ed.onclick=()=>{UI.trEdit={id,draft:clone(bscGoal(id))};render()};return}
  if(!UI.trEdit)return;const g=UI.trEdit.draft;
  const cancel=()=>{const isNew=g.isNew;UI.trEdit=null;if(isNew)location.hash=K;else render()};
  $("#gCancel").onclick=cancel;$("#gCancel2").onclick=cancel;
  const save=()=>{bscCollect();if(!g.title){toast(tt("Enter a goal title."));return}
    g.tasks=g.tasks.filter(k=>k.title);g.tasks.forEach(k=>{if(k.dirty){k.updated=today();delete k.dirty}});
    if(g.progress==null){const a=bscAvg(g.tasks);g.progress=a==null?null:Math.round(a)}
    const isNew=g.isNew;delete g.isNew;g.updated=today();
    if(isNew)D().goals.push(g);else D().goals[D().goals.findIndex(x=>x.id===g.id)]=g;
    log(`${isNew?tt("BSC goal added"):tt("BSC goal edited")}: ${bscNo(g.no)} ${g.title}`,"ok");UI.trEdit=null;persist();render()};
  $("#gSave").onclick=save;$("#gSave2").onclick=save;
  $("#tAdd").onclick=()=>{bscCollect();g.tasks.push({id:"t"+Date.now(),title:"",status:"Not started",progress:0,due:"",owner:"",note:"",updated:"",dirty:true});render();const ts=document.querySelectorAll('[data-tf="title"]');if(ts.length)ts[ts.length-1].focus()};
  document.querySelectorAll("[data-tdel]").forEach(b=>b.onclick=()=>{bscCollect();g.tasks.splice(+b.dataset.tdel,1);render()});
  document.querySelectorAll("[data-tup]").forEach(b=>b.onclick=()=>{bscCollect();const j=+b.dataset.tup;if(j>0){const x=g.tasks[j];g.tasks[j]=g.tasks[j-1];g.tasks[j-1]=x}render()});
  $("#gCalc").onclick=()=>{bscCollect();const a=bscAvg(g.tasks);if(a==null){toast(tt("The tasks have no progress values yet."));return}g.progress=Math.round(a);render()};
  document.querySelectorAll(".bsc-et textarea").forEach(a=>{const fit=()=>{a.style.height="auto";a.style.height=a.scrollHeight+2+"px"};fit();a.oninput=fit});
  const del=$("#gDel");if(del)del.onclick=()=>confirmBox(tt("Delete this BSC goal and all its tasks?"),()=>{D().goals=D().goals.filter(x=>x.id!==g.id);log(`${tt("BSC goal deleted")}: ${bscNo(g.no)} ${g.title}`,"warn");UI.trEdit=null;persist();location.hash=K});
};

/* ---- BSC reports: summary and goal details, shown in the app and exported to PDF / Excel ---- */
const BSC_REP=[["summary","BSC summary (all goals)"],["detail","Goals and tasks (detailed)"],["open","Open tasks (not completed)"]];
function bscRepGoals(){const R=UI.trRep[K];return bscGoals().filter(g=>(!R.goal||g.id===R.goal)&&(!R.status||g.status===R.status)&&(!R.ty||g.type===R.ty))}
const bscDate=()=>new Date().toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"});
function bscPaper(){const R=UI.trRep[K],G=bscRepGoals(),avg=bscAvg(G),cnt=s=>G.filter(g=>g.status===s).length,nT=G.reduce((a,g)=>a+g.tasks.length,0),td=G.reduce((a,g)=>a+bscDone(g),0);
  const head=`<div class="t1">${esc(cfg.full)} – ${esc(tt(BSC_REP.find(x=>x[0]===R.type)[1]))}<br><span style="font-weight:400">${esc(C().division||"Planning & Asset Management")} · ${bscDate()}</span></div>`;
  const kp=`<table class="wt bsc-kp"><tr><th>${MANY}</th>${TY?TY.map(x=>`<th>${x}s</th>`).join(""):""}<th>Ongoing</th><th>Completed</th><th>On hold</th><th>Not started</th><th>Average progress</th><th>Tasks</th><th>Tasks completed</th></tr>
   <tr>${[G.length].concat(TY?TY.map(x=>G.filter(g=>g.type===x).length):[]).concat([cnt("Ongoing"),cnt("Completed"),cnt("On hold"),cnt("Not started"),avg==null?"–":Math.round(avg)+"%",nT,td+(nT?` (${Math.round(td/nT*100)}%)`:"")]).map(v=>`<td class="c"><b>${v}</b></td>`).join("")}</tr></table>`;
  const stc=s=>s==="Completed"?"background:#D9F2DE;color:#1E6B2F":s==="On hold"?"background:#FDEFDF;color:#7A4A0F":s==="Ongoing"?"background:#E6EFFB;color:#1E4F96":"";
  if(R.type==="summary")return `<div class="paper">${head}${kp}<table class="wt"><tr><th style="width:5%">No.</th><th>${ONE}</th>${TY?`<th style="width:8%">Type</th>`:""}<th>Description</th><th style="width:11%">Focal point</th><th style="width:10%">Status</th><th style="width:9%">Progress</th><th style="width:8%">Tasks done</th><th style="width:10%">Last update</th></tr>
   ${G.map(g=>`<tr><td class="c">${bscNo(g.no)}</td><td><b>${esc(g.title)}</b>${g.note?`<br><span style="color:#56627A">${esc(g.note)}</span>`:""}</td>${TY?`<td class="c">${esc(g.type||"")}</td>`:""}<td>${esc(g.subtitle||"")}</td><td>${esc(g.owner||"")}</td><td class="c" style="${stc(g.status)}">${esc(g.status)}</td><td class="c">${bscP(g.progress)}</td><td class="c">${bscDone(g)} / ${g.tasks.length}</td><td class="c">${esc(fmtD(bscLast(g)))}</td></tr>`).join("")||`<tr><td colspan="${TY?9:8}" class="c">No ${MANY.toLowerCase()} match.</td></tr>`}</table></div>`;
  const open=R.type==="open";let body="";
  G.forEach(g=>{const T=g.tasks.map((k,j)=>({k,n:`${g.no}.${j+1}`})).filter(x=>!open||x.k.status!=="Completed");if(open&&!T.length)return;
    const span=Math.max(1,T.length);
    body+=(T.length?T:[null]).map((x,j)=>`<tr>${j===0?`<td class="c g" rowspan="${span}">${bscNo(g.no)}</td><td class="g" rowspan="${span}"><b>${esc(g.title)}</b>${TY&&g.type?` <span style="color:#56627A">(${esc(g.type)})</span>`:""}<br><span style="color:#56627A">${esc(g.subtitle||"")}</span><br><span style="${stc(g.status)};padding:0 4px">${esc(g.status)}</span> · ${bscP(g.progress)}</td>`:""}
      ${x?`<td class="c">${x.n}</td><td>${esc(x.k.title)}</td><td class="c" style="${stc(x.k.status)}">${esc(x.k.status)}</td><td class="c">${bscP(x.k.progress)}</td><td class="c">${esc(fmtD(x.k.due))}</td><td>${esc(x.k.owner||"")}</td><td>${esc(x.k.note||"")}</td>`:`<td colspan="7" class="c" style="color:#56627A">No tasks</td>`}</tr>`).join("")});
  return `<div class="paper">${head}${kp}<table class="wt"><tr><th style="width:5%">No.</th><th style="width:20%">${ONE}</th><th style="width:5%">#</th><th>Task</th><th style="width:9%">Status</th><th style="width:7%">Progress</th><th style="width:9%">Due</th><th style="width:10%">Owner</th><th style="width:16%">Notes</th></tr>${body||`<tr><td colspan="9" class="c">${open?"No open tasks.":"No "+MANY.toLowerCase()+" match."}</td></tr>`}</table></div>`}
VIEWS[K+"-reports"]=()=>{const R=UI.trRep[K];
  const opts=`<div class="card"><div class="field"><label>${tt("Report")}</label>${BSC_REP.map(x=>`<button class="radio ${R.type===x[0]?"on":""}" data-brt="${x[0]}"><i></i>${tt(x[1])}</button>`).join("")}</div>
   <div class="field" style="margin-top:12px"><label for="brG">${tt("Goal")}</label><select class="in" id="brG"><option value="">${tt("All goals")}</option>${bscGoals().map(g=>`<option value="${g.id}" ${R.goal===g.id?"selected":""}>${bscNo(g.no)} · ${esc(g.title)}</option>`).join("")}</select></div>
   ${TY?`<div class="field" style="margin-top:12px"><label for="brT">${tt("Type")}</label><select class="in" id="brT"><option value="">${tt("All")}</option>${TY.map(x=>`<option value="${x}" ${R.ty===x?"selected":""}>${tt(x)}</option>`).join("")}</select></div>`:""}<div class="field" style="margin-top:12px"><label for="brS">${tt("Goal status")}</label><select class="in" id="brS"><option value="">${tt("All statuses")}</option>${BSC_ST.map(s=>`<option value="${s}" ${R.status===s?"selected":""}>${tt(s)}</option>`).join("")}</select></div>
   <div style="display:grid;gap:8px;margin-top:16px"><button class="btn pri" id="brX" style="justify-content:center">${tt("Export Excel (.xlsx)")}</button><button class="btn" id="brP" style="justify-content:center">${tt("Print / Save as PDF")}</button></div>
   <p style="font-size:12px;color:var(--mut);margin:10px 0 0">${tt("The Excel file has a Summary sheet and a Tasks sheet with every task of the selected goals.")}</p></div>`;
  return `<div class="rep">${opts}<div class="paper-wrap">${bscPaper()}</div></div>`};
BIND[K+"-reports"]=()=>{
  document.querySelectorAll("[data-brt]").forEach(b=>b.onclick=()=>{UI.trRep[K].type=b.dataset.brt;render()});
  $("#brG").onchange=e=>{UI.trRep[K].goal=e.target.value;render()};$("#brS").onchange=e=>{UI.trRep[K].status=e.target.value;render()};const bt=$("#brT");if(bt)bt.onchange=e=>{UI.trRep[K].ty=e.target.value;render()};
  $("#brP").onclick=()=>{const old=document.title;document.title=`${cfg.label} report ${today()}`;window.print();setTimeout(()=>document.title=old,500)};
  $("#brX").onclick=()=>exportBscXlsx();
};
function exportBscXlsx(){
  const G=bscRepGoals(),R=UI.trRep[K],title=cfg.full+" – "+((r=>W[r]||r)(BSC_REP.find(x=>x[0]===R.type)[1])),dt="Date: "+bscDate();
  const sum=[[title],[dt],[],["No.",ONE].concat(TY?["Type"]:[]).concat(["Description","Focal point","Due","Status","Progress (%)","Tasks","Tasks completed","Last update","Note"])]
    .concat(G.map(g=>[g.no,g.title].concat(TY?[g.type||""]:[]).concat([g.subtitle||"",g.owner||"",g.due||"",g.status,g.progress==null?"":g.progress,g.tasks.length,bscDone(g),bscLast(g),g.note||""])));
  const avg=bscAvg(G);sum.push([],["","Total "+MANY.toLowerCase(),G.length],["","Average progress (%)",avg==null?"":Math.round(avg*10)/10]);
  if(TY)TY.forEach(x=>sum.push(["",x+"s",G.filter(g=>g.type===x).length]));BSC_ST.forEach(s=>sum.push(["",s,G.filter(g=>g.status===s).length]));
  const tk=[[title],[dt],[],[ONE+" No.",ONE,"Task No.","Task","Status","Progress (%)","Due","Owner","Notes","Updated"]];
  G.forEach(g=>g.tasks.forEach((k,j)=>{if(R.type==="open"&&k.status==="Completed")return;tk.push([g.no,g.title,`${g.no}.${j+1}`,k.title,k.status,k.progress==null?"":k.progress,k.due||"",k.owner||"",k.note||"",k.updated||""])}));
  const wb=XLSX.utils.book_new();
  const w1=XLSX.utils.aoa_to_sheet(sum);w1["!cols"]=[{wch:6},{wch:34},{wch:34},{wch:16},{wch:12},{wch:12},{wch:12},{wch:8},{wch:15},{wch:12}];w1["!merges"]=[{s:{r:0,c:0},e:{r:0,c:9}}];w1["!autofilter"]={ref:`A4:J${4+G.length}`};
  const w2=XLSX.utils.aoa_to_sheet(tk);w2["!cols"]=[{wch:8},{wch:30},{wch:8},{wch:44},{wch:12},{wch:12},{wch:12},{wch:16},{wch:36},{wch:12}];w2["!merges"]=[{s:{r:0,c:0},e:{r:0,c:9}}];w2["!autofilter"]={ref:`A4:J${Math.max(4,tk.length)}`};
  XLSX.utils.book_append_sheet(wb,w1,"Summary");XLSX.utils.book_append_sheet(wb,w2,R.type==="open"?"Open tasks":"Tasks");
  download(new Blob([XLSX.write(wb,{bookType:"xlsx",type:"array"})],{type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"}),`${cfg.label} report ${today()}.xlsx`);
}
TR[K]={migrate:bscMigrate,kids:bscKids,meta:bscMeta,goal:bscGoal,cfg};
}

Tracker({key:"bsc",label:"BSC",full:"Balanced Scorecard (BSC)",seed:window.SEED_BSC});
Tracker({key:"kpi",label:"KPIs",full:"KPIs & Initiatives",seed:window.SEED_KPI,types:["KPI","Initiative"],one:"Item",many:"Items",words:{
 "Goal":"Item","Goals":"Items","goals":"items","BSC goals":"KPIs & Initiatives","No BSC goals yet. Add the first one.":"No items yet. Add the first one.","Add goal":"Add item","Goal title":"Item title",
 "Delete goal":"Delete item","New goal":"New item","Editing goal":"Editing item","This goal was not found.":"This item was not found.","Back to BSC":"Back to KPIs",
 "Open a goal to see its tasks and edit it.":"Open an item to see its tasks and edit it.","of goals with a progress value":"of items with a progress value",
 "BSC goal added":"KPI item added","BSC goal edited":"KPI item edited","BSC goal deleted":"KPI item deleted","Delete this BSC goal and all its tasks?":"Delete this item and all its tasks?",
 "Enter a goal title.":"Enter an item title.","BSC summary (all goals)":"KPIs summary (all items)","Goals and tasks (detailed)":"Items and tasks (detailed)","All goals":"All items","Goal status":"Item status",
 "The Excel file has a Summary sheet and a Tasks sheet with every task of the selected goals.":"The Excel file has a Summary sheet and a Tasks sheet with every task of the selected items."}});

/* ================= reports ================= */
// Reports hub: pick 12-Week Plan or PAM Documents, then a report inside it
const REPORTS={plan:[["sprint","Sprint progress report (CEO form)"],["cycle","Cycle summary (all sprints)"]],docs:[["docs","PAM documents status"],["docsxl","PAM documents register (master Excel)"]]};
VIEWS["reports-plan"]=()=>{UI.rep.group="plan";return VIEWS.reports()};VIEWS["reports-docs"]=()=>{UI.rep.group="docs";return VIEWS.reports()};
BIND["reports-plan"]=()=>BIND.reports();BIND["reports-docs"]=()=>BIND.reports();
VIEWS.reports=()=>{
  const R=UI.rep;
  if(!R.group)R.group="plan";
  if(!REPORTS[R.group].some(x=>x[0]===R.type))R.type=REPORTS[R.group][0][0];
  if(!R.sprint)R.sprint=UI.sprint;const n=R.sprint;
  const missing=C().goals.reduce((a,g)=>a.concat(g.tasks.map((tk,i)=>needsJust(n,tk.id)?`${g.no}.${i+1}`:null).filter(Boolean)),[]);
  const crumb=R.group==="docs"&&(UI.docF.section||UI.docF.status||UI.docF.type||UI.docF.focal||UI.docF.q)?`<div class="note" style="margin:0 0 4px">${t("Filtered")}: ${docList().length} ${t("of")} ${S.docs.length} ${t("documents")}</div>`:"";
  let actions="";
  if(R.type==="sprint")actions=`<div class="field" style="margin-top:8px"><label for="rSp">${t("Sprint")} · ${esc(C().name)}</label><select class="in" id="rSp">${sprints().map(s=>`<option value="${s.n}" ${s.n===n?"selected":""}>${t("Sprint")} ${s.n} · ${esc(fmtDate(s.start))} – ${esc(fmtDate(s.end))}</option>`).join("")}</select></div>
    ${missing.length?`<div class="note warn" style="margin-top:12px">${missing.length} ${t("task(s) due but not complete have no justification")} (${missing.slice(0,6).join(", ")}${missing.length>6?"…":""}). ${t("Add them before submitting.")}</div>`:`<div class="note" style="margin-top:12px">${t("All due tasks that are not complete have a justification.")}</div>`}
    <div style="display:grid;gap:8px;margin-top:14px"><button class="btn pri" id="wordOut" style="justify-content:center">${t("Export Word (.docx)")}</button><button class="btn" id="pdfOut" style="justify-content:center">${t("Print / Save as PDF")}</button></div>
    <p style="font-size:12px;color:var(--mut);margin:10px 0 0">${t("The Word file is built from your original form, so the layout stays the same.")}</p>`;
  else if(R.type==="cycle")actions=`<div style="display:grid;gap:8px;margin-top:14px"><button class="btn pri" id="cycXl" style="justify-content:center">${t("Export Excel (.xlsx)")}</button><button class="btn" id="pdfOut" style="justify-content:center">${t("Print / Save as PDF")}</button></div>`;
  else actions=`<div style="display:grid;gap:8px;margin-top:14px"><button class="btn pri" id="xlsOut2" style="justify-content:center">${t("Export Excel (.xlsx)")}</button>${R.type==="docs"?`<button class="btn" id="pdfOut" style="justify-content:center">${t("Print / Save as PDF")}</button>`:""}</div>
    <p style="font-size:12px;color:var(--mut);margin:10px 0 0">${t("The Excel file uses your approved master form: All Documents, Summary and one sheet per section.")}</p>`;
  const opts=`<div class="card">${crumb}<div class="field"><label>${t("Report")}</label>${REPORTS[R.group].map(x=>`<button class="radio ${R.type===x[0]?"on":""}" data-rt="${x[0]}"><i></i>${t(x[1])}</button>`).join("")}</div>${actions}</div>`;
  const paper=R.type==="sprint"?sprintPaper(n):(R.type==="cycle"?cyclePaper():(R.type==="docs"?docsPaper():registerPaper()));
  return `<div class="rep">${opts}<div class="paper-wrap">${paper}</div></div>`;
};
function cycleRows(){const sp=sprints();return C().goals.map(g=>({g,vals:sp.map(s=>sprintHasData(s.n)?goalAvg(g,s.n):null)}))}
function cyclePaper(){const c=C(),sp=sprints(),rows=cycleRows();const r2=v=>v==null?"–":(Math.round(v*10)/10)+"%";
  return `<div class="paper"><div class="t1">${esc(c.title)}<br>${t("Cycle summary (all sprints)")}</div>
   <table class="wt"><tr><th style="width:4%">No.</th><th>Goals</th><th style="width:11%">Dependencies</th>${sp.map(s=>`<th style="width:7%">Sprint ${s.n}</th>`).join("")}</tr>
   ${rows.map(r=>`<tr><td class="c">${r.g.no}</td><td>${esc(r.g.title)}</td><td class="c">${esc(r.g.dep)}</td>${r.vals.map(v=>`<td class="c">${r2(v)}</td>`).join("")}</tr>`).join("")}
   <tr><td></td><td><b>Overall average</b></td><td></td>${sp.map(s=>`<td class="c"><b>${sprintHasData(s.n)?r2(cycleAvg(s.n)):"–"}</b></td>`).join("")}</tr>
   <tr><td></td><td style="color:#56627A">Target</td><td></td>${sp.map(s=>`<td class="c" style="color:#56627A">${r2(target(s.n))}</td>`).join("")}</tr></table></div>`}
function exportCycleXlsx(){const c=C(),sp=sprints();const rows=cycleRows().map(r=>{const o={"No.":r.g.no,"Goal":r.g.title,"Dependencies":r.g.dep};sp.forEach((s,i)=>o["Sprint "+s.n]=r.vals[i]==null?"":Math.round(r.vals[i]*100)/100);return o});
  const tot={"No.":"","Goal":"Overall average","Dependencies":""};sp.forEach(s=>tot["Sprint "+s.n]=sprintHasData(s.n)?Math.round(cycleAvg(s.n)*100)/100:"");rows.push(tot);
  const tasks=[];c.goals.forEach(g=>g.tasks.forEach((tk,i)=>{const o={"Task":`${g.no}.${i+1}`,"Goal":g.title,"Title":tk.title};sp.forEach(s=>{const p=sprintHasData(s.n)?pv(s.n,tk.id):null;o["Sprint "+s.n]=p?(p.v==null?"-":p.v):"";o["Justification S"+s.n]=p&&p.j||""});tasks.push(o)}));
  const wb=XLSX.utils.book_new();const ws=XLSX.utils.json_to_sheet(rows);ws["!cols"]=[{wch:5},{wch:60},{wch:16}].concat(sp.map(()=>({wch:10})));XLSX.utils.book_append_sheet(wb,ws,"Goals by sprint");
  XLSX.utils.book_append_sheet(wb,XLSX.utils.json_to_sheet(tasks),"Tasks by sprint");
  download(new Blob([XLSX.write(wb,{bookType:"xlsx",type:"array"})],{type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"}),`12 Weeks Plan ${c.name} summary.xlsx`)}
function registerPaper(){const rows=docList().map((d,i)=>`<tr><td class="c">${i+1}</td><td>${esc(d.focal)}</td><td>${esc(d.section)}</td><td class="c">${esc(d.division)}</td><td>${esc(d.sub)}</td><td>${esc(d.type)}</td><td>${esc(d.title)}</td><td>${esc(d.number)}</td><td class="c" style="${d.status==="Updated"?"background:#D9F2DE;color:#1E6B2F":""}">${esc(d.status)}</td><td>${esc(d.comment||"")}</td></tr>`).join("");
  return `<div class="paper"><div class="t1">All Documents</div><table class="wt"><tr><th>#</th><th>Focal Point</th><th>Section</th><th>Division</th><th>Sub-Division</th><th>Document Type</th><th>Document Title</th><th>Document Number</th><th>Status</th><th>Comment</th></tr>${rows}</table></div>`}
// field names as written in the imported form (older cycles say "Division", newer ones "Directorate")
const formLabel=k=>(C().labels||{})[k]||{division:"Division",ceo:"Submission"}[k];
function sprintPaper(n){
  const sp=sprints().find(s=>s.n===n),c=C();let body="";
  C().goals.forEach(g=>{const avg=goalAvg(g,n);g.tasks.forEach((tk,i)=>{const p=pv(n,tk.id);
    body+=`<tr>${i===0?`<td class="c g" rowspan="${g.tasks.length}">${g.no}</td><td class="g" rowspan="${g.tasks.length}">${esc(g.title)}</td>`:""}<td>${g.no}.${i+1}) ${esc(tk.title)}</td>${i===0?`<td class="c" rowspan="${g.tasks.length}">${esc(g.dep)}</td>`:""}<td class="c">${pctTxt(p.v)}</td>${i===0?`<td class="c g" rowspan="${g.tasks.length}">${avg==null?"-":(Math.round(avg*100)/100)+"%"}</td>`:""}<td>${esc(p.j||"")}</td></tr>`})});
  return `<div class="paper"><div class="t1">${esc(c.title)}<br>Sprints' Progress Reporting Form</div>
   <table class="wt"><tr><td colspan="7" class="hd">Sprint -${n} Execution Progress Report</td></tr>
   <tr class="meta"><td colspan="3">${esc(formLabel("division"))}: ${esc(c.division)}</td><td colspan="2">GM In Charge: ${esc(c.gm)}</td><td colspan="2">Focal Point: ${esc(c.focal)}</td></tr>
   <tr class="meta"><td colspan="3">Sprint-${n} Period: ${esc(sp.period)}</td><td colspan="2">Submission Deadline: ${esc(sp.deadline)}</td><td colspan="2">${esc(formLabel("ceo"))}: ${esc(sp.ceo)}</td></tr>
   <tr><th style="width:4%">No.</th><th style="width:21%">Goals</th><th>Tasks</th><th style="width:10%">Dependencies</th><th style="width:7%">Progress (%)</th><th style="width:7%">Average %</th><th style="width:17%">Justifications Of Delay (If Any)</th></tr>${body}</table></div>`;
}
function docsPaper(){
  const L=docList();const rows=L.map((d,i)=>`<tr><td class="c">${i+1}</td><td>${esc(d.section)}</td><td>${esc(d.focal)}</td><td>${esc(d.type)}</td><td>${esc(d.title)}</td><td>${esc(d.number)}</td><td class="c">${esc(d.status)}</td><td>${esc(d.comment||"")}</td></tr>`).join("");
  const sum=sections().filter(s=>L.some(d=>d.section===s)).map(s=>{const a=L.filter(d=>d.section===s),u=a.filter(d=>d.status==="Updated").length;return `<tr><td>${esc(s)}</td><td class="c">${a.length}</td><td class="c">${u}</td><td class="c">${a.length-u}</td><td class="c">${Math.round(u/a.length*100)}%</td></tr>`}).join("");
  return `<div class="paper"><div class="t1">PAM Documentation Status Report<br><span style="font-weight:400">${esc(C().division)} · ${new Date().toLocaleDateString("en-GB",{day:"numeric",month:"long",year:"numeric"})}</span></div>
   <table class="wt" style="margin-bottom:14px;max-width:600px"><tr><th>Section</th><th>Total</th><th>Updated</th><th>Outdated</th><th>% Updated</th></tr>${sum}</table>
   <table class="wt"><tr><th>#</th><th>Section</th><th>Focal Point</th><th>Type</th><th>Document Title</th><th>Number</th><th>Status</th><th>Comment</th></tr>${rows}</table></div>`;
}
BIND.reports=()=>{
  document.querySelectorAll("[data-grp]").forEach(b=>b.onclick=()=>{UI.rep.group=b.dataset.grp;UI.rep.type=null;render()});
  const cx=$("#cycXl");if(cx)cx.onclick=()=>exportCycleXlsx();
  document.querySelectorAll("[data-rt]").forEach(b=>b.onclick=()=>{UI.rep.type=b.dataset.rt;render()});
  const s=$("#rSp");if(s)s.onchange=e=>{UI.rep.sprint=+e.target.value;render()};
  const w=$("#wordOut");if(w)w.onclick=async()=>{w.disabled=true;try{await exportSprintDocx(UI.rep.sprint);toast(t("Word file ready"))}catch(e){toast(t("Export failed: ")+e.message);console.error(e)}w.disabled=false};
  const p=$("#pdfOut");if(p)p.onclick=()=>window.print();
  const x=$("#xlsOut2");if(x)x.onclick=()=>exportDocsXlsx(docList()).catch(e=>{toast(t("Export failed: ")+e.message);console.error(e)});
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
  const sp=sprints().find(s=>s.n===n),c=C();
  const seedTitle=(window.SEED.cycle||{}).title;
  if(c.title&&c.title!==seedTitle){children.slice(keepFrom,keepTo).forEach(p=>{if(p.localName!=="p")return;const tx=Array.from(p.getElementsByTagNameNS(WNS,"t")).map(x=>x.textContent).join("");
    if(/Weeks/i.test(tx)){const runs=kids(p,"r");runs.slice(1).forEach(r=>p.removeChild(r));const r0=runs[0];if(r0){kids(r0,"rPr").forEach(rp=>kids(rp,"vertAlign").forEach(v=>rp.removeChild(v)));Array.from(r0.childNodes).forEach(ch=>{if(ch.nodeType===1&&ch.localName!=="rPr")r0.removeChild(ch)});const tt=doc.createElementNS(WNS,"w:t");tt.setAttributeNS("http://www.w3.org/XML/1998/namespace","xml:space","preserve");tt.textContent=c.title+" Sprints’ Progress Reporting Form";r0.appendChild(tt)}}})}
  const tcs=r=>kids(r,"tc");
  setCellText(doc,tcs(rows[0])[tcs(rows[0]).length-1],`Sprint -${n} Execution Progress Report`);
  const r1=tcs(rows[1]);setCellText(doc,r1[0],`${formLabel("division")}:  ${c.division}`);setCellText(doc,r1[1],`GM In Charge: ${c.gm}`);setCellText(doc,r1[2],`Focal Point : ${c.focal}`);
  const r2=tcs(rows[2]);setCellText(doc,r2[0],`Sprint-${n} Period: ${sp.period}`);setCellText(doc,r2[1],`Submission Deadline: ${sp.deadline}`);setCellText(doc,r2[2],`${formLabel("ceo")}: ${sp.ceo}`);
  // prototype rows: first task row (restart) and second (continue)
  const protoStart=rows[4],protoCont=rows[5];
  rows.slice(4).forEach(r=>tbl.removeChild(r));
  C().goals.forEach(g=>{const avg=goalAvg(g,n);g.tasks.forEach((tk,i)=>{
    const row=(i===0?protoStart:protoCont).cloneNode(true);const cs=tcs(row);const p=pv(n,tk.id);
    if(i===0){setCellText(doc,cs[0],String(g.no));setCellText(doc,cs[1],g.title);setCellText(doc,cs[3],g.dep);setCellText(doc,cs[5],avg==null?"-":(Math.round(avg*100)/100)+"%")}
    else{[0,1,3,5].forEach(k=>setCellText(doc,cs[k],""))}
    setCellText(doc,cs[2],`${g.no}.${i+1}) ${tk.title}`);
    // the form numbers this cell automatically; the number is already in the text
    kids(cs[2],"p").forEach(p=>kids(p,"pPr").forEach(pr=>kids(pr,"numPr").forEach(x=>pr.removeChild(x))));
   setCellText(doc,cs[4],p.v==null?"-":(Math.round(p.v*100)/100)+"%");setCellText(doc,cs[6],p.j||"");
    if(g.tasks.length===1){cs.forEach(cc=>{const pr=kids(cc,"tcPr")[0];if(pr)kids(pr,"vMerge").forEach(vm=>pr.removeChild(vm))})}
    tbl.appendChild(row)})});
  zip.file("word/document.xml",new XMLSerializer().serializeToString(doc));
  const blob=await zip.generateAsync({type:"blob",mimeType:"application/vnd.openxmlformats-officedocument.wordprocessingml.document"});
  download(blob,`12 Weeks Plan ${c.name} sprint ${n} - PAM.docx`);
  log(`${t("Sprint")} ${n} ${t("report exported to Word")}`,"ok");persist(t("Word file ready"));
}

/* ================= import ================= */
const MON={jan:0,feb:1,mar:2,apr:3,may:4,jun:5,jul:6,aug:7,sep:8,oct:9,nov:10,dec:11};
const isoD=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
const addDays=(iso,k)=>{const d=new Date(iso+"T00:00:00");d.setDate(d.getDate()+k);return isoD(d)};
// "Sun 26th April 2026" / "30th Apr 26" -> ISO; year falls back to fy
function parseDates(str,fy){const out=[];const re=/(\d{1,2})\s*(?:st|nd|rd|th)?\s*(?:of\s+)?([A-Za-z]{3,9})\.?,?\s*(\d{2,4})?/g;let m;
  while((m=re.exec(str||""))){const mo=MON[m[2].slice(0,3).toLowerCase()];if(mo==null)continue;let y=m[3]?+m[3]:(fy||new Date().getFullYear());if(y<100)y+=2000;fy=y;out.push(isoD(new Date(y,mo,+m[1])))}return out}
const ORD=n=>n+(n%10===1&&n!==11?"st":n%10===2&&n!==12?"nd":n%10===3&&n!==13?"rd":"th");
const DAYN=["Sun","Mon","Tues","Wed","Thurs","Fri","Sat"],MONN=["January","February","March","April","May","June","July","August","September","October","November","December"];
const longD=iso=>{const d=new Date(iso+"T00:00:00");return `${DAYN[d.getDay()]} ${ORD(d.getDate())} ${MONN[d.getMonth()]} ${d.getFullYear()}`};
// step = days from one sprint start to the next (14 = two weeks, 21 = three weeks)
function makeSprints(start,count,step){step=step||14;return Array.from({length:count||6},(_,i)=>{const st=addDays(start,step*i),en=addDays(st,step-3),due=addDays(st,step),ceo=addDays(st,step+4);
  return {n:i+1,period:`${longD(st)} – ${longD(en)}`,deadline:longD(due),ceo:longD(ceo),start:st,end:en,due,auto:true}})}
// how many sprints the cycle has and how long each one is, from the dates in the file
function sprintShape(meta,ns){const M=meta.sprints,days=(a,b)=>Math.round((new Date(b+"T00:00:00")-new Date(a+"T00:00:00"))/864e5);let step=0;
  for(const n of ns){const a=M[n],b=M[n+1];step=a.start?(b&&b.start?days(a.start,b.start):a.due?days(a.start,a.due):0):0;step=Math.round(step/7)*7;if(step>=7&&step<=42)break;step=0}
  step=step||14;const first=M[ns[0]].start,start=meta.start||(first?addDays(first,-step*(ns[0]-1)):null),max=ns[ns.length-1];
  return {step,start,count:Math.max(max,start&&meta.end&&meta.end>start?Math.round(days(start,meta.end)/step):6)}}
const cleanTitle=x=>String(x||"").replace(/\s*(?:Sprints?[’'`]?)?\s*Progress Reporting Form\s*$/i,"").replace(/\s+/g," ").replace(/^The(?=\d)/i,"The ").replace(/(\d)(st|nd|rd|th)(?=[A-Za-z])/g,"$1$2 ").replace(/\s*–\s*/g," – ").trim();
const norm=x=>String(x||"").toLowerCase().replace(/[^a-z0-9\u0600-\u06ff%]+/g,"");
const stripNo=x=>String(x||"").replace(/^\s*\d+\s*[.\-]\s*\d+\s*[)\].:\-]?\s*/,"").trim();
async function readDocx(file){
  const zip=await JSZip.loadAsync(await file.arrayBuffer());const xml=await zip.file("word/document.xml").async("string");
  const doc=new DOMParser().parseFromString(xml,"application/xml");
  const txt=el=>Array.from(el.getElementsByTagNameNS(WNS,"t")).map(x=>x.textContent).join("").replace(/\s+/g," ").trim();
  const body=doc.getElementsByTagNameNS(WNS,"body")[0];const paras=[];const tables=[];
  Array.from(body.childNodes).forEach(c=>{if(c.nodeType!==1)return;if(c.localName==="p"){const x=txt(c);if(x)paras.push(x)}
    else if(c.localName==="tbl")tables.push(kids(c,"tr").map(r=>kids(r,"tc").map(cc=>({text:txt(cc),cont:(()=>{const pr=kids(cc,"tcPr")[0];const vm=pr&&kids(pr,"vMerge")[0];return !!vm&&vm.getAttributeNS(WNS,"val")!=="restart"&&vm.getAttribute("w:val")!=="restart"})()}))))});
  return {paras,tables};
}
function parsePct(s){s=(s||"").trim();if(/^[-–—]$/.test(s)||/^n\/?a$/i.test(s))return null;const m=s.match(/[\d.]+/);return m?Math.min(100,parseFloat(m[0])):0}
function parsePlanDocx({paras,tables},fileName){
  const titleP=paras.find(p=>/Weeks/i.test(p)&&/Cycle/i.test(p))||paras.find(p=>/Cycle/i.test(p))||"";
  const cm=(titleP.match(/Cycle\s*[-–]?\s*(\d+)/i)||fileName.match(/Cycle\s*[-_ ]?\s*(\d+)/i)||[])[1];
  const title=cleanTitle(titleP);
  const range=parseDates((titleP.match(/From\s+(.*)$/i)||[])[1]||"");
  const meta={no:cm?+cm:null,title,start:range[0]||null,end:range[1]||null,division:"",gm:"",focal:"",labels:{},sprints:{}};
  const found={},struct={},ceoLabels=[];
  tables.forEach(rows=>{const head=rows.slice(0,3).map(r=>r.map(c=>c.text).join(" | ")).join(" | ");const m=head.match(/Sprint\s*-?\s*(\d+)\s*Execution/i);if(!m)return;const n=+m[1];
    const cells=rows.slice(1,3).flat().map(c=>c.text);
    const after=(re)=>{for(const c of cells){const mm=c.match(re);if(mm)return mm[1].trim()}return ""};
    meta.division=meta.division||after(/(?:Division|Directorate)\s*:\s*(.*)$/i);meta.gm=meta.gm||after(/GM\s*In\s*Charge\s*:\s*(.*)$/i);meta.focal=meta.focal||after(/Focal\s*Point\s*:\s*(.*)$/i);
    if(cells.some(c=>/^\s*Directorate\s*:/i.test(c)))meta.labels.division="Directorate";
    const period=after(/Period\s*:\s*(.*)$/i),deadline=after(/Deadline\s*:\s*(.*)$/i),ceo=after(/^\s*Submission(?!\s*Deadline)(?:\s*To\s*CEO)?\s*:?\s*(.*)$/i);
    ceoLabels.push(cells.some(c=>/^\s*Submission\s*To\s*CEO/i.test(c)));
    const fy=meta.start?+meta.start.slice(0,4):undefined;const pd=parseDates(period,fy),dd=parseDates(deadline,fy);
    meta.sprints[n]={period,deadline,ceo,start:pd[0]||null,end:pd[1]||null,due:dd[0]||null};
    const data={};const goals=[];let g=null,k=0;
    rows.forEach(r=>{if(r.length<7)return;const no=r[0].text;
      if(/^\d+$/.test(no)&&!r[0].cont){g={no:+no,title:r[1].text,dep:r[3].text,tasks:[]};goals.push(g);k=0}
      else if(!(r[0].cont&&g))return;
      k++;const task=stripNo(r[2].text);g.tasks.push(task);g.dep=g.dep||r[3].text;
      data[`${g.no}.${k}`]={goal:g.no,k,task,v:parsePct(r[4].text),j:r[6].text,blank:!/\d/.test(r[4].text)&&!r[6].text}});
    goals.forEach(x=>{x.dep=x.dep||"Internal"});found[n]=data;struct[n]=goals});
  const ns=Object.keys(found).map(Number).sort((a,b)=>a-b);
  if(!ns.length)throw new Error(t("No sprint tables were found in this Word file."));
  // a table with no percentage and no justification is a sprint that has not been reported yet
  const filled=ns.filter(n=>Object.values(found[n]).some(r=>!r.blank));
  if(ceoLabels.every(Boolean))meta.labels.ceo="Submission To CEO";
  const shape=sprintShape(meta,ns);meta.start=shape.start;
  return {meta,found,goals:struct[ns[ns.length-1]],sprints:filled,pending:ns.filter(n=>!filled.includes(n)),shape};
}
const noProgress=p=>!p||!Object.values(p).some(x=>x&&(x.v||String(x.j||"").trim()));
// Cycle details and sprint calendar from the file. Only values the app generated or copied from another cycle are replaced; edits made in Settings stay.
function syncCycle(cyc,I){const M=I.meta,sh=I.shape,auto=cyc.sprints.filter(s=>s.auto),others=S.cycles.filter(c=>c.no!==cyc.no);
  const old=makeSprints(cyc.start,Math.max(1,...cyc.sprints.map(s=>s.n))),asMade=(s,k)=>s[k]===old[s.n-1][k];
  const gen=cyc.sprints.filter(s=>s.auto&&asMade(s,"start")&&asMade(s,"ceo")),genCeo=cyc.sprints.filter(s=>asMade(s,"ceo")).map(s=>s.n);
  if(auto.length){
    ["division","gm","focal"].forEach(k=>{if(M[k]&&others.some(c=>c[k]===cyc[k]))cyc[k]=M[k]});
    if(sh.start){if(auto.length===cyc.sprints.length&&M.start){cyc.start=M.start;if(M.end)cyc.end=M.end;if(M.title)cyc.title=M.title}
      const plan=makeSprints(sh.start,sh.count,sh.step);
      cyc.sprints=cyc.sprints.filter(s=>s.n<=sh.count||!s.auto||!noProgress(cyc.progress[s.n])).map(s=>gen.includes(s)&&plan[s.n-1]?plan[s.n-1]:s)}}
  const max=Math.max(...Object.keys(M.sprints).map(Number));
  if(sh.start)makeSprints(sh.start,max,sh.step).forEach(s=>{if(!cyc.sprints.some(x=>x.n===s.n))cyc.sprints.push(s)});
  cyc.sprints.sort((a,b)=>a.n-b.n);
  Object.entries(M.sprints).forEach(([n,m])=>{const sp=cyc.sprints.find(x=>x.n===+n);if(!sp)return;
    if(m.ceo&&sh.step!==14&&sp.period===m.period&&genCeo.includes(+n))sp.ceo=m.ceo; // date made for a 2-week sprint
    if(!sp.auto)return;
    if(m.period)sp.period=m.period;if(m.deadline)sp.deadline=m.deadline;if(m.ceo)sp.ceo=m.ceo;if(m.start)sp.start=m.start;if(m.end)sp.end=m.end;if(m.due)sp.due=m.due;if(m.start&&m.due)delete sp.auto});
  if(!cyc.labels&&Object.keys(M.labels).length)cyc.labels=M.labels;
  if(M.title&&cyc.title!==M.title&&cleanTitle(cyc.title)===M.title)cyc.title=M.title;
  // sprints that are blank in the file and hold only zeros here have no data
  I.pending.forEach(n=>{if(cyc.progress[n]&&noProgress(cyc.progress[n]))delete cyc.progress[n]});
}
// what the import will change in the target cycle
function planPreview(){const I=UI.imp,cyc=S.cycles.find(c=>c.no===I.cycleNo);
  const struct={newGoals:[],newTasks:[],renamed:[]};
  I.goals.forEach(fg=>{const g=cyc&&cyc.goals.find(x=>x.no===fg.no);if(!g){struct.newGoals.push(fg);return}
    if(fg.title&&norm(g.title)!==norm(fg.title))struct.renamed.push({no:fg.no,from:g.title,to:fg.title});
    fg.tasks.forEach((tt,i)=>{const tk=g.tasks[i];if(!tk)struct.newTasks.push({key:`${fg.no}.${i+1}`,title:tt});else if(tt&&norm(tk.title)!==norm(tt))struct.renamed.push({no:`${fg.no}.${i+1}`,from:tk.title,to:tt})})});
  const per={};I.sprints.forEach(n=>{const out=[];Object.values(I.found[n]).forEach(r=>{const g=cyc&&cyc.goals.find(x=>x.no===r.goal),tk=g&&g.tasks[r.k-1];
    const cur=tk&&cyc.progress[n]&&cyc.progress[n][tk.id]||{v:tk?0:undefined,j:""};
    const rv=x=>x==null?null:Math.round(x*100)/100;const vChg=!tk||rv(cur.v)!==rv(r.v),jChg=norm(cur.j)!==norm(r.j);
    if(vChg||jChg)out.push({key:`${r.goal}.${r.k}`,r,cur:tk?cur:null,vChg,jChg})});per[n]=out});
  let details=false;if(cyc){const c2=clone(cyc);syncCycle(c2,I);details=JSON.stringify(c2)!==JSON.stringify(cyc)}
  return {cyc,struct,per,details};
}
function applyPlanImport(){const I=UI.imp;let cyc=S.cycles.find(c=>c.no===I.cycleNo);const M=I.meta;let created=false;
  if(!cyc){const start=M.start||today();cyc={id:"c"+I.cycleNo+"_"+Date.now().toString(36),no:I.cycleNo,name:"Cycle "+I.cycleNo,title:M.title||`The 12 Weeks-Year Plan – Cycle-${I.cycleNo}`,start,end:M.end||addDays(start,88),
      division:M.division||C().division||"",gm:M.gm||C().gm||"",focal:M.focal||C().focal||"",sprints:makeSprints(start,I.shape.count,I.shape.step),goals:[],progress:{}};S.cycles.push(cyc);created=true}
  syncCycle(cyc,I);
  // structure: add new goals/tasks, update titles
  I.goals.forEach(fg=>{let g=cyc.goals.find(x=>x.no===fg.no);
    if(!g){g={id:cyc.id+"g"+fg.no,no:fg.no,title:fg.title,dep:fg.dep||"Internal",tasks:[]};cyc.goals.push(g)}
    else{if(fg.title&&norm(fg.title)!==norm(g.title))g.title=fg.title;if(fg.dep&&norm(fg.dep)!==norm(g.dep))g.dep=fg.dep}
    fg.tasks.forEach((tt,i)=>{if(g.tasks[i]){if(tt&&norm(tt)!==norm(g.tasks[i].title))g.tasks[i].title=tt}else g.tasks.push({id:g.id+"."+(i+1)+"_"+Date.now().toString(36),title:tt})})});
  cyc.goals.sort((a,b)=>a.no-b.no);
  let c=0;I.sprints.forEach(n=>{cyc.progress[n]=cyc.progress[n]||{};Object.values(I.found[n]).forEach(r=>{if(I.skip[n+"|"+r.goal+"."+r.k])return;const g=cyc.goals.find(x=>x.no===r.goal),tk=g&&g.tasks[r.k-1];if(!tk)return;
    const cur=cyc.progress[n][tk.id]||{};if(cur.v!==r.v||norm(cur.j)!==norm(r.j)){cyc.progress[n][tk.id]={v:r.v,j:r.j||""};c++}})});
  log(`${t("Imported")} ${I.file}: ${cyc.name}, ${I.sprints.length?`${t("Sprint")} ${I.sprints.join(", ")}`:t("No data yet")} (${c} ${t("changes")})${created?" · "+t("new cycle created"):""}`,"ok");
  viewCycle(cyc.id);if(I.sprints.length)UI.sprint=I.sprints[I.sprints.length-1];toast(`${c} ${t("changes saved")}`);
}
async function importFile(file){
  const name=file.name.toLowerCase(),M=UI.impMode||"plan";
  if(M==="plan"&&!/\.(docx|pdf)$/.test(name))throw new Error(t("Choose the 12-Week Plan Word file (.docx)."));
  if(M==="docs"&&!/\.(xlsx|xls|csv)$/.test(name))throw new Error(t("Choose the PAM Documents Excel file (.xlsx)."));
  if(name.endsWith(".docx")){
    const P=parsePlanDocx(await readDocx(file),file.name);
    const no=P.meta.no||C().no;
    UI.imp=Object.assign({kind:"plan",file:file.name,cycleNo:no,detected:!!P.meta.no,skip:{}},P,{sel:P.sprints.length?P.sprints[P.sprints.length-1]:null});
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
VIEWS["plan-import"]=()=>{UI.impMode="plan";if(UI.imp&&UI.imp.kind!=="plan")UI.imp=null;return VIEWS.import()};
VIEWS["docs-import"]=()=>{UI.impMode="docs";if(UI.imp&&UI.imp.kind!=="docs")UI.imp=null;return VIEWS.import()};
BIND["plan-import"]=()=>BIND.import();BIND["docs-import"]=()=>BIND.import();
VIEWS.import=()=>{
  const I=UI.imp,M=UI.impMode||"plan";
  const left=`<div class="grid" style="gap:16px"><div class="card"><h3>${M==="plan"?t("12-Week Plan (Word)"):t("PAM Documents (Excel)")}</h3><label class="drop" id="drop" for="fileIn">${ic("up",30)}<b style="color:var(--navy)">${t("Drop a file here or click to choose")}</b>
     <div class="fmt">${M==="plan"?`<span class="dep">Word .docx</span><span class="dep" title="${t("Next version")}">PDF (${t("next version")})</span>`:`<span class="dep">Excel .xlsx</span>`}</div></label><input type="file" id="fileIn" accept="${M==="plan"?".docx,.pdf":".xlsx,.xls,.csv"}" hidden>
     ${I?`<div style="margin-top:12px;font-size:13px"><b>${esc(I.file)}</b></div>`:""}
     <div style="font-size:13px;color:var(--mut);margin-top:14px">${M==="plan"?t("The cumulative sprint progress form. The cycle number is read from the title, and every 'Sprint -N Execution Progress Report' table is saved. A new cycle is created automatically."):t("The master sheet with a 'Document Title' column. Documents are matched by title and number.")}</div></div></div>`;
  let right=`<div class="card empty">${t("Choose a file to see what will change before anything is saved.")}</div>`;
  if(I&&I.kind==="plan"){
    const P=planPreview(),n=I.sel,ch=P.per[n]||[];const total=I.sprints.reduce((a,x)=>a+(P.per[x]||[]).filter(c=>!I.skip[x+"|"+c.key]).length,0);
    const st=P.struct,structN=st.newGoals.length+st.newTasks.length+st.renamed.length;
    const rows=ch.map(c=>`<tr><td><input type="checkbox" data-sk="${n}|${c.key}" ${I.skip[n+"|"+c.key]?"":"checked"} aria-label="${t("Include")}"></td><td class="num">${esc(c.key)}</td><td>${esc(c.r.task)}</td>
      <td class="num">${c.vChg?`${c.cur?`<span class="old">${pctTxt(c.cur.v)}</span><span class="arrow">→</span>`:""}<b>${pctTxt(c.r.v)}</b>`:`<span style="color:var(--mut)">${pctTxt(c.r.v)}</span>`}</td><td>${c.jChg?esc(c.r.j||t("(justification removed)")):`<span style="color:#9AA6BA">—</span>`}</td></tr>`).join("");
    const cycOpts=[...new Set(S.cycles.map(c=>c.no).concat([I.cycleNo]))].sort((a,b)=>b-a);
    const structBox=!P.cyc?`<div class="note" style="margin:12px 14px 0">${t("New cycle")} <b>Cycle ${I.cycleNo}</b> ${t("will be created with")} ${I.goals.length} ${t("projects")} · ${I.goals.reduce((a,g)=>a+g.tasks.length,0)} ${t("tasks")} ${t("from this file.")}</div>`
      :(structN?`<div class="note" style="margin:12px 14px 0">${t("Projects and tasks will be updated from the file:")} ${st.newGoals.length?`<b>${st.newGoals.length}</b> ${t("new projects")} · `:""}${st.newTasks.length?`<b>${st.newTasks.length}</b> ${t("new tasks")} · `:""}${st.renamed.length?`<b>${st.renamed.length}</b> ${t("titles changed")}`:""}</div>`:"");
    right=`<div class="card" style="padding:0"><div class="toolbar" style="padding:12px 14px;border-bottom:1px solid var(--line)"><b>${t("Review changes")}</b>
      <label class="filt"><span>${t("Cycle")}</span><select id="impCy">${cycOpts.map(no=>`<option value="${no}" ${no===I.cycleNo?"selected":""}>Cycle ${no}${S.cycles.some(c=>c.no===no)?"":" ("+t("new")+")"}</option>`).join("")}<option value="new">+ ${t("Other cycle no.")}</option></select></label>
      <span class="sp"></span><button class="btn" id="impCancel">${t("Cancel")}</button><button class="btn pri" id="impApply" ${total||structN||P.details||!P.cyc?"":"disabled"}>${t("Save")} ${total} ${t("changes")}${I.sprints.length?` · ${t("Sprint")} ${I.sprints[0]}${I.sprints.length>1?"–"+I.sprints[I.sprints.length-1]:""}`:""}</button></div>
      ${!I.detected?`<div class="note warn" style="margin:12px 14px 0">${t("The cycle number was not found in the file title. Check the cycle above before saving.")}</div>`:""}${structBox}${P.details?`<div class="note" style="margin:12px 14px 0">${t("Sprint dates and cycle details will be updated from the file.")}</div>`:""}
      <div class="found sps" style="padding:12px 14px">${I.sprints.map(x=>`<button class="${x===n?"on":""}" data-isp="${x}" style="text-align:start"><b>${t("Sprint")} ${x}</b><small>${(P.per[x]||[]).length} ${t("changes")}</small></button>`).join("")}${I.pending.map(x=>`<button disabled style="text-align:start;opacity:.6;cursor:default"><b>${t("Sprint")} ${x}</b><small>${t("Blank in the file")}</small></button>`).join("")}</div>
      <div style="padding:0 14px 8px;font-size:12.5px;color:var(--mut)">${t("The file is cumulative: every sprint table with progress in it is saved at once, and blank ones are left empty. Pick a sprint to see its changes.")}</div>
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
  document.querySelectorAll("[data-isp]").forEach(b=>b.onclick=()=>{I.sel=+b.dataset.isp;render()});
  const cy=$("#impCy");if(cy)cy.onchange=e=>{let v=e.target.value;if(v==="new"){render();modal(t("Cycle number"),`<div class="field"><label for="cyNo">${t("Cycle number")}</label><input class="in" id="cyNo" type="number" min="1" value="${Math.max(...S.cycles.map(c=>c.no))+1}"></div>`,()=>{const x=parseInt($("#cyNo").value,10);if(!x){toast(t("Enter a cycle number."));return false}I.cycleNo=x;I.skip={};render();return true});return}I.cycleNo=+v;I.skip={};render()};
  document.querySelectorAll("[data-sk]").forEach(c=>c.onchange=()=>{I.skip[c.dataset.sk]=!c.checked;render()});
  $("#impCancel").onclick=()=>{UI.imp=null;render()};
  $("#impApply").onclick=()=>{
    if(I.kind==="plan"){applyPlanImport()}
    else{let c=0;I.changes.forEach((ch,i)=>{if(I.skip[i])return;if(ch.kind==="new"){S.docs.push(Object.assign({id:"d"+Date.now()+i,division:"PAM"},ch.it))}else{ch.diff.forEach(k=>ch.d[k]=ch.it[k]);if(ch.diff.includes("status"))ch.d.changed=today()}c++});
      log(`${t("Imported")} ${c} ${t("document changes from")} ${I.file}`,"ok");toast(`${c} ${t("changes saved")}`)}
    UI.imp=null;persist();render()};
};

/* ================= settings ================= */
VIEWS.settings=()=>{
  const c=C();
  const f=(k,label)=>`<div class="field"><label for="c_${k}">${label}</label><input class="in" id="c_${k}" value="${esc(c[k])}"></div>`;
  return `<div class="grid g3c" style="grid-template-columns:minmax(0,1.2fr) minmax(0,1fr)">
  <div class="card"><h3>${t("Cycle details")}<span class="aside">${t("Used on the CEO report")}</span></h3><div class="grid" style="grid-template-columns:1fr 1fr;gap:12px">
   ${f("name",t("Cycle name"))}${f("division",t("Division"))}${f("gm",t("GM in charge"))}${f("focal",t("Focal point"))}</div>
   <div class="field" style="margin-top:12px"><label for="c_title">${t("Report title")}</label><input class="in" id="c_title" value="${esc(c.title)}"></div>
   <h3 style="margin-top:18px">${t("Sprints")}</h3><div class="tablewrap"><table class="t"><thead><tr><th>#</th><th>${t("Start")}</th><th>${t("End")}</th><th>${t("Submission deadline")}</th><th>${t("Deadline (text on report)")}</th><th>${t("To CEO (text on report)")}</th></tr></thead><tbody>
   ${c.sprints.map((s,i)=>`<tr><td>${s.n}</td><td><input class="in" type="date" data-sp="${i}" data-k="start" value="${s.start}"></td><td><input class="in" type="date" data-sp="${i}" data-k="end" value="${s.end}"></td><td><input class="in" type="date" data-sp="${i}" data-k="due" value="${s.due}"></td><td><input class="in" data-sp="${i}" data-k="deadline" value="${esc(s.deadline)}"></td><td><input class="in" data-sp="${i}" data-k="ceo" value="${esc(s.ceo)}"></td></tr>`).join("")}</tbody></table></div>
   <div style="margin-top:12px"><button class="btn pri" id="saveCycle">${t("Save cycle details")}</button></div></div>
  <div class="grid" style="gap:16px;align-content:start">
   <div class="card"><h3>${t("Cycles")}<span class="aside">${S.cycles.length}</span></h3><div class="cyl">${cyclesDesc().map(cy=>{const g=cy.goals.length,ts=cy.goals.reduce((a,x)=>a+x.tasks.length,0),sd=cy.sprints.filter(s=>cy.progress[s.n]&&Object.keys(cy.progress[s.n]).length).length;
     return `<div class="${cy===C()?"on":""}"><b>${esc(cy.name)}</b><span style="color:var(--mut)">${g} ${t("projects")} · ${ts} ${t("tasks")} · ${sd}/${cy.sprints.length} ${t("sprints with data")}</span><span class="sp" style="flex:1"></span>${cy===latestCycle()?`<span class="st ok">${t("latest")}</span>`:""}${cy!==C()?`<button class="btn sm" data-vc="${cy.id}">${t("View")}</button>`:""}</div>`}).join("")}</div>
     <div class="toolbar" style="margin-top:12px"><button class="btn pri" id="newCycle">${ic("plus",16)} ${t("New cycle")}</button>${S.cycles.length>1?`<button class="btn danger" id="delCycle">${t("Delete")} ${esc(C().name)}</button>`:""}</div>
     <p style="font-size:12px;color:var(--mut);margin:10px 0 0">${t("Importing a Word file of a new cycle creates it automatically.")}</p></div>
   <div class="card"><h3>${t("Connection")}</h3>${Store.mode==="firebase"?`<div class="note">${t("Connected to Firebase. Data is shared across devices.")}<br><span class="ltr">${esc((window.FIREBASE_CONFIG||{}).projectId)}</span></div>`:
     `<div class="note warn">${t("Preview mode. Data is saved in this browser only. Add your Firebase settings in firebase-config.js to go live with real logins.")}</div>`}
     <p style="font-size:13px;color:var(--mut)">${t("Signed in as")} <b class="ltr">${esc(Store.user.email)}</b></p></div>
   ${isAdmin()?`<div class="card"><h3>${t("Users & access")}${(UI.users||[]).filter(u=>u.status==="pending").length?`<span class="st warn">${(UI.users||[]).filter(u=>u.status==="pending").length} ${t("waiting")}</span>`:""}</h3>${usersHtml()}</div>
   <div class="card"><h3>${t("Backup")}</h3><div class="toolbar"><button class="btn" id="bkOut">${t("Download backup (.json)")}</button><label class="btn" for="bkIn">${t("Restore from backup")}</label><input type="file" id="bkIn" accept=".json" hidden></div>
     <div class="toolbar" style="margin-top:10px"><button class="btn danger" id="reset">${t("Reset to original data")}</button></div></div>`:""}
   <div class="card"><h3>${t("Activity log")}</h3><div class="upd" style="max-height:260px;overflow:auto">${(S.log||[]).slice(0,40).map(l=>`<div><span style="color:var(--mut)">${ic("edit",16)}</span><span>${esc(l.text)}<br><small>${esc(l.by)}</small></span><small>${new Date(l.at).toLocaleString("en-GB",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"})}</small></div>`).join("")||`<div class="empty">${t("No activity yet.")}</div>`}</div></div>
  </div></div>`;
};
const PERM_L={edit:"View and edit",view:"View only","":"No access"};
const roleL=u=>u.role==="exec"?t("Executive (GM / CEO)"):t("Employee");
function permChips(u){if(u.role==="exec")return `<span class="pchip">${t("All sections · view only")}</span>`;const p=u.perms||{},ks=SECS.filter(k=>p[k]);
  return ks.length?ks.map(k=>`<span class="pchip ${p[k]}" style="--c1:${XC[k][0]}">${t(SEC_L[k])} · ${t(p[k]==="edit"?"Edit":"View")}</span>`).join(""):`<span class="pchip none">${t("No sections yet")}</span>`}
function usersHtml(){
  if(Store.mode!=="firebase")return `<p style="font-size:13px;color:var(--mut);margin:0">${t("Accounts start once Firebase is connected.")}</p>`;
  if(!isAdmin())return `<p style="font-size:13px;color:var(--mut);margin:0">${t("Only the admin manages accounts.")}</p>`;
  if(ACCESS.legacy)return `<div class="note warn">${t("Publish the new Firestore rules (firestore.rules) to turn on account approval.")}</div>`;
  const ord={pending:0,approved:1,rejected:2};const L=(UI.users||[]).slice().sort((a,b)=>(ord[a.status]||0)-(ord[b.status]||0));
  const lbl={pending:["warn","Waiting"],approved:["ok","Approved"],rejected:["bad","Not approved"]};
  return `<div class="toolbar" style="margin-bottom:12px"><button class="btn pri" id="uAdd">${ic("plus",16)} ${t("Add employee")}</button></div>
   ${L.length?`<div class="cyl ulist">${L.map(u=>`<div><span style="min-width:0;flex:1"><b>${esc(u.name||"—")}</b> <small style="color:var(--mut)">· ${roleL(u)}</small><br><small class="ltr" style="color:var(--mut)">${esc(u.email)}</small><span class="pchips">${u.status==="approved"?permChips(u):""}</span></span><span class="st ${lbl[u.status]?lbl[u.status][0]:"gray"}">${t(lbl[u.status]?lbl[u.status][1]:u.status)}</span>
    <button class="btn sm ${u.status==="pending"?"pri":""}" data-uacc="${u.uid}">${u.status==="approved"?t("Edit access"):t("Approve")}</button>${u.status!=="rejected"?`<button class="btn sm" data-uno="${u.uid}">${u.status==="approved"?t("Remove access"):t("Reject")}</button>`:""}</div>`).join("")}</div>`:`<p style="font-size:13px;color:var(--mut);margin:0">${t("No accounts yet. Add an employee, or people can create an account from the sign-in page.")}</p>`}
   <p style="font-size:12px;color:var(--mut);margin:10px 0 0">${t("Each employee sees only the sections you give them. Executives see every section and the dashboard, read only.")}</p>`}
function accessForm(u,isNew){const p=(u&&u.perms)||{},r=(u&&u.role)||"member";
  return `${isNew?`<div class="grid" style="grid-template-columns:1fr 1fr;gap:12px"><div class="field"><label for="uN">${t("Name")}</label><input class="in" id="uN"></div><div class="field"><label for="uE">${t("Email")}</label><input class="in ltr" id="uE" type="email"></div></div>`:`<p style="margin:0 0 10px"><b>${esc(u.name||"—")}</b> <span class="ltr" style="color:var(--mut)">${esc(u.email)}</span></p>`}
   <div class="field" style="margin-top:12px"><label for="uR">${t("Role")}</label><select class="in" id="uR"><option value="member" ${r!=="exec"?"selected":""}>${t("Employee")}</option><option value="exec" ${r==="exec"?"selected":""}>${t("Executive (GM / CEO)")}</option></select></div>
   <div id="uPerms" ${r==="exec"?"hidden":""}><label style="display:block;margin:14px 0 6px;font-size:13px;font-weight:600">${t("Sections")}</label><div class="permgrid">${SECS.map(k=>`<div style="--c1:${XC[k][0]}"><span>${ic(XI[k],16)} ${t(SEC_L[k])}</span><select class="in" data-perm="${k}">${["","view","edit"].map(o=>`<option value="${o}" ${(p[k]||"")===o?"selected":""}>${t(PERM_L[o])}</option>`).join("")}</select></div>`).join("")}</div></div>
   <p id="uExec" style="font-size:12.5px;color:var(--mut);margin:12px 0 0" ${r==="exec"?"":"hidden"}>${t("Executives see the dashboard, every section and the reports. They cannot change anything.")}</p>
   ${isNew?`<p style="font-size:12.5px;color:var(--mut);margin:12px 0 0">${t("They get an email with a link to set their own password.")}</p>`:""}<div class="note bad" id="uErr" hidden></div>`}
function readAccess(){const role=$("#uR").value,perms={};if(role!=="exec")document.querySelectorAll("[data-perm]").forEach(s=>{if(s.value)perms[s.dataset.perm]=s.value});return {role,perms}}
function bindAccessForm(){$("#uR").onchange=e=>{$("#uPerms").hidden=e.target.value==="exec";$("#uExec").hidden=e.target.value!=="exec"}}
BIND.settings=()=>{
  const setU=async(uid,status)=>{try{await Store.setUser(uid,{status,by:Store.user.email,at:new Date().toISOString()});const u=(UI.users||[]).find(x=>x.uid===uid);if(u)u.status=status;log(`${t(status==="approved"?"User approved":"User access removed")}: ${u?u.email:uid}`,status==="approved"?"ok":"warn");persist();render()}catch(e){toast(fbMsg(e))}};
  const err=m=>{const e=$("#uErr");e.textContent=m;e.hidden=false};
  document.querySelectorAll("[data-uacc]").forEach(b=>b.onclick=()=>{const u=(UI.users||[]).find(x=>x.uid===b.dataset.uacc);
    modal(u.status==="approved"?t("Edit access"):t("Approve account"),accessForm(u,false),()=>{const a=readAccess();if(a.role!=="exec"&&!Object.keys(a.perms).length){err(t("Give at least one section, or choose Executive."));return false}
      Store.setUser(u.uid,{status:"approved",role:a.role,perms:a.perms,by:Store.user.email,at:new Date().toISOString()}).then(()=>{Object.assign(u,{status:"approved"},a);log(`${t("Access updated")}: ${u.email}`,"ok");persist();closeModal();render()}).catch(e=>err(fbMsg(e)));return false});bindAccessForm()});
  const ua=$("#uAdd");if(ua)ua.onclick=()=>{modal(t("Add employee"),accessForm(null,true),()=>{const name=$("#uN").value.trim(),email=$("#uE").value.trim().toLowerCase(),a=readAccess();
      if(!name||!/^\S+@\S+\.\S+$/.test(email)){err(t("Enter the name and a valid email."));return false}if(a.role!=="exec"&&!Object.keys(a.perms).length){err(t("Give at least one section, or choose Executive."));return false}
      const ok=$("#mok");ok.disabled=true;ok.textContent=t("Adding…");
      Store.addUser(name,email,a.role,a.perms).then(u=>{UI.users=(UI.users||[]).concat(u);log(`${t("Employee added")}: ${email}`,"ok");persist();closeModal();render();toast(t("Added. A link to set the password was emailed to")+" "+email)})
       .catch(e=>{ok.disabled=false;ok.textContent=t("Save");err(e&&e.code==="auth/email-already-in-use"?t("This email already has an account. Find it in the list and use Edit access."):fbMsg(e))});return false});bindAccessForm()};
  document.querySelectorAll("[data-uno]").forEach(b=>b.onclick=()=>setU(b.dataset.uno,"rejected"));
  $("#saveCycle").onclick=()=>{const c=C();["name","division","gm","focal","title"].forEach(k=>c[k]=$("#c_"+k).value.trim());
    document.querySelectorAll("[data-sp][data-k]").forEach(i=>{c.sprints[+i.dataset.sp][i.dataset.k]=i.value});
    c.start=c.sprints[0].start;log(t("Cycle details updated"));persist();render()};
  document.querySelectorAll("[data-vc]").forEach(b=>b.onclick=()=>{viewCycle(b.dataset.vc);render()});
  $("#newCycle").onclick=()=>{const L=latestCycle(),no=L.no+1,st=addDays(L.end,3);
    modal(t("New cycle"),`<div class="grid" style="grid-template-columns:1fr 1fr;gap:12px"><div class="field"><label for="ncNo">${t("Cycle number")}</label><input class="in" id="ncNo" type="number" min="1" value="${no}"></div><div class="field"><label for="ncSt">${t("Start")}</label><input class="in" id="ncSt" type="date" value="${st}"></div></div>
      <label style="display:flex;gap:8px;align-items:center;margin-top:12px;font-size:13.5px"><input type="checkbox" id="ncCopy" checked> ${t("Copy projects and tasks from")} ${esc(L.name)} (${t("progress starts at 0")})</label>`,()=>{
      const n2=parseInt($("#ncNo").value,10),s2=$("#ncSt").value;if(!n2||!s2){toast(t("Enter a cycle number and start date."));return false}
      if(S.cycles.some(c=>c.no===n2)){toast(t("This cycle already exists."));return false}
      const id="c"+n2+"_"+Date.now().toString(36);const end=addDays(s2,88);const d0=new Date(s2+"T00:00:00"),d1=new Date(end+"T00:00:00");
      const cy={id,no:n2,name:"Cycle "+n2,title:`The 12 Weeks-Year Plan – Cycle-${n2} (Muscat) From ${ORD(d0.getDate())} ${MONN[d0.getMonth()]} ${d0.getFullYear()} – ${ORD(d1.getDate())} ${MONN[d1.getMonth()]} ${d1.getFullYear()}`,start:s2,end,division:L.division,gm:L.gm,focal:L.focal,sprints:makeSprints(s2,6),goals:[],progress:{}};
      if($("#ncCopy").checked)cy.goals=L.goals.map(g=>({id:id+"g"+g.no,no:g.no,title:g.title,dep:g.dep,tasks:g.tasks.map((x,i)=>({id:id+"g"+g.no+"."+(i+1),title:x.title}))}));
      S.cycles.push(cy);viewCycle(id);log(`${t("New cycle")}: ${cy.name}`,"ok");persist();render();return true})};
  const dc=$("#delCycle");if(dc)dc.onclick=()=>confirmBox(t("Delete")+" "+C().name+" "+t("and all its progress?"),()=>{const nm=C().name;S.cycles=S.cycles.filter(c=>c!==C());viewCycle(latestCycle().id);log(`${t("Cycle deleted")}: ${nm}`,"warn");persist();render()});
  if(isAdmin()){$("#bkOut").onclick=()=>download(new Blob([JSON.stringify(S,null,1)],{type:"application/json"}),`bpp-backup-${today()}.json`);
  $("#bkIn").onchange=async e=>{const f=e.target.files[0];if(!f)return;try{const d=migrate(JSON.parse(await f.text()));if(!d||!d.cycles||!d.docs)throw new Error("bad");confirmBox(t("Replace all current data with this backup?"),()=>{S=d;viewCycle(latestCycle().id);log(t("Restored from backup"),"warn");persist();render()})}catch(x){toast(t("This is not a valid backup file."))}};
  $("#reset").onclick=()=>confirmBox(t("Reset all data to the original Word and Excel files? Your changes will be lost."),()=>{S=migrate(clone(window.SEED));mergeLib();viewCycle(latestCycle().id);log(t("Data reset to original files"),"warn");persist();render()});}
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
const ALIAS={import:"plan-import",reports:"reports-plan"};
function route(){UI.sheet=null;let h=(location.hash||"#dashboard").slice(1);h=ALIAS[h]||h;UI.view=VIEWS[vk(h)]?h:"dashboard";if(S&&!canSee(UI.view)){UI.view=homeView();try{history.replaceState(null,"","#"+UI.view)}catch(e){}}if(UI.trEdit&&!UI.view.endsWith("-g-"+UI.trEdit.id))UI.trEdit=null;UI.menu=false;render();window.scrollTo(0,0)}
function fbMsg(e){const c=(e&&e.code)||"";const M={"auth/invalid-credential":"Wrong email or password.","auth/wrong-password":"Wrong email or password.","auth/user-not-found":"No account with this email. Ask the admin to add you.","auth/invalid-email":"Enter a valid email address.","auth/email-already-in-use":"An account with this email already exists. Sign in instead.","auth/weak-password":"Use at least 6 characters for the password.","auth/operation-not-allowed":"Sign-up is turned off in Firebase. Turn on Email/Password in Authentication > Sign-in method.","auth/too-many-requests":"Too many attempts. Try again in a few minutes.","auth/network-request-failed":"No connection. Check your internet and try again.","auth/unauthorized-domain":"This website address is not allowed yet. Add it in Firebase: Authentication > Settings > Authorized domains.","permission-denied":"The database refused access. Publish firestore.rules in Firebase: Firestore > Rules.","failed-precondition":"The Firestore database is not created yet. Create it in Firebase: Firestore Database > Create database.","not-found":"The Firestore database is not created yet. Create it in Firebase: Firestore Database > Create database.","unavailable":"Could not reach the database. Check your connection and that Firestore is created."};return M[c]?t(M[c]):((e&&e.message)||String(e))}
let ACCESS={role:"admin"};
// Roles: admin (everything), exec (GM / CEO: sees every section, read only), member (only the sections given, view or edit)
const SECS=["plan","docs","bsc","kpi"],SEC_L={plan:"12-Week Plan",docs:"PAM Documentation",bsc:"BSC",kpi:"KPIs"};
const isAdmin=()=>ACCESS.role==="admin";
const permOf=k=>ACCESS.role==="admin"?"edit":ACCESS.role==="exec"?"view":((ACCESS.perms||{})[k]||"");
const canView=k=>k==="dash"?SECS.every(x=>permOf(x)):!!permOf(k);
const canEdit=k=>permOf(k)==="edit";
const secOf=v=>v==="dashboard"?"dash":v==="settings"?"settings":/^(bsc|kpi)/.test(v)?v.slice(0,3):/^(docs|reports-docs)/.test(v)?"docs":"plan";
function canSee(v){const k=secOf(v);if(k==="settings")return isAdmin()||canEdit("plan");if(/-import$/.test(v))return canEdit(k);return canView(k)}
function homeView(){if(canView("dash"))return "dashboard";const k=SECS.find(canView);return k?{plan:"plan-overview",docs:"docs-overview",bsc:"bsc",kpi:"kpi"}[k]:"dashboard"}
function renderWaiting(st){const rej=st==="rejected";if(st==="nosec"){$("#root").innerHTML=`<div style="max-width:560px;margin:80px auto;padding:0 16px"><div class="card" style="text-align:center;padding:32px"><h3 style="justify-content:center">${t("No sections yet")}</h3><p style="color:var(--mut)">${t("Your account is approved, but the admin has not given you any section yet.")}</p><div class="toolbar" style="justify-content:center"><button class="btn" id="wOut">${t("Sign out")}</button><button class="btn pri" id="wRe">${t("Try again")}</button></div></div></div>`;$("#wOut").onclick=async()=>{await Store.signOut();S=null;render()};$("#wRe").onclick=()=>boot();return}
  $("#root").innerHTML=`<div style="max-width:560px;margin:80px auto;padding:0 16px"><div class="card" style="text-align:center;padding:32px"><span class="logo-badge"><span class="nama-logo" role="img" aria-label="Nama Water Services"></span></span><h3 style="justify-content:center;margin-top:14px">${rej?t("Access not approved"):t("Your account is waiting for approval")}</h3>
   <p style="color:var(--mut)">${rej?t("The admin did not approve this account. Contact the admin if you think this is a mistake."):t("Your request was sent to the admin. You can sign in once it is approved.")}</p>
   <p class="ltr" style="font-size:13px"><b>${esc(Store.user&&Store.user.email)}</b></p>
   <div class="toolbar" style="justify-content:center;margin-top:16px"><button class="btn" id="wOut">${t("Sign out")}</button><button class="btn pri" id="wRe">${t("Check again")}</button></div></div></div>`;
  $("#wOut").onclick=async()=>{await Store.signOut();S=null;render()};$("#wRe").onclick=()=>boot()}
async function boot(){
  if(Store.signingUp)return;
  try{ACCESS=await Store.access()}catch(e){console.error(e);$("#root").innerHTML=`<div style="max-width:560px;margin:80px auto;padding:0 16px"><div class="card"><h3>${t("Could not open the data")}</h3><div class="note bad">${esc(fbMsg(e))}</div><div class="toolbar" style="margin-top:14px"><button class="btn pri" onclick="location.reload()">${t("Try again")}</button></div></div></div>`;return}
  if(ACCESS.role==="none"){S=null;renderWaiting(ACCESS.status);return}
  if(ACCESS.role==="admin"&&Store.mode==="firebase"&&!ACCESS.legacy)Store.listUsers().then(l=>{UI.users=l;if(S)render()}).catch(()=>{});
  try{S=await Store.load()}catch(e){console.error(e);S=null;$("#root").innerHTML=`<div style="max-width:560px;margin:80px auto;padding:0 16px"><div class="card"><h3>${t("Could not open the data")}</h3><div class="note bad">${esc(fbMsg(e))}</div><div class="toolbar" style="margin-top:14px"><button class="btn pri" onclick="location.reload()">${t("Try again")}</button></div></div></div>`;return}
  const seed=migrate(clone(window.SEED));if(!S.cycles||!S.cycles.length)S.cycles=seed.cycles;if(!S.docs)S.docs=canView("docs")?[]:seed.docs;if(!S.log)S.log=[];
  S=migrate(S);
  if(canView("docs")&&mergeLib()&&canEdit("docs")){log(`${t("PAM library documents added")}: ${S.docs.filter(d=>d.lib).length}`);persist()}
  viewCycle(latestCycle().id);
  if(!SECS.some(canView)){S=null;renderWaiting("nosec");return}
  if(!canSee(UI.view))UI.view=homeView();render()}
window.addEventListener("hashchange",route);
// Phone back button: goes back page by page as usual; on the first page, a second press within 2 seconds exits.
if(window.BPP_PHONE&&history.pushState){let lastBack=0;const here=()=>location.href;
  try{history.replaceState({bppRoot:1},"",here());history.pushState({bppApp:1},"",here())}catch(e){}
  window.addEventListener("popstate",e=>{if(!(e.state&&e.state.bppRoot))return;
    if($("#modal-root").innerHTML){closeModal();history.pushState({bppApp:1},"",here());return}
    const now=Date.now();if(now-lastBack<2000){history.back();return}
    lastBack=now;toast(t("Press back again to exit"));history.pushState({bppApp:1},"",here())})}
(async()=>{
  try{await Store.init()}catch(e){console.error(e);toast("Firebase could not load. Using preview mode.")}
  Store.onAuth(async u=>{if(u){await boot()}else{S=null;render()}});
  let h=(location.hash||"").slice(1);h=ALIAS[h]||h;if(VIEWS[vk(h)])UI.view=h;
})();
})();

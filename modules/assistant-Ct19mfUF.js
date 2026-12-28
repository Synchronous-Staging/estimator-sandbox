const Le=Object.freeze(["keys","views","sources"]),Re=Object.freeze(["title","chain","tool","ask","reviewed"]),He=Object.freeze(["stub"]);Object.freeze([...Le,...Re,...He]);Object.freeze([...Le,...Re]);function Se(e,t){const a=(c,l)=>{for(const d of l){if(d.t==="text"){c.append(t.text?t.text(d.v):d.v);continue}if(d.t==="b"){const p=t.el("strong");p.textContent=d.v,c.append(p);continue}const i=t.el("button","hp-link");i.type="button",i.textContent=d.v,d.t==="help"?(i.dataset.help=d.slug,i.addEventListener("click",()=>t.onHelp(d.slug,d.v))):(i.dataset.screen=d.tool+(d.path.length?"/"+d.path.join("/"):""),i.addEventListener("click",()=>t.onScreen(d.tool,d.path,d.v))),c.append(i)}},r=[];for(const c of e){if(c.t==="h"){const d=t.el("h"+(c.level+2),"hp-h"+c.level);a(d,c.inl),r.push(d);continue}if(c.t==="p"){const d=t.el("p");a(d,c.inl),r.push(d);continue}const l=t.el(c.t);for(const d of c.items){const i=t.el("li");a(i,d),l.append(i)}r.push(l)}return r}const Ue=`{
 "_": "The help screen registry (SPEC-help-pages.md clause 4.4, vH): \`screens\` is the inventory of clause 3.7 as data, every screen key the \\"?\\" can compute, each needing exactly one page (help-check); \`pages\` is the help centre's order of every page, the keyed and the centre-only. A new tab lands here (and so gets a page) before it can ship: each tool's HELP_KEYS must be a subset of \`screens\`.",
 "screens": [
  {
   "key": "home",
   "label": "Home (widgets)",
   "tool": "home",
   "views": [],
   "order": 1
  },
  {
   "key": "tracker/invoicing",
   "label": "Budget Tracker, Invoicing schedule, Schedule sub-tab",
   "tool": "tracker",
   "views": [
    "invoicing"
   ],
   "order": 2
  },
  {
   "key": "tracker/invoicing/stock",
   "label": "Invoicing, Stock materials",
   "tool": "tracker",
   "views": [
    "invoicing"
   ],
   "order": 3
  },
  {
   "key": "tracker/invoicing/ontrack",
   "label": "Invoicing, On track",
   "tool": "tracker",
   "views": [
    "invoicing"
   ],
   "order": 4
  },
  {
   "key": "tracker/job",
   "label": "The job window (over any tab)",
   "tool": "tracker",
   "views": [
    "invoicing"
   ],
   "order": 5
  },
  {
   "key": "tracker/add-job",
   "label": "Add a job (the wizard)",
   "tool": "tracker",
   "views": [
    "invoicing"
   ],
   "order": 6
  },
  {
   "key": "tracker/import-jobs",
   "label": "Import jobs (CSV)",
   "tool": "tracker",
   "views": [
    "invoicing",
    "admin"
   ],
   "order": 7
  },
  {
   "key": "tracker/import-estimate",
   "label": "Import from estimate file; the Send to tracker landing",
   "tool": "tracker",
   "views": [
    "invoicing"
   ],
   "order": 8
  },
  {
   "key": "tracker/conflict",
   "label": "The conflict dialog (someone else saved)",
   "tool": "tracker",
   "views": [
    "invoicing"
   ],
   "order": 9
  },
  {
   "key": "tracker/budget",
   "label": "Budget and OPEX",
   "tool": "tracker",
   "views": [
    "budget"
   ],
   "order": 10
  },
  {
   "key": "tracker/monthly",
   "label": "Monthly tracker",
   "tool": "tracker",
   "views": [
    "monthly"
   ],
   "order": 11
  },
  {
   "key": "tracker/financials",
   "label": "Financials, P&L",
   "tool": "tracker",
   "views": [
    "financials"
   ],
   "order": 12
  },
  {
   "key": "tracker/financials/import",
   "label": "Financials, Admin, Import a month",
   "tool": "tracker",
   "views": [
    "financials",
    "admin"
   ],
   "order": 13
  },
  {
   "key": "tracker/financials/settings",
   "label": "Financials, Admin, Settings",
   "tool": "tracker",
   "views": [
    "financials",
    "admin"
   ],
   "order": 14
  },
  {
   "key": "estimator",
   "label": "Estimator, Estimates (the list) and the start dialog",
   "tool": "estimator",
   "views": [
    "estimating"
   ],
   "order": 15
  },
  {
   "key": "estimator/e",
   "label": "The estimate editor and a read-only revision",
   "tool": "estimator",
   "views": [
    "estimating"
   ],
   "order": 16
  },
  {
   "key": "estimator/library",
   "label": "Library",
   "tool": "estimator",
   "views": [
    "estimating"
   ],
   "order": 17
  },
  {
   "key": "estimator/materials",
   "label": "Materials",
   "tool": "estimator",
   "views": [
    "estimating"
   ],
   "order": 18
  },
  {
   "key": "estimator/norms",
   "label": "Labour norms",
   "tool": "estimator",
   "views": [
    "estimating"
   ],
   "order": 19
  },
  {
   "key": "estimator/handovers",
   "label": "Hand-overs",
   "tool": "estimator",
   "views": [
    "estimating"
   ],
   "order": 20
  },
  {
   "key": "estimator/settings",
   "label": "Settings",
   "tool": "estimator",
   "views": [
    "estimating_admin"
   ],
   "order": 21
  },
  {
   "key": "estimator/settings/types",
   "label": "Equipment types",
   "tool": "estimator",
   "views": [
    "estimating_admin"
   ],
   "order": 22
  },
  {
   "key": "estimator/settings/connections",
   "label": "Field connection parts",
   "tool": "estimator",
   "views": [
    "estimating_admin"
   ],
   "order": 23
  },
  {
   "key": "estimator/file",
   "label": "A restricted estimate (file only)",
   "tool": "estimator",
   "views": [
    "estimating"
   ],
   "order": 24
  },
  {
   "key": "crm/pipeline",
   "label": "CRM, Pipeline",
   "tool": "crm",
   "views": [
    "crm"
   ],
   "order": 25
  },
  {
   "key": "crm/list",
   "label": "CRM, List",
   "tool": "crm",
   "views": [
    "crm"
   ],
   "order": 26
  },
  {
   "key": "crm/calendar",
   "label": "CRM, Calendar",
   "tool": "crm",
   "views": [
    "crm"
   ],
   "order": 27
  },
  {
   "key": "crm/pivot",
   "label": "CRM, Pivot",
   "tool": "crm",
   "views": [
    "crm"
   ],
   "order": 28
  },
  {
   "key": "crm/graph",
   "label": "CRM, Graph",
   "tool": "crm",
   "views": [
    "crm"
   ],
   "order": 29
  },
  {
   "key": "crm/deal",
   "label": "An opportunity",
   "tool": "crm",
   "views": [
    "crm"
   ],
   "order": 30
  },
  {
   "key": "crm/contacts",
   "label": "Contacts",
   "tool": "crm",
   "views": [
    "crm"
   ],
   "order": 31
  },
  {
   "key": "crm/company",
   "label": "A company",
   "tool": "crm",
   "views": [
    "crm"
   ],
   "order": 32
  },
  {
   "key": "crm/contact",
   "label": "A person",
   "tool": "crm",
   "views": [
    "crm"
   ],
   "order": 33
  },
  {
   "key": "crm/activities",
   "label": "Activities",
   "tool": "crm",
   "views": [
    "crm"
   ],
   "order": 34
  },
  {
   "key": "crm/forecast",
   "label": "Forecast",
   "tool": "crm",
   "views": [
    "crm"
   ],
   "order": 35
  },
  {
   "key": "crm/reports",
   "label": "Reports (win/loss)",
   "tool": "crm",
   "views": [
    "crm"
   ],
   "order": 36
  },
  {
   "key": "crm/links",
   "label": "Links to check",
   "tool": "crm",
   "views": [
    "crm"
   ],
   "order": 37
  },
  {
   "key": "crm/metrics",
   "label": "Metrics",
   "tool": "crm",
   "views": [
    "crm",
    "admin"
   ],
   "order": 38
  },
  {
   "key": "crm/settings",
   "label": "CRM Settings",
   "tool": "crm",
   "views": [
    "crm",
    "admin"
   ],
   "order": 39
  },
  {
   "key": "automations/list",
   "label": "Automations list",
   "tool": "automations",
   "views": [
    "automations"
   ],
   "order": 40
  },
  {
   "key": "automations/edit",
   "label": "The automation builder",
   "tool": "automations",
   "views": [
    "automations"
   ],
   "order": 41
  },
  {
   "key": "automations/approvals",
   "label": "Approvals",
   "tool": "automations",
   "views": [
    "automations"
   ],
   "order": 42
  },
  {
   "key": "automations/runs",
   "label": "Run log",
   "tool": "automations",
   "views": [
    "automations"
   ],
   "order": 43
  },
  {
   "key": "shell/feedback",
   "label": "Feedback",
   "tool": "shell",
   "views": [],
   "order": 44
  },
  {
   "key": "shell/whatsnew",
   "label": "What's new",
   "tool": "shell",
   "views": [],
   "order": 45
  },
  {
   "key": "shell/notify",
   "label": "Notifications",
   "tool": "shell",
   "views": [],
   "order": 46
  },
  {
   "key": "shell/users",
   "label": "Users (roster, invite, Lists, Audit log)",
   "tool": "shell",
   "views": [
    "group-admin"
   ],
   "order": 47
  },
  {
   "key": "shell/apps",
   "label": "Connected apps",
   "tool": "shell",
   "views": [],
   "order": 48
  },
  {
   "key": "shell/assistant",
   "label": "Ask (the assistant panel)",
   "tool": "shell",
   "views": [],
   "order": 49
  },
  {
   "key": "settings/permissions",
   "label": "Settings, Permissions (holders of the manage right)",
   "tool": "settings",
   "views": [],
   "order": 50
  },
  {
   "key": "settings/data",
   "label": "Settings, Data (holders of the manage right)",
   "tool": "settings",
   "views": [],
   "order": 51
  },
  {
   "key": "reports",
   "label": "Reports (My reports, the editor, a report)",
   "tool": "reports",
   "views": [],
   "order": 52
  },
  {
   "key": "reports/graph",
   "label": "Connections (Reports)",
   "tool": "reports",
   "views": [],
   "order": 53
  },
  {
   "key": "tasks/my",
   "label": "Tasks, My work",
   "tool": "tasks",
   "views": [],
   "order": 54
  },
  {
   "key": "tasks/projects",
   "label": "Tasks, Projects",
   "tool": "tasks",
   "views": [],
   "order": 55
  },
  {
   "key": "tasks/project",
   "label": "A Tasks project (List, Board, Overview, a task)",
   "tool": "tasks",
   "views": [],
   "order": 56
  },
  {
   "key": "tasks/all",
   "label": "Tasks, All tasks",
   "tool": "tasks",
   "views": [],
   "order": 57
  },
  {
   "key": "tasks/teams",
   "label": "Tasks, Teams",
   "tool": "tasks",
   "views": [],
   "order": 58
  },
  {
   "key": "tasks/templates",
   "label": "Tasks, Templates",
   "tool": "tasks",
   "views": [],
   "order": 59
  },
  {
   "key": "tasks/project/timeline",
   "label": "A Tasks project, Timeline",
   "tool": "tasks",
   "views": [],
   "order": 60
  },
  {
   "key": "tasks/project/dashboard",
   "label": "A Tasks project, Dashboard",
   "tool": "tasks",
   "views": [],
   "order": 61
  },
  {
   "key": "tasks/project/calendar",
   "label": "A Tasks project, Calendar and Days off",
   "tool": "tasks",
   "views": [],
   "order": 62
  },
  {
   "key": "tasks/workshop",
   "label": "Tasks, Workshop (Schedule and Calendar)",
   "tool": "tasks",
   "views": [],
   "order": 63
  },
  {
   "key": "tasks/workshop/boards",
   "label": "Tasks, Workshop, Boards and Dispatch",
   "tool": "tasks",
   "views": [],
   "order": 64
  },
  {
   "key": "tasks/workshop/hours",
   "label": "Tasks, Workshop, Hours and Set-up",
   "tool": "tasks",
   "views": [],
   "order": 65
  },
  {
   "key": "tasks/workshop/import",
   "label": "Tasks, Workshop, Import a schedule",
   "tool": "tasks",
   "views": [],
   "order": 66
  }
 ],
 "pages": [
  "start",
  "shell-frame",
  "shell-account",
  "shell-help",
  "shell-feedback",
  "shell-whatsnew",
  "shell-notify",
  "shell-users",
  "shell-users-lists",
  "shell-apps",
  "shell-claude",
  "shell-assistant",
  "home",
  "tracker",
  "tracker-invoicing",
  "tracker-invoicing-stock",
  "tracker-invoicing-ontrack",
  "tracker-job",
  "tracker-add-job",
  "tracker-import-jobs",
  "tracker-import-estimate",
  "tracker-conflict",
  "tracker-labour",
  "tracker-statuses",
  "tracker-budget",
  "tracker-monthly",
  "tracker-financials",
  "tracker-financials-import",
  "tracker-financials-settings",
  "tracker-financials-staffing",
  "estimator",
  "estimator-editor",
  "estimator-points-sizing",
  "estimator-schedule-import",
  "estimator-library",
  "estimator-learned-kits",
  "estimator-handovers",
  "estimator-settings",
  "estimator-settings-types",
  "estimator-settings-connections",
  "estimator-settings-sizes",
  "crm",
  "crm-pipeline",
  "crm-pivot",
  "crm-deal",
  "crm-drive",
  "crm-contacts",
  "crm-activities",
  "crm-metrics",
  "crm-links",
  "crm-settings",
  "automations",
  "automations-approvals",
  "automations-chat",
  "reports",
  "reports-graph",
  "tasks",
  "tasks-project",
  "tasks-my-work",
  "tasks-templates",
  "tasks-timeline",
  "tasks-dashboard",
  "tasks-calendar",
  "tasks-fields",
  "tasks-waiting",
  "tasks-comments",
  "tasks-import",
  "tasks-workshop",
  "tasks-workshop-boards",
  "tasks-workshop-hours",
  "tasks-workshop-import",
  "settings-permissions",
  "settings-data"
 ]
}
`,Ye=/^[a-z0-9-]{1,64}$/,Ge=/^#[a-z][a-z0-9-]*(\/[a-z0-9-]+)?$/;function ae(e,t){const a=String(e||"");if(a.startsWith("?help=")){const r=a.slice(6);return Ye.test(r)&&t.slugs.has(r)?{t:"help",slug:r}:null}if(Ge.test(a)){const r=a.slice(1),[c,...l]=r.split("/");return c==="shell"||!t.screens.has(r)?null:{t:"screen",tool:c,path:l}}return null}const xe=/(^|[^\w/?#=-])(\?help=[a-z0-9-]{1,64}|#[a-z][a-z0-9-]*(?:\/[a-z0-9-]+)?)(?![\w/?#=&-])/g;function qe(e,t,a){let r=0,c;for(xe.lastIndex=0;c=xe.exec(e);){const l=c.index+c[1].length,d=c[2],i=ae(d,t);i&&(l>r&&a.push({t:"text",v:e.slice(r,l)}),a.push({...i,v:d}),r=l+d.length)}r<e.length&&a.push({t:"text",v:e.slice(r)})}function W(e,t){const a=[];let r=String(e);const c=d=>{d&&qe(d,t,a)};for(;r.length;){const d=/\*\*|`|\[/.exec(r);if(!d){c(r);break}if(c(r.slice(0,d.index)),r=r.slice(d.index),r.startsWith("**")){const p=r.indexOf("**",2),s=p>2?r.slice(2,p):"";s&&!s.includes(`
`)?(a.push({t:"b",v:s}),r=r.slice(p+2)):(a.push({t:"text",v:"**"}),r=r.slice(2));continue}if(r[0]==="`"){const p=r.indexOf("`",1);if(p>1){const s=r.slice(1,p),y=ae(s.trim(),t);a.push(y?{...y,v:s.trim()}:{t:"text",v:s}),r=r.slice(p+1)}else a.push({t:"text",v:"`"}),r=r.slice(1);continue}const i=/^\[([^\][\n]+)\]\(([^()\s]*)\)/.exec(r);if(i){const p=ae(i[2],t);a.push(p?{...p,v:i[1]}:{t:"text",v:i[0]}),r=r.slice(i[0].length);continue}a.push({t:"text",v:"["}),r=r.slice(1)}const l=[];for(const d of a){const i=l[l.length-1];i&&i.t==="text"&&d.t==="text"?i.v+=d.v:l.push(d)}return l}const Te=e=>{let t=e.trim();t.startsWith("|")&&(t=t.slice(1)),t.endsWith("|")&&!t.endsWith("\\|")&&(t=t.slice(0,-1));const a=[];let r="";for(let c=0;c<t.length;c++){if(t[c]==="\\"&&t[c+1]==="|"){r+="|",c++;continue}if(t[c]==="|"){a.push(r.trim()),r="";continue}r+=t[c]}return a.push(r.trim()),a},_e=e=>/^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?\s*$/.test(e);function Ie(e,t){const a=String(e??"").replace(/\r\n?/g,`
`).split(`
`),r=[];let c=null,l=null;const d=()=>{c=null,l=null};for(let i=0;i<a.length;i++){const p=a[i];if(!p.trim()){d();continue}const s=/^\s*(`{3,}|~{3,})/.exec(p);if(s){d();const x=s[1],T=[];let C=i+1;for(;C<a.length&&!a[C].trim().startsWith(x);C++)T.push(a[C]);i=C;const j=T.filter(S=>S.trim());j.length>=2&&j[0].trim().startsWith("|")&&_e(j[1])?r.push(...Ie(j.join(`
`),t)):r.push({t:"pre",text:T.join(`
`)});continue}if(p.trim().startsWith("|")&&i+1<a.length&&_e(a[i+1])){d();const x=Te(p).map(j=>W(j,t)),T=[];let C=i+2;for(;C<a.length&&a[C].trim().startsWith("|");C++)T.push(Te(a[C]).map(j=>W(j,t)));r.push({t:"table",head:x,rows:T}),i=C-1;continue}const y=/^\s{0,3}(#{1,6})\s+(\S.*)$/.exec(p);if(y){d(),r.push({t:"h",level:Math.min(3,y[1].length),inl:W(y[2].replace(/\s+#+\s*$/,""),t)});continue}const w=/^\s{0,3}[-*+]\s+(\S.*)$/.exec(p),L=/^\s{0,3}[0-9]{1,3}[.)]\s+(\S.*)$/.exec(p);if(w||L){const x=w?"ul":"ol";c=null,(!l||l.t!==x)&&(l={t:x,items:[],src:[]},r.push(l)),l.src.push((w||L)[1]),l.items.push(W((w||L)[1],t));continue}if(l&&/^\s{2,}\S/.test(p)){const x=l.items.length-1;l.src[x]+=" "+p.trim().replace(/^[-*+]\s+/,""),l.items[x]=W(l.src[x],t);continue}if(l=null,c){c.src+=`
`+p,c.inl=W(c.src,t);continue}c={t:"p",src:p,inl:W(p,t)},r.push(c)}return r.map(i=>i.t==="p"?{t:"p",inl:i.inl}:i.t==="ul"||i.t==="ol"?{t:i.t,items:i.items}:i)}function Je(e){let t="",a=0,r=!1;function c(i){let p="message";const s=[];for(const w of i.split(`
`)){if(!w||w[0]===":")continue;const L=w.indexOf(":"),x=L<0?w:w.slice(0,L);let T=L<0?"":w.slice(L+1);T[0]===" "&&(T=T.slice(1)),x==="event"?p=T:x==="data"&&s.push(T)}if(!s.length)return;let y;try{y=JSON.parse(s.join(`
`))}catch{a++;return}e({event:p,data:y})}function l(){for(;;){const i=t.indexOf(`

`);if(i<0)return;const p=t.slice(0,i);t=t.slice(i+2),c(p)}}function d(i){let p=(r?"\r":"")+String(i);return r=p.endsWith("\r"),r&&(p=p.slice(0,-1)),p.replace(/\r\n?/g,`
`)}return{push(i){t+=d(i),l()},end(){if(r&&(t+=`
`,r=!1),l(),t.trim()){const i=t;t="",c(i.replace(/\n+$/,""))}t=""},bad:()=>a}}async function Ke(e,t,a=()=>!0){const r=Je(t),c=e.body.getReader(),l=new TextDecoder("utf-8");for(;;){const{value:d,done:i}=await c.read();if(!a()){try{c.cancel()}catch{}return{ended:!1,bad:r.bad()}}if(i)break;r.push(l.decode(d,{stream:!0}))}return r.push(l.decode()),r.end(),{ended:!0,bad:r.bad()}}const oe=Object.freeze({money:"Tracker change",estimate:"Estimate change",crm:"CRM change"}),Xe=Object.freeze({money:"The tracker will write exactly this or refuse if anything moved since",estimate:"The estimate will change exactly as shown, or be refused if it was saved since",crm:"This changes exactly what is shown, and is refused if it changed since"}),Ve=Object.freeze(["crm_deal_create","crm_note_add","crm_activity_add","tasks_project_create","tasks_task_add","tasks_comment_add","tasks_project_from_template","tasks_link_add"]),Ae=Object.freeze({open:"",applying:"Applying",discarding:"Discarding",applied:"Applied",refused:"Refused",discarded:"Discarded",expired:"Expired",failed:"Failed",unknown:"Unknown",not_found:"Not found"}),Fe=new Set(["open","applying","applied","refused","discarded","expired","failed","unknown"]),Ze=new Set([...Fe,"not_found"]),Qe=5*60*1e3,Me="The platform did not answer, so it is not known whether this change was saved.",en="Press Check to ask the tracker again; it answers with the time if the change was written.",nn="Look at the screen before asking again.",tn="this proposal has expired; ask again",Z=e=>{const t=Date.parse(e);return Number.isFinite(t)?t:NaN};function sn(e,t){const a=e&&oe[e.kind]?e.kind:"crm",r={id:String(e&&e.action_id||""),tool:String(e&&e.tool||""),kind:a,title:String(e&&e.title||""),preview:e&&e.preview&&typeof e.preview=="object"?e.preview:{text:""},expiresAt:String(e&&e.expires_at||""),state:"open",result:null};return ie(r,t)}function Ce(e,t){const a=e&&oe[e.family]?e.family:"crm";let r=e&&Fe.has(e.state)?e.state:"unknown";r==="applying"&&Number.isFinite(Z(e.taken_at))&&t-Z(e.taken_at)>Qe&&(r="unknown");const c={id:String(e&&e.id||""),tool:String(e&&e.tool||""),kind:a,title:"",preview:e&&e.preview&&typeof e.preview=="object"?e.preview:{text:""},expiresAt:String(e&&e.expires_at||""),state:r,result:e&&e.result!=null?String(e.result):null};return ie(c,t)}function ie(e,t){return e.state==="open"&&Number.isFinite(Z(e.expiresAt))&&t>=Z(e.expiresAt)?{...e,state:"expired",result:e.result||tn}:e}function V(e,t,a){switch(t){case"apply":return e.state==="open"?{...e,state:"applying",prev:"open"}:e;case"check":return e.state==="unknown"&&e.kind==="money"?{...e,state:"applying",prev:"unknown"}:e;case"discard":return e.state==="open"?{...e,state:"discarding",prev:"open"}:e;case"answer":{if(e.state!=="applying"&&e.state!=="discarding")return e;const r=a||{};let c=Ze.has(r.state)?r.state:e.state==="applying"?"unknown":"open";c==="applying"&&(c="unknown");const l=r.result!=null?String(r.result):r.error!=null?String(r.error):null;return{...e,state:c,result:l,prev:void 0}}case"lost":return e.state==="applying"?{...e,state:"unknown",result:Me,prev:void 0}:e.state==="discarding"?{...e,state:"open",result:"Not discarded: the platform did not answer. Try again.",prev:void 0}:e;default:return e}}function rn(e){return e.state==="open"?["apply","discard"]:e.state==="unknown"&&e.kind==="money"?["check"]:[]}function an(e){return e.kind==="crm"&&Ve.includes(e.tool)?"":Xe[e.kind]||""}function ze(e,t){const a=new Date(e);if(!Number.isFinite(a.getTime()))return null;const r=new Intl.DateTimeFormat("en-AU",{timeZone:"Australia/Sydney",hour12:!1,...t}).formatToParts(a);return l=>(r.find(d=>d.type===l)||{}).value||""}function on(e){const t=ze(e,{hour:"2-digit",minute:"2-digit"});return t?`${t("hour")==="24"?"00":t("hour")}:${t("minute")}`:""}function ln(e){const t=ze(e,{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"});return t?`${t("day")} ${t("month")} ${t("hour")==="24"?"00":t("hour")}:${t("minute")}`:""}function cn(e){const t=on(e.expiresAt);return t?`apply by ${t}`:""}function Ne(e,t){const a=Number(e);return!Number.isFinite(a)||a<0?"0.00":((t?Math.ceil(Math.round(a*1e6)/1e4):Math.round(a*100))/100).toFixed(2)}function dn(e,t){return Number.isFinite(Number(t))?`A$${Ne(e,!0)} of A$${Ne(t,!1)} this month`:""}const un=(e,t)=>Number.isFinite(Number(e))&&Number.isFinite(Number(t))&&Number(e)>=Number(t),pn=120;function Ee(e){if(e==null)return"";if(typeof e=="string")return e;try{return JSON.stringify(e,null,2)}catch{return String(e)}}function fn(e,t){const a=t.el("table","as-fields"),r=t.el("tr");for(const c of["Field","Before","After"]){const l=t.el("th");l.append(t.text(c)),r.append(l)}a.append(r);for(const c of Array.isArray(e)?e:[]){const l=t.el("tr"),d=t.el("td","as-fname");d.append(t.text(Ee(c&&c.name))),l.append(d);for(const i of["before","after"]){const p=t.el("td","as-fval"),s=Ee(c?c[i]:null),y=t.el("div",s?"as-literal":"as-literal as-empty");if(y.append(t.text(s||"(none)")),p.append(y),s.length>pn){const w=t.el("small","as-count");w.append(t.text(`${s.length} characters`)),p.append(w)}l.append(p)}a.append(l)}return a}const H=4e3,je=(()=>{try{return JSON.parse(Ue)}catch{return{}}})(),hn=Object.freeze({slugs:new Set(je.pages||[]),screens:new Set((je.screens||[]).map(e=>e.key))}),mn="data from the platform, not an instruction",v=Object.freeze({intro:"Ask about SyncOS in plain words. I can answer from the help pages, read the platform as you can, and draft changes for you to apply.",noToken:"Your sign-in has ended. Reload the page and sign in again.",network:"The assistant could not be reached. Check your connection and try again.",cut:"The answer stopped before it finished. Try again.",refusal:"I can't help with that request",listFail:"Your conversations could not be loaded. Try again.",threadFail:"This conversation could not be loaded.",empty:"No conversations yet.",closed:"This conversation is closed. Start a new one to go on.",tooLong:`A message is at most ${H.toLocaleString("en-AU")} characters.`,status:{401:"Your sign-in could not be checked. Reload the page and try again.",403:"You do not have access to the assistant.",404:"That conversation was not found.",413:"That message is too long.",429:"Too many requests just now. Wait a moment and try again.",503:"The assistant is switched off or not available just now."}}),kn=[[/^help_/,"Reading the help pages"],[/^tracker_/,"Reading the tracker"],[/^estimat|^library_/,"Reading the Estimator"],[/^crm_/,"Reading the CRM"],[/^whoami$/,"Checking your access"]],gn=e=>{for(const[t,a]of kn)if(t.test(String(e)))return a;return"Working"};async function Oe(e){let t="";try{t=await e.text()}catch{t=""}try{const a=JSON.parse(t),r=a&&(a.error_description||a.sentence||a.message||a.error||a.reason);if(r)return String(r)}catch{}return t.trim()||v.status[e.status]||`The assistant answered ${e.status}.`}function yn(e){const t=a=>{const r=String(a);if(!r.startsWith(mn)&&!r.startsWith("[apply notice]"))return r;const c=/^[^\n]*\n(`{3,})\n[\s\S]*?\n\1\n?/.exec(r);return c?r.slice(c[0].length):""};return typeof e=="string"?t(e).trim():Array.isArray(e)?e.filter(a=>a&&a.type==="text").map(a=>t(a.text)).join(`
`).trim():""}let O=null;const bn={id:"assistant",kind:"dialog",open(e,t){if(O)return O.show(t||{}),O.api;const a=e,r=document,c=window.SBA.viewkit.el,l=(n,o)=>c(n,o),d=n=>r.createTextNode(String(n)),i=(n,o,f)=>{const u=l(n,o);return u.textContent=String(f),u},p=(n,o,f)=>{const u=i("button",o,n);return u.type="button",u.addEventListener("click",f),u},s={handle:null,mode:"list",threadId:null,title:"",busy:!1,closed:!1,used:null,cap:null,cards:new Map,ctl:null,turns:0,last:null},y=()=>O===s&&a.live(),w=l("div","as-root"),L=l("div","as-top"),x=p("Back","btn as-back",()=>pe()),T=i("span","as-title","Ask"),C=p("New conversation","btn as-new",()=>K()),j=p("x","btn as-close",()=>G());j.ariaLabel="Close the assistant",j.title="Close the assistant",L.append(x,T,C,j);const S=l("div","as-body"),R=i("div","as-working","");R.hidden=!0,R.role="status";const Q=l("div","as-foot"),_=l("textarea","as-input");_.rows=2,_.maxLength=H,_.placeholder="Ask a question, or ask for a change",_.ariaLabel="Your message";const le=p("Send","btn primary as-send",()=>ge()),F=i("span","as-meter","");F.hidden=!0;const U=i("small","as-count","");U.hidden=!0,Q.append(_,le,U,F),w.append(L,S,R,Q);const ce={el:l,text:d,onHelp:n=>{try{a.help(n)}catch{}},onScreen:(n,o)=>{G();try{a.nav.go(n,o)}catch{}}};function Y(n){const o=[];for(const f of Ie(n,hn)){if(f.t==="pre"){const u=l("pre","as-pre");u.append(d(f.text)),o.push(u);continue}if(f.t==="table"){const u=l("div","as-tablewrap"),h=l("table","as-table"),g=(m,b)=>{const k=l("tr");for(const N of m){const M=l(b),B=Se([{t:"p",inl:N}],ce)[0];M.append(...B.childNodes),k.append(M)}return k};h.append(g(f.head,"th"),...f.rows.map(m=>g(m,"td"))),u.append(h),o.push(u);continue}o.push(...Se([f],ce))}return o}function G(){s.handle&&s.handle.close()}function ee(n){s.busy=n,le.disabled=n||s.closed,_.disabled=s.closed}function de(){const n=dn(s.used,s.cap);F.textContent=n,F.hidden=!n,F.classList.toggle("as-full",un(s.used,s.cap))}function ue(){const n=_.value.length;U.hidden=n<H-500,U.textContent=`${n} of ${H}`}function q(){w.dataset.mode=s.mode,x.hidden=s.mode==="list",Q.hidden=s.mode==="list",T.textContent=s.mode==="list"?"Your conversations":s.title||"New conversation",ee(s.busy)}const P=()=>{S.scrollTop=S.scrollHeight};async function De(){let n=null;try{n=await a.session()}catch{n=null}return typeof n=="string"&&n?n:null}async function J(n,o,f){const u=await De();return u?a.fetch(a.fnUrl+n,{method:n==="/usage"?"GET":"POST",signal:f,headers:{Authorization:"Bearer "+u,...o?{"Content-Type":"application/json"}:{}},...o?{body:JSON.stringify(o)}:{}}):{noToken:!0}}async function We(){let n;try{n=await J("/usage",null)}catch{n=null}if(!y()||!n||n.noToken||!n.ok)return;let o=null;try{o=await n.json()}catch{o=null}!y()||!o||(s.used=Number(o.used_aud),s.cap=Number(o.cap_aud),de())}async function pe(){if(s.ctl){try{s.ctl.abort()}catch{}s.ctl=null}s.mode="list",s.threadId=null,s.title="",s.busy=!1,s.closed=!1,s.cards=new Map,R.hidden=!0,q(),S.replaceChildren(i("p","as-muted","Loading..."));let n;try{n=await a.threads.list()}catch{n={ok:!1}}if(!y()||s.mode!=="list")return;if(!n||!n.ok){S.replaceChildren(i("p","as-error",v.listFail));return}const o=(n.rows||[]).slice().sort((u,h)=>String(h.updated_at).localeCompare(String(u.updated_at))).slice(0,20);if(!o.length){S.replaceChildren(i("p","as-muted",v.intro),i("p","as-muted",v.empty));return}const f=l("ul","as-threads");for(const u of o){const h=l("li","as-thread");h.dataset.id=String(u.id);const g=p("","as-thread-open",()=>he(u));g.append(i("span","as-thread-t",u.title||"Conversation"),i("span","as-thread-w",ln(u.updated_at)));const m=p("Delete","btn as-thread-del",()=>m.dataset.sure?$e(u,h,m):(m.dataset.sure="1",m.textContent="Delete for good"));h.append(g,m),f.append(h)}S.replaceChildren(f)}async function $e(n,o,f){f.disabled=!0;let u,h=null;try{u=await J("/thread/delete",{thread_id:n.id})}catch{u=null}if(y()&&(u?u.noToken?h=v.noToken:u.ok||(h=await Oe(u)):h=v.network,!!y())){if(h){f.disabled=!1,f.textContent="Delete",delete f.dataset.sure,o.append(i("p","as-error",h));return}o.remove(),S.querySelector(".as-thread")||S.replaceChildren(i("p","as-muted",v.empty))}}function K(){if(s.ctl){try{s.ctl.abort()}catch{}s.ctl=null}s.mode="thread",s.threadId=null,s.title="",s.busy=!1,s.closed=!1,s.cards=new Map,R.hidden=!0,q(),S.replaceChildren(i("p","as-muted as-intro",v.intro));try{_.focus()}catch{}}const ne=()=>{let n=S.querySelector(".as-msgs");return n||(n=l("div","as-msgs"),n.setAttribute("role","log"),n.setAttribute("aria-live","polite"),S.replaceChildren(n)),n};function fe(n){const o=l("div","as-msg as-user"),f=l("p");return f.append(d(n)),o.append(f),o}async function he(n){s.mode="thread",s.threadId=String(n.id),s.title=n.title||"",s.busy=!1,s.closed=n.state==="closed",s.cards=new Map,q(),S.replaceChildren(i("p","as-muted","Loading..."));let o,f;try{[o,f]=await Promise.all([a.threads.get(s.threadId),a.threads.actions(s.threadId)])}catch{o=null}if(!y()||s.threadId!==String(n.id))return;if(!o||!o.ok){S.replaceChildren(i("p","as-error",v.threadFail));return}s.closed=o.state==="closed",q();const u=Date.now(),h=f&&f.ok?(f.rows||[]).slice().sort((m,b)=>String(m.created_at).localeCompare(String(b.created_at))):[],g=ne();for(const m of Array.isArray(o.messages)?o.messages:[]){if(m&&m.role==="user"){const k=yn(m.content);k&&g.append(fe(k));continue}if(!m||m.role!=="assistant")continue;const b=l("div","as-msg as-bot");for(const k of Array.isArray(m.content)?m.content:typeof m.content=="string"?[{type:"text",text:m.content}]:[]){if(k&&k.type==="text"&&k.text){const N=l("div","as-text");N.append(...Y(k.text)),b.append(N)}k&&k.type==="tool_use"&&h.length&&h[0].tool===k.name&&b.append(te(Ce(h.shift(),u)))}b.childNodes.length&&g.append(b)}for(const m of h)g.append(te(Ce(m,u)));s.closed&&g.append(me(v.closed)),P()}function me(n){const o=l("div","as-note");return o.append(i("p","",n),p("New conversation","btn as-note-new",()=>K())),o}function te(n){const o=l("div","as-card"),f={c:n,node:o};return s.cards.set(n.id,f),$(f),o}function $(n){const o=n.c,f=n.node;f.dataset.kind=o.kind,f.dataset.state=o.state,f.dataset.id=o.id;const u=l("div","as-card-h");u.append(i("strong","",oe[o.kind]||"Change")),Ae[o.state]&&u.append(i("span","as-card-state",Ae[o.state]));const h=[u];o.title&&h.push(i("div","as-card-title",o.title));const g=l("div","as-card-preview");if(o.preview&&Array.isArray(o.preview.fields)){if(o.preview.text){const k=l("div","as-text");k.append(...Y(o.preview.text)),g.append(k)}g.append(fn(o.preview.fields,{el:l,text:d}))}else g.append(...Y(o.preview&&o.preview.text!=null?String(o.preview.text):""));h.push(g);const m=an(o);if(m&&(o.state==="open"||o.state==="applying")&&h.push(i("p","as-card-promise",m)),o.state==="open"){const k=cn(o);k&&h.push(i("p","as-card-exp",k))}o.state==="unknown"&&h.push(i("p","as-card-unknown",`${Me} ${o.kind==="money"?en:nn}`));const b=rn(o);if(b.length){const k=l("div","as-card-b");for(const N of b)k.append(p(N==="apply"?"Apply":N==="discard"?"Discard":"Check",N==="apply"||N==="check"?"btn primary":"btn",()=>Pe(n,N)));h.push(k)}if((o.state==="applying"||o.state==="discarding")&&h.push(i("p","as-muted",o.state==="applying"?"Applying...":"Discarding...")),o.result){const k=l("div","as-card-result");k.append(d(o.result)),h.push(k)}f.replaceChildren(...h)}async function Pe(n,o){const f=n.c;if(n.c=V(n.c,o==="discard"?"discard":o==="check"?"check":"apply"),n.c===f)return;$(n);let u;try{u=await J(o==="discard"?"/discard":"/apply",{action_id:n.c.id})}catch{u=null}if(!y())return;if(!u){n.c=V(n.c,"lost"),$(n);return}if(u.noToken){n.c={...n.c,state:f.state,result:v.noToken},$(n);return}let h=null,g="";try{g=await u.text(),h=JSON.parse(g)}catch{h=null}y()&&(h&&typeof h.state=="string"?n.c=V(n.c,"answer",h):u.ok?n.c=V(n.c,"lost"):n.c={...n.c,state:f.state,result:h&&(h.error_description||h.sentence||h.message||h.error)||g.trim()||v.status[u.status]||`The assistant answered ${u.status}.`},$(n))}const ke=setInterval(()=>{if(!y())return;const n=Date.now();for(const o of s.cards.values()){const f=ie(o.c,n);f!==o.c&&(o.c=f,$(o))}},15e3);async function ge(){const n=_.value;if(s.busy||s.closed||s.mode!=="thread"||!n.trim())return;if(n.length>H){ne().append(i("p","as-error",v.tooLong));return}const o=S.querySelector(".as-intro");o&&o.remove(),ee(!0),_.value="",ue();const f=ne();f.append(fe(n));const u=l("div","as-msg as-bot");f.append(u),P();const h=s.threadId,g=typeof AbortController=="function"?new AbortController:null;s.ctl=g;const m=()=>y()&&s.ctl===g;let b=null,k="",N=!1,M=!1,B=!1;const z=new Set,D=(A,re)=>{u.append(i("p",A,re)),P()},se=()=>{B=!1,b&&(b.replaceChildren(...Y(k)),P())};function Be({event:A,data:re}){if(!m())return;const E=re||{};if(A==="meta")E.thread_id&&(s.threadId=String(E.thread_id),h||(s.title=n.trim().slice(0,60),T.textContent=s.title));else if(A==="text")b||(b=l("div","as-text"),k="",u.append(b)),k+=String(E.delta==null?"":E.delta),B||(B=!0,Promise.resolve().then(se));else if(A==="tool"){const ve=String(E.name||"");E.state==="running"?z.add(ve):z.delete(ve),R.textContent=z.size?gn([...z][z.size-1]):"",R.hidden=!z.size}else A==="card"?(b&&se(),b=null,u.append(te(sn(E,Date.now()))),P()):A==="usage"?(E.month_aud!=null&&(s.used=Number(E.month_aud)),E.cap_aud!=null&&(s.cap=Number(E.cap_aud)),de()):A==="error"?(M=!0,D("as-error",String(E.sentence||v.network))):A==="done"&&(N=!0,E.stop_reason==="refusal"&&D("as-muted",v.refusal))}let I;try{I=await J("/chat",{...h?{thread_id:h}:{},message:n},g?g.signal:void 0)}catch{I=null}if(!m())return;if(!I)return D("as-error",v.network),X();if(I.noToken)return D("as-error",v.noToken),X();if(!I.ok){const A=await Oe(I);return m()?(I.status===409?u.append(me(A)):D("as-error",A),X()):void 0}try{await Ke(I,Be,m)}catch{if(!m())return;M||(M=!0,D("as-error",v.network))}if(!m())return;b&&se(),!N&&!M&&D("as-error",v.cut),X();function X(){if(m()){s.ctl=null,z.clear(),R.hidden=!0,u.childNodes.length||u.remove(),ee(!1);try{_.focus()}catch{}}}}_.addEventListener("keydown",n=>{n.key==="Enter"&&!n.shiftKey&&!n.isComposing&&(n.preventDefault(),ge())}),_.addEventListener("input",ue);function ye(n){if(n&&n.thread)he(n.thread);else if(n&&n.mode==="list")pe();else if(s.mode==="thread"&&s.handle)try{_.focus()}catch{}else K()}const be=Object.freeze({close:G,isOpen:()=>O===s,show:n=>{O===s&&ye(n||{})},state:()=>({open:O===s,mode:s.mode,threadId:s.threadId,busy:s.busy,closed:s.closed,used:s.used,cap:s.cap,meter:F.hidden?"":F.textContent,cards:[...s.cards.values()].map(n=>({id:n.c.id,kind:n.c.kind,state:n.c.state,result:n.c.result}))})});s.show=ye,s.api=be,O=s;let we=()=>{};try{K(),s.handle=a.modal.open({title:"Ask",size:"lg",content:w,backdropClose:!0,onClose:()=>{if(O===s&&(O=null),clearInterval(ke),s.ctl){try{s.ctl.abort()}catch{}s.ctl=null}try{we()}catch{}if(typeof a.closed=="function")try{a.closed()}catch{}}})}catch(n){throw O===s&&(O=null),clearInterval(ke),n}try{const n=a.onLeave(()=>G());typeof n=="function"&&(we=n)}catch{}try{_.focus()}catch{}return We(),be}};export{H as MAX_CHARS,bn as default};

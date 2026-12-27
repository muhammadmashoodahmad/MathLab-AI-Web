// Interface layer: navigation, landing, dashboard and tool workspaces
const NAV=[["Dashboard","⌂"],["Calculator","±","Scientific Calculator"],["Algebra","ƒ","Algebra Solver"],["Statistics","▥","Statistics & Data Analysis"],["Number theory","№","Number Theory"],["Matrix","▦","Matrix Calculator"],["Calculus","∫","Calculus Workspace"],["AI tutor","✦","AI Math Assistant"],["Practice","◎","Learning & Practice"],["History","◷","Calculation History"],["Progress","↗","Progress & Performance"],["Settings","⚙"],["Help","?","Help & Support"],["Account","☺"]];
const slug=n=>n.toLowerCase().replace(/ /g,"-"), title=n=>(NAV.find(x=>x[0]==n)||[])[2]||n;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const card=(h,b)=>`<section class="card"><h2>${h}</h2>${b}</section>`;
const tile=n=>`<a class="tile" href="#${slug(n)}"><i>${NAV.find(x=>x[0]==n)[1]}</i><b>${title(n)}</b><span>${ABOUT[n]}</span></a>`;
const TOOLS=["Calculator","Algebra","Statistics","Number theory","Matrix","Calculus","AI tutor","Practice"];
const base={...PAGES};
ABOUT.Calculus="Derivatives, integrals, limits, continuity and graphs.";
PAGES.Calculus=()=>sel("cop",["Derivative","Definite integral","Indefinite integral (polynomials)","Limit and continuity"])+inp("f","f(x), e.g. x^2*sin(x)")+inp("lo","Lower limit, or the point x approaches")+inp("hi","Upper limit (definite integral)")+btn("Calculate","calculus")+'<p>Implicit differentiation, integration by parts, substitution steps and differential equations are not supported here. Ask the AI tutor and check its answer.</p><div id="plot"></div>';
function plot(f){const g=math.compile(f),p=[];for(let i=0;i<=200;i++){let y;try{y=g.evaluate({x:-10+i/10})}catch{}p.push(typeof y=="number"&&Math.abs(y)<1e6?y:null)}const m=Math.max(1,...p.filter(y=>y!=null).map(Math.abs));let d="",pen="M";p.forEach((y,i)=>{if(y==null){pen="M";return}d+=`${pen}${i*2} ${100-y/m*95} `;pen="L"});$("plot").innerHTML=`<svg viewBox="0 0 400 200" role="img" aria-label="Graph of f from -10 to 10" style="width:100%"><path d="M0 100H400M200 0V200" stroke="gray" fill="none"/><path d="${d}" stroke="#2456d6" stroke-width="2" fill="none"/></svg><p>x from −10 to 10, y from −${fmt(m)} to ${fmt(m)}</p>`}
function calculus(){const op=$("cop").value,f=$("f").value.trim().replace(/\bln\(/g,"log("),n=id=>{if(!$(id).value.trim())throw Error("Fill in the limit or point");return math.evaluate($(id).value)};if(!f)throw Error("Type a function of x");let r;
if(op=="Derivative")r="f'(x) = "+math.derivative(f,"x").toString()+"\n(sum, product, quotient and chain rules applied)";else if(op[0]=="L")r=limit(f,n("lo"));else if(op[1]=="n")r="∫ f(x) dx = "+antiderivative(f);else r="Integral ≈ "+math.format(integrate(f,n("lo"),n("hi")),{precision:8})+" (Simpson's rule)";done("Calculus",`${op}: ${f}`,r);plot(f)}
PAGES.Calculator=()=>base.Calculator()+`<div class="keys">${["7","8","9","/","sin(","cos(","4","5","6","*","tan(","sqrt(","1","2","3","-","ln(","log10(","0",".","^","+","(",")","pi","e"," deg","%","⌫","C"].map(k=>`<button type="button" data-k="${k}">${k}</button>`).join("")}</div>`;
PAGES.Algebra=()=>base.Algebra()+`<p>Examples: ${["2x+3=7","x^2-5x+6=0","x^3-6x^2+11x-6=0"].map(e=>`<button type="button" data-ex="${e}">${e}</button>`).join(" ")}</p>`;
PAGES.Statistics=()=>base.Statistics().replace("run(stat)","run(statChart)")+`<p>Both population (÷ n) and sample (÷ n−1) variance are shown.</p><div id="chart" class="chart" role="img" aria-label="Bar chart of the data"></div>`;
function statChart(){$("chart").innerHTML="";stat();const a=nums($("a").value).slice(0,40),m=Math.max(...a.map(Math.abs))||1;$("chart").innerHTML=a.map(v=>`<div style="height:${Math.abs(v)/m*100}%" class="${v<0?"neg":""}" title="${v}"></div>`).join("")}
function grids(){["a","b"].forEach(id=>{const t=$(id);t.hidden=true;const box=document.createElement("fieldset");const opt=[1,2,3,4,5,6].map(i=>`<option ${i==2?"selected":""}>${i}</option>`).join("");box.innerHTML=`<legend>Matrix ${id.toUpperCase()}</legend><label>Rows <select>${opt}</select></label> <label>Columns <select>${opt}</select></label><div></div>`;t.after(box);const[r,c]=box.querySelectorAll("select"),g=box.lastChild;
const sync=()=>{const v=[...g.children].map(i=>i.value.trim()||"?"),n=+c.value;t.value=Array.from({length:+r.value},(_,i)=>v.slice(i*n,i*n+n).join(" ")).join("\n")};
const draw=()=>{g.className="grid";g.style.gridTemplateColumns=`repeat(${c.value},4.5rem)`;g.innerHTML=Array.from({length:r.value*c.value},(_,i)=>`<input inputmode="decimal" aria-label="${id.toUpperCase()} cell ${i+1}">`).join("");sync()};r.onchange=c.onchange=draw;g.oninput=sync;draw()})}
async function rows(){if(!db||!user)return null;const{data,error}=await db.from("history").select("*").order("created_at",{ascending:false}).limit(200);if(error)throw error;return data}
function progress(d){const by={};d.filter(x=>x.module=="Practice").forEach(x=>{const t=x.input.split(":")[0];by[t]??=[0,0];by[t][0]+=x.result=="correct";by[t][1]++});return Object.entries(by)}
const bars=p=>p.length?p.map(([t,[c,n]])=>`<p>${esc(t)}: ${c}/${n}<progress max="${n}" value="${c}"></progress></p>`).join(""):"<p>No practice attempts yet.</p>";
async function fill(n){const box=$("data");try{const d=await rows();if(!box.isConnected)return;if(!d){box.innerHTML=card("Your activity",'<p><a href="#account">Sign in</a> to see your history and progress.</p>');return}
const p=progress(d),weak=[...p].sort((a,b)=>a[1][0]/a[1][1]-b[1][0]/b[1][1])[0];
box.innerHTML=(n=="Dashboard"?card("Recent activity",d.slice(0,5).map(x=>`<p><b>${esc(x.module)}</b> ${esc(x.input.slice(0,70))}</p>`).join("")||"<p>Nothing yet. Try a calculation.</p>")+card("Recommended next",`<p><a href="#practice">${weak?"Practise "+esc(weak[0]):"Start your first practice question"}</a></p>`):"")+card("Practice performance",bars(p))}catch(e){box.textContent="Could not load your data: "+e.message}}
const PUBLIC={Home:()=>`<div class="hero"><h1>Understand mathematics, one step at a time</h1><p>Calculators, solvers, practice and an AI tutor in one free workspace.</p><a class="cta" href="#dashboard">Open the workspace</a> <a class="cta alt" href="#account">Create an account</a></div><div class="tiles">${TOOLS.map(tile).join("")}</div>`+card("About and contact",`<p>A student project developed with AI assistance. <a href="https://github.com/muhammadmashoodahmad/MathLab-AI">Original C++ project and contact on GitHub</a>.</p>`),
Dashboard:()=>`<h1>${user?"Welcome back, "+esc(user.email.split("@")[0]):"Welcome to MathLab AI"}</h1><div class="tiles">${TOOLS.map(tile).join("")}</div><div id="data">Loading…</div>`,
Progress:()=>`<h1>Progress & Performance</h1><div id="data">Loading…</div>`,
Settings:()=>`<h1>Settings</h1>`+card("Appearance",`<button class="go" data-theme-toggle>Switch light / dark</button>`)+card("Account",`<p>${user?esc(user.email):"Not signed in"}. <a href="#account">Manage account</a> or <a href="#history">delete history</a>.</p>`),
Help:()=>`<h1>Help & Support</h1>`+[["How do I write powers and roots?","Use x^2 and sqrt(x)."],["Are angles in degrees?","Radians, unless you add deg, for example sin(30 deg)."],["Why does the AI tutor ask me to sign in?","It protects the free usage limit."],["I forgot my password","Password reset is not available yet."]].map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join("")+card("Report a problem",'<a href="https://github.com/muhammadmashoodahmad/MathLab-AI-Web/issues">Open a GitHub issue</a>')};
open_=function(n){q=null;const m=$("main");document.body.classList.toggle("landing",n=="Home");document.body.classList.remove("open");
m.innerHTML=PUBLIC[n]?PUBLIC[n]():`<h1>${title(n)}</h1><p class="lead">${ABOUT[n]}</p><section class="card">${PAGES[n]()}</section><pre id="out" aria-live="polite"></pre>`;
m.querySelectorAll("input,textarea,select").forEach(e=>e.setAttribute("aria-label",e.placeholder||e.id));
m.querySelectorAll("input:not([type=file])").forEach(e=>e.onkeydown=k=>{if(k.key=="Enter")e.parentElement.querySelector(".go")?.click()});
if(n=="Matrix")grids();if(n=="AI tutor")show(chat.map(x=>(x.role=="user"?"You: ":"MathLab AI: ")+x.text).join("\n\n"));
if(n=="Account"){const b=document.createElement("button");b.textContent="Show password";b.onclick=()=>{const p=$("p");p.type=p.type=="password"?"text":"password";b.textContent=p.type=="password"?"Show password":"Hide password"};$("p").after(b)}
if(n=="Dashboard"||n=="Progress")fill(n);if(n=="History"&&user)run(hist);
document.title=title(n)+" | MathLab AI";document.querySelectorAll("#nav a").forEach(a=>a.toggleAttribute("aria-current",a.dataset.n==n))};
const route=()=>{const h=location.hash.slice(1),n=[...NAV.map(x=>x[0]),"Home"].find(x=>slug(x)==h)||"Home";open_(n)};
$("nav").innerHTML=NAV.map(([n,i])=>`<a href="#${slug(n)}" data-n="${n}"><i>${i}</i>${title(n)}</a>`).join("");
$("tools").innerHTML=NAV.map(x=>`<option value="${title(x[0])}">`).join("");
$("search").onchange=e=>{const v=e.target.value.toLowerCase(),f=v&&NAV.find(x=>title(x[0]).toLowerCase().includes(v));if(f){location.hash=slug(f[0]);e.target.value=""}};
$("tools").setAttribute("data-n",NAV.length);
$("menu").onclick=()=>document.body.classList.toggle(innerWidth>800?"mini":"open");
const flip=()=>{const r=document.documentElement,dark=r.dataset.theme?r.dataset.theme=="dark":window.matchMedia?.("(prefers-color-scheme: dark)").matches;r.dataset.theme=dark?"light":"dark";try{localStorage.theme=r.dataset.theme}catch{}};
try{if(localStorage.theme)document.documentElement.dataset.theme=localStorage.theme}catch{}
$("theme").onclick=flip;
$("main").onclick=e=>{const d=e.target.dataset;if(d.k){const a=$("a");a.value=d.k=="C"?"":d.k=="⌫"?a.value.slice(0,-1):a.value+d.k}if(d.ex)$("a").value=d.ex;if("themeToggle" in d)flip()};
onhashchange=route;route();
db?.auth.onAuthStateChange((ev,s)=>{user=s?.user||null;$("who").textContent=user?user.email.split("@")[0]:"Sign in";if(ev!="TOKEN_REFRESHED"&&/dashboard|progress|settings|history/.test(location.hash))setTimeout(route)});

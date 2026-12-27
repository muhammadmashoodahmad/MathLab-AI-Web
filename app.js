const $=id=>document.getElementById(id), C=window.MATHLAB;
const db=window.supabase&&!C.key.startsWith("PASTE")?supabase.createClient(C.url,C.key):null;
let user=null, q=null, chat=[];
const inp=(id,ph,v="")=>`<input id="${id}" placeholder="${ph}" value="${v}">`;
const area=(id,ph)=>`<textarea id="${id}" rows="3" placeholder="${ph}"></textarea>`;
const btn=(t,f)=>`<button class="go" onclick="run(${f})">${t}</button>`;
const sel=(id,a)=>`<select id="${id}">${a.map(x=>`<option>${x}</option>`).join("")}</select>`;
const show=t=>{$("out").textContent=t};
let busy=false;
async function run(f){if(busy)return;busy=true;const bs=[...document.querySelectorAll(".go")];bs.forEach(b=>b.disabled=true);try{await f()}catch(e){show("Error: "+e.message)}finally{busy=false;bs.forEach(b=>b.disabled=false)}}
async function save(module,input,result){if(!user)return;const{error}=await db.from("history").insert({module,input:input.slice(0,2000),result:String(result).slice(0,8000)});if(error&&$("out"))$("out").textContent+="\n\n(Not saved to history: "+error.message+")"}
function done(m,i,r){show(r);save(m,i,r)}
const calc=()=>{const s=$("a").value.trim();if(!s)throw Error("Type an expression first");const v=math.evaluate(s.replace(/\bln\(/g,"log("));if(v===undefined||typeof v=="function")throw Error("That is not a complete calculation");const t=fmt(v);if(/Infinity|NaN/.test(t))throw Error("Undefined result (for example, division by zero)");done("Calculator",s,t)};
const alg=()=>done("Algebra",$("a").value,solve($("a").value));
const simp=()=>done("Algebra",$("a").value,"Simplified: "+math.simplify($("a").value));
const stat=()=>done("Statistics",$("a").value,Object.entries(stats(nums($("a").value))).map(([k,v])=>`${k}: ${typeof v=="number"?fmt(v):v}`).join("\n"));
function numberTool(){const op=$("op").value,a=int($("a").value),b=()=>int($("b").value),m=()=>{const x=int($("m").value);if(x<1)throw Error("The modulus must be positive");return x};let r;
if(op=="Divisibility"&&b()===0)throw Error("Cannot divide by zero");
if(op=="Prime check")r=a>1&&factors(a).length==2?"Prime":"Not prime";
else if(op=="Prime factorisation")r=primes(a);
else if(op=="a mod b"){const d=b();if(!d)throw Error("Cannot divide by zero");r=`${a} mod ${d} = ${((a%d)+Math.abs(d))%Math.abs(d)} (non-negative remainder)`}
else if(op=="Factors")r=factors(a).join(", ");
else if(op=="GCD and LCM"){const g=gcd(a,b());r=`GCD: ${g}\nLCM: ${g?Math.abs(a/g*b()):0}`}
else if(op=="Divisibility")r=a%b()==0?"Divisible":`Not divisible, remainder ${a%b()}`;
else{let x=BigInt(a),e=BigInt(b()),n=BigInt(m()),o=1n%n;if(e<0n)throw Error("The power cannot be negative");x=(x%n+n)%n;while(e){if(e&1n)o=o*x%n;x=x*x%n;e>>=1n}r=`a^b mod m = ${o}`}
done("Number theory",`${op}: ${a}, ${$("b").value}, ${$("m").value}`,r)}
const grid=id=>{const n=id.toUpperCase(),s=$(id).value.trim();if(!s)throw Error("Enter matrix "+n);const r=s.split("\n").map(nums);if(r.some(x=>x.length!=r[0].length))throw Error("Matrix "+n+": every row needs the same number of values");return math.matrix(r)};
function matrix(){const op=$("op").value,A=grid("a");let r;
if(A.size().length!=2)throw Error("Each row needs the same number of values");
if((op=="A + B"||op=="A − B")&&String(A.size())!=String(grid("b").size()))throw Error("A and B must have the same size");
if(op=="A + B")r=math.add(A,grid("b"));else if(op=="A − B")r=math.subtract(A,grid("b"));else if(op=="A × B")r=math.multiply(A,grid("b"));
else if(op=="Zero matrix (size of A)")r=math.zeros(A.size());
else if(op=="Identity (rows of A)")r=math.identity(A.size()[0]);
else if(op=="Transpose A")r=math.transpose(A);
else{if(A.size()[0]!=A.size()[1])throw Error("A square matrix is required");if(op=="Determinant A")r=math.det(A);else{if(Math.abs(math.det(A))<1e-10)throw Error("Determinant is 0, so there is no inverse");r=math.inv(A)}}
done("Matrix",`${op}\n${$("a").value}\n${$("b").value}`,r.toArray?r.toArray().map(x=>x.map(fmt).join("   ")).join("\n"):fmt(r))}
function newQ(){q=GEN[$("t").value](Number($("l").value[0]));q.topic=$("t").value;q.marked=false;q.shown=false;if($("a"))$("a").value="";$("q").textContent=q[0];show("")}
const score=[0,0];
function mark(ok){if(!q.marked){q.marked=true;score[0]+=ok;score[1]++;save("Practice",`${q.topic}: ${q[0]}`,ok?"correct":"wrong")}}
function check(){if(!q)throw Error("Click New question first");if(!$("a").value.trim())throw Error("Type your answer first");const x=Number(math.evaluate($("a").value)),ok=Math.abs(x-q[1])<0.01;const retry=q.marked;if(!q.shown)mark(ok);show((retry&&ok?"(Retry: only your first attempt is scored.) ":q.shown?"(Solution already viewed: not scored.) ":"")+(ok?"Correct ✔":"Not correct. Try again or view a hint")+`\nSession score (first attempts): ${score[0]}/${score[1]}`)}
const hint=()=>show(q?"Hint: "+q[2]:"Get a question first");
function solution(){if(!q)return;q.shown=true;show(`${q[3]}\nAnswer: ${fmt(q[1])}`)}
function need(){if(!db)throw Error("Add the Publishable Key to config.js");if(!user)throw Error("Please log in from the Account tab first")}
async function ask(){need();const text=$("a").value.trim(),file=$("img").files[0];if(!text&&!file)throw Error("Type a question or add an image");
let image=null;if(file){if(file.size>3e6)throw Error("The image must be smaller than 3 MB");image=await new Promise(res=>{const f=new FileReader();f.onload=()=>res({mime_type:file.type,data:f.result.split(",")[1]});f.readAsDataURL(file)})}
const msg={role:"user",text:text||"Solve the problem in this image."};show("Thinking…");
const{data,error}=await db.functions.invoke("math-ai",{body:{messages:[...chat,msg].slice(-10),image}});
if(error){let d;try{d=(await error.context.json()).error}catch{}throw Error(d||error.message)}
chat.push(msg,{role:"model",text:data.answer});show(chat.map(m=>(m.role=="user"?"You: ":"MathLab AI: ")+m.text).join("\n\n"));$("a").value="";save("AI",msg.text,data.answer)}
const clearChat=()=>{chat=[];show("")};
async function auth(kind){if(!db)need();const c={email:$("e").value,password:$("p").value};const{data,error}=await db.auth[kind]({...c,options:{emailRedirectTo:location.href.split("#")[0]}});if(error)throw /already registered/i.test(error.message)?Error("This email is already registered. Click Log in instead."):error;show(data.session?"You are logged in":"Check your email to confirm your account")}
const signup=()=>auth("signUp"),login=()=>auth("signInWithPassword");
const logout=async()=>{need();await db.auth.signOut();chat=[];open_("Account")};
async function hist(){need();const{data,error}=await db.from("history").select("*").order("created_at",{ascending:false}).limit(200);if(error)throw error;
const p=data.filter(x=>x.module=="Practice"),by={};p.forEach(x=>{const t=x.input.split(":")[0];by[t]??=[0,0];by[t][0]+=x.result=="correct";by[t][1]++});
show("Practice progress (last 200 records)\n"+(Object.entries(by).map(([t,[c,n]])=>`${t}: ${c}/${n} (${Math.round(c/n*100)}%)`).join("\n")||"No attempts yet")+"\n\n"+data.map(x=>`${new Date(x.created_at).toLocaleString()} | ${x.module}\n${x.input}\n→ ${x.result}`).join("\n\n"))}
async function wipe(){need();if($("sure").value!="DELETE")throw Error("Type DELETE in the box");const{error}=await db.from("history").delete().eq("user_id",user.id);if(error)throw error;await hist()}
const PAGES={
Calculator:()=>inp("a","e.g. sqrt(16) + 2^3, sin(30 deg), ln(5), log10(100)")+btn("Calculate","calc")+"<p>Angles are in radians unless you add deg. 15% means 0.15 (200+15% adds 15 percent); write 17 mod 5 for remainders. log and ln are natural logarithms.</p>",
Algebra:()=>inp("a","x^2 - 5x + 6 = 0")+btn("Solve","alg")+btn("Simplify expression","simp"),
Statistics:()=>area("a","4, 8, 15, 16, 23, 42")+btn("Analyse","stat"),
"Number theory":()=>sel("op",["Prime check","Factors","GCD and LCM","Divisibility","Prime factorisation","a mod b","Modular power"])+inp("a","a")+inp("b","b (if needed)")+inp("m","m (modular power)")+btn("Run","numberTool"),
Matrix:()=>sel("op",["A + B","A − B","A × B","Determinant A","Inverse A","Transpose A","Identity (rows of A)","Zero matrix (size of A)"])+area("a","Matrix A: one row per line\n1 2\n3 4")+area("b","Matrix B")+btn("Calculate","matrix"),
Practice:()=>sel("t",Object.keys(GEN))+sel("l",["1 Beginner","2 Intermediate","3 Advanced"])+btn("New question","newQ")+`<p id="q"></p>`+inp("a","Your answer")+btn("Check","check")+btn("Hint","hint")+btn("Show solution","solution"),
"AI tutor":()=>area("a","Ask any maths question")+`<input id="img" type="file" accept="image/png,image/jpeg,image/webp">`+btn("Ask","ask")+btn("New chat","clearChat")+"<p>AI can make mistakes. Please check important answers.</p>",
History:()=>btn("Load history and progress","hist")+inp("sure","Type DELETE to remove all history")+btn("Delete history","wipe"),
Account:()=>inp("e","Email")+`<input id="p" type="password" placeholder="Password (6+ characters)">`+btn("Register","signup")+btn("Log in","login")+btn("Log out","logout")};
const ABOUT={Calculator:"Arithmetic, powers, roots, trigonometry and logarithms.",Algebra:"Solve equations with working shown, or simplify expressions.",Statistics:"Summarise a data set.","Number theory":"Primes, factors, GCD, LCM and modular arithmetic.",Matrix:"Add, multiply, invert and transpose matrices.",Practice:"Choose a topic and level, then test yourself.","AI tutor":"Ask a question in your own words or attach a picture.",History:"Your saved work and practice progress.",Account:"Sign in to use the AI tutor and save your work."};
function open_(n){q=null;$("main").innerHTML=`<h1>${n}</h1><p class="lead">${ABOUT[n]}</p><section class="card">${PAGES[n]()}</section><pre id="out" aria-live="polite"></pre>`;if(n=="AI tutor")show(chat.map(m=>(m.role=="user"?"You: ":"MathLab AI: ")+m.text).join("\n\n"));
$("main").querySelectorAll("input,textarea,select").forEach(e=>e.setAttribute("aria-label",e.placeholder||({op:"Operation",t:"Topic",l:"Level",img:"Problem image"})[e.id]||e.id));
$("main").querySelectorAll("input:not([type=file])").forEach(e=>e.onkeydown=k=>{if(k.key=="Enter")e.parentElement.querySelector(".go").click()});
[...$("nav").children].forEach(b=>b.className=b.textContent==n?"on":"")}
Object.keys(PAGES).forEach(n=>{const b=document.createElement("button");b.textContent=n;b.onclick=()=>open_(n);$("nav").append(b)});
open_("Calculator");
db?.auth.onAuthStateChange((_,s)=>{user=s?.user||null;$("who").textContent=user?user.email:"Not signed in"});

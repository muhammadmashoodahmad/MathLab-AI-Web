// Matrix engine and interface. Exact BigInt arithmetic is used for integer determinant and rank.
const isInt=M=>M.every(r=>r.every(Number.isSafeInteger));
const show2=M=>M.map(r=>r.map(x=>fmt(x)).join("   ")).join("\n");
function echelon(M){const exact=isInt(M),m=M.map(r=>r.map(x=>exact?BigInt(x):x)),R=m.length,C=m[0].length,big=Math.max(...M.flat().map(Math.abs));let rank=0,sign=1,prev=exact?1n:1,prod=1;
for(let c=0;c<C&&rank<R;c++){let p=-1;for(let i=rank;i<R;i++){if(exact?m[i][c]!==0n:Math.abs(m[i][c])>1e-12*big){if(p<0||(!exact&&Math.abs(m[i][c])>Math.abs(m[p][c])))p=i}}if(p<0)continue;if(p!=rank){[m[p],m[rank]]=[m[rank],m[p]];sign=-sign}const v=m[rank][c];
for(let i=rank+1;i<R;i++){const k=m[i][c];m[i]=m[i].map((x,j)=>exact?(x*v-k*m[rank][j])/prev:x-k/v*m[rank][j])}if(exact)prev=v;else prod*=v;rank++}
return{rank,exact,det:R==C?(rank<R?0:exact?String(BigInt(sign)*prev):sign*prod):null}}
const mul=(A,B)=>A.map(r=>B[0].map((_,j)=>r.reduce((t,x,k)=>t+x*B[k][j],0)));
const ident=n=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>+(i==j)));
function matrixOp(op,A,B,k){const size=M=>`${M.length}×${M[0].length}`,square=M=>{if(M.length!=M[0].length)throw Error(`A square matrix is required (this one is ${size(M)})`)};
const done=M=>{if(!M.flat().every(Number.isFinite))throw Error("The result is too large");return show2(M)};
if(op=="add"||op=="sub"){if(size(A)!=size(B))throw Error(`A (${size(A)}) and B (${size(B)}) must have the same size`);const s=op=="add"?1:-1;return done(A.map((r,i)=>r.map((x,j)=>x+s*B[i][j])))+`\n\nEach entry: A[i][j] ${s>0?"+":"−"} B[i][j]`}
if(op=="mul"){if(A[0].length!=B.length)throw Error(`Cannot multiply ${size(A)} by ${size(B)}: columns of the first must equal rows of the second`);const P=mul(A,B);return done(P)+"\n\nSteps (row · column):\n"+P.flatMap((r,i)=>r.map((v,j)=>`[${i+1},${j+1}] = ${A[i].map((x,t)=>`(${fmt(x)})(${fmt(B[t][j])})`).join(" + ")} = ${fmt(v)}`)).join("\n")}
if(op=="equal"){const same=size(A)==size(B)&&A.every((r,i)=>r.every((x,j)=>Math.abs(x-B[i][j])<=1e-9*Math.max(1,Math.abs(x))));return same?"A and B are equal":"A and B are not equal"}
if(op=="dims")return`${size(A)} (${A.length} rows, ${A[0].length} columns)`;
if(op=="transpose")return done(A[0].map((_,j)=>A.map(r=>r[j])))+"\n\nRows become columns.";
if(op=="rank"){const e=echelon(A);return`Rank = ${e.rank} (non-zero rows after row reduction${e.exact?"":", numerical tolerance"})`}
if(op=="zero")return show2(A.map(r=>r.map(()=>0)));
if(op=="scalar"){if(!Number.isFinite(k))throw Error("Enter the scalar k");return done(A.map(r=>r.map(x=>k*x)))+`\n\nEvery entry multiplied by ${fmt(k)}`}
square(A);
if(op=="identity")return show2(ident(A.length));
if(op=="trace")return`Trace = ${A.map((r,i)=>fmt(r[i])).join(" + ")} = ${fmt(A.reduce((t,r,i)=>t+r[i],0))}`;
if(op=="det"){const e=echelon(A),how=A.length==2?`ad − bc = (${fmt(A[0][0])})(${fmt(A[1][1])}) − (${fmt(A[0][1])})(${fmt(A[1][0])})`:"Row reduction to triangular form";return`${how}\nDeterminant = ${typeof e.det=="string"?e.det:fmt(e.det)}${e.exact?" (exact)":" (approximate)"}`}
if(op=="inverse"){const V=inverse(A);return done(V)+"\n\nGauss–Jordan on [A | I]. Checked: A × A⁻¹ ≈ I (tolerance 0.000001)."}
if(op=="power"){if(!Number.isInteger(k)||Math.abs(k)>10)throw Error("The power must be a whole number from -10 to 10");const base=k<0?inverse(A):A;let P=ident(A.length);for(let i=0;i<Math.abs(k);i++)P=mul(P,base);return done(P)+`\n\nPower ${k}${k<0?" (inverse multiplied repeatedly)":""}`}
throw Error("Unknown operation")}
function readMatrix(id){const g=[...document.querySelectorAll(`#grid${id} input`)],n=+$("c"+id).value;const v=g.map((e,i)=>{const s=e.value.trim(),at=`row ${Math.floor(i/n)+1}, column ${i%n+1}`;if(!s)throw Error(`Matrix ${id} has an empty cell (${at})`);const m=s.match(/^([-+]?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?)(?:\/([-+]?\d+\.?\d*))?$/i),x=m?m[1]/(m[2]??1):NaN;if(!Number.isFinite(x)||Math.abs(x)>1e12)throw Error(`Matrix ${id}: invalid value at ${at}`);return x});return Array.from({length:v.length/n},(_,i)=>v.slice(i*n,i*n+n))}
function matrix(op,x){const two=["add","sub","mul","equal"].includes(op)||x=="BA";const A=readMatrix(x=="B"?"B":x=="BA"?"B":"A"),B=two?readMatrix(x=="BA"?"A":"B"):null;const k=$("k").value.trim()?Number($("k").value):NaN;
const label=two?(x=="BA"?"B × A":{add:"A + B",sub:"A − B",mul:"A × B",equal:"A = B?"}[op]):`${op} of ${x}`;const r=matrixOp(op,A,B,k);done("Matrix",`${label}\n${JSON.stringify(A)}${B?" "+JSON.stringify(B):""}`,`${label}\n\n${r}`)}
const ONE=[["transpose","Transpose"],["det","Determinant"],["inverse","Inverse"],["trace","Trace"],["rank","Rank"],["scalar","k × matrix"],["power","Power k"],["identity","Identity"],["zero","Zero"],["dims","Dimensions"]];
const mb=(t,o,x)=>`<button type="button" class="go" onclick="run(()=>matrix('${o}','${x}'))">${t}</button>`;
PAGES.Matrix=()=>`<div class="mpair">${["A","B"].map(x=>`<fieldset><legend>Matrix ${x}</legend><label>Rows <select id="r${x}"></select></label> <label>Columns <select id="c${x}"></select></label><div id="grid${x}" class="grid"></div><button type="button" data-fill="${x}">Example</button> <button type="button" data-clear="${x}">Clear</button></fieldset>`).join("")}</div><p>Up to 6×6. Fractions such as 1/2 are allowed.</p><h2>A and B</h2><div class="ops">${mb("A + B","add","")}${mb("A − B","sub","")}${mb("A × B","mul","")}${mb("B × A","mul","BA")}${mb("A = B?","equal","")}</div><label>Scalar or power k <input id="k" inputmode="decimal" value="2"></label>${["A","B"].map(x=>`<h2>Matrix ${x} only</h2><div class="ops">${ONE.map(([o,t])=>mb(t+" "+x,o,x)).join("")}</div>`).join("")}`;
function grids(){["A","B"].forEach(x=>{const r=$("r"+x),c=$("c"+x),g=$("grid"+x);r.innerHTML=c.innerHTML=[1,2,3,4,5,6].map(i=>`<option>${i}</option>`).join("");r.value=c.value=2;
const draw=()=>{const old=[...g.children].map(e=>[e.dataset.p,e.value]),keep=Object.fromEntries(old);g.style.gridTemplateColumns=`repeat(${c.value},minmax(2.6rem,4.5rem))`;g.innerHTML="";for(let i=0;i<r.value;i++)for(let j=0;j<c.value;j++){const e=document.createElement("input");e.dataset.p=i+","+j;e.value=keep[i+","+j]??"";e.setAttribute("aria-label",`Matrix ${x} row ${i+1} column ${j+1}`);g.append(e)}};r.onchange=c.onchange=draw;draw();
document.querySelector(`[data-fill="${x}"]`).onclick=()=>[...g.children].forEach((e,i)=>e.value=(x=="A"?i:i+4)%9+1);document.querySelector(`[data-clear="${x}"]`).onclick=()=>[...g.children].forEach(e=>e.value="")})}
if(typeof module!="undefined")module.exports={matrixOp,echelon};

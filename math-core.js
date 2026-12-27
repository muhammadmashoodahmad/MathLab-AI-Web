// Pure maths functions (requires mathjs)
const fmt = v => math.format(v, { precision: 12 });
function nums(s){const a=s.trim().split(/[\s,]+/).map(Number);if(!s.trim()||a.some(x=>!Number.isFinite(x)))throw Error("Enter numbers separated by commas or spaces");return a}
function int(s){if(!String(s).trim())throw Error("Fill in the required number");const n=Number(s);if(!Number.isSafeInteger(n))throw Error("Enter a whole number");return n}
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
function factors(n){n=Math.abs(n);if(!n||n>1e12)throw Error("Enter a number from 1 to 10^12");const a=[],b=[];for(let i=1;i*i<=n;i++)if(n%i==0){a.push(i);if(i*i!=n)b.unshift(n/i)}return a.concat(b)}
function stats(a){if(a.some(x=>Math.abs(x)>1e150))throw Error("Values beyond ±1e150 are not supported");const s=[...a].sort((x,y)=>x-y),n=s.length,sum=s.reduce((x,y)=>x+y,0),mean=sum/n,f={};s.forEach(x=>f[x]=(f[x]||0)+1);
const top=Math.max(...Object.values(f)),ss=s.reduce((t,x)=>t+(x-mean)**2,0),med=a=>(a[(a.length-1)>>1]+a[a.length>>1])/2;
const q1=n>1?med(s.slice(0,n>>1)):s[0],q3=n>1?med(s.slice(Math.ceil(n/2))):s[0],iqr=q3-q1;
return {Sorted:s.join(", "),Frequency:Object.keys(f).sort((a,b)=>a-b).map(k=>`${k}×${f[k]}`).join(", "),IQR:iqr,Outliers:s.filter(x=>x<q1-1.5*iqr||x>q3+1.5*iqr).join(", ")||"none (1.5×IQR rule)",Count:n,Sum:sum,Mean:mean,Median:med(s),Mode:top>1?Object.keys(f).filter(k=>f[k]==top).join(", "):"none",Min:s[0],Max:s[n-1],Range:s[n-1]-s[0],
"Q1":n>1?med(s.slice(0,n>>1)):s[0],"Q3":n>1?med(s.slice(Math.ceil(n/2))):s[0],"Population variance":ss/n,"Population SD":Math.sqrt(ss/n),
"Sample variance":n>1?ss/(n-1):"needs 2+ values","Sample SD":n>1?Math.sqrt(ss/(n-1)):"needs 2+ values"}}
const near=x=>Math.abs(x)<1e-9, val=(c,x)=>c.reduceRight((t,k)=>t*x+k,0);
function poly(e){const r=math.rationalize(e,{},true);if(r.variables.length>1)throw Error("Use one variable, or separate the equations of a system with ;");const c=r.coefficients.length?r.coefficients.map(Number):[Number(math.evaluate(e))];while(c.length&&near(c[c.length-1]))c.pop();return{c,v:r.variables[0]||"x"}}
function roots(c){const exact=[],approx=[],cx=[];let p=[...c];
const div=r=>{const d=p.length-1,o=Array(d);let t=p[d];for(let i=d-1;i>=0;i--){o[i]=t;t=p[i]+t*r}p=o};
if(p.every(Number.isInteger)){let again=true;while(again&&p.length>2){again=false;const f=n=>{n=Math.abs(n);const a=[];for(let i=1;i<=Math.min(n,10000);i++)if(n%i==0)a.push(i);return a};
for(const n of p[0]?f(p[0]):[0]){for(const d of f(p[p.length-1])){for(const r of[n/d,-n/d]){if(Math.abs(val(p,r))<1e-8){exact.push(r);div(r);again=true;break}}if(again)break}if(again)break}}}
const d=p.length-1;
if(d==1)exact.push(-p[0]/p[1]);
else if(d==2){const[C,B,A]=p,D=B*B-4*A*C,re=-B/(2*A),h=Math.sqrt(Math.abs(D))/(2*Math.abs(A));if(D>=0)(Number.isInteger(Math.sqrt(D))?exact:approx).push(re+h,re-h);else cx.push(`${fmt(re)} + ${fmt(h)}i`,`${fmt(re)} − ${fmt(h)}i`)}
else if(d>2){let z=Array.from({length:d},(_,i)=>math.pow(math.complex(.4,.9),i)),step=1;
for(let k=0;k<1000&&step>1e-12;k++){step=0;z=z.map((x,i)=>{let v=math.complex(0,0),den=math.complex(p[d],0);for(let j=d;j>=0;j--)v=math.add(math.multiply(v,x),p[j]);z.forEach((y,j)=>{if(i!=j)den=math.multiply(den,math.subtract(x,y))});const s=math.divide(v,den);step=Math.max(step,math.abs(s));return math.subtract(x,s)})}
if(step>1e-6)throw Error("The numerical method did not converge, so no roots are shown");z.forEach(x=>Math.abs(x.im)<1e-6?approx.push(x.re):cx.push(math.format(x,{precision:6})))}
return{exact,approx,cx}}
function system(eqs){const sides=eqs.map(e=>{const p=e.split("=");if(p.length!=2)throw Error("Each equation needs one = sign");return math.compile(`(${p[0]})-(${p[1]})`)});
const vars=[...new Set(eqs.flatMap(e=>e.split("=").flatMap(p=>math.parse(p.trim()||"0").filter((x,path,par)=>x.isSymbolNode&&!["pi","e"].includes(x.name)&&!(par&&par.isFunctionNode&&path=="fn")).map(x=>x.name))))].sort(),at=(f,a)=>f.evaluate(Object.fromEntries(vars.map((v,i)=>[v,a[i]])));
const zero=vars.map(()=>0),m=sides.map(f=>{const k=at(f,zero),row=vars.map((_,i)=>at(f,zero.map((_,j)=>+(i==j)))-k);const t=vars.map((_,i)=>i+2.5);if(!near(at(f,t)-k-row.reduce((s,x,i)=>s+x*t[i],0)))throw Error("Only linear systems are supported");return[...row,-k]});
let r=0;const n=vars.length;for(let col=0;col<n&&r<m.length;col++){let p=r;for(let i=r+1;i<m.length;i++)if(Math.abs(m[i][col])>Math.abs(m[p][col]))p=i;if(near(m[p][col]))continue;[m[r],m[p]]=[m[p],m[r]];const d=m[r][col];m[r]=m[r].map(x=>x/d);m.forEach((row,i)=>{if(i!=r){const k=row[col];m[i]=row.map((x,j)=>x-k*m[r][j])}});r++}
if(m.slice(r).some(x=>!near(x[n])))return"No solution (the equations contradict each other)";if(r<n)return"Infinitely many solutions";return"Gauss–Jordan elimination:\n"+vars.map((v,i)=>`${v} = ${fmt(m[i][n])}`).join("\n")}
function inequality(l,op,r){const{c,v}=poly(`(${l})-(${r})`),test=x=>{const y=val(c,x);return op=="<"?y<0:op==">"?y>0:op=="<="?y<=1e-9:y>=-1e-9};
if(c.length<2)return test(0)?"True for all real values":"No solution";const z=roots(c),k=[...new Set([...z.exact,...z.approx].map(x=>+x.toPrecision(10)))].sort((a,b)=>a-b),e=[-Infinity,...k,Infinity],out=[];
for(let i=0;i<=k.length;i++){const m=!k.length?0:i==0?k[0]-1:i==k.length?k[i-1]+1:(e[i]+e[i+1])/2;if(test(m))out.push(`(${fmt(e[i])}, ${fmt(e[i+1])})`)}
const inc=op.length==2;return`Critical points: ${k.map(fmt).join(", ")||"none"}\nSolution intervals for ${v}: ${out.join(" ∪ ")||"none"}${inc&&k.length?`\nEndpoints included; the points ${k.map(fmt).join(", ")} also satisfy it.`:""}`}
function solve(eq){if(!eq.trim())throw Error("Type an equation first");if(/[a-z]{2,}\(/i.test(eq))throw Error("Only polynomial and linear equations are supported. Try the AI tutor for this one.");
if(/\/\s*(\([^)]*[a-z]|[\d.]*[a-z])/i.test(eq))throw Error("Rational equations (variable in a denominator) are not supported. Try the AI tutor.");
const parts=eq.split(/[;\n]/).filter(x=>x.trim());if(parts.length>1)return system(parts);
const iq=eq.match(/^(.+?)(<=|>=|<|>)(.+)$/);if(iq)return inequality(iq[1],iq[2],iq[3]);
const p=eq.split("=");if(p.length>2)throw Error("Use only one = sign");const{c,v}=poly(`(${p[0]})-(${p[1]||0})`),d=c.length-1;
if(d<0)return"Infinitely many solutions: both sides are identical";if(d==0)return"No solution: the variable cancels and the statement is false";
const z=roots(c);let out=`Standard form: coefficients of powers 0 to ${d}: ${c.map(fmt).join(", ")}\n`;
if(d==1)out+=`${fmt(c[1])}${v} = ${fmt(-c[0])}\n`;if(d==2)out+=`Discriminant b² − 4ac = ${fmt(c[1]**2-4*c[0]*c[2])}\n`;
if(z.exact.length)out+=`Roots${d>1?" (by factor theorem / quadratic formula)":""}:\n${z.exact.map(x=>`${v} = ${fmt(x)}   check: f(${fmt(x)}) = ${fmt(Math.abs(val(c,x))<1e-8?0:val(c,x))}`).join("\n")}\n`;
if(d>1&&z.exact.length==d)out+=`Factorised: ${fmt(c[d])}·${z.exact.map(x=>`(${v} ${x<0?"+":"−"} ${fmt(Math.abs(x))})`).join("")}\n`;
if(z.approx.length)out+=`Approximate roots:\n${z.approx.map(x=>`${v} ≈ ${math.format(x,{precision:7})}   check: f(x) ≈ ${math.format(val(c,x),{precision:2})}`).join("\n")}\n`;
if(z.cx.length)out+=`Complex roots:\n${z.cx.join("\n")}`;return out.trim()}
function primes(n){let x=Math.abs(n);if(x<2||x>1e12)throw Error("Use an integer with size 2 to 10^12");const f=[];for(let p=2;p*p<=x;p++)while(x%p==0){f.push(p);x/=p}if(x>1)f.push(x);return`${n<0?"-1 × ":""}${f.join(" × ")}`}
function integrate(f,a,b){const g=math.compile(f),simpson=N=>{const h=(b-a)/N;let s=0;for(let i=0;i<=N;i++){const y=g.evaluate({x:a+i*h});if(typeof y!="number"||!Number.isFinite(y))throw Error("The function is not finite on this interval");s+=y*(i==0||i==N?1:i%2?4:2)}return s*h/3},u=simpson(2000),v=simpson(4000),error=Math.abs(v-u)/15;
if(error>1e-6*(1+Math.abs(v)))throw Error("The numerical integral did not converge (possible singularity or jump)");return{value:v,error}}
function derivativeSteps(f){const out=[],hasX=n=>n.filter(x=>x.isSymbolNode&&x.name=="x").length>0;const walk=n=>{if(!hasX(n)||n.isSymbolNode)return;if(n.isParenthesisNode)return walk(n.content);const a=n.args||[];a.forEach(walk);let rule="Differentiate";
if(n.isFunctionNode)rule=a[0].isSymbolNode?`Standard derivative of ${n.fn.name}`:`Chain rule with ${n.fn.name}`;else if(n.op=="+"||n.op=="-")rule="Sum / difference rule";else if(n.op=="*")rule=a.every(hasX)?"Product rule (u'v + uv')":"Constant multiple rule";else if(n.op=="/")rule=hasX(a[1])?"Quotient rule (u'v − uv') / v²":"Constant multiple rule";else if(n.op=="^")rule=hasX(a[1])?"Exponential rule":a[0].isSymbolNode?"Power rule":"Power rule with chain rule";
out.push(`${out.length+1}. ${rule}: d/dx [${n}] = ${math.derivative(n,"x")}`)};walk(math.parse(f));return out.join("\n")}
function inverse(A){const n=A.length,m=A.map((r,i)=>[...r,...r.map((_,j)=>+(i==j))]),scale=A.map(r=>Math.max(...r.map(Math.abs))),bad=()=>{throw Error("The matrix is singular or too close to singular to invert reliably")};if(scale.some(s=>!s))bad();
for(let c=0;c<n;c++){let p=c;for(let i=c+1;i<n;i++)if(Math.abs(m[i][c])/scale[i]>Math.abs(m[p][c])/scale[p])p=i;if(Math.abs(m[p][c])/scale[p]<1e-13)bad();[m[c],m[p]]=[m[p],m[c]];[scale[c],scale[p]]=[scale[p],scale[c]];const d=m[c][c];m[c]=m[c].map(x=>x/d);for(let i=0;i<n;i++)if(i!=c){const k=m[i][c];m[i]=m[i].map((x,j)=>x-k*m[c][j])}}
const inv=m.map(r=>r.slice(n));for(let i=0;i<n;i++)for(let j=0;j<n;j++){const v=A[i].reduce((t,x,k)=>t+x*inv[k][j],0);if(!(Math.abs(v-(i==j))<1e-6))bad()}return inv}
function limit(f,a){const g=math.compile(f),side=s=>[1e-3,1e-5,1e-7].map(h=>g.evaluate({x:a+s*h})),l=side(-1),r=side(1),ok=t=>Number.isFinite(t[2])&&Math.abs(t[2]-t[1])<1e-3*(1+Math.abs(t[2]));if(!ok(l)||!ok(r)||Math.abs(l[2]-r[2])>1e-3*(1+Math.abs(r[2])))return"No finite two-sided limit found (numerical estimate)";const L=(l[2]+r[2])/2;let at;try{at=g.evaluate({x:a})}catch{}return`Limit ≈ ${math.format(L,{precision:5})} (numerical estimate)\n${Number.isFinite(at)&&Math.abs(at-L)<1e-3?"f is continuous at this point (numerical check)":"f is not continuous at this point"}`}
function antiderivative(f){const{c,v}=poly(f);return c.map((k,i)=>k?`(${math.format(math.fraction(k,i+1))})*${v}^${i+1}`:"").filter(Boolean).join(" + ")+" + C"}
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
// each generator returns [question, answer, hint, solution]
const GEN={
Arithmetic:L=>{const a=R(2,12*L),b=R(2,12*L),c=R(2,9);if(R(0,1))return[`${a*c} ÷ ${c} − ${b}`,a-b,"Divide first",`${a*c} ÷ ${c} = ${a}; ${a} − ${b} = ${a-b}`];return L==1?[`${a} + ${b} × ${c}`,a+b*c,"Multiply first",`${b}×${c}=${b*c}, then add ${a} = ${a+b*c}`]:L==2?[`${c*10}% of ${a*10}`,c*a,"Percent means divided by 100",`${c*10}/100 × ${a*10} = ${c*a}`]:[`Sum of 1 to ${a*5}`,a*5*(a*5+1)/2,"n(n+1)/2",`${a*5}×${a*5+1}/2 = ${a*5*(a*5+1)/2}`]},
Algebra:L=>{if(R(0,1)){const x=R(2,4*L),y=R(1,x-1);return[`x + y = ${x+y} and x − y = ${x-y}. Find ${L==1?"x":L==2?"y":"x·y"}`,L==1?x:L==2?y:x*y,"Add the two equations",`2x = ${2*x}, so x = ${x}; y = ${x+y} − ${x} = ${y}`]}const x=R(1,6*L),a=R(2,9),b=R(1,20),y=R(1,9);return L<3?[`Solve: ${a}x + ${b} = ${a*x+b}${L==2?"  (find x²)":""}`,L==2?x*x:x,"Move the constant to the other side",`${a}x = ${a*x}, x = ${x}${L==2?`, x² = ${x*x}`:""}`]:[`Larger root of x² − ${x+y}x + ${x*y} = 0`,Math.max(x,y),"Factorise",`(x−${x})(x−${y})=0`]},
"Number theory":L=>{const g=R(2,5*L),a=g*R(2,9),b=g*R(2,9),h=gcd(a,b);return L==1?[`GCD(${a}, ${b})`,h,"Euclidean algorithm",`GCD = ${h}`]:L==2?[`LCM(${a}, ${b})`,a*b/h,"a×b/GCD",`${a}×${b}/${h} = ${a*b/h}`]:[`${a}³ mod ${g+5}`,a**3%(g+5),"Reduce the base first",`${a} mod ${g+5} = ${a%(g+5)}; cube mod = ${a**3%(g+5)}`]},
Statistics:L=>{const a=Array.from({length:3+2*L},()=>R(1,15*L)),s=stats(a),k=["Mean","Median","Range"][R(0,2)];return[`${k} of ${a.join(", ")} (2 decimals)`,s[k],k=="Median"?"Sort the values first":k=="Mean"?"Sum ÷ count":"Max − min",`Sorted: ${[...a].sort((x,y)=>x-y).join(", ")}; ${k} = ${fmt(s[k])}`]},
Geometry:L=>{if(R(0,1)){const r=R(2,5*L),h=R(2,9);return L==1?[`Triangle area, base ${2*r}, height ${h}`,r*h,"½ × base × height",`½×${2*r}×${h} = ${r*h}`]:L==2?[`Circle area, radius ${r} (2 decimals)`,Math.PI*r*r,"πr²",`π×${r*r} = ${fmt(Math.PI*r*r)}`]:[`Sphere volume, radius ${r} (2 decimals)`,4/3*Math.PI*r**3,"4/3 πr³",`4/3×π×${r**3} = ${fmt(4/3*Math.PI*r**3)}`]}const a=R(2,6*L),b=R(2,6*L);return L==1?[`Rectangle area, sides ${a} and ${b}`,a*b,"length × width",`${a}×${b}=${a*b}`]:L==2?[`Hypotenuse, legs ${3*a} and ${4*a}`,5*a,"Pythagoras",`√(${9*a*a}+${16*a*a}) = ${5*a}`]:[`Cylinder volume r=${a}, h=${b} (2 decimals)`,Math.PI*a*a*b,"πr²h",`π×${a*a}×${b} = ${fmt(Math.PI*a*a*b)}`]},
Calculus:L=>{const a=R(2,5*L),n=R(2,L+1),x=R(1,3);return L<3?[`f(x)=${a}x^${n}. f'(${x}) = ?`,a*n*x**(n-1),"Power rule",`f'(x)=${a*n}x^${n-1} = ${a*n*x**(n-1)}`]:[`∫ from 0 to ${x} of ${a*(n+1)}x^${n} dx`,a*x**(n+1),"Integrate, then apply the limits",`${a}x^${n+1} at ${x} = ${a*x**(n+1)}`]},
Trigonometry:L=>{if(L==3){const t=[0,30,60,90][R(0,3)],u=[0,45,60,90][R(0,3)],k=R(2,9),m=R(2,9),D=Math.PI/180,v=k*Math.sin(t*D)+m*Math.cos(u*D);return[`${k}·sin(${t}°) + ${m}·cos(${u}°) (2 decimals)`,v,"Find each special angle value first",`${fmt(k*Math.sin(t*D))} + ${fmt(m*Math.cos(u*D))} = ${fmt(v)}`]}const t=[0,30,45,60,90][R(0,4)],k=R(1,5*L),f=L==2?"cos":"sin",v=k*Math[f](t*Math.PI/180);return[`${k}·${f}(${t}°) (2 decimals)`,v,"Special angles table",`${k}×${fmt(v/k)} = ${fmt(v)}`]},
Matrices:L=>{if(L==3){const a=Array.from({length:3},()=>R(1,6)),b=R(1,6),c=R(1,6);return[`Determinant of the upper triangular matrix [[${a[0]},${b},${c}],[0,${a[1]},${b}],[0,0,${a[2]}]]`,a[0]*a[1]*a[2],"Triangular determinant",`Multiply the diagonal: ${a.join("×")} = ${a[0]*a[1]*a[2]}`]}const[a,b,c,d]=[0,0,0,0].map(()=>R(1,4*L));return[`Determinant of [[${a},${b}],[${c},${d}]]`,a*d-b*c,"ad − bc",`${a*d} − ${b*c} = ${a*d-b*c}`]}
};
if(typeof module!="undefined")module.exports={inverse,derivativeSteps,primes,integrate,limit,antiderivative,solve,stats,factors,gcd,GEN};

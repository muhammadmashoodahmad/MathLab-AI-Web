// Pure maths functions (requires mathjs)
const fmt = v => math.format(v, { precision: 12 });
function nums(s){const a=s.trim().split(/[\s,]+/).map(Number);if(!s.trim()||a.some(x=>!Number.isFinite(x)))throw Error("Enter numbers separated by commas or spaces");return a}
function int(s){if(!String(s).trim())throw Error("Fill in the required number");const n=Number(s);if(!Number.isSafeInteger(n))throw Error("Enter a whole number");return n}
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
function factors(n){n=Math.abs(n);if(!n||n>1e12)throw Error("Enter a number from 1 to 10^12");const a=[],b=[];for(let i=1;i*i<=n;i++)if(n%i==0){a.push(i);if(i*i!=n)b.unshift(n/i)}return a.concat(b)}
function stats(a){const s=[...a].sort((x,y)=>x-y),n=s.length,sum=s.reduce((x,y)=>x+y,0),mean=sum/n,f={};s.forEach(x=>f[x]=(f[x]||0)+1);
const top=Math.max(...Object.values(f)),ss=s.reduce((t,x)=>t+(x-mean)**2,0),med=a=>(a[(a.length-1)>>1]+a[a.length>>1])/2;
return {Count:n,Sum:sum,Mean:mean,Median:med(s),Mode:top>1?Object.keys(f).filter(k=>f[k]==top).join(", "):"none",Min:s[0],Max:s[n-1],Range:s[n-1]-s[0],
"Q1":n>1?med(s.slice(0,n>>1)):s[0],"Q3":n>1?med(s.slice(Math.ceil(n/2))):s[0],"Population variance":ss/n,"Population SD":Math.sqrt(ss/n),
"Sample variance":n>1?ss/(n-1):"needs 2+ values","Sample SD":n>1?Math.sqrt(ss/(n-1)):"needs 2+ values"}}
function solve(eq){if(!eq.trim())throw Error("Type an equation first");if(/[a-z]{2,}\(/i.test(eq))throw Error("Only polynomial equations are supported. Try the AI tutor for this one.");const p=eq.split("=");if(p.length>2)throw Error("Use only one = sign");
const r=math.rationalize(`(${p[0]})-(${p[1]||0})`,{},true);if(r.variables.length!=1)throw Error("Enter an equation with one variable, for example x^2-5x+6=0");
const c=r.coefficients.map(Number),v=r.variables[0];while(c.length&&Math.abs(c[c.length-1])<1e-12)c.pop();const d=c.length-1;
if(d<1)throw Error("The variable cancels out: there is no solution, or every value is a solution");
let out=`Standard form (powers 0 to ${d}) coefficients: ${c.map(fmt).join(", ")}\n`;
if(d==1)return out+`${fmt(c[1])}${v} = ${fmt(-c[0])}\n${v} = ${fmt(-c[0]/c[1])}`;
if(d==2){const[C,B,A]=c,D=B*B-4*A*C,re=-B/(2*A),q=Math.sqrt(Math.abs(D))/(2*A);
out+=`a=${fmt(A)}, b=${fmt(B)}, c=${fmt(C)}\nD = b² − 4ac = ${fmt(D)}\n${v} = (−b ± √D) / 2a\n`;
return out+(D>=0?`${v}₁ = ${fmt(re+q)}\n${v}₂ = ${fmt(re-q)}`:`Complex roots: ${fmt(re)} ± ${fmt(Math.abs(q))}i`)}
let z=c.slice(1).map((_,i)=>math.pow(math.complex(.4,.9),i));
for(let k=0;k<500;k++)z=z.map((x,i)=>{let val=math.complex(0,0),den=math.complex(c[d],0);for(let j=d;j>=0;j--)val=math.add(math.multiply(val,x),c[j]);z.forEach((y,j)=>{if(i!=j)den=math.multiply(den,math.subtract(x,y))});return math.subtract(x,math.divide(val,den))});
return out+"Numerical method (Durand–Kerner), approximate roots:\n"+z.map(x=>math.format(Math.abs(x.im)<1e-7?x.re:x,{precision:7})).join("\n")}
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
// each generator returns [question, answer, hint, solution]
const GEN={
Arithmetic:L=>{const a=R(2,12*L),b=R(2,12*L),c=R(2,9);if(R(0,1))return[`${a*c} ÷ ${c} − ${b}`,a-b,"Divide first",`${a*c} ÷ ${c} = ${a}; ${a} − ${b} = ${a-b}`];return L==1?[`${a} + ${b} × ${c}`,a+b*c,"Multiply first",`${b}×${c}=${b*c}, then add ${a} = ${a+b*c}`]:L==2?[`${c*10}% of ${a*10}`,c*a,"Percent means divided by 100",`${c*10}/100 × ${a*10} = ${c*a}`]:[`Sum of 1 to ${a*5}`,a*5*(a*5+1)/2,"n(n+1)/2",`${a*5}×${a*5+1}/2 = ${a*5*(a*5+1)/2}`]},
Algebra:L=>{const x=R(1,6*L),a=R(2,9),b=R(1,20),y=R(1,9);return L<3?[`Solve: ${a}x + ${b} = ${a*x+b}${L==2?"  (find x²)":""}`,L==2?x*x:x,"Move the constant to the other side",`${a}x = ${a*x}, x = ${x}${L==2?`, x² = ${x*x}`:""}`]:[`Larger root of x² − ${x+y}x + ${x*y} = 0`,Math.max(x,y),"Factorise",`(x−${x})(x−${y})=0`]},
"Number theory":L=>{const g=R(2,5*L),a=g*R(2,9),b=g*R(2,9),h=gcd(a,b);return L==1?[`GCD(${a}, ${b})`,h,"Euclidean algorithm",`GCD = ${h}`]:L==2?[`LCM(${a}, ${b})`,a*b/h,"a×b/GCD",`${a}×${b}/${h} = ${a*b/h}`]:[`${a}³ mod ${g+5}`,a**3%(g+5),"Reduce the base first",`${a} mod ${g+5} = ${a%(g+5)}; cube mod = ${a**3%(g+5)}`]},
Statistics:L=>{const a=Array.from({length:3+2*L},()=>R(1,15*L)),s=stats(a),k=["Mean","Median","Range"][R(0,2)];return[`${k} of ${a.join(", ")} (2 decimals)`,s[k],k=="Median"?"Sort the values first":k=="Mean"?"Sum ÷ count":"Max − min",`Sorted: ${[...a].sort((x,y)=>x-y).join(", ")}; ${k} = ${fmt(s[k])}`]},
Geometry:L=>{const a=R(2,6*L),b=R(2,6*L);return L==1?[`Rectangle area, sides ${a} and ${b}`,a*b,"length × width",`${a}×${b}=${a*b}`]:L==2?[`Hypotenuse, legs ${3*a} and ${4*a}`,5*a,"Pythagoras",`√(${9*a*a}+${16*a*a}) = ${5*a}`]:[`Cylinder volume r=${a}, h=${b} (2 decimals)`,Math.PI*a*a*b,"πr²h",`π×${a*a}×${b} = ${fmt(Math.PI*a*a*b)}`]},
Calculus:L=>{const a=R(2,5*L),n=R(2,L+1),x=R(1,3);return L<3?[`f(x)=${a}x^${n}. f'(${x}) = ?`,a*n*x**(n-1),"Power rule",`f'(x)=${a*n}x^${n-1} = ${a*n*x**(n-1)}`]:[`∫ from 0 to ${x} of ${a*(n+1)}x^${n} dx`,a*x**(n+1),"Integrate, then apply the limits",`${a}x^${n+1} at ${x} = ${a*x**(n+1)}`]},
Trigonometry:L=>{if(L==3){const t=[0,30,60,90][R(0,3)],u=[0,45,60,90][R(0,3)],k=R(2,9),m=R(2,9),D=Math.PI/180,v=k*Math.sin(t*D)+m*Math.cos(u*D);return[`${k}·sin(${t}°) + ${m}·cos(${u}°) (2 decimals)`,v,"Find each special angle value first",`${fmt(k*Math.sin(t*D))} + ${fmt(m*Math.cos(u*D))} = ${fmt(v)}`]}const t=[0,30,45,60,90][R(0,4)],k=R(1,5*L),f=L==2?"cos":"sin",v=k*Math[f](t*Math.PI/180);return[`${k}·${f}(${t}°) (2 decimals)`,v,"Special angles table",`${k}×${fmt(v/k)} = ${fmt(v)}`]},
Matrices:L=>{const[a,b,c,d]=[0,0,0,0].map(()=>R(1,4*L));return[`Determinant of [[${a},${b}],[${c},${d}]]`,a*d-b*c,"ad − bc",`${a*d} − ${b*c} = ${a*d-b*c}`]}
};
if(typeof module!="undefined")module.exports={solve,stats,factors,gcd,GEN};

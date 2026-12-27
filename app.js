(() => {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const pages = ["dashboard","calculator","algebra","statistics","number","matrix","tutor","practice","history"];
  const titles = {dashboard:"Dashboard",calculator:"Scientific Calculator",algebra:"Algebra Solver",statistics:"Statistics & Data Analysis",number:"Number Theory Toolkit",matrix:"Matrix Calculator",tutor:"Math Assistant",practice:"Practice & Learning",history:"Calculation History"};
  let calcExpression = "";
  let score = 0;
  let currentQuestion = null;
  let toastTimer;

  function toast(message){const el=$("toast");el.textContent=message;el.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove("show"),2200);}
  function navigate(page){
    if(!pages.includes(page)) return;
    document.querySelectorAll(".page").forEach(p=>p.classList.toggle("active",p.id===`page-${page}`));
    document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.page===page));
    $("topTitle").textContent=titles[page];$("sidebar").classList.remove("open");
    if(page==="history") renderHistory();
    window.scrollTo({top:0,behavior:"smooth"});
  }
  document.addEventListener("click",e=>{
    const go=e.target.closest("[data-go]");if(go)navigate(go.dataset.go);
    const nav=e.target.closest("[data-page]");if(nav)navigate(nav.dataset.page);
  });
  $("menuBtn").addEventListener("click",()=>$("sidebar").classList.toggle("open"));

  function saveHistory(expression,result){
    let history=JSON.parse(localStorage.getItem("mathlabHistory")||"[]");
    history.unshift({expression:String(expression),result:String(result),time:new Date().toLocaleString()});
    localStorage.setItem("mathlabHistory",JSON.stringify(history.slice(0,80)));
  }
  function renderHistory(){
    const history=JSON.parse(localStorage.getItem("mathlabHistory")||"[]");
    $("historyList").innerHTML=history.length?history.map(item=>`<div class="history-item"><div><b>${escapeHtml(item.expression)}</b><small>${escapeHtml(item.time)}</small></div><div class="history-value">${escapeHtml(item.result)}</div></div>`).join(""):'<p class="muted">No calculations yet. Use a tool to create your first history item.</p>';
  }
  function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
  $("clearHistory").addEventListener("click",()=>{localStorage.removeItem("mathlabHistory");renderHistory();toast("History cleared.");});

  function factorial(n){if(!Number.isInteger(n)||n<0||n>170)throw Error("Factorial requires a whole number from 0 to 170.");let r=1;for(let i=2;i<=n;i++)r*=i;return r;}
  function safeEval(expr){
    let s=expr.replace(/\s/g,"").replace(/\^/g,"**");
    if(!/^[0-9+\-*/().%*]+$/.test(s))throw Error("Invalid expression.");
    if(/\/\s*0(?![0-9.])/.test(s))throw Error("Cannot divide by zero.");
    const result=Function('"use strict";return ('+s+')')();
    if(!Number.isFinite(result))throw Error("Result is not finite.");
    return result;
  }
  function format(n){return Number.isInteger(n)?String(n):Number(n.toFixed(8)).toString();}
  function calcInsert(value){calcExpression+=value;$("calcExpression").textContent=calcExpression;$("calcResult").textContent=calcExpression||"0";}
  $("calcKeys").addEventListener("click",e=>{
    const btn=e.target.closest("button[data-key]");if(!btn)return;const k=btn.dataset.key;
    try{
      if(k==="clear"){calcExpression="";$("calcExpression").textContent="Ready for calculation";$("calcResult").textContent="0";return;}
      if(k==="back"){calcExpression=calcExpression.slice(0,-1);$("calcExpression").textContent=calcExpression||"Ready for calculation";$("calcResult").textContent=calcExpression||"0";return;}
      if(k==="equals"){
        if(!calcExpression)return;const result=safeEval(calcExpression);$("calcExpression").textContent=calcExpression+" =";$("calcResult").textContent=format(result);saveHistory(calcExpression,format(result));calcExpression=String(result);return;
      }
      if(["sqrt","sin","cos","tan","log","factorial","pi"].includes(k)){
        if(k==="pi"){calcInsert(String(Math.PI));return;}
        const val=Number(calcExpression);if(!calcExpression||!Number.isFinite(val))throw Error("Enter a valid number first.");
        let result;
        if(k==="sqrt"){if(val<0)throw Error("Square root of a negative number is not real.");result=Math.sqrt(val);}
        if(k==="sin")result=Math.sin(val*Math.PI/180);
        if(k==="cos")result=Math.cos(val*Math.PI/180);
        if(k==="tan")result=Math.tan(val*Math.PI/180);
        if(k==="log"){if(val<=0)throw Error("Logarithm requires a positive number.");result=Math.log10(val);}
        if(k==="factorial")result=factorial(val);
        $("calcExpression").textContent=k+"("+format(val)+")";$("calcResult").textContent=format(result);saveHistory(k+"("+format(val)+")",format(result));calcExpression=format(result);return;
      }
      calcInsert(k);
    }catch(err){toast(err.message);}
  });

  $("solveLinear").addEventListener("click",()=>{
    const a=Number($("linearA").value),b=Number($("linearB").value);
    if(!Number.isFinite(a)||!Number.isFinite(b)){ $("linearResult").textContent="Enter valid coefficients.";return;}
    if(a===0){$("linearResult").innerHTML=b===0?"Every real number is a solution.":"No solution because the equation becomes a non-zero constant.";return;}
    const x=-b/a;$("linearResult").innerHTML=`<strong>Solution: x = ${format(x)}</strong><br>ax + b = 0<br>${format(a)}x = ${format(-b)}<br>x = ${format(-b)} ÷ ${format(a)} = ${format(x)}`;
    saveHistory(`${a}x + (${b}) = 0`, `x = ${format(x)}`);
  });
  $("solveQuadratic").addEventListener("click",()=>{
    const a=Number($("quadA").value),b=Number($("quadB").value),c=Number($("quadC").value);
    if(![a,b,c].every(Number.isFinite)){$("quadResult").textContent="Enter valid coefficients.";return;}
    if(a===0){$("quadResult").textContent="Coefficient a cannot be zero for a quadratic equation. Use the linear solver.";return;}
    const d=b*b-4*a*c;
    if(d>=0){const x1=(-b+Math.sqrt(d))/(2*a),x2=(-b-Math.sqrt(d))/(2*a);$("quadResult").innerHTML=`<strong>Discriminant: ${format(d)}</strong><br>Two real roots: x₁ = ${format(x1)}, x₂ = ${format(x2)}<br>Formula: x = (−b ± √D) / 2a`;saveHistory(`${a}x² + ${b}x + ${c} = 0`,`x₁=${format(x1)}, x₂=${format(x2)}`);}
    else{const real=-b/(2*a),imag=Math.sqrt(-d)/(2*a);$("quadResult").innerHTML=`<strong>Discriminant: ${format(d)}</strong><br>Two complex roots:<br>x₁ = ${format(real)} + ${format(imag)}i<br>x₂ = ${format(real)} − ${format(imag)}i`;}
  });

  $("calculateStats").addEventListener("click",()=>{
    const raw=$("statInput").value.trim();const nums=raw.split(/[,\s]+/).filter(Boolean).map(Number);
    if(!nums.length||nums.some(n=>!Number.isFinite(n))){$("statResult").innerHTML='<div class="result-box">Enter valid numbers separated by commas.</div>';return;}
    const sorted=[...nums].sort((a,b)=>a-b),sum=nums.reduce((a,b)=>a+b,0),mean=sum/nums.length,mid=Math.floor(sorted.length/2),median=sorted.length%2?sorted[mid]:(sorted[mid-1]+sorted[mid])/2;
    const counts=new Map();nums.forEach(n=>counts.set(n,(counts.get(n)||0)+1));const maxFreq=Math.max(...counts.values()),modes=maxFreq===1?["No repeated mode"]:[...counts].filter(x=>x[1]===maxFreq).map(x=>format(x[0]));
    const variance=nums.reduce((s,n)=>s+(n-mean)**2,0)/nums.length;
    const stats=[["Count",nums.length],["Sum",format(sum)],["Mean",format(mean)],["Median",format(median)],["Mode",modes.join(", ")],["Minimum",format(sorted[0])],["Maximum",format(sorted.at(-1))],["Range",format(sorted.at(-1)-sorted[0])],["Population variance",format(variance)],["Std. deviation",format(Math.sqrt(variance))]];
    $("statResult").innerHTML=stats.map(([k,v])=>`<div class="stat-tile"><small>${k}</small><b>${escapeHtml(v)}</b></div>`).join("");
    saveHistory("Statistics: "+nums.join(", "),`Mean ${format(mean)}, Median ${format(median)}`);
  });

  function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b];}return a;}
  function isPrime(n){if(n<2)return false;for(let i=2;i<=Math.sqrt(n);i++)if(n%i===0)return false;return true;}
  $("analyzeNumber").addEventListener("click",()=>{
    const n=Number($("numberInput").value);if(!Number.isSafeInteger(n)||n<0||n>1000000000){$("numberResult").textContent="Enter a whole number from 0 to 1,000,000,000.";return;}
    const factors=[];if(n>0)for(let i=1;i<=Math.sqrt(n);i++)if(n%i===0){factors.push(i);if(i!==n/i)factors.push(n/i);}
    factors.sort((a,b)=>a-b);
    $("numberResult").innerHTML=`<strong>${n} is ${isPrime(n)?"a prime number":n===1?"neither prime nor composite":"not a prime number"}.</strong><br>Even: ${n%2===0?"Yes":"No"}<br>Factors: ${factors.length?factors.join(", "):"No positive factors"}<br>Digit count: ${String(n).length}`;
    saveHistory(`Number analysis: ${n}`,isPrime(n)?"Prime":"Not prime");
  });
  $("calculateGcd").addEventListener("click",()=>{
    const a=Number($("gcdA").value),b=Number($("gcdB").value);if(!Number.isSafeInteger(a)||!Number.isSafeInteger(b)){ $("gcdResult").textContent="Enter valid integers.";return;}
    const g=gcd(a,b),l=(a===0||b===0)?0:Math.abs((a/g)*b);
    $("gcdResult").innerHTML=`<strong>GCD = ${g}</strong><br>LCM = ${l}<br>GCD is the greatest common divisor; LCM is the least common multiple.`;
    saveHistory(`GCD & LCM of ${a}, ${b}`,`GCD ${g}, LCM ${l}`);
  });

  function createMatrix(id,defaults){const wrap=$(id);wrap.innerHTML="";defaults.forEach((v,i)=>{const input=document.createElement("input");input.type="number";input.value=v;input.setAttribute("aria-label",`Matrix ${id.slice(-1)} row ${Math.floor(i/2)+1} column ${i%2+1}`);wrap.appendChild(input);});}
  createMatrix("matrixA",[1,2,3,4]);createMatrix("matrixB",[5,6,7,8]);
  function readMatrix(id){const vals=[...$(id).querySelectorAll("input")].map(i=>Number(i.value));if(vals.some(v=>!Number.isFinite(v)))throw Error("Enter valid matrix values.");return [[vals[0],vals[1]],[vals[2],vals[3]]];}
  function matrixShow(m){$("matrixResult").innerHTML="<strong>Result</strong><br>"+m.map(row=>"[ "+row.map(format).join(" , ")+" ]").join("<br>");}
  $("matrixAdd").addEventListener("click",()=>{try{const a=readMatrix("matrixA"),b=readMatrix("matrixB");matrixShow(a.map((r,i)=>r.map((v,j)=>v+b[i][j])));saveHistory("Matrix A + B","Completed");}catch(e){toast(e.message);}});
  $("matrixSubtract").addEventListener("click",()=>{try{const a=readMatrix("matrixA"),b=readMatrix("matrixB");matrixShow(a.map((r,i)=>r.map((v,j)=>v-b[i][j])));}catch(e){toast(e.message);}});
  $("matrixMultiply").addEventListener("click",()=>{try{const a=readMatrix("matrixA"),b=readMatrix("matrixB");matrixShow([[a[0][0]*b[0][0]+a[0][1]*b[1][0],a[0][0]*b[0][1]+a[0][1]*b[1][1]],[a[1][0]*b[0][0]+a[1][1]*b[1][0],a[1][0]*b[0][1]+a[1][1]*b[1][1]]]);}catch(e){toast(e.message);}});
  $("matrixTranspose").addEventListener("click",()=>{try{const a=readMatrix("matrixA");matrixShow([[a[0][0],a[1][0]],[a[0][1],a[1][1]]]);}catch(e){toast(e.message);}});
  $("matrixDet").addEventListener("click",()=>{try{const a=readMatrix("matrixA"),d=a[0][0]*a[1][1]-a[0][1]*a[1][0];$("matrixResult").innerHTML=`<strong>Determinant = ${format(d)}</strong>`;saveHistory("Determinant of Matrix A",format(d));}catch(e){toast(e.message);}});

  function assistantReply(q){
    const text=q.toLowerCase().trim();
    const arithmetic=text.match(/(-?\d+(?:\.\d+)?)\s*([+*/-])\s*(-?\d+(?:\.\d+)?)/);
    if(arithmetic){const a=Number(arithmetic[1]),b=Number(arithmetic[3]),op=arithmetic[2];if(op==="/"&&b===0)return "Division by zero is undefined.";const r=op==="+"?a+b:op==="-"?a-b:op==="*"?a*b:a/b;return `${format(a)} ${op} ${format(b)} = ${format(r)}.`;}
    const formula=text.match(/(area|perimeter|circumference|pythagorean|quadratic)/);
    if(formula){const f=formula[1];return ({area:"Area formulas depend on the shape. Rectangle: length × width; triangle: ½ × base × height; circle: πr².",perimeter:"Perimeter is the total distance around a 2D shape. Rectangle: 2(length + width); square: 4 × side.",circumference:"Circle circumference: C = 2πr or C = πd.",pythagorean:"Pythagorean theorem: a² + b² = c² for a right-angled triangle.",quadratic:"Quadratic formula: x = (−b ± √(b² − 4ac)) / 2a."})[f];}
    const prime=text.match(/prime(?: number)?\s+(\d+)/);if(prime){const n=Number(prime[1]);return `${n} is ${isPrime(n)?"prime":"not prime"}.`;}
    if(text.includes("mean"))return "Mean = sum of all values ÷ number of values.";
    if(text.includes("median"))return "Median is the middle value after sorting the data. For an even count, average the two middle values.";
    if(text.includes("gcd"))return "GCD is the greatest positive integer that divides each given integer without a remainder.";
    if(text.includes("hello")||text.includes("hi"))return "Hello! I can help with selected formulas, prime checks, and simple arithmetic. Try asking: 12 + 8.";
    return "I can currently help with simple arithmetic (for example, 12 + 8), selected formulas (area, perimeter, quadratic), mean, median, GCD, and prime checks. This offline helper has limited rule-based responses; it is not generative AI.";
  }
  $("tutorForm").addEventListener("submit",e=>{
    e.preventDefault();const input=$("tutorInput"),q=input.value.trim();if(!q)return;
    const area=$("chatArea");const user=document.createElement("div");user.className="chat-message user";user.textContent=q;area.appendChild(user);
    const reply=document.createElement("div");reply.className="chat-message assistant";reply.textContent=assistantReply(q);area.appendChild(reply);area.scrollTop=area.scrollHeight;input.value="";
  });

  function newQuestion(){const ops=["+","−","×"];const op=ops[Math.floor(Math.random()*ops.length)];const a=Math.floor(Math.random()*20)+1,b=Math.floor(Math.random()*20)+1;let answer=op==="+"?a+b:op==="−"?a-b:a*b;currentQuestion={text:`${a} ${op} ${b} = ?`,answer};$("practiceQuestion").textContent=currentQuestion.text;$("practiceFeedback").textContent="Enter your answer to check it.";$("practiceAnswer").value="";}
  $("newQuestion").addEventListener("click",newQuestion);
  $("practiceForm").addEventListener("submit",e=>{e.preventDefault();if(!currentQuestion)return;const answer=Number($("practiceAnswer").value);if(answer===currentQuestion.answer){score++;$("practiceFeedback").textContent="Correct! Well done. Try another question.";}else{$("practiceFeedback").textContent=`Not quite. The correct answer is ${currentQuestion.answer}. Try a new question.`;} $("practiceScore").textContent=`Score: ${score}`;});
  newQuestion();
})();
// Xcas (Giac) engine
let xcas=null;
var Module={onRuntimeInitialized(){xcas=Module.cwrap('caseval','string',['string']);$('cn').textContent='Xcas engine ready. Any Xcas command works in CAS mode.'},print:()=>{},printErr:()=>{}};
document.body.append(Object.assign(document.createElement('script'),{src:'lib/giacwasm.js'}));
const symbolic=e=>xcas?xcas(e):nerdamer(e.replace(/\bint\(/g,'integrate(')).toString();
const run0=run;
run=()=>{const q=$('in').value.trim();if($('mode').value!='CAS'||exam||!q)return run0();try{log(q,symbolic(q));$('in').value='';preview()}catch(e){log(q,'Cannot evaluate: '+e.message)}};
['gbasis([x^2+y^2-1,x-y],[x,y])','desolve(y\'\'+y=0,x,y)','series(exp(x),x=0,5)','fourier_an(x^2,x,2*pi,n)','csolve(x^2+1=0,x)','proot([1,0,-2])','ifactor','isprime','nextprime','euler','ichinrem','rref','det','inv','eigenvals','eigenvects','svd','lu','qr','cross','gramschmidt','trig2exp','exp2trig','halftan','laplace','ilaplace','grad','hessian','normald_cdf','binomial','poisson','randmatrix'].forEach(c=>{const n=c.split('(')[0];cas.push(n);if(!names.includes(n))names.push(n)});names.sort();cat();
// Symb / Plot / Num views
const bar=document.createElement('div');bar.className='row';bar.innerHTML='<button id="vs">Symb</button><button id="vp">Plot</button><button id="vn">Num</button><input id="t0" value="-5" style="width:70px" aria-label="Table start"><input id="dt" value="1" style="width:70px" aria-label="Table step">';
$('type').parentNode.after(bar);
const draw0=draw,fns=()=>$('fx').value.split(';').map(s=>s.trim()).filter(Boolean);
draw=()=>{const all=$('fx').value;if($('type').value!='f')return draw0();const l=fns();$('fx').value=l[0]||'';draw0();$('fx').value=all;l.slice(1).forEach((f,i)=>{try{const c=math.compile(f);g.strokeStyle=['#a8431d','#2c7a3f','#6b2c91'][i%3];g.lineWidth=3;line(Array.from({length:601},(_,k)=>{const x=-span+k*span/300;return[x,num(c,{x})]}))}catch(e){}})};
const table=(h,rows)=>$('tab').innerHTML='<table><tr>'+h.map(v=>'<th>'+v+'</th>').join('')+'</tr>'+rows.map(r=>'<tr>'+r.map(v=>'<td>'+(+v.toPrecision(7))+'</td>').join('')+'</tr>').join('')+'</table>';
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
$('vp').onclick=$('plot').onclick=()=>draw();
$('vn').onclick=$('tb').onclick=()=>{try{const t=$('type').value,a=+$('t0').value,d=+$('dt').value,i=[...Array(15).keys()],v=i.map(k=>a+k*d);
 if(t=='f'){const c=fns().map(f=>math.compile(f));table(['x',...c.map((_,k)=>'y'+(k+1))],v.map(x=>[x,...c.map(f=>num(f,{x}))]))}
 else if(t=='p'){const c=math.parse('['+$('fx').value+']').items.map(n=>n.compile());table(['t','x','y'],v.map(t=>[t,num(c[0],{t}),num(c[1],{t})]))}
 else if(t=='r'){const c=math.compile($('fx').value);table(['t','r'],v.map(t=>[t,num(c,{t,theta:t})]))}
 else if(t=='s'){const c=math.compile($('fx').value);let p=1;table(['n','u(n)'],i.map(k=>{p=num(c,{n:k+1,p});return[k+1,p]}))}
 else $('tab').textContent='No table for this graph type.'}catch(e){$('tab').textContent='Check the expression.'}};
$('vs').onclick=()=>{if(exam)return $('tab').textContent='Locked in exam mode.';const t=$('type').value;
 $('tab').innerHTML=(t=='f'?fns().flatMap((f,k)=>[`y${k+1} = ${f}`,...[['Derivative',`diff(${f},x)`],['Integral',`integrate(${f},x)`],['Roots',`solve(${f}=0,x)`]].map(([n,e])=>{try{return n+': '+symbolic(e)}catch(x){return n+': not found'}})]):[$('fx').value]).map(s=>'<p>'+esc(s)+'</p>').join('')};
// Stats views
const sv=document.createElement('div');sv.innerHTML='<canvas id="sc" width="600" height="600"></canvas>';$('so').after(sv);
const st0=$('st').onclick;$('st').onclick=()=>{st0();const x=list($('xs').value),y=list($('ys').value),c=$('sc').getContext('2d');c.clearRect(0,0,600,600);if(x.length<2||x.concat(y).some(isNaN))return;
 const lo=Math.min(...x),w=Math.max(...x)-lo||1;c.fillStyle='#1d5fa8';
 if(y.length==x.length){const b=Math.min(...y),h=Math.max(...y)-b||1;x.forEach((v,i)=>c.fillRect(25+(v-lo)/w*540,565-(y[i]-b)/h*540,10,10))}
 else{const n=8,bins=Array(n).fill(0);x.forEach(v=>bins[Math.min(n-1,Math.floor((v-lo)/w*n))]++);const m=Math.max(...bins);bins.forEach((q,i)=>c.fillRect(20+i*70,580-q/m*550,66,q/m*550))}};
// C, C++, C#
const code={'C':'#include <stdio.h>\nint main(){ printf("Hello\\n"); }','C++':'#include <iostream>\nint main(){ std::cout << "Hello\\n"; }','C#':'class P{ static void Main(){ System.Console.WriteLine("Hello"); } }'};
const sec=document.createElement('section');sec.id='CC';sec.innerHTML='<select id="lg"><option>C</option><option>C++</option><option>C#</option></select><textarea id="cc" rows="12"></textarea><div class="row"><button id="cr">Compile and run (needs internet)</button></div><div class="lcd" id="co" style="white-space:pre-wrap"></div>';document.querySelector('main').append(sec);
$('lg').onchange=()=>$('cc').value=code[$('lg').value];$('lg').onchange();
const cb=document.createElement('button');cb.textContent='C / C++ / C#';cb.onclick=()=>exam?$('lock').textContent='Programming is locked in exam mode.':show('CC');$('grid').append(cb);
let compilers;
$('cr').onclick=async()=>{if(exam)return;$('co').textContent='Running…';try{compilers=compilers||await(await fetch('https://wandbox.org/api/list.json')).json();
 const c=compilers.find(c=>c.language==$('lg').value);const r=await(await fetch('https://wandbox.org/api/compile.json',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({compiler:c.name,code:$('cc').value})})).json();
 $('co').textContent=[r.compiler_error,r.program_output,r.program_error].filter(Boolean).join('\n')||'Finished with no output.'}catch(e){$('co').textContent='Could not reach the compiler service. Check your connection.'}};

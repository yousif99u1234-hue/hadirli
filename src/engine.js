const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const NS='http://www.w3.org/2000/svg';
const fmt=(x,d=2)=>{const p=10**d;return String(Math.round(x*p)/p)};
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const SEP='#6b4226';
const SUB='₁₂₃₄';

/* ---------- state ---------- */
const KEY='ohm-course-v2';
let ST={done:{},quiz:{}};
try{const s=JSON.parse(localStorage.getItem(KEY)||'null');if(s&&s.done)ST=s}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(ST))}catch(e){}};

/* ---------- animation loop + timers ---------- */
let tickers=[],timers=[],last=0;
const tick=f=>tickers.push(f);
const later=(f,ms)=>{timers.push(setTimeout(f,ms))};
function loop(t){const dt=Math.min(.05,(t-last)/1000||0);last=t;for(const f of tickers){try{f(dt,t/1000)}catch(e){}}requestAnimationFrame(loop)}
requestAnimationFrame(loop);
function clearScene(){tickers=[];timers.forEach(clearTimeout);timers=[]}
function tween(dur,fn,done){const t0=performance.now();const f=t=>{const k=Math.min(1,(t-t0)/dur);fn(1-Math.pow(1-k,3));if(k<1)requestAnimationFrame(f);else done&&done()};requestAnimationFrame(f)}
function cnt(el,to,d=2,dur=800){if(!el)return;const from=parseFloat(el.dataset.v||0)||0;el.dataset.v=to;if(RM){el.textContent=fmt(to,d);return}tween(dur,e=>el.textContent=fmt(from+(to-from)*e,d))}

/* moving charges along a path */
function Flow(g,d,o={}){
 const p=document.createElementNS(NS,'path');p.setAttribute('d',d);p.setAttribute('fill','none');g.appendChild(p);
 let L=p.getTotalLength();const gap=o.gap||24;const dots=[];
 const mk=n=>{while(dots.length<n){const c=document.createElementNS(NS,'circle');c.setAttribute('r',o.r||3.1);c.setAttribute('fill',o.color||'#c0392b');c.setAttribute('opacity',0);g.appendChild(c);dots.push(c)}while(dots.length>n)dots.pop().remove()};
 mk(Math.max(2,Math.floor(L/gap)));
 const F={target:0,v:0,off:0,set(s){F.target=s;return F},path(d2){p.setAttribute('d',d2);L=p.getTotalLength();mk(Math.max(2,Math.floor(L/gap)))}};
 tick(dt=>{F.v+=(F.target-F.v)*Math.min(1,dt*3);if(!RM)F.off=(F.off+F.v*dt*(o.k||110))%L;const n=dots.length,op=clamp(F.v*4,0,1);
  dots.forEach((c,i)=>{const pt=p.getPointAtLength(((i*L/n+F.off)%L+L)%L);c.setAttribute('cx',pt.x.toFixed(1));c.setAttribute('cy',pt.y.toFixed(1));c.setAttribute('opacity',op.toFixed(2))})});
 return F;
}

/* ---------- svg parts ---------- */
const svg=(w,h,inner,lbl='')=>`<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${lbl}" style="direction:ltr">${inner}</svg>`;
const dot=(x,y)=>`<circle cx="${x}" cy="${y}" r="3" fill="#151515"/>`;
const wire=(d,o='')=>`<path class="w${o.includes('d')?' wd':''}" ${o.includes('d')?'pathLength="1"':''} d="${d}"/>`;
function lamp(x,y,id,o={}){const s=o.s||1;return `<g id="${id}" class="lampg ${o.cls||''}" ${o.attr||''} ${s!==1?`transform="translate(${x} ${y}) scale(${s}) translate(${-x} ${-y})"`:''}>
<circle class="glow" cx="${x}" cy="${y}" r="48" fill="url(#glow)" style="opacity:0;transform:scale(.3)"/>
<circle class="bulb" cx="${x}" cy="${y}" r="15" fill="#efe7d8" stroke="${SEP}" stroke-width="1.4"/><ellipse cx="${x-5}" cy="${y-5}" rx="4" ry="7" fill="url(#glass)" opacity=".8"/>
<path class="fil" d="M${x-6},${y+12} L${x-6},${y+2} l3,-5 l3,5 l3,-5 l3,5 L${x+6},${y+12}" fill="none" stroke="#8a6a52" stroke-width="1.3"/>
<path class="crack" d="M${x-12},${y-9} l7,5 l-3,4 l9,2 l2,-6 l6,1" stroke="#151515" fill="none" stroke-width="1.2" style="opacity:0"/>
<rect x="${x-8}" y="${y+13}" width="16" height="11" fill="#cdb38c" stroke="${SEP}" stroke-width="1.2"/><line x1="${x-8}" y1="${y+17}" x2="${x+8}" y2="${y+17}" stroke="${SEP}" stroke-width=".7"/><line x1="${x-8}" y1="${y+20.5}" x2="${x+8}" y2="${y+20.5}" stroke="${SEP}" stroke-width=".7"/></g>`}
function setLamp(id,b,broken){const g=document.getElementById(id);if(!g)return;const on=b>0.015&&!broken;const gl=$('.glow',g);gl.style.opacity=on?Math.min(1,.25+b):0;gl.style.transform=`scale(${on?.35+.75*b:.3})`;
 $('.bulb',g).setAttribute('fill',on?`rgb(255,${Math.round(236+12*b)},${Math.round(205-95*b)})`:'#efe7d8');$('.fil',g).setAttribute('stroke',on?'#c0392b':'#8a6a52');$('.crack',g).style.opacity=broken?1:0}
function meter(x,y,L,id,r=26){const R=r*.72,cy=y+6;let ticks='';for(let k=0;k<=6;k++){const a=(-60+20*k)*Math.PI/180;ticks+=`<line x1="${x+R*Math.sin(a)}" y1="${cy-R*Math.cos(a)}" x2="${x+(R+4)*Math.sin(a)}" y2="${cy-(R+4)*Math.cos(a)}" stroke="${SEP}" stroke-width=".8"/>`}
 return `<g id="${id}"><circle cx="${x}" cy="${y}" r="${r}" fill="#f7f2e6" stroke="${SEP}" stroke-width="1.5"/>${ticks}
 <g class="ndl" style="transform-origin:${x}px ${cy}px;transform:rotate(-60deg);transition:transform 1.1s var(--spring)"><line x1="${x}" y1="${cy}" x2="${x}" y2="${cy-R*1.08}" stroke="#c0392b" stroke-width="1.7"/></g>
 <circle cx="${x}" cy="${cy}" r="2.2" fill="#151515"/><text x="${x}" y="${y+r*.8}" text-anchor="middle" class="sv-m">${L}</text></g>`}
function setMeter(id,f){const n=$(`#${id} .ndl`);if(n)n.style.transform=`rotate(${-60+120*clamp(f,0,1.1)}deg)`}
function zig(x1,x2,y,h=8,n=6,c=SEP){let d=`M${x1},${y}`;const w=(x2-x1)/(n*2);for(let i=0;i<n*2;i++)d+=` L${x1+w*(i+.5)},${y+(i%2?h:-h)}`;return `<path d="${d} L${x2},${y}" fill="none" stroke="${c}" stroke-width="1.9" stroke-linejoin="round"/>`}
function zigV(x,y1,y2,h=8,n=5){let d=`M${x},${y1}`;const w=(y2-y1)/(n*2);for(let i=0;i<n*2;i++)d+=` L${x+(i%2?h:-h)},${y1+w*(i+.5)}`;return `<path d="${d} L${x},${y2}" fill="none" stroke="${SEP}" stroke-width="1.9" stroke-linejoin="round"/>`}
const battV=(x,y)=>`<g><line x1="${x-18}" y1="${y-6}" x2="${x+18}" y2="${y-6}" stroke="#151515" stroke-width="2"/><line x1="${x-10}" y1="${y+6}" x2="${x+10}" y2="${y+6}" stroke="#151515" stroke-width="4.5"/><text x="${x+22}" y="${y-2}" class="sv-s">+</text><text x="${x+15}" y="${y+22}" class="sv-s">−</text></g>`;
const battH=(x,y)=>`<g><line x1="${x-6}" y1="${y-18}" x2="${x-6}" y2="${y+18}" stroke="#151515" stroke-width="2"/><line x1="${x+6}" y1="${y-10}" x2="${x+6}" y2="${y+10}" stroke="#151515" stroke-width="4.5"/><text x="${x-20}" y="${y-20}" class="sv-s">+</text><text x="${x+10}" y="${y-16}" class="sv-s">−</text></g>`;
function sw(x1,x2,y,id){return `${dot(x1,y)}${dot(x2,y)}<line id="${id}" x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="#151515" stroke-width="2.6" stroke-linecap="round" style="transform-origin:${x1}px ${y}px;transform:rotate(-28deg);transition:transform .5s var(--spring)"/>`}
function setSw(id,c){const e=document.getElementById(id);if(e)e.style.transform=c?'rotate(0deg)':'rotate(-28deg)'}
function resImg(x,y,w=90,bands=['#7a4a2a','#2b211b','#b3412e','#c9a24a']){const h=26,l=x-w/2;return `<g><line x1="${l-26}" y1="${y}" x2="${l+4}" y2="${y}" stroke="#8a6a52" stroke-width="3"/><line x1="${l+w-4}" y1="${y}" x2="${l+w+26}" y2="${y}" stroke="#8a6a52" stroke-width="3"/>
<path d="M${l+8},${y-h/2} C${l-4},${y-h/2} ${l-4},${y+h/2} ${l+8},${y+h/2} L${l+w-8},${y+h/2} C${l+w+4},${y+h/2} ${l+w+4},${y-h/2} ${l+w-8},${y-h/2}Z" fill="#e6c79c" stroke="${SEP}" stroke-width="1.2"/>
${bands.map((c,i)=>`<rect x="${l+14+i*(w-30)/3.2}" y="${y-h/2+1}" width="7" height="${h-2}" fill="${c}"/>`).join('')}<path d="M${l+8},${y-h/2+5} L${l+w-8},${y-h/2+5}" stroke="#fff" stroke-opacity=".5" stroke-width="2"/></g>`}
function cyl(x,y,len,d,fill,id=''){return `<g ${id?`id="${id}"`:''}><rect x="${x}" y="${y-d/2}" width="${len}" height="${d}" fill="${fill}" stroke="${SEP}" stroke-width="1.1"/><rect x="${x}" y="${y-d/2}" width="${len}" height="${d}" fill="url(#hatch)" opacity=".45"/><line x1="${x}" y1="${y-d/2+d*.22}" x2="${x+len}" y2="${y-d/2+d*.22}" stroke="#fff" stroke-opacity=".55" stroke-width="${Math.max(1,d*.12)}"/><ellipse cx="${x+len}" cy="${y}" rx="${d/4}" ry="${d/2}" fill="${fill}" stroke="${SEP}"/><ellipse cx="${x}" cy="${y}" rx="${d/4}" ry="${d/2}" fill="#f4e6cc" stroke="#c0392b" stroke-width="1.2"/></g>`}
function svgPt(s,e){const p=s.createSVGPoint();p.x=e.clientX;p.y=e.clientY;return p.matrixTransform(s.getScreenCTM().inverse())}
const xsFor=(n,a,b)=>n===1?[(a+b)/2]:Array.from({length:n},(_,i)=>a+(b-a)*i/(n-1));
function on(sel,root=document){$$(sel,root).forEach(e=>e.classList.add('on'))}
function off(sel,root=document){$$(sel,root).forEach(e=>e.classList.remove('on'))}

/* ---------- html blocks ---------- */
const B=h=>`<div class="blk">${h}</div>`;
const P_=t=>`<p>${t}</p>`;
const H=t=>`<h4>${t}</h4>`;
const tools=a=>`<div class="tools">${a.map((t,j)=>`<span style="--j:${j}">${t}</span>`).join('')}</div>`;
const stepsL=(a,id)=>`<ol class="steps" id="${id}">${a.map((t,i)=>`<li data-s="${i}">${t}</li>`).join('')}</ol><div class="stc"><button class="btn" data-sp="${id}" data-a="prev">السابق</button><button class="btn solid" data-sp="${id}" data-a="play">▶ شغّل الخطوات</button><button class="btn" data-sp="${id}" data-a="next">الخطوة التالية</button></div>`;
const concl=t=>`<div class="concl">${t}</div>`;
const act=(t,body)=>`<div class="act"><div class="act-h"><span>نشاط</span><span>${t}</span></div><div class="act-b">${body}</div></div>`;
const fig=(id,cap,h='')=>`<div class="figbox gp" id="${id}">${h}</div>${cap?`<div class="note" style="border-bottom:1px solid var(--rule)">${cap}</div>`:''}`;
const seg=(k,opts)=>`<span class="seg" data-k="${k}">${opts.map(([v,t])=>`<button data-v="${v}">${t}</button>`).join('')}</span>`;
const reads=a=>`<div class="reads">${a.map(([k,id])=>`<div><span class="k">${k}</span><span class="v" id="${id}">—</span></div>`).join('')}</div>`;
const frac=(a,b)=>`<span class="frac"><span>${a}</span><span>${b}</span></span>`;

/* steppers */
const STEP={};
function Stepper(id,n,fn){const S={i:-1,play:false,run(){S.go(0);let k=0;const nx=()=>{k++;if(k<n){S.go(k);later(nx,S.wait||3000)}};later(nx,S.wait||3000)},go(i){S.i=clamp(i,0,n-1);$$(`#${id} li`).forEach((li,k)=>{li.classList.toggle('on',k===S.i);li.classList.toggle('seen',k<=S.i)});fn(S.i)}};STEP[id]=S;return S}
document.addEventListener('click',e=>{const li=e.target.closest('.steps li');if(li){const S=STEP[li.parentElement.id];if(S){S.play=false;S.go(+li.dataset.s)}return}
 const b=e.target.closest('[data-sp]');if(!b)return;const S=STEP[b.dataset.sp];if(!S)return;const a=b.dataset.a,n=$$(`#${b.dataset.sp} li`).length;
 if(a==='next')S.go(S.i+1);else if(a==='prev')S.go(S.i-1);else{timers.forEach(clearTimeout);S.run()}});

/* segmented */
const ON={};
function setSeg(k,v){$$(`.seg[data-k="${k}"] button`).forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===String(v)))}
document.addEventListener('click',e=>{const b=e.target.closest('.seg[data-k] button');if(!b)return;const k=b.parentElement.dataset.k;setSeg(k,b.dataset.v);ON[k]&&ON[k](b.dataset.v)});

/* numeric checks */
document.addEventListener('click',e=>{
 const c=e.target.closest('[data-chk]');
 if(c){const ids=c.dataset.chk.split(','),m=$('#'+ids[0]+'m');let all=true,empty=false;
  ids.forEach(id=>{const i=$('#'+id),x=parseFloat(i.value),a=parseFloat(i.dataset.ans),tol=parseFloat(i.dataset.tol||'0.05');if(isNaN(x))empty=true;const ok=!isNaN(x)&&Math.abs(x-a)<=Math.max(tol,Math.abs(a)*.02);i.style.borderColor=isNaN(x)?'':ok?'#3d6b1f':'#c0392b';i.style.borderWidth=ok?'2px':'1px'; if(!ok)all=false});
  if(m){m.className='msg '+(all?'ok':'no');m.textContent=all?'صحيح.':empty?'أكمل جميع الحقول.':'ليس تماماً. راجع الحقول الحمراء أو اعرض الحل.'}}
 const so=e.target.closest('[data-sol]');if(so)$('#'+so.dataset.sol).classList.toggle('on');
});

/* ---------- glossary ---------- */
const G={
 res:['المقاومة الكهربائية','خاصية فيزيائية للمادة تبيّن إعاقتها للتيار الكهربائي المنساب خلالها. تساوي V ÷ I وتقاس بالأوم (Ω).'],
 ohm:['الأوم (Ω)','مقاومة موصل فرق الجهد بين طرفيه فولط واحد ومقدار التيار المار خلاله أمبير واحد.'],
 amm:['الأميتر','جهاز لقياس التيار الكهربائي، يُربط على التوالي.'],
 vol:['الفولطميتر','جهاز لقياس فرق الجهد، يُربط على التوازي بين طرفي الجزء المراد قياسه.'],
 ohmm:['الأوميتر (Ohmmeter)','جهاز يقيس مقدار المقاومة الكهربائية بطريقة مباشرة، والمقاومة غير موصولة بدائرة.'],
 sup:['فائق التوصيل (superconductor)','مادة تنخفض مقاومتها انخفاضاً كبيراً عند انخفاض درجة حرارتها كثيراً، فتصبح مثالية في نقل الطاقة الكهربائية.'],
 area:['مساحة المقطع العرضي (A)','مساحة الوجه الذي يظهر لو قطعنا السلك عرضياً.'],
 req:['المقاومة المكافئة (Req)','مقاومة واحدة تحل محل مجموعة المقاومات وتعطي التيار نفسه عند فرق الجهد نفسه.'],
 short:['الدائرة القصيرة','مسار مقاومته صغيرة جداً يسلكه معظم التيار متجاوزاً جزءاً من الدائرة.'],
 emf:['القوة الدافعة الكهربائية (emf)','الفولطية التي تجهزها الخلية أو البطارية للدائرة.'],
 mang:['المنكانين والكونستنتان','مواد تبقى مقاومتها ثابتة تقريباً مهما اختلفت درجة حرارتها.']
};
const gl=(k,t)=>`<span class="g" data-g="${k}" tabindex="0">${t}</span>`;
const tip=$('#tip');
function showTip(el){const g=G[el.dataset.g];if(!g)return;tip.innerHTML=`<b>${g[0]}</b>${g[1]}`;const r=el.getBoundingClientRect();tip.classList.add('on');const tw=tip.offsetWidth,th=tip.offsetHeight;tip.style.left=clamp(r.left+r.width/2-tw/2,8,innerWidth-tw-8)+'px';let y=r.top-th-8;if(y<60)y=r.bottom+8;tip.style.top=y+'px'}
const hideTip=()=>tip.classList.remove('on');
document.addEventListener('mouseover',e=>{const g=e.target.closest('.g');if(g)showTip(g)});
document.addEventListener('mouseout',e=>{if(e.target.closest('.g'))hideTip()});
document.addEventListener('focusin',e=>{const g=e.target.closest('.g');if(g)showTip(g)});
document.addEventListener('focusout',hideTip);
addEventListener('scroll',hideTip,{passive:true});

/* ---------- quiz engine ---------- */
const QZ={};
const quiz=id=>`<div class="quiz" data-quiz="${id}"></div>`;
function renderQuiz(id){const el=$(`[data-quiz="${id}"]`);if(!el)return;const q=QZ[id],st=ST.quiz[id];
 let h=`<p class="qq"><span class="qn">${id[0]==='f'?'Q'+id.slice(1):'تحقّق'}</span>${q.q}</p><div class="opts">`;
 q.o.forEach((o,i)=>{let c='';if(st){if(i===q.a)c='right';else if(i===st.pick)c='wrong'}h+=`<button class="opt ${c}" data-q="${id}" data-i="${i}" ${st?'disabled':''}><b>${'أبج'[i]}</b>${o}</button>`});
 h+='</div>';if(st)h+=`<p class="fb ${st.pick===q.a?'ok':'no'}"><b>${st.pick===q.a?'صحيح.':'ليس تماماً.'}</b> ${q.e}</p>`;el.innerHTML=h}
document.addEventListener('click',e=>{const b=e.target.closest('.opt');if(!b||b.disabled)return;const id=b.dataset.q,i=+b.dataset.i;
 ST.quiz[id]={pick:i,first:i===QZ[id].a};if(QZ[id].l)ST.done[QZ[id].l]=1;save();renderQuiz(id);status()});

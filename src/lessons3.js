
/* ---------- 13 worked example ---------- */
const inp=(id,ans,lab,unit,tol)=>`${lab?`<span class="eq">${lab}</span>`:''}<input type="number" step="0.1" id="${id}" data-ans="${ans}" ${tol?`data-tol="${tol}"`:''} aria-label="${lab||id}">${unit?`<span class="num">${unit}</span>`:''}`;
const chk=(ids,sol)=>`<button class="btn" data-chk="${ids}">تحقق</button><button class="btn" data-sol="${sol}">اعرض الحل</button><span class="msg" id="${ids.split(',')[0]}m"></span>`;
const prob=(n,body)=>`<div class="blk" style="border-top:1px solid var(--rule);padding-top:14px"><h4><span class="lbl red">Q${n}</span>&nbsp;السؤال ${['','الأول','الثاني','الثالث'][n]}</h4>${body}</div>`;
function parFig(id,V,R,labels){const n=R.length,X=xsFor(n,220,440);let s=`${wire(`M60,164 L60,60 L${X[n-1]},60`)}${wire(`M${X[n-1]},280 L60,280 L60,176`)}<g id="${id}g"></g>${battV(60,170)}<text x="96" y="210" class="sv-a">V = ${V} V</text>`;
 X.forEach((x,i)=>{s+=`<path class="w" d="M${x},60 L${x},120 M${x},240 L${x},280"/>${dot(x,60)}${dot(x,280)}<rect x="${x-12}" y="120" width="24" height="120" fill="#f4f1ea"/>${zigV(x,120,240,9,6)}<text x="${x-16}" y="185" text-anchor="end" class="sv-m">${R[i]}Ω</text><text x="${x+8}" y="108" class="sv-r ${labels?'fd':''}" id="${id}i${i}">I${SUB[i]} = ${fmt(V/R[i],2)}A</text>`});
 s+=`<g id="${id}eq" class="pp"><rect x="${X[0]-30}" y="160" width="${X[n-1]-X[0]+60}" height="40" fill="#151515"/><text x="${(X[0]+X[n-1])/2}" y="186" text-anchor="middle" font-family="Inter Tight" font-weight="700" font-size="17" fill="#fff">Req = ${fmt(1/R.reduce((a,r)=>a+1/r,0),2)} Ω</text></g><text x="140" y="48" text-anchor="middle" class="sv-r ${labels?'fd':''}" id="${id}I">I = ${fmt(R.reduce((a,r)=>a+V/r,0),2)} A</text>`;
 $('#'+id).innerHTML=svg(520,310,s,'مقاومات على التوازي');const g=$('#'+id+'g');return X.map((x,i)=>Flow(g,`M60,164 L60,60 L${x},60 L${x},280 L60,280 L60,176`,{gap:30}).set(V/R[i]/4))}
L.push({u:3,pg:'ص 71',en:'Example',ar:'مثال محلول: ثلاث مقاومات على التوازي',quiz:'l13',
tx:()=>B(`<div class="box gr" style="justify-content:flex-start;font:16.5px/2 var(--f-body)"><span><b>مثال:</b> ثلاث مقاومات <span class="eq">R₁ = 6Ω</span> و <span class="eq">R₂ = 9Ω</span> و <span class="eq">R₃ = 18Ω</span> مربوطة على التوازي، والمقاومة المكافئة لها مربوطة عبر فرق جهد مقداره <span class="eq">18V</span>. احسب: 1- مقدار المقاومة المكافئة. 2- التيار المنساب في كل مقاومة. 3- التيار الكلي.</span></div>`)
 +B(P_('حاول كل خطوة بنفسك أولاً، ثم اكشف الحل. ويمكنك تشغيل الحل المتحرك على الشكل.'))
 +B(H('1- المقاومة المكافئة R<sub>eq</sub>')+`<div class="row">${inp('e1',3,'R<sub>eq</sub> =','Ω')}${chk('e1','e1s')}</div><div class="sol" id="e1s"><span class="eq">1/R<sub>eq</sub> = 1/6 + 1/9 + 1/18 = (3+2+1)/18 = 6/18</span> ⇐ <span class="eq">R<sub>eq</sub> = 18/6 = 3 Ω</span></div>`)
 +B(H('2- التيار المنساب في كل مقاومة')+P_('بما أن الربط على التوازي: <span class="eq">V₁ = V₂ = V₃ = 18 V</span>')+`<div class="row">${inp('e2',3,'I₁ =')}${inp('e3',2,'I₂ =')}${inp('e4',1,'I₃ =','A')}</div><div class="row">${chk('e2,e3,e4','e2s')}</div><div class="sol" id="e2s"><span class="eq">I₁ = V/R₁ = 18/6 = 3 A</span><br><span class="eq">I₂ = V/R₂ = 18/9 = 2 A</span><br><span class="eq">I₃ = V/R₃ = 18/18 = 1 A</span></div>`)
 +B(H('3- التيار الكلي')+`<div class="row">${inp('e5',6,'I<sub>total</sub> =','A')}${chk('e5','e5s')}</div><div class="sol" id="e5s"><span class="eq">I<sub>total</sub> = I₁ + I₂ + I₃ = 3 + 2 + 1 = 6 A</span><br>أو <span class="eq">I<sub>total</sub> = V / R<sub>eq</sub> = 18 / 3 = 6 A</span></div>`)
 +B(concl('المقاومة المكافئة (3Ω) أصغر من أصغر مقاومة في المجموعة (6Ω)، وأكبر تيار يمر في أصغر مقاومة. تحقّق دائماً بطريقتين: مجموع تيارات الفروع = V ÷ R<sub>eq</sub>.')),
fx:()=>fig('f13','fig. — المثال: الشحنات تتوزع بنسبة 3 : 2 : 1')+`<div class="act-b" style="padding:12px 20px">${stepsL(['المقاومة المكافئة: 1/Req = 1/6 + 1/9 + 1/18 ⇐ Req = 3Ω','فرق الجهد 18V على كل فرع، فالتيارات: 3A و 2A و 1A','التيار الكلي = 3 + 2 + 1 = 6A'],'st13')}</div>`,
init(){parFig('f13',18,[6,9,18],true);const St=Stepper('st13',3,i=>{$('#f13eq').classList.toggle('on',i===0);[0,1,2].forEach(k=>$('#f13i'+k).classList.toggle('on',i>=1));$('#f13I').classList.toggle('on',i>=2)});St.wait=3200}
});

/* ---------- 14 short circuit ---------- */
L.push({u:4,pg:'ص 72',en:'Short circuit',ar:'الدائرة القصيرة (الدائرة المقصورة)',quiz:'l14',
tx:()=>B(P_('نربط مصباحين متساويين في مقاومتهما على التوالي بين قطبي بطارية، نلاحظ أن توهجهما متساوٍ بسبب تساوي التيار المنساب فيهما. لاحظ الشكل (38-a).'))
 +B(P_(`إذا ربطنا <b>سلكاً موصلاً غليظاً</b> بين طرفي أحد المصباحين، نلاحظ انطفاء ذلك المصباح، لأن السلك الغليظ ولّد ${gl('short','دائرة قصيرة')} لذلك المصباح؛ فمعظم التيار ينساب في السلك الغليظ لأن مقاومته صغيرة جداً، والجزء القليل جداً من التيار الذي ينساب في المصباح لا يكفي لتوهجه. لاحظ الشكل (38-b).`))
 +B(P_('أما المصباح الآخر فيكون توهجه <b>أكبر</b> مما كان عليه في الحالة الأولى، بسبب ازدياد التيار المنساب في الدائرة نتيجة نقصان مقاومتها المكافئة.'))
 +B(`<div class="warn"><b>انتباه!</b><p style="margin:6px 0 0">تجنّب ربط الأميتر مباشرة مع المصدر (من غير وجود حمل في الدائرة)، لأن ذلك يؤدي إلى تلفه وتلف البطارية معاً (إذا كان المصدر ذا قدرة عالية)، لتعرضهما إلى دائرة قصيرة ينتج عنها تيار عالي المقدار.</p></div><div class="gp" id="f14w" style="border:1px solid var(--rule);border-top:0"></div><div class="row"><button class="btn red" id="bang">اربط الأميتر مباشرة بالبطارية</button><button class="btn" id="unbang">افصل</button></div>`),
fx:()=>fig('f14','fig. 38 — (a) قبل ربط السلك الغليظ · (b) بعد ربطه')+`<div class="ctrl"><label>الشكل ${seg('s14',[[0,'(a) بدون السلك الغليظ'],[1,'(b) مع السلك الغليظ']])}</label></div>`+reads([['R<sub>eq</sub> (Ω)','r14R'],['تيار الدائرة (A)','r14I'],['المصباح الأول','r14a'],['المصباح الثاني','r14b']])+`<div class="note">بطارية 9V كما في شكل الكتاب؛ مقاومة كل مصباح 30Ω قيمة توضيحية مضافة.</div>`,
init(){
 const s=`${wire('M60,164 L60,100 L500,100 L500,270 L60,270 L60,176')}<g id="g14"></g>${battV(60,170)}<text x="96" y="210" class="sv-a">9 V</text>
 ${lamp(200,76,'L14a')}${lamp(370,76,'L14b')}${dot(320,100)}${dot(420,100)}
 <path id="tw14" d="M320,100 L320,30 L420,30 L420,100" fill="none" stroke="#3a2a1f" stroke-width="7" stroke-linejoin="round" pathLength="1" class="wd"/>
 <text id="la14" x="200" y="140" text-anchor="middle" class="sv-a">مصباح متوهج</text><text id="lb14" x="370" y="140" text-anchor="middle" class="sv-a">مصباح متوهج</text>
 <g id="lc14" class="fd"><text x="370" y="20" text-anchor="middle" class="sv-r">السلك الغليظ يولّد دائرة قصيرة</text></g>`;
 $('#f14').innerHTML=svg(540,300,s,'الدائرة القصيرة');
 const pa='M60,164 L60,100 L500,100 L500,270 L60,270 L60,176',pb='M60,164 L60,100 L320,100 L320,30 L420,30 L420,100 L500,100 L500,270 L60,270 L60,176';const F=Flow($('#g14'),pa);
 const set=v=>{const sh=+v,I=sh?9/30:9/60,ba=sh?.95:.32;F.path(sh?pb:pa);F.set(I*3);setLamp('L14a',ba);setLamp('L14b',sh?0:.32);$('#tw14').classList.toggle('on',!!sh);$('#lc14').classList.toggle('on',!!sh);
  $('#la14').textContent=sh?'المصباح أكثر توهجاً':'مصباح متوهج';$('#lb14').textContent=sh?'غير متوهج':'مصباح متوهج';cnt($('#r14R'),sh?30:60,0);cnt($('#r14I'),I,2);$('#r14a').textContent=sh?'أكثر توهجاً':'متوهج';$('#r14b').textContent=sh?'منطفئ':'متوهج'};
 ON.s14=set;setSeg('s14',0);set(0);later(()=>{setSeg('s14',1);set(1)},2600);
 // warning demo
 const w=`<g id="wb">${battH(120,80)}</g><g id="wm">${meter(300,80,'A','m14w',30)}</g><path id="ww" d="M114,80 L60,80 L60,140 L300,140 L300,110 M126,80 L180,80 L180,30 L300,30 L300,50" fill="none" stroke="#3a2a1f" stroke-width="1.7" pathLength="1" class="wd"/>
 <g id="spk" style="opacity:0">${[0,1,2,3].map(k=>`<g class="spark" style="animation-delay:${k*.12}s;transform-origin:${300+[-30,30,-20,25][k]}px ${80+[-30,-25,30,28][k]}px"><path d="M${300+[-30,30,-20,25][k]},${80+[-30,-25,30,28][k]} l6,-10 l-2,8 l8,-4 l-6,10" fill="#f0a830" stroke="#c0392b"/></g>`).join('')}${[0,1,2].map(k=>`<circle class="smoke" style="animation-delay:${k*.8}s;transform-box:fill-box;transform-origin:center" cx="${290+k*10}" cy="44" r="10" fill="#8e8d89"/>`).join('')}</g>
 <text id="wt" x="420" y="86" class="sv-a" font-size="12">جاهز</text>`;
 $('#f14w').innerHTML=svg(540,160,w,'تحذير الأميتر');
 $('#bang').addEventListener('click',()=>{$('#ww').classList.add('on');later(()=>{setMeter('m14w',1.1);$('#wm').classList.add('shake');$('#spk').style.opacity=1;$('#wt').textContent='تيار عالٍ جداً: تلف الأميتر!';$('#wt').setAttribute('fill','#c0392b')},900)});
 $('#unbang').addEventListener('click',()=>{$('#ww').classList.remove('on');setMeter('m14w',0);$('#wm').classList.remove('shake');$('#spk').style.opacity=0;$('#wt').textContent='جاهز';$('#wt').setAttribute('fill','#151515')});
}});

/* ---------- 15/16 cells ---------- */
const cellH=(x,y,i,cls='')=>`<g class="cell ${cls}" data-c="${i}"><rect x="${x}" y="${y-17}" width="70" height="34" rx="4" fill="#2f2f2b" stroke="#151515"/><rect x="${x+44}" y="${y-17}" width="26" height="34" fill="#c9a24a"/><rect x="${x+70}" y="${y-6}" width="6" height="12" fill="#8a8a84" stroke="#151515" stroke-width=".7"/><text x="${x+57}" y="${y+5}" text-anchor="middle" font-family="Inter Tight" font-weight="800" font-size="14">+</text><text x="${x+10}" y="${y+5}" font-family="Inter Tight" font-weight="800" font-size="14" fill="#fff">−</text><text x="${x+24}" y="${y-22}" text-anchor="middle" class="sv-m">1.5V</text></g>`;
L.push({u:5,pg:'ص 73',en:'Cells in series',ar:'ربط الخلايا الكهربائية: 1- على التوالي',quiz:'l15',
tx:()=>B(P_('كثير من الدوائر الكهربائية تحتاج إلى أكثر من خلية كهربائية واحدة، لذا تُربط الخلايا الكهربائية على التوالي أو على التوازي أو ربطاً مختلطاً (توالي وتوازي معاً)، وذلك لتجهيز الدائرة بالتيار أو الفولطية المناسبة.'))
 +B(P_(`<b style="color:#2f8f3a">1- ربط الخلايا على التوالي:</b> يُربط القطب الموجب للخلية الأولى مع القطب السالب للخلية الثانية، والقطب الموجب للخلية الثانية مع القطب السالب للخلية الثالثة، وهكذا. لاحظ الشكل (39).`))
 +B(`<div class="def">في هذا الربط تكون ${gl('emf','القوة الدافعة الكهربائية (emf)')} الكلية مساوية لمجموع emf للخلايا المربوطة.</div><div class="box pk"><span class="eq">emf<sub>total</sub> = emf₁ + emf₂ + emf₃ + …</span></div>`)
 +B(H('فائدة هذا الربط')+P_('الحصول على فولطية كبيرة (قوة دافعة كهربائية أكبر) نتيجة جمع فولطيات الخلايا.'))
 +B(H('مثال')+P_('خليتان متماثلتان emf كل منهما 1.5V مربوطتان على التوالي: <span class="eq">emf<sub>total</sub> = 1.5 + 1.5 = 3 V</span> (ضعف فولطية الخلية الواحدة).')),
fx:()=>fig('f15','fig. 39 — خلايا مربوطة على التوالي (+ مع −)')+`<div class="ctrl"><label>عدد الخلايا ${seg('n15',[[1,'1'],[2,'2'],[3,'3'],[4,'4']])}</label></div>`+reads([['emf الكلية','r15E'],['الحساب','r15c'],['توهج المصباح %','r15B']])+`<div class="note">المصباح ومقاومته توضيحيان؛ التوهج يتناسب مع مربع الفولطية.</div>`,
init(){
 const s=`<g id="c15"></g><path id="w15" class="w" d=""/><g id="g15"></g><line id="ar15" x1="0" y1="56" x2="0" y2="56" stroke="#c0392b" stroke-width="1.6" marker-start="url(#arr)" marker-end="url(#arr)" style="transition:all .6s var(--ease)"/><text id="t15" x="270" y="42" text-anchor="middle" class="sv-b" fill="#c0392b">1.5 V</text>${lamp(270,226,'L15')}`;
 $('#f15').innerHTML=svg(540,280,s,'خلايا على التوالي');const F=Flow($('#g15'),'M0,0 L1,1');let prev=0;
 const set=v=>{const n=+v,W=78,x0=270-n*W/2,x1=x0+n*W-2;let h='';for(let i=0;i<n;i++)h+=cellH(x0+i*W,110,i);$('#c15').innerHTML=h;
  $$('#c15 .cell').forEach((c,i)=>{if(i>=prev&&!RM)c.animate([{transform:'translateY(-90px)',opacity:0},{transform:'translateY(6px)',opacity:1,offset:.75},{transform:'none',opacity:1}],{duration:700,delay:(i-prev)*160,easing:'ease-out',fill:'backwards'})});prev=n;
  const d=`M${x1+6},110 L500,110 L500,250 L40,250 L40,110 L${x0},110`;$('#w15').setAttribute('d',d);F.path(d);const E=1.5*n,b=clamp((E/6)**2,0,1);F.set(.25+E/6);setLamp('L15',b);
  const ar=$('#ar15');ar.setAttribute('x1',x0);ar.setAttribute('x2',x1+6);cnt($('#t15'),E,1);later(()=>$('#t15').textContent=fmt(E,1)+' V',820);
  cnt($('#r15E'),E,1);$('#r15c').textContent=Array(n).fill('1.5').join(' + ')+' V';$('#r15c').style.fontSize='16px';cnt($('#r15B'),Math.round(b*100),0)};
 ON.n15=set;setSeg('n15',1);set(1);[2,3].forEach((n,k)=>later(()=>{if(prev===n-1){setSeg('n15',n);set(n)}},1500+k*1500));
}});

L.push({u:5,pg:'ص 73',en:'Cells in parallel',ar:'ربط الخلايا الكهربائية: 2- على التوازي',quiz:'l16',
tx:()=>B(P_(`<b style="color:#2f8f3a">2- ربط الخلايا على التوازي:</b> تُربط الأقطاب الموجبة لجميع الخلايا معاً، وتُربط الأقطاب السالبة لها معاً. لاحظ الشكل (40).`))
 +B(`<div class="def">في هذا الربط تكون القوة الدافعة الكهربائية (emf) الكلية مساوية لـ emf الخلية الواحدة (للخلايا المتماثلة).</div><div class="box pk"><span class="eq">emf<sub>total</sub> = emf₁ = emf₂ = …</span></div>`)
 +B(H('فائدة هذا الربط')+P_('تبقى الفولطية مساوية لفولطية خلية واحدة، مع إمكانية تجهيز الدائرة بتيار أكبر.'))
 +B(H('مثال')+P_('خليتان متماثلتان emf كل منهما 1.5V مربوطتان على التوازي: <span class="eq">emf<sub>total</sub> = 1.5 V</span> (تساوي فولطية كل منهما).'))
 +B(H('قارن')+`<table><thead><tr><th>طريقة الربط</th><th>emf لخليتين 1.5V</th><th>الفائدة</th></tr></thead><tbody><tr><td style="font-family:var(--f-ar)">توالي</td><td>3 V</td><td style="font-family:var(--f-ar)">فولطية أكبر</td></tr><tr><td style="font-family:var(--f-ar)">توازي</td><td>1.5 V</td><td style="font-family:var(--f-ar)">تيار أكبر</td></tr></tbody></table>`),
fx:()=>fig('f16','fig. 40 — خلايا مربوطة على التوازي (+ مع + و − مع −)')+`<div class="ctrl"><label>عدد الخلايا ${seg('n16',[[1,'1'],[2,'2'],[3,'3'],[4,'4']])}</label></div>`+reads([['emf الكلية','r16E'],['توهج المصباح','r16B']])+`<div class="bars"><div class="r"><span>التيار الممكن تجهيزه</span><span class="t"><i id="b16"></i></span><span id="b16t"></span></div></div><div class="note">شريط «التيار الممكن تجهيزه» توضيحي مضاف: يزداد بزيادة عدد الخلايا المتوازية.</div>`,
init(){
 const s=`<g id="c16"></g><path id="rl16" class="w" d="" pathLength="1" style="stroke-dasharray:1;transition:stroke-dashoffset 1s"/><path class="w" d="M310,70 L310,40 L480,40 L480,300 L140,300 L140,70 L170,70"/><g id="g16"></g>${lamp(330,276,'L16')}<text x="410" y="30" class="sv-b" fill="#c0392b" font-size="20">1.5 V</text><text x="320" y="62" class="sv-r">+</text><text x="150" y="62" class="sv-s">−</text>`;
 $('#f16').innerHTML=svg(540,320,s,'خلايا على التوازي');const F=Flow($('#g16'),'M310,70 L310,40 L480,40 L480,300 L140,300 L140,70 L170,70').set(.6);setLamp('L16',.6);let prev=0;
 const set=v=>{const n=+v;let h='';for(let i=0;i<n;i++)h+=`<path class="w" d="M170,${70+i*55} L200,${70+i*55} M276,${70+i*55} L310,${70+i*55}"/>${dot(170,70+i*55)}${dot(310,70+i*55)}`+cellH(200,70+i*55,i);$('#c16').innerHTML=h;
  $$('#c16 .cell').forEach((c,i)=>{if(i>=prev&&!RM)c.animate([{transform:'translateX(-80px)',opacity:0},{transform:'none',opacity:1}],{duration:600,delay:(i-prev)*150,easing:'cubic-bezier(.34,1.56,.64,1)',fill:'backwards'})});prev=n;
  const yb=70+(n-1)*55,rl=$('#rl16');rl.setAttribute('d',`M170,70 L170,${yb} M310,70 L310,${yb}`);rl.style.strokeDashoffset=1;requestAnimationFrame(()=>requestAnimationFrame(()=>rl.style.strokeDashoffset=0));
  $('#r16E').textContent='1.5';$('#r16B').textContent='نفسه';$('#b16').style.width=n*25+'%';$('#b16t').textContent='×'+n};
 ON.n16=set;setSeg('n16',1);set(1);[2,3].forEach((n,k)=>later(()=>{if(prev===n-1){setSeg('n16',n);set(n)}},1500+k*1500));
}});

/* ---------- 17 problems ---------- */
L.push({u:6,pg:'ص 74',en:'Problems',ar:'مسائل الفصل',quiz:'l17',
tx:()=>prob(1,P_('ما مقدار التيار المنساب خلال مقطع عرضي في موصل تعبر خلاله شحنات كهربائية مقدارها <span class="eq">9 μC</span> في زمن قدره <span class="eq">3 μs</span>؟')+`<div class="gp" id="q1f" style="border:1px solid var(--rule)"></div><div class="row"><button class="btn solid" id="q1go">▶ شغّل عبور الشحنات</button></div><div class="row">${inp('p1',3,'I =','A')}${chk('p1','p1s')}</div><div class="sol" id="p1s"><span class="eq">I = Q / t = (9×10⁻⁶ C) / (3×10⁻⁶ s) = 3 A</span></div>`)
 +prob(2,P_('ثلاث مقاومات <span class="eq">R₁ = 3Ω</span> و <span class="eq">R₂ = 6Ω</span> و <span class="eq">R₃ = 9Ω</span> مربوطة على التوازي، والتيار الكلي <span class="eq">I = 11 A</span>. احسب: 1- المقاومة المكافئة. 2- فرق الجهد على طرفي كل مقاومة. 3- التيار المنساب في كل مقاومة.')+`<div class="row">${inp('p2a',1.636,'R<sub>eq</sub> =','Ω',0.05)}${inp('p2b',18,'V =','V',0.6)}</div><div class="row">${inp('p2c',6,'I₁ =')}${inp('p2d',3,'I₂ =')}${inp('p2e',2,'I₃ =','A')}</div><div class="row">${chk('p2a,p2b,p2c,p2d,p2e','p2s')}</div><div class="sol" id="p2s"><span class="eq">1/R<sub>eq</sub> = 1/3 + 1/6 + 1/9 = (6+3+2)/18 = 11/18</span> ⇐ <span class="eq">R<sub>eq</sub> = 18/11 ≈ 1.6 Ω</span><br><span class="eq">V = I × R<sub>eq</sub> = 11 × 18/11 = 18 V = V₁ = V₂ = V₃</span><br><span class="eq">I₁ = 18/3 = 6 A</span> ، <span class="eq">I₂ = 18/6 = 3 A</span> ، <span class="eq">I₃ = 18/9 = 2 A</span> (المجموع 11 A ✓)</div>`)
 +prob(3,P_('المقاومتان <span class="eq">R</span> و <span class="eq">2Ω</span> رُبطتا على التوالي ثم على طرفي مصدر فرق جهده <span class="eq">12V</span> فانساب تيار <span class="eq">2A</span>. احسب: 1- مقدار المقاومة المجهولة R. 2- فرق الجهد على طرفي كل مقاومة.')+`<div class="row">${inp('p3a',4,'R =','Ω')}${inp('p3b',4,'V<sub>2Ω</sub> =')}${inp('p3c',8,'V<sub>R</sub> =','V')}</div><div class="row">${chk('p3a,p3b,p3c','p3s')}</div><div class="sol" id="p3s"><span class="eq">R<sub>eq</sub> = V / I = 12 / 2 = 6 Ω</span> ⇐ <span class="eq">R = R<sub>eq</sub> − 2 = 6 − 2 = 4 Ω</span><br><span class="eq">V<sub>2Ω</sub> = I × 2 = 2 × 2 = 4 V</span> ، <span class="eq">V<sub>R</sub> = I × R = 2 × 4 = 8 V</span> (المجموع 12 V ✓)</div>`),
fx:()=>fig('q2f','السؤال الثاني — تظهر القيم عند عرض الحل')+fig('q3f','السؤال الثالث — تظهر القيم عند عرض الحل'),
init(){
 const q1=`${cyl(40,70,460,60,'#d8b58a')}<ellipse cx="270" cy="70" rx="15" ry="30" fill="rgba(192,57,43,.15)" stroke="#c0392b" stroke-width="1.5" stroke-dasharray="4 3"/><text x="270" y="122" text-anchor="middle" class="sv-a" font-size="12">المقطع العرضي</text><g id="q1g"></g>
 <text x="40" y="22" class="sv-s" id="q1t">t = 0 μs</text><text x="500" y="22" text-anchor="end" class="sv-s" id="q1q">Q = 0 μC</text>`;
 $('#q1f').innerHTML=svg(540,135,q1,'شحنات تعبر مقطعاً');const g=$('#q1g'),D=[];for(let i=0;i<14;i++){const c=document.createElementNS(NS,'circle');c.setAttribute('r',4);c.setAttribute('fill','#c0392b');g.appendChild(c);D.push({c,x:50+i*32,y:50+Math.random()*40})}
 let run=0,T=0,passed=0;tick(dt=>{D.forEach(d=>{if(run)d.x+=110*dt;if(d.x>490)d.x=50;d.c.setAttribute('cx',d.x.toFixed(1));d.c.setAttribute('cy',d.y)});if(run){T+=dt;const k=Math.min(1,T/3);$('#q1t').textContent=`t = ${fmt(3*k,1)} μs`;$('#q1q').textContent=`Q = ${fmt(9*k,1)} μC`;if(k>=1)run=0}});
 $('#q1go').addEventListener('click',()=>{T=0;run=1});
 parFig('q2f',18,[3,6,9],true);
 const s3=`${wire('M60,164 L60,70 L150,70 M250,70 L320,70 M420,70 L500,70 L500,270 L60,270 L60,176')}<g id="q3g"></g>${battV(60,170)}<text x="96" y="210" class="sv-a">12 V</text><rect x="150" y="58" width="100" height="24" fill="#f4f1ea"/>${zig(150,250,70)}<rect x="320" y="58" width="100" height="24" fill="#f4f1ea"/>${zig(320,420,70)}
 <text x="200" y="104" text-anchor="middle" class="sv-m" id="q3r">R = ?</text><text x="370" y="104" text-anchor="middle" class="sv-m">2Ω</text><text x="285" y="240" text-anchor="middle" class="sv-r">I = 2 A</text>
 <g id="q3l" class="fd"><path d="M150,40 v-10 h100 v10 M320,40 v-10 h100 v10" fill="none" stroke="#c0392b"/><text x="200" y="22" text-anchor="middle" class="sv-r">V<tspan font-size="10">R</tspan> = 8V</text><text x="370" y="22" text-anchor="middle" class="sv-r">V<tspan font-size="10">2Ω</tspan> = 4V</text></g>`;
 $('#q3f').innerHTML=svg(540,300,s3,'مقاومتان على التوالي');Flow($('#q3g'),'M60,164 L60,70 L500,70 L500,270 L60,270 L60,176').set(.8);
 document.querySelector('[data-sol="p2s"]').addEventListener('click',()=>{const o=!$('#p2s').classList.contains('on');[0,1,2].forEach(k=>$('#q2fi'+k).classList.toggle('on',o));$('#q2fI').classList.toggle('on',o)});
 document.querySelector('[data-sol="p3s"]').addEventListener('click',()=>{const o=!$('#p3s').classList.contains('on');$('#q3l').classList.toggle('on',o);$('#q3r').textContent=o?'R = 4Ω':'R = ?'});
}});

/* ---------- 18 final ---------- */
const SUMMARY=[['(a)','قانون أوم: <span class="eq">R = V / I</span> ، والأوم مقاومة موصل فرق جهده 1V ويمر فيه 1A. تقاس المقاومة بالأميتر والفولطميتر، أو مباشرة بالأوميتر والمقاومة مفصولة عن الدائرة.'],
 ['(b)','تتوقف المقاومة على: درجة الحرارة، وطول الموصل (طردياً)، ومساحة مقطعه (عكسياً)، ونوع مادته: <span class="eq">R ∝ L / A</span>.'],
 ['(c)','التوالي: <span class="eq">I = I₁ = I₂</span> ، <span class="eq">V = V₁ + V₂</span> ، <span class="eq">R<sub>eq</sub> = R₁ + R₂</span> — مسرب واحد، وتلف مصباح يطفئ الجميع.'],
 ['(d)','التوازي: <span class="eq">V = V₁ = V₂</span> ، <span class="eq">I = I₁ + I₂</span> ، <span class="eq">1/R<sub>eq</sub> = 1/R₁ + 1/R₂</span> — عدة مسارب، وهي طريقة ربط الأجهزة المنزلية.'],
 ['(e)','الدائرة القصيرة: مسار مقاومته صغيرة جداً يسلكه معظم التيار. لا تربط الأميتر مباشرة بين قطبي المصدر.'],
 ['(f)','الخلايا على التوالي: emf الكلية = مجموع emf الخلايا (فولطية أكبر). على التوازي: emf الكلية = emf خلية واحدة (تيار أكبر).']];
L.push({u:6,pg:'ص 60–74',en:'Final check',ar:'الاختبار النهائي والخلاصة',full:true,
tx:()=>`<div class="lg"><div class="tx">${B(H('Partial Details · الخلاصة')+`<ul class="sumlist">${SUMMARY.map(([l,t],i)=>`<li style="--i:${i}"><span class="lt">${l}</span><span>${t}</span></li>`).join('')}</ul><div class="row" style="margin-top:12px"><button class="btn solid" id="copy">انسخ ملخص الدراسة</button><span class="msg" id="copym"></span></div>`)}</div>
 <div class="tx" style="border:0">${B(H('نتيجتك')+`<div class="reads" style="border:1px solid var(--rule)"><div><span class="k">الاختبار النهائي</span><span class="v" id="fsc">0 / 6</span></div><div><span class="k">كل أسئلة الكورس</span><span class="v" id="asc">0</span></div></div><p id="fmsg" style="margin-top:12px"></p>`)}</div></div>
 ${['f1','f2','f3','f4','f5','f6'].map(quiz).join('')}
 <footer class="note" style="border-top:1px solid var(--ink);padding:20px 34px;font:13px/2 var(--f-ar)"><b>المصدر:</b> كتاب الفيزياء للصف الثالث المتوسط — الفصل الثالث، البنود 8-3 إلى 11-3 (الصفحات 60–74). النصوص والأنشطة والأدوات والخطوات والاستنتاجات والأمثلة والمسائل مأخوذة من الكتاب.<br><b>أُضيف لهذا الكورس (ليس من الكتاب):</b> إعادة رسم الأشكال وتحريكها، والقيم العددية في التجارب التفاعلية (مذكورة تحت كل تجربة)، وأسئلة التحقق والاختبار النهائي، وتمرين التصنيف، ومثلث قانون أوم، والمختبر الحر، وتعريفات المصطلحات المنبثقة، وشريط التيار الممكن في توازي الخلايا.<br><b>أُعدّ لـ:</b> [اسم المدرّس / المدرسة]</footer>`,
init(){$('#copy').addEventListener('click',()=>{const t='ملخص: المقاومة الكهربائية وقانون أوم\n'+SUMMARY.map(([l,x])=>l+' '+x.replace(/<[^>]+>/g,'')).join('\n');const m=$('#copym');
 const done=()=>{m.className='msg ok';m.textContent='تم النسخ.'};if(navigator.clipboard)navigator.clipboard.writeText(t).then(done,()=>{m.className='msg no';m.textContent='تعذّر النسخ، حدّد النص وانسخه يدوياً.'});else{m.textContent='حدّد النص وانسخه يدوياً.'}});finalScore()}
});
function finalScore(){const f=$('#fsc');if(!f)return;const ids=['f1','f2','f3','f4','f5','f6'],ans=ids.filter(i=>ST.quiz[i]),ok=ans.filter(i=>ST.quiz[i].first).length;f.textContent=`${ok} / 6`;
 const all=Object.keys(QZ).filter(i=>ST.quiz[i]);$('#asc').textContent=`${all.filter(i=>ST.quiz[i].first).length} / ${Object.keys(QZ).length}`;
 $('#fmsg').textContent=ans.length<6?`بقي ${6-ans.length} من 6 أسئلة.`:ok>=5?'ممتاز! أتقنت الفصل.':ok>=3?'جيد. راجع الدروس التي أخطأت في أسئلتها.':'راجع الدروس من جديد، ثم أعد المحاولة بعد إعادة الضبط.'}

/* =================== QUIZZES =================== */
Object.assign(QZ,{
 l1:{q:'موصل فرق الجهد بين طرفيه 1V ويمر فيه تيار 1A. مقاومته:',o:['1 Ω','2 Ω','0 Ω'],a:0,e:'هذا تعريف الأوم: R = V/I = 1/1 = 1 Ω.'},
 l2:{q:'في نشاط قياس المقاومة، كيف يُربط الأميتر والفولطميتر؟',o:['الأميتر على التوالي مع المقاومة، والفولطميتر على التوازي بين طرفيها','الأميتر على التوازي، والفولطميتر على التوالي','كلاهما على التوالي مع المقاومة'],a:0,e:'الأميتر يقيس التيار المار في المقاومة فيُربط على التوالي، والفولطميتر يقيس فرق الجهد بين طرفيها فيُربط على التوازي.'},
 l3:{q:'عند قياس مقاومة بجهاز الأوميتر يجب أن تكون المقاومة:',o:['موصولة بدائرة مغلقة يمر فيها تيار','غير موصولة بدائرة كهربائية','مربوطة على التوالي مع بطارية'],a:1,e:'يتوجب أن تكون المقاومة المطلوب قياسها غير موصولة بدائرة كهربائية (أو في دائرة مفتوحة I = 0).'},
 l4:{q:'عند تسخين سلك نحاس مربوط على التوالي مع مصباح، فإن توهج المصباح:',o:['يزداد لأن مقاومة النحاس تقل','يقل لأن مقاومة النحاس تزداد فيقل التيار','لا يتغير لأن مقاومة النحاس ثابتة'],a:1,e:'المواد الموصلة النقية كالنحاس تزداد مقاومتها بارتفاع درجة الحرارة، فيقل تيار الدائرة ويقل التوهج.'},
 l5:{q:'عند تحريك الماسكين نحو بعضهما على سلك النيكل كروم، قراءة الأميتر:',o:['تزداد لأن طول السلك المستعمل يقل فتقل مقاومته','تقل لأن المقاومة تزداد','لا تتغير'],a:0,e:'المقاومة تتناسب طردياً مع الطول؛ تقصير السلك يقلل المقاومة فيزداد التيار والتوهج.'},
 l6:{q:'سلكان من المادة نفسها وبالطول نفسه، مساحة مقطع الثاني ضعف الأول. مقاومة الثاني:',o:['ضعف مقاومة الأول','تساوي مقاومة الأول','نصف مقاومة الأول'],a:2,e:'المقاومة تتناسب عكسياً مع مساحة المقطع، فمضاعفة المقطع تنصّف المقاومة.'},
 l7:{q:'سلكان من الحديد والفضة متماثلان في الطول والمقطع ودرجة الحرارة. أيهما مقاومته أكبر؟',o:['سلك الفضة','سلك الحديد','متساويان'],a:1,e:'المقاومة خاصية للمادة، ومقاومة الحديد أكبر من مقاومة الفضة المماثلة له.'},
 l8:{q:'مقاومتان 4Ω و 6Ω مربوطتان على التوالي. المقاومة المكافئة:',o:['10 Ω','2.4 Ω','24 Ω'],a:0,e:'في التوالي Req = R₁ + R₂ = 4 + 6 = 10 Ω.'},
 l9:{q:'بزيادة عدد المصابيح المربوطة على التوالي، توهج كل مصباح:',o:['يزداد','يقل','لا يتغير'],a:1,e:'تزداد المقاومة المكافئة فيقل تيار الدائرة، فيقل توهج كل مصباح.'},
 l10:{q:'مقاومتان 6Ω و 3Ω مربوطتان على التوازي. المقاومة المكافئة:',o:['9 Ω','2 Ω','4.5 Ω'],a:1,e:'1/Req = 1/6 + 1/3 = 3/6 ⇐ Req = 2 Ω، وهي أصغر من أصغر مقاومة.'},
 l11:{q:'عند إضافة مصباح ثالث على التوازي، توهج كل مصباح:',o:['يقل','لا يتغير','يصبح صفراً'],a:1,e:'فرق الجهد على كل مصباح يبقى مساوياً لفرق جهد المصدر، فلا يتغير توهجه، بينما يزداد التيار الرئيسي.'},
 l12:{q:'لماذا تُربط الأجهزة الكهربائية المنزلية على التوازي؟',o:['لأن تلف أحدها أو إطفاءه لا يقطع التيار عن البقية','لأن التيار يكون متساوياً في جميع الأجهزة','لأن المقاومة المكافئة تزداد بزيادة الأجهزة'],a:0,e:'في التوازي كل جهاز متصل مباشرة بالمصدر عبر فرعه الخاص، فتوقف فرع لا يؤثر في الفروع الأخرى.'},
 l13:{q:'في المثال المحلول (6 و 9 و 18 أوم على التوازي)، في أي مقاومة يمر أكبر تيار؟',o:['18 Ω','9 Ω','6 Ω'],a:2,e:'فرق الجهد متساوٍ على الفروع، فالتيار I = V/R أكبر في أصغر مقاومة: 18/6 = 3 A.'},
 l14:{q:'عند ربط سلك غليظ بين طرفي أحد مصباحين على التوالي، يصبح توهج المصباح الآخر:',o:['أقل من السابق','أكبر من السابق','صفراً'],a:1,e:'تقل المقاومة المكافئة للدائرة فيزداد التيار، فيتوهج المصباح الآخر أكثر.'},
 l15:{q:'ثلاث خلايا متماثلة emf كلٍّ منها 1.5V مربوطة على التوالي. emf الكلية:',o:['1.5 V','4.5 V','0.5 V'],a:1,e:'على التوالي تُجمع: 1.5 + 1.5 + 1.5 = 4.5 V.'},
 l16:{q:'ما فائدة ربط الخلايا على التوازي؟',o:['الحصول على فولطية أكبر','الحصول على تيار أكبر مع بقاء الفولطية مساوية لفولطية خلية واحدة','تقليل تيار الدائرة'],a:1,e:'في التوازي emf الكلية تساوي emf الخلية الواحدة، مع إمكانية تجهيز الدائرة بتيار أكبر.'},
 l17:{q:'في السؤال الثالث، لماذا نطرح 2Ω من 6Ω لإيجاد R؟',o:['لأن المقاومتين على التوالي فـ Req = R + 2','لأن المقاومتين على التوازي','لأن التيار يتوزع بين المقاومتين'],a:0,e:'في التوالي Req = R₁ + R₂، و Req = V/I = 12/2 = 6Ω، إذن R = 6 − 2 = 4Ω.'},
 f1:{q:'وحدة قياس المقاومة الكهربائية هي:',o:['الفولط','الأوم','الأمبير'],a:1,e:'تقاس المقاومة بالأوم ورمزه Ω.'},
 f2:{q:'موصل فرق الجهد بين طرفيه 12V ويمر فيه تيار 3A. مقاومته:',o:['36 Ω','0.25 Ω','4 Ω'],a:2,e:'R = V/I = 12/3 = 4 Ω.'},
 f3:{q:'تصبح بعض المواد فائقة التوصيل عند:',o:['انخفاض درجة حرارتها انخفاضاً كبيراً','ارتفاع درجة حرارتها كثيراً','زيادة طولها'],a:0,e:'انخفاض درجة حرارة بعض المواد انخفاضاً كبيراً يجعلها فائقة التوصيل.'},
 f4:{q:'من المواد التي تبقى مقاومتها ثابتة تقريباً مهما تغيرت درجة حرارتها:',o:['النحاس','المنكانين','الكاربون'],a:1,e:'المنكانين والكونستنتان مقاومتهما ثابتة تقريباً، بينما النحاس تزداد مقاومته والكاربون تقل بالتسخين.'},
 f5:{q:'بزيادة عدد المصابيح المربوطة على التوازي، فإن التيار الرئيسي في الدائرة:',o:['يزداد','يقل','لا يتغير'],a:0,e:'التيار الرئيسي يساوي مجموع تيارات الفروع، وتقل المقاومة المكافئة بزيادة عددها.'},
 f6:{q:'خليتان متماثلتان emf كلٍّ منهما 1.5V مربوطتان على التوازي. emf الكلية:',o:['3 V','1.5 V','0.75 V'],a:1,e:'على التوازي emf الكلية تساوي emf الخلية الواحدة: 1.5 V.'}
});
L.forEach((l,i)=>{if(l.quiz&&QZ[l.quiz])QZ[l.quiz].l=i});

/* =================== ROUTER =================== */
const FIN=L.length-1;
const isDone=i=>i===FIN?['f1','f2','f3','f4','f5','f6'].every(k=>ST.quiz[k]):L[i].quiz?!!ST.quiz[L[i].quiz]:!!ST.done[i];
function status(){let n=0;for(let i=1;i<L.length;i++)if(isDone(i))n++;$('#doneN').textContent=n;$('#totN').textContent=L.length-1;$('#pfill').style.width=(n/(L.length-1)*100)+'%';
 const a=Object.keys(QZ).filter(k=>ST.quiz[k]);$('#score').textContent=`${a.filter(k=>ST.quiz[k].first).length} / ${a.length}`;
 $$('#side a').forEach(x=>x.classList.toggle('done',isDone(+x.dataset.i)));finalScore()}
function side(){let h='',u=-1;L.forEach((l,i)=>{if(l.u!==u){u=l.u;h+=`<h3>${String(u).padStart(2,'0')} · ${U[u]}</h3>`}h+=`<a href="#l${i}" data-i="${i}"><span class="ck"></span><span>${l.ar}<small>${l.en} · ${l.pg}</small></span></a>`});$('#side').innerHTML=h}
let CUR=-1;
function go(i,push=true){i=clamp(i|0,0,FIN);clearScene();hideTip();CUR=i;const l=L[i],st=$('#stage');let h='';
 if(l.cover)h=l.tx();
 else{const no=String(i).padStart(2,'0');
  h=`<header class="lh"><div class="tag"><span class="lbl">Lesson ${no} / ${FIN}</span><span class="lbl red">${U[l.u]}</span><span class="pg">${l.pg}</span></div><div><h1>${l.ar}</h1></div><div class="big${l.en.length>9?' long':''}" aria-hidden="true">${l.en.split('').map((c,k)=>`<span style="animation-delay:${k*40}ms">${c===' '?'&nbsp;':c}</span>`).join('')}</div><div class="no">${no}</div></header>`;
  h+=l.full?l.tx():`<div class="lg"><div class="tx">${l.tx()}</div><div class="fx"><div class="fx-in">${l.fx()}</div></div></div>${l.quiz?quiz(l.quiz):''}`}
 const p=L[i-1],n=L[i+1];h+=`<nav class="pnav"><button data-go="${i-1}" ${p?'':'disabled'}><small>→ السابق</small>${p?p.ar:''}</button><button data-go="${i+1}" ${n?'':'disabled'}><small>التالي ←</small>${n?n.ar:''}</button></nav>`;
 st.innerHTML=`<div class="page">${h}</div>`;$$('.blk',st).forEach((b,k)=>b.style.setProperty('--i',k));
 try{l.init&&l.init()}catch(e){console.error('lesson '+i,e)}
 $$('[data-quiz]',st).forEach(q=>renderQuiz(q.dataset.quiz));
 const sl=$('.steps',st);if(sl&&STEP[sl.id])later(()=>{if(STEP[sl.id].i<=0)STEP[sl.id].run()},1400);
 if(!l.quiz&&!l.full){ST.done[i]=1;save()}
 $$('#side a').forEach(a=>a.classList.toggle('cur',+a.dataset.i===i));const ca=$(`#side a[data-i="${i}"]`);if(ca)ca.scrollIntoView({block:'nearest'});
 $('#side').classList.remove('open');document.documentElement.style.scrollBehavior='auto';scrollTo(0,0);
 if(push&&location.hash!=='#l'+i)history.replaceState(null,'','#l'+i);status()}
document.addEventListener('click',e=>{const g=e.target.closest('[data-go]');if(g){e.preventDefault();go(+g.dataset.go);return}
 const a=e.target.closest('#side a');if(a){e.preventDefault();go(+a.dataset.i);return}
 const d=e.target.closest('[data-der]');if(d){const rows=$$('#'+d.dataset.der+' div');if(d.dataset.a==='all')rows.forEach(r=>r.classList.add('on'));else{const k=rows.findIndex(r=>!r.classList.contains('on'));if(k>=0)rows[k].classList.add('on');else rows.forEach(r=>r.classList.remove('on'))}}});
addEventListener('hashchange',()=>{const m=location.hash.match(/^#l(\d+)$/);if(m&&+m[1]!==CUR)go(+m[1],false)});
addEventListener('keydown',e=>{if(e.target.closest('input,textarea,select'))return;if(e.key==='ArrowLeft'&&CUR<FIN)go(CUR+1);else if(e.key==='ArrowRight'&&CUR>0)go(CUR-1)});
$('#menu').addEventListener('click',e=>{e.stopPropagation();$('#side').classList.toggle('open')});
document.addEventListener('click',e=>{if(!e.target.closest('#side,#menu'))$('#side').classList.remove('open')},true);
$('#reset').addEventListener('click',e=>{const b=e.currentTarget;if(!b.dataset.arm){b.dataset.arm=1;b.textContent='اضغط مرة أخرى للتأكيد';later(()=>{delete b.dataset.arm;b.textContent='إعادة ضبط'},3000);setTimeout(()=>{if(b.dataset.arm){delete b.dataset.arm;b.textContent='إعادة ضبط'}},3000);return}
 delete b.dataset.arm;b.textContent='إعادة ضبط';try{localStorage.removeItem(KEY)}catch(x){}ST={done:{},quiz:{}};go(CUR)});
side();{const m=location.hash.match(/^#l(\d+)$/);go(m?+m[1]:0,false)}
}
</script>
</body>
</html>


/* ---------- 6 cross-section area ---------- */
L.push({u:2,pg:'ص 63–64',en:'Cross-section',ar:'العوامل: 3- مساحة المقطع العرضي',quiz:'l6',
tx:()=>B(P_(`<b style="color:#2f8f3a">3- مساحة المقطع العرضي للموصل:</b> تتناسب مقاومة الموصل عكسياً مع ${gl('area','مساحة مقطعه العرضي')} (تقل مقاومة الموصل بازدياد مساحة مقطعه). لاحظ الشكل (28).`)+`<div class="gp" id="f28" style="border:1px solid var(--rule)"></div><div class="note" style="text-align:center">الشكل (28) — السلك الأغلظ مقاومته أصغر، فيمر فيه تيار أكبر</div>`)
 +B(act('العلاقة بين مقاومة الموصل ومساحة مقطعه العرضي',`<b>أدوات النشاط:</b>${tools(['بطارية فولطيتها مناسبة','سلكان متماثلان من النيكل كروم','مصباح كهربائي','أميتر','أسلاك توصيل','مفتاح كهربائي'])}<b style="display:block;margin-top:12px">الخطوات:</b>
 ${stepsL(['نربط دائرة كهربائية عملية متوالية الربط تحتوي البطارية والمصباح والأميتر والمفتاح وأحد سلكي النيكل كروم، الشكل (29).','نغلق المفتاح ونلاحظ توهج المصباح ونسجّل قراءة الأميتر.','نفتح الدائرة، ثم نجدل السلكين معاً فنحصل على سلك مساحة مقطعه ضعف مساحة مقطع السلك الواحد (2A)، ونربطه في الدائرة نفسها، الشكل (30).','نغلق المفتاح، نلاحظ ازدياد توهج المصباح وازدياد قراءة الأميتر. وتفسير ذلك هو ازدياد التيار المنساب في الدائرة بنقصان مقاومة الموصل نتيجة ازدياد مساحة مقطعه العرضي.'],'st6')}`))
 +B(concl('نستنتج من هذا النشاط أن مقاومة الموصل (R) تتناسب عكسياً مع مساحة مقطعه العرضي (A) بثبوت العوامل الأخرى.')),
fx:()=>fig('f6','fig. 29 · 30 — سلك واحد، ثم سلكان مجدولان (2A)')+reads([['مساحة المقطع','r6A'],['مقاومة السلك (Ω)','r6R'],['قراءة الأميتر (A)','r6I'],['توهج المصباح %','r6B']])+`<div class="note">مقاومة السلك الواحد 8Ω، والمصباح 4Ω، والبطارية 6V: قيم توضيحية مضافة.</div>`,
init(){
 const f28=`${cyl(60,40,360,10,'#d8b58a')}<text x="440" y="45" class="sv-m">A → R</text><g id="g28a"></g>${cyl(60,105,360,30,'#d8b58a')}<text x="440" y="110" class="sv-m">2A → R/2</text><g id="g28b"></g>`;
 $('#f28').innerHTML=svg(500,135,f28,'سلكان بمقطعين مختلفين');Flow($('#g28a'),'M60,40 L420,40',{gap:22,r:2.4,k:70}).set(.5);
 const fb=$('#g28b');Flow(fb,'M60,97 L420,97',{gap:22,r:2.4,k:70}).set(1);Flow(fb,'M60,113 L420,113',{gap:22,r:2.4,k:70}).set(1);
 const s=`${wire('M40,50 L104,50','d')}${wire('M116,50 L500,50 L500,230 L440,230','d')}${wire('M40,50 L40,230 L55,230','d')}${wire('M90,230 L100,230','d')}<g id="g6"></g>
 ${battH(110,50)}<text x="110" y="90" text-anchor="middle" class="sv-a">بطارية</text>${lamp(250,26,'L6')}${meter(390,50,'A','m6A',22)}<text x="390" y="92" text-anchor="middle" class="sv-a">أميتر</text>
 ${sw(55,90,230,'sw6')}<text x="72" y="262" text-anchor="middle" class="sv-a" font-size="11">مفتاح</text>
 <rect x="94" y="216" width="12" height="30" fill="#5a5048"/><rect x="434" y="216" width="12" height="30" fill="#5a5048"/>
 <line x1="100" y1="228" x2="440" y2="228" stroke="#8b6a4a" stroke-width="5"/>
 <g id="w6b" style="transition:transform 1.4s var(--spring),opacity .6s;transform:translateY(70px);opacity:0"><line x1="100" y1="236" x2="440" y2="236" stroke="#8b6a4a" stroke-width="5"/></g>
 <g id="tw6" class="fd"><line x1="100" y1="232" x2="440" y2="232" stroke="url(#twist)" stroke-width="13" opacity=".55"/></g>
 <text id="t6" x="270" y="275" text-anchor="middle" class="sv-a">سلك نيكل كروم واحد (A)</text>`;
 $('#f6').innerHTML=svg(540,300,s,'دائرة مساحة المقطع');
 const F=Flow($('#g6'),'M104,50 L40,50 L40,230 L500,230 L500,50 L116,50');
 const S={two:0,c:0};
 const up=()=>{const R=S.two?4:8,I=S.c?6/(4+R):0,b=clamp((I/1)**2*1.15,0,1);F.set(I*1.4);setLamp('L6',b);setMeter('m6A',I/1);setSw('sw6',S.c);
  $('#r6A').textContent=S.two?'2A':'A';cnt($('#r6R'),R,0);cnt($('#r6I'),I,2);cnt($('#r6B'),Math.round(b*100),0);
  $('#w6b').style.transform=S.two?'translateY(0)':'translateY(70px)';$('#w6b').style.opacity=S.two?1:0;$('#tw6').classList.toggle('on',!!S.two);$('#t6').textContent=S.two?'سلكان مجدولان: مساحة المقطع 2A':'سلك نيكل كروم واحد (A)'};
 const St=Stepper('st6',4,i=>{on('#f6 .wd');S.two=i>=2?1:0;S.c=(i===1||i===3)?1:0;up()});St.wait=3200;
 up();later(()=>St.go(0),400);
}});

/* ---------- 7 material ---------- */
L.push({u:2,pg:'ص 65',en:'Material',ar:'العوامل: 4- نوع مادة الموصل',quiz:'l7',
tx:()=>B(P_('<b style="color:#2f8f3a">4- نوع مادة الموصل:</b> المقاومة خاصية فيزيائية للمادة، فمقاومة سلك من الحديد أكبر من مقاومة سلك من الفضة مماثل له في الطول ومساحة المقطع العرضي وبدرجة الحرارة نفسها. لاحظ الشكل (31).'))
 +B(P_('في الشكل تتحرك الإلكترونات (النقاط الحمراء) خلال كل سلك، وتصطدم بذرات المادة. لاحظ أن الإلكترونات في الحديد تُعاق أكثر، فيعبر عدد أقل منها في الزمن نفسه.'))
 +B(H('نستنتج مما سبق')+`<div class="box gr">المقاومة ∝ ${frac('طول الموصل','مساحة المقطع العرضي')}</div><div class="box pk"><span class="eq" style="font-size:22px">R ∝ </span>${frac('<span class="eq">L</span>','<span class="eq">A</span>')}</div>`+P_('بثبوت نوع المادة ودرجة الحرارة.'))
 +B(H('مستكشف العوامل')+P_('غيّر الطول ومساحة المقطع ونوع المادة تحت الشكل، وراقب المقاومة. ضاعف الطول ← تتضاعف المقاومة. ضاعف المقطع ← تنتصف المقاومة.'))
 +B(`<div class="dyk"><h5>هل تعلم؟</h5><p>توجد داخل خزان الوقود للمركبات عوامة تعمل على تغيير مقدار المقاومة التي تتحكم في مقدار التيار المنساب في مقياس الوقود. عندما يكون مستوى الوقود مرتفعاً يسري تيار أكبر مسبباً انحرافاً أكبر لمؤشر مقياس الوقود، والعكس صحيح.</p></div><div class="gp" id="fuel" style="border:1px solid var(--rule)"></div><div class="ctrl" style="border:1px solid var(--rule);border-top:0"><label for="fl">كمية الوقود <input type="range" id="fl" min="0" max="100" value="70"><span class="num" id="flv">70%</span></label></div>`),
fx:()=>fig('f7','fig. 31 — سلك حديد وسلك فضة متماثلان في الطول والمقطع ودرجة الحرارة')+`<div class="figbox gp" id="f7b"></div><div class="ctrl"><label for="L7">الطول <input type="range" id="L7" min="1" max="4" step="1" value="2"><span class="num" id="L7v">2L</span></label><label for="A7">المقطع <input type="range" id="A7" min="1" max="4" step="1" value="1"><span class="num" id="A7v">1A</span></label><label>المادة ${seg('m7',[[0,'نيكل كروم'],[1,'حديد'],[2,'فضة']])}</label></div>`+reads([['L ÷ A','r7r'],['مقاومة السلك (Ω)','r7R'],['التيار (A)','r7I']])+`<div class="note">نسب المقاومة (فضة 1، حديد 6، نيكل كروم 65) تقريبية ومضافة للتوضيح؛ بطارية 6V ومصباح 5Ω.</div>`,
init(){
 const bars=[{n:'Iron · حديد',y:70,p:2.6,c:'#9a9690'},{n:'Silver · فضة',y:190,p:.45,c:'#d9d9dc'}];
 let s='';bars.forEach((b,k)=>{s+=`<text x="60" y="${b.y-42}" class="sv-m">${b.n}</text><rect x="60" y="${b.y-30}" width="420" height="60" rx="4" fill="${b.c}" stroke="${SEP}"/><rect x="60" y="${b.y-30}" width="420" height="60" fill="url(#hatch)" opacity=".3"/>`;
  for(let i=0;i<14;i++)for(let j=0;j<3;j++)s+=`<circle cx="${78+i*30+(j%2)*15}" cy="${b.y-18+j*18}" r="${k?4:5.2}" fill="${k?'#b8b8be':'#6e6862'}" stroke="${SEP}" stroke-width=".5"/>`;
  s+=`<g id="el${k}"></g><text x="490" y="${b.y+5}" class="sv-r" id="ct${k}">0</text>`});
 s+=`<text x="490" y="20" class="sv-m">passes</text><text x="270" y="258" text-anchor="middle" class="sv-a">R<tspan class="eq"> (حديد) </tspan>&gt; R<tspan> (فضة)</tspan></text>`;
 $('#f7').innerHTML=svg(540,270,s,'إلكترونات في سلكي حديد وفضة');
 bars.forEach((b,k)=>{const g=$('#el'+k),E=[];let cntv=0;for(let i=0;i<9;i++){const c=document.createElementNS(NS,'circle');c.setAttribute('r',3.4);c.setAttribute('fill','#c0392b');g.appendChild(c);E.push({c,x:60+Math.random()*420,y:b.y-24+Math.random()*48,sl:0})}
  tick(dt=>{E.forEach(e=>{if(e.sl>0)e.sl-=dt;else if(Math.random()<b.p*dt){e.sl=.35;e.y=clamp(e.y+(Math.random()-.5)*16,b.y-26,b.y+26)}const v=RM?0:(e.sl>0?-14:120);e.x+=v*dt;if(e.x>480){e.x=60;cntv++;$('#ct'+k).textContent=cntv}if(e.x<60)e.x=60;
   e.c.setAttribute('cx',e.x.toFixed(1));e.c.setAttribute('cy',(e.y+(e.sl>0?Math.sin(e.sl*60)*2:0)).toFixed(1));e.c.setAttribute('fill',e.sl>0?'#151515':'#c0392b')})})});
 // explorer wire
 const RHO=[65,6,1],COL=['#b07a4a','#8f8a84','#cfcfd4'],S={L:2,A:1,m:0};
 const up=()=>{const Rw=5/65*RHO[S.m]*S.L/S.A,I=6/(5+Rw),b=clamp((I/1.2)**2,0,1),len=90*S.L,d=6+6*S.A;
  $('#f7b').innerHTML=svg(540,120,`${cyl(40,60,len,d,COL[S.m])}<line x1="40" y1="${60+d/2+14}" x2="${40+len}" y2="${60+d/2+14}" stroke="#c0392b" marker-start="url(#arr)" marker-end="url(#arr)"/><text x="${40+len/2}" y="${60+d/2+30}" text-anchor="middle" class="sv-r">${S.L}L</text><text x="${40+len+12}" y="${64}" class="sv-r">${S.A}A</text>`,'السلك');
  $('#L7v').textContent=S.L+'L';$('#A7v').textContent=S.A+'A';$('#r7r').textContent=fmt(S.L/S.A,2);cnt($('#r7R'),Rw,2);cnt($('#r7I'),I,2)};
 $('#L7').addEventListener('input',e=>{S.L=+e.target.value;up()});$('#A7').addEventListener('input',e=>{S.A=+e.target.value;up()});ON.m7=v=>{S.m=+v;up()};setSeg('m7',0);up();
 // fuel gauge
 const fs=`<rect x="20" y="40" width="170" height="120" rx="8" fill="#fff" stroke="${SEP}" stroke-width="1.4"/><rect id="fq" x="22" y="100" width="166" height="58" fill="#e9b04a" opacity=".75" style="transition:all .5s"/>
 <text x="105" y="34" text-anchor="middle" class="sv-a">خزان الوقود</text>
 <g id="farm" style="transform-origin:170px 52px;transition:transform .5s var(--ease)"><line x1="170" y1="52" x2="70" y2="52" stroke="#151515" stroke-width="2"/><circle cx="70" cy="52" r="10" fill="#f7f2e6" stroke="#151515"/><text x="70" y="56" text-anchor="middle" font-size="8" font-family="Inter Tight">float</text></g>
 <circle cx="170" cy="52" r="4" fill="#151515"/>
 ${zigV(230,40,150,7,6)}<text x="230" y="172" text-anchor="middle" class="sv-a" font-size="11">مقاومة متغيرة</text>
 <g id="fw" style="transition:transform .5s var(--ease)"><path d="M250,95 l-12,0" stroke="#c0392b" stroke-width="2.5" marker-end="url(#arr)"/></g>
 ${wire('M230,40 L230,20 L330,20')}${wire('M250,95 L270,95 L270,150 L330,150')}
 <path d="M340,120 A60,60 0 0 1 460,120" fill="none" stroke="${SEP}" stroke-width="2"/><text x="338" y="138" class="sv-b" font-size="16">E</text><text x="452" y="138" class="sv-b" font-size="16">F</text>
 <g id="fn" style="transform-origin:400px 120px;transition:transform .7s var(--spring)"><line x1="400" y1="120" x2="400" y2="70" stroke="#c0392b" stroke-width="2.4"/></g><circle cx="400" cy="120" r="5" fill="#151515"/><text x="400" y="160" text-anchor="middle" class="sv-a">مقياس الوقود</text><g id="gfl"></g>`;
 $('#fuel').innerHTML=svg(480,180,fs,'مقياس الوقود');const FF=Flow($('#gfl'),'M330,20 L230,20 L230,95 L270,95 L270,150 L330,150',{gap:18,r:2.4,k:60});
 const fu=()=>{const f=+$('#fl').value/100;$('#flv').textContent=Math.round(f*100)+'%';const top=158-f*116;$('#fq').setAttribute('y',top);$('#fq').setAttribute('height',158-top);
  const ang=-35+65*f;$('#farm').style.transform=`rotate(${ang}deg)`;$('#fw').style.transform=`translateY(${(1-f)*50-25}px)`;$('#fn').style.transform=`rotate(${-70+140*f}deg)`;FF.set(.15+f)};
 $('#fl').addEventListener('input',fu);fu();
}});

/* ---------- 8 series ---------- */
L.push({u:3,pg:'ص 66',en:'Series',ar:'1- ربط المقاومات على التوالي',quiz:'l8',
tx:()=>B(P_(`تُربط المقاومات في الدوائر الكهربائية بطريقتين هما: الربط على التوالي، والربط على التوازي.`))
 +B(P_(`<b style="color:#2f8f3a">1- ربط المقاومات على التوالي:</b> عند ربط المقاومتين R₁ و R₂ إحداهما تلو الأخرى، يتوفر <b>مسرب واحد</b> لانسياب التيار الكهربائي. لاحظ الشكل (32). ففي هذا النوع من الربط يكون:`))
 +B(`<div class="der" style="opacity:1"><div class="on">I = I₁ = I₂ <span class="c">……(1)  التيار متساوٍ في جميع المقاومات</span></div><div class="on">V<sub>total</sub> = V₁ + V₂ <span class="c">……(2)</span></div></div>`+P_('إذ إن: V₁ فرق الجهد على طرفي المقاومة الأولى، و V₂ فرق الجهد على طرفي المقاومة الثانية، و V<sub>total</sub> فرق الجهد الكلي بين طرفي المجموعة.'))
 +B(H('اشتقاق المقاومة المكافئة خطوة بخطوة')+`<div class="der" id="d8"><div>V<sub>total</sub> = V₁ + V₂</div><div class="c">من قانون أوم: V = I × R</div><div>I × R<sub>eq</sub> = I₁ × R₁ + I₂ × R₂</div><div>وبما أن I = I₁ = I₂ :</div><div><span class="x">I</span> × R<sub>eq</sub> = <span class="x">I</span> × R₁ + <span class="x">I</span> × R₂</div><div><b>R<sub>eq</sub> = R₁ + R₂ ……(3)</b></div></div><div class="stc"><button class="btn solid" data-der="d8">الخطوة التالية</button><button class="btn" data-der="d8" data-a="all">اعرض الكل</button></div>`)
 +B(concl(`المقاومة ${gl('req','المكافئة')} لمجموعة مقاومات مربوطة على التوالي تساوي مجموع تلك المقاومات، وهي أكبر من أكبر مقاومة في المجموعة.`)),
fx:()=>fig('f8','fig. 32 — مقاومتان مربوطتان على التوالي')+`<div class="act-b" style="padding:12px 20px">${stepsL(['مقاومتان حقيقيتان مربوطتان إحداهما تلو الأخرى مع بطارية.','المخطط الكهربائي: التيار نفسه I يمر في R₁ ثم في R₂، أي I = I₁ = I₂.','فرق الجهد الكلي يتوزع على المقاومتين: V<sub>total</sub> = V₁ + V₂.','المقاومة المكافئة R<sub>eq</sub> = R₁ + R₂ تحل محل المقاومتين وتعطي التيار نفسه.'],'st8')}</div>
 <div class="ctrl"><label for="r81">R₁ <input type="range" id="r81" min="1" max="12" value="4"><span class="num" id="r81v"></span></label><label for="r82">R₂ <input type="range" id="r82" min="1" max="12" value="8"><span class="num" id="r82v"></span></label><label for="v8">V <input type="range" id="v8" min="1" max="24" value="12"><span class="num" id="v8v"></span></label></div>`+reads([['R<sub>eq</sub> (Ω)','r8R'],['I (A)','r8I'],['V₁ (V)','r8a'],['V₂ (V)','r8b']])+`<div class="bars"><div class="r"><span>توزيع الجهد</span><span class="t" style="height:22px"><i id="b8a" class="s"></i><i id="b8b" style="left:auto;right:0"></i></span><span id="b8t"></span></div></div>`,
init(){
 const s=`${wire('M60,164 L60,70 L150,70')}${wire('M250,70 L320,70')}${wire('M420,70 L500,70 L500,270 L60,270 L60,176')}<g id="g8"></g>
 ${battV(60,170)}<text x="96" y="210" class="sv-a">البطارية</text>
 <g id="real8" class="fd on">${resImg(200,70,76)}${resImg(370,70,76,['#2b211b','#b3412e','#7a4a2a','#c9a24a'])}</g>
 <g id="sch8" class="fd"><rect x="150" y="58" width="100" height="24" fill="#f4f1ea"/><rect x="320" y="58" width="100" height="24" fill="#f4f1ea"/>${zig(150,250,70)}${zig(320,420,70)}<text x="200" y="104" text-anchor="middle" class="sv-m" id="t8a">R₁</text><text x="370" y="104" text-anchor="middle" class="sv-m" id="t8b">R₂</text>
  <text x="115" y="60" class="sv-r">I</text><text x="282" y="60" class="sv-r" text-anchor="middle">I₁ = I₂</text><text x="460" y="60" class="sv-r">I</text></g>
 <g id="br8" class="fd"><path d="M150,40 v-10 h100 v10 M320,40 v-10 h100 v10" fill="none" stroke="#c0392b"/><text x="200" y="22" text-anchor="middle" class="sv-r" id="t8v1">V₁</text><text x="370" y="22" text-anchor="middle" class="sv-r" id="t8v2">V₂</text>
  <path d="M150,300 v10 h270 v-10" fill="none" stroke="#151515"/><text x="285" y="328" text-anchor="middle" class="sv-s" id="t8vt">V<tspan font-size="11">total</tspan> = V₁ + V₂</text></g>
 <g id="eq8" class="pp"><rect x="150" y="52" width="270" height="36" fill="#151515"/><text x="285" y="76" text-anchor="middle" font-family="Inter Tight" font-weight="700" font-size="17" fill="#fff" id="t8eq">Req = R₁ + R₂</text></g>`;
 $('#f8').innerHTML=svg(540,340,s,'مقاومتان على التوالي');
 const F=Flow($('#g8'),'M60,164 L60,70 L500,70 L500,270 L60,270 L60,176');
 const S={R1:4,R2:8,V:12,st:0};
 const up=()=>{const Req=S.R1+S.R2,I=S.V/Req,V1=I*S.R1,V2=I*S.R2;F.set(clamp(I/2,.1,1.6));
  $('#r81v').textContent=S.R1+' Ω';$('#r82v').textContent=S.R2+' Ω';$('#v8v').textContent=S.V+' V';cnt($('#r8R'),Req,1);cnt($('#r8I'),I,2);cnt($('#r8a'),V1,2);cnt($('#r8b'),V2,2);
  $('#b8a').style.width=(V1/S.V*100)+'%';$('#b8b').style.width=(V2/S.V*100)+'%';$('#b8t').textContent=S.V+' V';
  $('#t8a').textContent=`R₁ = ${S.R1}Ω`;$('#t8b').textContent=`R₂ = ${S.R2}Ω`;$('#t8v1').textContent=`V₁ = ${fmt(V1,1)}V`;$('#t8v2').textContent=`V₂ = ${fmt(V2,1)}V`;$('#t8eq').textContent=`Req = ${S.R1} + ${S.R2} = ${Req} Ω`};
 const St=Stepper('st8',4,i=>{$('#real8').classList.toggle('on',i===0);$('#sch8').classList.toggle('on',i>=1&&i<3||i===3&&false);$('#sch8').classList.toggle('on',i===1||i===2);$('#br8').classList.toggle('on',i>=2);$('#eq8').classList.toggle('on',i===3)});St.wait=3000;
 ['r81','r82','v8'].forEach((id,k)=>$('#'+id).addEventListener('input',e=>{S[['R1','R2','V'][k]]=+e.target.value;up()}));
 up();later(()=>St.go(0),300);
}});

/* ---------- 9 activity: lamps in series ---------- */
L.push({u:3,pg:'ص 67',en:'Lamps in series',ar:'نشاط: ربط المصابيح على التوالي',quiz:'l9',
tx:()=>B(act('ربط المصابيح الكهربائية على التوالي',`<b>أدوات النشاط:</b>${tools(['ثلاثة مصابيح كهربائية صغيرة متماثلة (a ، b ، c)','بطارية','أسلاك توصيل','مفتاح كهربائي'])}<b style="display:block;margin-top:12px">الخطوات:</b>
 ${stepsL(['نربط المصباح (a) مع البطارية والمفتاح على التوالي.','نغلق المفتاح، نلاحظ توهج المصباح (a).','نفتح المفتاح، ثم نربط المصباح (b) على التوالي مع المصباح (a) في الدائرة.','نغلق المفتاح، نلاحظ أن توهج المصباحين متساوٍ، لكنه أقل من توهج المصباح (a) عندما كان وحده في الدائرة.','نفتح المفتاح، ونربط المصباح الثالث (c) على التوالي مع المصباحين (a) و (b).','نغلق المفتاح، نلاحظ أن توهج المصابيح الثلاثة متساوٍ، لكنه أقل من توهجها في الحالة السابقة.','نرفع أحد المصابيح من الدائرة (أو نفترض تلفه)، نلاحظ انطفاء المصابيح الأخرى.'],'st9')}`))
 +B(concl('عند ربط المصابيح على التوالي: يكون التيار المنساب فيها متساوياً فتتوهج بالمقدار نفسه، ويقل توهجها كلما ازداد عددها لازدياد المقاومة المكافئة ونقصان تيار الدائرة. وعند تلف أحدها أو رفعه تنطفئ جميعها، لأن التيار ينساب في مسرب واحد فتصبح الدائرة مفتوحة.')),
fx:()=>fig('f9','fig. 33 — المصابيح على التوالي')+reads([['عدد المصابيح','r9n'],['R<sub>eq</sub> (Ω)','r9R'],['التيار (A)','r9I'],['توهج كل مصباح','r9B']])+`<div class="note">بطارية 6V ومصابيح متماثلة مقاومة كلٍّ منها 4Ω: قيم توضيحية مضافة. التوهج يتناسب مع مربع التيار.</div>`,
init(){
 const X=[200,310,420];
 const s=`${wire('M60,164 L60,80 L500,80 L500,270 L320,270')}${wire('M270,270 L60,270 L60,176')}<g id="g9"></g>
 <rect id="gap9" x="296" y="72" width="28" height="16" fill="#f4f1ea" style="opacity:0;transition:opacity .3s"/>
 ${battV(60,170)}<text x="96" y="210" class="sv-a">البطارية</text>${sw(270,320,270,'sw9')}<text x="295" y="298" text-anchor="middle" class="sv-a">المفتاح</text>
 ${X.map((x,i)=>`<g id="w9${i}" class="pp" style="transition-delay:.1s"><g id="mv9${i}" style="transition:transform .8s var(--spring)">${lamp(x,56,'L9'+i)}<text x="${x}" y="22" text-anchor="middle" class="sv-b" font-size="16">${'abc'[i]}</text></g></g>`).join('')}`;
 $('#f9').innerHTML=svg(540,310,s,'مصابيح على التوالي');
 const F=Flow($('#g9'),'M60,164 L60,80 L500,80 L500,270 L60,270 L60,176');
 const st=[[1,0,0],[1,1,0],[2,0,0],[2,1,0],[3,0,0],[3,1,0],[3,1,1]];
 const St=Stepper('st9',7,i=>{const[n,c,br]=st[i];const I=c&&!br?6/(4*n):0,lv=I?[.95,.32,.13][n-1]:0;
  for(let k=0;k<3;k++){$('#w9'+k).classList.toggle('on',k<n);setLamp('L9'+k,k<n?lv:0)}
  $('#mv91').style.transform=br?'translate(0,-34px) rotate(-12deg)':'none';$('#gap9').style.opacity=br?1:0;setSw('sw9',c);F.set(I/1.2);
  $('#r9n').textContent=n;cnt($('#r9R'),4*n,0);cnt($('#r9I'),I,2);$('#r9B').textContent=I?['كامل','¼','⅑'][n-1]:'منطفئ'});St.wait=2600;
 later(()=>St.go(0),300);
}});

/* ---------- 10 parallel ---------- */
L.push({u:3,pg:'ص 68',en:'Parallel',ar:'2- ربط المقاومات على التوازي',quiz:'l10',
tx:()=>B(P_(`<b style="color:#2f8f3a">2- ربط المقاومات على التوازي:</b> عند ربط المقاومتين R₁ و R₂ على التوازي يتوفر <b>عدة مسارب</b> لانسياب التيار الكهربائي، ويكون فرق الجهد على طرفي كل مقاومة مساوياً لفرق الجهد الكلي بين طرفي المجموعة. لاحظ الشكل (34). ففي هذا النوع من الربط يكون:`))
 +B(`<div class="der"><div class="on">V = V₁ = V₂ <span class="c">……(1)</span></div><div class="on">I<sub>total</sub> = I₁ + I₂ <span class="c">……(2)  التيار الكلي يساوي مجموع تيارات الفروع</span></div></div>`)
 +B(H('اشتقاق المقاومة المكافئة خطوة بخطوة')+`<div class="der" id="d10"><div>I<sub>total</sub> = I₁ + I₂</div><div class="c">من قانون أوم: I = V ÷ R</div><div>V ÷ R<sub>eq</sub> = V₁ ÷ R₁ + V₂ ÷ R₂</div><div>وبما أن V = V₁ = V₂ ، نقسم الطرفين على V :</div><div><span class="x">V</span>/R<sub>eq</sub> = <span class="x">V</span>/R₁ + <span class="x">V</span>/R₂</div><div><b>1/R<sub>eq</sub> = 1/R₁ + 1/R₂ ……(3)</b></div></div><div class="stc"><button class="btn solid" data-der="d10">الخطوة التالية</button><button class="btn" data-der="d10" data-a="all">اعرض الكل</button></div>`)
 +B(concl('مقلوب المقاومة المكافئة لمجموعة مقاومات مربوطة على التوازي يساوي مجموع مقلوبات تلك المقاومات، وتكون المقاومة المكافئة أصغر من أصغر مقاومة في المجموعة.'))
 +B(H('جرّب')+P_('حرّك منزلقي R₁ و R₂ في الشكل. التيار يتوزع بين الفرعين: الفرع ذو المقاومة الأصغر يمر فيه تيار أكبر، والتيار الكلي يساوي مجموعهما دائماً.')),
fx:()=>fig('f10','fig. 34 — مقاومتان على التوازي (فرق الجهد 12V قيمة توضيحية)')+`<div class="ctrl"><label for="r101">R₁ <input type="range" id="r101" min="2" max="24" value="6"><span class="num" id="r101v"></span></label><label for="r102">R₂ <input type="range" id="r102" min="2" max="24" value="12"><span class="num" id="r102v"></span></label></div>`+reads([['I₁ (A)','r10a'],['I₂ (A)','r10b'],['I الكلي (A)','r10I'],['R<sub>eq</sub> (Ω)','r10R']])+`<div class="bars"><div class="r"><span>I₁</span><span class="t"><i id="b10a" class="s"></i></span><span id="b10at"></span></div><div class="r"><span>I₂</span><span class="t"><i id="b10b" class="s"></i></span><span id="b10bt"></span></div><div class="r"><span>I = I₁ + I₂</span><span class="t"><i id="b10I"></i></span><span id="b10It"></span></div></div>`,
init(){
 const s=`${wire('M60,164 L60,60 L420,60 L420,120')}${wire('M260,60 L260,120')}${wire('M260,240 L260,280 M420,240 L420,280')}${wire('M420,280 L60,280 L60,176')}<g id="g10"></g>
 ${battV(60,170)}<text x="96" y="210" class="sv-a">V = 12 V</text>${dot(260,60)}${dot(260,280)}
 <rect x="248" y="120" width="24" height="120" fill="#f4f1ea"/>${zigV(260,120,240,9,6)}<rect x="408" y="120" width="24" height="120" fill="#f4f1ea"/>${zigV(420,120,240,9,6)}
 <text x="230" y="185" text-anchor="end" class="sv-m" id="t10a">R₁</text><text x="390" y="185" text-anchor="end" class="sv-m" id="t10b">R₂</text>
 ${meter(160,60,'A','m10',18)}<text x="160" y="35" text-anchor="middle" class="sv-r" id="t10I">I</text><text x="285" y="105" class="sv-r" id="t10i1">I₁</text><text x="445" y="105" class="sv-r" id="t10i2">I₂</text>
 <path d="M490,120 v-6 h0 M480,120 h10 v120 h-10" fill="none" stroke="#151515"/><text x="498" y="185" class="sv-s" font-size="12">V₁ = V₂ = V</text>`;
 $('#f10').innerHTML=svg(600,310,s,'مقاومتان على التوازي');
 const g=$('#g10'),Fa=Flow(g,'M60,164 L60,60 L260,60 L260,280 L60,280 L60,176',{gap:26}),Fb=Flow(g,'M60,164 L60,60 L420,60 L420,280 L60,280 L60,176',{gap:26});
 const S={R1:6,R2:12};
 const up=()=>{const V=12,I1=V/S.R1,I2=V/S.R2,I=I1+I2,Req=1/(1/S.R1+1/S.R2);Fa.set(I1/3);Fb.set(I2/3);setMeter('m10',I/12);
  $('#r101v').textContent=S.R1+' Ω';$('#r102v').textContent=S.R2+' Ω';cnt($('#r10a'),I1,2);cnt($('#r10b'),I2,2);cnt($('#r10I'),I,2);cnt($('#r10R'),Req,2);
  $('#t10a').textContent=`R₁ = ${S.R1}Ω`;$('#t10b').textContent=`R₂ = ${S.R2}Ω`;$('#t10i1').textContent=`I₁ = ${fmt(I1,2)}A`;$('#t10i2').textContent=`I₂ = ${fmt(I2,2)}A`;$('#t10I').textContent=`I = ${fmt(I,2)}A`;
  $('#b10a').style.width=I1/12*100+'%';$('#b10b').style.width=I2/12*100+'%';$('#b10I').style.width=I/12*100+'%';$('#b10at').textContent=fmt(I1,2)+' A';$('#b10bt').textContent=fmt(I2,2)+' A';$('#b10It').textContent=fmt(I,2)+' A'};
 ['r101','r102'].forEach((id,k)=>$('#'+id).addEventListener('input',e=>{S[k?'R2':'R1']=+e.target.value;up()}));up();
}});

/* ---------- 11 activity: lamps in parallel ---------- */
L.push({u:3,pg:'ص 69',en:'Lamps in parallel',ar:'نشاط: ربط المصابيح على التوازي',quiz:'l11',
tx:()=>B(act('ربط المصابيح الكهربائية على التوازي',`<b>أدوات النشاط:</b>${tools(['ثلاثة مصابيح كهربائية صغيرة متماثلة (a ، b ، c)','بطارية','أسلاك توصيل','مفتاح كهربائي','أميتر'])}<b style="display:block;margin-top:12px">الخطوات:</b>
 ${stepsL(['نربط المصباح (a) مع البطارية والمفتاح، نغلق المفتاح ونلاحظ توهج المصباح.','نفتح المفتاح، ثم نربط المصباح (b) على التوازي مع المصباح (a).','نغلق المفتاح، نلاحظ أن توهج كل من المصباحين يساوي توهج المصباح (a) عندما كان وحده في الدائرة.','نفتح المفتاح، ونربط المصباح (c) على التوازي مع المصباحين (a) و (b).','نغلق المفتاح، نلاحظ أن توهج المصابيح الثلاثة متساوٍ ويساوي توهج المصباح الواحد، بينما ازدادت قراءة الأميتر (التيار الرئيسي).','نرفع أحد المصابيح من الدائرة، نلاحظ أن المصباحين الآخرين يبقيان متوهجين.'],'st11')}`))
 +B(concl('عند ربط المصابيح على التوازي: يكون فرق الجهد على طرفي كل مصباح متساوياً ومساوياً لفرق جهد المصدر، فيبقى توهج كل منها كما هو. والتيار الرئيسي يساوي مجموع تيارات الفروع، ويزداد بازدياد عدد المصابيح لأن المقاومة المكافئة تقل. وتلف أحد المصابيح لا يؤثر في الأخرى لتوفر عدة مسارب للتيار.')),
fx:()=>fig('f11','fig. 35 — المصابيح على التوازي')+reads([['عدد الفروع','r11n'],['R<sub>eq</sub> (Ω)','r11R'],['التيار الرئيسي (A)','r11I'],['توهج كل مصباح','r11B']])+`<div class="note">بطارية 6V ومصابيح 4Ω: قيم توضيحية مضافة.</div>`,
init(){
 const X=[220,330,440];
 const br=(x,i)=>`<g id="b11${i}" class="pp"><path class="w" d="M${x},60 L${x},150 M${x},194 L${x},280"/>${dot(x,60)}${dot(x,280)}<g id="mv11${i}" style="transition:transform .8s var(--spring)">${lamp(x,170,'L11'+i)}<text x="${x+24}" y="160" class="sv-b" font-size="16">${'abc'[i]}</text></g><rect id="gp11${i}" x="${x-8}" y="196" width="16" height="12" fill="#f4f1ea" style="opacity:0"/></g>`;
 const s=`${wire('M60,164 L60,60 L440,60')}${wire('M440,280 L170,280 M120,280 L60,280 L60,176')}<g id="g11"></g>${battV(60,170)}<text x="96" y="210" class="sv-a">البطارية</text>
 ${sw(120,170,280,'sw11')}<text x="145" y="306" text-anchor="middle" class="sv-a">المفتاح</text>${meter(140,60,'A','m11',18)}<text x="140" y="34" text-anchor="middle" class="sv-r" id="t11I"></text>${X.map(br).join('')}`;
 $('#f11').innerHTML=svg(540,320,s,'مصابيح على التوازي');
 const g=$('#g11'),FL=X.map(x=>Flow(g,`M60,164 L60,60 L${x},60 L${x},280 L60,280 L60,176`,{gap:30}));
 const st=[[1,1,0],[2,0,0],[2,1,0],[3,0,0],[3,1,0],[3,1,1]];
 const St=Stepper('st11',6,i=>{const[n,c,rm]=st[i];let act=0;
  for(let k=0;k<3;k++){const has=k<n,lit=has&&c&&!(rm&&k===1);$('#b11'+k).classList.toggle('on',has);setLamp('L11'+k,lit?.95:0);FL[k].set(lit?.9:0);if(lit)act++}
  $('#mv111').style.transform=rm?'translate(30px,-20px) rotate(14deg)':'none';$('#gp111').style.opacity=rm?1:0;setSw('sw11',c);
  const I=act*1.5;setMeter('m11',I/4.5);$('#t11I').textContent=c?`I = ${fmt(I,1)} A`:'';$('#r11n').textContent=rm?'3 (واحد مرفوع)':n;cnt($('#r11R'),act?4/act:0,2);cnt($('#r11I'),I,2);$('#r11B').textContent=c?'كامل (نفسه)':'منطفئ'});St.wait=2600;
 later(()=>St.go(0),300);
}});

/* ---------- 12 comparison ---------- */
L.push({u:3,pg:'ص 70',en:'Compare',ar:'مقارنة بين ربط المصابيح على التوالي وعلى التوازي',quiz:'l12',
tx:()=>B(P_('<b>في الربط على التوالي:</b> عند عطب (تلف) أحد المصابيح أو رفعه من الدائرة تنطفئ جميع المصابيح الأخرى، لأن التيار ينساب نفسه من مصباح إلى آخر، أي يوجد <b>مسرب واحد</b> لحركة الشحنات. لاحظ الشكل (36).'))
 +B(P_('<b>في الربط على التوازي:</b> عند عطب أحد المصابيح تبقى بقية المصابيح متوهجة، لأن انسياب التيار يتوقف فقط في فرع المصباح التالف؛ فكل المصابيح متصلة مباشرة بالمصدر، أي توجد <b>عدة مسارب</b> لحركة الشحنات. لاحظ الشكل (37).'))
 +B(`<div class="def">لذا فإن معظم الدوائر الكهربائية، وجميع الأجهزة الكهربائية المنزلية، تُربط على التوازي.</div>`)
 +B(H('صنّف كل عبارة: توالي أم توازي؟')+`<div class="cls" id="cls"></div><div class="msg" id="clsmsg"></div>`),
fx:()=>fig('f12a','fig. 36 — على التوالي · انقر أي مصباح لتعطيله أو إصلاحه')+fig('f12b','fig. 37 — على التوازي · انقر أي مصباح لتعطيله أو إصلاحه')+fig('f12c','تطبيق: الأجهزة المنزلية مربوطة على التوازي · اضغط على مفتاح أي جهاز'),
init(){
 const X=[160,270,380],S={s:[0,0,0],p:[0,0,0],h:[1,1,1]};
 $('#f12a').innerHTML=svg(540,200,`${wire('M60,104 L60,60 L480,60 L480,170 L60,170 L60,116')}<g id="g12a"></g>${battV(60,110)}${X.map((x,i)=>lamp(x,36,'S12'+i,{cls:'click',attr:`data-k="s" data-i="${i}"`})).join('')}<text x="270" y="195" text-anchor="middle" class="sv-a" id="t12a"></text>`,'توالي');
 const fa=Flow($('#g12a'),'M60,104 L60,60 L480,60 L480,170 L60,170 L60,116');
 const brp=(x,i)=>`<path class="w" d="M${x},40 L${x},86 M${x},128 L${x},170"/>${dot(x,40)}${dot(x,170)}${lamp(x,106,'P12'+i,{cls:'click',attr:`data-k="p" data-i="${i}"`})}`;
 $('#f12b').innerHTML=svg(540,225,`${wire('M60,94 L60,40 L380,40')}${wire('M380,170 L60,170 L60,106')}<g id="g12b"></g>${battV(60,100)}${X.map(brp).join('')}<text x="270" y="210" text-anchor="middle" class="sv-a" id="t12b"></text>`,'توازي');
 const gb=$('#g12b'),fb=X.map(x=>Flow(gb,`M60,94 L60,40 L${x},40 L${x},170 L60,170 L60,106`,{gap:30}));
 const AP=[['ثلاجة',150],['مصباح',270],['تلفاز',390]];
 $('#f12c').innerHTML=svg(540,210,`<path d="M40,30 L500,30" stroke="#c0392b" stroke-width="2.5"/><path d="M40,180 L500,180" stroke="#151515" stroke-width="2.5"/><text x="30" y="34" text-anchor="end" class="sv-r">L</text><text x="30" y="184" text-anchor="end" class="sv-s">N</text><text x="505" y="110" class="sv-a" font-size="11">مصدر المنزل</text><g id="g12c"></g>
 ${AP.map(([n,x],i)=>`<path class="w" d="M${x},30 L${x},60 M${x},150 L${x},180"/>${dot(x,30)}${dot(x,180)}<g class="hb" data-i="${i}" style="cursor:pointer"><rect x="${x-40}" y="60" width="80" height="90" rx="6" fill="#fff" stroke="${SEP}"/><text x="${x}" y="100" text-anchor="middle" class="sv-a">${n}</text><rect id="hs${i}" x="${x-14}" y="114" width="28" height="22" rx="3" fill="#3d6b1f" style="transition:fill .3s"/><text id="ht${i}" x="${x}" y="129" text-anchor="middle" font-size="10" font-family="Inter Tight" fill="#fff">ON</text></g>`).join('')}`,'المنزل');
 const gc=$('#g12c'),fc=AP.map(([n,x])=>Flow(gc,`M40,30 L${x},30 L${x},180 L40,180`,{gap:28}));
 const up=()=>{const sOk=S.s.every(b=>!b);X.forEach((x,i)=>{setLamp('S12'+i,sOk?.4:0,S.s[i]);setLamp('P12'+i,S.p[i]?0:.9,S.p[i]);fb[i].set(S.p[i]?0:.9)});fa.set(sOk?.5:0);
  $('#t12a').textContent=sOk?'مسرب واحد: جميع المصابيح متوهجة':'الدائرة مفتوحة: انطفأت جميع المصابيح';$('#t12b').textContent=S.p.some(b=>b)?'الفروع الأخرى تبقى متوهجة':'عدة مسارب';
  AP.forEach((a,i)=>{fc[i].set(S.h[i]?.8:0);$('#hs'+i).setAttribute('fill',S.h[i]?'#3d6b1f':'#8e8d89');$('#ht'+i).textContent=S.h[i]?'ON':'OFF'})};
 $('#f12a').addEventListener('click',e=>{const l=e.target.closest('[data-k]');if(!l)return;S.s[+l.dataset.i]^=1;up()});
 $('#f12b').addEventListener('click',e=>{const l=e.target.closest('[data-k]');if(!l)return;S.p[+l.dataset.i]^=1;up()});
 $('#f12c').addEventListener('click',e=>{const l=e.target.closest('.hb');if(!l)return;S.h[+l.dataset.i]^=1;up()});
 later(()=>{S.s[1]=1;S.p[1]=1;up()},2200);up();
 // classify
 const CL=[['التيار متساوٍ في جميع أجزاء الدائرة','s'],['فرق الجهد متساوٍ على جميع الفروع','p'],['<span class="eq">R<sub>eq</sub> = R₁ + R₂</span>','s'],['<span class="eq">1/R<sub>eq</sub> = 1/R₁ + 1/R₂</span>','p'],['يوجد مسرب واحد لحركة الشحنات','s'],['تلف مصباح لا يطفئ البقية','p'],['تقل المقاومة المكافئة بزيادة العدد','p'],['يقل توهج كل مصباح بزيادة عدد المصابيح','s'],['طريقة ربط الأجهزة المنزلية','p']];
 $('#cls').innerHTML=CL.map(([t],i)=>`<div class="it" id="ci${i}"><span>${t}</span><span class="seg" data-ci="${i}"><button data-v="s">توالي</button><button data-v="p">توازي</button></span></div>`).join('');
 let ok=new Set();$('#cls').addEventListener('click',e=>{const b=e.target.closest('[data-ci] button');if(!b)return;const i=+b.parentElement.dataset.ci,it=$('#ci'+i);
  $$('button',b.parentElement).forEach(x=>x.setAttribute('aria-pressed',x===b));it.classList.remove('ok','no');void it.offsetWidth;
  if(b.dataset.v===CL[i][1]){it.classList.add('ok');ok.add(i)}else{it.classList.add('no');ok.delete(i)}
  const m=$('#clsmsg');m.className='msg '+(ok.size===CL.length?'ok':'');m.textContent=ok.size===CL.length?'ممتاز. صنّفت جميع العبارات بشكل صحيح.':`صحيح: ${ok.size} / ${CL.length}`});
}});

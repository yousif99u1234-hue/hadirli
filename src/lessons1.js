
/* =================== LESSONS =================== */
const U=['مقدمة','8-3 · قانون أوم','العوامل المؤثرة في مقاومة الموصل','9-3 · طرائق ربط المقاومات','10-3 · الدائرة القصيرة','11-3 · ربط الخلايا الكهربائية','التقويم'];
const L=[];

/* ---------- 0 cover ---------- */
L.push({u:0,pg:'ص 60–74',en:'Resistance',ar:'المقاومة الكهربائية وقانون أوم',cover:true,
tx:()=>{
 const body="M300,185 C340,185 372,195 372,225 C372,250 355,260 355,280 L355,430 C355,450 372,460 372,485 C372,515 340,525 300,525 C260,525 228,515 228,485 C228,460 245,450 245,430 L245,280 C245,260 228,250 228,225 C228,195 260,185 300,185 Z";
 const co=(x,y,tx,ty,en,ar,side,d)=>{const w=en.length*8.2+16,lx=side==='l'?tx-w:tx;return `<g class="pp" style="transition-delay:${d}ms"><circle cx="${x}" cy="${y}" r="3.5" fill="#151515"/><polyline points="${x},${y} ${side==='l'?tx+10:tx-10},${ty} ${tx},${ty}" fill="none" stroke="#151515" stroke-width=".8"/><rect x="${lx}" y="${ty-13}" width="${w}" height="24" fill="#8e8d89"/><text x="${lx+8}" y="${ty+4}" font-family="Inter Tight,Arial" font-size="14" font-weight="500" fill="#fff">${en}</text><text x="${tx}" y="${ty+30}" text-anchor="${side==='l'?'end':'start'}" class="sv-a">${ar}</text></g>`};
 const s=`<defs><clipPath id="cc"><circle cx="380" cy="400" r="300"/></clipPath><clipPath id="rb"><path d="${body}"/></clipPath></defs>
 <g clip-path="url(#cc)"><rect width="760" height="800" fill="url(#gp)"/></g>
 <circle cx="380" cy="400" r="300" fill="none" stroke="#c0392b" stroke-opacity=".45" stroke-width=".8" pathLength="1" class="wd" style="stroke-dasharray:1"/>
 <circle cx="380" cy="400" r="226" fill="none" stroke="#c0392b" stroke-opacity=".25" stroke-width=".6" stroke-dasharray="2 4"/>
 <line x1="380" y1="20" x2="380" y2="780" stroke="#c0392b" stroke-opacity=".35" stroke-width=".7"/><line x1="60" y1="400" x2="700" y2="400" stroke="#c0392b" stroke-opacity=".2" stroke-width=".7"/>
 <text x="380" y="30" text-anchor="middle" font-size="22" font-family="Inter Tight">+</text><text x="380" y="792" text-anchor="middle" font-size="22" font-family="Inter Tight">+</text>
 <g transform="translate(380,400) scale(1.32) translate(-300,-355)">
  <line x1="300" y1="95" x2="300" y2="187" stroke="#8a6a52" stroke-width="5" stroke-linecap="round"/><line x1="300" y1="523" x2="300" y2="615" stroke="#8a6a52" stroke-width="5" stroke-linecap="round"/>
  <path d="${body}" fill="#ecd6b0"/>
  <g clip-path="url(#rb)"><rect x="220" y="180" width="160" height="350" fill="url(#hatch)" opacity=".55"/><path d="M330,185 C352,260 352,450 330,525 L380,525 L380,185Z" fill="#a77b52" opacity=".28"/><path d="M255,185 C245,260 245,450 255,525 L220,525 L220,185Z" fill="#fff8ea" opacity=".45"/>
   <rect x="220" y="232" width="160" height="22" fill="#7a4a2a"/><rect x="220" y="300" width="160" height="20" fill="#2b211b"/><rect x="220" y="352" width="160" height="20" fill="#b3412e"/><rect x="220" y="462" width="160" height="20" fill="#c9a24a"/>
   ${[0,1,2,3,4,5,6].map(i=>`<path d="M220,${265+i*28} Q300,${250+i*28} 380,${275+i*28}" fill="none" stroke="#6b4226" stroke-opacity=".28" stroke-width=".8"/>`).join('')}</g>
  <path d="${body}" fill="none" stroke="#6b4226" stroke-width="1.3"/>
  <ellipse cx="300" cy="200" rx="46" ry="9" fill="none" stroke="#c0392b" stroke-width="1" stroke-dasharray="3 3"/>
 </g>
 <g id="hfl"></g>
 <line x1="520" y1="160" x2="520" y2="640" stroke="#c0392b" marker-start="url(#arr)" marker-end="url(#arr)" class="pp" style="transition-delay:900ms"/><text x="528" y="408" class="sv-r">L</text>
 ${co(322,166,230,150,'Cross-section · A','مساحة المقطع العرضي','l',600)}
 ${co(300,420,190,440,'Material','نوع المادة','l',800)}
 ${co(520,300,560,280,'Length · L','طول الموصل','r',1000)}
 <g><path class="flame" d="M470,650 C482,668 480,690 470,690 C460,690 458,668 470,650Z" fill="#f0a830" stroke="#c0392b" stroke-width=".8"/><rect x="463" y="690" width="14" height="40" fill="#e9c94a" stroke="${SEP}"/></g>
 ${co(470,640,560,600,'Temperature','درجة الحرارة','r',1200)}
 <text x="40" y="640" font-family="Inter Tight" font-size="118" font-weight="800" fill="#151515">Ω</text><text x="40" y="676" class="sv-r">unit / ohm · الأوم</text>
 <text x="40" y="66" font-family="IBM Plex Mono" font-size="12" fill="#5f5b54">NO. 8-3 → 11-3</text><text x="40" y="104" font-family="Inter Tight" font-size="34" font-weight="700">R = V / I</text>
 <text x="735" y="780" font-family="IBM Plex Mono" font-size="11" fill="#5f5b54" transform="rotate(-90 735 780)">fig. 00 — resistor, drawn</text>`;
 const map=L.map((l,i)=>[l,i]).filter(([l,i])=>i>0&&(i===1||L[i-1].u!==l.u)).map(([l,i],k)=>`<button data-go="${i}" style="--i:${k}"><b>${String(k+1).padStart(2,'0')}</b><span>${U[l.u]}</span><small>${l.pg}</small></button>`).join('');
 return `<section class="cover"><div class="ct">
  <span class="lbl red">Physics · الفيزياء</span>
  <h1 style="margin-top:18px">${'Resistance'.split('').map((c,i)=>`<span style="display:inline-block;animation:letter .9s var(--ease) both;animation-delay:${i*45}ms">${c}</span>`).join('')}</h1>
  <div class="sub">المقاومة الكهربائية وقانون أوم</div>
  <div class="meta">الثالث المتوسط · الفصل الثالث · البنود 8-3 ← 11-3 · ص 60–74 · ${L.length-2} درساً + اختبار</div>
  <p class="concept"><b>concept / الفكرة</b>كل موصل ${gl('res','يعيق')} مرور التيار الكهربائي بمقدارٍ ما. في هذا الكورس نقيس هذه الإعاقة، ونكتشف العوامل التي تغيّرها، ثم نتعلم كيف نربط المقاومات والمصابيح والخلايا لنتحكم بالتيار. كل صفحة من الكتاب صارت درساً فيه تجربة متحركة تشغّلها بيدك.</p>
  <div class="row" style="margin-top:20px"><button class="btn solid" data-go="1">ابدأ الكورس ←</button><button class="btn" data-go="${L.length-1}">اذهب للاختبار النهائي</button></div>
 </div><div class="gp" id="hero">${svg(760,800,s,'رسم علمي لمقاومة كهربائية')}</div></section>
 <div class="map">${map}</div>
 <div class="obj">
  <div><h3>01 / بنهاية الكورس تستطيع أن</h3><ol><li>تحسب المقاومة من قراءتي ${gl('amm','الأميتر')} و${gl('vol','الفولطميتر')}، وتقيسها بـ${gl('ohmm','الأوميتر')}.</li><li>تفسّر أثر الحرارة والطول و${gl('area','مساحة المقطع')} ونوع المادة.</li></ol></div>
  <div><h3>02 / وأيضاً</h3><ol start="3"><li>تحسب ${gl('req','المقاومة المكافئة')} على التوالي والتوازي، وتقارن بينهما.</li><li>تفسّر ${gl('short','الدائرة القصيرة')} وتحسب ${gl('emf','emf')} الكلية للخلايا.</li></ol></div>
  <div><h3>03 / كيف تستعمله</h3><p>تنقّل بين الدروس من القائمة أو بزرّي السابق والتالي (أو الأسهم في لوحة المفاتيح). شغّل الخطوات، حرّك المنزلقات، واسحب الأجزاء. تقدّمك يُحفظ في متصفحك.</p></div>
 </div>`},
init(){const g=$('#hfl');Flow(g,'M380,40 L380,760',{gap:34,r:3.4,k:60}).set(.9);later(()=>on('#hero .pp, #hero .wd'),100)}
});

/* ---------- 1 ohm's law ---------- */
L.push({u:1,pg:'ص 60',en:"Ohm's law",ar:'قانون أوم',quiz:'l1',
tx:()=>B(P_(`لقد وجد العالم أوم أن حاصل قسمة فرق الجهد الكهربائي بين طرفي المقاوم على مقدار التيار المنساب فيه يساوي مقداراً ثابتاً ضمن حدود معينة، وقد سُمّي هذا الثابت بـ${gl('res','المقاومة الكهربائية')}، وتقاس بـ${gl('ohm','الأوم')} ويرمز له (Ω).`))
 +B(P_('لقد صاغ العالم أوم العلاقة بين فرق الجهد الكهربائي والتيار المنساب خلال المقاوم بالعلاقة الآتية:'))
 +B(`<div class="box gr">المقاومة = ${frac('فرق الجهد','التيار')}</div><div class="box pk eq" style="display:flex">Resistance = ${frac('Potential difference','Current')}</div><div class="box pk eq" style="display:flex">R (Ω) = ${frac('V (volt)','I (Ampere)')}</div>`)
 +B(`<div class="def">الأوم: مقاومة موصل فرق الجهد بين طرفيه فولطاً واحداً، ومقدار التيار المار خلاله أمبيراً واحداً.</div>`)
 +B(H('جرّب: هل يتغير ناتج V ÷ I؟')+P_('حرّك منزلق فرق الجهد في الشكل. التيار يتغير مع فرق الجهد، لكن ناتج قسمتهما يبقى ثابتاً: هذا الثابت هو المقاومة.'))
 +B(H('مثلث قانون أوم (إضافة للتذكّر)')+`<div style="display:flex;gap:16px;align-items:center;flex-wrap:wrap"><div id="tri" style="width:220px"></div><div><p style="margin:0">اضغط على الرمز الذي تريد حسابه:</p><div class="eq" id="trf" style="font-size:28px;font-weight:700;color:var(--red);min-height:44px">R = V ÷ I</div></div></div>`),
fx:()=>fig('f1','fig. A — تيار يمر في مقاوم ثابت (المقاومة 5Ω قيمة توضيحية)')+`<div class="ctrl"><label for="v1">فرق الجهد <input type="range" id="v1" min="0" max="10" step="0.5" value="5"><span class="num" id="v1v">5 V</span></label></div>`+reads([['فرق الجهد V','r1V'],['التيار I','r1I'],['V ÷ I','r1R']])+`<div class="bars"><div class="r"><span>فرق الجهد</span><span class="t"><i id="b1V" class="s"></i></span><span id="b1Vt"></span></div><div class="r"><span>التيار</span><span class="t"><i id="b1I"></i></span><span id="b1It"></span></div></div>`,
init(){
 const s=`${wire('M50,144 L50,90 L176,90')}${wire('M364,90 L490,90 L490,139')}${wire('M490,191 L490,240 L50,240 L50,156')}
 ${wire('M176,90 L176,32 L244,32')}${wire('M296,32 L364,32 L364,90')}${dot(176,90)}${dot(364,90)}<g id="g1"></g>
 ${resImg(270,90,110)}${battV(50,150)}${meter(490,165,'A','m1A')}${meter(270,32,'V','m1V')}
 <text x="270" y="130" text-anchor="middle" class="sv-a">المقاوم R</text><text x="40" y="200" class="sv-a" text-anchor="middle">البطارية</text><text x="530" y="170" class="sv-a">أميتر</text><text x="330" y="22" class="sv-a">فولطميتر</text>
 <text id="t1" x="270" y="215" text-anchor="middle" class="sv-b" style="font-size:26px">V ÷ I = 5 Ω</text>`;
 $('#f1').innerHTML=svg(580,270,s,'دائرة قانون أوم');
 const F=Flow($('#g1'),'M50,144 L50,90 L490,90 L490,240 L50,240 L50,156');
 const up=()=>{const V=+$('#v1').value,I=V/5;$('#v1v').textContent=V+' V';setMeter('m1A',I/2);setMeter('m1V',V/10);F.set(I/2);
  cnt($('#r1V'),V,1);cnt($('#r1I'),I,2);$('#r1R').textContent=V>0?'5 Ω':'—';$('#t1').textContent=V>0?`${fmt(V,1)} ÷ ${fmt(I,2)} = 5 Ω`:'V = 0 → I = 0';
  $('#b1V').style.width=V*10+'%';$('#b1I').style.width=I*50+'%';$('#b1Vt').textContent=fmt(V,1)+' V';$('#b1It').textContent=fmt(I,2)+' A'};
 $('#v1').addEventListener('input',up);later(up,300);
 // triangle
 const T=`<path d="M110,10 L210,180 L10,180Z" fill="#fff" stroke="#151515" stroke-width="1.5"/><line x1="52" y1="108" x2="168" y2="108" stroke="#151515"/><line x1="110" y1="108" x2="110" y2="180" stroke="#151515"/>
 ${[['V',110,85],['I',72,160],['R',148,160]].map(([k,x,y])=>`<g class="trk" data-k="${k}" style="cursor:pointer"><circle cx="${x}" cy="${y-10}" r="20" fill="transparent"/><text x="${x}" y="${y}" text-anchor="middle" font-family="Inter Tight" font-weight="800" font-size="30">${k}</text></g>`).join('')}<text x="110" y="140" text-anchor="middle" font-size="16" font-family="Inter Tight">×</text>`;
 $('#tri').innerHTML=svg(220,190,T,'مثلث قانون أوم');
 const F2={V:'V = I × R',I:'I = V ÷ R',R:'R = V ÷ I'};
 $('#tri').addEventListener('click',e=>{const k=e.target.closest('.trk');if(!k)return;$$('#tri .trk text').forEach(t=>t.setAttribute('fill','#151515'));$('text',k).setAttribute('fill','#c0392b');$('#trf').textContent=F2[k.dataset.k];$('#trf').animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:400})});
}});

/* ---------- 2 activity: measure small resistance ---------- */
L.push({u:1,pg:'ص 60–61',en:'Measuring R',ar:'نشاط: قياس مقاومة صغيرة بالأميتر والفولطميتر',quiz:'l2',
tx:()=>B(act('قياس مقاومة كهربائية صغيرة المقدار باستعمال الأميتر والفولطميتر',`<b>أدوات النشاط:</b>${tools(['أسلاك توصيل','جهاز أميتر (A)','جهاز فولطميتر (V)','بطارية','مفتاح كهربائي','مقاومة صغيرة المقدار'])}<b style="display:block;margin-top:12px">الخطوات:</b>
 ${stepsL(['نربط الأجهزة الكهربائية كما موضح في الشكل (22)، مع مراعاة ربط الأميتر على التوالي مع المقاومة المطلوب حساب مقدارها، وربط الفولطميتر على التوازي بين طرفيها.','نغلق الدائرة الكهربائية ونسجّل قراءة كل من الأميتر والفولطميتر.','نقسم مقدار قراءة الفولطميتر (فرق الجهد) على مقدار قراءة الأميتر (التيار)، نحصل على مقدار المقاومة طبقاً لقانون أوم.'],'st2')}`))
 +B(`<div class="box gr">مقدار المقاومة = ${frac('مقدار قراءة الفولطميتر','مقدار قراءة الأميتر')}</div><div class="box pk eq" style="display:flex">R (Ω) = ${frac('V (volt)','I (Ampere)')}</div>`)
 +B(H('المختبر الحر: سجّل قراءاتك بنفسك')+P_('بعد الخطوات، اختر عيّنة وغيّر فولطية البطارية وسجّل ثلاث قراءات على الأقل. تُرسم القراءات على منحني (V–I)، ثم احسب مقدار المقاومة.')+`<div class="row"><label for="ans2">مقاومة العيّنة =</label><input type="number" id="ans2" step="0.1"><span class="num">Ω</span><button class="btn" id="chk2">تحقق</button></div><div class="msg" id="msg2"></div>`),
fx:()=>fig('f2','fig. 22 — مخطط الدائرة الكهربائية (المصباح في الكتاب يمثل مقاومة صغيرة)')+`<div class="ctrl"><label>العيّنة ${seg('s2',[[0,'المعروضة'],[1,'مجهولة X'],[2,'مجهولة Y']])}</label><label for="v2">البطارية <input type="range" id="v2" min="0" max="12" step="0.5" value="6"><span class="num" id="v2v">6 V</span></label><button class="btn" id="rec2">سجّل القراءة</button><button class="btn" id="clr2">مسح</button></div>`
 +reads([['قراءة الفولطميتر','r2V'],['قراءة الأميتر','r2I'],['عدد القراءات','r2n']])+`<div class="lab"><div><table><thead><tr><th>#</th><th>V (فولط)</th><th>I (أمبير)</th></tr></thead><tbody id="tb2"></tbody></table></div><div id="g2"></div></div>`,
init(){
 const R=[4,6,10],S={s:0,V:6,c:0,rows:[],ok:{}};
 const s=`${wire('M60,194 L60,120 L200,120','d')}${wire('M320,120 L460,120 L460,184','d')}${wire('M460,236 L460,300 L290,300','d')}${wire('M230,300 L60,300 L60,206','d')}
 ${wire('M190,120 L190,45 L234,45','d')}${wire('M286,45 L330,45 L330,120','d')}<g id="g2f"></g>
 <g class="pp" style="transition-delay:200ms">${battV(60,200)}<text x="96" y="250" class="sv-a">البطارية</text></g>
 <g class="pp" style="transition-delay:500ms"><rect x="200" y="108" width="120" height="24" fill="#f4f1ea"/>${zig(200,320,120)}<text id="t2r" x="260" y="152" text-anchor="middle" class="sv-m">R = ?</text><text x="260" y="170" text-anchor="middle" class="sv-a" font-size="11">مقاومة صغيرة</text></g>
 <g class="pp" style="transition-delay:800ms">${meter(460,210,'A','m2A')}<text x="496" y="214" class="sv-a">الأميتر</text></g>
 <g class="pp" style="transition-delay:1100ms">${dot(190,120)}${dot(330,120)}${meter(260,45,'V','m2V')}<text x="300" y="20" class="sv-a">الفولطميتر</text></g>
 <g class="pp" style="transition-delay:1400ms">${sw(230,290,300,'sw2')}<text x="260" y="326" text-anchor="middle" class="sv-a">المفتاح</text></g>
 <g id="dv2" class="fd"><rect x="120" y="335" width="300" height="44" fill="#151515"/><text x="270" y="364" text-anchor="middle" font-family="Inter Tight" font-weight="700" font-size="20" fill="#fff" id="dv2t">R = 6 V ÷ 1.5 A = 4 Ω</text></g>`;
 $('#f2').innerHTML=svg(540,390,s,'دائرة قياس المقاومة');
 const F=Flow($('#g2f'),'M60,194 L60,120 L460,120 L460,300 L60,300 L60,206');
 const up=()=>{const r=R[S.s],I=S.c?S.V/r:0,V=S.c?S.V:0;setMeter('m2A',I/3);setMeter('m2V',V/12);F.set(I/2.5);cnt($('#r2V'),V,1);cnt($('#r2I'),I,2);$('#r2n').textContent=S.rows.length;$('#v2v').textContent=S.V+' V';
  $('#tb2').innerHTML=S.rows.length?S.rows.map((x,i)=>`<tr><td>${i+1}</td><td>${fmt(x.V,1)}</td><td>${fmt(x.I,2)}</td></tr>`).join(''):'<tr><td colspan="3" style="font-family:var(--f-ar);color:#5f5b54">لا توجد قراءات بعد</td></tr>';graph()};
 const graph=()=>{const W=300,H=220,ml=40,mb=34,mt=10,mr=10,pw=W-ml-mr,ph=H-mt-mb,X=i=>ml+i/3*pw,Y=v=>mt+ph-v/12*ph;let g=`<rect x="${ml}" y="${mt}" width="${pw}" height="${ph}" fill="url(#gp)" stroke="${SEP}" stroke-width=".9"/>`;
  for(let i=0;i<=3;i++)g+=`<text x="${X(i)}" y="${H-mb+15}" text-anchor="middle" class="sv-m">${i}</text>`;for(let v=0;v<=12;v+=3)g+=`<text x="${ml-6}" y="${Y(v)+4}" text-anchor="end" class="sv-m">${v}</text>`;
  g+=`<text x="${ml+pw/2}" y="${H-3}" text-anchor="middle" class="sv-m">I (A)</text><text x="10" y="${mt+ph/2}" class="sv-m" transform="rotate(-90 10 ${mt+ph/2})" text-anchor="middle">V (V)</text>`;
  if(S.rows.length>=2){const k=S.rows.reduce((a,x)=>a+x.V/x.I,0)/S.rows.length,ie=Math.min(3,12/k);g+=`<line x1="${X(0)}" y1="${Y(0)}" x2="${X(ie)}" y2="${Y(k*ie)}" stroke="#151515" stroke-dasharray="5 4" pathLength="1" class="wd on"/>`}
  S.rows.forEach(x=>g+=`<circle cx="${X(x.I)}" cy="${Y(x.V)}" r="5" fill="#c0392b" class="pp on"/>`);$('#g2').innerHTML=svg(W,H,g,'منحني V-I')};
 const St=Stepper('st2',3,i=>{if(i>=0){on('#f2 .wd, #f2 .pp')}S.c=i>=1?1:0;setSw('sw2',S.c);if(i>=1){S.s=0;S.V=6;setSeg('s2',0);$('#v2').value=6}
  if(i>=2){$('#dv2t').textContent='R = 6 V ÷ 1.5 A = 4 Ω';on('#dv2');$('#t2r').textContent='R = 4 Ω'}else{off('#dv2');$('#t2r').textContent='R = ?'}up()});St.wait=2600;
 const ensure=()=>{if(St.i<1)St.go(1)};
 ON.s2=v=>{ensure();S.s=+v;S.rows=[];off('#dv2');$('#t2r').textContent=S.s?'R = ?':'R = 4 Ω';$('#msg2').textContent='';up()};
 $('#v2').addEventListener('input',e=>{ensure();S.V=+e.target.value;off('#dv2');up()});
 $('#rec2').addEventListener('click',()=>{ensure();const m=$('#msg2');if(S.V<=0){m.className='msg no';m.textContent='ارفع فولطية البطارية فوق الصفر.';return}if(S.rows.some(x=>x.V===S.V)){m.className='msg no';m.textContent='سجّلت هذه الفولطية من قبل؛ جرّب قيمة أخرى.';return}
  if(S.rows.length>=8)S.rows.shift();S.rows.push({V:S.V,I:S.V/R[S.s]});S.rows.sort((a,b)=>a.V-b.V);m.textContent='';up()});
 $('#clr2').addEventListener('click',()=>{S.rows=[];up()});
 $('#chk2').addEventListener('click',()=>{const x=parseFloat($('#ans2').value),r=R[S.s],m=$('#msg2');if(isNaN(x)){m.className='msg no';m.textContent='اكتب رقماً.';return}
  if(Math.abs(x-r)<.15){m.className='msg ok';m.textContent=`صحيح. مقاومة العيّنة ${r} Ω وتبقى ثابتة مهما تغيّرت الفولطية.`;$('#dv2t').textContent=`R = ${fmt(S.V,1)} V ÷ ${fmt(S.V/r,2)} A = ${r} Ω`;on('#dv2');$('#t2r').textContent=`R = ${r} Ω`}
  else{m.className='msg no';m.textContent='ليس تماماً. اقسم قراءة الفولطميتر على قراءة الأميتر المقابلة لها.'}});
 setSeg('s2',0);up();later(()=>St.go(0),500);
}});

/* ---------- 3 ohmmeter ---------- */
L.push({u:1,pg:'ص 61',en:'Ohmmeter',ar:'القياس المباشر: جهاز الأوميتر',quiz:'l3',
tx:()=>B(P_(`ويمكن قياس مقدار المقاومة الكهربائية بطريقة مباشرة، وذلك باستعمال جهاز ${gl('ohmm','الأوميتر')} Ohmmeter. لاحظ الشكل (23).`))
 +B(`<div class="def">يتوجب عند استعمال جهاز الأوميتر أن تكون المقاومة المطلوب قياسها غير موصولة بدائرة كهربائية. لاحظ الشكل (24).</div>`)
 +B(P_('في الشكل (24) الدائرة الكهربائية مفتوحة (I = 0A)، فالمقاومة R = 6Ω المطلوب قياسها بالأوميتر لا ينساب فيها تيار، ويقيسها الجهاز بشكل صحيح.'))
 +B(H('جرّب')+P_('اختر المقاومة، ثم اختر حالتها، واضغط «قِس». لاحظ ماذا يحدث لقراءة الجهاز إذا كانت المقاومة في دائرة مغلقة يمر فيها تيار.')),
fx:()=>fig('f3','fig. 23 · 24 — جهاز الأوميتر')+`<div class="ctrl"><label>المقاومة ${seg('s3r',[[0,'385 Ω (الشكل 23)'],[1,'6 Ω (الشكل 24)']])}</label><label>حالتها ${seg('s3m',[[0,'مفصولة'],[1,'في دائرة مفتوحة'],[2,'في دائرة مغلقة']])}</label><button class="btn solid" id="ms3">قِس</button></div><div class="note" id="n3" style="font:15px var(--f-ar);color:var(--ink)"></div>`,
init(){
 const S={r:0,m:0};const RV=[385,6];
 const probe=(x,c,id)=>`<g id="${id}" style="transition:transform .8s var(--spring);transform:translateY(-70px)"><rect x="${x-6}" y="250" width="12" height="44" rx="3" fill="${c}" stroke="#151515"/><rect x="${x-4}" y="292" width="8" height="8" fill="#ddd" stroke="#151515"/><line x1="${x}" y1="300" x2="${x}" y2="326" stroke="#555" stroke-width="2.5"/></g>`;
 const s=`<path id="cR" d="M230,214 C230,240 175,230 175,180" fill="none" stroke="#b3412e" stroke-width="4"/><path id="cB" d="M290,214 C290,240 345,230 345,180" fill="none" stroke="#222" stroke-width="4"/>
 <rect x="150" y="12" width="220" height="210" rx="18" fill="#34342f" stroke="#151515"/><rect x="164" y="24" width="192" height="104" rx="8" fill="#4a4a44"/>
 <text x="260" y="42" text-anchor="middle" font-family="Inter Tight" font-size="10" fill="#cfcfc6">4000 Count / Bar Graph</text>
 <rect x="178" y="48" width="164" height="68" fill="#b9c4ad" stroke="#151515"/><text id="lcd3" x="330" y="102" text-anchor="end" font-family="IBM Plex Mono" font-weight="500" font-size="42" fill="#1d2318">----</text><text id="u3" x="190" y="66" font-family="Inter Tight" font-size="12" fill="#1d2318">Ω</text>
 ${['MODE','R.HOLD','D.HOLD'].map((t,i)=>`<rect x="${172+i*62}" y="138" width="52" height="16" rx="3" fill="#55554e"/><text x="${198+i*62}" y="150" text-anchor="middle" font-family="Inter Tight" font-size="9" fill="#e5e5dc">${t}</text>`).join('')}
 <circle cx="260" cy="188" r="22" fill="#55554e" stroke="#151515"/><line x1="260" y1="188" x2="248" y2="172" stroke="#e5e5dc" stroke-width="3"/>
 <rect x="80" y="320" width="380" height="50" fill="#e7e2d6" stroke="${SEP}"/>${Array.from({length:30},(_,i)=>`<circle cx="${92+i*12.5}" cy="360" r="1.6" fill="#a99f8c"/>`).join('')}
 <g id="cir3" class="fd">${wire('M343,330 L480,330 L480,339')}${wire('M480,351 L480,375 L340,375')}${wire('M300,375 L177,375 L177,330')}${battV(480,345)}${sw(300,340,375,'sw3')}<text id="i3" x="410" y="398" text-anchor="middle" class="sv-r">I = 0 A</text><g id="g3"></g></g>
 ${resImg(260,330,110)}<text id="rl3" x="260" y="312" text-anchor="middle" class="sv-m">R = 385 Ω</text>
 ${probe(175,'#b3412e','pR')}${probe(345,'#222','pB')}`;
 $('#f3').innerHTML=svg(540,410,s,'جهاز أوميتر يقيس مقاومة');
 const F=Flow($('#g3'),'M480,339 L480,330 L343,330 L177,330 L177,375 L480,375 L480,351',{k:140});
 const set=()=>{const r=RV[S.r];$('#rl3').textContent=`R = ${r} Ω`;$('#cir3').classList.toggle('on',S.m>0);setSw('sw3',S.m===2);F.set(S.m===2?.9:0);$('#i3').textContent=S.m===2?'I ≠ 0':'I = 0 A';
  $('#lcd3').textContent='----';$('#lcd3').classList.remove('blink');$('#pR').style.transform=$('#pB').style.transform='translateY(-70px)';$('#n3').textContent=''};
 const meas=()=>{$('#pR').style.transform=$('#pB').style.transform='translateY(0)';const r=RV[S.r];let k=0;
  const fl=()=>{k++;if(k<10){$('#lcd3').textContent=String(Math.round(Math.random()*999));later(fl,70)}else{
   if(S.m===2){$('#lcd3').textContent='Err';$('#lcd3').classList.add('blink');$('#n3').innerHTML='<b style="color:var(--red)">القراءة خاطئة:</b> المقاومة موصولة بدائرة مغلقة يمر فيها تيار. افصلها أولاً.'}
   else{$('#lcd3').textContent=r===6?'6.0':String(r);$('#n3').innerHTML=S.m===1?'القراءة صحيحة: الدائرة مفتوحة (I = 0A) فلا ينساب تيار في المقاومة.':'القراءة صحيحة: المقاومة غير موصولة بدائرة.'}}};later(fl,700)};
 ON.s3r=v=>{S.r=+v;set()};ON.s3m=v=>{S.m=+v;set()};$('#ms3').addEventListener('click',()=>{set();later(meas,60)});
 setSeg('s3r',0);setSeg('s3m',0);set();later(meas,700);
}});

/* ---------- 4 temperature ---------- */
L.push({u:2,pg:'ص 62',en:'Temperature',ar:'العوامل: 1- درجة الحرارة',quiz:'l4',
tx:()=>B(`<h4 style="color:#1a7fb0">العوامل التي يتوقف عليها مقدار مقاومة الموصل:</h4>`)
 +B(P_('<b style="color:#2f8f3a">1- درجة الحرارة:</b> يتغير مقدار مقاومة بعض المواد باختلاف درجة الحرارة التي تتعرض لها، فالمواد الموصلة النقية تزداد مقاومتها مع ارتفاع درجة حرارتها (كالنحاس مثلاً). فعند تسخين سلك من النحاس المربوط على التوالي مع مصباح كهربائي، نلاحظ أن توهج المصباح يقل تدريجياً مع ارتفاع درجة حرارة سلك النحاس نتيجة لنقصان تيار الدائرة. لاحظ الشكل (25).'))
 +B(`<div class="def">وتفسير ذلك هو ازدياد مقاومة الموصل بارتفاع درجة حرارته.</div>`)
 +B(P_(`ومن الجدير بالذكر أن انخفاض درجة حرارة بعض المواد انخفاضاً كبيراً يجعلها ${gl('sup','فائقة التوصيل (superconductor)')} ومثالية في نقل الطاقة الكهربائية.`)+`<div class="gp" id="sc" style="border:1px solid var(--rule)"></div><div class="row"><button class="btn solid" id="cool">❄ برّد السلك بشدة</button><button class="btn" id="warm">أعده لدرجة حرارة الغرفة</button></div>`)
 +B(P_(`وتوجد مواد مثل <b>الكاربون</b> حيث تقل مقاومتها الكهربائية بارتفاع درجة الحرارة. وهناك مواد أخرى تبقى مقاومتها ثابتة تقريباً مهما اختلفت درجة حرارتها (${gl('mang','كالمنكانين والكونستنتان')}).`)),
fx:()=>fig('f4','fig. 25 — تسخين سلك مقاوم مربوط على التوالي مع مصباح')+`<div class="ctrl"><label>مادة السلك ${seg('s4m',[[0,'نحاس'],[1,'كاربون'],[2,'منكانين']])}</label><label>الشمعات المشتعلة ${seg('s4n',[[0,'0'],[1,'1'],[2,'2'],[3,'3']])}</label></div>`+reads([['مقاومة السلك (نسبةً للبارد)','r4R'],['تيار الدائرة (A)','r4I'],['توهج المصباح %','r4B']])+`<div class="note" id="n4" style="font:15px var(--f-ar);color:var(--ink)"></div><div class="note">مقدار التغير لكل شمعة، وبطارية 6V ومصباح 5Ω: قيم توضيحية مضافة؛ اتجاه التغير من الكتاب.</div>`,
init(){
 const M=[{n:'النحاس',k:.35},{n:'الكاربون',k:-.12},{n:'المنكانين',k:.004}],S={m:0,n:0};
 let coil='';for(let k=0;k<16;k++)coil+=`<ellipse cx="${157+k*15}" cy="200" rx="6.5" ry="15" fill="none" stroke-width="1.7"/>`;
 let waves='';[200,250,300,350].forEach((x,i)=>waves+=`<path class="wave" style="animation-delay:${i*.45}s" d="M${x},180 q6,-8 0,-16 q-6,-8 0,-16" fill="none" stroke="#e8573a" stroke-width="1.4"/>`);
 const s=`${wire('M40,60 L250,60')}${wire('M262,60 L480,60 L480,200 L390,200')}${wire('M150,200 L40,200 L40,150')}${wire('M40,110 L40,60')}<g id="g4"></g>
 ${battH(256,60)}<text x="256" y="100" text-anchor="middle" class="sv-a">بطارية</text>${lamp(130,36,'L4')}<text x="130" y="90" text-anchor="middle" class="sv-a">مصباح كهربائي</text>
 ${sw(40,40,150,'x')}<line x1="40" y1="110" x2="40" y2="150" stroke="#151515" stroke-width="2.6"/>${dot(40,110)}${dot(40,150)}<text x="48" y="134" class="sv-a" font-size="11">مفتاح مغلق</text>
 <text x="330" y="52" class="sv-a" font-size="11">سلك توصيل</text>
 <ellipse id="ht4" cx="270" cy="200" rx="110" ry="40" fill="url(#heat)" style="opacity:0;transition:opacity 1s"/><g id="wv4" style="opacity:0;transition:opacity 1s">${waves}</g>
 <g id="coil4" stroke="#6b4226" style="transition:stroke 1.2s">${coil}</g>
 ${[150,390].map(x=>Array.from({length:7},(_,k)=>`<ellipse cx="${x}" cy="${216+k*8}" rx="14" ry="4.5" fill="#d9d4ca" stroke="${SEP}" stroke-width=".9"/>`).join('')+`<rect x="${x-24}" y="272" width="48" height="8" fill="#cdb38c" stroke="${SEP}"/><text x="${x}" y="300" text-anchor="middle" class="sv-a" font-size="11">حامل</text>`).join('')}
 ${[215,270,325].map((x,i)=>`<rect x="${x-7}" y="246" width="14" height="44" fill="#e9c94a" stroke="${SEP}"/><line x1="${x}" y1="246" x2="${x}" y2="238" stroke="#151515"/><g id="fl4${i}" style="opacity:0;transition:opacity .5s"><path class="flame" d="M${x},210 C${x+9},224 ${x+7},240 ${x},240 C${x-7},240 ${x-9},224 ${x},210Z" fill="#f0a830" stroke="#c0392b" stroke-width=".7"/><path d="M${x},224 C${x+3},230 ${x+3},238 ${x},238 C${x-3},238 ${x-3},230 ${x},224Z" fill="#fff3c4"/></g>`).join('')}
 <text id="tc4" x="270" y="170" text-anchor="middle" class="sv-a">سلك مقاوم (النحاس)</text><rect x="120" y="290" width="300" height="8" fill="#cdb38c" stroke="${SEP}"/><text x="270" y="318" text-anchor="middle" class="sv-a">شمعات للتسخين</text>
 <rect x="505" y="70" width="12" height="150" rx="6" fill="#fff" stroke="${SEP}"/><rect id="th4" x="508" y="200" width="6" height="18" fill="#c0392b" style="transition:all 1s var(--ease)"/><circle cx="511" cy="226" r="10" fill="#c0392b"/><text x="511" y="62" text-anchor="middle" class="sv-m">T</text>`;
 $('#f4').innerHTML=svg(540,330,s,'تسخين سلك مقاوم');
 const F=Flow($('#g4'),'M250,60 L40,60 L40,200 L480,200 L480,60 L262,60');
 const up=()=>{const m=M[S.m],Rr=1+m.k*S.n,I=6/(5+5*Rr),b=clamp(.7*(I/.6)**2,0,1),h=S.n/3;F.set(I/.8);setLamp('L4',b);
  for(let i=0;i<3;i++)$('#fl4'+i).style.opacity=i<S.n?1:0;$('#ht4').style.opacity=h;$('#wv4').style.opacity=S.n?1:0;
  $('#coil4').setAttribute('stroke',`rgb(${Math.round(107+(214-107)*h)},${Math.round(66-20*h)},38)`);const th=18+120*h;$('#th4').setAttribute('y',218-th);$('#th4').setAttribute('height',th);
  $('#tc4').textContent=`سلك مقاوم (${m.n})`;cnt($('#r4R'),Rr,2);cnt($('#r4I'),I,3);cnt($('#r4B'),Math.round(b/.7*100),0);
  $('#n4').textContent=S.n===0?'السلك بارد: هذه حالة المقارنة. أشعل الشمعات.':S.m===0?'ارتفعت حرارة النحاس فازدادت مقاومته، فقلّ تيار الدائرة وقلّ توهج المصباح.':S.m===1?'ارتفعت حرارة الكاربون فقلّت مقاومته، فازداد التيار وازداد التوهج.':'مقاومة المنكانين ثابتة تقريباً، فلم يتغير التوهج.'};
 ON.s4m=v=>{S.m=+v;up()};ON.s4n=v=>{S.n=+v;up()};setSeg('s4m',0);setSeg('s4n',0);up();
 later(()=>{if(S.n===0){S.n=1;setSeg('s4n',1);up()}},1600);later(()=>{if(S.n===1){S.n=2;setSeg('s4n',2);up()}},3200);
 // superconductor
 const sc=`<rect x="20" y="58" width="300" height="14" fill="#b38b63" stroke="${SEP}"/><rect id="frost" x="16" y="50" width="308" height="30" fill="url(#cold)" style="opacity:0;transition:opacity 1.2s"/><g id="gsc"></g>
 <text x="20" y="30" class="sv-a">مقاومة السلك</text><rect x="110" y="18" width="200" height="14" fill="rgba(21,21,21,.08)"/><rect id="rbar" x="110" y="18" width="200" height="14" fill="#c0392b" style="transition:width 1.6s var(--ease)"/>
 <text id="sct" x="170" y="108" text-anchor="middle" class="sv-a">درجة حرارة الغرفة</text>`;
 $('#sc').innerHTML=svg(340,120,sc,'فائق التوصيل');const F2=Flow($('#gsc'),'M20,65 L320,65',{gap:16,r:2.6,k:80}).set(.25);
 $('#cool').addEventListener('click',()=>{$('#frost').style.opacity=1;$('#rbar').setAttribute('width',2);F2.set(1.6);$('#sct').textContent='تبريد شديد ← R ≈ 0 : فائق التوصيل'});
 $('#warm').addEventListener('click',()=>{$('#frost').style.opacity=0;$('#rbar').setAttribute('width',200);F2.set(.25);$('#sct').textContent='درجة حرارة الغرفة'});
}});

/* ---------- 5 length ---------- */
L.push({u:2,pg:'ص 62–63',en:'Length',ar:'العوامل: 2- طول الموصل',quiz:'l5',
tx:()=>B(P_('<b style="color:#2f8f3a">2- طول الموصل:</b> تتناسب مقاومة الموصل طردياً مع طوله (تزداد مقاومة الموصل بازدياد طوله). لاحظ الشكل (26).')+`<div class="gp" id="f26" style="border:1px solid var(--rule)"></div><div class="note" style="text-align:center">الشكل (26) — السلك الأطول مقاومته أكبر، فيمر فيه تيار أقل عند فرق الجهد نفسه</div>`)
 +B(act('العلاقة بين مقاومة الموصل وطوله',`<b>أدوات النشاط:</b>${tools(['بطارية فولطيتها مناسبة','سلك موصل (مصنوع من مادة النيكل كروم) طويل نسبياً','مصباح كهربائي','أميتر','أسلاك توصيل','ماسكين من مادة موصلة','مفتاح كهربائي'])}<b style="display:block;margin-top:12px">الخطوات:</b>
 ${stepsL(['نربط دائرة كهربائية عملية متوالية الربط تحتوي الأميتر والبطارية والمصباح والسلك والمفتاح الكهربائي، الشكل (27).','نضع الماسكين بين طرفي السلك ونلاحظ توهج المصباح ونسجّل قراءة الأميتر.','نحرّك الماسكين على السلك نحو بعضهما تدريجياً (لتصغير طول السلك المستعمل في الدائرة)، نلاحظ حصول ازدياد تدريجي في توهج المصباح وازدياد تدريجي في قراءة الأميتر في الوقت نفسه. وتفسير ذلك هو ازدياد التيار المنساب بالدائرة بنقصان مقدار مقاومة الموصل نتيجة لنقصان طوله.'],'st5')}`))
 +B(concl('نستنتج من هذا النشاط أن مقاومة الموصل (R) تتناسب طردياً مع طوله (L) بثبوت العوامل الأخرى.')),
fx:()=>fig('f5','fig. 27 — اسحب الماسك الأحمر على السلك')+reads([['طول السلك المستعمل','r5L'],['مقاومة السلك (Ω)','r5R'],['قراءة الأميتر (A)','r5I'],['توهج المصباح %','r5B']])+`<div class="note">مقاومة السلك الكامل 12Ω، والمصباح 4Ω، والبطارية 6V: قيم توضيحية مضافة.</div>`,
init(){
 // fig 26
 const f26=`${cyl(60,45,180,16,'#d8b58a')}<text x="150" y="25" text-anchor="middle" class="sv-r">L</text><g id="ga"></g>
 ${cyl(60,110,360,16,'#d8b58a')}<text x="240" y="90" text-anchor="middle" class="sv-r">2L</text><g id="gb"></g>
 <text x="260" y="50" class="sv-m">R</text><text x="440" y="115" class="sv-m">2R</text>`;
 $('#f26').innerHTML=svg(480,140,f26,'سلكان بطولين مختلفين');Flow($('#ga'),'M60,45 L240,45',{gap:20,r:2.6,k:80}).set(1);Flow($('#gb'),'M60,110 L420,110',{gap:20,r:2.6,k:80}).set(.5);
 const S={x:470,built:0};const x0=70,x1=470;
 const s=`${wire('M30,50 L104,50','d')}${wire('M116,50 L358,50','d')}${wire('M402,50 L510,50 L510,150','d')}${wire('M104,50 L30,50 L30,240 L70,240','d')}
 <path id="lead5" class="w" d=""/><g id="g5"></g>
 <line x1="${x0}" y1="240" x2="${x1}" y2="240" stroke="#8b6a4a" stroke-width="6"/><line x1="${x0}" y1="240" x2="${x1}" y2="240" stroke="url(#twist)" stroke-width="6" opacity=".35"/>
 <text x="270" y="275" text-anchor="middle" class="sv-a">سلك من النيكل كروم</text>
 ${battH(110,50)}${lamp(230,26,'L5')}${meter(380,50,'A','m5A',22)}<text x="380" y="92" text-anchor="middle" class="sv-a">أميتر</text>
 <g><path d="M${x0-8},222 l8,12 l8,-12" fill="#151515"/><text x="${x0}" y="212" text-anchor="middle" class="sv-a" font-size="11">ماسك</text></g>
 <g id="cl5" class="drag" style="transition:transform .25s"><rect x="-16" y="196" width="32" height="40" fill="transparent"/><path d="M-9,220 l9,14 l9,-14z" fill="#c0392b"/><circle cx="0" cy="212" r="6" fill="#c0392b"/><text x="0" y="196" text-anchor="middle" class="sv-r">اسحب</text></g>
 <line id="dim5" x1="${x0}" y1="292" x2="${x1}" y2="292" stroke="#c0392b" marker-start="url(#arr)" marker-end="url(#arr)"/>`;
 $('#f5').innerHTML=svg(540,310,s,'سلك نيكل كروم مع ماسكين');
 const svgE=$('#f5 svg');const F=Flow($('#g5'),'M0,0 L1,1');
 const up=(fast)=>{const x=S.x,fr=(x-x0)/(x1-x0),Rw=12*fr,I=6/(4+Rw),b=clamp((I/1.5)**2*1.1,0,1);
  $('#cl5').style.transition=fast?'none':'transform .25s';$('#cl5').style.transform=`translate(${x}px,0)`;
  const ld=`M${x},226 C${x},170 510,210 510,150`;$('#lead5').setAttribute('d',ld);$('#dim5').setAttribute('x2',x);
  F.path(`M104,50 L30,50 L30,240 L${x},240 L${x},226 C${x},170 510,210 510,150 L510,50 L116,50`);F.set(I/1.3);
  setLamp('L5',b);setMeter('m5A',I/1.5);$('#r5L').textContent=Math.round(fr*100)+'%';$('#r5R').textContent=fmt(Rw,1);$('#r5I').textContent=fmt(I,2);$('#r5B').textContent=Math.round(b*100)};
 let drag=false;const cl=$('#cl5');
 cl.addEventListener('pointerdown',e=>{drag=true;cl.setPointerCapture(e.pointerId);if(St.i<1)St.go(1)});
 cl.addEventListener('pointermove',e=>{if(!drag)return;S.x=clamp(svgPt(svgE,e).x,x0+30,x1);up(true)});
 cl.addEventListener('pointerup',()=>drag=false);
 const anim=(to)=>{const fr=S.x;tween(2600,e=>{S.x=fr+(to-fr)*e;up(true)})};
 const St=Stepper('st5',3,i=>{on('#f5 .wd');if(i===1){S.x=x1;up()}if(i===2){S.x=x1;up();later(()=>anim(150),500)}});St.wait=3400;
 up();later(()=>St.go(0),400);
}});

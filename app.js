(function(){
  const K='noor_v5',D=[
    ['الهداية والتقى','اللهم إني أسألك الهدى والتقى والعفاف والغنى.',3],['تفريج الكرب','لا إله إلا أنت سبحانك إني كنت من الظالمين.',3],
    ['الوالدين','رب اغفر لي ولوالدي وارحمهما كما رباني صغيراً.',3],['صلاح الدين والدنيا','اللهم أصلح لي ديني الذي هو عصمة أمري وأصلح لي دنياي.',1],
    ['المغفرة والرحمة','رب اغفر وارحم وأنت خير الراحمين.',3],['تيسير الأمور','اللهم لا سهل إلا ما جعلته سهلاً وأنت تجعل الحزن سهلاً.',3],
    ['العفو والعافية','اللهم إني أسألك العفو والعافية في الدنيا والآخرة.',3],['الهم والحزن','اللهم إني أعوذ بك من الهم والحزن والعجز والكسل.',1],
    ['الثبات','يا مقلب القلوب ثبت قلبي على دينك.',3],['الرزق الحلال','اللهم اكفني بحلالك عن حرامك وأغنني بفضلك عمن سواك.',3],
    ['الذرية والأهل','ربنا هب لنا من أزواجنا وذرياتنا قرة أعين.',1],['العلم النافع','اللهم إني أسألك علماً نافعاً ورزقاً طيباً وعملاً متقبلاً.',1],
    ['شر النفس','اللهم إني أعوذ بك من شر سمعي وبصري ولساني وقلبي.',1],['حسن الخاتمة','اللهم اجعل خير أعمالي خواتمها وخير أيامي يوم ألقاك.',1],
    ['شكر النعم','اللهم أعني على ذكرك وشكرك وحسن عبادتك.',3]
  ];
  const S={dark:false,z:['سبحان الله','الحمد لله','الله أكبر','أستغفر الله'],cur:'سبحان الله',c:0,g:33,mode:'m',
    m:[{t:'أصبحنا وأصبح الملك لله والحمد لله.',n:1,d:0},{t:'رضيت بالله رباً وبالإسلام ديناً.',n:3,d:0}],
    e:[{t:'أمسينا وأمسى الملك لله والحمد لله.',n:1,d:0},{t:'أعوذ بكلمات الله التامات من شر ما خلق.',n:3,d:0}],
    du:D.map(([ti,t,n])=>({ti,t,n,d:0}))};
  let st=JSON.parse(JSON.stringify(S));
  const save=()=>localStorage.setItem(K,JSON.stringify(st));
  const load=()=>{try{const r=JSON.parse(localStorage.getItem(K));if(r)st={...S,...r};if(!st.du||!st.du.length)st.du=S.du;}catch{}};
  const theme=()=>{document.body.classList.toggle('dark',!!st.dark);const b=document.getElementById('themeToggle');if(b)b.textContent=st.dark?'☀️ نهاري':'🌙 ليلي';};
  function drawT(){
    document.getElementById('activeZekrTitle').textContent=st.cur;document.getElementById('tasbeehCount').textContent=st.c;
    const note=document.getElementById('tasbeehNote'),bar=document.getElementById('progressBar');
    if(st.g>0){bar.style.width=Math.min(100,Math.round(st.c/st.g*100))+'%';note.textContent=st.c>=st.g?'تم الهدف':'المتبقي: '+(st.g-st.c);}
    else{bar.style.width='100%';note.textContent='مفتوح';}
    const ch=document.getElementById('zekrChips');ch.innerHTML='';
    st.z.forEach(x=>{const b=document.createElement('button');b.type='button';b.className='chip'+(x===st.cur?' active':'');b.textContent=x;
      b.onclick=()=>{st.cur=x;st.c=0;save();drawT();};ch.appendChild(b);});
  }
  function drawL(arr,id,hasTitle){
    const box=document.getElementById(id);box.innerHTML='';
    arr.forEach(i=>{const card=document.createElement('div');card.className='item-card'+(i.d>=i.n?' finished':'');
      if(hasTitle&&i.ti){const h=document.createElement('div');h.style.cssText='font-weight:bold;color:var(--primary);margin-bottom:4px;';h.textContent=i.ti;card.appendChild(h);}
      const p=document.createElement('p');p.className='item-text';p.textContent=i.t;
      const b=document.createElement('span');b.className='badge';b.textContent=i.d>=i.n?'مكتمل':i.d+'/'+i.n;
      card.append(p,b);card.onclick=()=>{if(i.d<i.n){i.d++;save();drawAll();}};box.appendChild(card);});
  }
  const drawAll=()=>{drawL(st.mode==='m'?st.m:st.e,'azkarContainer',false);drawL(st.du,'duaaContainer',true);
    document.getElementById('filterMorning').classList.toggle('active',st.mode==='m');document.getElementById('filterEvening').classList.toggle('active',st.mode!=='m');};
  document.getElementById('themeToggle').onclick=()=>{st.dark=!st.dark;save();theme();};
  document.querySelectorAll('.tab-btn').forEach(b=>b.onclick=()=>{const t=b.dataset.panel;
    document.querySelectorAll('.tab-btn').forEach(x=>x.classList.toggle('active',x===b));
    document.querySelectorAll('.panel').forEach(p=>p.classList.toggle('active',p.id==='panel-'+t));});
  document.querySelectorAll('.goal-pill').forEach(p=>p.onclick=()=>{st.g=+p.dataset.goal;st.c=0;
    document.querySelectorAll('.goal-pill').forEach(x=>x.classList.remove('active'));p.classList.add('active');save();drawT();});
  document.getElementById('tasbeehBtn').onclick=()=>{if(!st.g||st.c<st.g){st.c++;save();drawT();}};
  document.getElementById('resetTasbeehBtn').onclick=()=>{st.c=0;save();drawT();};
  document.getElementById('addZekrBtn').onclick=()=>{const i=document.getElementById('customZekrInput'),v=i.value.trim();
    if(!v)return;if(!st.z.includes(v))st.z.push(v);st.cur=v;st.c=0;i.value='';save();drawT();};
  document.getElementById('filterMorning').onclick=()=>{st.mode='m';save();drawAll();};
  document.getElementById('filterEvening').onclick=()=>{st.mode='e';save();drawAll();};
  document.getElementById('resetAzkarBtn').onclick=()=>{(st.mode==='m'?st.m:st.e).forEach(i=>i.d=0);save();drawAll();};
  document.getElementById('resetDuaaBtn').onclick=()=>{st.du.forEach(i=>i.d=0);save();drawAll();};
  load();theme();drawT();drawAll();
})();
// 문제 뽑기: 뽑기 → 준비·말하기 타이머 → 채점 → 저장
// 주소 끝에 #유형(story, writing, scenario, scene, image, critique, open)이나 #문제(story-3)를 붙이면 그대로 열립니다.
(function(){
  const $=s=>document.querySelector(s);
  const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const T=Object.assign({},WB_TYPES,{open:'공개 문항'});
  const mmss=s=>{const a=Math.abs(s);const h=Math.floor(a/3600),m=Math.floor(a%3600/60),x=Math.floor(a%60);return (s<0?'+':'')+(h?h+':'+String(m).padStart(2,'0'):String(m).padStart(2,'0'))+':'+String(x).padStart(2,'0')};
  const dur=s=>s>=3600&&s%3600===0?s/3600+'시간':s>=60?Math.floor(s/60)+'분'+(s%60?' '+s%60+'초':''):s+'초';
  // 기출·연습 세트(silgi/data/exams.js의 PRACTICE)를 같은 모양으로 바꿔 합칩니다
  const MAP={soongsil:'story',sungkyul:'story',dongbang:'story',seoul:'writing',knua:'writing',daejin:'open'};
  const EXTRA=Object.keys(PRACTICE).filter(k=>MAP[k]).flatMap(k=>{const P=PRACTICE[k];return P.sets.map((w,i)=>({id:`x-${k}-${i+1}`,t:MAP[k],x:1,name:P.name,meta:'',rule:P.rule,prep:Math.round((P.min||0)*60),talk:P.talk||(k==='sungkyul'?90:0),
    h:k==='daejin'?`<ol>${w.map(x=>`<li>${esc(x)}</li>`).join('')}</ol>`:k==='dongbang'?`<p class="small">사진 설명</p><p class="big">${esc(w[0])}</p>`:`<p class="big">${w.map(x=>`<span>${esc(x)}</span>`).join('')}</p>`,a:''}))});
  const ALL=[...WB_PROB.map(p=>Object.assign({},p,{name:`문제 ${p.n}. ${p.name}`})),...EXTRA];
  let type='story',src='',cur=null,phase=0,left=0,end=0,tick=null;
  const rec=Rec.mount($('#rec'));

  $('#ty').innerHTML=Object.keys(T).map(k=>`<button type="button" data-v="${k}">${T[k]}</button>`).join('');
  const pool=()=>ALL.filter(p=>p.t===type&&(!src||(src==='wb')===!p.x));
  function setType(k){type=k;$('#ty').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===k?'true':'false'));
    const hasWb=k!=='open',hasX=ALL.some(p=>p.t===k&&p.x);if(!hasWb||!hasX)src='';
    $('#src').innerHTML=(hasWb&&hasX?'<option value="">자료집 + 기출·연습 세트</option><option value="wb">자료집 문제만</option><option value="x">기출·연습 세트만</option>':`<option value="">${hasWb?'자료집 문제':'대진대 공개 문항'}</option>`);$('#src').value=src;fill()}
  function fill(){$('#one').innerHTML='<option value="">직접 고르기</option>'+pool().map(p=>`<option value="${p.id}">${esc(p.name)}${p.x?' '+esc(p.id.split('-')[2]):''}</option>`).join('')}
  $('#ty').onclick=e=>{const b=e.target.closest('button');if(b){setType(b.dataset.v);hash(b.dataset.v)}};
  $('#src').onchange=e=>{src=e.target.value;fill()};
  $('#one').onchange=e=>{if(e.target.value)show(e.target.value)};
  $('#pick').onclick=()=>{const a=pool(),done=new Set(Store.get('prac',[]).map(x=>x.p));
    // 아직 안 푼 문제부터 뽑습니다
    let b=a.filter(p=>!done.has(p.id)&&(!cur||p.id!==cur.id));if(!b.length)b=a.filter(p=>!cur||p.id!==cur.id);if(!b.length)b=a;show(b[Math.floor(Math.random()*b.length)].id)};
  const hash=h=>{try{history.replaceState(null,'','#'+h)}catch(e){}};

  // ---- 문제 보이기 ----
  const steps=()=>[...(cur.prep?[[cur.talk?'준비':'쓰기',cur.prep]]:[]),...(cur.talk?[['말하기',cur.talk]]:[]),['채점',0]];
  function show(id){cur=ALL.find(p=>p.id===id);if(!cur)return;hash(id);phase=0;rec.clear();
    $('#work').hidden=false;$('#nm').textContent=cur.name;$('#mt').textContent=[cur.x?'기출·연습 세트':cur.meta,cur.prep?`${cur.talk?'준비':'쓰기'} ${dur(cur.prep)}`:'',cur.talk?`말하기 ${dur(cur.talk)}`:''].filter((x,i)=>x&&!(i&&/준비|말하기|\d분|시간/.test(cur.meta)&&!cur.x)).join(' · ');
    $('#pb').innerHTML=(cur.h)+(cur.rule?`<p class="small">${esc(cur.rule)}</p>`:'');
    $('#ans').value='';$('#fixn').value='';$('#ansbox').hidden=true;$('#ansbtn').hidden=!cur.a;$('#ansbtn').textContent='해설 보기';$('#msg').textContent='';
    const R=cur.t==='open'?{rows:IV_RUB,last:''}:WB_RUB[cur.t];
    $('#rb').innerHTML=R.rows.map((r,i)=>`<tr><td>${esc(r[0])}</td>${[4,2,0].map((v,j)=>`<td><label><input type="radio" name="r${i}" value="${v}"><span><b>${v}점</b> ${esc(r[j+1])}</span></label></td>`).join('')}</tr>`).join('');
    $('#lastck').innerHTML=R.last?`<b>마지막 점검</b> ${R.last.replace(/</g,'&lt;')}`:'';
    $('#recwrap').hidden=!cur.talk;sum();old();go(0);
    $('#work').scrollIntoView({block:'start',behavior:'smooth'})}
  function go(i){stop();phase=i;const S=steps();$('#sb').innerHTML=S.map((s,j)=>`<li${j===i?' aria-current="step"':''}>${j+1}. ${s[0]}${s[1]?' '+dur(s[1]):''}</li>`).join('');
    const last=i===S.length-1;left=S[i][1];$('#tm').textContent=last?'':mmss(left);$('#tm').classList.remove('done');$('#tgo').hidden=last;$('#tgo').textContent=S[i][0]+' 시작';$('#nx').hidden=last;$('#nx').textContent=S[i+1]?S[i+1][0]+(S[i+1][0]==='말하기'?'로':'으로')+' 넘어가기':'';
    if(last)$('#nx').hidden=true;$('#tl').textContent=last?'아래 채점표에서 점수를 고르세요.':i===0&&!cur.prep?'영화를 다 본 뒤 바로 누르세요.':''}
  function stop(){clearInterval(tick);tick=null}
  function run(){if(tick){stop();left=(end-Date.now())/1000;$('#tgo').textContent='이어서';return}
    end=Date.now()+left*1000;$('#tgo').textContent='멈춤';if(steps()[phase][0]==='말하기')rec.start();
    tick=setInterval(()=>{const l=(end-Date.now())/1000;left=l;$('#tm').textContent=mmss(l>0?Math.ceil(l):Math.floor(l));
      if(l<=0){const S=steps();if(S[phase][0]==='준비'){go(phase+1);run();$('#tl').textContent='준비 시간이 끝났습니다. 바로 말하세요.'}
        else{$('#tm').classList.add('done');$('#tl').textContent='시간이 지났습니다. 끝맺고 채점으로 넘어가세요.'}}},250)}
  $('#tgo').onclick=run;$('#nx').onclick=()=>{const was=steps()[phase][0];if(was==='말하기')rec.stop();go(phase+1);if(steps()[phase][0]==='말하기')run();else $('#score').scrollIntoView({block:'start',behavior:'smooth'})};
  $('#re').onclick=()=>{rec.clear();go(0)};

  // ---- 채점 · 저장 ----
  const val=()=>[0,1,2,3,4].map(i=>{const c=document.querySelector(`input[name=r${i}]:checked`);return c?+c.value:null});
  function sum(){const v=val(),n=v.filter(x=>x!=null).length,s=v.reduce((a,b)=>a+(b||0),0);$('#sm').textContent=n?`${s}점`:'–';$('#sr').textContent=n===5?readScore(s):n?`${5-n}개 항목이 남았습니다.`:'20점 만점';$('#save').disabled=n<5}
  $('#rb').onchange=sum;
  $('#save').onclick=()=>{const v=val();const r={id:Store.uid(),date:Store.day(),t:cur.t,p:cur.id,name:cur.name+(cur.x?' '+cur.id.split('-')[2]:''),s:v,sum:v.reduce((a,b)=>a+b,0),fix:$('#fixn').value.trim(),ans:$('#ans').value.trim()};
    const okk=Store.put('prac',r);$('#msg').textContent=okk?'저장했습니다. 이제 해설을 보세요.':'이 브라우저에는 저장되지 않습니다. 창을 닫기 전에 내보내세요.';$('#msg').className='msg'+(okk?'':' no');$('#save').disabled=true;if(cur.a)ans();old();hist();bk()};
  const ans=()=>{$('#ansbox').innerHTML=cur.a+(cur.t==='image'||cur.a.includes('ansdl')?'<p class="small">근거가 있으면 다른 답도 좋은 답입니다.</p>':'');$('#ansbox').hidden=false};
  $('#ansbtn').onclick=()=>{if($('#ansbox').hidden){ans();$('#ansbtn').textContent='해설 접기'}else{$('#ansbox').hidden=true;$('#ansbtn').textContent='해설 보기'}};
  const old=()=>{const a=Store.get('prac',[]).filter(x=>x.p===cur.id);$('#old').innerHTML=a.length?`이 문제의 지난 점수: ${a.slice().reverse().map(x=>`${esc(x.date.slice(5).replace('-','/'))} <b>${x.sum}점</b>`).join(' → ')}`:''};
  Store.submit($('#subm'),'practice',()=>`[${T[cur.t]}] ${cur.name}\n날짜 ${Store.day()} / 점수 ${val().reduce((a,b)=>a+(b||0),0)}\n\n내 답\n${$('#ans').value}\n\n고칠 것\n${$('#fixn').value}`);

  // ---- 지난 기록 ----
  function hist(){const a=Store.get('prac',[]);
    if(!a.length){$('#hist').innerHTML='<p class="empty">아직 저장한 점수가 없습니다. 문제를 풀고 점수를 저장하면 여기에 쌓입니다.</p>';return}
    const by=Object.keys(T).map(k=>[k,a.filter(x=>x.t===k)]).filter(x=>x[1].length);
    $('#hist').innerHTML=`<div class="cmp" style="max-width:820px;margin-bottom:20px">${by.map(([k,v])=>{const m=v.reduce((s,x)=>s+x.sum,0)/v.length;return `<div class="r"><span><b>${T[k]}</b> ${v.length}번</span><span class="t"><span class="f" style="width:${m/20*100}%"></span></span><span class="n">평균 ${m.toFixed(1)}</span></div>`}).join('')}</div>
    <div class="list">${a.map(x=>`<details class="card s"><summary><span class="t1">${esc(x.name)} <span class="d">${T[x.t]||''}</span></span><span class="no">${esc(x.date)}</span><span class="meta"><b>${x.sum}점</b>${x.fix?`<span>고칠 것: ${esc(x.fix)}</span>`:''}</span></summary><div class="body">${x.ans?`<p class="para" style="white-space:pre-wrap">${esc(x.ans)}</p>`:'<p class="small">적어 둔 답이 없습니다.</p>'}<p class="small">${(x.t==='open'?IV_RUB:WB_RUB[x.t].rows).map((r,i)=>`${esc(r[0])} ${x.s[i]}`).join(' · ')}</p><div class="ctrl"><a class="btn ghost" href="#${x.p}" data-p="${x.p}">다시 풀기</a> <button type="button" class="clear" data-del="${x.id}">지우기</button></div></div></details>`).join('')}</div>`;
    $('#hist').querySelectorAll('[data-del]').forEach(b=>Store.twice(b,()=>{Store.drop('prac',b.dataset.del);hist();bk()}));
    $('#hist').querySelectorAll('[data-p]').forEach(b=>b.onclick=e=>{e.preventDefault();const p=ALL.find(x=>x.id===b.dataset.p);if(p){setType(p.t);show(p.id)}})}
  const bk=Store.backup($('#bk'),()=>{hist()});
  function fromHash(){const h=decodeURIComponent(location.hash.slice(1));const p=ALL.find(x=>x.id===h);if(p){src='';setType(p.t);show(p.id)}else setType(T[h]?h:'story')}
  addEventListener('hashchange',fromHash);fromHash();hist();
})();

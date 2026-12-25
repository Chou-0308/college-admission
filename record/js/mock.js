// 모의면접 하기: 준비(질문 고르기) → 면접(한 문항씩) → 정리·채점 → 저장
// 주소 끝 #real 실제 시험 복기로 시작, #edit=기록번호 저장한 기록 고치기, #again 기록 페이지에서 고른 질문으로 시작
(function(){
  const M=['막힘','보통','잘함'];
  const KT=['구술·일반 면접','실기 답안 꼬리질문','이야기 구술','작문','시나리오 분석','장면 구성','이미지 분석','영상 비평','공개 문항','학종 서류 면접'];
  let R=null,kind='mock',sel=[],i=0,tq=0,t0=0,tick=null,dirty=false;
  const mm=s=>`${String(Math.floor(s/60)).padStart(2,'0')}:${String(Math.floor(s%60)).padStart(2,'0')}`;
  const blankQ=q=>({q,a:'',f:'',m:null,s:0});
  const show=id=>['setup','live','write'].forEach(k=>$('#'+k).hidden=k!==id);
  const up=el=>$(el).scrollIntoView({block:'start',behavior:'smooth'});
  // ---- 준비 ----
  const recs=()=>Store.get('mock',[]);
  const uniq=a=>[...new Set(a.filter(Boolean))];
  $('#kt').innerHTML=KT.map(k=>`<option>${k}</option>`).join('');
  // 12월부터는 다음다음 학년도, 그 전에는 다음 학년도 시험을 준비한다고 보고 미리 골라 둡니다
  const guess=d=>{const y=+d.slice(0,4),m=+d.slice(5,7);return String(m>=12?y+2:y+1)};
  const Y0=new Date().getFullYear();$('#yr').innerHTML=[Y0+3,Y0+2,Y0+1,Y0,Y0-1,Y0-2].map(y=>`<option value="${y}">${y}학년도</option>`).join('');
  const names=uniq([...RECAPS.map(r=>r.u),'국민대','단국대','용인대','성균관대','중앙대','동국대']).sort((a,b)=>a.localeCompare(b,'ko'));
  const lists=()=>{$('#whos').innerHTML=uniq(recs().map(r=>r.who)).map(w=>`<option value="${esc(w)}">`).join('');$('#univs').innerHTML=uniq([...recs().map(r=>r.u),...names]).map(w=>`<option value="${esc(w)}">`).join('')};
  function setKind(k){kind=k;$('#kind').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===k?'true':'false'));$('#qbox').hidden=k==='real';$('#iv-w').hidden=k==='real';$('#realbox').hidden=k!=='real';$('#rubbox').hidden=k==='real';$('#w-h').textContent=k==='real'?'복기 적고 저장하기':'정리하고 저장하기'}
  $('#kind').onclick=e=>{const b=e.target.closest('button');if(!b||b.dataset.v===kind)return;setKind(b.dataset.v);if(kind==='real'){if(!R)R=fresh();R.kind='real';toWrite(false)}else{if(R)R.kind='mock';show('setup')}};
  // 고른 대학의 복기에 나온 실제 질문을 묶음 맨 앞에 넣습니다
  const uq=()=>{const u=$('#univ').value.trim();if(u.length<2)return null;const a=RECAPS.filter(r=>u.startsWith(r.u)||r.u.startsWith(u.split(' ')[0]));const q=uniq(a.flatMap(r=>r.qa.map(x=>x[0])).filter(x=>x&&x.length>5&&!/^\(/.test(x)));return q.length?['u',`${a[0].u} 복기에 나온 질문`,q]:null};
  const groups=()=>{const u=uq(),w=weak();return [...(u?[u]:[]),...(w.length?[['w','내가 막혔던 질문',w]]:[]),...QBANK]};
  const weak=()=>{const m=new Map();recs().slice().sort((a,b)=>String(a.date).localeCompare(String(b.date))||(a.upd||0)-(b.upd||0)).forEach(r=>(r.qs||[]).forEach(q=>{if(q.q&&q.m!=null)m.set(q.q,q.m)}));return [...m].filter(x=>x[1]<2).map(x=>x[0])};
  let gk='twenty';
  function drawG(){const g=groups();if(!g.some(x=>x[0]===gk))gk='twenty';$('#qg').innerHTML=g.map(x=>`<option value="${x[0]}"${x[0]===gk?' selected':''}>${esc(x[1])} (${x[2].length})</option>`).join('');drawL()}
  function drawL(){const g=groups().find(x=>x[0]===gk);$('#ql').innerHTML=g[2].map(q=>`<li><label><input type="checkbox" value="${esc(q)}"${sel.includes(q)?' checked':''}><span>${esc(q)}</span></label></li>`).join('');drawS()}
  function drawS(){$('#qn').textContent=sel.length?`${sel.length}개 고름`:'';$('#start').disabled=!sel.length;$('#q0').hidden=!sel.length;
    $('#qsel').innerHTML=sel.length?`<details${sel.length<=8?' open':''}><summary class="flab" style="cursor:pointer">면접 순서</summary><ol style="margin:8px 0 0;padding-left:1.4em;display:grid;gap:5px">${sel.map((q,n)=>`<li>${esc(q)} <button type="button" class="clear" data-x="${n}" aria-label="이 질문 빼기">빼기</button></li>`).join('')}</ol></details>`:'<p class="small">질문을 고르면 고른 순서대로 묻습니다. 대학을 적으면 그 대학 복기에 나온 질문 묶음이 생깁니다.</p>'}
  $('#qg').onchange=e=>{gk=e.target.value;drawL()};
  $('#ql').onchange=e=>{const q=e.target.value;if(e.target.checked){if(!sel.includes(q))sel.push(q)}else sel=sel.filter(x=>x!==q);drawS()};
  $('#qsel').onclick=e=>{const b=e.target.closest('[data-x]');if(b){sel.splice(+b.dataset.x,1);drawL()}};
  const rnd=(a,n)=>{const b=a.filter(q=>!sel.includes(q));const o=[];while(b.length&&o.length<n)o.push(b.splice(Math.floor(Math.random()*b.length),1)[0]);return o};
  $('#q5').onclick=()=>{sel.push(...rnd(groups().find(x=>x[0]===gk)[2],5));drawL()};
  $('#qmix').onclick=()=>{const g=k=>(groups().find(x=>x[0]===k)||[,,[]])[2];const plan=$('#kt').value==='학종 서류 면접'?[['basic',2],['record',3],['person',2],['major',1]]:[['basic',1],['u',2],['work',2],['dir',1],['theory',1],['major',1]];
    const add=[];plan.forEach(([k,n])=>add.push(...rnd(g(k),n).filter(q=>!add.includes(q))));while(add.length<8){const x=rnd(g('twenty').filter(q=>!add.includes(q)),1);if(!x.length)break;add.push(x[0])}sel.push(...add);drawL()};
  $('#q0').onclick=()=>{sel=[];drawL()};
  $('#qa-f').onsubmit=e=>{e.preventDefault();const q=$('#qa-i').value.trim();if(q&&!sel.includes(q))sel.push(q);$('#qa-i').value='';drawS()};
  $('#univ').addEventListener('change',()=>{const u=uq();if(u&&gk==='twenty')gk='u';drawG()});
  const fresh=()=>({id:Store.uid(),kind,qs:[],me:Array(5).fill(null),iv:Array(5).fill(null)});
  const meta=()=>{Object.assign(R,{kind,who:$('#who').value.trim(),u:$('#univ').value.trim(),kt:$('#kt').value,y:$('#yr').value,date:$('#date').value||Store.day(),by:$('#iv').value.trim()})};
  $('#start').onclick=()=>{R=fresh();R.qs=sel.map(blankQ);meta();i=0;t0=Date.now();dirty=true;show('live');liveQ();up('#live')};
  $('#direct').onclick=()=>{R=fresh();R.qs=(sel.length?sel:['']).map(blankQ);meta();toWrite(true)};
  // ---- 면접 ----
  const rec=Rec.mount($('#rec'));
  function liveQ(){const q=R.qs[i];$('#lv-i').textContent=`${i+1} / ${R.qs.length}`;$('#lv-q').textContent=q.q;$('#lv-f').value=q.f;tq=Date.now()-(q.s||0)*1000;mark(q.m);$('#lv-n').textContent=i===R.qs.length-1?'끝내고 정리하기':'다음 질문';$('#lv-e').hidden=i===R.qs.length-1;$('#lv-p').disabled=!i;
    clearInterval(tick);const f=()=>{const s=(Date.now()-tq)/1000;$('#lv-t').textContent=mm(s);$('#lv-t').classList.toggle('done',s>90);$('#lv-all').textContent=`전체 ${mm((Date.now()-t0)/1000)}`};f();tick=setInterval(f,500)}
  const mark=m=>$('#lv-m').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',m!=null&&+b.dataset.m===m?'true':'false'));
  const keep=()=>{const q=R.qs[i];q.s=Math.round((Date.now()-tq)/1000);q.f=$('#lv-f').value.trim()};
  $('#lv-m').onclick=e=>{const b=e.target.closest('button');if(!b)return;R.qs[i].m=+b.dataset.m;mark(R.qs[i].m)};
  const fin=()=>{keep();clearInterval(tick);rec.stop();R.t=Math.round((Date.now()-t0)/1000);toWrite(true)};
  $('#lv-n').onclick=()=>{if(i===R.qs.length-1){fin();return}keep();i++;liveQ()};
  $('#lv-p').onclick=()=>{keep();i--;liveQ()};$('#lv-e').onclick=fin;
  // ---- 정리 ----
  function toWrite(scroll){dirty=true;show('write');if(kind==='real')$('#setup').hidden=false;if(!R.qs.length)R.qs=[blankQ(''),blankQ(''),blankQ('')];rows();
    // 녹음을 들으며 정리할 수 있게 녹음 상자를 옮겨 둡니다
    if(kind!=='real')$('#rows').before($('#rec'));
    $('#rb').innerHTML=IV_RUB.map((r,n)=>`<tr><td>${esc(r[0])}<span class="who" style="font-weight:400;font-size:.8rem;color:var(--muted);display:block;white-space:normal">4 ${esc(r[1])}<br>2 ${esc(r[2])}<br>0 ${esc(r[3])}</span></td>${['me','iv'].map(w=>`<td><div class="mk">${[4,2,0].map(v=>`<label style="align-items:center"><input type="radio" name="${w}${n}" value="${v}"${R[w][n]===v?' checked':''} style="margin:0"> <span>${v}</span></label>`).join('')}</div></td>`).join('')}</tr>`).join('');
    [['good','good'],['fix','fix'],['memo','memo'],['r-pr','pr'],['r-p','p'],['r-do','todo'],['r-a','a'],['r-cut','cut'],['r-res','res']].forEach(([a,b])=>{$('#'+a).value=R[b]||''});
    sums();$('#msg').textContent='';$('#save').disabled=false;if(scroll)up('#write')}
  function rows(){$('#rows').innerHTML=R.qs.map((q,n)=>`<div class="qrow" data-n="${n}"><div class="qh"><b>질문 ${n+1}${q.s?` <span class="small">${mm(q.s)}</span>`:''}</b><button type="button" class="clear" data-rm="${n}">빼기</button></div>
    <label class="fld"><span class="small">질문</span><input data-k="q" value="${esc(q.q)}"></label>
    <label class="fld"><span class="small">내 답</span><textarea data-k="a" rows="2">${esc(q.a)}</textarea></label>
    <label class="fld"><span class="small">꼬리질문과 반응</span><textarea data-k="f" rows="1">${esc(q.f)}</textarea></label>
    <div class="mk" role="group" aria-label="답은 어땠나요">${[2,1,0].map(m=>`<button type="button" data-m="${m}" aria-pressed="${q.m===m}">${M[m]}</button>`).join('')}</div></div>`).join('')}
  $('#rows').addEventListener('input',e=>{const k=e.target.dataset.k;if(k)R.qs[+e.target.closest('.qrow').dataset.n][k]=e.target.value});
  $('#rows').addEventListener('click',e=>{const r=e.target.closest('.qrow');if(!r)return;const n=+r.dataset.n;const m=e.target.closest('[data-m]');if(m){const v=+m.dataset.m;R.qs[n].m=R.qs[n].m===v?null:v;r.querySelectorAll('[data-m]').forEach(b=>b.setAttribute('aria-pressed',R.qs[n].m===+b.dataset.m?'true':'false'))}if(e.target.dataset.rm){R.qs.splice(n,1);rows()}});
  $('#addq').onclick=()=>{R.qs.push(blankQ(''));rows();const x=$('#rows').lastElementChild.querySelector('input');x.focus()};
  const tot=a=>a.every(x=>x!=null)?a.reduce((x,y)=>x+y,0):null;
  function sums(){const a=tot(R.me),b=tot(R.iv);const d=IV_RUB.map((r,n)=>R.me[n]!=null&&R.iv[n]!=null&&Math.abs(R.me[n]-R.iv[n])>=2?r[0]:'').filter(Boolean);
    $('#rbs').innerHTML=[a!=null?`나 <b>${a}점</b>`:'',b!=null?`면접관 <b>${b}점</b>`:'',d.length?`서로 다르게 본 항목: <b>${d.map(esc).join(', ')}</b>. 여기부터 고치세요.`:a!=null&&b!=null?'두 사람이 비슷하게 봤습니다.':''].filter(Boolean).join(' · ')||'20점 만점입니다.'}
  $('#rb').onchange=e=>{const m=e.target.name.match(/^(me|iv)(\d)$/);R[m[1]][+m[2]]=+e.target.value;sums()};
  const pull=()=>{meta();[['good','good'],['fix','fix'],['memo','memo']].forEach(([a,b])=>R[b]=$('#'+a).value.trim());if(kind==='real')[['r-pr','pr'],['r-p','p'],['r-do','todo'],['r-a','a'],['r-cut','cut'],['r-res','res']].forEach(([a,b])=>R[b]=$('#'+a).value.trim());R.qs.forEach(q=>['q','a','f'].forEach(k=>q[k]=(q[k]||'').trim()))};
  $('#save').onclick=()=>{pull();const c=Object.assign({},R,{qs:R.qs.filter(q=>q.q||q.a||q.f)});
    if(!c.qs.length&&!c.p&&!c.good&&!c.fix){$('#msg').textContent='질문이나 고칠 점을 하나라도 적어 주세요.';$('#msg').className='msg no';return}
    const ok=Store.put('mock',c);if(c.who)Store.set('who',c.who);dirty=false;$('#msg').className='msg'+(ok?'':' no');
    $('#msg').innerHTML=ok?'저장했습니다. <a href="list.html">기록 보러 가기</a>':'이 브라우저에는 저장되지 않습니다. <a href="list.html#backup">창을 닫기 전에 내보내세요.</a>';lists()};
  Store.twice($('#drop'),()=>{dirty=false;R=null;sel=[];location.hash='';location.reload()},'저장하지 않은 내용이 사라집니다. 한 번 더 누르세요');
  Store.submit($('#subm'),'mock',()=>{pull();return recText(R)});
  addEventListener('beforeunload',e=>{if(dirty){e.preventDefault();e.returnValue=''}});
  // ---- 시작 ----
  lists();$('#date').value=Store.day();$('#yr').value=guess(Store.day());$('#who').value=Store.get('who','')||'';
  $('#date').onchange=e=>{if(e.target.value)$('#yr').value=guess(e.target.value)};
  setKind('mock');drawG();
  const h=decodeURIComponent(location.hash.slice(1));
  if(h==='real'){setKind('real');R=fresh();toWrite(false)}
  else if(h==='again'){sel=Store.get('queue',[]);drawL();up('#qbox')}
  else if(h.startsWith('edit=')){const r=recs().find(x=>x.id===h.slice(5));if(r){R=JSON.parse(JSON.stringify(r));R.me=R.me||Array(5).fill(null);R.iv=R.iv||Array(5).fill(null);setKind(R.kind);$('#who').value=R.who||'';$('#univ').value=R.u||'';$('#kt').value=R.kt||KT[0];$('#yr').value=R.y;$('#date').value=R.date;$('#iv').value=R.by||'';toWrite(false);$('#setup').hidden=false;$('#qbox').hidden=true;$('#s-h').textContent='저장한 기록 고치기'}}
})();

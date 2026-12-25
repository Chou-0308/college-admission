// 모의면접 기록: 목록, 점수 비교, 막힌 질문, 백업
(function(){
  const $=s=>document.querySelector(s);
  const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const M=['막힘','보통','잘함'];const uniq=a=>[...new Set(a.filter(Boolean))];
  const tot=a=>a&&a.length&&a.every(x=>x!=null)?a.reduce((x,y)=>x+y,0):null;
  const best=r=>{const a=tot(r.iv),b=tot(r.me);return a!=null?a:b};// 면접관 점수가 있으면 그것으로 비교
  const st={q:'',k:'',w:'',u:'',y:''};
  // 처음 온 사람이 화면을 미리 볼 수 있는 예시(저장되지 않음)
  const q=(q,a,f,m,s)=>({q,a,f,m,s});
  const DEMO=[
    {id:'d3',kind:'mock',who:'연출A',u:'서경대',kt:'시나리오 분석',y:'2028',date:'2027-02-10',by:'선생님',t:660,me:[4,4,2,4,4],iv:[4,4,2,2,4],good:'첫 문장에 장르와 근거를 함께 말함',fix:'답이 1분을 넘기지 않게 줄이기',qs:[q('좋아하는 감독은?','윤가은. 아이의 얼굴에 오래 머무는 방식','그 감독의 아쉬운 점은?',1,70),q('가장 자신 있는 작품','동아리 단편, 연출. 버스 정류장 장면','왜 그렇게 찍었어요?',2,55),q('이 장면은 누구의 시점인가요?','딸의 시점. 카메라가 딸을 가장 오래 따라감','다른 해석은?',2,62)]},
    {id:'d2',kind:'mock',who:'연출A',u:'서경대',kt:'시나리오 분석',y:'2028',date:'2027-01-20',by:'친구B',t:720,me:[4,4,2,2,4],iv:[2,4,0,2,2],good:'소품을 짚어 근거를 댐',fix:'결론부터 말하기',qs:[q('좋아하는 감독은?','윤가은','왜 좋아해요?',0,40),q('이 장면은 누구의 시점인가요?','딸','근거는?',1,50),q('본인 전공으로 어떻게 찍을 건가?','고정된 숏으로 두 사람 사이를 비워 둠','',2,58)]},
    {id:'d1',kind:'mock',who:'연출A',u:'숭실대',kt:'이야기 구술',y:'2028',date:'2027-01-06',by:'친구B',t:540,me:[2,2,2,2,2],iv:[2,2,0,0,2],good:'목소리가 또렷함',fix:'결말을 먼저 정하고 시작하기',qs:[q('결말을 좀 지어 봐','주인공이 화해함','어떻게요?',0,35),q('이 이야기의 주제가 뭐야?','가족','한 문장으로',0,25)]}
  ];
  let demo=false;const all=()=>demo?DEMO:Store.get('mock',[]).slice().sort((a,b)=>String(b.date).localeCompare(String(a.date))||(b.upd||0)-(a.upd||0));
  const mm=s=>s>=60?`${Math.floor(s/60)}분${s%60?' '+s%60+'초':''}`:s+'초';
  function filters(){const a=all();const o=(id,l,v,k)=>{$(id).innerHTML=`<option value="">${l}</option>`+v.map(x=>`<option value="${esc(x)}"${st[k]===x?' selected':''}>${esc(k==='y'?x+'학년도':x)}</option>`).join('')};
    $('#f-k').innerHTML=`<option value="">전체 구분</option><option value="mock"${st.k==='mock'?' selected':''}>모의면접</option><option value="real"${st.k==='real'?' selected':''}>실제 시험 복기</option>`;
    o('#f-w','모든 별칭',uniq(a.map(r=>r.who)).sort(),'w');o('#f-u','전체 대학',uniq(a.map(r=>r.u)).sort((x,y)=>x.localeCompare(y,'ko')),'u');o('#f-y','전체 학년도',uniq(a.map(r=>r.y)).sort().reverse(),'y')}
  $('#q').oninput=e=>{st.q=e.target.value.trim();list()};[['k','#f-k'],['w','#f-w'],['u','#f-u'],['y','#f-y']].forEach(([k,s])=>$(s).onchange=e=>{st[k]=e.target.value;list()});
  const demoBtn='<button type="button" class="btn ghost" data-demo>예시로 화면 둘러보기</button>';
  function list(){const a=all(),n=st.q.toLowerCase();const r=a.filter(x=>(!st.k||x.kind===st.k)&&(!st.w||x.who===st.w)&&(!st.u||x.u===st.u)&&(!st.y||x.y===st.y)&&(!n||recText(x).toLowerCase().includes(n)));
    $('#cnt').textContent=a.length?`${r.length}건`:'';
    $('#list').innerHTML=r.length?r.map(x=>{const s1=tot(x.me),s2=tot(x.iv);return `<details class="card s${x.kind==='real'?' old':''}"><summary><span class="t1">${esc(x.u||'대학 미정')} <span class="d">${esc([x.kt,x.who].filter(Boolean).join(' · '))}</span></span><span class="no">${esc(x.date)}</span><span class="meta"><span class="tag">${x.kind==='real'?'실제 시험 복기':'모의면접'}</span><span class="tag">${esc(x.y)}학년도</span>${s1!=null?`<b>나 ${s1}점</b>`:''}${s2!=null?`<b>면접관 ${s2}점</b>`:''}${x.res?`<span class="pill p-${esc(x.res)}">${esc(x.res)}</span>`:''}<span>질문 ${x.qs.length}개</span>${[0,1].map(m=>{const c=x.qs.filter(z=>z.m===m).length;return c?`<span class="mkt m${m}">${M[m]} ${c}</span>`:''}).join('')}</span>${x.fix?`<span class="pv"><b>고칠 것</b>${esc(x.fix)}</span>`:''}</summary>
      <div class="body"><p class="small">${esc([x.by&&`면접관 ${x.by}`,x.t&&`걸린 시간 ${mm(x.t)}`,x.memo].filter(Boolean).join(' · '))}</p>
      ${[['진행 순서','pr'],['받은 문제','p'],['준비 시간에 한 일','todo'],['내가 한 이야기·분석','a'],['끊긴 곳, 분위기','cut']].filter(([,k])=>x[k]).map(([l,k])=>`<div class="rvs"><div class="rvh">${l}</div><p class="para" style="white-space:pre-wrap">${esc(x[k])}</p></div>`).join('')}
      ${x.qs.length?`<div class="qa">${x.qs.map(z=>`<div><div class="q">${esc(z.q||'(질문 없음)')} ${z.m!=null?`<span class="mkt m${z.m}">${M[z.m]}</span>`:''}${z.s?` <span class="small">${mm(z.s)}</span>`:''}</div>${z.a?`<div class="a" style="white-space:pre-wrap">${esc(z.a)}</div>`:''}${z.f?`<p class="small" style="margin-top:4px">꼬리질문: ${esc(z.f)}</p>`:''}</div>`).join('')}</div>`:''}
      ${s1!=null||s2!=null?`<div class="tbl"><table class="hist"><thead><tr><th></th>${IV_RUB.map(r=>`<th>${r[0]}</th>`).join('')}<th>합계</th></tr></thead><tbody>${[['나',x.me,s1],['면접관',x.iv,s2]].filter(z=>z[2]!=null).map(z=>`<tr><td><b>${z[0]}</b></td>${z[1].map(v=>`<td class="n">${v}</td>`).join('')}<td class="n"><b>${z[2]}</b></td></tr>`).join('')}</tbody></table></div>`:''}
      ${x.good?`<div class="note"><b>잘한 점</b><span>${esc(x.good)}</span></div>`:''}${x.fix?`<div class="note"><b>고칠 것</b><span>${esc(x.fix)}</span></div>`:''}
      ${demo?'':`<div class="ctrl" style="display:flex;flex-wrap:wrap;gap:8px"><a class="btn ghost" href="mock.html#edit=${x.id}">고치기</a><button type="button" class="btn ghost" data-c="${x.id}">글자로 복사</button><button type="button" class="btn ghost" data-pr="${x.id}">인쇄하기</button><button type="button" class="clear" data-del="${x.id}">지우기</button></div>`}</div></details>`}).join('')
      :`<div class="empty"><p>${a.length?'조건에 맞는 기록이 없습니다. 고른 조건을 줄여 보세요.':'아직 저장한 기록이 없습니다. 모의면접을 한 번 하고 저장하면 여기에 쌓입니다.'}</p>${a.length?'':`<p style="margin-top:10px">${demoBtn}</p>`}</div>`;
    $('#list').querySelectorAll('[data-del]').forEach(b=>Store.twice(b,()=>{Store.drop('mock',b.dataset.del);draw();bk()}));
    $('#list').querySelectorAll('[data-c]').forEach(b=>b.onclick=async()=>{const t=b.textContent;b.textContent=await Store.copy(recText(all().find(x=>x.id===b.dataset.c)))?'복사했습니다':'복사하지 못했습니다';setTimeout(()=>b.textContent=t,1800)});
    $('#list').querySelectorAll('[data-pr]').forEach(b=>b.onclick=()=>{const d=b.closest('details');document.querySelectorAll('.main>*,.list>*').forEach(x=>{if(!x.contains(d))x.classList.add('noprint')});document.querySelectorAll('#records>h2,#records>.tools').forEach(x=>x.classList.add('noprint'));
      const back=()=>{document.querySelectorAll('.noprint').forEach(x=>x.classList.remove('noprint'));removeEventListener('afterprint',back)};addEventListener('afterprint',back);window.print()})}
  let cw='';
  function cmp(){const a=all().filter(r=>r.kind==='mock'&&best(r)!=null);const ws=uniq(a.map(r=>r.who||'별칭 없음'));
    if(!a.length){$('#cmp').innerHTML='<p class="empty">채점까지 저장한 모의면접이 있으면 회차별 점수를 견주어 보여 줍니다.</p>';return}
    if(!ws.includes(cw))cw=ws[0];const m=a.filter(r=>(r.who||'별칭 없음')===cw).reverse();const g=(r,i)=>tot(r.iv)!=null?r.iv[i]:r.me[i];
    const avg=IV_RUB.map((r,i)=>[r[0],m.reduce((s,x)=>s+g(x,i),0)/m.length]),low=avg.slice().sort((x,y)=>x[1]-y[1])[0];const d=best(m[m.length-1])-best(m[0]);
    $('#cmp').innerHTML=`<div class="row" style="margin-bottom:14px"><select id="cw" aria-label="별칭">${ws.map(w=>`<option${w===cw?' selected':''}>${esc(w)}</option>`).join('')}</select><span class="small">면접관 점수가 있으면 면접관 점수로, 없으면 내 점수로 보여 줍니다(20점 만점).</span></div>
    <div class="box"><h3>회차별 점수</h3><div class="cmp">${m.map(r=>`<div class="r"><span>${esc(r.date)} ${esc(r.u||'')}</span><span class="t"><span class="f" style="width:${best(r)/20*100}%"></span></span><span class="n">${best(r)}점</span></div>`).join('')}</div>${m.length>1?`<p>첫 회보다 <b>${d>0?d+'점 올랐습니다':d<0?-d+'점 내려갔습니다':'그대로입니다'}</b>.</p>`:''}</div>
    <div class="box"><h3>항목별 평균</h3><div class="cmp">${avg.map(([n,v])=>`<div class="r"><span>${esc(n)}</span><span class="t"><span class="f" style="width:${v/4*100}%"></span></span><span class="n">${v.toFixed(1)} / 4</span></div>`).join('')}</div><p>가장 낮은 항목은 <b>${esc(low[0])}</b>입니다. 다음 면접에서는 이것 하나만 고쳐 보세요.</p></div>`;
    $('#cw').onchange=e=>{cw=e.target.value;cmp()}}
  function weak(){const m=new Map();all().slice().reverse().forEach(r=>r.qs.forEach(z=>{if(!z.q||z.m==null)return;const o=m.get(z.q)||{q:z.q,n:0};if(z.m<2)o.n++;o.m=z.m;o.d=r.date;o.u=r.u;m.set(z.q,o)}));
    const w=[...m.values()].filter(x=>x.m<2).sort((a,b)=>a.m-b.m||b.n-a.n);
    $('#weak').innerHTML=w.length?`<ul class="qpickl" style="max-width:900px;max-height:none">${w.map(x=>`<li><label><input type="checkbox" value="${esc(x.q)}" checked><span>${esc(x.q)}<br><span class="small">${esc(x.d)} ${esc(x.u||'')} · 지금까지 ${x.n}번</span></span><span class="mkt m${x.m}" style="margin-left:auto">${M[x.m]}</span></label></li>`).join('')}</ul><div class="ctrl" style="margin-top:12px"><button type="button" class="btn" id="go"${demo?' disabled':''}>고른 질문으로 모의면접 하기</button></div>`:'<p class="empty">막힌 질문이 없습니다. 모의면접에서 질문마다 표시를 남기면 여기에 모입니다.</p>';
    const b=$('#go');if(b)b.onclick=()=>{const v=[...$('#weak').querySelectorAll('input:checked')].map(x=>x.value);if(!v.length)return;Store.set('queue',v);location.href='mock.html#again'}}
  function draw(){const d=$('#demo');d.hidden=!demo;d.innerHTML='<b>예시 화면입니다.</b> 지어낸 기록이며 저장되지 않습니다. <button type="button" class="clear" data-off>예시 닫기</button>';filters();list();cmp();weak()}
  document.addEventListener('click',e=>{if(e.target.closest('[data-demo]')){demo=true;draw();window.scrollTo({top:0})}if(e.target.closest('[data-off]')){demo=false;Object.keys(st).forEach(k=>st[k]='');draw()}});
  draw();const bk=Store.backup($('#bk'),draw);
})();

// 연도별 합격 복기: silgi/data의 복기(boki.js), 자가진단(jindan.js), 기출(exams.js)을 학년도로 묶습니다
// ▶ 새 복기를 silgi/data/boki.js에 넣고 y에 학년도를 적으면 이 페이지에 저절로 들어갑니다. 고칠 것은 아래 IV 하나뿐입니다.
(function(){
  // 학종·면접 후기(경기도교육청 자료집) 건수: 후기 자료를 새로 넣으면 여기도 고치세요 [학년도, 4년제, 전문대]
  const IV={2026:[178,18]};
  const by=(a,f)=>a.reduce((o,x)=>{const k=f(x);(o[k]=o[k]||[]).push(x);return o},{});
  const uniq=a=>[...new Set(a)];
  const Y=by(RECAPS,r=>r.y),ys=Object.keys(Y).sort().reverse();
  const EY=EX.map(e=>Object.assign({yy:(e.y.match(/^\d{4}/)||['예전'])[0]},e)),E=by(EY,e=>e.yy);
  const all=uniq([...ys,...Object.keys(E),...Object.keys(IV)]).filter(y=>/^\d/.test(y)).sort().reverse();
  const nItem=a=>a.reduce((s,e)=>s+e.items.length+(e.img?e.img.length:0),0);
  const rl=r=>isJM(r.u)?'../jeonmun/silgi-reviews.html':'../silgi/reviews.html';
  // ---- 한눈에 보기 ----
  $('#ov-sub').innerHTML=`실기 복기와 자가진단 <b>${RECAPS.length}건</b>, 기출 문항 <b>${nItem(EX)}개</b>를 학년도별로 세었습니다. 학년도는 시험을 본 다음 해입니다(2026년 10월 시험 → 2027학년도).`;
  $('#ov').innerHTML=`<thead><tr><th>학년도</th><th>실기 복기</th><th>복기가 있는 대학</th><th>기출 문항</th><th>학종·면접 후기</th></tr></thead><tbody>${all.map(y=>{const a=Y[y]||[],e=E[y]||[];const us=Object.entries(by(a,r=>r.u)).map(([u,v])=>[u,v.length]).sort((p,q)=>q[1]-p[1]);
    return `<tr><td style="white-space:nowrap">${a.length?`<a href="#y${y}"><b>${y}</b></a>`:`<b>${y}</b>`}</td><td class="n">${a.length?a.length+'건':'–'}</td><td>${us.map(([u,n])=>`${esc(u)}${n>1?' '+n:''}`).join(', ')||'<span class="small">없음</span>'}</td><td class="n">${nItem(e)?nItem(e)+'개':'–'}</td><td>${IV[y]?`<a href="../media/reviews.html">4년제 ${IV[y][0]}건</a> · <a href="../jeonmun/hugi.html">전문대 ${IV[y][1]}건</a>`:'–'}</td></tr>`}).join('')}</tbody>`;
  const gap=[];for(let y=+ys[0];y>=+ys[ys.length-1];y--)if(!Y[y])gap.push(y);
  $('#ov-gap').textContent=(gap.length?`${gap.join(', ')}학년도 실기 복기는 아직 없습니다. `:'')+'대진대·한예종처럼 대학이 공개한 문항도 기출에 들어 있습니다.';
  // ---- 같은 대학, 해마다 ----
  const uy=u=>uniq([...EY.filter(e=>e.u===u).map(e=>e.yy),...RECAPS.filter(r=>r.u===u).map(r=>r.y)]).sort((a,b)=>a==='예전'?1:b==='예전'?-1:b-a);
  const us=uniq([...EX.map(e=>e.u),...RECAPS.map(r=>r.u)]).sort((a,b)=>uy(b).length-uy(a).length||a.localeCompare(b,'ko'));
  $('#us').innerHTML=us.map(u=>`<option value="${esc(u)}">${esc(u)} (${uy(u).length}개 학년도)</option>`).join('');
  function uni(u){const l=uy(u);$('#un').textContent=`복기 ${RECAPS.filter(r=>r.u===u).length}건`;
    $('#ul').innerHTML=l.map(y=>{const e=EY.filter(x=>x.u===u&&x.yy===y),r=RECAPS.filter(x=>x.u===u&&x.y===y);const kinds=uniq([...e.map(x=>x.kind).filter(k=>k!=='공식 기출'),...r.flatMap(x=>x.k)]);
      const items=e.flatMap(x=>[...x.items,...(x.img||[]).map(i=>'이미지: '+i)]);const ps=items.length?items:uniq(r.map(x=>x.p).filter(Boolean));const lk=e.flatMap(x=>x.links||[]);
      return `<div class="uy"><div class="yy">${y==='예전'?'그 이전':y+'학년도'}</div><div><p class="chips" style="margin-bottom:8px">${kinds.map(k=>`<span class="gtag">${esc(k)}</span>`).join('')}</p>${ps.length?`<ul>${ps.slice(0,4).map(p=>`<li>${esc(p)}</li>`).join('')}</ul>${ps.length>4?`<details><summary class="small" style="cursor:pointer;margin-top:7px">${ps.length-4}개 더 보기</summary><ul style="margin-top:7px">${ps.slice(4).map(p=>`<li>${esc(p)}</li>`).join('')}</ul></details>`:''}`:''}${lk.length?`<p class="small" style="margin-top:6px">${lk.map(([t,h])=>`<a href="${esc(h)}" target="_blank" rel="noopener">${esc(t)} ↗</a>`).join(' · ')}</p>`:''}${r.length?`<p class="small" style="margin-top:8px"><a href="${rl(r[0])}?u=${encodeURIComponent(u)}&y=${y}">이 해의 복기 ${r.length}건, 답까지 보기 →</a></p>`:''}</div></div>`}).join('')}
  const h0=decodeURIComponent(location.hash.slice(1));const u0=h0.startsWith('u-')&&us.includes(h0.slice(2))?h0.slice(2):us.includes('서경대')?'서경대':us[0];
  $('#us').value=u0;uni(u0);$('#us').onchange=e=>{uni(e.target.value);try{history.replaceState(null,'','#u-'+encodeURIComponent(e.target.value))}catch(x){}};
  // ---- 질문 유형 ----
  $('#qt').innerHTML=`<thead><tr><th>학년도</th><th>질문이 적힌 복기</th><th>많이 나온 유형</th></tr></thead><tbody>${ys.map(y=>{const w=Y[y].map(r=>Object.assign({},r,{qa:r.qa.filter(x=>x[1])})).filter(r=>r.qa.length);
    const t=QT.map(([n])=>[n,w.filter(r=>qcats(r.qa).some(c=>c.includes(n))).length]).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]).slice(0,4);
    return `<tr><td style="white-space:nowrap"><b>${y}</b></td><td class="n">${w.length}건</td><td>${t.map(([n,c])=>`${esc(n)} <b>${c}건</b>`).join(' · ')}</td></tr>`}).join('')}</tbody>`;
  // ---- 학년도별 카드 ----
  $('#years').innerHTML=ys.map(y=>{const a=Y[y].slice().sort((p,q)=>p.u.localeCompare(q.u,'ko'));const s=Object.entries(by(a,r=>r.src)).map(([k,v])=>`${k} ${v.length}건`).join(', ');
    return `<section id="y${y}"><h2>${y}학년도</h2><p class="sec-sub">${esc(s)} · ${+y-1}년 가을 수시${a.some(r=>r.t==='정시')?`와 ${+y-1}~${y}년 겨울 정시`:''}</p><div class="list">${a.map(r=>{const q=r.qa.filter(x=>x[0]&&!/^\(/.test(x[0]));
      return `<details class="card s${r.src==='자가진단'?' old':''}"><summary><span class="t1">${esc(r.u)} <span class="d">${esc([r.d,[r.t,r.st].filter(Boolean).join(' ')].filter(Boolean).join(' · '))}</span></span><span class="no">${esc(r.src)}</span><span class="meta">${r.k.map(k=>`<span class="gtag">${esc(k)}</span>`).join('')}${r.res?`<span class="pill p-${esc(r.res)}">${esc(r.res)}</span>`:''}${q.length?`<span class="qn">질문 ${q.length}개</span>`:''}</span>${r.p?`<span class="pv"><b>문제</b>${esc(r.p)}</span>`:''}</summary>
      <div class="body">${r.p?`<div class="proc">문제·제시 자료 · ${esc(r.p)}</div>`:''}${q.length?`<div class="rvs"><div class="rvh">받은 질문</div><ul class="tips">${q.map(x=>`<li>${esc(x[0])}</li>`).join('')}</ul></div>`:'<p class="small">질문은 적혀 있지 않습니다.</p>'}<p><a href="${rl(r)}?u=${encodeURIComponent(r.u)}&y=${y}">답과 준비 방법까지 보기 →</a></p></div></details>`}).join('')}</div></section>`}).join('');
})();

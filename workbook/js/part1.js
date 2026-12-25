// 1부: 유형 진단, 지원 계획표 (Store에 저장)
(function(){
  const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const T={A:['이야기 구술','story.html','#story'],B:['작문','writing.html','#writing'],C:['시나리오 분석','scenario.html','#scenario'],D:['장면 구성','scene.html','#scene'],E:['이미지 분석','image.html','#image'],F:['영상 비평','critique.html','#critique'],G:['공개 문항·면접','interview.html','#open']};
  const U={A:'숭실대, 성결대, 동아방송예대',B:'세종대, 국민대, 단국대, 한예종, 서경대 2단계, 서울예대, 백석예대',C:'서경대 1단계, 수원대, 용인대, 서일대',D:'청주대, 백석예대(스토리보드)',E:'서울예대, 성균관대',F:'숭실대 2단계',G:'대진대, 상명대'};
  const el=document.getElementById('diag');let d=Store.get('diag',{});
  el.innerHTML=`<ul class="dgl">${DIAG.map(([t],i)=>`<li><label><input type="checkbox" data-i="${i}"${d[i]?' checked':''}><span>${esc(t)}</span></label></li>`).join('')}</ul><div class="dgr" aria-live="polite" style="margin-top:14px"></div>`;
  const draw=()=>{const n={};DIAG.forEach(([,k],i)=>{if(d[i])n[k]=(n[k]||0)+1});
    const two=Object.keys(n).filter(k=>n[k]===2),one=Object.keys(n).filter(k=>n[k]===1);
    const line=k=>`<p><b>${k}. ${T[k][0]}</b> · ${U[k]}<br><span class="small"><a href="${T[k][1]}">훈련 보기</a> · <a href="practice.html${T[k][2]}">문제 하나 풀어 보기</a></span></p>`;
    el.querySelector('.dgr').innerHTML=two.length?`<p>두 개 모두 고른 유형입니다. 여기서 시작하세요.</p>${two.map(line).join('')}${one.length?`<p class="small">하나만 고른 유형: ${one.map(k=>T[k][0]).join(', ')}</p>`:''}`
      :one.length?`<p>아직 두 개를 모두 고른 유형이 없습니다. 하나씩 고른 유형부터 문제를 풀어 보세요.</p>${one.map(line).join('')}`:'<p>해당하는 문장을 고르면 맞는 유형과 대학이 여기에 나옵니다.</p>'};
  el.addEventListener('change',e=>{const i=e.target.dataset.i;if(e.target.checked)d[i]=1;else delete d[i];Store.set('diag',d);draw()});draw();

  // ---- 지원 계획표 ----
  const pl=document.getElementById('plan');const rows=['1','2','3','4','5','6','전문대','전문대','그 밖'];
  const F=[['u','대학·전형','text'],['t','유형','sel'],['d','시험일','date'],['x','겹치는 대학','auto'],['r','실기 비율','text'],['n','연습한 문제','auto']];
  let p=Store.get('plan',{});const g=(i,k)=>p[i+k]||'';
  const prac=()=>{const c={};Store.get('prac',[]).forEach(x=>{c[x.t]=(c[x.t]||0)+1});return c};
  const KT={A:'story',B:'writing',C:'scenario',D:'scene',E:'image',F:'critique',G:'open'};
  pl.innerHTML=`<table class="wt plan"><thead><tr><th>순위</th>${F.map(f=>`<th>${f[1]}</th>`).join('')}</tr></thead><tbody>${rows.map((r,i)=>`<tr><td class="rk">${r}</td>${F.map(([k,l,t])=>`<td>${t==='sel'?`<select data-k="${i+k}" aria-label="${r} ${l}"><option value=""></option>${Object.keys(T).map(x=>`<option value="${x}"${g(i,k)===x?' selected':''}>${T[x][0]}</option>`).join('')}</select>`:t==='auto'?`<span data-a="${i+k}"></span>`:`<input type="${t}" data-k="${i+k}" value="${esc(g(i,k))}" aria-label="${r} ${l}">`}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  pl.className='tbl';
  const auto=()=>{const c=prac();rows.forEach((r,i)=>{const day=g(i,'d');const same=day?rows.map((_,j)=>j).filter(j=>j!==i&&g(j,'d')===day).map(j=>g(j,'u')||`${rows[j]}번`):[];
    const x=pl.querySelector(`[data-a="${i}x"]`);x.textContent=same.join(', ');x.className=same.length?'clash':'';
    const t=g(i,'t');pl.querySelector(`[data-a="${i}n"]`).textContent=t?(c[KT[t]]||0)+'번':''})};
  pl.addEventListener('input',e=>{const k=e.target.dataset.k;if(!k)return;p[k]=e.target.value;if(!p[k])delete p[k];Store.set('plan',p);auto()});auto();
  const w=document.createElement('div');w.className='form';w.style.marginTop='16px';
  w.innerHTML=[['why','가장 가고 싶은 대학에 가려는 이유를 한 문장으로'],['work','그 대학 학생 작품 중 본 것과 좋았던 장면']].map(([k,l])=>`<label class="fld"><span>${l}</span><textarea rows="2" data-w="${k}">${esc(p[k]||'')}</textarea></label>`).join('')+'<p class="small">같은 날 시험이 있으면 ‘겹치는 대학’에 빨간 글자로 나옵니다. ‘연습한 문제’는 문제 뽑기에서 점수를 저장한 횟수입니다. 적은 내용은 이 브라우저에 바로 저장됩니다.</p>';
  pl.after(w);w.addEventListener('input',e=>{const k=e.target.dataset.w;if(!k)return;p[k]=e.target.value;if(!p[k])delete p[k];Store.set('plan',p)});
})();

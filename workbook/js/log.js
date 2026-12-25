// 영화 기록장: 감상 카드 다섯 줄을 쓰고 모아 봅니다
(function(){
  const $=s=>document.querySelector(s);
  const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const F=['t','d','plot','scene','why','mine'];let edit=null;
  $('#flist').innerHTML=WB_FILMS.map(f=>`<option value="${esc(f.t)}">`).join('');
  const reset=()=>{edit=null;F.forEach(k=>$('#f-'+k).value='');$('#f-date').value=Store.day();$('#save').textContent='기록 저장';$('#cancel').hidden=true;$('#tip').textContent=''};
  // 목록에 있는 영화면 감독·연도와 '붙잡을 것'을 채워 줍니다
  $('#f-t').addEventListener('input',()=>{const f=WB_FILMS.find(x=>x.t===$('#f-t').value.trim());$('#tip').textContent=f?`볼 때 붙잡을 것: ${f.p}`:'';if(f&&!$('#f-d').value)$('#f-d').value=f.d});
  $('#lf').onsubmit=e=>{e.preventDefault();const r=edit?Object.assign({},edit):{id:Store.uid()};F.forEach(k=>r[k]=$('#f-'+k).value.trim());r.date=$('#f-date').value||Store.day();
    if(!r.t){$('#msg').textContent='영화 제목을 적어 주세요.';$('#msg').className='msg no';$('#f-t').focus();return}
    const ok=Store.put('log',r);const f=WB_FILMS.find(x=>x.t===r.t);if(f){const o=Store.get('films',{});if(!o[f.id]){o[f.id]=r.date;Store.set('films',o)}}
    reset();$('#msg').textContent=ok?`「${r.t}」 기록을 저장했습니다.${f?' 볼 영화 목록에도 표시했습니다.':''}`:'이 브라우저에는 저장되지 않습니다. 창을 닫기 전에 내보내세요.';$('#msg').className='msg'+(ok?'':' no');draw();bk()};
  $('#cancel').onclick=reset;$('#q').oninput=()=>draw();
  function draw(){const all=Store.get('log',[]).slice().sort((a,b)=>String(b.date).localeCompare(String(a.date))||(b.upd||0)-(a.upd||0));const q=$('#q').value.trim().toLowerCase();
    const a=all.filter(x=>!q||F.map(k=>x[k]).join(' ').toLowerCase().includes(q));
    const wk=new Date();wk.setDate(wk.getDate()-6);const w=all.filter(x=>x.date>=Store.day(wk)).length;
    const ds=new Set(all.map(x=>x.date));let st=0;const c=new Date();if(!ds.has(Store.day(c)))c.setDate(c.getDate()-1);while(ds.has(Store.day(c))){st++;c.setDate(c.getDate()-1)}
    $('#st').innerHTML=`<div><div class="v">${all.length}<small style="font-size:.5em">편</small></div><div class="l">기록한 영화</div></div><div><div class="v">${w}<small style="font-size:.5em">편</small></div><div class="l">최근 7일</div></div><div><div class="v">${st}<small style="font-size:.5em">일</small></div><div class="l">이어서 쓴 날</div></div><div><div class="v">${Object.keys(Store.get('films',{})).length}<small style="font-size:.5em">/45</small></div><div class="l">볼 영화 목록</div></div>`;
    $('#list').innerHTML=a.length?a.map(x=>`<details class="card s"><summary><span class="t1">${esc(x.t)} <span class="d">${esc(x.d)}</span></span><span class="no">${esc(x.date)}</span>${x.mine||x.plot?`<span class="pv">${esc(x.mine||x.plot)}</span>`:''}</summary><div class="body"><dl class="ansdl">${[['한 줄 줄거리','plot'],['좋았던 장면','scene'],['왜 좋았나','why'],['내 생각','mine']].filter(([,k])=>x[k]).map(([l,k])=>`<div><dt>${l}</dt><dd style="white-space:pre-wrap">${esc(x[k])}</dd></div>`).join('')}</dl><div class="ctrl"><button type="button" class="btn ghost" data-e="${x.id}">고치기</button> <button type="button" class="clear" data-del="${x.id}">지우기</button></div></div></details>`).join('')
      :`<p class="empty">${all.length?'찾는 기록이 없습니다. 다른 말로 찾아보세요.':'아직 기록이 없습니다. 오늘 본 것 하나를 위에 적어 보세요. 단편이나 장면 하나도 괜찮습니다.'}</p>`;
    $('#list').querySelectorAll('[data-del]').forEach(b=>Store.twice(b,()=>{Store.drop('log',b.dataset.del);draw();bk()}));
    $('#list').querySelectorAll('[data-e]').forEach(b=>b.onclick=()=>{edit=all.find(x=>x.id===b.dataset.e);F.forEach(k=>$('#f-'+k).value=edit[k]||'');$('#f-date').value=edit.date;$('#save').textContent='고친 내용 저장';$('#cancel').hidden=false;$('#msg').textContent='';$('#write').scrollIntoView({behavior:'smooth'});$('#f-t').focus()})}
  reset();draw();const bk=Store.backup($('#bk'),draw);
})();

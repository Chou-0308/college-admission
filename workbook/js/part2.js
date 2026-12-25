// 2부: 볼 영화 45편 체크
(function(){
  const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const el=document.getElementById('films');let f=Store.get('films',{});
  const gs=[...new Set(WB_FILMS.map(x=>x.g))];
  el.innerHTML=`<p class="fgh"><b id="fall"></b></p>`+gs.map((g,i)=>`<h3 class="fgh"><span>${esc(g)} ${WB_FILMS.filter(x=>x.g===g).length}편</span><small class="small" data-g="${i}"></small></h3><ul class="fck">${WB_FILMS.filter(x=>x.g===g).map(x=>`<li><label><input type="checkbox" data-f="${x.id}"${f[x.id]?' checked':''}><span class="ft">${x.n}. ${esc(x.t)}<small>${esc(x.d)}${x.k?' · '+esc(x.k):''}</small></span><span class="fp">${esc(x.p)}</span></label></li>`).join('')}</ul>`).join('');
  const draw=()=>{el.querySelector('#fall').textContent=`본 영화 ${WB_FILMS.filter(x=>f[x.id]).length} / ${WB_FILMS.length}편`;
    gs.forEach((g,i)=>{const a=WB_FILMS.filter(x=>x.g===g);el.querySelector(`[data-g="${i}"]`).textContent=`${a.filter(x=>f[x.id]).length} / ${a.length}`})};
  el.addEventListener('change',e=>{const k=e.target.dataset.f;if(!k)return;if(e.target.checked)f[k]=Store.day();else delete f[k];Store.set('films',f);draw()});draw();
})();

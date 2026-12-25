// 활동지 A4 인쇄: 고른 활동지만 한 장씩 인쇄합니다. 주소 끝에 #이름을 붙이면 그 활동지만 고른 채로 열립니다.
(function(){
  const $=s=>document.querySelector(s);const S=[...document.querySelectorAll('.ps')];
  const h=decodeURIComponent(location.hash.slice(1));const known=S.some(x=>x.dataset.k===h);
  $('#ps-l').innerHTML=S.filter((x,i)=>S.findIndex(y=>y.dataset.k===x.dataset.k)===i).map(x=>`<li><label><input type="checkbox" value="${x.dataset.k}"${(known?x.dataset.k===h:x.dataset.k==='card')?' checked':''}><span>${x.dataset.t}</span></label></li>`).join('');
  const draw=()=>{const on=new Set([...document.querySelectorAll('#ps-l input:checked')].map(x=>x.value));S.forEach(x=>x.hidden=!on.has(x.dataset.k));const n=S.filter(x=>!x.hidden).length;$('#ps-n').textContent=n?`A4 ${n}장`:'고른 활동지가 없습니다.';$('#ps-go').disabled=!n};
  $('#ps-l').onchange=draw;$('#ps-go').onclick=()=>window.print();
  $('#ps-all').onclick=()=>{const c=[...document.querySelectorAll('#ps-l input')];const v=!c.every(x=>x.checked);c.forEach(x=>x.checked=v);draw()};draw();
})();

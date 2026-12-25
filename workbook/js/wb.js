// 자료집 공통: 체크칸 저장, 끝낸 장 표시, 한 부분만 인쇄
(function(){
  const ck=Store.get('chk',{}),dn=Store.get('done',{});
  document.querySelectorAll('input[data-ck]').forEach(i=>{i.checked=!!ck[i.dataset.ck]});
  document.querySelectorAll('input[data-done]').forEach(i=>{i.checked=!!dn[i.dataset.done]});
  document.addEventListener('change',e=>{const i=e.target;if(!i.matches)return;
    if(i.matches('input[data-ck]')){const o=Store.get('chk',{});if(i.checked)o[i.dataset.ck]=1;else delete o[i.dataset.ck];Store.set('chk',o)}
    if(i.matches('input[data-done]')){const o=Store.get('done',{});if(i.checked)o[i.dataset.done]=Store.day();else delete o[i.dataset.done];Store.set('done',o)}});
  // 모의시험: 고른 회차만 인쇄 (문제지만 인쇄하면 면접관용 질문을 뺌)
  document.querySelectorAll('button[data-print]').forEach(b=>b.onclick=()=>{
    const s=document.getElementById(b.dataset.print),d=s.querySelector('details');const was=d.open;d.open=true;s.classList.toggle('cand',!!b.dataset.cand);
    document.querySelectorAll('.main>header,.main>section').forEach(x=>{if(x!==s)x.classList.add('noprint')});
    const back=()=>{document.querySelectorAll('.main>.noprint').forEach(x=>x.classList.remove('noprint'));d.open=was;s.classList.remove('cand');removeEventListener('afterprint',back)};
    addEventListener('afterprint',back);window.print()});
  // 주소 끝의 #이름 위치로 (내용이 나중에 그려지는 페이지 대비)
  if(location.hash){const el=document.getElementById(decodeURIComponent(location.hash.slice(1)));if(el){const d=el.closest('details');if(d)d.open=true;setTimeout(()=>el.scrollIntoView(),60)}}
})();

// 자료집 첫 화면: 진도 숫자
(function(){
  const $=s=>document.querySelector(s);
  const d=Store.get('done',{}),pr=Store.get('prac',[]);
  const set=(k,v,u)=>{$(`[data-v="${k}"]`).innerHTML=`${v}<small> ${u}</small>`};
  set('done',Object.keys(d).length,'/ '+document.querySelectorAll('.chaps [data-c]').length+'장');
  set('films',Object.keys(Store.get('films',{})).length,'/ 45편');set('prac',pr.length,'번');set('log',Store.get('log',[]).length,'편');set('mock',Store.get('mock',[]).length,'번');
  document.querySelectorAll('.chaps [data-c]').forEach(e=>{const k=e.dataset.c;const n=pr.filter(x=>x.t===k).length;if(d[k]){e.textContent='끝냄';e.classList.add('ok')}else e.textContent=n?`문제 ${n}번 풂`:''});
  Store.backup($('#bk'),()=>location.reload());
})();

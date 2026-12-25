// 기록 저장 (자료집 workbook/ · 복기와 모의면접 record/ 공통)
// ▶ 기록은 서버로 보내지 않고 이 브라우저에만 저장합니다. 다른 기기로 옮기려면 파일로 내보내고 불러옵니다.
// ▶ 저장 이름(KEYS)을 바꾸면 학생이 저장해 둔 기록이 보이지 않게 되니 바꾸지 마세요.
const Store=(function(){
  const PRE='daeip-';
  const KEYS={mock:'모의면접·시험 복기',prac:'문제 연습',log:'영화 기록',films:'본 영화',plan:'지원 계획표',diag:'유형 진단',chk:'체크 표시',done:'끝낸 장'};
  let ok=true;const mem={};
  try{localStorage.setItem(PRE+'t','1');localStorage.removeItem(PRE+'t')}catch(e){ok=false}
  const raw=k=>{try{return ok?localStorage.getItem(PRE+k):(k in mem?mem[k]:null)}catch(e){return null}};
  function get(k,d){const v=raw(k);if(v==null)return d;try{const o=JSON.parse(v);return o==null?d:o}catch(e){return d}}
  function set(k,v){const s=JSON.stringify(v);if(!ok){mem[k]=s;return false}try{localStorage.setItem(PRE+k,s);return true}catch(e){mem[k]=s;return false}}
  const del=k=>{delete mem[k];try{localStorage.removeItem(PRE+k)}catch(e){}};
  const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
  const pad=n=>String(n).padStart(2,'0');
  const day=(d=new Date())=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
  // 목록에 하나 넣거나(같은 id면 바꾸기) 지우기
  function put(k,item){const a=get(k,[]);const i=a.findIndex(x=>x.id===item.id);item.upd=Date.now();if(i<0)a.unshift(item);else a[i]=item;return set(k,a)}
  function drop(k,id){return set(k,get(k,[]).filter(x=>x.id!==id))}
  const size=v=>Array.isArray(v)?v.length:Object.values(v||{}).filter(x=>x!==''&&x!=null&&x!==false).length;
  // ---- 내보내기 · 불러오기 ----
  function dump(){const data={};Object.keys(KEYS).forEach(k=>{const v=get(k,null);if(v!=null&&size(v))data[k]=v});return {app:'daeip-jaryosil',ver:1,at:new Date().toISOString(),data}}
  function load(o){
    if(!o||o.app!=='daeip-jaryosil'||!o.data)throw new Error('이 사이트에서 내보낸 파일이 아닙니다.');
    let n=0;
    Object.keys(KEYS).forEach(k=>{const v=o.data[k];if(v==null)return;
      if(Array.isArray(v)){const cur=get(k,[]);const by=new Map(cur.map(x=>[x.id,x]));
        v.forEach(x=>{if(!x||typeof x!=='object'||!x.id)return;const old=by.get(x.id);if(!old||(x.upd||0)>(old.upd||0)){by.set(x.id,x);n++}});
        set(k,[...by.values()].sort((a,b)=>String(b.date||'').localeCompare(String(a.date||''))||(b.upd||0)-(a.upd||0)))}
      else if(typeof v==='object'){const cur=get(k,{});Object.keys(v).forEach(x=>{if(cur[x]==null||cur[x]===''||cur[x]===false){cur[x]=v[x];n++}});set(k,cur)}});
    return n;
  }
  async function copy(t){
    try{await navigator.clipboard.writeText(t);return true}catch(e){}
    const a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;top:0;left:-9999px';document.body.appendChild(a);a.select();
    let r=false;try{r=document.execCommand('copy')}catch(e){}a.remove();return r}
  function file(name,text,type){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type:type||'application/json'}));a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000)}
  // 되돌릴 수 없는 버튼: 한 번 더 눌러야 실행
  function twice(btn,fn,msg){const t=btn.textContent;let on=null;btn.addEventListener('click',()=>{if(on){clearTimeout(on);on=null;btn.textContent=t;fn();return}btn.textContent=msg||'한 번 더 누르면 지워집니다';on=setTimeout(()=>{on=null;btn.textContent=t},3500)})}
  // 백업 상자: 어느 페이지에 넣어도 모든 기록을 함께 다룹니다
  function backup(el,after){
    const draw=()=>{const d=dump();const ks=Object.keys(d.data);const last=raw('last');
      el.innerHTML=`<div class="bk-in"><p class="bk-t"><b>내 기록 옮기기와 백업</b></p>
      <p class="small">${ok?'기록은 <b>지금 쓰는 브라우저에만</b> 저장됩니다. 방문 기록을 지우거나 다른 기기에서 열면 보이지 않으니, 가끔 파일로 내보내 두세요. 학교 공용 컴퓨터라면 내보낸 뒤 지우고 나가세요.':'이 브라우저에서는 저장을 쓸 수 없습니다. 창을 닫으면 기록이 사라지니 끝나기 전에 꼭 내보내세요.'}</p>
      <p class="small">${ks.length?'저장된 것: '+ks.map(k=>`${KEYS[k]} ${size(d.data[k])}`).join(' · '):'아직 저장된 기록이 없습니다.'}${last?` · 마지막으로 내보낸 날 ${last}`:''}</p>
      <div class="ctrl"><button type="button" class="btn" data-b="out"${ks.length?'':' disabled'}>파일로 내보내기</button><button type="button" class="btn ghost" data-b="copy"${ks.length?'':' disabled'}>글자로 복사</button><button type="button" class="btn ghost" data-b="in">파일 불러오기</button><button type="button" class="btn ghost" data-b="paste">붙여 넣어 불러오기</button><button type="button" class="clear" data-b="wipe"${ks.length?'':' disabled'}>이 기기의 기록 모두 지우기</button></div>
      <input type="file" accept=".json,application/json" hidden><div class="bk-p" hidden><textarea rows="4" aria-label="복사한 기록 붙여 넣기" placeholder="‘글자로 복사’한 내용을 여기에 붙여 넣으세요"></textarea><button type="button" class="btn" data-b="go">불러오기</button></div>
      <p class="small bk-m" role="status"></p></div>`;
      const m=t=>{el.querySelector('.bk-m').textContent=t};const q=b=>el.querySelector(`[data-b="${b}"]`);
      const mark=()=>{try{localStorage.setItem(PRE+'last',day())}catch(e){}};
      const take=t=>{try{const n=load(JSON.parse(t));draw();el.querySelector('.bk-m').textContent=n?`${n}개를 불러왔습니다. 이미 있던 기록은 그대로 두었습니다.`:'새로 불러올 기록이 없습니다.';if(after)after()}catch(e){m(e instanceof SyntaxError?'파일 내용을 읽을 수 없습니다. 내보낸 파일이 맞는지 확인하세요.':e.message)}};
      q('out').onclick=()=>{file(`daeip-record-${day()}.json`,JSON.stringify(dump(),null,1));mark();m('내보냈습니다. 내려받기가 되지 않는 앱이라면 ‘글자로 복사’를 쓰세요.')};
      q('copy').onclick=async()=>{const r=await copy(JSON.stringify(dump()));if(r)mark();m(r?'복사했습니다. 메모장이나 나에게 보내기에 붙여 넣어 두세요.':'복사하지 못했습니다. ‘파일로 내보내기’를 쓰세요.')};
      const f=el.querySelector('input[type=file]');q('in').onclick=()=>f.click();f.onchange=()=>{const x=f.files[0];if(x)x.text().then(take)};
      q('paste').onclick=()=>{const p=el.querySelector('.bk-p');p.hidden=!p.hidden;if(!p.hidden)p.querySelector('textarea').focus()};
      q('go').onclick=()=>take(el.querySelector('.bk-p textarea').value);
      twice(q('wipe'),()=>{Object.keys(KEYS).forEach(del);draw();el.querySelector('.bk-m').textContent='모두 지웠습니다.';if(after)after()},'정말 지우려면 한 번 더 누르세요');
    };draw();return draw}
  // 구글폼 제출(assets/config.js에 주소가 있을 때만 버튼이 보임)
  function submit(btn,kind,text){const u=typeof SUBMIT!=='undefined'?SUBMIT[kind]:'';btn.hidden=!u;if(!u)return;btn.onclick=async()=>{await copy(text());window.open(u,'_blank','noopener')}}
  return {get,set,del,put,drop,uid,day,copy,file,twice,backup,submit,ok:()=>ok};
})();

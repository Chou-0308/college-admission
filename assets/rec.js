// 녹음: 말하기 연습을 바로 다시 듣기 (녹음은 저장하지 않고, 화면을 떠나면 사라집니다)
const Rec=(function(){
  function mount(el){
    let mr=null,st=null,url='',chunks=[],t0=0,tick=null;
    el.innerHTML='<button type="button" class="btn ghost" data-r="go">● 녹음</button><span class="small" role="status"></span><audio controls hidden></audio><a class="small" hidden>녹음 내려받기</a>';
    const b=el.querySelector('button'),m=el.querySelector('span'),a=el.querySelector('audio'),d=el.querySelector('a');
    const mm=s=>`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;
    const stop=()=>{if(mr&&mr.state!=='inactive')mr.stop()};
    const start=async()=>{
      if(mr&&mr.state==='recording')return;
      if(!navigator.mediaDevices||!window.MediaRecorder){m.textContent='이 화면에서는 녹음을 쓸 수 없습니다. 휴대폰 녹음 앱을 켜 두세요.';return}
      try{st=await navigator.mediaDevices.getUserMedia({audio:true})}catch(e){m.textContent='마이크를 쓸 수 없습니다. 휴대폰 녹음 앱을 켜 두세요.';return}
      chunks=[];mr=new MediaRecorder(st);mr.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};
      mr.onstop=()=>{clearInterval(tick);st.getTracks().forEach(t=>t.stop());b.textContent='● 다시 녹음';b.classList.remove('on');
        const bl=new Blob(chunks,{type:mr.mimeType||'audio/webm'});if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(bl);a.src=url;a.hidden=false;d.href=url;d.download='practice-'+Date.now()+(/mp4/.test(bl.type)?'.m4a':'.webm');d.hidden=false;
        m.textContent=`${mm(Math.round((Date.now()-t0)/1000))} 녹음됨. 저장되지 않으니 필요하면 내려받으세요.`};
      mr.start();t0=Date.now();b.textContent='■ 녹음 멈춤';b.classList.add('on');a.hidden=true;d.hidden=true;
      tick=setInterval(()=>{m.textContent='녹음 중 '+mm(Math.round((Date.now()-t0)/1000))},500);m.textContent='녹음 중 0:00'};
    b.onclick=()=>mr&&mr.state==='recording'?stop():start();
    const clear=()=>{stop();if(url){URL.revokeObjectURL(url);url=''}a.hidden=true;d.hidden=true;m.textContent='';b.textContent='● 녹음'};
    return {start,stop,clear}}
  return {mount};
})();

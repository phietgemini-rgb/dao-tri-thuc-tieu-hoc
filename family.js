(()=>{
 const root=new URL('.',document.currentScript.src)
 const key='dao_tri_thuc_v1'
 let sound,trigger,st={}
 function refresh(){
  try{st=JSON.parse(localStorage.getItem(key)||'{}')||{}}catch{st={}}
 }
 refresh()
 const enabled=()=>st.learnBeforePlay!==false
 const balance=()=>Math.max(0,Math.floor(Number(st.stars)||0))
 const locked=id=>!!id&&enabled()&&!st.openedGames?.[id]
 function price(id){
  if(!id)return 0
  const n=Number(id.split('-').pop())+(id.startsWith('island-')?0:1)
  return n<=3?1:n<=5?2:n<=10?3:n<=15?5:8
 }
 function mark(b,id){
  b.classList.toggle('locked-game',locked(id))
  b.dataset.lock='🔒 '+price(id)+' ★'
 }
 function ask(id,yes,back){
  refresh()
  if(!locked(id)){yes();return}
  if(document.querySelector('.family-lock'))return
  stop()
  const d=document.createElement('dialog');d.className='family-lock'
  const cost=price(id),can=balance()>=cost
  d.innerHTML='<h2>'+(can?'Mở màn với '+cost+' ⭐?':'Cần thêm '+(cost-balance())+' ⭐')+'</h2><p>Con có '+balance()+' sao. '+(can?'Mở xong còn '+(balance()-cost)+' sao. Lần sau con chơi lại miễn phí.':'Hoàn thành bài học để kiếm sao rồi quay lại nhé!')+'</p>'
  const a=document.createElement(can?'button':'a')
  a.className='family-action';a.textContent=can?'Mở với '+cost+' ★':'Đi học'
  const b=document.createElement('button');b.className='family-action';b.textContent='Quay lại'
  let done=false
  if(!can)a.href=root.href
  else a.onclick=()=>{
   if(done)return
   refresh()
   if(locked(id)){
    if(balance()<cost){d.close();return}
    st.stars=balance()-cost
    st.openedGames={...st.openedGames,[id]:true}
    try{localStorage.setItem(key,JSON.stringify(st))}
    catch{refresh();d.querySelector('p').textContent='Chưa lưu được. Sao vẫn còn nguyên.';return}
    if(window.DaoState){
     Object.assign(DaoState.get(),{stars:st.stars,openedGames:st.openedGames})
     window.dispatchEvent(new Event('wallet'))
    }
   }
   done=true;d.close()
  }
  b.onclick=()=>d.close()
  d.onclose=()=>{stop();d.remove();if(done)yes();else back?.()}
  d.append(btn(can?'buy':'low'),a,b);document.body.append(d);d.showModal()
 }
 const level=(g,n)=>n<=1?null:'island-'+g+'-'+n
 const mission=(g,n)=>n===0?null:'mission-'+g+'-'+n
 const bay=n=>n<3?level('bay',n+1):mission(3,n-3)
 const style=document.createElement('style')
 style.textContent=`
 .locked-game{filter:grayscale(1)!important;position:relative}
 .locked-game:after{content:attr(data-lock);display:block;background:#203541;color:white;font:bold 14px/1.1 Arial;padding:3px 7px;border-radius:15px}
 .listen-guide,.family-action{font:bold 18px/1.25 Arial,sans-serif;color:#05335b;background:#ffe07c;border:2px solid white;border-radius:24px;min-height:44px;padding:8px 16px;box-shadow:0 3px #b68228;cursor:pointer}
 .listen-guide.busy{background:#ffcfb7}
 .family-panel{color:#10355c;background:#effbff;border:2px solid #92ddef;padding:18px;border-radius:24px;margin:12px auto;line-height:1.55;font-size:17px;max-width:1050px}
 .family-panel h2{margin:0 0 8px;font-size:22px}
 .family-panel p{margin:8px 0}
 .family-lock{border:3px solid #78d8ef;border-radius:24px;background:white;color:#133854;max-width:min(420px,85vw);text-align:center;padding:22px;font:19px/1.45 Arial;touch-action:pan-y}
 .family-lock::backdrop{background:#002446cc}
 .family-lock button,.family-lock a{display:inline-block;margin:5px;text-decoration:none}
 .family-lock h2{color:#073556;font-size:25px;margin:0}
 .canvas-guide{position:fixed;z-index:5;padding:0;min-height:0;box-shadow:none;border-width:1px}
 `
 document.head.append(style)
 function stop(){
  if(sound){sound.pause();sound.onended=sound.onerror=null;sound=null}
  if(trigger){trigger.textContent=trigger.dataset.title;trigger.classList.remove('busy');trigger=null}
  window.DaoSound?.setDucking(false,false)
 }
 function play(k,b){if(k===10)k='map';
  const same=trigger===b;stop();window.DaoAudio?.stopSpeech()
  if(same)return
  trigger=b;b.dataset.title=b.textContent;b.classList.add('busy');b.textContent='■ Dừng'
  sound=new Audio(new URL('assets/guide/'+k+'.mp3',root))
  try{
   const vVol=window.DaoSound?window.DaoSound.getVoiceVol():1
   sound.volume=Math.max(0,Math.min(1,vVol))
  }catch{}
  window.DaoSound?.setDucking(true,false)
  try{sound.playbackRate=Number(JSON.parse(localStorage.dao_tri_thuc_v1).voiceSpeed)||1}catch{}
  const a=sound
  a.onended=stop
  a.onerror=()=>{if(sound===a){stop();b.textContent='↻ Nghe lại'}}
  a.play().catch(()=>{if(a===sound)a.onerror()})
 }
 function btn(key,label='🔊 Nghe'){
  const b=document.createElement('button');b.className='listen-guide';b.type='button';b.textContent=label
  b.onclick=e=>{e.stopPropagation();play(typeof key==='function'?key():key,b)}
  return b
 }
 function canvas(get,guard){
  let last,prevWidth,prevHeight
  const b=btn(get);b.classList.add('canvas-guide')
  document.body.append(b)
  function adjust(){
   const r=document.querySelector('canvas').getBoundingClientRect()
   const scale=r.width/1280
   Object.assign(b.style,{left:r.left+9*scale+'px',top:r.top+651*scale+'px',width:148*scale+'px',height:53*scale+'px',fontSize:22*scale+'px'})
  }
  function sync(){
   const k=get()
   if(last!==k){stop();last=k}
   if(innerWidth!==prevWidth||innerHeight!==prevHeight){adjust();prevWidth=innerWidth;prevHeight=innerHeight}
   requestAnimationFrame(sync)
  }
  sync()
  window.addEventListener('keydown',e=>{
   if(document.querySelector('dialog[open]'))return
   if(e.key.toLowerCase()==='n'||e.target===b&&['Enter',' '].includes(e.key)){e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)b.click()}
  },true)
  window.addEventListener('pointerdown',e=>{if(e.target!==b){b.blur();stop()}},true)
  window.addEventListener('pageshow',refresh)
 }
 window.addEventListener('keydown',e=>{
  if(document.querySelector('.family-lock')){
   if(e.key.startsWith('Arrow')){
    const buttons=[...document.querySelectorAll('.family-lock button,.family-lock a')]
    buttons[(buttons.indexOf(document.activeElement)+(e.key==='ArrowLeft'?-1:1)+buttons.length)%buttons.length].focus();e.preventDefault()
   }
   e.stopImmediatePropagation()
  }
 },true)
 window.addEventListener('pagehide',stop)
 window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()})
 window.addEventListener('storage',e=>{
  if(e.key!==key)return
  let before=st;refresh()
  if(before.learnBeforePlay!==st.learnBeforePlay||before.stars!==st.stars||JSON.stringify(before.openedGames)!==JSON.stringify(st.openedGames))location.reload()
 })
 document.addEventListener('click',e=>{if(!e.target.closest('.listen-guide'))stop()},true)
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()})
 window.Family={price,stop,refresh,btn,mark,locked,ask,level,mission,bay,canvas,balance,get enabled(){return enabled()},get talking(){return !!sound||!!document.querySelector('.family-lock')}}
})()
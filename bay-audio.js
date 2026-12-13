// Nhạc nền Vịnh Rái Cá. Phát từ thao tác thật, kể cả khi trình duyệt chỉ cho phép lúc nhấc tay.
(()=>{
 const url=new URL('assets/bay.mp3',document.currentScript.src).href
 const song=new Audio()
 song.preload='none'
 song.loop=true
 song.src=url
 let preview=false,blocked=false,hidden=false,attempt=0
 function mode(){
  if(!window.ready||hidden||document.hidden||Family.talking)return ''
  if(typeof index==='undefined')return modeOfBay()
  if(index!==0||paused||result!==null)return ''
  return game?.bayMode?.()||''
 }
 function wanted(){
  const m=mode()
  return !muted&&(m==='play'||(m==='ready'&&preview))
 }
 function stop(){
  if(!song.paused){attempt++;song.pause()}
 }
 function start(){
  if(!wanted()){stop();return}
  if(!song.paused)return
  if(song.error)song.load()
  const token=++attempt
  const result=song.play()
  result?.catch(()=>{if(token===attempt)blocked=true})
 }
 song.onplaying=()=>{blocked=false;if(!wanted())stop()}
 song.onerror=()=>{blocked=true}
 function gesture(e){
  if(e.type==='keydown'&&(e.repeat||e.target.closest?.('button,dialog')))return
  if(e.type!=='keydown'&&e.target!==cv)return
  if(!window.ready||document.hidden||Family.talking)return
  wake()
  start()
 }
 let speaking=false
 function check(){
  if(speaking&&!Family.talking)start()
  speaking=!!Family.talking
  const m=mode()
  if(m!=='ready')preview=false
  if(!wanted())stop()
 }
 function toggle(){
  if(!muted&&(!blocked&&(mode()!=='ready'||preview)))muted=true
  else {muted=false;preview=mode()==='ready';wake();sound(530)}
  start()
 }
 function wakeContext(ctx){
  try{
   const AC=window.AudioContext||window.webkitAudioContext
   if(!AC)return ctx
   if(!ctx||ctx.state==='closed')ctx=new AC()
   if(ctx.state==='suspended'||ctx.state==='interrupted')ctx.resume().catch(()=>{})
  }catch{}
  return ctx
 }
 // Âm báo dự phòng cho trình duyệt chỉ phát được tệp âm thanh.
 let effect
 function tone(hz){
  if(!effect)effect=new Audio(new URL('bay-chime.mp3',url).href)
  effect.playbackRate=Math.min(2,Math.max(.5,hz/620))
  effect.currentTime=0
  effect.play()?.catch(()=>{})
 }
 window.BaySound={tone,toggle,wakeContext,check,icon:()=>muted?'×':blocked?'▶':'♫'}
 // Các trang gắn bộ điều khiển này sau phần điều khiển trò chơi.
 for(const event of ['pointerdown','pointerup','touchend','click','keydown']){
  window.addEventListener(event,gesture,{passive:true})
 }
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();else start()})
 window.addEventListener('pagehide',()=>{hidden=true;stop()})
 window.addEventListener('pageshow',()=>{hidden=false})
 window.addEventListener('blur',stop)
})()
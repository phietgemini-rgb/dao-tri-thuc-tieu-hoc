// Cầu nối tương thích cho BaySound, ủy quyền toàn bộ sang hệ thống DaoSound thống nhất.
(()=>{
 const url=new URL('assets/bay.mp3',document.currentScript.src).href
 let fallbackSong=null,fallbackEffect=null
 function hasEngine(){return Boolean(window.DaoSound)}
 function mode(){
  if(!window.ready||document.hidden||Family.talking)return ''
  if(typeof index==='undefined')return typeof modeOfBay==='function'?modeOfBay():''
  if(index!==0||paused||result!==null)return ''
  return game?.bayMode?.()||''
 }
 function check(){
  if(hasEngine()){
   const g=typeof index==='undefined'?0:index
   const p=typeof paused==='undefined'?false:paused
   const r=typeof result==='undefined'?null:result
   window.DaoSound.syncState({
    game:g,
    paused:Boolean(p),
    result:r,
    bayMode:g===0?(typeof modeOfBay==='function'?modeOfBay():(typeof game!=='undefined'&&game?.bayMode?game.bayMode():'')):'',
    familyTalking:Boolean(window.Family?.talking)
   })
   return
  }
 }
 function toggle(){
  if(hasEngine())return window.DaoSound.toggleMute()
  if(typeof muted!=='undefined'){muted=!muted}
 }
 function wakeContext(ctx){
  if(hasEngine())return window.DaoSound.unlock(true)||ctx
  try{
   const AC=window.AudioContext||window.webkitAudioContext
   if(!AC)return ctx
   if(!ctx||ctx.state==='closed')ctx=new AC()
   if(ctx.state==='suspended'||ctx.state==='interrupted')ctx.resume().catch(()=>{})
  }catch{}
  return ctx
 }
 function tone(hz){
  if(hasEngine()){
   window.DaoSound.sfx(0,'pickup_otter',{rate:Math.min(1.6,Math.max(.65,hz/620))})
   return
  }
  if(!fallbackEffect)fallbackEffect=new Audio(new URL('bay-chime.mp3',url).href)
  fallbackEffect.playbackRate=Math.min(2,Math.max(.5,hz/620))
  fallbackEffect.currentTime=0
  fallbackEffect.play()?.catch(()=>{})
 }
 function icon(){
  if(hasEngine())return window.DaoSound.icon()
  return typeof muted!=='undefined'&&muted?'×':'♫'
 }
 window.BaySound={tone,toggle,wakeContext,check,icon}
})()
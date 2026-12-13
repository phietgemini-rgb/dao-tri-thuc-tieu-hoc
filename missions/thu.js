function thu(root,q,win){
 const d=q.du_lieu, id=Number(q.id.slice(-3)), fields=['am_dau','van','thanh'], stamps=fields.map(k=>d['tem_'+k]), goal=d.thanh_phan_dung
 const tones={ngang:['','ngang'],huyen:['\u0300','huyền'],sac:['\u0301','sắc'],hoi:['\u0309','hỏi'],nga:['\u0303','ngã'],nang:['\u0323','nặng']}
 const pos=fields.map((k,i)=>d.tem_hien_tai_sai?stamps[i].indexOf(d.tem_hien_tai_sai[k]):(id*(i+1)+i)%stamps[i].length)
 const read=i=>stamps[i][pos[i]]
 function word(){
  const v=read(1),j=/^(ươ|uô|yê|iê)/.test(v)?1:0
  return (read(0)+v.slice(0,j+1)+tones[read(2)][0]+v.slice(j+1)).normalize('NFC')
 }
 const people={'Bác Gấu Bưu Tá':'🐻','Cô Sóc Nâu':'🐿️','Chú Thỏ Trắng':'🐰','Bác Cú Mèo':'🦉','Chú Nai Vàng':'🦌','Bạn Nhím Con':'🦔','Cô Sơn Ca':'🐦','Bác Voi Xanh':'🐘','Cô Hươu Cao Cổ':'🦒','Bạn Rùa Con':'🐢'}
 const art=['⛵','🪺','🪑','🌳','🛣️','🌽','⭐','🍲','✒️','🍬','👂','🖼️','🍃','💝','🐑','🎐','📒','🐦','🌉','🪢']
 const dest=d.nguoi_nhan,others=Object.keys(people).filter(k=>k!==dest), route=[others[(id+2)%9],others[(id+5)%9]]
 route.splice((id*7+1)%3,0,dest)
 const labels=['Âm đầu','Vần','Dấu thanh']
 const start=d.tem_hien_tai_sai?'Sửa tem sai rồi chạm người nhận':'Xoay tem rồi chạm người nhận'
 root.innerHTML=`<style>
 .pof{background:radial-gradient(ellipse 58% 36% at 4% 98%,#63b96a 99%,transparent),radial-gradient(ellipse 80% 43% at 90% 107%,#9bdf6e 99%,transparent),linear-gradient(#8bdfff,#e4fbf9);padding:clamp(8px,2vw,20px);border-radius:26px;color:#193c60;text-align:center;overflow:hidden;position:relative;font-weight:900}
 .pof *{box-sizing:border-box}
 .pof-paper{max-width:780px;margin:auto;padding:6px;border-radius:19px;background:repeating-linear-gradient(125deg,#fff 0 14px,#168bcc 14px 26px,#fff 26px 40px,#fb6854 40px 52px);box-shadow:0 6px 0 #1b739533}
 .pof-line{background:#fffdf1;border-radius:14px;display:flex;gap:10px;align-items:center;padding:10px 14px;line-height:1.55;font-size:clamp(17px,2.3vw,24px)}
 .pof-line strong{font-size:1.3em;color:#a6274e;background:#ffe0b5;border-radius:10px;padding:0 8px}
 .pof-art{font-size:clamp(31px,5vw,58px)}
 .pof-row{display:grid;max-width:630px;margin:12px auto 4px;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(5px,1.3vw,18px)}
 .pof .pof-stamp{display:grid;grid-template-rows:auto 1fr auto;align-items:center;background:var(--bg);color:var(--fg);padding:6px 2px 5px;border:3px dashed currentColor;border-radius:16px;box-shadow:0 4px 0 currentColor;min-width:0;cursor:pointer;touch-action:manipulation}
 .pof button:focus-visible{outline:4px solid #e85f18;outline-offset:3px}
 .pof-stamp b{font-size:clamp(13px,1.8vw,18px)}
 .pof-stamp span{font-size:clamp(27px,4.5vw,50px);line-height:1.32;font-weight:900}
 .pof-stamp small{font-size:clamp(12px,1.6vw,16px)}
 .pof .pof-msg{display:inline-block;background:#10476b;color:white;font-size:clamp(14px,2vw,19px);margin:9px auto 0;padding:7px 15px;border-radius:18px}
 .pof .pof-house{color:#214265;border:3px solid white;border-radius:19px;padding:6px 2px;min-width:0;background:#fff9df;font-size:clamp(13px,1.7vw,18px);font-weight:900;box-shadow:0 5px 0 #287559;cursor:pointer;white-space:normal}
 .pof-house span{display:block;font-size:clamp(32px,5vw,54px);line-height:1.25}
 .pof button:active{transform:translateY(3px)}
 .pof .pof-ok{background:#fff385}
 </style><section class="pof">
 <div class="pof-paper"><div class="pof-line"><span class="pof-art">${art[id-1]}</span><div class="pof-text"></div></div></div>
 <div class="pof-row">${labels.map((s,i)=>`<button class="pof-stamp" style="--bg:${['#ffecb3','#c9fff1','#f1dbff'][i]};--fg:${['#88401a','#006052','#6f2587'][i]}"><b>${s}</b><span></span><small></small></button>`).join('')}</div>
 <div class="pof-msg" role="status"></div>
 <div class="pof-row">${route.map(n=>`<button class="pof-house"><span>${people[n]}</span>${n}</button>`).join('')}</div></section>`
 const view=root.querySelector('.pof'),msg=view.querySelector('.pof-msg'),card=view.querySelector('.pof-text'),wheels=[...view.querySelectorAll('.pof-stamp')],homes=[...view.querySelectorAll('.pof-house')]
 let sent=false
 function draw(){
  const [a,b]=d.cau_ngu_canh.split('[___]'),mark=document.createElement('strong')
  mark.textContent=word()
  card.replaceChildren(a,mark,b)
  wheels.forEach((el,i)=>{
   const t=read(i),s=i===2?tones[t][1]:t||'Trống'
   el.querySelector('span').textContent=i===2?('a'+tones[t][0]).normalize('NFC'):t||'∅'
   el.querySelector('small').textContent='↻ '+(i===2?s:t?'Đổi tem':'Không âm')
   el.setAttribute('aria-label',labels[i]+' '+s+', chạm để đổi')
  })
  msg.textContent=start+' • '+dest
 }
 function spin(i,dir){if(sent)return;const n=stamps[i].length;pos[i]=(pos[i]+dir+n)%n;draw()}
 wheels.forEach((el,i)=>{
  el.onclick=()=>spin(i,1)
  el.onkeydown=e=>{if(e.key==='ArrowUp'||e.key==='ArrowDown'){e.preventDefault();e.stopPropagation();spin(i,e.key==='ArrowUp'?-1:1)}}
 })
 homes.forEach((el,i)=>el.onclick=()=>{
  if(sent)return
  const bad=fields.findIndex((k,j)=>read(j)!==goal[k])
  if(bad>=0){msg.textContent='Thử xoay tem '+labels[bad].toLowerCase()+' cho hợp câu nhé!';wheels[bad].focus();return}
  if(route[i]!==dest){msg.textContent='Thư này gửi đến '+dest+' nhé!';return}
  sent=true;el.classList.add('pof-ok');msg.textContent='Đã giao thư cho '+dest+'!'
  const rect=card.getBoundingClientRect(),end=el.getBoundingClientRect()
  const letter=document.createElement('span');letter.textContent='💌';letter.style.cssText='position:fixed;font-size:44px;pointer-events:none;z-index:999;left:'+((rect.left+rect.right)/2-22)+'px;top:'+rect.top+'px'
  view.appendChild(letter)
  const dx=(end.left+end.right-rect.left-rect.right)/2,dy=end.top-rect.top
  const done=()=>{letter.remove();if(root.contains(view))win()}
  if(!letter.animate||matchMedia('(prefers-reduced-motion: reduce)').matches)done()
  else letter.animate([{transform:'rotate(-8deg)'},{transform:'translate('+dx+'px,'+dy+'px) rotate(12deg) scale(.6)'}],{duration:480,easing:'ease-in-out'}).onfinish=done
 })
 draw()
}
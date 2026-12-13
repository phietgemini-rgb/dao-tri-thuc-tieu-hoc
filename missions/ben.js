function ben(root,q,win){
 const d=q.du_lieu, start=d.ban_dau, unit=d.don_vi, size=d.suc_chua_khay,
 icon=['🍊','🌾','🥛','🧺','🍎','🍪','🍬','💧','🌽','🍍','📘','🧂','🍈','🧵','💐','📦','🌱','🏮','🐟','🏺'][Number(q.id.slice(-3))-1]||'📦';
 const stops=[start+d.thay_doi];if(d.thay_doi_buoc_2)stops.push(stops[0]+d.thay_doi_buoc_2)
 let cargo=start,station=0,load=0,ended=false
 root.innerHTML=`<style>
 .bc-scene{font-weight:900;line-height:1.3;text-align:center;color:#12395b;background:radial-gradient(circle at 90% 15%,#fff797 0 4%,transparent 4.2%),linear-gradient(#7ddcff,#d3faff 61%,#20c9db 61%,#0087c2);padding:14px;border-radius:26px;overflow:hidden}
 .bc-scene .bc-row{display:flex;justify-content:center;align-items:center;flex-wrap:wrap;gap:10px}
 .bc-scene .bc-order{display:inline-block;background:#123864;color:white;border-radius:18px;padding:10px 15px;font-size:clamp(15px,2vw,21px)}
 .bc-scene .bc-deck{width:min(550px,96%);margin:15px auto 4px;padding:6px 0 0}
 .bc-scene .bc-tray{display:grid;grid-template-columns:repeat(5,1fr);gap:4px;background:#ad5e36;border:5px solid #eda552;box-shadow:0 4px #744538;border-radius:14px;padding:4px;width:min(310px,93%);margin:0 auto}
 .bc-scene .bc-slot{background:#fff3cb;border-radius:7px;display:grid;place-items:center;font-size:clamp(21px,4.5vw,33px);height:clamp(34px,6vw,43px);box-shadow:inset 0 -4px #ffe0a1}
 .bc-scene .bc-slot.empty{background:#80402c;box-shadow:inset 0 3px #582b28;color:#ca8556}
 .bc-scene .bc-slot.add{background:#92f5be}
 .bc-scene .bc-slot.remove{background:#ffbca4;text-decoration:line-through 4px #ba2643}
 .bc-scene .bc-bundle{background:#ffca63;border-radius:8px;border:2px solid #8b432c;padding:3px 6px;font-size:16px}
 .bc-scene .bc-hull{background:#123864;color:white;padding:8px 7px 12px;border-radius:8px 8px 65px 65px;border-top:7px solid #f47739;box-shadow:0 4px #a0faf9;margin-top:5px;font-size:clamp(15px,2vw,21px)}
 .bc-scene .bc-panel{margin:13px auto 0;background:#fff9dd;padding:9px;border-radius:18px;width:min(650px,100%);box-sizing:border-box}
 .bc-scene button{font-size:18px;min-height:46px;min-width:46px;padding:6px 11px;cursor:pointer;border-radius:14px}
 .bc-scene .bc-go{background:#087960;color:white;border-color:#026953}
 .bc-scene button:disabled{opacity:.55;cursor:default}
 .bc-scene .bc-msg{margin:8px 0 2px;min-height:24px;color:#864119}
 .bc-scene .bc-count{font-size:24px;min-width:50px;font-variant-numeric:tabular-nums}
 .bc-scene .bc-sail{animation:bcsail .85s ease-out forwards}
 @keyframes bcsail{to{transform:translateX(130%)}}
 @media(prefers-reduced-motion:reduce){.bc-scene .bc-sail{animation:none}}
 </style><div class="bc-scene"><div class="bc-order"></div><div class="bc-deck"><div class="bc-row" style="margin-bottom:6px"></div><div class="bc-tray"></div><div class="bc-hull"></div></div><div class="bc-panel"><div class="bc-row"><button data-b="-1" aria-label="Bớt một">−</button><span class="bc-count"></span><button data-b="1" aria-label="Thêm một">+</button><button data-b="10">+10</button><button class="bc-go" data-b="go"></button></div><div class="bc-msg" aria-live="polite"></div></div></div>`
 const $=s=>root.querySelector('.bc-scene '+s)
 function render(msg){
  const goal=stops[station],rem=goal-cargo,out=rem<0,verb=out?'Dỡ':'Xếp',bundles=Math.floor(Math.max(0,cargo-(out?1:0))/size),rest=cargo-bundles*size
  $('.bc-order').textContent=ended?'⚓ Bến đã sẵn sàng!':(stops.length>1?'Bến '+(station+1)+' • ':'')+(d.muc_tieu?verb+' đến mốc '+goal:verb+' tiếp '+Math.abs(rem))+' '+unit
  $('.bc-deck .bc-row').innerHTML=Array.from({length:bundles},()=>'<span class="bc-bundle">'+icon+' × 10</span>').join('')
  $('.bc-tray').innerHTML=Array.from({length:size},(_,i)=>{
   const placed=i<rest,change=out?placed&&i>=rest-load:!placed&&i<rest+load
   return '<span class="bc-slot '+(change?(out?'remove':'add'):placed?'':'empty')+'">'+(placed||change?icon:'·')+'</span>'
  }).join('')
  $('.bc-hull').textContent='⚓ '+cargo+' '+unit+(d.muc_tieu?'  •  Đã '+(d.thay_doi>0?'xếp ':'dỡ ')+Math.abs(cargo-start):'')
  $('.bc-count').textContent=icon+' '+load
  $('.bc-go').textContent=verb+' hàng'
  $('.bc-msg').textContent=msg||(load?'Đợt này '+(out?'dỡ ':'xếp ')+load+' '+unit:'Dùng + hoặc − để chỉnh số hàng mỗi lượt.')
  for(let n of ['-1','1','10','go'])$('[data-b="'+n+'"]').disabled=ended||(n==='go'||n==='-1'?load===0:load+Number(n)>20)
 }
 function act(a){
  if(ended)return
  if(a!=='go'){load=Math.max(0,Math.min(20,load+Number(a)));render();return}
  const goal=stops[station],rem=goal-cargo,dir=Math.sign(rem),gap=dir>0?(size-cargo%size)%size:cargo%size
  if(!load)return
  if(load>Math.abs(rem)){render('Quá số hàng của bến này. Bớt đi một chút nhé!');return}
  if(gap&&load!==gap&&gap<=Math.abs(rem)){render(dir>0?'Lấp vừa đầy khay đang xếp trước nhé!':'Dỡ vừa hết khay lẻ trước nhé!');return}
  if(!gap&&Math.abs(rem)>=size&&load%size){render('Chuyển nguyên khay 10 trước nhé!');return}
  if((!gap||gap>Math.abs(rem))&&Math.abs(rem)<size&&load!==Math.abs(rem)){render('Gom đủ phần hàng cuối vào một lượt nhé!');return}
  cargo+=load*dir;load=0
  if(cargo===goal){
   if(station+1<stops.length){station++;render('Tới bến tiếp theo! Xem lệnh mới của thuyền trưởng.');return}
   ended=true;render('Đủ hàng! Tàu xuất bến.');$('.bc-deck').classList.add('bc-sail');win();return
  }
  render('Đã tới mốc '+cargo+'! Chuyển tiếp nào.')
 }
 for(let n of ['-1','1','10','go'])$('[data-b="'+n+'"]').onclick=()=>act(n)
 render()
}
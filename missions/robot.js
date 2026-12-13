function robot(root,q,win){
  const d=q.du_lieu,[h,w]=d.luoi,cap=d.gioi_han_buoc;
  const moves={LEN:[-1,0,'↑','Lên'],TRAI:[0,-1,'←','Trái'],XUONG:[1,0,'↓','Xuống'],PHAI:[0,1,'→','Phải']};
  const themes=[
    ['🌵','🐱','🧶'],['🪨','🔥'],['🌊','🔌','🔋','🔋'],['🪨','⛺','🩹','💊'],['🟤','🐶','🦴'],
    ['🪵','🏡','🎫'],['🐜','🐣','🧺'],['🪨','🚤','🛟'],['🪨','🗼','💡'],['🪸','🛖','🥚','🥚'],
    ['🎋','🐼','🧣'],['🌵','🏡','💧','💧'],['🌀','🌉','🔨','📦'],['⛰️','📡','📦','🧴'],['🧱','🐰','🥕','🥕'],
    ['🌵','🐿️','🔑'],['🚧','🏥','💊','🩺'],['🟤','🦌','🧶','🔦'],['🪵','🌳','🌱','💧','⛏️'],['🧊','🚢','🗺️','🗺️','🗺️']
  ];
  const [wall,goal,...items]=themes[Number(q.id.slice(-3))-1];
  const seq=(d.lenh_loi||[]).slice(),seen=new Set(),taken=new Set(),obstacles=new Set(d.chuong_ngai.map(String)),pick=d.vat_can_nhat.map(String);
  let p=d.bat_dau,running=false,chosen=-1,step=0,finished=false;
  root.innerHTML=`<style>
  .botAgy{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:18px;margin:10px auto;color:#103b5f;line-height:1.3}
  .botAgy .terrain{width:min(100%,410px);display:grid;grid-template-columns:repeat(${w},1fr);gap:4px;background:#28685c;border:7px solid #28685c;border-radius:20px;box-shadow:0 6px #124f51;box-sizing:border-box}
  .botAgy .terrain span{position:relative;border-radius:15%;display:grid;place-items:center;aspect-ratio:1;background:linear-gradient(#d6fe99,#a4de69);font:clamp(21px,7vw,34px)/1 "Segoe UI Emoji",sans-serif;box-shadow:inset 0 -4px #375f4333}
  .botAgy .terrain .rock{background:#407864}.botAgy .terrain .lit{background:#ffe28c}.botAgy .terrain .end{background:#84e6fb;outline:3px solid white;outline-offset:-3px}
  .botAgy .terrain .me{background:#24c9fb;outline:3px solid #fff;outline-offset:-3px}
  .botAgy .panelR{width:min(100%,405px);display:grid;gap:12px;text-align:center;font-weight:900}
  .botAgy .slots{display:grid;grid-template-columns:repeat(6,1fr);gap:6px}
  .botAgy button{padding:5px;min-width:0;font-weight:900;cursor:pointer;line-height:1.2}
  .botAgy .slots button{font-size:25px;height:44px;color:#1750a1;background:white;border-radius:12px;border:2px solid #a8ccef}
  .botAgy .slots .vac{background:#dcedf9;color:#517695;font-size:15px}
  .botAgy .slots .ch{background:#ffda68;border-color:#e77924;color:#622810}
  .botAgy .dir,.botAgy .ctrl{display:flex;gap:8px}.botAgy .dir button{flex:1;background:#1768ba;color:white;font-size:30px;border-radius:15px}.botAgy .ctrl button{flex:1;font-size:16px;min-height:44px}.botAgy .ctrl .go{background:#007764;color:white;flex:1.5}
  .botAgy .notice{padding:9px;border-radius:15px;background:white;font-size:16px}
  @media(max-width:700px){.botAgy .terrain{width:min(86vw,310px)}.botAgy .panelR{gap:7px}.botAgy .slots button{height:37px;font-size:21px}}
  </style><section class="botAgy"><div class="terrain"></div><div class="panelR">
  <div class="counts"></div><div class="slots"></div><div class="notice" role="status"></div>
  <div class="dir">${Object.entries(moves).map(([k,v])=>`<button aria-label="${v[3]}" data-act="${k}">${v[2]}</button>`).join('')}</div>
  <div class="ctrl"><button data-act="del">⌫ Xóa</button><button data-act="clear">Xóa hết</button><button class="go" data-act="go">▶ Chạy</button></div>
  </div></section>`;
  const area=root.querySelector('.botAgy'),get=s=>area.querySelector(s);
  function paint(message){
    get('.terrain').innerHTML=Array.from({length:h*w},(_,i)=>{
      const k=String([Math.floor(i/w),i%w]),j=pick.indexOf(k);
      const [cls,icon]=k===String(p)?['me','🤖']:obstacles.has(k)?['rock',wall]:k===String(d.dich)?['end',goal]:j>=0&&!taken.has(k)?['lit',items[j]]:seen.has(k)?['lit','•']:['',''];
      return `<span class="${cls}">${icon}</span>`
    }).join('');
    get('.counts').textContent='Bước '+(running?step:seq.length)+' / '+cap+'　'+(items.length?'Đã nhặt '+taken.size+'/'+items.length+'　':'')+'Đích '+goal;
    get('.slots').innerHTML=Array.from({length:cap},(_,i)=>`<button data-act="${i}" aria-label="Bước ${i+1} ${seq[i]?moves[seq[i]][3]:'trống'}" class="${seq[i]?'':'vac'} ${(running?step-1:chosen)===i?'ch':''}" ${seq[i]?'':'disabled'}>${seq[i]?moves[seq[i]][2]:i+1}</button>`).join('');
    get('.notice').textContent=message;
    get('.go').textContent=running?'■ Dừng':'▶ Chạy';
  }
  function reset(){seen.clear();taken.clear();p=d.bat_dau;step=0}
  let timer;
  function tick(){
    if(!area.isConnected||!running)return;
    if(step===seq.length){
      running=false;
      if(String(p)===String(d.dich)&&taken.size===pick.length){
        finished=true;paint('Robot về đích rồi!');win()
      }else paint(taken.size<pick.length?'Còn đồ chưa nhặt. Sửa đường đi nhé!':'Chưa tới đích. Chạm một bước để sửa nhé!');
      return
    }
    const [dr,dc]=moves[seq[step]],next=[p[0]+dr,p[1]+dc];
    if(next[0]<0||next[0]>=h||next[1]<0||next[1]>=w||obstacles.has(String(next))){
      running=false;chosen=step;paint('Vướng ở bước '+(step+1)+'. Chọn hướng khác nhé!');return
    }
    seen.add(String(p));p=next;step++;
    const found=pick.includes(String(p))&&!taken.has(String(p));
    if(found)taken.add(String(p));
    paint(found?'Nhặt được '+items[pick.indexOf(String(p))]+' rồi!':'Robot đang đi…');
    timer=setTimeout(tick,360)
  }
  function act(a){
    if(finished)return;
    if(running){if(a==='go'){clearTimeout(timer);running=false;paint('Đã dừng. Sửa lệnh hoặc chạy lại.')}return}
    reset();
    if(a==='go'){
      if(!seq.length)return paint('Thêm mũi tên để bắt đầu nhé!');
      chosen=-1;running=true;paint('Xuất phát!');timer=setTimeout(tick,260);return
    }
    if(a==='clear')seq.length=0;
    else if(a==='del')seq.splice(chosen<0?seq.length-1:chosen,1);
    else if(moves[a]){
      if(chosen>=0)seq[chosen]=a;
      else if(seq.length<cap)seq.push(a);
      else return paint('Đã đủ bước. Chọn lệnh cần đổi hoặc chạy thử!')
    }else{
      chosen=chosen===Number(a)?-1:Number(a);
      return paint(chosen<0?'Chạm mũi tên để thêm lệnh':'Chọn hướng mới cho bước '+(chosen+1))
    }
    chosen=-1;paint('Chạm một bước để sửa hoặc nhấn Chạy.')
  }
  area.onclick=e=>{const btn=e.target.closest('[data-act]');if(btn)act(btn.dataset.act)};
  paint(d.lenh_loi?'Chạm bước cần sửa, rồi chọn hướng mới.':'Xếp các mũi tên rồi nhấn Chạy.')
}
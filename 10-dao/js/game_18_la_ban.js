/* ============================================================================
 * ĐẢO 19 (GAME 18) — THUYỀN TRƯỞNG GIÓ BỐN PHƯƠNG
 * Địa lý 4–8 hướng la bàn, dòng hải lưu & cổ vật vùng miền Việt Nam (50 màn)
 * Tương thích hoàn toàn với 10-dao/man.html (Canvas 1280x720, clip y: 90..635)
 * ============================================================================ */
(() => {
  'use strict';

  const STAGE_TOP = 90;
  const STAGE_BOT = 635;
  const MAP_BOX = { x: 24, y: 98, w: 800, h: 528 };
  const PANEL_BOX = { x: 840, y: 98, w: 416, h: 528 };
  const COMP_CX = 1049;
  const COMP_CY = 298;
  const COMP_R = 96;
  const DIR_BTN_R = 23;
  const SAIL_BTN = { x: 856, y: 534, w: 276, h: 68 };
  const UNDO_BTN = { x: 1144, y: 534, w: 100, h: 68 };

  const DIRS = [
    { id: 'N',  code: 'B',  name: 'Bắc',      dx: 0,  dy: -1, ang: -PI / 2,     diag: false },
    { id: 'NE', code: 'ĐB', name: 'Đông Bắc', dx: 1,  dy: -1, ang: -PI / 4,     diag: true  },
    { id: 'E',  code: 'Đ',  name: 'Đông',     dx: 1,  dy: 0,  ang: 0,           diag: false },
    { id: 'SE', code: 'ĐN', name: 'Đông Nam', dx: 1,  dy: 1,  ang: PI / 4,      diag: true  },
    { id: 'S',  code: 'N',  name: 'Nam',      dx: 0,  dy: 1,  ang: PI / 2,      diag: false },
    { id: 'SW', code: 'TN', name: 'Tây Nam',  dx: -1, dy: 1,  ang: 3 * PI / 4,  diag: true  },
    { id: 'W',  code: 'T',  name: 'Tây',      dx: -1, dy: 0,  ang: PI,          diag: false },
    { id: 'NW', code: 'TB', name: 'Tây Bắc',  dx: -1, dy: -1, ang: -3 * PI / 4, diag: true  }
  ];

  const ARTIFACT_PALETTE = {
    trong_dong:   { main: '#f59e0b', sub: '#fef08a', ring: '#92400e', tag: 'Trống đồng' },
    non_la:       { main: '#fde68a', sub: '#fffbeb', ring: '#b45309', tag: 'Nón lá' },
    den_long:     { main: '#ef4444', sub: '#fef08a', ring: '#991b1b', tag: 'Đèn lồng' },
    dan_kim:      { main: '#d97706', sub: '#fed7aa', ring: '#78350f', tag: 'Đàn kìm' },
    thap_cham:    { main: '#ea580c', sub: '#fdba74', ring: '#7c2d12', tag: 'Tháp Chăm' },
    cong_chieng:  { main: '#eab308', sub: '#fef9c3', ring: '#713f12', tag: 'Cồng chiêng' },
    ngoc_trai:    { main: '#f8fafc', sub: '#bae6fd', ring: '#0284c7', tag: 'Ngọc trai' },
    sen_hong:     { main: '#ec4899', sub: '#fbcfe8', ring: '#831843', tag: 'Sen hồng' },
    thuyen_thung: { main: '#b45309', sub: '#fde68a', ring: '#451a03', tag: 'Thuyền thúng' },
    chua_cau:     { main: '#dc2626', sub: '#fde047', ring: '#7f1d1d', tag: 'Chùa Cầu' }
  };

  if (typeof names !== 'undefined' && Array.isArray(names)) {
    names[18] = 'Thuyền trưởng gió bốn phương';
  }
  if (typeof defaultHints !== 'undefined' && Array.isArray(defaultHints)) {
    defaultHints[18] = 'Chọn hướng La bàn + số hải lý (1–4) rồi bấm Căng buồm!';
  }
  if (typeof window !== 'undefined') {
    window.EXTRA_CATALOG_TITLES = window.EXTRA_CATALOG_TITLES || {};
    window.EXTRA_CATALOG_TITLES[18] = {
  "1": "Vịnh Hạ Long Ban Mai",
  "2": "Bến Đò Cát Bà",
  "3": "Cửa Biển Đồ Sơn",
  "4": "Sóng Bạc Bạch Đằng",
  "5": "Eo Biển Cô Tô",
  "6": "Mũi Ngọc Trà Cổ",
  "7": "Vịnh Lan Hạ",
  "8": "Hải Trình Sầm Sơn",
  "9": "Cửa Lò Nắng Sớm",
  "10": "Đảo Hòn Mê",
  "11": "Đèo Ngang Gió Chéo",
  "12": "Eo Biển Nhật Lệ",
  "13": "Cửa Tùng Xanh Biếc",
  "14": "Đảo Cồn Cỏ",
  "15": "Phá Tam Giang",
  "16": "Cửa Thuận An",
  "17": "Vịnh Lăng Cô",
  "18": "Bán Đảo Sơn Trà",
  "19": "Cù Lao Chàm",
  "20": "Phố Cổ Hội An",
  "21": "Dòng Chảy Lý Sơn",
  "22": "Sa Huỳnh Sóng Vỗ",
  "23": "Vịnh Quy Nhơn",
  "24": "Gành Đá Đĩa",
  "25": "Đầm Ô Loan",
  "26": "Vịnh Xuân Đài",
  "27": "Mũi Điện Đón Nắng",
  "28": "Vịnh Vân Phong",
  "29": "Hòn Mun San Hô",
  "30": "Vịnh Cam Ranh",
  "31": "Mũi Né Gió Lộng",
  "32": "Đảo Phú Quý",
  "33": "Bãi Sau Vũng Tàu",
  "34": "Rừng Đước Cần Giờ",
  "35": "Côn Đảo Huyền Thoại",
  "36": "Cửa Đại Bến Tre",
  "37": "Chợ Nổi Cần Thơ",
  "38": "Mũi Cà Mau",
  "39": "Đảo Nam Du",
  "40": "Quần Đảo Thổ Chu",
  "41": "Đảo Ngọc Phú Quốc",
  "42": "Vịnh Rạch Giá",
  "43": "Bãi Dài Cam Lâm",
  "44": "Eo Gió Bình Định",
  "45": "Tháp Nhạn Tuy Hòa",
  "46": "Hòn Khoai Cực Nam",
  "47": "Đảo Sinh Tồn",
  "48": "Đảo Song Tử Tây",
  "49": "Quần Đảo Hoàng Sa",
  "50": "Đại Hải Trình Việt Nam"
};
  }

  function playTone(freq, dur = 0.14, type = 'sine', vol = 0.11) {
    try {
      if (typeof window !== 'undefined' && window.DaoSound && window.DaoSound.getMuted && window.DaoSound.getMuted()) return;
      let ac = (typeof window !== 'undefined' && window.DaoSound && window.DaoSound.getContext) ? window.DaoSound.getContext() : null;
      if (!ac && typeof BaySound !== 'undefined' && BaySound.wakeContext) {
        ac = BaySound.wakeContext(null);
      }
      if (!ac || ac.state !== 'running') return;
      const scale = (typeof window !== 'undefined' && window.DaoSound && window.DaoSound.getSettings) ? window.DaoSound.getSettings().sfxVol : 0.65;
      const now = ac.currentTime;
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(Math.max(0.001, vol * scale), now);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + dur);
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start(now);
      osc.stop(now + dur + 0.02);
    } catch (_) {}
  }

  function simulateTurn(cfg, state, dirIdx, steps) {
    const cols = cfg.cols;
    const rows = cfg.rows;
    const rockSet = new Set((cfg.rocks || []).map(r => r[0] + ',' + r[1]));
    const artMap = new Map();
    (cfg.artifacts || []).forEach((a, i) => artMap.set(a.x + ',' + a.y, i));
    const curMap = new Map();
    (cfg.currents || []).forEach(cu => curMap.set(cu.x + ',' + cu.y, cu));
    const fullMask = (1 << (cfg.artifacts || []).length) - 1;
    const port = cfg.port || [cols - 1, rows - 1];

    let x = state.x;
    let y = state.y;
    let mask = state.mask;
    const dir = DIRS[dirIdx];
    const pathPts = [{ x, y, kind: 'start', pickedIdx: -1 }];
    let pickedList = [];

    for (let s = 1; s <= steps; s++) {
      const nx = x + dir.dx;
      const ny = y + dir.dy;
      if (nx < 0 || nx >= cols || ny < 0 || ny >= rows || rockSet.has(nx + ',' + ny)) {
        pathPts.push({ x: nx, y: ny, kind: 'rock', pickedIdx: -1 });
        return { x, y, mask, hitRock: true, won: false, pathPts, pickedList, currentPushed: false };
      }
      x = nx;
      y = ny;
      let pickedIdx = -1;
      const ai = artMap.get(x + ',' + y);
      if (ai !== undefined && !(mask & (1 << ai))) {
        mask |= (1 << ai);
        pickedIdx = ai;
        pickedList.push(ai);
      }
      pathPts.push({ x, y, kind: 'sail', pickedIdx });
      if (x === port[0] && y === port[1] && mask === fullMask) {
        return { x, y, mask, hitRock: false, won: true, pathPts, pickedList, currentPushed: false };
      }
    }

    const cu = curMap.get(x + ',' + y);
    if (cu) {
      const nx = x + cu.dx;
      const ny = y + cu.dy;
      if (nx < 0 || nx >= cols || ny < 0 || ny >= rows || rockSet.has(nx + ',' + ny)) {
        pathPts.push({ x: nx, y: ny, kind: 'rock', pickedIdx: -1 });
        return { x, y, mask, hitRock: true, won: false, pathPts, pickedList, currentPushed: true };
      }
      x = nx;
      y = ny;
      let pickedIdx = -1;
      const ai = artMap.get(x + ',' + y);
      if (ai !== undefined && !(mask & (1 << ai))) {
        mask |= (1 << ai);
        pickedIdx = ai;
        pickedList.push(ai);
      }
      pathPts.push({ x, y, kind: 'current', pickedIdx });
      if (x === port[0] && y === port[1] && mask === fullMask) {
        return { x, y, mask, hitRock: false, won: true, pathPts, pickedList, currentPushed: true };
      }
    }

    return { x, y, mask, hitRock: false, won: false, pathPts, pickedList, currentPushed: !!cu };
  }

  const LEVELS_DATA = [{"code":"G18_L01","num":1,"stage":1,"isSafeIntro":true,"origin":"new","title":"Vịnh Hạ Long Ban Mai","goal":"Nhặt 1 cổ vật (Nón lá Bài thơ) rồi cập cảng trong 6 lượt","hint":"Chọn hướng B/Đ/N/T trên La bàn + số hải lý (1–4) rồi bấm Căng buồm!","skillTag":"G18_S1_4_DIRS","skillLabel":"Định hướng 4 phương chính (Bắc, Đông, Nam, Tây) trên bản đồ lưới","winRule":"Thu thập đủ 1 cổ vật và cập cảng trong tối đa 6 lượt","bonusRule":"Đạt 3 sao khi về cảng trong tối đa 4 lượt và giữ đủ 3 tim","seed":18001,"config":{"cols":6,"rows":4,"allowDiag":false,"start":[1,3],"port":[4,0],"artifacts":[{"x":0,"y":0,"kind":"non_la","name":"Nón lá Bài thơ","region":"Huế"}],"rocks":[[1,2]],"currents":[],"parTurns":3,"maxTurns":6,"solution":[[6,1],[0,3],[2,4]]},"testScript":{"actions":[{"type":"click","x":953,"y":298,"afterMs":140},{"type":"click","x":900,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1049,"y":202,"afterMs":140},{"type":"click","x":1100,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1145,"y":298,"afterMs":140},{"type":"click","x":1200,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"waitUntilWin","timeoutMs":16000}]}},{"code":"G18_L02","num":2,"stage":1,"isSafeIntro":false,"origin":"new","title":"Bến Đò Cát Bà","goal":"Nhặt 1 cổ vật (Đèn lồng Hội An) rồi cập cảng trong 6 lượt","hint":"Chọn hướng B/Đ/N/T trên La bàn + số hải lý (1–4) rồi bấm Căng buồm!","skillTag":"G18_S1_4_DIRS","skillLabel":"Định hướng 4 phương chính (Bắc, Đông, Nam, Tây) trên bản đồ lưới","winRule":"Thu thập đủ 1 cổ vật và cập cảng trong tối đa 6 lượt","bonusRule":"Đạt 3 sao khi về cảng trong tối đa 4 lượt và giữ đủ 3 tim","seed":18002,"config":{"cols":6,"rows":4,"allowDiag":false,"start":[0,3],"port":[5,1],"artifacts":[{"x":3,"y":1,"kind":"den_long","name":"Đèn lồng Hội An","region":"Quảng Nam"}],"rocks":[[5,3]],"currents":[],"parTurns":3,"maxTurns":6,"solution":[[0,2],[2,1],[2,4]]},"testScript":{"actions":[{"type":"click","x":1049,"y":202,"afterMs":140},{"type":"click","x":1000,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1145,"y":298,"afterMs":140},{"type":"click","x":900,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1145,"y":298,"afterMs":140},{"type":"click","x":1200,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"waitUntilWin","timeoutMs":16000}]}},{"code":"G18_L03","num":3,"stage":1,"isSafeIntro":false,"origin":"new","title":"Cửa Biển Đồ Sơn","goal":"Nhặt 1 cổ vật (Đàn kìm Đờn ca) rồi cập cảng trong 6 lượt","hint":"Chọn hướng B/Đ/N/T trên La bàn + số hải lý (1–4) rồi bấm Căng buồm!","skillTag":"G18_S1_4_DIRS","skillLabel":"Định hướng 4 phương chính (Bắc, Đông, Nam, Tây) trên bản đồ lưới","winRule":"Thu thập đủ 1 cổ vật và cập cảng trong tối đa 6 lượt","bonusRule":"Đạt 3 sao khi về cảng trong tối đa 4 lượt và giữ đủ 3 tim","seed":18003,"config":{"cols":6,"rows":4,"allowDiag":false,"start":[1,0],"port":[5,2],"artifacts":[{"x":3,"y":1,"kind":"dan_kim","name":"Đàn kìm Đờn ca","region":"Nam Bộ"}],"rocks":[[1,2],[4,0]],"currents":[],"parTurns":3,"maxTurns":6,"solution":[[2,2],[4,2],[2,2]]},"testScript":{"actions":[{"type":"click","x":1145,"y":298,"afterMs":140},{"type":"click","x":1000,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1049,"y":394,"afterMs":140},{"type":"click","x":1000,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1145,"y":298,"afterMs":140},{"type":"click","x":1000,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"waitUntilWin","timeoutMs":16000}]}},{"code":"G18_L04","num":4,"stage":1,"isSafeIntro":false,"origin":"new","title":"Sóng Bạc Bạch Đằng","goal":"Nhặt 1 cổ vật (Tháp Chăm cổ) rồi cập cảng trong 7 lượt","hint":"Chọn hướng B/Đ/N/T trên La bàn + số hải lý (1–4) rồi bấm Căng buồm!","skillTag":"G18_S1_4_DIRS","skillLabel":"Định hướng 4 phương chính (Bắc, Đông, Nam, Tây) trên bản đồ lưới","winRule":"Thu thập đủ 1 cổ vật và cập cảng trong tối đa 7 lượt","bonusRule":"Đạt 3 sao khi về cảng trong tối đa 5 lượt và giữ đủ 3 tim","seed":18004,"config":{"cols":6,"rows":4,"allowDiag":false,"start":[0,2],"port":[5,2],"artifacts":[{"x":5,"y":1,"kind":"thap_cham","name":"Tháp Chăm cổ","region":"Ninh Thuận"}],"rocks":[[3,0],[0,0]],"currents":[],"parTurns":4,"maxTurns":7,"solution":[[0,1],[2,1],[2,4],[4,1]]},"testScript":{"actions":[{"type":"click","x":1049,"y":202,"afterMs":140},{"type":"click","x":900,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1145,"y":298,"afterMs":140},{"type":"click","x":900,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1145,"y":298,"afterMs":140},{"type":"click","x":1200,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1049,"y":394,"afterMs":140},{"type":"click","x":900,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"waitUntilWin","timeoutMs":16000}]}},{"code":"G18_L05","num":5,"stage":1,"isSafeIntro":false,"origin":"new","title":"Eo Biển Cô Tô","goal":"Nhặt 2 cổ vật (Cồng chiêng, Thuyền thúng) rồi cập cảng trong 7 lượt","hint":"Chọn hướng B/Đ/N/T trên La bàn + số hải lý (1–4) rồi bấm Căng buồm!","skillTag":"G18_S1_4_DIRS","skillLabel":"Định hướng 4 phương chính (Bắc, Đông, Nam, Tây) trên bản đồ lưới","winRule":"Thu thập đủ 2 cổ vật và cập cảng trong tối đa 7 lượt","bonusRule":"Đạt 3 sao khi về cảng trong tối đa 5 lượt và giữ đủ 3 tim","seed":18005,"config":{"cols":6,"rows":4,"allowDiag":false,"start":[0,2],"port":[4,3],"artifacts":[{"x":1,"y":2,"kind":"cong_chieng","name":"Cồng chiêng","region":"Tây Nguyên"},{"x":1,"y":0,"kind":"thuyen_thung","name":"Thuyền thúng","region":"Lý Sơn"}],"rocks":[[5,1],[2,2],[3,2]],"currents":[],"parTurns":4,"maxTurns":7,"solution":[[0,2],[2,1],[4,3],[2,3]]},"testScript":{"actions":[{"type":"click","x":1049,"y":202,"afterMs":140},{"type":"click","x":1000,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1145,"y":298,"afterMs":140},{"type":"click","x":900,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1049,"y":394,"afterMs":140},{"type":"click","x":1100,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1145,"y":298,"afterMs":140},{"type":"click","x":1100,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"waitUntilWin","timeoutMs":16000}]}},{"code":"G18_L06","num":6,"stage":1,"isSafeIntro":false,"origin":"new","title":"Mũi Ngọc Trà Cổ","goal":"Nhặt 2 cổ vật (Ngọc trai Phú Quốc, Chùa Cầu) rồi cập cảng trong 7 lượt","hint":"Chọn hướng B/Đ/N/T trên La bàn + số hải lý (1–4) rồi bấm Căng buồm!","skillTag":"G18_S1_4_DIRS","skillLabel":"Định hướng 4 phương chính (Bắc, Đông, Nam, Tây) trên bản đồ lưới","winRule":"Thu thập đủ 2 cổ vật và cập cảng trong tối đa 7 lượt","bonusRule":"Đạt 3 sao khi về cảng trong tối đa 5 lượt và giữ đủ 3 tim","seed":18006,"config":{"cols":6,"rows":4,"allowDiag":false,"start":[1,0],"port":[4,2],"artifacts":[{"x":3,"y":1,"kind":"ngoc_trai","name":"Ngọc trai Phú Quốc","region":"Kiên Giang"},{"x":0,"y":2,"kind":"chua_cau","name":"Chùa Cầu","region":"Hội An"}],"rocks":[[0,0],[0,1],[4,0]],"currents":[],"parTurns":4,"maxTurns":7,"solution":[[2,2],[4,2],[6,3],[2,4]]},"testScript":{"actions":[{"type":"click","x":1145,"y":298,"afterMs":140},{"type":"click","x":1000,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1049,"y":394,"afterMs":140},{"type":"click","x":1000,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":953,"y":298,"afterMs":140},{"type":"click","x":1100,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1145,"y":298,"afterMs":140},{"type":"click","x":1200,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"waitUntilWin","timeoutMs":16000}]}},{"code":"G18_L07","num":7,"stage":1,"isSafeIntro":false,"origin":"new","title":"Vịnh Lan Hạ","goal":"Nhặt 2 cổ vật (Sen hồng Đồng Tháp, Trống đồng Đông Sơn) rồi cập cảng trong 6 lượt","hint":"Chọn hướng B/Đ/N/T trên La bàn + số hải lý (1–4) rồi bấm Căng buồm!","skillTag":"G18_S1_4_DIRS","skillLabel":"Định hướng 4 phương chính (Bắc, Đông, Nam, Tây) trên bản đồ lưới","winRule":"Thu thập đủ 2 cổ vật và cập cảng trong tối đa 6 lượt","bonusRule":"Đạt 3 sao khi về cảng trong tối đa 4 lượt và giữ đủ 3 tim","seed":18007,"config":{"cols":6,"rows":4,"allowDiag":false,"start":[1,3],"port":[5,0],"artifacts":[{"x":2,"y":3,"kind":"sen_hong","name":"Sen hồng Đồng Tháp","region":"Đồng Tháp"},{"x":4,"y":2,"kind":"trong_dong","name":"Trống đồng Đông Sơn","region":"Bắc Bộ"}],"rocks":[[3,1],[5,2],[1,2],[1,1]],"currents":[],"parTurns":3,"maxTurns":6,"solution":[[2,3],[0,3],[2,1]]},"testScript":{"actions":[{"type":"click","x":1145,"y":298,"afterMs":140},{"type":"click","x":1100,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1049,"y":202,"afterMs":140},{"type":"click","x":1100,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1145,"y":298,"afterMs":140},{"type":"click","x":900,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"waitUntilWin","timeoutMs":16000}]}},{"code":"G18_L08","num":8,"stage":1,"isSafeIntro":false,"origin":"new","title":"Hải Trình Sầm Sơn","goal":"Nhặt 2 cổ vật (Thuyền thúng, Nón lá Bài thơ) rồi cập cảng trong 8 lượt","hint":"Chọn hướng B/Đ/N/T trên La bàn + số hải lý (1–4) rồi bấm Căng buồm!","skillTag":"G18_S1_4_DIRS","skillLabel":"Định hướng 4 phương chính (Bắc, Đông, Nam, Tây) trên bản đồ lưới","winRule":"Thu thập đủ 2 cổ vật và cập cảng trong tối đa 8 lượt","bonusRule":"Đạt 3 sao khi về cảng trong tối đa 6 lượt và giữ đủ 3 tim","seed":18008,"config":{"cols":6,"rows":4,"allowDiag":false,"start":[0,3],"port":[5,1],"artifacts":[{"x":2,"y":0,"kind":"thuyen_thung","name":"Thuyền thúng","region":"Lý Sơn"},{"x":2,"y":2,"kind":"non_la","name":"Nón lá Bài thơ","region":"Huế"}],"rocks":[[4,0],[3,1],[4,1],[3,0]],"currents":[],"parTurns":5,"maxTurns":8,"solution":[[0,3],[2,2],[4,2],[2,3],[0,1]]},"testScript":{"actions":[{"type":"click","x":1049,"y":202,"afterMs":140},{"type":"click","x":1100,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1145,"y":298,"afterMs":140},{"type":"click","x":1000,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1049,"y":394,"afterMs":140},{"type":"click","x":1000,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1145,"y":298,"afterMs":140},{"type":"click","x":1100,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1049,"y":202,"afterMs":140},{"type":"click","x":900,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"waitUntilWin","timeoutMs":16000}]}},{"code":"G18_L09","num":9,"stage":1,"isSafeIntro":false,"origin":"new","title":"Cửa Lò Nắng Sớm","goal":"Nhặt 2 cổ vật (Chùa Cầu, Đèn lồng Hội An) rồi cập cảng trong 8 lượt","hint":"Chọn hướng B/Đ/N/T trên La bàn + số hải lý (1–4) rồi bấm Căng buồm!","skillTag":"G18_S1_4_DIRS","skillLabel":"Định hướng 4 phương chính (Bắc, Đông, Nam, Tây) trên bản đồ lưới","winRule":"Thu thập đủ 2 cổ vật và cập cảng trong tối đa 8 lượt","bonusRule":"Đạt 3 sao khi về cảng trong tối đa 6 lượt và giữ đủ 3 tim","seed":18009,"config":{"cols":6,"rows":4,"allowDiag":false,"start":[0,3],"port":[4,1],"artifacts":[{"x":1,"y":0,"kind":"chua_cau","name":"Chùa Cầu","region":"Hội An"},{"x":2,"y":1,"kind":"den_long","name":"Đèn lồng Hội An","region":"Quảng Nam"}],"rocks":[[0,0],[1,1],[5,0],[0,1]],"currents":[],"parTurns":5,"maxTurns":8,"solution":[[2,2],[0,3],[6,1],[2,3],[4,1]]},"testScript":{"actions":[{"type":"click","x":1145,"y":298,"afterMs":140},{"type":"click","x":1000,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1049,"y":202,"afterMs":140},{"type":"click","x":1100,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":953,"y":298,"afterMs":140},{"type":"click","x":900,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1145,"y":298,"afterMs":140},{"type":"click","x":1100,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1049,"y":394,"afterMs":140},{"type":"click","x":900,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"waitUntilWin","timeoutMs":16000}]}},{"code":"G18_L10","num":10,"stage":1,"isSafeIntro":false,"origin":"new","title":"Đảo Hòn Mê","goal":"Nhặt 2 cổ vật (Trống đồng Đông Sơn, Đàn kìm Đờn ca) rồi cập cảng trong 9 lượt","hint":"Chọn hướng B/Đ/N/T trên La bàn + số hải lý (1–4) rồi bấm Căng buồm!","skillTag":"G18_S1_4_DIRS","skillLabel":"Định hướng 4 phương chính (Bắc, Đông, Nam, Tây) trên bản đồ lưới","winRule":"Thu thập đủ 2 cổ vật và cập cảng trong tối đa 9 lượt","bonusRule":"Đạt 3 sao khi về cảng trong tối đa 7 lượt và giữ đủ 3 tim","seed":18010,"config":{"cols":6,"rows":4,"allowDiag":false,"start":[0,1],"port":[4,3],"artifacts":[{"x":5,"y":3,"kind":"trong_dong","name":"Trống đồng Đông Sơn","region":"Bắc Bộ"},{"x":2,"y":0,"kind":"dan_kim","name":"Đàn kìm Đờn ca","region":"Nam Bộ"}],"rocks":[[1,1],[2,3],[3,0],[1,2]],"currents":[],"parTurns":6,"maxTurns":9,"solution":[[0,1],[2,2],[4,1],[2,3],[4,2],[6,1]]},"testScript":{"actions":[{"type":"click","x":1049,"y":202,"afterMs":140},{"type":"click","x":900,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1145,"y":298,"afterMs":140},{"type":"click","x":1000,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1049,"y":394,"afterMs":140},{"type":"click","x":900,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1145,"y":298,"afterMs":140},{"type":"click","x":1100,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1049,"y":394,"afterMs":140},{"type":"click","x":1000,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":953,"y":298,"afterMs":140},{"type":"click","x":900,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"waitUntilWin","timeoutMs":16000}]}},{"code":"G18_L11","num":11,"stage":2,"isSafeIntro":false,"origin":"new","title":"Đèo Ngang Gió Chéo","goal":"Nhặt 2 cổ vật (Nón lá Bài thơ, Tháp Chăm cổ) rồi cập cảng trong 9 lượt","hint":"Dùng thêm 4 hướng chéo ĐB, ĐN, TN, TB trên La bàn để đi đường tắt!","skillTag":"G18_S2_8_DIRS","skillLabel":"Mở khóa la bàn 8 hướng (thêm ĐB, ĐN, TN, TB) vượt eo biển chéo","winRule":"Thu thập đủ 2 cổ vật và cập cảng trong tối đa 9 lượt","bonusRule":"Đạt 3 sao khi về cảng trong tối đa 7 lượt và giữ đủ 3 tim","seed":18011,"config":{"cols":7,"rows":5,"allowDiag":true,"start":[1,4],"port":[6,4],"artifacts":[{"x":0,"y":0,"kind":"non_la","name":"Nón lá Bài thơ","region":"Huế"},{"x":2,"y":0,"kind":"thap_cham","name":"Tháp Chăm cổ","region":"Ninh Thuận"}],"rocks":[[3,4],[5,0],[1,1],[1,0]],"currents":[],"parTurns":6,"maxTurns":9,"solution":[[6,1],[0,4],[4,1],[3,2],[0,3],[3,4]]},"testScript":{"actions":[{"type":"click","x":953,"y":298,"afterMs":140},{"type":"click","x":900,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1049,"y":202,"afterMs":140},{"type":"click","x":1200,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1049,"y":394,"afterMs":140},{"type":"click","x":900,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1117,"y":366,"afterMs":140},{"type":"click","x":1000,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1049,"y":202,"afterMs":140},{"type":"click","x":1100,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1117,"y":366,"afterMs":140},{"type":"click","x":1200,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"waitUntilWin","timeoutMs":16000}]}},{"code":"G18_L12","num":12,"stage":2,"isSafeIntro":false,"origin":"new","title":"Eo Biển Nhật Lệ","goal":"Nhặt 2 cổ vật (Đèn lồng Hội An, Cồng chiêng) rồi cập cảng trong 7 lượt","hint":"Dùng thêm 4 hướng chéo ĐB, ĐN, TN, TB trên La bàn để đi đường tắt!","skillTag":"G18_S2_8_DIRS","skillLabel":"Mở khóa la bàn 8 hướng (thêm ĐB, ĐN, TN, TB) vượt eo biển chéo","winRule":"Thu thập đủ 2 cổ vật và cập cảng trong tối đa 7 lượt","bonusRule":"Đạt 3 sao khi về cảng trong tối đa 5 lượt và giữ đủ 3 tim","seed":18012,"config":{"cols":7,"rows":5,"allowDiag":true,"start":[1,3],"port":[5,0],"artifacts":[{"x":3,"y":0,"kind":"den_long","name":"Đèn lồng Hội An","region":"Quảng Nam"},{"x":5,"y":2,"kind":"cong_chieng","name":"Cồng chiêng","region":"Tây Nguyên"}],"rocks":[[2,4],[4,3],[2,2],[1,4],[1,2]],"currents":[],"parTurns":4,"maxTurns":7,"solution":[[2,2],[0,3],[3,2],[0,2]]},"testScript":{"actions":[{"type":"click","x":1145,"y":298,"afterMs":140},{"type":"click","x":1000,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1049,"y":202,"afterMs":140},{"type":"click","x":1100,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1117,"y":366,"afterMs":140},{"type":"click","x":1000,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1049,"y":202,"afterMs":140},{"type":"click","x":1000,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"waitUntilWin","timeoutMs":16000}]}},{"code":"G18_L13","num":13,"stage":2,"isSafeIntro":false,"origin":"new","title":"Cửa Tùng Xanh Biếc","goal":"Nhặt 2 cổ vật (Đàn kìm Đờn ca, Ngọc trai Phú Quốc) rồi cập cảng trong 7 lượt","hint":"Dùng thêm 4 hướng chéo ĐB, ĐN, TN, TB trên La bàn để đi đường tắt!","skillTag":"G18_S2_8_DIRS","skillLabel":"Mở khóa la bàn 8 hướng (thêm ĐB, ĐN, TN, TB) vượt eo biển chéo","winRule":"Thu thập đủ 2 cổ vật và cập cảng trong tối đa 7 lượt","bonusRule":"Đạt 3 sao khi về cảng trong tối đa 5 lượt và giữ đủ 3 tim","seed":18013,"config":{"cols":7,"rows":5,"allowDiag":true,"start":[1,2],"port":[6,2],"artifacts":[{"x":2,"y":0,"kind":"dan_kim","name":"Đàn kìm Đờn ca","region":"Nam Bộ"},{"x":1,"y":3,"kind":"ngoc_trai","name":"Ngọc trai Phú Quốc","region":"Kiên Giang"}],"rocks":[[0,4],[3,3],[0,1],[2,1],[4,3],[3,4]],"currents":[],"parTurns":4,"maxTurns":7,"solution":[[4,1],[0,3],[2,3],[3,2]]},"testScript":{"actions":[{"type":"click","x":1049,"y":394,"afterMs":140},{"type":"click","x":900,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1049,"y":202,"afterMs":140},{"type":"click","x":1100,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1145,"y":298,"afterMs":140},{"type":"click","x":1100,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1117,"y":366,"afterMs":140},{"type":"click","x":1000,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"waitUntilWin","timeoutMs":16000}]}},{"code":"G18_L14","num":14,"stage":2,"isSafeIntro":false,"origin":"new","title":"Đảo Cồn Cỏ","goal":"Nhặt 2 cổ vật (Tháp Chăm cổ, Sen hồng Đồng Tháp) rồi cập cảng trong 8 lượt","hint":"Dùng thêm 4 hướng chéo ĐB, ĐN, TN, TB trên La bàn để đi đường tắt!","skillTag":"G18_S2_8_DIRS","skillLabel":"Mở khóa la bàn 8 hướng (thêm ĐB, ĐN, TN, TB) vượt eo biển chéo","winRule":"Thu thập đủ 2 cổ vật và cập cảng trong tối đa 8 lượt","bonusRule":"Đạt 3 sao khi về cảng trong tối đa 6 lượt và giữ đủ 3 tim","seed":18014,"config":{"cols":7,"rows":5,"allowDiag":true,"start":[0,2],"port":[5,2],"artifacts":[{"x":1,"y":0,"kind":"thap_cham","name":"Tháp Chăm cổ","region":"Ninh Thuận"},{"x":1,"y":3,"kind":"sen_hong","name":"Sen hồng Đồng Tháp","region":"Đồng Tháp"}],"rocks":[[3,1],[2,2],[1,2],[5,1]],"currents":[],"parTurns":5,"maxTurns":8,"solution":[[1,2],[6,2],[4,3],[2,4],[1,1]]},"testScript":{"actions":[{"type":"click","x":1117,"y":230,"afterMs":140},{"type":"click","x":1000,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":953,"y":298,"afterMs":140},{"type":"click","x":1000,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1049,"y":394,"afterMs":140},{"type":"click","x":1100,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1145,"y":298,"afterMs":140},{"type":"click","x":1200,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1117,"y":230,"afterMs":140},{"type":"click","x":900,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"waitUntilWin","timeoutMs":16000}]}},{"code":"G18_L15","num":15,"stage":2,"isSafeIntro":false,"origin":"new","title":"Phá Tam Giang","goal":"Nhặt 2 cổ vật (Cồng chiêng, Thuyền thúng) rồi cập cảng trong 9 lượt","hint":"Dùng thêm 4 hướng chéo ĐB, ĐN, TN, TB trên La bàn để đi đường tắt!","skillTag":"G18_S2_8_DIRS","skillLabel":"Mở khóa la bàn 8 hướng (thêm ĐB, ĐN, TN, TB) vượt eo biển chéo","winRule":"Thu thập đủ 2 cổ vật và cập cảng trong tối đa 9 lượt","bonusRule":"Đạt 3 sao khi về cảng trong tối đa 7 lượt và giữ đủ 3 tim","seed":18015,"config":{"cols":7,"rows":5,"allowDiag":true,"start":[1,2],"port":[6,1],"artifacts":[{"x":1,"y":0,"kind":"cong_chieng","name":"Cồng chiêng","region":"Tây Nguyên"},{"x":1,"y":4,"kind":"thuyen_thung","name":"Thuyền thúng","region":"Lý Sơn"}],"rocks":[[3,2],[4,3],[4,2],[3,4],[1,3]],"currents":[],"parTurns":6,"maxTurns":9,"solution":[[0,2],[5,1],[4,3],[2,2],[0,3],[2,4]]},"testScript":{"actions":[{"type":"click","x":1049,"y":202,"afterMs":140},{"type":"click","x":1000,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":981,"y":366,"afterMs":140},{"type":"click","x":900,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1049,"y":394,"afterMs":140},{"type":"click","x":1100,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1145,"y":298,"afterMs":140},{"type":"click","x":1000,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1049,"y":202,"afterMs":140},{"type":"click","x":1100,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1145,"y":298,"afterMs":140},{"type":"click","x":1200,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"waitUntilWin","timeoutMs":16000}]}},{"code":"G18_L16","num":16,"stage":2,"isSafeIntro":false,"origin":"new","title":"Cửa Thuận An","goal":"Nhặt 2 cổ vật (Ngọc trai Phú Quốc, Chùa Cầu) rồi cập cảng trong 8 lượt","hint":"Dùng thêm 4 hướng chéo ĐB, ĐN, TN, TB trên La bàn để đi đường tắt!","skillTag":"G18_S2_8_DIRS","skillLabel":"Mở khóa la bàn 8 hướng (thêm ĐB, ĐN, TN, TB) vượt eo biển chéo","winRule":"Thu thập đủ 2 cổ vật và cập cảng trong tối đa 8 lượt","bonusRule":"Đạt 3 sao khi về cảng trong tối đa 6 lượt và giữ đủ 3 tim","seed":18016,"config":{"cols":7,"rows":5,"allowDiag":true,"start":[0,0],"port":[5,4],"artifacts":[{"x":2,"y":0,"kind":"ngoc_trai","name":"Ngọc trai Phú Quốc","region":"Kiên Giang"},{"x":6,"y":3,"kind":"chua_cau","name":"Chùa Cầu","region":"Hội An"}],"rocks":[[4,0],[3,3],[5,1],[4,2],[5,2],[4,1]],"currents":[],"parTurns":5,"maxTurns":8,"solution":[[2,2],[4,1],[3,2],[2,2],[5,1]]},"testScript":{"actions":[{"type":"click","x":1145,"y":298,"afterMs":140},{"type":"click","x":1000,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1049,"y":394,"afterMs":140},{"type":"click","x":900,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1117,"y":366,"afterMs":140},{"type":"click","x":1000,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1145,"y":298,"afterMs":140},{"type":"click","x":1000,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":981,"y":366,"afterMs":140},{"type":"click","x":900,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"waitUntilWin","timeoutMs":16000}]}},{"code":"G18_L17","num":17,"stage":2,"isSafeIntro":false,"origin":"new","title":"Vịnh Lăng Cô","goal":"Nhặt 2 cổ vật (Sen hồng Đồng Tháp, Trống đồng Đông Sơn) rồi cập cảng trong 8 lượt","hint":"Dùng thêm 4 hướng chéo ĐB, ĐN, TN, TB trên La bàn để đi đường tắt!","skillTag":"G18_S2_8_DIRS","skillLabel":"Mở khóa la bàn 8 hướng (thêm ĐB, ĐN, TN, TB) vượt eo biển chéo","winRule":"Thu thập đủ 2 cổ vật và cập cảng trong tối đa 8 lượt","bonusRule":"Đạt 3 sao khi về cảng trong tối đa 6 lượt và giữ đủ 3 tim","seed":18017,"config":{"cols":7,"rows":5,"allowDiag":true,"start":[0,0],"port":[6,0],"artifacts":[{"x":0,"y":4,"kind":"sen_hong","name":"Sen hồng Đồng Tháp","region":"Đồng Tháp"},{"x":2,"y":2,"kind":"trong_dong","name":"Trống đồng Đông Sơn","region":"Bắc Bộ"}],"rocks":[[3,1],[5,1],[0,2],[2,4]],"currents":[],"parTurns":5,"maxTurns":8,"solution":[[3,2],[5,2],[0,1],[1,3],[2,3]]},"testScript":{"actions":[{"type":"click","x":1117,"y":366,"afterMs":140},{"type":"click","x":1000,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":981,"y":366,"afterMs":140},{"type":"click","x":1000,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1049,"y":202,"afterMs":140},{"type":"click","x":900,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1117,"y":230,"afterMs":140},{"type":"click","x":1100,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1145,"y":298,"afterMs":140},{"type":"click","x":1100,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"waitUntilWin","timeoutMs":16000}]}},{"code":"G18_L18","num":18,"stage":2,"isSafeIntro":false,"origin":"new","title":"Bán Đảo Sơn Trà","goal":"Nhặt 2 cổ vật (Thuyền thúng, Nón lá Bài thơ) rồi cập cảng trong 7 lượt","hint":"Dùng thêm 4 hướng chéo ĐB, ĐN, TN, TB trên La bàn để đi đường tắt!","skillTag":"G18_S2_8_DIRS","skillLabel":"Mở khóa la bàn 8 hướng (thêm ĐB, ĐN, TN, TB) vượt eo biển chéo","winRule":"Thu thập đủ 2 cổ vật và cập cảng trong tối đa 7 lượt","bonusRule":"Đạt 3 sao khi về cảng trong tối đa 5 lượt và giữ đủ 3 tim","seed":18018,"config":{"cols":7,"rows":5,"allowDiag":true,"start":[1,1],"port":[5,3],"artifacts":[{"x":6,"y":1,"kind":"thuyen_thung","name":"Thuyền thúng","region":"Lý Sơn"},{"x":4,"y":1,"kind":"non_la","name":"Nón lá Bài thơ","region":"Huế"}],"rocks":[[4,0],[6,0],[2,3],[3,0],[1,4]],"currents":[],"parTurns":4,"maxTurns":7,"solution":[[2,1],[2,4],[4,1],[5,1]]},"testScript":{"actions":[{"type":"click","x":1145,"y":298,"afterMs":140},{"type":"click","x":900,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1145,"y":298,"afterMs":140},{"type":"click","x":1200,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1049,"y":394,"afterMs":140},{"type":"click","x":900,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":981,"y":366,"afterMs":140},{"type":"click","x":900,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"waitUntilWin","timeoutMs":16000}]}},{"code":"G18_L19","num":19,"stage":2,"isSafeIntro":false,"origin":"new","title":"Cù Lao Chàm","goal":"Nhặt 2 cổ vật (Chùa Cầu, Đèn lồng Hội An) rồi cập cảng trong 8 lượt","hint":"Dùng thêm 4 hướng chéo ĐB, ĐN, TN, TB trên La bàn để đi đường tắt!","skillTag":"G18_S2_8_DIRS","skillLabel":"Mở khóa la bàn 8 hướng (thêm ĐB, ĐN, TN, TB) vượt eo biển chéo","winRule":"Thu thập đủ 2 cổ vật và cập cảng trong tối đa 8 lượt","bonusRule":"Đạt 3 sao khi về cảng trong tối đa 6 lượt và giữ đủ 3 tim","seed":18019,"config":{"cols":7,"rows":5,"allowDiag":true,"start":[1,0],"port":[6,3],"artifacts":[{"x":0,"y":4,"kind":"chua_cau","name":"Chùa Cầu","region":"Hội An"},{"x":2,"y":2,"kind":"den_long","name":"Đèn lồng Hội An","region":"Quảng Nam"}],"rocks":[[2,1],[2,3],[0,0],[5,2],[4,0],[0,1]],"currents":[],"parTurns":5,"maxTurns":8,"solution":[[4,3],[5,1],[1,2],[3,1],[2,3]]},"testScript":{"actions":[{"type":"click","x":1049,"y":394,"afterMs":140},{"type":"click","x":1100,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":981,"y":366,"afterMs":140},{"type":"click","x":900,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1117,"y":230,"afterMs":140},{"type":"click","x":1000,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1117,"y":366,"afterMs":140},{"type":"click","x":900,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1145,"y":298,"afterMs":140},{"type":"click","x":1100,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"waitUntilWin","timeoutMs":16000}]}},{"code":"G18_L20","num":20,"stage":2,"isSafeIntro":false,"origin":"new","title":"Phố Cổ Hội An","goal":"Nhặt 2 cổ vật (Trống đồng Đông Sơn, Đàn kìm Đờn ca) rồi cập cảng trong 7 lượt","hint":"Dùng thêm 4 hướng chéo ĐB, ĐN, TN, TB trên La bàn để đi đường tắt!","skillTag":"G18_S2_8_DIRS","skillLabel":"Mở khóa la bàn 8 hướng (thêm ĐB, ĐN, TN, TB) vượt eo biển chéo","winRule":"Thu thập đủ 2 cổ vật và cập cảng trong tối đa 7 lượt","bonusRule":"Đạt 3 sao khi về cảng trong tối đa 5 lượt và giữ đủ 3 tim","seed":18020,"config":{"cols":7,"rows":5,"allowDiag":true,"start":[1,0],"port":[5,0],"artifacts":[{"x":3,"y":2,"kind":"trong_dong","name":"Trống đồng Đông Sơn","region":"Bắc Bộ"},{"x":0,"y":0,"kind":"dan_kim","name":"Đàn kìm Đờn ca","region":"Nam Bộ"}],"rocks":[[3,3],[2,1],[5,2],[1,1]],"currents":[],"parTurns":4,"maxTurns":7,"solution":[[6,1],[2,3],[4,2],[1,2]]},"testScript":{"actions":[{"type":"click","x":953,"y":298,"afterMs":140},{"type":"click","x":900,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1145,"y":298,"afterMs":140},{"type":"click","x":1100,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1049,"y":394,"afterMs":140},{"type":"click","x":1000,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1117,"y":230,"afterMs":140},{"type":"click","x":1000,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"waitUntilWin","timeoutMs":16000}]}},{"code":"G18_L21","num":21,"stage":3,"isSafeIntro":false,"origin":"new","title":"Dòng Chảy Lý Sơn","goal":"Nhặt 2 cổ vật (Nón lá Bài thơ, Tháp Chăm cổ) rồi cập cảng trong 6 lượt","hint":"Dừng trên ô sóng hải lưu sẽ bị đẩy thêm 1 ô theo mũi tên dòng chảy!","skillTag":"G18_S3_CURRENTS","skillLabel":"Tính toán hướng và lực đẩy của dòng hải lưu cuối mỗi lượt","winRule":"Thu thập đủ 2 cổ vật và cập cảng trong tối đa 6 lượt","bonusRule":"Đạt 3 sao khi về cảng trong tối đa 5 lượt và giữ đủ 3 tim","seed":18021,"config":{"cols":8,"rows":5,"allowDiag":true,"start":[1,0],"port":[7,3],"artifacts":[{"x":0,"y":0,"kind":"non_la","name":"Nón lá Bài thơ","region":"Huế"},{"x":1,"y":1,"kind":"thap_cham","name":"Tháp Chăm cổ","region":"Ninh Thuận"}],"rocks":[[3,3],[4,1],[4,3],[6,3],[3,4]],"currents":[{"x":2,"y":0,"dx":-1,"dy":1},{"x":3,"y":2,"dx":0,"dy":-1}],"parTurns":4,"maxTurns":6,"solution":[[2,1],[7,1],[2,4],[3,3]]},"testScript":{"actions":[{"type":"click","x":1145,"y":298,"afterMs":140},{"type":"click","x":900,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":981,"y":230,"afterMs":140},{"type":"click","x":900,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1145,"y":298,"afterMs":140},{"type":"click","x":1200,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1117,"y":366,"afterMs":140},{"type":"click","x":1100,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"waitUntilWin","timeoutMs":16000}]}},{"code":"G18_L22","num":22,"stage":3,"isSafeIntro":false,"origin":"new","title":"Sa Huỳnh Sóng Vỗ","goal":"Nhặt 2 cổ vật (Đèn lồng Hội An, Cồng chiêng) rồi cập cảng trong 6 lượt","hint":"Dừng trên ô sóng hải lưu sẽ bị đẩy thêm 1 ô theo mũi tên dòng chảy!","skillTag":"G18_S3_CURRENTS","skillLabel":"Tính toán hướng và lực đẩy của dòng hải lưu cuối mỗi lượt","winRule":"Thu thập đủ 2 cổ vật và cập cảng trong tối đa 6 lượt","bonusRule":"Đạt 3 sao khi về cảng trong tối đa 5 lượt và giữ đủ 3 tim","seed":18022,"config":{"cols":8,"rows":5,"allowDiag":true,"start":[0,4],"port":[6,2],"artifacts":[{"x":5,"y":1,"kind":"den_long","name":"Đèn lồng Hội An","region":"Quảng Nam"},{"x":1,"y":4,"kind":"cong_chieng","name":"Cồng chiêng","region":"Tây Nguyên"}],"rocks":[[2,3],[0,0],[7,0],[3,3],[4,4],[4,0]],"currents":[{"x":6,"y":3,"dx":-1,"dy":-1},{"x":1,"y":1,"dx":1,"dy":0}],"parTurns":4,"maxTurns":6,"solution":[[2,1],[0,3],[2,3],[3,1]]},"testScript":{"actions":[{"type":"click","x":1145,"y":298,"afterMs":140},{"type":"click","x":900,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1049,"y":202,"afterMs":140},{"type":"click","x":1100,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1145,"y":298,"afterMs":140},{"type":"click","x":1100,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1117,"y":366,"afterMs":140},{"type":"click","x":900,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"waitUntilWin","timeoutMs":16000}]}},{"code":"G18_L23","num":23,"stage":3,"isSafeIntro":false,"origin":"new","title":"Vịnh Quy Nhơn","goal":"Nhặt 2 cổ vật (Đàn kìm Đờn ca, Ngọc trai Phú Quốc) rồi cập cảng trong 6 lượt","hint":"Dừng trên ô sóng hải lưu sẽ bị đẩy thêm 1 ô theo mũi tên dòng chảy!","skillTag":"G18_S3_CURRENTS","skillLabel":"Tính toán hướng và lực đẩy của dòng hải lưu cuối mỗi lượt","winRule":"Thu thập đủ 2 cổ vật và cập cảng trong tối đa 6 lượt","bonusRule":"Đạt 3 sao khi về cảng trong tối đa 5 lượt và giữ đủ 3 tim","seed":18023,"config":{"cols":8,"rows":5,"allowDiag":true,"start":[0,3],"port":[6,0],"artifacts":[{"x":1,"y":4,"kind":"dan_kim","name":"Đàn kìm Đờn ca","region":"Nam Bộ"},{"x":3,"y":4,"kind":"ngoc_trai","name":"Ngọc trai Phú Quốc","region":"Kiên Giang"}],"rocks":[[2,0],[5,2],[4,0],[1,3],[4,4],[4,1],[7,3]],"currents":[{"x":5,"y":1,"dx":1,"dy":-1},{"x":5,"y":3,"dx":0,"dy":-1}],"parTurns":4,"maxTurns":6,"solution":[[3,1],[2,2],[0,1],[1,2]]},"testScript":{"actions":[{"type":"click","x":1117,"y":366,"afterMs":140},{"type":"click","x":900,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1145,"y":298,"afterMs":140},{"type":"click","x":1000,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1049,"y":202,"afterMs":140},{"type":"click","x":900,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1117,"y":230,"afterMs":140},{"type":"click","x":1000,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"waitUntilWin","timeoutMs":16000}]}},{"code":"G18_L24","num":24,"stage":3,"isSafeIntro":false,"origin":"new","title":"Gành Đá Đĩa","goal":"Nhặt 2 cổ vật (Tháp Chăm cổ, Sen hồng Đồng Tháp) rồi cập cảng trong 6 lượt","hint":"Dừng trên ô sóng hải lưu sẽ bị đẩy thêm 1 ô theo mũi tên dòng chảy!","skillTag":"G18_S3_CURRENTS","skillLabel":"Tính toán hướng và lực đẩy của dòng hải lưu cuối mỗi lượt","winRule":"Thu thập đủ 2 cổ vật và cập cảng trong tối đa 6 lượt","bonusRule":"Đạt 3 sao khi về cảng trong tối đa 5 lượt và giữ đủ 3 tim","seed":18024,"config":{"cols":8,"rows":5,"allowDiag":true,"start":[1,3],"port":[7,4],"artifacts":[{"x":2,"y":4,"kind":"thap_cham","name":"Tháp Chăm cổ","region":"Ninh Thuận"},{"x":5,"y":3,"kind":"sen_hong","name":"Sen hồng Đồng Tháp","region":"Đồng Tháp"}],"rocks":[[3,0],[4,0],[7,2],[6,1],[7,0]],"currents":[{"x":2,"y":3,"dx":-1,"dy":1},{"x":2,"y":1,"dx":1,"dy":1}],"parTurns":4,"maxTurns":6,"solution":[[2,1],[2,4],[0,2],[3,2]]},"testScript":{"actions":[{"type":"click","x":1145,"y":298,"afterMs":140},{"type":"click","x":900,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1145,"y":298,"afterMs":140},{"type":"click","x":1200,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1049,"y":202,"afterMs":140},{"type":"click","x":1000,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1117,"y":366,"afterMs":140},{"type":"click","x":1000,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"waitUntilWin","timeoutMs":16000}]}},{"code":"G18_L25","num":25,"stage":3,"isSafeIntro":false,"origin":"new","title":"Đầm Ô Loan","goal":"Nhặt 2 cổ vật (Cồng chiêng, Thuyền thúng) rồi cập cảng trong 7 lượt","hint":"Dừng trên ô sóng hải lưu sẽ bị đẩy thêm 1 ô theo mũi tên dòng chảy!","skillTag":"G18_S3_CURRENTS","skillLabel":"Tính toán hướng và lực đẩy của dòng hải lưu cuối mỗi lượt","winRule":"Thu thập đủ 2 cổ vật và cập cảng trong tối đa 7 lượt","bonusRule":"Đạt 3 sao khi về cảng trong tối đa 6 lượt và giữ đủ 3 tim","seed":18025,"config":{"cols":8,"rows":5,"allowDiag":true,"start":[0,3],"port":[6,3],"artifacts":[{"x":5,"y":2,"kind":"cong_chieng","name":"Cồng chiêng","region":"Tây Nguyên"},{"x":1,"y":0,"kind":"thuyen_thung","name":"Thuyền thúng","region":"Lý Sơn"}],"rocks":[[5,1],[2,4],[4,0],[2,1],[7,1],[6,0]],"currents":[{"x":3,"y":0,"dx":-1,"dy":1}],"parTurns":5,"maxTurns":7,"solution":[[0,2],[1,1],[4,2],[2,4],[3,1]]},"testScript":{"actions":[{"type":"click","x":1049,"y":202,"afterMs":140},{"type":"click","x":1000,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1117,"y":230,"afterMs":140},{"type":"click","x":900,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1049,"y":394,"afterMs":140},{"type":"click","x":1000,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1145,"y":298,"afterMs":140},{"type":"click","x":1200,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1117,"y":366,"afterMs":140},{"type":"click","x":900,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"waitUntilWin","timeoutMs":16000}]}},{"code":"G18_L26","num":26,"stage":3,"isSafeIntro":false,"origin":"new","title":"Vịnh Xuân Đài","goal":"Nhặt 3 cổ vật (Ngọc trai Phú Quốc, Chùa Cầu, Đèn lồng Hội An) rồi cập cảng trong 7 lượt","hint":"Dừng trên ô sóng hải lưu sẽ bị đẩy thêm 1 ô theo mũi tên dòng chảy!","skillTag":"G18_S3_CURRENTS","skillLabel":"Tính toán hướng và lực đẩy của dòng hải lưu cuối mỗi lượt","winRule":"Thu thập đủ 3 cổ vật và cập cảng trong tối đa 7 lượt","bonusRule":"Đạt 3 sao khi về cảng trong tối đa 6 lượt và giữ đủ 3 tim","seed":18026,"config":{"cols":8,"rows":5,"allowDiag":true,"start":[0,2],"port":[6,0],"artifacts":[{"x":3,"y":2,"kind":"ngoc_trai","name":"Ngọc trai Phú Quốc","region":"Kiên Giang"},{"x":5,"y":1,"kind":"chua_cau","name":"Chùa Cầu","region":"Hội An"},{"x":0,"y":3,"kind":"den_long","name":"Đèn lồng Hội An","region":"Quảng Nam"}],"rocks":[[2,4],[7,4],[1,3],[2,0],[6,3],[1,2],[6,1]],"currents":[{"x":3,"y":3,"dx":1,"dy":0},{"x":4,"y":0,"dx":-1,"dy":1},{"x":3,"y":1,"dx":0,"dy":1}],"parTurns":5,"maxTurns":7,"solution":[[4,1],[0,2],[2,3],[2,1],[1,2]]},"testScript":{"actions":[{"type":"click","x":1049,"y":394,"afterMs":140},{"type":"click","x":900,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1049,"y":202,"afterMs":140},{"type":"click","x":1000,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1145,"y":298,"afterMs":140},{"type":"click","x":1100,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1145,"y":298,"afterMs":140},{"type":"click","x":900,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1117,"y":230,"afterMs":140},{"type":"click","x":1000,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"waitUntilWin","timeoutMs":16000}]}},{"code":"G18_L27","num":27,"stage":3,"isSafeIntro":false,"origin":"new","title":"Mũi Điện Đón Nắng","goal":"Nhặt 3 cổ vật (Sen hồng Đồng Tháp, Trống đồng Đông Sơn, Đàn kìm Đờn ca) rồi cập cảng trong 6 lượt","hint":"Dừng trên ô sóng hải lưu sẽ bị đẩy thêm 1 ô theo mũi tên dòng chảy!","skillTag":"G18_S3_CURRENTS","skillLabel":"Tính toán hướng và lực đẩy của dòng hải lưu cuối mỗi lượt","winRule":"Thu thập đủ 3 cổ vật và cập cảng trong tối đa 6 lượt","bonusRule":"Đạt 3 sao khi về cảng trong tối đa 5 lượt và giữ đủ 3 tim","seed":18027,"config":{"cols":8,"rows":5,"allowDiag":true,"start":[0,3],"port":[7,4],"artifacts":[{"x":1,"y":1,"kind":"sen_hong","name":"Sen hồng Đồng Tháp","region":"Đồng Tháp"},{"x":1,"y":0,"kind":"trong_dong","name":"Trống đồng Đông Sơn","region":"Bắc Bộ"},{"x":1,"y":3,"kind":"dan_kim","name":"Đàn kìm Đờn ca","region":"Nam Bộ"}],"rocks":[[5,4],[0,1],[3,2],[4,3],[7,1]],"currents":[{"x":5,"y":0,"dx":-1,"dy":1},{"x":6,"y":3,"dx":1,"dy":1}],"parTurns":4,"maxTurns":6,"solution":[[2,1],[0,3],[2,2],[3,3]]},"testScript":{"actions":[{"type":"click","x":1145,"y":298,"afterMs":140},{"type":"click","x":900,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1049,"y":202,"afterMs":140},{"type":"click","x":1100,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1145,"y":298,"afterMs":140},{"type":"click","x":1000,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1117,"y":366,"afterMs":140},{"type":"click","x":1100,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"waitUntilWin","timeoutMs":16000}]}},{"code":"G18_L28","num":28,"stage":3,"isSafeIntro":false,"origin":"new","title":"Vịnh Vân Phong","goal":"Nhặt 3 cổ vật (Thuyền thúng, Nón lá Bài thơ, Tháp Chăm cổ) rồi cập cảng trong 8 lượt","hint":"Dừng trên ô sóng hải lưu sẽ bị đẩy thêm 1 ô theo mũi tên dòng chảy!","skillTag":"G18_S3_CURRENTS","skillLabel":"Tính toán hướng và lực đẩy của dòng hải lưu cuối mỗi lượt","winRule":"Thu thập đủ 3 cổ vật và cập cảng trong tối đa 8 lượt","bonusRule":"Đạt 3 sao khi về cảng trong tối đa 7 lượt và giữ đủ 3 tim","seed":18028,"config":{"cols":8,"rows":5,"allowDiag":true,"start":[1,1],"port":[6,1],"artifacts":[{"x":4,"y":1,"kind":"thuyen_thung","name":"Thuyền thúng","region":"Lý Sơn"},{"x":2,"y":0,"kind":"non_la","name":"Nón lá Bài thơ","region":"Huế"},{"x":7,"y":2,"kind":"thap_cham","name":"Tháp Chăm cổ","region":"Ninh Thuận"}],"rocks":[[3,0],[3,1],[2,1],[2,3],[6,4],[1,3]],"currents":[{"x":1,"y":2,"dx":1,"dy":1},{"x":2,"y":4,"dx":1,"dy":-1},{"x":5,"y":0,"dx":1,"dy":1}],"parTurns":6,"maxTurns":8,"solution":[[1,1],[5,2],[2,3],[1,2],[3,1],[7,1]]},"testScript":{"actions":[{"type":"click","x":1117,"y":230,"afterMs":140},{"type":"click","x":900,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":981,"y":366,"afterMs":140},{"type":"click","x":1000,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1145,"y":298,"afterMs":140},{"type":"click","x":1100,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1117,"y":230,"afterMs":140},{"type":"click","x":1000,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1117,"y":366,"afterMs":140},{"type":"click","x":900,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":981,"y":230,"afterMs":140},{"type":"click","x":900,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"waitUntilWin","timeoutMs":16000}]}},{"code":"G18_L29","num":29,"stage":3,"isSafeIntro":false,"origin":"new","title":"Hòn Mun San Hô","goal":"Nhặt 3 cổ vật (Chùa Cầu, Đèn lồng Hội An, Cồng chiêng) rồi cập cảng trong 8 lượt","hint":"Dừng trên ô sóng hải lưu sẽ bị đẩy thêm 1 ô theo mũi tên dòng chảy!","skillTag":"G18_S3_CURRENTS","skillLabel":"Tính toán hướng và lực đẩy của dòng hải lưu cuối mỗi lượt","winRule":"Thu thập đủ 3 cổ vật và cập cảng trong tối đa 8 lượt","bonusRule":"Đạt 3 sao khi về cảng trong tối đa 7 lượt và giữ đủ 3 tim","seed":18029,"config":{"cols":8,"rows":5,"allowDiag":true,"start":[1,1],"port":[7,1],"artifacts":[{"x":3,"y":3,"kind":"chua_cau","name":"Chùa Cầu","region":"Hội An"},{"x":1,"y":4,"kind":"den_long","name":"Đèn lồng Hội An","region":"Quảng Nam"},{"x":6,"y":4,"kind":"cong_chieng","name":"Cồng chiêng","region":"Tây Nguyên"}],"rocks":[[5,4],[1,2],[2,2],[4,4],[0,1],[2,0],[7,3]],"currents":[{"x":3,"y":4,"dx":1,"dy":-1},{"x":6,"y":2,"dx":1,"dy":-1}],"parTurns":6,"maxTurns":8,"solution":[[2,3],[5,3],[0,1],[2,4],[3,1],[0,2]]},"testScript":{"actions":[{"type":"click","x":1145,"y":298,"afterMs":140},{"type":"click","x":1100,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":981,"y":366,"afterMs":140},{"type":"click","x":1100,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1049,"y":202,"afterMs":140},{"type":"click","x":900,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1145,"y":298,"afterMs":140},{"type":"click","x":1200,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1117,"y":366,"afterMs":140},{"type":"click","x":900,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1049,"y":202,"afterMs":140},{"type":"click","x":1000,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"waitUntilWin","timeoutMs":16000}]}},{"code":"G18_L30","num":30,"stage":3,"isSafeIntro":false,"origin":"new","title":"Vịnh Cam Ranh","goal":"Nhặt 3 cổ vật (Trống đồng Đông Sơn, Đàn kìm Đờn ca, Ngọc trai Phú Quốc) rồi cập cảng trong 8 lượt","hint":"Dừng trên ô sóng hải lưu sẽ bị đẩy thêm 1 ô theo mũi tên dòng chảy!","skillTag":"G18_S3_CURRENTS","skillLabel":"Tính toán hướng và lực đẩy của dòng hải lưu cuối mỗi lượt","winRule":"Thu thập đủ 3 cổ vật và cập cảng trong tối đa 8 lượt","bonusRule":"Đạt 3 sao khi về cảng trong tối đa 7 lượt và giữ đủ 3 tim","seed":18030,"config":{"cols":8,"rows":5,"allowDiag":true,"start":[1,1],"port":[6,0],"artifacts":[{"x":4,"y":1,"kind":"trong_dong","name":"Trống đồng Đông Sơn","region":"Bắc Bộ"},{"x":5,"y":4,"kind":"dan_kim","name":"Đàn kìm Đờn ca","region":"Nam Bộ"},{"x":0,"y":1,"kind":"ngoc_trai","name":"Ngọc trai Phú Quốc","region":"Kiên Giang"}],"rocks":[[7,1],[6,3],[4,4],[2,3],[4,3]],"currents":[{"x":3,"y":4,"dx":1,"dy":0},{"x":5,"y":3,"dx":-1,"dy":-1},{"x":3,"y":1,"dx":-1,"dy":-1}],"parTurns":6,"maxTurns":8,"solution":[[6,1],[2,1],[2,4],[4,3],[0,1],[1,2]]},"testScript":{"actions":[{"type":"click","x":953,"y":298,"afterMs":140},{"type":"click","x":900,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1145,"y":298,"afterMs":140},{"type":"click","x":900,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1145,"y":298,"afterMs":140},{"type":"click","x":1200,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1049,"y":394,"afterMs":140},{"type":"click","x":1100,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1049,"y":202,"afterMs":140},{"type":"click","x":900,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1117,"y":230,"afterMs":140},{"type":"click","x":1000,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"waitUntilWin","timeoutMs":16000}]}},{"code":"G18_L31","num":31,"stage":4,"isSafeIntro":false,"origin":"new","title":"Mũi Né Gió Lộng","goal":"Nhặt 3 cổ vật (Nón lá Bài thơ, Tháp Chăm cổ, Sen hồng Đồng Tháp) rồi cập cảng trong 8 lượt","hint":"Quan sát kỹ mũi tên hải lưu để mượn lực đẩy hoặc né đá ngầm!","skillTag":"G18_S4_MULTI_CURRENTS","skillLabel":"Hoạch định lộ trình thu thập 3 cổ vật qua nhiều dòng hải lưu","winRule":"Thu thập đủ 3 cổ vật và cập cảng trong tối đa 8 lượt","bonusRule":"Đạt 3 sao khi về cảng trong tối đa 7 lượt và giữ đủ 3 tim","seed":18031,"config":{"cols":8,"rows":6,"allowDiag":true,"start":[1,0],"port":[7,3],"artifacts":[{"x":6,"y":5,"kind":"non_la","name":"Nón lá Bài thơ","region":"Huế"},{"x":7,"y":5,"kind":"thap_cham","name":"Tháp Chăm cổ","region":"Ninh Thuận"},{"x":0,"y":1,"kind":"sen_hong","name":"Sen hồng Đồng Tháp","region":"Đồng Tháp"}],"rocks":[[4,0],[1,2],[5,3],[7,2],[7,4],[0,0]],"currents":[{"x":3,"y":3,"dx":-1,"dy":-1},{"x":1,"y":4,"dx":-1,"dy":0},{"x":5,"y":5,"dx":-1,"dy":0}],"parTurns":6,"maxTurns":8,"solution":[[5,1],[2,1],[3,4],[2,3],[7,1],[1,1]]},"testScript":{"actions":[{"type":"click","x":981,"y":366,"afterMs":140},{"type":"click","x":900,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1145,"y":298,"afterMs":140},{"type":"click","x":900,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1117,"y":366,"afterMs":140},{"type":"click","x":1200,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1145,"y":298,"afterMs":140},{"type":"click","x":1100,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":981,"y":230,"afterMs":140},{"type":"click","x":900,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1117,"y":230,"afterMs":140},{"type":"click","x":900,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"waitUntilWin","timeoutMs":16000}]}},{"code":"G18_L32","num":32,"stage":4,"isSafeIntro":false,"origin":"new","title":"Đảo Phú Quý","goal":"Nhặt 3 cổ vật (Đèn lồng Hội An, Cồng chiêng, Thuyền thúng) rồi cập cảng trong 7 lượt","hint":"Quan sát kỹ mũi tên hải lưu để mượn lực đẩy hoặc né đá ngầm!","skillTag":"G18_S4_MULTI_CURRENTS","skillLabel":"Hoạch định lộ trình thu thập 3 cổ vật qua nhiều dòng hải lưu","winRule":"Thu thập đủ 3 cổ vật và cập cảng trong tối đa 7 lượt","bonusRule":"Đạt 3 sao khi về cảng trong tối đa 6 lượt và giữ đủ 3 tim","seed":18032,"config":{"cols":8,"rows":6,"allowDiag":true,"start":[0,3],"port":[6,1],"artifacts":[{"x":4,"y":4,"kind":"den_long","name":"Đèn lồng Hội An","region":"Quảng Nam"},{"x":0,"y":0,"kind":"cong_chieng","name":"Cồng chiêng","region":"Tây Nguyên"},{"x":3,"y":5,"kind":"thuyen_thung","name":"Thuyền thúng","region":"Lý Sơn"}],"rocks":[[7,5],[4,1],[6,0],[3,3],[7,4],[2,3],[0,4]],"currents":[{"x":6,"y":2,"dx":-1,"dy":-1},{"x":1,"y":4,"dx":1,"dy":-1},{"x":4,"y":2,"dx":1,"dy":1},{"x":3,"y":0,"dx":0,"dy":1}],"parTurns":5,"maxTurns":7,"solution":[[0,3],[4,2],[3,3],[1,3],[2,1]]},"testScript":{"actions":[{"type":"click","x":1049,"y":202,"afterMs":140},{"type":"click","x":1100,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1049,"y":394,"afterMs":140},{"type":"click","x":1000,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1117,"y":366,"afterMs":140},{"type":"click","x":1100,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1117,"y":230,"afterMs":140},{"type":"click","x":1100,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1145,"y":298,"afterMs":140},{"type":"click","x":900,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"waitUntilWin","timeoutMs":16000}]}},{"code":"G18_L33","num":33,"stage":4,"isSafeIntro":false,"origin":"new","title":"Bãi Sau Vũng Tàu","goal":"Nhặt 3 cổ vật (Đàn kìm Đờn ca, Ngọc trai Phú Quốc, Chùa Cầu) rồi cập cảng trong 8 lượt","hint":"Quan sát kỹ mũi tên hải lưu để mượn lực đẩy hoặc né đá ngầm!","skillTag":"G18_S4_MULTI_CURRENTS","skillLabel":"Hoạch định lộ trình thu thập 3 cổ vật qua nhiều dòng hải lưu","winRule":"Thu thập đủ 3 cổ vật và cập cảng trong tối đa 8 lượt","bonusRule":"Đạt 3 sao khi về cảng trong tối đa 7 lượt và giữ đủ 3 tim","seed":18033,"config":{"cols":8,"rows":6,"allowDiag":true,"start":[1,3],"port":[7,0],"artifacts":[{"x":3,"y":1,"kind":"dan_kim","name":"Đàn kìm Đờn ca","region":"Nam Bộ"},{"x":1,"y":0,"kind":"ngoc_trai","name":"Ngọc trai Phú Quốc","region":"Kiên Giang"},{"x":0,"y":1,"kind":"chua_cau","name":"Chùa Cầu","region":"Hội An"}],"rocks":[[3,0],[0,2],[3,4],[4,5],[6,3],[1,2],[4,3],[6,2]],"currents":[{"x":2,"y":0,"dx":1,"dy":1},{"x":2,"y":1,"dx":1,"dy":1},{"x":5,"y":3,"dx":-1,"dy":0}],"parTurns":6,"maxTurns":8,"solution":[[1,2],[6,3],[0,1],[2,2],[1,1],[2,3]]},"testScript":{"actions":[{"type":"click","x":1117,"y":230,"afterMs":140},{"type":"click","x":1000,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":953,"y":298,"afterMs":140},{"type":"click","x":1100,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1049,"y":202,"afterMs":140},{"type":"click","x":900,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1145,"y":298,"afterMs":140},{"type":"click","x":1000,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1117,"y":230,"afterMs":140},{"type":"click","x":900,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1145,"y":298,"afterMs":140},{"type":"click","x":1100,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"waitUntilWin","timeoutMs":16000}]}},{"code":"G18_L34","num":34,"stage":4,"isSafeIntro":false,"origin":"new","title":"Rừng Đước Cần Giờ","goal":"Nhặt 3 cổ vật (Tháp Chăm cổ, Sen hồng Đồng Tháp, Trống đồng Đông Sơn) rồi cập cảng trong 8 lượt","hint":"Quan sát kỹ mũi tên hải lưu để mượn lực đẩy hoặc né đá ngầm!","skillTag":"G18_S4_MULTI_CURRENTS","skillLabel":"Hoạch định lộ trình thu thập 3 cổ vật qua nhiều dòng hải lưu","winRule":"Thu thập đủ 3 cổ vật và cập cảng trong tối đa 8 lượt","bonusRule":"Đạt 3 sao khi về cảng trong tối đa 7 lượt và giữ đủ 3 tim","seed":18034,"config":{"cols":8,"rows":6,"allowDiag":true,"start":[1,2],"port":[7,0],"artifacts":[{"x":7,"y":3,"kind":"thap_cham","name":"Tháp Chăm cổ","region":"Ninh Thuận"},{"x":0,"y":4,"kind":"sen_hong","name":"Sen hồng Đồng Tháp","region":"Đồng Tháp"},{"x":2,"y":3,"kind":"trong_dong","name":"Trống đồng Đông Sơn","region":"Bắc Bộ"}],"rocks":[[1,0],[4,3],[7,5],[2,0],[6,0],[5,5],[5,4],[1,4],[2,1]],"currents":[{"x":4,"y":2,"dx":0,"dy":1},{"x":5,"y":1,"dx":-1,"dy":-1},{"x":1,"y":3,"dx":1,"dy":0},{"x":5,"y":3,"dx":0,"dy":1}],"parTurns":6,"maxTurns":8,"solution":[[2,1],[5,2],[1,1],[1,2],[3,3],[0,4]]},"testScript":{"actions":[{"type":"click","x":1145,"y":298,"afterMs":140},{"type":"click","x":900,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":981,"y":366,"afterMs":140},{"type":"click","x":1000,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1117,"y":230,"afterMs":140},{"type":"click","x":900,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1117,"y":230,"afterMs":140},{"type":"click","x":1000,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1117,"y":366,"afterMs":140},{"type":"click","x":1100,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1049,"y":202,"afterMs":140},{"type":"click","x":1200,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"waitUntilWin","timeoutMs":16000}]}},{"code":"G18_L35","num":35,"stage":4,"isSafeIntro":false,"origin":"new","title":"Côn Đảo Huyền Thoại","goal":"Nhặt 3 cổ vật (Cồng chiêng, Thuyền thúng, Nón lá Bài thơ) rồi cập cảng trong 8 lượt","hint":"Quan sát kỹ mũi tên hải lưu để mượn lực đẩy hoặc né đá ngầm!","skillTag":"G18_S4_MULTI_CURRENTS","skillLabel":"Hoạch định lộ trình thu thập 3 cổ vật qua nhiều dòng hải lưu","winRule":"Thu thập đủ 3 cổ vật và cập cảng trong tối đa 8 lượt","bonusRule":"Đạt 3 sao khi về cảng trong tối đa 7 lượt và giữ đủ 3 tim","seed":18035,"config":{"cols":8,"rows":6,"allowDiag":true,"start":[1,3],"port":[7,2],"artifacts":[{"x":3,"y":4,"kind":"cong_chieng","name":"Cồng chiêng","region":"Tây Nguyên"},{"x":1,"y":1,"kind":"thuyen_thung","name":"Thuyền thúng","region":"Lý Sơn"},{"x":5,"y":1,"kind":"non_la","name":"Nón lá Bài thơ","region":"Huế"}],"rocks":[[6,3],[2,1],[6,0],[5,4],[4,0],[7,3]],"currents":[{"x":4,"y":3,"dx":-1,"dy":-1},{"x":4,"y":1,"dx":-1,"dy":-1},{"x":2,"y":0,"dx":1,"dy":1}],"parTurns":6,"maxTurns":8,"solution":[[0,2],[1,1],[2,3],[5,3],[0,2],[2,4]]},"testScript":{"actions":[{"type":"click","x":1049,"y":202,"afterMs":140},{"type":"click","x":1000,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1117,"y":230,"afterMs":140},{"type":"click","x":900,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1145,"y":298,"afterMs":140},{"type":"click","x":1100,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":981,"y":366,"afterMs":140},{"type":"click","x":1100,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1049,"y":202,"afterMs":140},{"type":"click","x":1000,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1145,"y":298,"afterMs":140},{"type":"click","x":1200,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"waitUntilWin","timeoutMs":16000}]}},{"code":"G18_L36","num":36,"stage":4,"isSafeIntro":false,"origin":"new","title":"Cửa Đại Bến Tre","goal":"Nhặt 3 cổ vật (Ngọc trai Phú Quốc, Chùa Cầu, Đèn lồng Hội An) rồi cập cảng trong 9 lượt","hint":"Quan sát kỹ mũi tên hải lưu để mượn lực đẩy hoặc né đá ngầm!","skillTag":"G18_S4_MULTI_CURRENTS","skillLabel":"Hoạch định lộ trình thu thập 3 cổ vật qua nhiều dòng hải lưu","winRule":"Thu thập đủ 3 cổ vật và cập cảng trong tối đa 9 lượt","bonusRule":"Đạt 3 sao khi về cảng trong tối đa 8 lượt và giữ đủ 3 tim","seed":18036,"config":{"cols":8,"rows":6,"allowDiag":true,"start":[0,3],"port":[6,5],"artifacts":[{"x":0,"y":1,"kind":"ngoc_trai","name":"Ngọc trai Phú Quốc","region":"Kiên Giang"},{"x":4,"y":0,"kind":"chua_cau","name":"Chùa Cầu","region":"Hội An"},{"x":5,"y":3,"kind":"den_long","name":"Đèn lồng Hội An","region":"Quảng Nam"}],"rocks":[[2,1],[7,4],[2,2],[4,4],[6,4],[0,2],[7,0]],"currents":[{"x":1,"y":0,"dx":1,"dy":1},{"x":5,"y":4,"dx":-1,"dy":0},{"x":2,"y":4,"dx":1,"dy":1},{"x":1,"y":4,"dx":0,"dy":-1}],"parTurns":7,"maxTurns":9,"solution":[[1,1],[7,1],[0,1],[2,4],[3,1],[4,4],[2,1]]},"testScript":{"actions":[{"type":"click","x":1117,"y":230,"afterMs":140},{"type":"click","x":900,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":981,"y":230,"afterMs":140},{"type":"click","x":900,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1049,"y":202,"afterMs":140},{"type":"click","x":900,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1145,"y":298,"afterMs":140},{"type":"click","x":1200,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1117,"y":366,"afterMs":140},{"type":"click","x":900,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1049,"y":394,"afterMs":140},{"type":"click","x":1200,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1145,"y":298,"afterMs":140},{"type":"click","x":900,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"waitUntilWin","timeoutMs":16000}]}},{"code":"G18_L37","num":37,"stage":4,"isSafeIntro":false,"origin":"new","title":"Chợ Nổi Cần Thơ","goal":"Nhặt 3 cổ vật (Sen hồng Đồng Tháp, Trống đồng Đông Sơn, Đàn kìm Đờn ca) rồi cập cảng trong 7 lượt","hint":"Quan sát kỹ mũi tên hải lưu để mượn lực đẩy hoặc né đá ngầm!","skillTag":"G18_S4_MULTI_CURRENTS","skillLabel":"Hoạch định lộ trình thu thập 3 cổ vật qua nhiều dòng hải lưu","winRule":"Thu thập đủ 3 cổ vật và cập cảng trong tối đa 7 lượt","bonusRule":"Đạt 3 sao khi về cảng trong tối đa 6 lượt và giữ đủ 3 tim","seed":18037,"config":{"cols":8,"rows":6,"allowDiag":true,"start":[1,5],"port":[7,2],"artifacts":[{"x":6,"y":2,"kind":"sen_hong","name":"Sen hồng Đồng Tháp","region":"Đồng Tháp"},{"x":5,"y":3,"kind":"trong_dong","name":"Trống đồng Đông Sơn","region":"Bắc Bộ"},{"x":6,"y":3,"kind":"dan_kim","name":"Đàn kìm Đờn ca","region":"Nam Bộ"}],"rocks":[[3,3],[4,3],[1,1],[3,2],[7,1],[1,2],[2,5],[1,3]],"currents":[{"x":1,"y":0,"dx":1,"dy":1},{"x":4,"y":1,"dx":0,"dy":-1},{"x":4,"y":4,"dx":1,"dy":-1}],"parTurns":5,"maxTurns":7,"solution":[[0,1],[2,3],[1,1],[4,1],[1,1]]},"testScript":{"actions":[{"type":"click","x":1049,"y":202,"afterMs":140},{"type":"click","x":900,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1145,"y":298,"afterMs":140},{"type":"click","x":1100,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1117,"y":230,"afterMs":140},{"type":"click","x":900,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1049,"y":394,"afterMs":140},{"type":"click","x":900,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1117,"y":230,"afterMs":140},{"type":"click","x":900,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"waitUntilWin","timeoutMs":16000}]}},{"code":"G18_L38","num":38,"stage":4,"isSafeIntro":false,"origin":"new","title":"Mũi Cà Mau","goal":"Nhặt 3 cổ vật (Thuyền thúng, Nón lá Bài thơ, Tháp Chăm cổ) rồi cập cảng trong 8 lượt","hint":"Quan sát kỹ mũi tên hải lưu để mượn lực đẩy hoặc né đá ngầm!","skillTag":"G18_S4_MULTI_CURRENTS","skillLabel":"Hoạch định lộ trình thu thập 3 cổ vật qua nhiều dòng hải lưu","winRule":"Thu thập đủ 3 cổ vật và cập cảng trong tối đa 8 lượt","bonusRule":"Đạt 3 sao khi về cảng trong tối đa 7 lượt và giữ đủ 3 tim","seed":18038,"config":{"cols":8,"rows":6,"allowDiag":true,"start":[1,3],"port":[7,5],"artifacts":[{"x":5,"y":3,"kind":"thuyen_thung","name":"Thuyền thúng","region":"Lý Sơn"},{"x":6,"y":1,"kind":"non_la","name":"Nón lá Bài thơ","region":"Huế"},{"x":5,"y":4,"kind":"thap_cham","name":"Tháp Chăm cổ","region":"Ninh Thuận"}],"rocks":[[3,2],[5,5],[3,3],[2,2],[7,2],[0,3],[4,2],[6,5],[5,2]],"currents":[{"x":1,"y":4,"dx":-1,"dy":-1},{"x":6,"y":3,"dx":0,"dy":-1},{"x":6,"y":4,"dx":1,"dy":-1},{"x":1,"y":2,"dx":-1,"dy":1}],"parTurns":6,"maxTurns":8,"solution":[[0,2],[2,2],[2,4],[5,3],[2,2],[4,2]]},"testScript":{"actions":[{"type":"click","x":1049,"y":202,"afterMs":140},{"type":"click","x":1000,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1145,"y":298,"afterMs":140},{"type":"click","x":1000,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1145,"y":298,"afterMs":140},{"type":"click","x":1200,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":981,"y":366,"afterMs":140},{"type":"click","x":1100,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1145,"y":298,"afterMs":140},{"type":"click","x":1000,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1049,"y":394,"afterMs":140},{"type":"click","x":1000,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"waitUntilWin","timeoutMs":16000}]}},{"code":"G18_L39","num":39,"stage":4,"isSafeIntro":false,"origin":"new","title":"Đảo Nam Du","goal":"Nhặt 3 cổ vật (Chùa Cầu, Đèn lồng Hội An, Cồng chiêng) rồi cập cảng trong 7 lượt","hint":"Quan sát kỹ mũi tên hải lưu để mượn lực đẩy hoặc né đá ngầm!","skillTag":"G18_S4_MULTI_CURRENTS","skillLabel":"Hoạch định lộ trình thu thập 3 cổ vật qua nhiều dòng hải lưu","winRule":"Thu thập đủ 3 cổ vật và cập cảng trong tối đa 7 lượt","bonusRule":"Đạt 3 sao khi về cảng trong tối đa 6 lượt và giữ đủ 3 tim","seed":18039,"config":{"cols":8,"rows":6,"allowDiag":true,"start":[1,1],"port":[7,2],"artifacts":[{"x":5,"y":5,"kind":"chua_cau","name":"Chùa Cầu","region":"Hội An"},{"x":7,"y":4,"kind":"den_long","name":"Đèn lồng Hội An","region":"Quảng Nam"},{"x":0,"y":3,"kind":"cong_chieng","name":"Cồng chiêng","region":"Tây Nguyên"}],"rocks":[[3,0],[0,5],[4,3],[5,3],[2,3],[1,3]],"currents":[{"x":2,"y":5,"dx":1,"dy":0},{"x":2,"y":0,"dx":1,"dy":1},{"x":4,"y":0,"dx":-1,"dy":0}],"parTurns":5,"maxTurns":7,"solution":[[2,1],[5,2],[3,2],[2,4],[0,3]]},"testScript":{"actions":[{"type":"click","x":1145,"y":298,"afterMs":140},{"type":"click","x":900,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":981,"y":366,"afterMs":140},{"type":"click","x":1000,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1117,"y":366,"afterMs":140},{"type":"click","x":1000,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1145,"y":298,"afterMs":140},{"type":"click","x":1200,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1049,"y":202,"afterMs":140},{"type":"click","x":1100,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"waitUntilWin","timeoutMs":16000}]}},{"code":"G18_L40","num":40,"stage":4,"isSafeIntro":false,"origin":"new","title":"Quần Đảo Thổ Chu","goal":"Nhặt 3 cổ vật (Trống đồng Đông Sơn, Đàn kìm Đờn ca, Ngọc trai Phú Quốc) rồi cập cảng trong 7 lượt","hint":"Quan sát kỹ mũi tên hải lưu để mượn lực đẩy hoặc né đá ngầm!","skillTag":"G18_S4_MULTI_CURRENTS","skillLabel":"Hoạch định lộ trình thu thập 3 cổ vật qua nhiều dòng hải lưu","winRule":"Thu thập đủ 3 cổ vật và cập cảng trong tối đa 7 lượt","bonusRule":"Đạt 3 sao khi về cảng trong tối đa 6 lượt và giữ đủ 3 tim","seed":18040,"config":{"cols":8,"rows":6,"allowDiag":true,"start":[1,2],"port":[7,0],"artifacts":[{"x":4,"y":1,"kind":"trong_dong","name":"Trống đồng Đông Sơn","region":"Bắc Bộ"},{"x":1,"y":3,"kind":"dan_kim","name":"Đàn kìm Đờn ca","region":"Nam Bộ"},{"x":0,"y":2,"kind":"ngoc_trai","name":"Ngọc trai Phú Quốc","region":"Kiên Giang"}],"rocks":[[3,3],[3,5],[4,3],[7,5],[0,3],[5,5],[0,1]],"currents":[{"x":2,"y":2,"dx":-1,"dy":-1},{"x":2,"y":4,"dx":-1,"dy":-1},{"x":3,"y":2,"dx":-1,"dy":-1}],"parTurns":5,"maxTurns":7,"solution":[[4,1],[7,1],[2,3],[2,4],[1,1]]},"testScript":{"actions":[{"type":"click","x":1049,"y":394,"afterMs":140},{"type":"click","x":900,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":981,"y":230,"afterMs":140},{"type":"click","x":900,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1145,"y":298,"afterMs":140},{"type":"click","x":1100,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1145,"y":298,"afterMs":140},{"type":"click","x":1200,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1117,"y":230,"afterMs":140},{"type":"click","x":900,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"waitUntilWin","timeoutMs":16000}]}},{"code":"G18_L41","num":41,"stage":5,"isSafeIntro":false,"origin":"new","title":"Đảo Ngọc Phú Quốc","goal":"Nhặt 3 cổ vật (Nón lá Bài thơ, Tháp Chăm cổ, Sen hồng Đồng Tháp) rồi cập cảng trong 8 lượt","hint":"Tính trước điểm dừng trên hải lưu để gom đủ cổ vật về cảng đúng lượt!","skillTag":"G18_S5_MASTER_VOYAGE","skillLabel":"Làm chủ đại hải trình 8 hướng, hải lưu và giới hạn lượt tối ưu","winRule":"Thu thập đủ 3 cổ vật và cập cảng trong tối đa 8 lượt","bonusRule":"Đạt 3 sao khi về cảng trong tối đa 7 lượt và giữ đủ 3 tim","seed":18041,"config":{"cols":9,"rows":6,"allowDiag":true,"start":[1,4],"port":[7,2],"artifacts":[{"x":8,"y":3,"kind":"non_la","name":"Nón lá Bài thơ","region":"Huế"},{"x":3,"y":2,"kind":"thap_cham","name":"Tháp Chăm cổ","region":"Ninh Thuận"},{"x":0,"y":2,"kind":"sen_hong","name":"Sen hồng Đồng Tháp","region":"Đồng Tháp"}],"rocks":[[0,4],[4,1],[3,0],[7,5],[2,0],[8,5],[0,0]],"currents":[{"x":3,"y":4,"dx":-1,"dy":1},{"x":3,"y":3,"dx":0,"dy":1},{"x":6,"y":2,"dx":0,"dy":1},{"x":3,"y":1,"dx":-1,"dy":1}],"parTurns":6,"maxTurns":8,"solution":[[0,1],[7,1],[2,2],[2,4],[2,2],[7,1]]},"testScript":{"actions":[{"type":"click","x":1049,"y":202,"afterMs":140},{"type":"click","x":900,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":981,"y":230,"afterMs":140},{"type":"click","x":900,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1145,"y":298,"afterMs":140},{"type":"click","x":1000,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1145,"y":298,"afterMs":140},{"type":"click","x":1200,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1145,"y":298,"afterMs":140},{"type":"click","x":1000,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":981,"y":230,"afterMs":140},{"type":"click","x":900,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"waitUntilWin","timeoutMs":16000}]}},{"code":"G18_L42","num":42,"stage":5,"isSafeIntro":false,"origin":"new","title":"Vịnh Rạch Giá","goal":"Nhặt 3 cổ vật (Đèn lồng Hội An, Cồng chiêng, Thuyền thúng) rồi cập cảng trong 8 lượt","hint":"Tính trước điểm dừng trên hải lưu để gom đủ cổ vật về cảng đúng lượt!","skillTag":"G18_S5_MASTER_VOYAGE","skillLabel":"Làm chủ đại hải trình 8 hướng, hải lưu và giới hạn lượt tối ưu","winRule":"Thu thập đủ 3 cổ vật và cập cảng trong tối đa 8 lượt","bonusRule":"Đạt 3 sao khi về cảng trong tối đa 7 lượt và giữ đủ 3 tim","seed":18042,"config":{"cols":9,"rows":6,"allowDiag":true,"start":[1,0],"port":[8,5],"artifacts":[{"x":4,"y":3,"kind":"den_long","name":"Đèn lồng Hội An","region":"Quảng Nam"},{"x":0,"y":5,"kind":"cong_chieng","name":"Cồng chiêng","region":"Tây Nguyên"},{"x":7,"y":4,"kind":"thuyen_thung","name":"Thuyền thúng","region":"Lý Sơn"}],"rocks":[[7,0],[3,0],[8,1],[2,3],[7,2],[0,4],[6,1],[4,2]],"currents":[{"x":5,"y":2,"dx":1,"dy":0},{"x":6,"y":4,"dx":0,"dy":1},{"x":5,"y":3,"dx":-1,"dy":-1},{"x":4,"y":4,"dx":0,"dy":1}],"parTurns":6,"maxTurns":8,"solution":[[3,3],[4,1],[6,4],[2,4],[1,2],[3,2]]},"testScript":{"actions":[{"type":"click","x":1117,"y":366,"afterMs":140},{"type":"click","x":1100,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1049,"y":394,"afterMs":140},{"type":"click","x":900,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":953,"y":298,"afterMs":140},{"type":"click","x":1200,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1145,"y":298,"afterMs":140},{"type":"click","x":1200,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1117,"y":230,"afterMs":140},{"type":"click","x":1000,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1117,"y":366,"afterMs":140},{"type":"click","x":1000,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"waitUntilWin","timeoutMs":16000}]}},{"code":"G18_L43","num":43,"stage":5,"isSafeIntro":false,"origin":"new","title":"Bãi Dài Cam Lâm","goal":"Nhặt 3 cổ vật (Đàn kìm Đờn ca, Ngọc trai Phú Quốc, Chùa Cầu) rồi cập cảng trong 8 lượt","hint":"Tính trước điểm dừng trên hải lưu để gom đủ cổ vật về cảng đúng lượt!","skillTag":"G18_S5_MASTER_VOYAGE","skillLabel":"Làm chủ đại hải trình 8 hướng, hải lưu và giới hạn lượt tối ưu","winRule":"Thu thập đủ 3 cổ vật và cập cảng trong tối đa 8 lượt","bonusRule":"Đạt 3 sao khi về cảng trong tối đa 7 lượt và giữ đủ 3 tim","seed":18043,"config":{"cols":9,"rows":6,"allowDiag":true,"start":[0,1],"port":[7,2],"artifacts":[{"x":4,"y":2,"kind":"dan_kim","name":"Đàn kìm Đờn ca","region":"Nam Bộ"},{"x":3,"y":5,"kind":"ngoc_trai","name":"Ngọc trai Phú Quốc","region":"Kiên Giang"},{"x":7,"y":3,"kind":"chua_cau","name":"Chùa Cầu","region":"Hội An"}],"rocks":[[3,3],[2,2],[8,4],[6,4],[2,4],[5,5],[0,0],[8,3],[5,2]],"currents":[{"x":3,"y":1,"dx":1,"dy":0},{"x":2,"y":3,"dx":1,"dy":1},{"x":5,"y":1,"dx":0,"dy":-1},{"x":6,"y":3,"dx":-1,"dy":1}],"parTurns":6,"maxTurns":8,"solution":[[2,3],[4,3],[5,1],[1,2],[2,2],[0,1]]},"testScript":{"actions":[{"type":"click","x":1145,"y":298,"afterMs":140},{"type":"click","x":1100,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1049,"y":394,"afterMs":140},{"type":"click","x":1100,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":981,"y":366,"afterMs":140},{"type":"click","x":900,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1117,"y":230,"afterMs":140},{"type":"click","x":1000,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1145,"y":298,"afterMs":140},{"type":"click","x":1000,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1049,"y":202,"afterMs":140},{"type":"click","x":900,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"waitUntilWin","timeoutMs":16000}]}},{"code":"G18_L44","num":44,"stage":5,"isSafeIntro":false,"origin":"new","title":"Eo Gió Bình Định","goal":"Nhặt 3 cổ vật (Tháp Chăm cổ, Sen hồng Đồng Tháp, Trống đồng Đông Sơn) rồi cập cảng trong 8 lượt","hint":"Tính trước điểm dừng trên hải lưu để gom đủ cổ vật về cảng đúng lượt!","skillTag":"G18_S5_MASTER_VOYAGE","skillLabel":"Làm chủ đại hải trình 8 hướng, hải lưu và giới hạn lượt tối ưu","winRule":"Thu thập đủ 3 cổ vật và cập cảng trong tối đa 8 lượt","bonusRule":"Đạt 3 sao khi về cảng trong tối đa 7 lượt và giữ đủ 3 tim","seed":18044,"config":{"cols":9,"rows":6,"allowDiag":true,"start":[0,3],"port":[7,2],"artifacts":[{"x":4,"y":0,"kind":"thap_cham","name":"Tháp Chăm cổ","region":"Ninh Thuận"},{"x":3,"y":5,"kind":"sen_hong","name":"Sen hồng Đồng Tháp","region":"Đồng Tháp"},{"x":2,"y":3,"kind":"trong_dong","name":"Trống đồng Đông Sơn","region":"Bắc Bộ"}],"rocks":[[7,5],[2,2],[8,4],[7,3],[5,5],[5,0],[1,3],[2,0],[7,4],[7,1]],"currents":[{"x":7,"y":0,"dx":-1,"dy":1},{"x":5,"y":2,"dx":-1,"dy":-1},{"x":3,"y":0,"dx":0,"dy":1},{"x":2,"y":1,"dx":1,"dy":-1},{"x":6,"y":1,"dx":0,"dy":1}],"parTurns":6,"maxTurns":8,"solution":[[1,2],[2,1],[4,1],[5,4],[2,4],[1,3]]},"testScript":{"actions":[{"type":"click","x":1117,"y":230,"afterMs":140},{"type":"click","x":1000,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1145,"y":298,"afterMs":140},{"type":"click","x":900,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1049,"y":394,"afterMs":140},{"type":"click","x":900,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":981,"y":366,"afterMs":140},{"type":"click","x":1200,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1145,"y":298,"afterMs":140},{"type":"click","x":1200,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1117,"y":230,"afterMs":140},{"type":"click","x":1100,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"waitUntilWin","timeoutMs":16000}]}},{"code":"G18_L45","num":45,"stage":5,"isSafeIntro":false,"origin":"new","title":"Tháp Nhạn Tuy Hòa","goal":"Nhặt 3 cổ vật (Cồng chiêng, Thuyền thúng, Nón lá Bài thơ) rồi cập cảng trong 8 lượt","hint":"Tính trước điểm dừng trên hải lưu để gom đủ cổ vật về cảng đúng lượt!","skillTag":"G18_S5_MASTER_VOYAGE","skillLabel":"Làm chủ đại hải trình 8 hướng, hải lưu và giới hạn lượt tối ưu","winRule":"Thu thập đủ 3 cổ vật và cập cảng trong tối đa 8 lượt","bonusRule":"Đạt 3 sao khi về cảng trong tối đa 7 lượt và giữ đủ 3 tim","seed":18045,"config":{"cols":9,"rows":6,"allowDiag":true,"start":[0,5],"port":[7,4],"artifacts":[{"x":0,"y":3,"kind":"cong_chieng","name":"Cồng chiêng","region":"Tây Nguyên"},{"x":1,"y":3,"kind":"thuyen_thung","name":"Thuyền thúng","region":"Lý Sơn"},{"x":0,"y":0,"kind":"non_la","name":"Nón lá Bài thơ","region":"Huế"}],"rocks":[[7,3],[8,3],[5,0],[6,2],[2,0],[4,4],[5,3]],"currents":[{"x":4,"y":2,"dx":-1,"dy":1},{"x":4,"y":1,"dx":0,"dy":1},{"x":2,"y":2,"dx":-1,"dy":1}],"parTurns":6,"maxTurns":8,"solution":[[0,1],[0,4],[3,2],[0,1],[1,2],[3,4]]},"testScript":{"actions":[{"type":"click","x":1049,"y":202,"afterMs":140},{"type":"click","x":900,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1049,"y":202,"afterMs":140},{"type":"click","x":1200,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1117,"y":366,"afterMs":140},{"type":"click","x":1000,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1049,"y":202,"afterMs":140},{"type":"click","x":900,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1117,"y":230,"afterMs":140},{"type":"click","x":1000,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1117,"y":366,"afterMs":140},{"type":"click","x":1200,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"waitUntilWin","timeoutMs":16000}]}},{"code":"G18_L46","num":46,"stage":5,"isSafeIntro":false,"origin":"new","title":"Hòn Khoai Cực Nam","goal":"Nhặt 4 cổ vật (Ngọc trai Phú Quốc, Chùa Cầu, Đèn lồng Hội An, Cồng chiêng) rồi cập cảng trong 8 lượt","hint":"Tính trước điểm dừng trên hải lưu để gom đủ cổ vật về cảng đúng lượt!","skillTag":"G18_S5_MASTER_VOYAGE","skillLabel":"Làm chủ đại hải trình 8 hướng, hải lưu và giới hạn lượt tối ưu","winRule":"Thu thập đủ 4 cổ vật và cập cảng trong tối đa 8 lượt","bonusRule":"Đạt 3 sao khi về cảng trong tối đa 7 lượt và giữ đủ 3 tim","seed":18046,"config":{"cols":9,"rows":6,"allowDiag":true,"start":[0,1],"port":[8,3],"artifacts":[{"x":2,"y":4,"kind":"ngoc_trai","name":"Ngọc trai Phú Quốc","region":"Kiên Giang"},{"x":0,"y":3,"kind":"chua_cau","name":"Chùa Cầu","region":"Hội An"},{"x":1,"y":4,"kind":"den_long","name":"Đèn lồng Hội An","region":"Quảng Nam"},{"x":1,"y":2,"kind":"cong_chieng","name":"Cồng chiêng","region":"Tây Nguyên"}],"rocks":[[0,4],[6,1],[6,2],[7,1],[2,1],[3,3],[3,4],[2,2]],"currents":[{"x":6,"y":3,"dx":1,"dy":-1},{"x":4,"y":2,"dx":-1,"dy":0},{"x":7,"y":3,"dx":1,"dy":-1},{"x":5,"y":5,"dx":1,"dy":0},{"x":3,"y":1,"dx":1,"dy":-1}],"parTurns":6,"maxTurns":8,"solution":[[3,2],[4,2],[7,2],[3,2],[2,3],[1,2]]},"testScript":{"actions":[{"type":"click","x":1117,"y":366,"afterMs":140},{"type":"click","x":1000,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1049,"y":394,"afterMs":140},{"type":"click","x":1000,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":981,"y":230,"afterMs":140},{"type":"click","x":1000,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1117,"y":366,"afterMs":140},{"type":"click","x":1000,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1145,"y":298,"afterMs":140},{"type":"click","x":1100,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1117,"y":230,"afterMs":140},{"type":"click","x":1000,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"waitUntilWin","timeoutMs":16000}]}},{"code":"G18_L47","num":47,"stage":5,"isSafeIntro":false,"origin":"new","title":"Đảo Sinh Tồn","goal":"Nhặt 4 cổ vật (Sen hồng Đồng Tháp, Trống đồng Đông Sơn, Đàn kìm Đờn ca, Ngọc trai Phú Quốc) rồi cập cảng trong 8 lượt","hint":"Tính trước điểm dừng trên hải lưu để gom đủ cổ vật về cảng đúng lượt!","skillTag":"G18_S5_MASTER_VOYAGE","skillLabel":"Làm chủ đại hải trình 8 hướng, hải lưu và giới hạn lượt tối ưu","winRule":"Thu thập đủ 4 cổ vật và cập cảng trong tối đa 8 lượt","bonusRule":"Đạt 3 sao khi về cảng trong tối đa 7 lượt và giữ đủ 3 tim","seed":18047,"config":{"cols":9,"rows":6,"allowDiag":true,"start":[1,3],"port":[8,2],"artifacts":[{"x":4,"y":3,"kind":"sen_hong","name":"Sen hồng Đồng Tháp","region":"Đồng Tháp"},{"x":2,"y":2,"kind":"trong_dong","name":"Trống đồng Đông Sơn","region":"Bắc Bộ"},{"x":4,"y":4,"kind":"dan_kim","name":"Đàn kìm Đờn ca","region":"Nam Bộ"},{"x":6,"y":1,"kind":"ngoc_trai","name":"Ngọc trai Phú Quốc","region":"Kiên Giang"}],"rocks":[[2,4],[7,4],[3,0],[2,1],[6,4],[3,4],[1,4],[5,2],[7,3]],"currents":[{"x":1,"y":1,"dx":0,"dy":-1},{"x":4,"y":1,"dx":0,"dy":-1},{"x":6,"y":0,"dx":-1,"dy":1}],"parTurns":6,"maxTurns":8,"solution":[[1,1],[3,2],[0,2],[1,1],[2,2],[3,1]]},"testScript":{"actions":[{"type":"click","x":1117,"y":230,"afterMs":140},{"type":"click","x":900,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1117,"y":366,"afterMs":140},{"type":"click","x":1000,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1049,"y":202,"afterMs":140},{"type":"click","x":1000,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1117,"y":230,"afterMs":140},{"type":"click","x":900,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1145,"y":298,"afterMs":140},{"type":"click","x":1000,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1117,"y":366,"afterMs":140},{"type":"click","x":900,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"waitUntilWin","timeoutMs":16000}]}},{"code":"G18_L48","num":48,"stage":5,"isSafeIntro":false,"origin":"new","title":"Đảo Song Tử Tây","goal":"Nhặt 4 cổ vật (Thuyền thúng, Nón lá Bài thơ, Tháp Chăm cổ, Sen hồng Đồng Tháp) rồi cập cảng trong 9 lượt","hint":"Tính trước điểm dừng trên hải lưu để gom đủ cổ vật về cảng đúng lượt!","skillTag":"G18_S5_MASTER_VOYAGE","skillLabel":"Làm chủ đại hải trình 8 hướng, hải lưu và giới hạn lượt tối ưu","winRule":"Thu thập đủ 4 cổ vật và cập cảng trong tối đa 9 lượt","bonusRule":"Đạt 3 sao khi về cảng trong tối đa 8 lượt và giữ đủ 3 tim","seed":18048,"config":{"cols":9,"rows":6,"allowDiag":true,"start":[1,5],"port":[8,4],"artifacts":[{"x":5,"y":5,"kind":"thuyen_thung","name":"Thuyền thúng","region":"Lý Sơn"},{"x":0,"y":4,"kind":"non_la","name":"Nón lá Bài thơ","region":"Huế"},{"x":2,"y":1,"kind":"thap_cham","name":"Tháp Chăm cổ","region":"Ninh Thuận"},{"x":2,"y":2,"kind":"sen_hong","name":"Sen hồng Đồng Tháp","region":"Đồng Tháp"}],"rocks":[[1,2],[5,0],[5,4],[5,1],[7,5],[3,2],[6,3],[0,0],[8,1],[6,4]],"currents":[{"x":7,"y":0,"dx":0,"dy":1},{"x":3,"y":1,"dx":-1,"dy":1},{"x":4,"y":3,"dx":-1,"dy":1},{"x":2,"y":4,"dx":1,"dy":1},{"x":4,"y":1,"dx":-1,"dy":0}],"parTurns":7,"maxTurns":9,"solution":[[2,4],[7,4],[2,2],[5,2],[2,2],[1,3],[3,2]]},"testScript":{"actions":[{"type":"click","x":1145,"y":298,"afterMs":140},{"type":"click","x":1200,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":981,"y":230,"afterMs":140},{"type":"click","x":1200,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1145,"y":298,"afterMs":140},{"type":"click","x":1000,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":981,"y":366,"afterMs":140},{"type":"click","x":1000,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1145,"y":298,"afterMs":140},{"type":"click","x":1000,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1117,"y":230,"afterMs":140},{"type":"click","x":1100,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1117,"y":366,"afterMs":140},{"type":"click","x":1000,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"waitUntilWin","timeoutMs":16000}]}},{"code":"G18_L49","num":49,"stage":5,"isSafeIntro":false,"origin":"new","title":"Quần Đảo Hoàng Sa","goal":"Nhặt 4 cổ vật (Chùa Cầu, Đèn lồng Hội An, Cồng chiêng, Thuyền thúng) rồi cập cảng trong 8 lượt","hint":"Tính trước điểm dừng trên hải lưu để gom đủ cổ vật về cảng đúng lượt!","skillTag":"G18_S5_MASTER_VOYAGE","skillLabel":"Làm chủ đại hải trình 8 hướng, hải lưu và giới hạn lượt tối ưu","winRule":"Thu thập đủ 4 cổ vật và cập cảng trong tối đa 8 lượt","bonusRule":"Đạt 3 sao khi về cảng trong tối đa 7 lượt và giữ đủ 3 tim","seed":18049,"config":{"cols":9,"rows":6,"allowDiag":true,"start":[1,4],"port":[7,5],"artifacts":[{"x":8,"y":4,"kind":"chua_cau","name":"Chùa Cầu","region":"Hội An"},{"x":6,"y":0,"kind":"den_long","name":"Đèn lồng Hội An","region":"Quảng Nam"},{"x":5,"y":0,"kind":"cong_chieng","name":"Cồng chiêng","region":"Tây Nguyên"},{"x":7,"y":2,"kind":"thuyen_thung","name":"Thuyền thúng","region":"Lý Sơn"}],"rocks":[[3,1],[2,3],[5,3],[4,1],[6,4],[4,2],[7,4]],"currents":[{"x":1,"y":1,"dx":-1,"dy":-1},{"x":6,"y":1,"dx":1,"dy":-1},{"x":6,"y":2,"dx":1,"dy":0},{"x":7,"y":3,"dx":1,"dy":0}],"parTurns":6,"maxTurns":8,"solution":[[0,2],[1,2],[2,4],[4,3],[4,1],[5,1]]},"testScript":{"actions":[{"type":"click","x":1049,"y":202,"afterMs":140},{"type":"click","x":1000,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1117,"y":230,"afterMs":140},{"type":"click","x":1000,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1145,"y":298,"afterMs":140},{"type":"click","x":1200,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1049,"y":394,"afterMs":140},{"type":"click","x":1100,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1049,"y":394,"afterMs":140},{"type":"click","x":900,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":981,"y":366,"afterMs":140},{"type":"click","x":900,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"waitUntilWin","timeoutMs":16000}]}},{"code":"G18_L50","num":50,"stage":5,"isSafeIntro":false,"origin":"new","title":"Đại Hải Trình Việt Nam","goal":"Nhặt 4 cổ vật (Trống đồng Đông Sơn, Đàn kìm Đờn ca, Ngọc trai Phú Quốc, Chùa Cầu) rồi cập cảng trong 9 lượt","hint":"Tính trước điểm dừng trên hải lưu để gom đủ cổ vật về cảng đúng lượt!","skillTag":"G18_S5_MASTER_VOYAGE","skillLabel":"Làm chủ đại hải trình 8 hướng, hải lưu và giới hạn lượt tối ưu","winRule":"Thu thập đủ 4 cổ vật và cập cảng trong tối đa 9 lượt","bonusRule":"Đạt 3 sao khi về cảng trong tối đa 8 lượt và giữ đủ 3 tim","seed":18050,"config":{"cols":9,"rows":6,"allowDiag":true,"start":[0,5],"port":[8,2],"artifacts":[{"x":1,"y":0,"kind":"trong_dong","name":"Trống đồng Đông Sơn","region":"Bắc Bộ"},{"x":3,"y":3,"kind":"dan_kim","name":"Đàn kìm Đờn ca","region":"Nam Bộ"},{"x":2,"y":0,"kind":"ngoc_trai","name":"Ngọc trai Phú Quốc","region":"Kiên Giang"},{"x":3,"y":4,"kind":"chua_cau","name":"Chùa Cầu","region":"Hội An"}],"rocks":[[1,1],[6,0],[1,5],[4,3],[5,5],[7,3],[8,1],[6,5]],"currents":[{"x":5,"y":2,"dx":1,"dy":0},{"x":2,"y":2,"dx":1,"dy":1},{"x":7,"y":1,"dx":0,"dy":1},{"x":5,"y":1,"dx":-1,"dy":0},{"x":6,"y":2,"dx":-1,"dy":0}],"parTurns":7,"maxTurns":9,"solution":[[0,1],[0,4],[2,2],[3,1],[4,4],[1,3],[2,3]]},"testScript":{"actions":[{"type":"click","x":1049,"y":202,"afterMs":140},{"type":"click","x":900,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1049,"y":202,"afterMs":140},{"type":"click","x":1200,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1145,"y":298,"afterMs":140},{"type":"click","x":1000,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1117,"y":366,"afterMs":140},{"type":"click","x":900,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1049,"y":394,"afterMs":140},{"type":"click","x":1200,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1117,"y":230,"afterMs":140},{"type":"click","x":1100,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"click","x":1145,"y":298,"afterMs":140},{"type":"click","x":1100,"y":491,"afterMs":140},{"type":"click","x":994,"y":568,"afterMs":1150},{"type":"waitUntilWin","timeoutMs":16000}]}}];
  if (typeof window !== 'undefined') {
    window.LEVELS_18 = LEVELS_DATA;
  }

  registerGame(18, {
    slug: 'g18_thuyen_truong_gio_bon_phuong',
    name: 'Thuyền trưởng gió bốn phương',
    skillGroup: 'Địa lý 4–8 hướng la bàn, dòng hải lưu & cổ vật vùng miền Việt Nam',
    levels: LEVELS_DATA,
    create(levelIdx, ctx) {
      const lv = ctx.level;
      const cfg = lv.config || {};
      const assist = !!ctx.assist;
      const cols = cfg.cols || 6;
      const rows = cfg.rows || 4;
      const allowDiag = !!cfg.allowDiag;
      const startPt = cfg.start || [0, 0];
      const portPt = cfg.port || [cols - 1, rows - 1];
      const artifacts = (cfg.artifacts || []).map((a, i) => ({ ...a, idx: i }));
      const rocks = cfg.rocks || [];
      const currents = cfg.currents || [];
      const maxTurns = cfg.maxTurns || 8;
      const parTurns = cfg.parTurns || 4;
      const fullMask = (1 << artifacts.length) - 1;

      const padX = 46;
      const padY = 44;
      const innerW = MAP_BOX.w - padX * 2;
      const innerH = MAP_BOX.h - padY * 2;
      const cellSize = min(floor(innerW / cols), floor(innerH / rows));
      const gridW = cellSize * cols;
      const gridH = cellSize * rows;
      const gridX = MAP_BOX.x + floor((MAP_BOX.w - gridW) * 0.5) + 8;
      const gridY = MAP_BOX.y + floor((MAP_BOX.h - gridH) * 0.5) + 6;

      let initMask = 0;
      artifacts.forEach((a, i) => {
        if (a.x === startPt[0] && a.y === startPt[1]) initMask |= (1 << i);
      });

      let shipX = startPt[0];
      let shipY = startPt[1];
      let drawShipX = startPt[0];
      let drawShipY = startPt[1];
      let shipAngle = 0;
      let needleAngle = -PI / 2;
      let collectedMask = initMask;
      let turnsUsed = 0;
      let lives = 3;
      let selDir = 2; // Mặc định Đông
      let selSteps = 1;
      let undoCount = 0;
      let rockHits = 0;
      let currentUsedCount = 0;
      let done = false;
      let t = 0;
      let anim = null; // { segments, segIdx, segT, segDur, finalState }
      let shakeT = 0;
      const history = [];
      const particles = [];
      const popNotes = [];
      const rockSet = new Set(rocks.map(r => r[0] + ',' + r[1]));
      const curMap = new Map(currents.map(cu => [cu.x + ',' + cu.y, cu]));

      let bgCache = null;

      function cellCenter(gx, gy) {
        return {
          x: gridX + (gx + 0.5) * cellSize,
          y: gridY + (gy + 0.5) * cellSize
        };
      }

      function countCollected(mask) {
        let cnt = 0;
        for (let i = 0; i < artifacts.length; i++) {
          if (mask & (1 << i)) cnt++;
        }
        return cnt;
      }

      function updateHudLabel() {
        const got = countCollected(collectedMask);
        const rem = max(0, maxTurns - turnsUsed);
        const hStr = '♥'.repeat(max(0, lives)) + '♡'.repeat(max(0, 3 - lives));
        ctx.setLabel(hStr + '  •  Cổ vật ' + got + '/' + artifacts.length + '  •  Còn ' + rem + ' lượt');
      }
      updateHudLabel();

      function addNote(msg, x, y, col = gold) {
        popNotes.push({ msg, x: max(140, min(1140, x)), y: max(115, y), life: 1.7, maxLife: 1.7, col });
        if (popNotes.length > 5) popNotes.shift();
      }

      function spawnBurst(x, y, col, count = 14) {
        for (let i = 0; i < count; i++) {
          const ang = (PI * 2 * i) / count + (i % 2) * 0.2;
          const spd = 60 + (i % 4) * 35;
          particles.push({
            x, y,
            vx: cos(ang) * spd,
            vy: sin(ang) * spd - 30,
            life: 0.45 + (i % 3) * 0.14,
            maxLife: 0.7,
            r: 3 + (i % 3) * 1.3,
            col: col || gold
          });
        }
      }

      function setDirection(idx) {
        if (done || anim) return;
        if (idx < 0 || idx >= DIRS.length) return;
        if (!allowDiag && DIRS[idx].diag) {
          const pt = cellCenter(shipX, shipY);
          addNote('Chặng 1 chỉ dùng 4 hướng B-Đ-N-T!', COMP_CX, COMP_CY + 125, '#fde047');
          playTone(240, 0.08, 'sine', 0.07);
          return;
        }
        selDir = idx;
        playTone(480 + idx * 25, 0.07, 'triangle', 0.08);
      }

      function setSteps(st) {
        if (done || anim) return;
        selSteps = max(1, min(4, st | 0));
        playTone(540 + selSteps * 45, 0.07, 'sine', 0.08);
      }

      function triggerSail() {
        if (done || anim) return;
        if (turnsUsed >= maxTurns) return;
        const prevSnap = {
          shipX, shipY, collectedMask, turnsUsed, lives, selDir, selSteps
        };
        const res = simulateTurn(cfg, { x: shipX, y: shipY, mask: collectedMask }, selDir, selSteps);
        history.push(prevSnap);
        turnsUsed++;
        updateHudLabel();

        const segments = [];
        const pts = res.pathPts;
        for (let i = 0; i < pts.length - 1; i++) {
          const p0 = pts[i];
          const p1 = pts[i + 1];
          segments.push({
            x0: p0.x, y0: p0.y,
            x1: p1.x, y1: p1.y,
            kind: p1.kind,
            pickedIdx: p1.pickedIdx
          });
        }
        playTone(392, 0.12, 'triangle', 0.1);
        anim = {
          segments,
          segIdx: 0,
          segT: 0,
          segDur: 0.17,
          res
        };
      }

      function triggerUndo() {
        if (done || anim || !history.length) return;
        const prev = history.pop();
        shipX = prev.shipX;
        shipY = prev.shipY;
        drawShipX = prev.shipX;
        drawShipY = prev.shipY;
        collectedMask = prev.collectedMask;
        turnsUsed = prev.turnsUsed;
        lives = prev.lives;
        selDir = prev.selDir;
        selSteps = prev.selSteps;
        undoCount++;
        updateHudLabel();
        const pt = cellCenter(shipX, shipY);
        addNote('Quay lại 1 lượt', pt.x, pt.y - 26, '#bae6fd');
        playTone(330, 0.09, 'sine', 0.08);
      }

      function finishGame(win, summary) {
        if (done) return;
        done = true;
        const stars = win ? ((turnsUsed <= parTurns + 1 && lives === 3 && undoCount === 0) ? 3 : (lives >= 2 && turnsUsed <= maxTurns ? 2 : 1)) : 0;
        ctx.finish(win, {
          stars,
          summary,
          challengeDone: win && turnsUsed <= parTurns && lives === 3,
          skills: {
            'Hướng la bàn': allowDiag ? '8 hướng' : '4 hướng',
            'Lượt đi': turnsUsed + '/' + maxTurns,
            'Hải lưu tận dụng': currentUsedCount
          }
        });
      }

      function finishAnim(res) {
        anim = null;
        if (res.currentPushed && !res.hitRock) currentUsedCount++;

        if (res.hitRock) {
          lives = max(0, lives - 1);
          rockHits++;
          shakeT = 0.35;
          shipX = res.x;
          shipY = res.y;
          drawShipX = res.x;
          drawShipY = res.y;
          collectedMask = res.mask;
          const pt = cellCenter(shipX, shipY);
          spawnBurst(pt.x, pt.y, '#fb7185', 16);
          addNote('Va đá ngầm! -1 tim', pt.x, pt.y - 24, '#fda4af');
          playTone(170, 0.22, 'sawtooth', 0.11);
          updateHudLabel();
          if (lives <= 0) {
            finishGame(false, 'Thuyền đã hết tim vì va đá ngầm rồi! Hãy chọn hướng cẩn thận hơn nhé!');
            return;
          }
          if (turnsUsed >= maxTurns) {
            finishGame(false, 'Đã hết ' + maxTurns + ' lượt căng buồm mà chưa cập cảng!');
            return;
          }
          return;
        }

        shipX = res.x;
        shipY = res.y;
        drawShipX = res.x;
        drawShipY = res.y;
        collectedMask = res.mask;
        updateHudLabel();

        if (res.won && collectedMask === fullMask) {
          const pt = cellCenter(portPt[0], portPt[1]);
          spawnBurst(pt.x, pt.y, gold, 26);
          playTone(660, 0.14, 'triangle', 0.12);
          playTone(880, 0.22, 'sine', 0.12);
          finishGame(true, 'Xuất sắc! Thuyền cập cảng với đủ ' + artifacts.length + ' cổ vật trong ' + turnsUsed + ' lượt!');
          return;
        }

        if (turnsUsed >= maxTurns) {
          finishGame(false, 'Hết ' + maxTurns + ' lượt rồi! Thử tính lại hướng và dòng hải lưu nhé!');
        }
      }

      function stepSim(dt) {
        t += dt;
        if (shakeT > 0) shakeT = max(0, shakeT - dt);

        // Xoay kim la bàn mượt
        const targetAng = DIRS[selDir].ang;
        let diff = (targetAng - needleAngle) % (PI * 2);
        if (diff > PI) diff -= PI * 2;
        if (diff < -PI) diff += PI * 2;
        needleAngle += diff * min(1, dt * 14);
        shipAngle = needleAngle;

        if (anim) {
          const seg = anim.segments[anim.segIdx];
          if (!seg) {
            finishAnim(anim.res);
            return;
          }
          anim.segT += dt;
          const u = min(1, anim.segT / anim.segDur);
          if (seg.kind === 'rock') {
            // Tiến 45% rồi bật lại
            const bounce = u < 0.5 ? u * 0.9 : (1 - u) * 0.9;
            drawShipX = seg.x0 + (seg.x1 - seg.x0) * bounce;
            drawShipY = seg.y0 + (seg.y1 - seg.y0) * bounce;
          } else {
            drawShipX = seg.x0 + (seg.x1 - seg.x0) * u;
            drawShipY = seg.y0 + (seg.y1 - seg.y0) * u;
          }
          if (u >= 1) {
            if (seg.kind !== 'rock') {
              shipX = seg.x1;
              shipY = seg.y1;
              drawShipX = seg.x1;
              drawShipY = seg.y1;
              if (seg.pickedIdx >= 0) {
                collectedMask |= (1 << seg.pickedIdx);
                const artObj = artifacts[seg.pickedIdx];
                const pt = cellCenter(seg.x1, seg.y1);
                spawnBurst(pt.x, pt.y, gold, 18);
                addNote('Nhặt: ' + artObj.name + '!', pt.x, pt.y - 28, '#fef08a');
                playTone(784, 0.14, 'triangle', 0.12);
                updateHudLabel();
              } else if (seg.kind === 'current') {
                const pt = cellCenter(seg.x1, seg.y1);
                spawnBurst(pt.x, pt.y, '#38bdf8', 10);
                addNote('Hải lưu đẩy!', pt.x, pt.y - 22, '#7dd3fc');
                playTone(587, 0.11, 'sine', 0.09);
              }
            }
            anim.segIdx++;
            anim.segT = 0;
            if (anim.segIdx >= anim.segments.length) {
              finishAnim(anim.res);
            }
          }
        }

        for (let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i];
          p.life -= dt;
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          if (p.life <= 0) particles.splice(i, 1);
        }
        for (let i = popNotes.length - 1; i >= 0; i--) {
          const nt = popNotes[i];
          nt.life -= dt;
          nt.y -= dt * 16;
          if (nt.life <= 0) popNotes.splice(i, 1);
        }
      }

      function ensureBg() {
        if (bgCache) return bgCache;
        if (typeof document === 'undefined' || !document.createElement) return null;
        const cvb = document.createElement('canvas');
        cvb.width = 1280;
        cvb.height = STAGE_BOT - STAGE_TOP;
        const g = cvb.getContext('2d');
        const sky = g.createLinearGradient(0, 0, 0, cvb.height);
        sky.addColorStop(0, '#04325b');
        sky.addColorStop(0.5, '#074878');
        sky.addColorStop(1, '#042748');
        g.fillStyle = sky;
        g.fillRect(0, 0, 1280, cvb.height);
        bgCache = cvb;
        return bgCache;
      }

      function drawArtifactIcon(x, y, kind, sc = 1) {
        const pal = ARTIFACT_PALETTE[kind] || ARTIFACT_PALETTE.trong_dong;
        at(x, y, sc);
        if (kind === 'trong_dong') {
          oval(0, 0, 15, 15, pal.main, pal.ring, 2.2);
          oval(0, 0, 9, 9, pal.sub, pal.ring, 1.4);
          oval(0, 0, 3.2, 3.2, pal.ring);
        } else if (kind === 'non_la') {
          path('M0 -14 L16 10 Q0 15 -16 10 Z', pal.main, pal.ring, 2);
          path('M-11 4 Q0 8 11 4', null, '#dc2626', 2);
        } else if (kind === 'den_long') {
          box(-10, -11, 20, 22, 9, pal.main, pal.ring, 2);
          box(-6, -15, 12, 5, 2, '#f59e0b', pal.ring, 1.5);
          box(-5, 10, 10, 4, 2, '#f59e0b', pal.ring, 1.5);
          path('M0 14 V20', null, '#fde047', 2);
        } else if (kind === 'dan_kim') {
          oval(0, 5, 11, 11, pal.main, pal.ring, 2);
          box(-2.5, -16, 5, 14, 2, pal.sub, pal.ring, 1.6);
          oval(0, 5, 3.5, 3.5, pal.ring);
        } else if (kind === 'thap_cham') {
          box(-11, 4, 22, 10, 2, pal.main, pal.ring, 2);
          box(-8, -5, 16, 10, 2, pal.main, pal.ring, 2);
          path('M0 -17 L7 -5 L-7 -5 Z', pal.sub, pal.ring, 2);
        } else if (kind === 'cong_chieng') {
          oval(0, 0, 15, 15, pal.main, pal.ring, 2.4);
          oval(0, 0, 5.5, 5.5, pal.sub, pal.ring, 1.8);
        } else if (kind === 'ngoc_trai') {
          path('M-15 6 Q-14 -8 0 -10 Q14 -8 15 6 Q0 14 -15 6 Z', '#fbcfe8', '#9d174d', 2);
          oval(0, 2, 6, 6, '#ffffff', '#38bdf8', 1.8);
        } else if (kind === 'sen_hong') {
          oval(-7, 2, 6, 10, pal.main, pal.ring, 1.6);
          oval(7, 2, 6, 10, pal.main, pal.ring, 1.6);
          oval(0, -1, 6, 12, pal.sub, pal.ring, 1.8);
        } else if (kind === 'thuyen_thung') {
          oval(0, 2, 15, 11, pal.main, pal.ring, 2.2);
          oval(0, 0, 11, 7, pal.sub, pal.ring, 1.5);
        } else {
          box(-14, 0, 28, 11, 3, pal.main, pal.ring, 2);
          path('M-16 0 L0 -12 L16 0 Z', '#fbbf24', pal.ring, 2);
        }
        end();
      }

      function drawShipSprite(cx, cy, ang) {
        at(cx, cy, 1, 0);
        // Bóng dưới nước
        oval(0, 14, 22, 9, '#00000033');
        // Thân thuyền gỗ
        path('M-22 2 Q0 16 22 2 L16 12 Q0 18 -16 12 Z', '#9a3412', '#451a03', 2.4);
        path('M-18 2 Q0 8 18 2', null, '#fdba74', 2);
        // Cột buồm & cánh buồm
        path('M0 4 V-24', null, '#fef3c7', 3);
        path('M1 -22 Q16 -12 13 1 L1 2 Z', '#ffffff', '#0f172a', 2);
        path('M-1 -20 Q-12 -11 -10 1 L-1 2 Z', '#ef4444', '#7f1d1d', 1.8);
        // Cờ sao nhỏ trên đỉnh
        box(0, -28, 12, 7, 1, '#dc2626', '#7f1d1d', 1.2);
        star(6, -24.5, 0.14);
        // Mũi tên hướng gió quanh thuyền
        at(0, 0, 1, ang);
        path('M24 -6 L33 0 L24 6', null, gold, 3);
        end();
        end();
      }

      function drawMap() {
        const sxOff = shakeT > 0 ? sin(t * 55) * 5 : 0;
        const syOff = shakeT > 0 ? cos(t * 48) * 4 : 0;
        at(sxOff, syOff);

        // Khung hải đồ biển
        box(MAP_BOX.x, MAP_BOX.y, MAP_BOX.w, MAP_BOX.h, 24, '#083d6b', '#67e8f988', 3);
        box(gridX - 8, gridY - 8, gridW + 16, gridH + 16, 14, '#0c6b9c', '#a5f3fc66', 2);

        // Vẽ từng ô biển
        for (let r = 0; r < rows; r++) {
          for (let col = 0; col < cols; col++) {
            const x = gridX + col * cellSize;
            const y = gridY + r * cellSize;
            const isAlt = (r + col) % 2 === 0;
            const isRock = rockSet.has(col + ',' + r);
            const cu = curMap.get(col + ',' + r);

            box(x + 2, y + 2, cellSize - 4, cellSize - 4, 8,
              isRock ? '#0f3954' : (cu ? '#0891b2' : (isAlt ? '#0ea5e9' : '#0284c7')),
              '#7dd3fc44', 1.4);

            // Sóng nhẹ trên mặt biển
            if (!isRock) {
              const cx = x + cellSize * 0.5;
              const cy = y + cellSize * 0.5;
              const waveOff = sin(t * 2.2 + col * 0.9 + r * 0.7) * 3;
              if (cu) {
                // Dòng hải lưu với mũi tên chảy sinh động
                const ang = Math.atan2(cu.dy, cu.dx);
                at(cx, cy, 1, ang);
                const pulse = (t * 2.4) % 1;
                const shift = (pulse - 0.5) * 14;
                box(-cellSize * 0.36, -cellSize * 0.24, cellSize * 0.72, cellSize * 0.48, 10, '#22d3ee55', '#a5f3fc', 1.8);
                path('M' + (-10 + shift) + ' -8 L' + (2 + shift) + ' 0 L' + (-10 + shift) + ' 8', null, '#fef08a', 3.2);
                path('M' + (2 + shift) + ' -8 L' + (14 + shift) + ' 0 L' + (2 + shift) + ' 8', null, '#ffffff', 3.2);
                end();
              } else {
                path('M' + (cx - 12) + ' ' + (cy + 10 + waveOff) + ' Q' + (cx - 4) + ' ' + (cy + 6 + waveOff) + ' ' + cx + ' ' + (cy + 10 + waveOff) + ' Q' + (cx + 6) + ' ' + (cy + 14 + waveOff) + ' ' + (cx + 12) + ' ' + (cy + 10 + waveOff), null, '#bae6fd44', 2);
              }
            } else {
              // Đá ngầm & bọt sóng
              const cx = x + cellSize * 0.5;
              const cy = y + cellSize * 0.52;
              const rSz = cellSize * 0.3;
              oval(cx, cy + 8, rSz * 1.15, rSz * 0.55, '#bae6fd55');
              path('M' + (cx - rSz) + ' ' + (cy + 8) + ' L' + (cx - rSz * 0.45) + ' ' + (cy - rSz * 0.8) + ' L' + (cx + rSz * 0.1) + ' ' + (cy - rSz * 0.45) + ' L' + (cx + rSz * 0.5) + ' ' + (cy - rSz * 0.95) + ' L' + (cx + rSz) + ' ' + (cy + 8) + ' Z', '#475569', '#1e293b', 2.4);
              path('M' + (cx - rSz * 0.45) + ' ' + (cy - rSz * 0.8) + ' L' + (cx - rSz * 0.1) + ' ' + (cy + 4), null, '#94a3b8', 2);
            }
          }
        }

        // Nhãn tọa độ cột (A, B, C...) & hàng (1, 2, 3...)
        for (let col = 0; col < cols; col++) {
          const ch = String.fromCharCode(65 + col);
          txt(ch, gridX + (col + 0.5) * cellSize, gridY - 20, 15, '#bae6fd');
        }
        for (let r = 0; r < rows; r++) {
          txt(String(r + 1), gridX - 20, gridY + (r + 0.5) * cellSize, 15, '#bae6fd');
        }

        // Cảng đích (Hải đăng & Cầu tàu)
        const portC = cellCenter(portPt[0], portPt[1]);
        const allReady = collectedMask === fullMask;
        oval(portC.x, portC.y + 8, cellSize * 0.36, cellSize * 0.24, '#fde68a', '#b45309', 2);
        box(portC.x - 16, portC.y + 2, 32, 10, 3, '#92400e', '#451a03', 1.8);
        // Tháp hải đăng
        path('M' + (portC.x - 8) + ' ' + (portC.y + 4) + ' L' + (portC.x - 5) + ' ' + (portC.y - 20) + ' L' + (portC.x + 5) + ' ' + (portC.y - 20) + ' L' + (portC.x + 8) + ' ' + (portC.y + 4) + ' Z', '#ffffff', '#991b1b', 2);
        box(portC.x - 6, portC.y - 10, 12, 6, 1, '#dc2626');
        const lightCol = allReady ? '#fef08a' : '#fb923c';
        oval(portC.x, portC.y - 24, 9 + (allReady ? sin(t * 6) * 2.5 : 0), 9 + (allReady ? sin(t * 6) * 2.5 : 0), lightCol, '#b45309', 1.5);
        txt(allReady ? 'CẬP CẢNG!' : 'Cảng', portC.x, portC.y + cellSize * 0.34, 12, allReady ? gold : '#ffffff', '#082f49');

        // Các Cổ vật chưa nhặt
        for (let i = 0; i < artifacts.length; i++) {
          if (collectedMask & (1 << i)) continue;
          const a = artifacts[i];
          const ac = cellCenter(a.x, a.y);
          const bob = sin(t * 3 + i * 1.4) * 3;
          oval(ac.x, ac.y + 10, cellSize * 0.3, cellSize * 0.16, '#fde68a88', '#d97706', 1.5);
          oval(ac.x, ac.y + bob, cellSize * 0.27, cellSize * 0.27, '#fef08a33', gold + '99', 1.8);
          drawArtifactIcon(ac.x, ac.y + bob, a.kind, min(1, cellSize / 76));
        }

        // Đường dự kiến theo hướng & số bước đang chọn (khi thuyền đứng yên)
        if (!done && !anim) {
          const d = DIRS[selDir];
          const prevRes = simulateTurn(cfg, { x: shipX, y: shipY, mask: collectedMask }, selDir, selSteps);
          const pts = prevRes.pathPts;
          for (let i = 1; i < pts.length; i++) {
            const p = pts[i];
            if (p.x < 0 || p.x >= cols || p.y < 0 || p.y >= rows) continue;
            const pc = cellCenter(p.x, p.y);
            if (p.kind === 'rock') {
              oval(pc.x, pc.y, 13, 13, '#ef444455', '#fda4af', 2);
              txt('✕', pc.x, pc.y, 16, '#fecdd3');
            } else if (p.kind === 'current') {
              if (assist || lv.stage <= 3) {
                oval(pc.x, pc.y, 10, 10, '#22d3ee55', '#a5f3fc', 2);
              }
            } else {
              oval(pc.x, pc.y, 8, 8, '#fde04788', '#ffffff', 1.8);
              txt(String(i), pc.x, pc.y, 11, '#082f49');
            }
          }
          // Vẽ tia nối nhẹ
          if (pts.length > 1) {
            c.save();
            c.setLineDash([6, 5]);
            c.strokeStyle = prevRes.hitRock ? '#fda4afaa' : '#fef08aaa';
            c.lineWidth = 3;
            c.beginPath();
            const pStart = cellCenter(pts[0].x, pts[0].y);
            c.moveTo(pStart.x, pStart.y);
            for (let i = 1; i < pts.length; i++) {
              if (pts[i].kind === 'current' && !assist && lv.stage > 3) break;
              const pClampedX = max(0, min(cols - 1, pts[i].x));
              const pClampedY = max(0, min(rows - 1, pts[i].y));
              const pc = cellCenter(pClampedX, pClampedY);
              c.lineTo(pc.x, pc.y);
            }
            c.stroke();
            c.restore();
          }
        }

        // Thuyền buồm
        const shipPos = cellCenter(drawShipX, drawShipY);
        drawShipSprite(shipPos.x, shipPos.y, shipAngle);

        // Hạt pháo & thông báo nổi
        for (const p of particles) {
          c.save();
          c.globalAlpha = max(0, min(1, p.life / p.maxLife));
          oval(p.x, p.y, p.r, p.r, p.col);
          c.restore();
        }
        for (const nt of popNotes) {
          c.save();
          c.globalAlpha = max(0, min(1, nt.life * 1.4));
          txt(nt.msg, nt.x, nt.y, 18, nt.col, '#082f49');
          c.restore();
        }

        end();
      }

      function drawControlPanel() {
        box(PANEL_BOX.x, PANEL_BOX.y, PANEL_BOX.w, PANEL_BOX.h, 24, '#072a4aee', '#67e8f988', 3);

        // 1. Khung Lượt, Tim & Cổ vật
        box(856, 110, 384, 68, 16, '#0b3c66', '#38bdf866', 2);
        const remTurns = max(0, maxTurns - turnsUsed);
        txt('Lượt còn: ' + remTurns + '/' + maxTurns, 956, 132, 18, remTurns <= 2 ? '#fda4af' : gold);
        for (let i = 0; i < 3; i++) {
          txt(i < lives ? '♥' : '♡', 1140 + i * 28, 132, 22, i < lives ? '#fb7185' : '#475569');
        }
        // Các slot cổ vật
        const slotW = 34;
        const totalSlotW = artifacts.length * slotW + max(0, artifacts.length - 1) * 10;
        const slotStartX = 1048 - totalSlotW * 0.5;
        for (let i = 0; i < artifacts.length; i++) {
          const sx = slotStartX + i * (slotW + 10) + slotW * 0.5;
          const got = !!(collectedMask & (1 << i));
          oval(sx, 159, 15, 15, got ? '#15803d' : '#0f172a', got ? gold : '#64748b', 2);
          if (got) {
            drawArtifactIcon(sx, 159, artifacts[i].kind, 0.56);
          } else {
            c.save();
            c.globalAlpha = 0.45;
            drawArtifactIcon(sx, 159, artifacts[i].kind, 0.5);
            c.restore();
          }
        }

        // 2. La bàn Hoa gió 8 hướng
        oval(COMP_CX, COMP_CY, 128, 128, '#083256', '#f59e0b88', 3);
        oval(COMP_CX, COMP_CY, 80, 80, '#0c4370', '#7dd3fc55', 1.8);
        // Hoa gió 8 cánh trang trí
        for (let i = 0; i < DIRS.length; i++) {
          const d = DIRS[i];
          const enabled = allowDiag || !d.diag;
          at(COMP_CX, COMP_CY, 1, d.ang);
          path('M0 -10 L58 0 L0 10 Z',
            i === selDir ? '#facc1588' : (enabled ? '#38bdf833' : '#1e293b44'));
          end();
        }
        // Kim nam châm ở tâm la bàn
        at(COMP_CX, COMP_CY, 1, needleAngle);
        path('M-14 -7 L56 0 L-14 7 Z', '#ef4444', '#ffffff', 1.8);
        path('M-52 0 L-12 -6 L-12 6 Z', '#cbd5e1', '#334155', 1.6);
        oval(0, 0, 9, 9, gold, '#0f172a', 2);
        end();

        // 8 nút hướng quanh vòng tròn
        for (let i = 0; i < DIRS.length; i++) {
          const d = DIRS[i];
          const enabled = allowDiag || !d.diag;
          const bx = COMP_CX + cos(d.ang) * COMP_R;
          const by = COMP_CY + sin(d.ang) * COMP_R;
          const active = i === selDir;
          const fillCol = active ? gold : (enabled ? '#0f4c81' : '#1e293b');
          const strokeCol = active ? '#ffffff' : (enabled ? '#7dd3fc' : '#475569');
          oval(bx, by, DIR_BTN_R, DIR_BTN_R, fillCol, strokeCol, active ? 3.2 : 2);
          txt(d.code, bx, by, 15, active ? '#082f49' : (enabled ? '#ffffff' : '#64748b'));
        }

        const selObj = DIRS[selDir];
        txt('Hướng: ' + selObj.name + ' (' + selObj.code + ')', COMP_CX, 428, 17, '#e0f2fe');

        // 3. Thanh chọn số bước hải lý (1..4)
        txt('Số hải lý (Phím 1–4):', COMP_CX, 456, 14, '#bae6fd');
        for (let st = 1; st <= 4; st++) {
          const sx = 856 + (st - 1) * 100;
          const sy = 474;
          const active = selSteps === st;
          box(sx, sy, 88, 42, 13, active ? gold : '#103e6b', active ? '#ffffff' : '#60a5fa', active ? 3 : 2);
          txt(st + ' HL', sx + 44, sy + 21, 17, active ? '#082f49' : '#ffffff');
        }

        // 4. Nút Căng buồm & Hoàn tác
        const canSail = !done && !anim && turnsUsed < maxTurns;
        box(SAIL_BTN.x, SAIL_BTN.y + 4, SAIL_BTN.w, SAIL_BTN.h, 20, '#00000044');
        box(SAIL_BTN.x, SAIL_BTN.y, SAIL_BTN.w, SAIL_BTN.h, 20,
          canSail ? '#f59e0b' : '#475569', '#ffffff', 2.5);
        txt(anim ? 'Đang lướt gió...' : '⛵ Căng buồm!', SAIL_BTN.x + SAIL_BTN.w / 2, SAIL_BTN.y + 34, 22, canSail ? '#082f49' : '#cbd5e1');

        const canUndo = !done && !anim && history.length > 0;
        box(UNDO_BTN.x, UNDO_BTN.y + 4, UNDO_BTN.w, UNDO_BTN.h, 18, '#00000044');
        box(UNDO_BTN.x, UNDO_BTN.y, UNDO_BTN.w, UNDO_BTN.h, 18,
          canUndo ? '#1e40af' : '#1e293b', canUndo ? '#93c5fd' : '#475569', 2);
        txt('↶ Lùi', UNDO_BTN.x + UNDO_BTN.w / 2, UNDO_BTN.y + 34, 17, canUndo ? '#ffffff' : '#64748b');
        if (!allowDiag) {
          txt('Chặng 1: 4 hướng chính • Chặng 2 mở 8 hướng', COMP_CX, 610, 12, '#93c5fd');
        }
      }

      return {
        draw(dt) {
          stepSim(min(0.05, dt || 0));
          const bg = ensureBg();
          if (bg) c.drawImage(bg, 0, STAGE_TOP);
          else box(0, STAGE_TOP, 1280, STAGE_BOT - STAGE_TOP, 0, '#063d6c');
          drawMap();
          drawControlPanel();
        },
        tap(x, y) {
          if (done || anim) return;
          // 1. Nút 8 hướng trên La bàn
          for (let i = 0; i < DIRS.length; i++) {
            const bx = COMP_CX + cos(DIRS[i].ang) * COMP_R;
            const by = COMP_CY + sin(DIRS[i].ang) * COMP_R;
            if (hypot(x - bx, y - by) <= DIR_BTN_R + 7) {
              setDirection(i);
              return;
            }
          }
          // 2. Chọn số bước 1..4
          if (y >= 470 && y <= 522) {
            for (let st = 1; st <= 4; st++) {
              const sx = 856 + (st - 1) * 100;
              if (x >= sx && x <= sx + 88) {
                setSteps(st);
                return;
              }
            }
          }
          // 3. Nút Căng buồm
          if (x >= SAIL_BTN.x && x <= SAIL_BTN.x + SAIL_BTN.w && y >= SAIL_BTN.y && y <= SAIL_BTN.y + SAIL_BTN.h) {
            triggerSail();
            return;
          }
          // 4. Nút Hoàn tác
          if (x >= UNDO_BTN.x && x <= UNDO_BTN.x + UNDO_BTN.w && y >= UNDO_BTN.y && y <= UNDO_BTN.y + UNDO_BTN.h) {
            triggerUndo();
            return;
          }
          // 5. Chạm trực tiếp vào bản đồ gần thuyền để tự chọn hướng & số bước
          if (x >= gridX && x <= gridX + gridW && y >= gridY && y <= gridY + gridH) {
            const gx = floor((x - gridX) / cellSize);
            const gy = floor((y - gridY) / cellSize);
            const dx = gx - shipX;
            const dy = gy - shipY;
            if (dx !== 0 || dy !== 0) {
              const sd = dx === 0 ? 0 : (dx > 0 ? 1 : -1);
              const sdy = dy === 0 ? 0 : (dy > 0 ? 1 : -1);
              const dirIdx = DIRS.findIndex(d => d.dx === sd && d.dy === sdy);
              if (dirIdx >= 0 && (allowDiag || !DIRS[dirIdx].diag)) {
                setDirection(dirIdx);
                const dist = max(abs(dx), abs(dy));
                setSteps(min(4, max(1, dist)));
              }
            }
          }
        },
        move() {},
        onkeydown(e) {
          if (done || anim) return;
          const k = (e.key || '').toLowerCase();
          if (k === 'arrowup' || k === 'w') { setDirection(0); return; }
          if (k === 'e') { setDirection(1); return; }
          if (k === 'arrowright' || k === 'd') { setDirection(2); return; }
          if (k === 'c') { setDirection(3); return; }
          if (k === 'arrowdown' || k === 's') { setDirection(4); return; }
          if (k === 'z') { setDirection(5); return; }
          if (k === 'arrowleft' || k === 'a') { setDirection(6); return; }
          if (k === 'q') { setDirection(7); return; }
          if (k === '1' || k === '2' || k === '3' || k === '4') { setSteps(Number(k)); return; }
          if (k === 'enter' || k === ' ') { triggerSail(); return; }
          if (k === 'u') { triggerUndo(); }
        },
        onkeyup() {},
        cancel() {},
        onblur() {},
        onResume() {},
        debugState() {
          return {
            levelNum: lv.num,
            levelCode: lv.code,
            shipX, shipY,
            collected: countCollected(collectedMask),
            totalArtifacts: artifacts.length,
            turnsUsed, maxTurns,
            lives,
            selDir, selSteps,
            rockHits, undoCount,
            done
          };
        }
      };
    }
  });
})();

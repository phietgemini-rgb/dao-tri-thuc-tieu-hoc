/* ============================================================================
 * ĐẢO 20 (GAME 19) — KHU VƯỜN TÁI CHẾ
 * Phân loại rác 3R, chuyển ray băng chuyền & hồi sinh cây xanh (50 màn)
 * Tương thích hoàn toàn với 10-dao/man.html (Canvas 1280x720, clip y: 90..635)
 * ============================================================================ */
(() => {
  'use strict';

  const STAGE_TOP = 90;
  const STAGE_BOT = 635;

  const BIN_META = {
    organic: { label: 'Hữu cơ',   short: 'HỮU CƠ',   hex: '#22c55e', dark: '#15803d', light: '#bbf7d0', ink: '#ffffff', sub: 'Lá, thức ăn' },
    recycle: { label: 'Tái chế',  short: 'TÁI CHẾ',  hex: '#2563eb', dark: '#1d4ed8', light: '#bfdbfe', ink: '#ffffff', sub: 'Nhựa, giấy, lon' },
    hazard:  { label: 'Nguy hại', short: 'NGUY HẠI', hex: '#ef4444', dark: '#b91c1c', light: '#fecaca', ink: '#ffffff', sub: 'Pin, đèn, hóa chất' },
    other:   { label: 'Còn lại',  short: 'CÒN LẠI',  hex: '#64748b', dark: '#334155', light: '#e2e8f0', ink: '#ffffff', sub: 'Gốm vỡ, túi bẩn' }
  };

  // Định nghĩa 3 sơ đồ băng chuyền phân nhánh chuẩn (mọi nút có tọa độ trên Canvas 1280x720)
  // Mỗi topology gồm: nodes (start, switch 0..k-1, bins 0..m-1), edges kết nối
  function getTopology(layout) {
    if (layout === 'ladder3') {
      return {
        nodes: {
          start: { x: 112, y: 428, type: 'start' },
          sw0:   { x: 356, y: 428, type: 'switch', swIdx: 0, out: ['b0', 'sw1'] },
          sw1:   { x: 684, y: 500, type: 'switch', swIdx: 1, out: ['b1', 'b2'] },
          b0:    { x: 1020, y: 292, type: 'bin', binIdx: 0 },
          b1:    { x: 1020, y: 428, type: 'bin', binIdx: 1 },
          b2:    { x: 1020, y: 564, type: 'bin', binIdx: 2 }
        },
        switches: [
          { idx: 0, nodeId: 'sw0', x: 356, y: 428, key: '1' },
          { idx: 1, nodeId: 'sw1', x: 684, y: 500, key: '2' }
        ],
        binH: 94,
        firstEdge: ['start', 'sw0']
      };
    }
    if (layout === 'ladder4') {
      return {
        nodes: {
          start: { x: 110, y: 392, type: 'start' },
          sw0:   { x: 292, y: 392, type: 'switch', swIdx: 0, out: ['b0', 'sw1'] },
          sw1:   { x: 525, y: 456, type: 'switch', swIdx: 1, out: ['b1', 'sw2'] },
          sw2:   { x: 758, y: 530, type: 'switch', swIdx: 2, out: ['b2', 'b3'] },
          b0:    { x: 1020, y: 274, type: 'bin', binIdx: 0 },
          b1:    { x: 1020, y: 377, type: 'bin', binIdx: 1 },
          b2:    { x: 1020, y: 480, type: 'bin', binIdx: 2 },
          b3:    { x: 1020, y: 583, type: 'bin', binIdx: 3 }
        },
        switches: [
          { idx: 0, nodeId: 'sw0', x: 292, y: 392, key: '1' },
          { idx: 1, nodeId: 'sw1', x: 525, y: 456, key: '2' },
          { idx: 2, nodeId: 'sw2', x: 758, y: 530, key: '3' }
        ],
        binH: 82,
        firstEdge: ['start', 'sw0']
      };
    }
    // tree4: cây nhị phân cân đối 2 tầng
    return {
      nodes: {
        start: { x: 110, y: 428, type: 'start' },
        sw0:   { x: 344, y: 428, type: 'switch', swIdx: 0, out: ['sw1', 'sw2'] },
        sw1:   { x: 668, y: 325, type: 'switch', swIdx: 1, out: ['b0', 'b1'] },
        sw2:   { x: 668, y: 531, type: 'switch', swIdx: 2, out: ['b2', 'b3'] },
        b0:    { x: 1020, y: 274, type: 'bin', binIdx: 0 },
        b1:    { x: 1020, y: 377, type: 'bin', binIdx: 1 },
        b2:    { x: 1020, y: 480, type: 'bin', binIdx: 2 },
        b3:    { x: 1020, y: 583, type: 'bin', binIdx: 3 }
      },
      switches: [
        { idx: 0, nodeId: 'sw0', x: 344, y: 428, key: '1' },
        { idx: 1, nodeId: 'sw1', x: 668, y: 325, key: '2' },
        { idx: 2, nodeId: 'sw2', x: 668, y: 531, key: '3' }
      ],
      binH: 82,
      firstEdge: ['start', 'sw0']
    };
  }

  // Tính đường đi đang được kích hoạt từ start qua trạng thái switches hiện tại
  function traceActivePath(topo, switches) {
    const visited = [];
    let curId = topo.firstEdge[0];
    let nextId = topo.firstEdge[1];
    visited.push([curId, nextId]);
    let guard = 0;
    while (nextId && guard < 10) {
      guard++;
      const node = topo.nodes[nextId];
      if (!node || node.type === 'bin') break;
      if (node.type === 'switch') {
        const st = switches[node.swIdx] ? 1 : 0;
        const target = node.out[st];
        visited.push([nextId, target]);
        nextId = target;
      } else {
        break;
      }
    }
    return { edges: visited, targetNodeId: nextId };
  }

  if (typeof names !== 'undefined' && Array.isArray(names)) {
    names[19] = 'Khu vườn tái chế';
  }
  if (typeof defaultHints !== 'undefined' && Array.isArray(defaultHints)) {
    defaultHints[19] = 'Chạm cần gạt [1]/[2]/[3] hoặc bấm phím 1, 2, 3 chuyển ray đúng thùng • Space xả nhanh';
  }
  if (typeof window !== 'undefined') {
    window.EXTRA_CATALOG_TITLES = window.EXTRA_CATALOG_TITLES || {};
    window.EXTRA_CATALOG_TITLES[19] = {
  "1": "Mầm Xanh Đầu Tiên",
  "2": "Băng Chuyền Ba Ngã",
  "3": "Vườn Chuối Tái Sinh",
  "4": "Nắng Sớm Vườn Đảo",
  "5": "Chai Nhựa Về Đúng Nhà",
  "6": "Gạt Cần Bảo Vệ Pin",
  "7": "Lá Khô Hóa Phân Xanh",
  "8": "Hộp Giấy Vào Vòng 3R",
  "9": "Thủy Tinh Lấp Lánh",
  "10": "Khu Vườn Khởi Sắc",
  "11": "Ngã Rẽ Đảo Chiều",
  "12": "Lon Nhôm Ánh Bạc",
  "13": "Bóng Đèn An Toàn",
  "14": "Sức Sống Hộp Sữa",
  "15": "Đổi Thùng Nhanh Trí",
  "16": "Lọ Hóa Chất Cẩn Trọng",
  "17": "Cánh Hoa Nở Rộ",
  "18": "Nhịp Điệu Băng Chuyền",
  "19": "Đảo Xanh Mùa Xuân",
  "20": "Hội Hoa Tái Chế",
  "21": "Mở Khóa Thùng Xám",
  "22": "Mảnh Gốm Và Thủy Tinh",
  "23": "Bốn Thùng Bốn Sắc",
  "24": "Túi Bẩn Chẳng Tái Chế",
  "25": "Tã Giấy Đường Riêng",
  "26": "Xốp Bẩn Không Tái Chế",
  "27": "Ba Cần Gạt Nhịp Nhàng",
  "28": "Vườn Đảo Bốn Mùa",
  "29": "Phục Hồi Tán Lá",
  "30": "Đại Sứ Xanh 3R",
  "31": "Cây Ray Hai Tầng",
  "32": "Ngã Ba Đổi Sắc",
  "33": "Mạch Điện Về Nguy Hại",
  "34": "Ống Hút Giấy Thân Thiện",
  "35": "Đổi Vị Trí Bốn Thùng",
  "36": "Giấy Lau Bẩn Phân Biệt",
  "37": "Keo Hóa Chất Đỏ",
  "38": "Cành Khô Đơm Bông",
  "39": "Nhánh Ray Đối Xứng",
  "40": "Khu Rừng Rực Hoa",
  "41": "Băng Chuyền Siêu Tốc",
  "42": "Thử Thách Ba Cần Gạt",
  "43": "Bình Xịt Sơn Nguy Hại",
  "44": "Mút Cũ Thùng Xám",
  "45": "Nhịp Chuyền Liên Hoàn",
  "46": "Vườn Bướm Nở Hoa",
  "47": "Gốm Vỡ Khác Thủy Tinh",
  "48": "Ắc Quy Nhỏ An Toàn",
  "49": "Tổng Duyệt Tái Chế",
  "50": "Thiên Đường Đảo Xanh"
};
  }

  function playTone(freq, dur = 0.12, type = 'sine', vol = 0.1) {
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

  const LEVELS_DATA = [{"code":"G19_L01","num":1,"stage":1,"isSafeIntro":true,"origin":"new","title":"Mầm Xanh Đầu Tiên","goal":"Phân loại đúng 5 món rác vào 3 thùng để hồi sinh khu vườn đảo","hint":"Chạm cần gạt [1]/[2] hoặc bấm phím 1, 2 để chuyển hướng ray trước khi rác qua ngã rẽ!","skillTag":"G19_S1_3R_INTRO","skillLabel":"Nhận biết 3 nhóm rác cơ bản (Hữu cơ, Tái chế, Nguy hại) và gạt cần 1–2","winRule":"Phân loại xong 5 món rác khi còn ít nhất 1 lá chắn xanh","bonusRule":"Đạt 3 sao khi không sai món nào (giữ nguyên 3 lá chắn)","seed":19001,"config":{"layout":"ladder3","bins":["organic","recycle","hazard"],"initSwitches":[0,0],"speed":80,"shields":3,"items":[{"category":"recycle","id":"news","name":"Báo cũ"},{"category":"organic","id":"egg","name":"Vỏ trứng"},{"category":"organic","id":"apple","name":"Lõi táo"},{"category":"recycle","id":"bottle","name":"Chai nhựa"},{"category":"hazard","id":"battery","name":"Pin cũ"}]},"testScript":{"actions":[{"type":"waitUntilWin","timeoutMs":20000}]}},{"code":"G19_L02","num":2,"stage":1,"isSafeIntro":false,"origin":"new","title":"Băng Chuyền Ba Ngã","goal":"Phân loại đúng 5 món rác vào 3 thùng để hồi sinh khu vườn đảo","hint":"Chạm cần gạt [1]/[2] hoặc bấm phím 1, 2 để chuyển hướng ray trước khi rác qua ngã rẽ!","skillTag":"G19_S1_3R_INTRO","skillLabel":"Nhận biết 3 nhóm rác cơ bản (Hữu cơ, Tái chế, Nguy hại) và gạt cần 1–2","winRule":"Phân loại xong 5 món rác khi còn ít nhất 1 lá chắn xanh","bonusRule":"Đạt 3 sao khi không sai món nào (giữ nguyên 3 lá chắn)","seed":19002,"config":{"layout":"ladder3","bins":["organic","recycle","hazard"],"initSwitches":[0,0],"speed":82,"shields":3,"items":[{"category":"hazard","id":"thermo","name":"Nhiệt kế cũ"},{"category":"organic","id":"rice","name":"Cơm thừa"},{"category":"hazard","id":"glue","name":"Keo độc hại"},{"category":"organic","id":"leaf","name":"Lá khô"},{"category":"recycle","id":"can","name":"Lon nhôm"}]},"testScript":{"actions":[{"type":"waitUntilWin","timeoutMs":20000}]}},{"code":"G19_L03","num":3,"stage":1,"isSafeIntro":false,"origin":"new","title":"Vườn Chuối Tái Sinh","goal":"Phân loại đúng 5 món rác vào 3 thùng để hồi sinh khu vườn đảo","hint":"Chạm cần gạt [1]/[2] hoặc bấm phím 1, 2 để chuyển hướng ray trước khi rác qua ngã rẽ!","skillTag":"G19_S1_3R_INTRO","skillLabel":"Nhận biết 3 nhóm rác cơ bản (Hữu cơ, Tái chế, Nguy hại) và gạt cần 1–2","winRule":"Phân loại xong 5 món rác khi còn ít nhất 1 lá chắn xanh","bonusRule":"Đạt 3 sao khi không sai món nào (giữ nguyên 3 lá chắn)","seed":19003,"config":{"layout":"ladder3","bins":["organic","recycle","hazard"],"initSwitches":[0,0],"speed":84,"shields":3,"items":[{"category":"hazard","id":"thermo","name":"Nhiệt kế cũ"},{"category":"organic","id":"banana","name":"Vỏ chuối"},{"category":"hazard","id":"circuit","name":"Mạch điện"},{"category":"recycle","id":"can","name":"Lon nhôm"},{"category":"organic","id":"orange","name":"Vỏ cam"}]},"testScript":{"actions":[{"type":"waitUntilWin","timeoutMs":20000}]}},{"code":"G19_L04","num":4,"stage":1,"isSafeIntro":false,"origin":"new","title":"Nắng Sớm Vườn Đảo","goal":"Phân loại đúng 6 món rác vào 3 thùng để hồi sinh khu vườn đảo","hint":"Chạm cần gạt [1]/[2] hoặc bấm phím 1, 2 để chuyển hướng ray trước khi rác qua ngã rẽ!","skillTag":"G19_S1_3R_INTRO","skillLabel":"Nhận biết 3 nhóm rác cơ bản (Hữu cơ, Tái chế, Nguy hại) và gạt cần 1–2","winRule":"Phân loại xong 6 món rác khi còn ít nhất 1 lá chắn xanh","bonusRule":"Đạt 3 sao khi không sai món nào (giữ nguyên 3 lá chắn)","seed":19004,"config":{"layout":"ladder3","bins":["organic","recycle","hazard"],"initSwitches":[0,0],"speed":85,"shields":3,"items":[{"category":"organic","id":"apple","name":"Lõi táo"},{"category":"organic","id":"rice","name":"Cơm thừa"},{"category":"hazard","id":"accu","name":"Ắc quy nhỏ"},{"category":"recycle","id":"straw","name":"Ống hút giấy"},{"category":"recycle","id":"glass","name":"Lọ thủy tinh"},{"category":"organic","id":"banana","name":"Vỏ chuối"}]},"testScript":{"actions":[{"type":"waitUntilWin","timeoutMs":20000}]}},{"code":"G19_L05","num":5,"stage":1,"isSafeIntro":false,"origin":"new","title":"Chai Nhựa Về Đúng Nhà","goal":"Phân loại đúng 6 món rác vào 3 thùng để hồi sinh khu vườn đảo","hint":"Chạm cần gạt [1]/[2] hoặc bấm phím 1, 2 để chuyển hướng ray trước khi rác qua ngã rẽ!","skillTag":"G19_S1_3R_INTRO","skillLabel":"Nhận biết 3 nhóm rác cơ bản (Hữu cơ, Tái chế, Nguy hại) và gạt cần 1–2","winRule":"Phân loại xong 6 món rác khi còn ít nhất 1 lá chắn xanh","bonusRule":"Đạt 3 sao khi không sai món nào (giữ nguyên 3 lá chắn)","seed":19005,"config":{"layout":"ladder3","bins":["organic","recycle","hazard"],"initSwitches":[0,0],"speed":87,"shields":3,"items":[{"category":"hazard","id":"spray","name":"Bình xịt sơn"},{"category":"organic","id":"tea","name":"Bã trà"},{"category":"recycle","id":"box","name":"Hộp giấy"},{"category":"hazard","id":"spray","name":"Bình xịt sơn"},{"category":"hazard","id":"battery","name":"Pin cũ"},{"category":"hazard","id":"glue","name":"Keo độc hại"}]},"testScript":{"actions":[{"type":"waitUntilWin","timeoutMs":20000}]}},{"code":"G19_L06","num":6,"stage":1,"isSafeIntro":false,"origin":"new","title":"Gạt Cần Bảo Vệ Pin","goal":"Phân loại đúng 6 món rác vào 3 thùng để hồi sinh khu vườn đảo","hint":"Chạm cần gạt [1]/[2] hoặc bấm phím 1, 2 để chuyển hướng ray trước khi rác qua ngã rẽ!","skillTag":"G19_S1_3R_INTRO","skillLabel":"Nhận biết 3 nhóm rác cơ bản (Hữu cơ, Tái chế, Nguy hại) và gạt cần 1–2","winRule":"Phân loại xong 6 món rác khi còn ít nhất 1 lá chắn xanh","bonusRule":"Đạt 3 sao khi không sai món nào (giữ nguyên 3 lá chắn)","seed":19006,"config":{"layout":"ladder3","bins":["organic","recycle","hazard"],"initSwitches":[0,0],"speed":89,"shields":3,"items":[{"category":"hazard","id":"circuit","name":"Mạch điện"},{"category":"recycle","id":"can","name":"Lon nhôm"},{"category":"organic","id":"leaf","name":"Lá khô"},{"category":"hazard","id":"glue","name":"Keo độc hại"},{"category":"recycle","id":"box","name":"Hộp giấy"},{"category":"organic","id":"fishbone","name":"Xương cá"}]},"testScript":{"actions":[{"type":"waitUntilWin","timeoutMs":20000}]}},{"code":"G19_L07","num":7,"stage":1,"isSafeIntro":false,"origin":"new","title":"Lá Khô Hóa Phân Xanh","goal":"Phân loại đúng 6 món rác vào 3 thùng để hồi sinh khu vườn đảo","hint":"Chạm cần gạt [1]/[2] hoặc bấm phím 1, 2 để chuyển hướng ray trước khi rác qua ngã rẽ!","skillTag":"G19_S1_3R_INTRO","skillLabel":"Nhận biết 3 nhóm rác cơ bản (Hữu cơ, Tái chế, Nguy hại) và gạt cần 1–2","winRule":"Phân loại xong 6 món rác khi còn ít nhất 1 lá chắn xanh","bonusRule":"Đạt 3 sao khi không sai món nào (giữ nguyên 3 lá chắn)","seed":19007,"config":{"layout":"ladder3","bins":["organic","recycle","hazard"],"initSwitches":[0,0],"speed":91,"shields":3,"items":[{"category":"hazard","id":"pesticide","name":"Lọ hóa chất"},{"category":"recycle","id":"news","name":"Báo cũ"},{"category":"recycle","id":"straw","name":"Ống hút giấy"},{"category":"organic","id":"apple","name":"Lõi táo"},{"category":"recycle","id":"milkbox","name":"Hộp sữa giấy"},{"category":"hazard","id":"circuit","name":"Mạch điện"}]},"testScript":{"actions":[{"type":"waitUntilWin","timeoutMs":20000}]}},{"code":"G19_L08","num":8,"stage":1,"isSafeIntro":false,"origin":"new","title":"Hộp Giấy Vào Vòng 3R","goal":"Phân loại đúng 7 món rác vào 3 thùng để hồi sinh khu vườn đảo","hint":"Chạm cần gạt [1]/[2] hoặc bấm phím 1, 2 để chuyển hướng ray trước khi rác qua ngã rẽ!","skillTag":"G19_S1_3R_INTRO","skillLabel":"Nhận biết 3 nhóm rác cơ bản (Hữu cơ, Tái chế, Nguy hại) và gạt cần 1–2","winRule":"Phân loại xong 7 món rác khi còn ít nhất 1 lá chắn xanh","bonusRule":"Đạt 3 sao khi không sai món nào (giữ nguyên 3 lá chắn)","seed":19008,"config":{"layout":"ladder3","bins":["organic","recycle","hazard"],"initSwitches":[0,0],"speed":93,"shields":3,"items":[{"category":"recycle","id":"news","name":"Báo cũ"},{"category":"hazard","id":"bulb","name":"Bóng đèn"},{"category":"recycle","id":"milkbox","name":"Hộp sữa giấy"},{"category":"organic","id":"apple","name":"Lõi táo"},{"category":"recycle","id":"bottle","name":"Chai nhựa"},{"category":"organic","id":"fishbone","name":"Xương cá"},{"category":"hazard","id":"spray","name":"Bình xịt sơn"}]},"testScript":{"actions":[{"type":"waitUntilWin","timeoutMs":20000}]}},{"code":"G19_L09","num":9,"stage":1,"isSafeIntro":false,"origin":"new","title":"Thủy Tinh Lấp Lánh","goal":"Phân loại đúng 7 món rác vào 3 thùng để hồi sinh khu vườn đảo","hint":"Chạm cần gạt [1]/[2] hoặc bấm phím 1, 2 để chuyển hướng ray trước khi rác qua ngã rẽ!","skillTag":"G19_S1_3R_INTRO","skillLabel":"Nhận biết 3 nhóm rác cơ bản (Hữu cơ, Tái chế, Nguy hại) và gạt cần 1–2","winRule":"Phân loại xong 7 món rác khi còn ít nhất 1 lá chắn xanh","bonusRule":"Đạt 3 sao khi không sai món nào (giữ nguyên 3 lá chắn)","seed":19009,"config":{"layout":"ladder3","bins":["organic","recycle","hazard"],"initSwitches":[0,0],"speed":94,"shields":3,"items":[{"category":"hazard","id":"bulb","name":"Bóng đèn"},{"category":"recycle","id":"milkbox","name":"Hộp sữa giấy"},{"category":"recycle","id":"box","name":"Hộp giấy"},{"category":"organic","id":"fishbone","name":"Xương cá"},{"category":"recycle","id":"news","name":"Báo cũ"},{"category":"hazard","id":"circuit","name":"Mạch điện"},{"category":"recycle","id":"cardboard","name":"Thùng bìa"}]},"testScript":{"actions":[{"type":"waitUntilWin","timeoutMs":20000}]}},{"code":"G19_L10","num":10,"stage":1,"isSafeIntro":false,"origin":"new","title":"Khu Vườn Khởi Sắc","goal":"Phân loại đúng 7 món rác vào 3 thùng để hồi sinh khu vườn đảo","hint":"Chạm cần gạt [1]/[2] hoặc bấm phím 1, 2 để chuyển hướng ray trước khi rác qua ngã rẽ!","skillTag":"G19_S1_3R_INTRO","skillLabel":"Nhận biết 3 nhóm rác cơ bản (Hữu cơ, Tái chế, Nguy hại) và gạt cần 1–2","winRule":"Phân loại xong 7 món rác khi còn ít nhất 1 lá chắn xanh","bonusRule":"Đạt 3 sao khi không sai món nào (giữ nguyên 3 lá chắn)","seed":19010,"config":{"layout":"ladder3","bins":["organic","recycle","hazard"],"initSwitches":[0,0],"speed":96,"shields":3,"items":[{"category":"recycle","id":"box","name":"Hộp giấy"},{"category":"recycle","id":"milkbox","name":"Hộp sữa giấy"},{"category":"organic","id":"orange","name":"Vỏ cam"},{"category":"organic","id":"tea","name":"Bã trà"},{"category":"hazard","id":"accu","name":"Ắc quy nhỏ"},{"category":"organic","id":"rice","name":"Cơm thừa"},{"category":"organic","id":"banana","name":"Vỏ chuối"}]},"testScript":{"actions":[{"type":"waitUntilWin","timeoutMs":20000}]}},{"code":"G19_L11","num":11,"stage":2,"isSafeIntro":false,"origin":"new","title":"Ngã Rẽ Đảo Chiều","goal":"Phân loại đúng 7 món rác vào 3 thùng để hồi sinh khu vườn đảo","hint":"Quan sát màu thùng đang thay đổi vị trí! Bấm Space để xả nhanh khi ray đã đúng!","skillTag":"G19_S2_3R_SWAP","skillLabel":"Phân loại nhanh 3 nhóm rác khi vị trí thùng thay đổi trên băng chuyền","winRule":"Phân loại xong 7 món rác khi còn ít nhất 1 lá chắn xanh","bonusRule":"Đạt 3 sao khi không sai món nào (giữ nguyên 3 lá chắn)","seed":19011,"config":{"layout":"ladder3","bins":["organic","recycle","hazard"],"initSwitches":[1,0],"speed":96,"shields":3,"items":[{"category":"hazard","id":"accu","name":"Ắc quy nhỏ"},{"category":"hazard","id":"bulb","name":"Bóng đèn"},{"category":"organic","id":"orange","name":"Vỏ cam"},{"category":"recycle","id":"bottle","name":"Chai nhựa"},{"category":"hazard","id":"thermo","name":"Nhiệt kế cũ"},{"category":"recycle","id":"glass","name":"Lọ thủy tinh"},{"category":"organic","id":"tea","name":"Bã trà"}]},"testScript":{"actions":[{"type":"waitUntilWin","timeoutMs":20000}]}},{"code":"G19_L12","num":12,"stage":2,"isSafeIntro":false,"origin":"new","title":"Lon Nhôm Ánh Bạc","goal":"Phân loại đúng 7 món rác vào 3 thùng để hồi sinh khu vườn đảo","hint":"Quan sát màu thùng đang thay đổi vị trí! Bấm Space để xả nhanh khi ray đã đúng!","skillTag":"G19_S2_3R_SWAP","skillLabel":"Phân loại nhanh 3 nhóm rác khi vị trí thùng thay đổi trên băng chuyền","winRule":"Phân loại xong 7 món rác khi còn ít nhất 1 lá chắn xanh","bonusRule":"Đạt 3 sao khi không sai món nào (giữ nguyên 3 lá chắn)","seed":19012,"config":{"layout":"ladder3","bins":["organic","recycle","hazard"],"initSwitches":[0,1],"speed":98,"shields":3,"items":[{"category":"organic","id":"egg","name":"Vỏ trứng"},{"category":"recycle","id":"news","name":"Báo cũ"},{"category":"recycle","id":"news","name":"Báo cũ"},{"category":"recycle","id":"can","name":"Lon nhôm"},{"category":"hazard","id":"glue","name":"Keo độc hại"},{"category":"hazard","id":"accu","name":"Ắc quy nhỏ"},{"category":"organic","id":"egg","name":"Vỏ trứng"}]},"testScript":{"actions":[{"type":"waitUntilWin","timeoutMs":20000}]}},{"code":"G19_L13","num":13,"stage":2,"isSafeIntro":false,"origin":"new","title":"Bóng Đèn An Toàn","goal":"Phân loại đúng 8 món rác vào 3 thùng để hồi sinh khu vườn đảo","hint":"Quan sát màu thùng đang thay đổi vị trí! Bấm Space để xả nhanh khi ray đã đúng!","skillTag":"G19_S2_3R_SWAP","skillLabel":"Phân loại nhanh 3 nhóm rác khi vị trí thùng thay đổi trên băng chuyền","winRule":"Phân loại xong 8 món rác khi còn ít nhất 1 lá chắn xanh","bonusRule":"Đạt 3 sao khi không sai món nào (giữ nguyên 3 lá chắn)","seed":19013,"config":{"layout":"ladder3","bins":["organic","hazard","recycle"],"initSwitches":[1,0],"speed":100,"shields":3,"items":[{"category":"hazard","id":"bulb","name":"Bóng đèn"},{"category":"recycle","id":"news","name":"Báo cũ"},{"category":"recycle","id":"glass","name":"Lọ thủy tinh"},{"category":"hazard","id":"pesticide","name":"Lọ hóa chất"},{"category":"organic","id":"leaf","name":"Lá khô"},{"category":"hazard","id":"accu","name":"Ắc quy nhỏ"},{"category":"hazard","id":"circuit","name":"Mạch điện"},{"category":"recycle","id":"news","name":"Báo cũ"}]},"testScript":{"actions":[{"type":"waitUntilWin","timeoutMs":20000}]}},{"code":"G19_L14","num":14,"stage":2,"isSafeIntro":false,"origin":"new","title":"Sức Sống Hộp Sữa","goal":"Phân loại đúng 8 món rác vào 3 thùng để hồi sinh khu vườn đảo","hint":"Quan sát màu thùng đang thay đổi vị trí! Bấm Space để xả nhanh khi ray đã đúng!","skillTag":"G19_S2_3R_SWAP","skillLabel":"Phân loại nhanh 3 nhóm rác khi vị trí thùng thay đổi trên băng chuyền","winRule":"Phân loại xong 8 món rác khi còn ít nhất 1 lá chắn xanh","bonusRule":"Đạt 3 sao khi không sai món nào (giữ nguyên 3 lá chắn)","seed":19014,"config":{"layout":"ladder3","bins":["recycle","organic","hazard"],"initSwitches":[0,1],"speed":102,"shields":3,"items":[{"category":"hazard","id":"glue","name":"Keo độc hại"},{"category":"recycle","id":"box","name":"Hộp giấy"},{"category":"hazard","id":"thermo","name":"Nhiệt kế cũ"},{"category":"organic","id":"leaf","name":"Lá khô"},{"category":"organic","id":"orange","name":"Vỏ cam"},{"category":"recycle","id":"news","name":"Báo cũ"},{"category":"organic","id":"rice","name":"Cơm thừa"},{"category":"organic","id":"rice","name":"Cơm thừa"}]},"testScript":{"actions":[{"type":"waitUntilWin","timeoutMs":20000}]}},{"code":"G19_L15","num":15,"stage":2,"isSafeIntro":false,"origin":"new","title":"Đổi Thùng Nhanh Trí","goal":"Phân loại đúng 8 món rác vào 3 thùng để hồi sinh khu vườn đảo","hint":"Quan sát màu thùng đang thay đổi vị trí! Bấm Space để xả nhanh khi ray đã đúng!","skillTag":"G19_S2_3R_SWAP","skillLabel":"Phân loại nhanh 3 nhóm rác khi vị trí thùng thay đổi trên băng chuyền","winRule":"Phân loại xong 8 món rác khi còn ít nhất 1 lá chắn xanh","bonusRule":"Đạt 3 sao khi không sai món nào (giữ nguyên 3 lá chắn)","seed":19015,"config":{"layout":"ladder3","bins":["hazard","organic","recycle"],"initSwitches":[1,0],"speed":104,"shields":3,"items":[{"category":"hazard","id":"glue","name":"Keo độc hại"},{"category":"recycle","id":"bottle","name":"Chai nhựa"},{"category":"organic","id":"egg","name":"Vỏ trứng"},{"category":"organic","id":"orange","name":"Vỏ cam"},{"category":"recycle","id":"glass","name":"Lọ thủy tinh"},{"category":"organic","id":"leaf","name":"Lá khô"},{"category":"organic","id":"rice","name":"Cơm thừa"},{"category":"hazard","id":"thermo","name":"Nhiệt kế cũ"}]},"testScript":{"actions":[{"type":"waitUntilWin","timeoutMs":20000}]}},{"code":"G19_L16","num":16,"stage":2,"isSafeIntro":false,"origin":"new","title":"Lọ Hóa Chất Cẩn Trọng","goal":"Phân loại đúng 9 món rác vào 3 thùng để hồi sinh khu vườn đảo","hint":"Quan sát màu thùng đang thay đổi vị trí! Bấm Space để xả nhanh khi ray đã đúng!","skillTag":"G19_S2_3R_SWAP","skillLabel":"Phân loại nhanh 3 nhóm rác khi vị trí thùng thay đổi trên băng chuyền","winRule":"Phân loại xong 9 món rác khi còn ít nhất 1 lá chắn xanh","bonusRule":"Đạt 3 sao khi không sai món nào (giữ nguyên 3 lá chắn)","seed":19016,"config":{"layout":"ladder3","bins":["recycle","hazard","organic"],"initSwitches":[0,1],"speed":106,"shields":3,"items":[{"category":"organic","id":"tea","name":"Bã trà"},{"category":"organic","id":"egg","name":"Vỏ trứng"},{"category":"recycle","id":"cardboard","name":"Thùng bìa"},{"category":"recycle","id":"straw","name":"Ống hút giấy"},{"category":"hazard","id":"thermo","name":"Nhiệt kế cũ"},{"category":"recycle","id":"box","name":"Hộp giấy"},{"category":"recycle","id":"milkbox","name":"Hộp sữa giấy"},{"category":"organic","id":"rice","name":"Cơm thừa"},{"category":"hazard","id":"spray","name":"Bình xịt sơn"}]},"testScript":{"actions":[{"type":"waitUntilWin","timeoutMs":20000}]}},{"code":"G19_L17","num":17,"stage":2,"isSafeIntro":false,"origin":"new","title":"Cánh Hoa Nở Rộ","goal":"Phân loại đúng 9 món rác vào 3 thùng để hồi sinh khu vườn đảo","hint":"Quan sát màu thùng đang thay đổi vị trí! Bấm Space để xả nhanh khi ray đã đúng!","skillTag":"G19_S2_3R_SWAP","skillLabel":"Phân loại nhanh 3 nhóm rác khi vị trí thùng thay đổi trên băng chuyền","winRule":"Phân loại xong 9 món rác khi còn ít nhất 1 lá chắn xanh","bonusRule":"Đạt 3 sao khi không sai món nào (giữ nguyên 3 lá chắn)","seed":19017,"config":{"layout":"ladder3","bins":["organic","recycle","hazard"],"initSwitches":[1,0],"speed":108,"shields":3,"items":[{"category":"hazard","id":"glue","name":"Keo độc hại"},{"category":"recycle","id":"cardboard","name":"Thùng bìa"},{"category":"recycle","id":"glass","name":"Lọ thủy tinh"},{"category":"organic","id":"banana","name":"Vỏ chuối"},{"category":"organic","id":"egg","name":"Vỏ trứng"},{"category":"recycle","id":"can","name":"Lon nhôm"},{"category":"recycle","id":"box","name":"Hộp giấy"},{"category":"hazard","id":"spray","name":"Bình xịt sơn"},{"category":"hazard","id":"glue","name":"Keo độc hại"}]},"testScript":{"actions":[{"type":"waitUntilWin","timeoutMs":20000}]}},{"code":"G19_L18","num":18,"stage":2,"isSafeIntro":false,"origin":"new","title":"Nhịp Điệu Băng Chuyền","goal":"Phân loại đúng 9 món rác vào 3 thùng để hồi sinh khu vườn đảo","hint":"Quan sát màu thùng đang thay đổi vị trí! Bấm Space để xả nhanh khi ray đã đúng!","skillTag":"G19_S2_3R_SWAP","skillLabel":"Phân loại nhanh 3 nhóm rác khi vị trí thùng thay đổi trên băng chuyền","winRule":"Phân loại xong 9 món rác khi còn ít nhất 1 lá chắn xanh","bonusRule":"Đạt 3 sao khi không sai món nào (giữ nguyên 3 lá chắn)","seed":19018,"config":{"layout":"ladder3","bins":["organic","recycle","hazard"],"initSwitches":[0,1],"speed":110,"shields":3,"items":[{"category":"hazard","id":"thermo","name":"Nhiệt kế cũ"},{"category":"recycle","id":"glass","name":"Lọ thủy tinh"},{"category":"recycle","id":"can","name":"Lon nhôm"},{"category":"organic","id":"tea","name":"Bã trà"},{"category":"organic","id":"leaf","name":"Lá khô"},{"category":"hazard","id":"glue","name":"Keo độc hại"},{"category":"hazard","id":"circuit","name":"Mạch điện"},{"category":"organic","id":"apple","name":"Lõi táo"},{"category":"recycle","id":"news","name":"Báo cũ"}]},"testScript":{"actions":[{"type":"waitUntilWin","timeoutMs":20000}]}},{"code":"G19_L19","num":19,"stage":2,"isSafeIntro":false,"origin":"new","title":"Đảo Xanh Mùa Xuân","goal":"Phân loại đúng 9 món rác vào 3 thùng để hồi sinh khu vườn đảo","hint":"Quan sát màu thùng đang thay đổi vị trí! Bấm Space để xả nhanh khi ray đã đúng!","skillTag":"G19_S2_3R_SWAP","skillLabel":"Phân loại nhanh 3 nhóm rác khi vị trí thùng thay đổi trên băng chuyền","winRule":"Phân loại xong 9 món rác khi còn ít nhất 1 lá chắn xanh","bonusRule":"Đạt 3 sao khi không sai món nào (giữ nguyên 3 lá chắn)","seed":19019,"config":{"layout":"ladder3","bins":["organic","hazard","recycle"],"initSwitches":[1,0],"speed":112,"shields":3,"items":[{"category":"organic","id":"rice","name":"Cơm thừa"},{"category":"recycle","id":"cardboard","name":"Thùng bìa"},{"category":"hazard","id":"bulb","name":"Bóng đèn"},{"category":"hazard","id":"thermo","name":"Nhiệt kế cũ"},{"category":"hazard","id":"pesticide","name":"Lọ hóa chất"},{"category":"recycle","id":"glass","name":"Lọ thủy tinh"},{"category":"hazard","id":"circuit","name":"Mạch điện"},{"category":"organic","id":"fishbone","name":"Xương cá"},{"category":"recycle","id":"straw","name":"Ống hút giấy"}]},"testScript":{"actions":[{"type":"waitUntilWin","timeoutMs":20000}]}},{"code":"G19_L20","num":20,"stage":2,"isSafeIntro":false,"origin":"new","title":"Hội Hoa Tái Chế","goal":"Phân loại đúng 9 món rác vào 3 thùng để hồi sinh khu vườn đảo","hint":"Quan sát màu thùng đang thay đổi vị trí! Bấm Space để xả nhanh khi ray đã đúng!","skillTag":"G19_S2_3R_SWAP","skillLabel":"Phân loại nhanh 3 nhóm rác khi vị trí thùng thay đổi trên băng chuyền","winRule":"Phân loại xong 9 món rác khi còn ít nhất 1 lá chắn xanh","bonusRule":"Đạt 3 sao khi không sai món nào (giữ nguyên 3 lá chắn)","seed":19020,"config":{"layout":"ladder3","bins":["recycle","organic","hazard"],"initSwitches":[0,1],"speed":114,"shields":3,"items":[{"category":"hazard","id":"thermo","name":"Nhiệt kế cũ"},{"category":"organic","id":"tea","name":"Bã trà"},{"category":"hazard","id":"spray","name":"Bình xịt sơn"},{"category":"recycle","id":"can","name":"Lon nhôm"},{"category":"recycle","id":"cardboard","name":"Thùng bìa"},{"category":"hazard","id":"spray","name":"Bình xịt sơn"},{"category":"organic","id":"egg","name":"Vỏ trứng"},{"category":"recycle","id":"can","name":"Lon nhôm"},{"category":"recycle","id":"glass","name":"Lọ thủy tinh"}]},"testScript":{"actions":[{"type":"waitUntilWin","timeoutMs":20000}]}},{"code":"G19_L21","num":21,"stage":3,"isSafeIntro":false,"origin":"new","title":"Mở Khóa Thùng Xám","goal":"Phân loại đúng 8 món rác vào 4 thùng để hồi sinh khu vườn đảo","hint":"Phân biệt rác Còn lại (gốm vỡ, túi bẩn) vào thùng Xám • Phím 1, 2, 3 gạt ray!","skillTag":"G19_S3_4BINS_LADDER","skillLabel":"Mở rộng phân loại 4 nhóm (thêm Còn lại - Xám) qua 3 cần gạt 1–2–3","winRule":"Phân loại xong 8 món rác khi còn ít nhất 1 lá chắn xanh","bonusRule":"Đạt 3 sao khi không sai món nào (giữ nguyên 4 lá chắn)","seed":19021,"config":{"layout":"ladder4","bins":["organic","recycle","hazard","other"],"initSwitches":[0,1,0],"speed":108,"shields":4,"items":[{"category":"organic","id":"leaf","name":"Lá khô"},{"category":"other","id":"sponge","name":"Mút cũ"},{"category":"organic","id":"egg","name":"Vỏ trứng"},{"category":"recycle","id":"can","name":"Lon nhôm"},{"category":"other","id":"tape","name":"Băng keo"},{"category":"organic","id":"fishbone","name":"Xương cá"},{"category":"hazard","id":"thermo","name":"Nhiệt kế cũ"},{"category":"hazard","id":"spray","name":"Bình xịt sơn"}]},"testScript":{"actions":[{"type":"waitUntilWin","timeoutMs":20000}]}},{"code":"G19_L22","num":22,"stage":3,"isSafeIntro":false,"origin":"new","title":"Mảnh Gốm Và Thủy Tinh","goal":"Phân loại đúng 8 món rác vào 4 thùng để hồi sinh khu vườn đảo","hint":"Phân biệt rác Còn lại (gốm vỡ, túi bẩn) vào thùng Xám • Phím 1, 2, 3 gạt ray!","skillTag":"G19_S3_4BINS_LADDER","skillLabel":"Mở rộng phân loại 4 nhóm (thêm Còn lại - Xám) qua 3 cần gạt 1–2–3","winRule":"Phân loại xong 8 món rác khi còn ít nhất 1 lá chắn xanh","bonusRule":"Đạt 3 sao khi không sai món nào (giữ nguyên 4 lá chắn)","seed":19022,"config":{"layout":"ladder4","bins":["organic","recycle","hazard","other"],"initSwitches":[0,1,0],"speed":110,"shields":4,"items":[{"category":"organic","id":"apple","name":"Lõi táo"},{"category":"hazard","id":"thermo","name":"Nhiệt kế cũ"},{"category":"other","id":"dirtybag","name":"Túi bẩn"},{"category":"hazard","id":"accu","name":"Ắc quy nhỏ"},{"category":"hazard","id":"thermo","name":"Nhiệt kế cũ"},{"category":"recycle","id":"cardboard","name":"Thùng bìa"},{"category":"recycle","id":"cardboard","name":"Thùng bìa"},{"category":"hazard","id":"accu","name":"Ắc quy nhỏ"}]},"testScript":{"actions":[{"type":"waitUntilWin","timeoutMs":20000}]}},{"code":"G19_L23","num":23,"stage":3,"isSafeIntro":false,"origin":"new","title":"Bốn Thùng Bốn Sắc","goal":"Phân loại đúng 9 món rác vào 4 thùng để hồi sinh khu vườn đảo","hint":"Phân biệt rác Còn lại (gốm vỡ, túi bẩn) vào thùng Xám • Phím 1, 2, 3 gạt ray!","skillTag":"G19_S3_4BINS_LADDER","skillLabel":"Mở rộng phân loại 4 nhóm (thêm Còn lại - Xám) qua 3 cần gạt 1–2–3","winRule":"Phân loại xong 9 món rác khi còn ít nhất 1 lá chắn xanh","bonusRule":"Đạt 3 sao khi không sai món nào (giữ nguyên 4 lá chắn)","seed":19023,"config":{"layout":"ladder4","bins":["recycle","organic","hazard","other"],"initSwitches":[0,1,0],"speed":112,"shields":4,"items":[{"category":"organic","id":"orange","name":"Vỏ cam"},{"category":"other","id":"foam","name":"Xốp bẩn"},{"category":"organic","id":"leaf","name":"Lá khô"},{"category":"recycle","id":"milkbox","name":"Hộp sữa giấy"},{"category":"hazard","id":"accu","name":"Ắc quy nhỏ"},{"category":"organic","id":"fishbone","name":"Xương cá"},{"category":"other","id":"tape","name":"Băng keo"},{"category":"organic","id":"egg","name":"Vỏ trứng"},{"category":"hazard","id":"bulb","name":"Bóng đèn"}]},"testScript":{"actions":[{"type":"waitUntilWin","timeoutMs":20000}]}},{"code":"G19_L24","num":24,"stage":3,"isSafeIntro":false,"origin":"new","title":"Túi Bẩn Chẳng Tái Chế","goal":"Phân loại đúng 9 món rác vào 4 thùng để hồi sinh khu vườn đảo","hint":"Phân biệt rác Còn lại (gốm vỡ, túi bẩn) vào thùng Xám • Phím 1, 2, 3 gạt ray!","skillTag":"G19_S3_4BINS_LADDER","skillLabel":"Mở rộng phân loại 4 nhóm (thêm Còn lại - Xám) qua 3 cần gạt 1–2–3","winRule":"Phân loại xong 9 món rác khi còn ít nhất 1 lá chắn xanh","bonusRule":"Đạt 3 sao khi không sai món nào (giữ nguyên 4 lá chắn)","seed":19024,"config":{"layout":"ladder4","bins":["organic","recycle","hazard","other"],"initSwitches":[0,1,0],"speed":114,"shields":4,"items":[{"category":"recycle","id":"milkbox","name":"Hộp sữa giấy"},{"category":"other","id":"diaper","name":"Tã giấy"},{"category":"hazard","id":"pesticide","name":"Lọ hóa chất"},{"category":"recycle","id":"milkbox","name":"Hộp sữa giấy"},{"category":"organic","id":"leaf","name":"Lá khô"},{"category":"recycle","id":"cardboard","name":"Thùng bìa"},{"category":"other","id":"tape","name":"Băng keo"},{"category":"other","id":"dirtybag","name":"Túi bẩn"},{"category":"hazard","id":"bulb","name":"Bóng đèn"}]},"testScript":{"actions":[{"type":"waitUntilWin","timeoutMs":20000}]}},{"code":"G19_L25","num":25,"stage":3,"isSafeIntro":false,"origin":"new","title":"Tã Giấy Đường Riêng","goal":"Phân loại đúng 9 món rác vào 4 thùng để hồi sinh khu vườn đảo","hint":"Phân biệt rác Còn lại (gốm vỡ, túi bẩn) vào thùng Xám • Phím 1, 2, 3 gạt ray!","skillTag":"G19_S3_4BINS_LADDER","skillLabel":"Mở rộng phân loại 4 nhóm (thêm Còn lại - Xám) qua 3 cần gạt 1–2–3","winRule":"Phân loại xong 9 món rác khi còn ít nhất 1 lá chắn xanh","bonusRule":"Đạt 3 sao khi không sai món nào (giữ nguyên 4 lá chắn)","seed":19025,"config":{"layout":"ladder4","bins":["organic","recycle","other","hazard"],"initSwitches":[0,1,0],"speed":116,"shields":4,"items":[{"category":"recycle","id":"straw","name":"Ống hút giấy"},{"category":"other","id":"diaper","name":"Tã giấy"},{"category":"organic","id":"fishbone","name":"Xương cá"},{"category":"other","id":"diaper","name":"Tã giấy"},{"category":"hazard","id":"circuit","name":"Mạch điện"},{"category":"organic","id":"egg","name":"Vỏ trứng"},{"category":"hazard","id":"accu","name":"Ắc quy nhỏ"},{"category":"recycle","id":"straw","name":"Ống hút giấy"},{"category":"hazard","id":"spray","name":"Bình xịt sơn"}]},"testScript":{"actions":[{"type":"waitUntilWin","timeoutMs":20000}]}},{"code":"G19_L26","num":26,"stage":3,"isSafeIntro":false,"origin":"new","title":"Xốp Bẩn Không Tái Chế","goal":"Phân loại đúng 10 món rác vào 4 thùng để hồi sinh khu vườn đảo","hint":"Phân biệt rác Còn lại (gốm vỡ, túi bẩn) vào thùng Xám • Phím 1, 2, 3 gạt ray!","skillTag":"G19_S3_4BINS_LADDER","skillLabel":"Mở rộng phân loại 4 nhóm (thêm Còn lại - Xám) qua 3 cần gạt 1–2–3","winRule":"Phân loại xong 10 món rác khi còn ít nhất 1 lá chắn xanh","bonusRule":"Đạt 3 sao khi không sai món nào (giữ nguyên 4 lá chắn)","seed":19026,"config":{"layout":"ladder4","bins":["recycle","organic","hazard","other"],"initSwitches":[0,1,0],"speed":118,"shields":4,"items":[{"category":"other","id":"diaper","name":"Tã giấy"},{"category":"organic","id":"leaf","name":"Lá khô"},{"category":"organic","id":"egg","name":"Vỏ trứng"},{"category":"recycle","id":"bottle","name":"Chai nhựa"},{"category":"organic","id":"tea","name":"Bã trà"},{"category":"other","id":"sponge","name":"Mút cũ"},{"category":"hazard","id":"thermo","name":"Nhiệt kế cũ"},{"category":"organic","id":"leaf","name":"Lá khô"},{"category":"recycle","id":"straw","name":"Ống hút giấy"},{"category":"other","id":"sponge","name":"Mút cũ"}]},"testScript":{"actions":[{"type":"waitUntilWin","timeoutMs":20000}]}},{"code":"G19_L27","num":27,"stage":3,"isSafeIntro":false,"origin":"new","title":"Ba Cần Gạt Nhịp Nhàng","goal":"Phân loại đúng 10 món rác vào 4 thùng để hồi sinh khu vườn đảo","hint":"Phân biệt rác Còn lại (gốm vỡ, túi bẩn) vào thùng Xám • Phím 1, 2, 3 gạt ray!","skillTag":"G19_S3_4BINS_LADDER","skillLabel":"Mở rộng phân loại 4 nhóm (thêm Còn lại - Xám) qua 3 cần gạt 1–2–3","winRule":"Phân loại xong 10 món rác khi còn ít nhất 1 lá chắn xanh","bonusRule":"Đạt 3 sao khi không sai món nào (giữ nguyên 4 lá chắn)","seed":19027,"config":{"layout":"ladder4","bins":["organic","recycle","hazard","other"],"initSwitches":[0,1,0],"speed":119,"shields":4,"items":[{"category":"hazard","id":"accu","name":"Ắc quy nhỏ"},{"category":"hazard","id":"circuit","name":"Mạch điện"},{"category":"recycle","id":"glass","name":"Lọ thủy tinh"},{"category":"hazard","id":"spray","name":"Bình xịt sơn"},{"category":"hazard","id":"glue","name":"Keo độc hại"},{"category":"organic","id":"orange","name":"Vỏ cam"},{"category":"recycle","id":"glass","name":"Lọ thủy tinh"},{"category":"other","id":"tissue","name":"Giấy lau bẩn"},{"category":"hazard","id":"circuit","name":"Mạch điện"},{"category":"organic","id":"apple","name":"Lõi táo"}]},"testScript":{"actions":[{"type":"waitUntilWin","timeoutMs":20000}]}},{"code":"G19_L28","num":28,"stage":3,"isSafeIntro":false,"origin":"new","title":"Vườn Đảo Bốn Mùa","goal":"Phân loại đúng 10 món rác vào 4 thùng để hồi sinh khu vườn đảo","hint":"Phân biệt rác Còn lại (gốm vỡ, túi bẩn) vào thùng Xám • Phím 1, 2, 3 gạt ray!","skillTag":"G19_S3_4BINS_LADDER","skillLabel":"Mở rộng phân loại 4 nhóm (thêm Còn lại - Xám) qua 3 cần gạt 1–2–3","winRule":"Phân loại xong 10 món rác khi còn ít nhất 1 lá chắn xanh","bonusRule":"Đạt 3 sao khi không sai món nào (giữ nguyên 4 lá chắn)","seed":19028,"config":{"layout":"ladder4","bins":["organic","recycle","other","hazard"],"initSwitches":[0,1,0],"speed":121,"shields":4,"items":[{"category":"recycle","id":"news","name":"Báo cũ"},{"category":"hazard","id":"pesticide","name":"Lọ hóa chất"},{"category":"other","id":"tape","name":"Băng keo"},{"category":"hazard","id":"pesticide","name":"Lọ hóa chất"},{"category":"hazard","id":"battery","name":"Pin cũ"},{"category":"recycle","id":"cardboard","name":"Thùng bìa"},{"category":"other","id":"sponge","name":"Mút cũ"},{"category":"organic","id":"banana","name":"Vỏ chuối"},{"category":"other","id":"diaper","name":"Tã giấy"},{"category":"organic","id":"leaf","name":"Lá khô"}]},"testScript":{"actions":[{"type":"waitUntilWin","timeoutMs":20000}]}},{"code":"G19_L29","num":29,"stage":3,"isSafeIntro":false,"origin":"new","title":"Phục Hồi Tán Lá","goal":"Phân loại đúng 10 món rác vào 4 thùng để hồi sinh khu vườn đảo","hint":"Phân biệt rác Còn lại (gốm vỡ, túi bẩn) vào thùng Xám • Phím 1, 2, 3 gạt ray!","skillTag":"G19_S3_4BINS_LADDER","skillLabel":"Mở rộng phân loại 4 nhóm (thêm Còn lại - Xám) qua 3 cần gạt 1–2–3","winRule":"Phân loại xong 10 món rác khi còn ít nhất 1 lá chắn xanh","bonusRule":"Đạt 3 sao khi không sai món nào (giữ nguyên 4 lá chắn)","seed":19029,"config":{"layout":"ladder4","bins":["recycle","organic","hazard","other"],"initSwitches":[0,1,0],"speed":123,"shields":4,"items":[{"category":"recycle","id":"can","name":"Lon nhôm"},{"category":"other","id":"dirtybag","name":"Túi bẩn"},{"category":"hazard","id":"glue","name":"Keo độc hại"},{"category":"recycle","id":"cardboard","name":"Thùng bìa"},{"category":"organic","id":"rice","name":"Cơm thừa"},{"category":"recycle","id":"milkbox","name":"Hộp sữa giấy"},{"category":"organic","id":"apple","name":"Lõi táo"},{"category":"other","id":"dirtybag","name":"Túi bẩn"},{"category":"organic","id":"egg","name":"Vỏ trứng"},{"category":"recycle","id":"box","name":"Hộp giấy"}]},"testScript":{"actions":[{"type":"waitUntilWin","timeoutMs":20000}]}},{"code":"G19_L30","num":30,"stage":3,"isSafeIntro":false,"origin":"new","title":"Đại Sứ Xanh 3R","goal":"Phân loại đúng 10 món rác vào 4 thùng để hồi sinh khu vườn đảo","hint":"Phân biệt rác Còn lại (gốm vỡ, túi bẩn) vào thùng Xám • Phím 1, 2, 3 gạt ray!","skillTag":"G19_S3_4BINS_LADDER","skillLabel":"Mở rộng phân loại 4 nhóm (thêm Còn lại - Xám) qua 3 cần gạt 1–2–3","winRule":"Phân loại xong 10 món rác khi còn ít nhất 1 lá chắn xanh","bonusRule":"Đạt 3 sao khi không sai món nào (giữ nguyên 4 lá chắn)","seed":19030,"config":{"layout":"ladder4","bins":["organic","recycle","hazard","other"],"initSwitches":[0,1,0],"speed":125,"shields":4,"items":[{"category":"hazard","id":"circuit","name":"Mạch điện"},{"category":"other","id":"ceramic","name":"Gốm vỡ"},{"category":"organic","id":"fishbone","name":"Xương cá"},{"category":"other","id":"diaper","name":"Tã giấy"},{"category":"other","id":"dirtybag","name":"Túi bẩn"},{"category":"recycle","id":"bottle","name":"Chai nhựa"},{"category":"organic","id":"rice","name":"Cơm thừa"},{"category":"recycle","id":"straw","name":"Ống hút giấy"},{"category":"hazard","id":"pesticide","name":"Lọ hóa chất"},{"category":"hazard","id":"battery","name":"Pin cũ"}]},"testScript":{"actions":[{"type":"waitUntilWin","timeoutMs":20000}]}},{"code":"G19_L31","num":31,"stage":4,"isSafeIntro":false,"origin":"new","title":"Cây Ray Hai Tầng","goal":"Phân loại đúng 10 món rác vào 4 thùng để hồi sinh khu vườn đảo","hint":"Nhìn đường ray phát sáng để dẫn đúng thùng • Đúng 3 món liên tiếp phục hồi lá chắn!","skillTag":"G19_S4_4BINS_TREE","skillLabel":"Điều phối nhánh ray cây nhị phân & bậc thang với 4 thùng phân loại","winRule":"Phân loại xong 10 món rác khi còn ít nhất 1 lá chắn xanh","bonusRule":"Đạt 3 sao khi không sai món nào (giữ nguyên 4 lá chắn)","seed":19031,"config":{"layout":"tree4","bins":["organic","recycle","hazard","other"],"initSwitches":[1,0,0],"speed":120,"shields":4,"items":[{"category":"hazard","id":"battery","name":"Pin cũ"},{"category":"other","id":"tissue","name":"Giấy lau bẩn"},{"category":"organic","id":"fishbone","name":"Xương cá"},{"category":"organic","id":"banana","name":"Vỏ chuối"},{"category":"recycle","id":"box","name":"Hộp giấy"},{"category":"organic","id":"fishbone","name":"Xương cá"},{"category":"recycle","id":"milkbox","name":"Hộp sữa giấy"},{"category":"hazard","id":"bulb","name":"Bóng đèn"},{"category":"hazard","id":"pesticide","name":"Lọ hóa chất"},{"category":"recycle","id":"cardboard","name":"Thùng bìa"}]},"testScript":{"actions":[{"type":"waitUntilWin","timeoutMs":20000}]}},{"code":"G19_L32","num":32,"stage":4,"isSafeIntro":false,"origin":"new","title":"Ngã Ba Đổi Sắc","goal":"Phân loại đúng 10 món rác vào 4 thùng để hồi sinh khu vườn đảo","hint":"Nhìn đường ray phát sáng để dẫn đúng thùng • Đúng 3 món liên tiếp phục hồi lá chắn!","skillTag":"G19_S4_4BINS_TREE","skillLabel":"Điều phối nhánh ray cây nhị phân & bậc thang với 4 thùng phân loại","winRule":"Phân loại xong 10 món rác khi còn ít nhất 1 lá chắn xanh","bonusRule":"Đạt 3 sao khi không sai món nào (giữ nguyên 4 lá chắn)","seed":19032,"config":{"layout":"ladder4","bins":["organic","recycle","other","hazard"],"initSwitches":[0,1,0],"speed":122,"shields":4,"items":[{"category":"other","id":"sponge","name":"Mút cũ"},{"category":"hazard","id":"circuit","name":"Mạch điện"},{"category":"other","id":"dirtybag","name":"Túi bẩn"},{"category":"recycle","id":"bottle","name":"Chai nhựa"},{"category":"recycle","id":"milkbox","name":"Hộp sữa giấy"},{"category":"organic","id":"tea","name":"Bã trà"},{"category":"recycle","id":"news","name":"Báo cũ"},{"category":"other","id":"dirtybag","name":"Túi bẩn"},{"category":"hazard","id":"accu","name":"Ắc quy nhỏ"},{"category":"organic","id":"egg","name":"Vỏ trứng"}]},"testScript":{"actions":[{"type":"waitUntilWin","timeoutMs":20000}]}},{"code":"G19_L33","num":33,"stage":4,"isSafeIntro":false,"origin":"new","title":"Mạch Điện Về Nguy Hại","goal":"Phân loại đúng 10 món rác vào 4 thùng để hồi sinh khu vườn đảo","hint":"Nhìn đường ray phát sáng để dẫn đúng thùng • Đúng 3 món liên tiếp phục hồi lá chắn!","skillTag":"G19_S4_4BINS_TREE","skillLabel":"Điều phối nhánh ray cây nhị phân & bậc thang với 4 thùng phân loại","winRule":"Phân loại xong 10 món rác khi còn ít nhất 1 lá chắn xanh","bonusRule":"Đạt 3 sao khi không sai món nào (giữ nguyên 4 lá chắn)","seed":19033,"config":{"layout":"tree4","bins":["recycle","organic","hazard","other"],"initSwitches":[1,0,0],"speed":124,"shields":4,"items":[{"category":"organic","id":"orange","name":"Vỏ cam"},{"category":"recycle","id":"glass","name":"Lọ thủy tinh"},{"category":"hazard","id":"pesticide","name":"Lọ hóa chất"},{"category":"organic","id":"banana","name":"Vỏ chuối"},{"category":"recycle","id":"glass","name":"Lọ thủy tinh"},{"category":"recycle","id":"milkbox","name":"Hộp sữa giấy"},{"category":"hazard","id":"thermo","name":"Nhiệt kế cũ"},{"category":"other","id":"diaper","name":"Tã giấy"},{"category":"other","id":"ceramic","name":"Gốm vỡ"},{"category":"hazard","id":"circuit","name":"Mạch điện"}]},"testScript":{"actions":[{"type":"waitUntilWin","timeoutMs":20000}]}},{"code":"G19_L34","num":34,"stage":4,"isSafeIntro":false,"origin":"new","title":"Ống Hút Giấy Thân Thiện","goal":"Phân loại đúng 11 món rác vào 4 thùng để hồi sinh khu vườn đảo","hint":"Nhìn đường ray phát sáng để dẫn đúng thùng • Đúng 3 món liên tiếp phục hồi lá chắn!","skillTag":"G19_S4_4BINS_TREE","skillLabel":"Điều phối nhánh ray cây nhị phân & bậc thang với 4 thùng phân loại","winRule":"Phân loại xong 11 món rác khi còn ít nhất 1 lá chắn xanh","bonusRule":"Đạt 3 sao khi không sai món nào (giữ nguyên 4 lá chắn)","seed":19034,"config":{"layout":"ladder4","bins":["hazard","recycle","organic","other"],"initSwitches":[0,1,0],"speed":125,"shields":4,"items":[{"category":"hazard","id":"glue","name":"Keo độc hại"},{"category":"recycle","id":"cardboard","name":"Thùng bìa"},{"category":"recycle","id":"news","name":"Báo cũ"},{"category":"recycle","id":"news","name":"Báo cũ"},{"category":"recycle","id":"straw","name":"Ống hút giấy"},{"category":"other","id":"brush","name":"Bàn chải cũ"},{"category":"organic","id":"rice","name":"Cơm thừa"},{"category":"organic","id":"fishbone","name":"Xương cá"},{"category":"recycle","id":"bottle","name":"Chai nhựa"},{"category":"hazard","id":"glue","name":"Keo độc hại"},{"category":"hazard","id":"battery","name":"Pin cũ"}]},"testScript":{"actions":[{"type":"waitUntilWin","timeoutMs":20000}]}},{"code":"G19_L35","num":35,"stage":4,"isSafeIntro":false,"origin":"new","title":"Đổi Vị Trí Bốn Thùng","goal":"Phân loại đúng 11 món rác vào 4 thùng để hồi sinh khu vườn đảo","hint":"Nhìn đường ray phát sáng để dẫn đúng thùng • Đúng 3 món liên tiếp phục hồi lá chắn!","skillTag":"G19_S4_4BINS_TREE","skillLabel":"Điều phối nhánh ray cây nhị phân & bậc thang với 4 thùng phân loại","winRule":"Phân loại xong 11 món rác khi còn ít nhất 1 lá chắn xanh","bonusRule":"Đạt 3 sao khi không sai món nào (giữ nguyên 4 lá chắn)","seed":19035,"config":{"layout":"tree4","bins":["other","organic","recycle","hazard"],"initSwitches":[1,0,0],"speed":127,"shields":4,"items":[{"category":"other","id":"tissue","name":"Giấy lau bẩn"},{"category":"organic","id":"fishbone","name":"Xương cá"},{"category":"recycle","id":"bottle","name":"Chai nhựa"},{"category":"hazard","id":"glue","name":"Keo độc hại"},{"category":"other","id":"dirtybag","name":"Túi bẩn"},{"category":"recycle","id":"cardboard","name":"Thùng bìa"},{"category":"recycle","id":"can","name":"Lon nhôm"},{"category":"other","id":"foam","name":"Xốp bẩn"},{"category":"other","id":"tissue","name":"Giấy lau bẩn"},{"category":"recycle","id":"box","name":"Hộp giấy"},{"category":"other","id":"sponge","name":"Mút cũ"}]},"testScript":{"actions":[{"type":"waitUntilWin","timeoutMs":20000}]}},{"code":"G19_L36","num":36,"stage":4,"isSafeIntro":false,"origin":"new","title":"Giấy Lau Bẩn Phân Biệt","goal":"Phân loại đúng 12 món rác vào 4 thùng để hồi sinh khu vườn đảo","hint":"Nhìn đường ray phát sáng để dẫn đúng thùng • Đúng 3 món liên tiếp phục hồi lá chắn!","skillTag":"G19_S4_4BINS_TREE","skillLabel":"Điều phối nhánh ray cây nhị phân & bậc thang với 4 thùng phân loại","winRule":"Phân loại xong 12 món rác khi còn ít nhất 1 lá chắn xanh","bonusRule":"Đạt 3 sao khi không sai món nào (giữ nguyên 4 lá chắn)","seed":19036,"config":{"layout":"ladder4","bins":["recycle","hazard","other","organic"],"initSwitches":[0,1,0],"speed":129,"shields":4,"items":[{"category":"hazard","id":"accu","name":"Ắc quy nhỏ"},{"category":"hazard","id":"glue","name":"Keo độc hại"},{"category":"organic","id":"orange","name":"Vỏ cam"},{"category":"recycle","id":"cardboard","name":"Thùng bìa"},{"category":"organic","id":"egg","name":"Vỏ trứng"},{"category":"hazard","id":"glue","name":"Keo độc hại"},{"category":"organic","id":"rice","name":"Cơm thừa"},{"category":"hazard","id":"spray","name":"Bình xịt sơn"},{"category":"hazard","id":"spray","name":"Bình xịt sơn"},{"category":"organic","id":"banana","name":"Vỏ chuối"},{"category":"other","id":"tape","name":"Băng keo"},{"category":"recycle","id":"milkbox","name":"Hộp sữa giấy"}]},"testScript":{"actions":[{"type":"waitUntilWin","timeoutMs":20000}]}},{"code":"G19_L37","num":37,"stage":4,"isSafeIntro":false,"origin":"new","title":"Keo Hóa Chất Đỏ","goal":"Phân loại đúng 12 món rác vào 4 thùng để hồi sinh khu vườn đảo","hint":"Nhìn đường ray phát sáng để dẫn đúng thùng • Đúng 3 món liên tiếp phục hồi lá chắn!","skillTag":"G19_S4_4BINS_TREE","skillLabel":"Điều phối nhánh ray cây nhị phân & bậc thang với 4 thùng phân loại","winRule":"Phân loại xong 12 món rác khi còn ít nhất 1 lá chắn xanh","bonusRule":"Đạt 3 sao khi không sai món nào (giữ nguyên 4 lá chắn)","seed":19037,"config":{"layout":"tree4","bins":["organic","other","recycle","hazard"],"initSwitches":[1,0,0],"speed":131,"shields":4,"items":[{"category":"recycle","id":"straw","name":"Ống hút giấy"},{"category":"other","id":"tape","name":"Băng keo"},{"category":"organic","id":"apple","name":"Lõi táo"},{"category":"other","id":"brush","name":"Bàn chải cũ"},{"category":"recycle","id":"straw","name":"Ống hút giấy"},{"category":"other","id":"tissue","name":"Giấy lau bẩn"},{"category":"other","id":"ceramic","name":"Gốm vỡ"},{"category":"hazard","id":"spray","name":"Bình xịt sơn"},{"category":"other","id":"dirtybag","name":"Túi bẩn"},{"category":"organic","id":"leaf","name":"Lá khô"},{"category":"recycle","id":"box","name":"Hộp giấy"},{"category":"recycle","id":"news","name":"Báo cũ"}]},"testScript":{"actions":[{"type":"waitUntilWin","timeoutMs":20000}]}},{"code":"G19_L38","num":38,"stage":4,"isSafeIntro":false,"origin":"new","title":"Cành Khô Đơm Bông","goal":"Phân loại đúng 12 món rác vào 4 thùng để hồi sinh khu vườn đảo","hint":"Nhìn đường ray phát sáng để dẫn đúng thùng • Đúng 3 món liên tiếp phục hồi lá chắn!","skillTag":"G19_S4_4BINS_TREE","skillLabel":"Điều phối nhánh ray cây nhị phân & bậc thang với 4 thùng phân loại","winRule":"Phân loại xong 12 món rác khi còn ít nhất 1 lá chắn xanh","bonusRule":"Đạt 3 sao khi không sai món nào (giữ nguyên 4 lá chắn)","seed":19038,"config":{"layout":"ladder4","bins":["organic","recycle","hazard","other"],"initSwitches":[0,1,0],"speed":133,"shields":4,"items":[{"category":"hazard","id":"spray","name":"Bình xịt sơn"},{"category":"recycle","id":"box","name":"Hộp giấy"},{"category":"organic","id":"leaf","name":"Lá khô"},{"category":"hazard","id":"bulb","name":"Bóng đèn"},{"category":"organic","id":"banana","name":"Vỏ chuối"},{"category":"hazard","id":"pesticide","name":"Lọ hóa chất"},{"category":"hazard","id":"circuit","name":"Mạch điện"},{"category":"recycle","id":"cardboard","name":"Thùng bìa"},{"category":"other","id":"tape","name":"Băng keo"},{"category":"organic","id":"rice","name":"Cơm thừa"},{"category":"organic","id":"banana","name":"Vỏ chuối"},{"category":"other","id":"brush","name":"Bàn chải cũ"}]},"testScript":{"actions":[{"type":"waitUntilWin","timeoutMs":20000}]}},{"code":"G19_L39","num":39,"stage":4,"isSafeIntro":false,"origin":"new","title":"Nhánh Ray Đối Xứng","goal":"Phân loại đúng 12 món rác vào 4 thùng để hồi sinh khu vườn đảo","hint":"Nhìn đường ray phát sáng để dẫn đúng thùng • Đúng 3 món liên tiếp phục hồi lá chắn!","skillTag":"G19_S4_4BINS_TREE","skillLabel":"Điều phối nhánh ray cây nhị phân & bậc thang với 4 thùng phân loại","winRule":"Phân loại xong 12 món rác khi còn ít nhất 1 lá chắn xanh","bonusRule":"Đạt 3 sao khi không sai món nào (giữ nguyên 4 lá chắn)","seed":19039,"config":{"layout":"tree4","bins":["organic","recycle","other","hazard"],"initSwitches":[1,0,0],"speed":134,"shields":4,"items":[{"category":"hazard","id":"thermo","name":"Nhiệt kế cũ"},{"category":"recycle","id":"milkbox","name":"Hộp sữa giấy"},{"category":"other","id":"sponge","name":"Mút cũ"},{"category":"recycle","id":"news","name":"Báo cũ"},{"category":"hazard","id":"accu","name":"Ắc quy nhỏ"},{"category":"organic","id":"banana","name":"Vỏ chuối"},{"category":"hazard","id":"battery","name":"Pin cũ"},{"category":"recycle","id":"box","name":"Hộp giấy"},{"category":"other","id":"sponge","name":"Mút cũ"},{"category":"recycle","id":"cardboard","name":"Thùng bìa"},{"category":"recycle","id":"cardboard","name":"Thùng bìa"},{"category":"other","id":"sponge","name":"Mút cũ"}]},"testScript":{"actions":[{"type":"waitUntilWin","timeoutMs":20000}]}},{"code":"G19_L40","num":40,"stage":4,"isSafeIntro":false,"origin":"new","title":"Khu Rừng Rực Hoa","goal":"Phân loại đúng 12 món rác vào 4 thùng để hồi sinh khu vườn đảo","hint":"Nhìn đường ray phát sáng để dẫn đúng thùng • Đúng 3 món liên tiếp phục hồi lá chắn!","skillTag":"G19_S4_4BINS_TREE","skillLabel":"Điều phối nhánh ray cây nhị phân & bậc thang với 4 thùng phân loại","winRule":"Phân loại xong 12 món rác khi còn ít nhất 1 lá chắn xanh","bonusRule":"Đạt 3 sao khi không sai món nào (giữ nguyên 4 lá chắn)","seed":19040,"config":{"layout":"ladder4","bins":["recycle","organic","hazard","other"],"initSwitches":[0,1,0],"speed":136,"shields":4,"items":[{"category":"hazard","id":"spray","name":"Bình xịt sơn"},{"category":"hazard","id":"bulb","name":"Bóng đèn"},{"category":"other","id":"diaper","name":"Tã giấy"},{"category":"recycle","id":"straw","name":"Ống hút giấy"},{"category":"organic","id":"leaf","name":"Lá khô"},{"category":"other","id":"tissue","name":"Giấy lau bẩn"},{"category":"hazard","id":"accu","name":"Ắc quy nhỏ"},{"category":"hazard","id":"glue","name":"Keo độc hại"},{"category":"hazard","id":"circuit","name":"Mạch điện"},{"category":"organic","id":"banana","name":"Vỏ chuối"},{"category":"recycle","id":"news","name":"Báo cũ"},{"category":"other","id":"tape","name":"Băng keo"}]},"testScript":{"actions":[{"type":"waitUntilWin","timeoutMs":20000}]}},{"code":"G19_L41","num":41,"stage":5,"isSafeIntro":false,"origin":"new","title":"Băng Chuyền Siêu Tốc","goal":"Phân loại đúng 13 món rác vào 4 thùng để hồi sinh khu vườn đảo","hint":"Xem trước khay Món kế để chuẩn bị gạt cần 1, 2, 3 kịp lúc!","skillTag":"G19_S5_MASTER_GARDEN","skillLabel":"Thành thạo phân loại 3R tốc độ cao, hồi sinh toàn bộ khu vườn đảo xanh","winRule":"Phân loại xong 13 món rác khi còn ít nhất 1 lá chắn xanh","bonusRule":"Đạt 3 sao khi không sai món nào (giữ nguyên 4 lá chắn)","seed":19041,"config":{"layout":"ladder4","bins":["recycle","organic","hazard","other"],"initSwitches":[1,0,1],"speed":134,"shields":4,"items":[{"category":"organic","id":"orange","name":"Vỏ cam"},{"category":"hazard","id":"accu","name":"Ắc quy nhỏ"},{"category":"hazard","id":"circuit","name":"Mạch điện"},{"category":"recycle","id":"news","name":"Báo cũ"},{"category":"other","id":"brush","name":"Bàn chải cũ"},{"category":"organic","id":"fishbone","name":"Xương cá"},{"category":"recycle","id":"straw","name":"Ống hút giấy"},{"category":"other","id":"tape","name":"Băng keo"},{"category":"recycle","id":"cardboard","name":"Thùng bìa"},{"category":"other","id":"diaper","name":"Tã giấy"},{"category":"other","id":"tissue","name":"Giấy lau bẩn"},{"category":"organic","id":"leaf","name":"Lá khô"},{"category":"other","id":"dirtybag","name":"Túi bẩn"}]},"testScript":{"actions":[{"type":"waitUntilWin","timeoutMs":20000}]}},{"code":"G19_L42","num":42,"stage":5,"isSafeIntro":false,"origin":"new","title":"Thử Thách Ba Cần Gạt","goal":"Phân loại đúng 13 món rác vào 4 thùng để hồi sinh khu vườn đảo","hint":"Xem trước khay Món kế để chuẩn bị gạt cần 1, 2, 3 kịp lúc!","skillTag":"G19_S5_MASTER_GARDEN","skillLabel":"Thành thạo phân loại 3R tốc độ cao, hồi sinh toàn bộ khu vườn đảo xanh","winRule":"Phân loại xong 13 món rác khi còn ít nhất 1 lá chắn xanh","bonusRule":"Đạt 3 sao khi không sai món nào (giữ nguyên 4 lá chắn)","seed":19042,"config":{"layout":"tree4","bins":["hazard","recycle","organic","other"],"initSwitches":[1,0,1],"speed":136,"shields":4,"items":[{"category":"recycle","id":"straw","name":"Ống hút giấy"},{"category":"other","id":"sponge","name":"Mút cũ"},{"category":"recycle","id":"news","name":"Báo cũ"},{"category":"organic","id":"rice","name":"Cơm thừa"},{"category":"hazard","id":"bulb","name":"Bóng đèn"},{"category":"other","id":"ceramic","name":"Gốm vỡ"},{"category":"other","id":"dirtybag","name":"Túi bẩn"},{"category":"organic","id":"tea","name":"Bã trà"},{"category":"organic","id":"orange","name":"Vỏ cam"},{"category":"organic","id":"apple","name":"Lõi táo"},{"category":"other","id":"tissue","name":"Giấy lau bẩn"},{"category":"organic","id":"leaf","name":"Lá khô"},{"category":"other","id":"brush","name":"Bàn chải cũ"}]},"testScript":{"actions":[{"type":"waitUntilWin","timeoutMs":20000}]}},{"code":"G19_L43","num":43,"stage":5,"isSafeIntro":false,"origin":"new","title":"Bình Xịt Sơn Nguy Hại","goal":"Phân loại đúng 13 món rác vào 4 thùng để hồi sinh khu vườn đảo","hint":"Xem trước khay Món kế để chuẩn bị gạt cần 1, 2, 3 kịp lúc!","skillTag":"G19_S5_MASTER_GARDEN","skillLabel":"Thành thạo phân loại 3R tốc độ cao, hồi sinh toàn bộ khu vườn đảo xanh","winRule":"Phân loại xong 13 món rác khi còn ít nhất 1 lá chắn xanh","bonusRule":"Đạt 3 sao khi không sai món nào (giữ nguyên 4 lá chắn)","seed":19043,"config":{"layout":"ladder4","bins":["other","organic","recycle","hazard"],"initSwitches":[1,0,1],"speed":138,"shields":4,"items":[{"category":"hazard","id":"thermo","name":"Nhiệt kế cũ"},{"category":"recycle","id":"bottle","name":"Chai nhựa"},{"category":"recycle","id":"box","name":"Hộp giấy"},{"category":"other","id":"foam","name":"Xốp bẩn"},{"category":"hazard","id":"thermo","name":"Nhiệt kế cũ"},{"category":"organic","id":"leaf","name":"Lá khô"},{"category":"hazard","id":"glue","name":"Keo độc hại"},{"category":"organic","id":"orange","name":"Vỏ cam"},{"category":"hazard","id":"bulb","name":"Bóng đèn"},{"category":"other","id":"dirtybag","name":"Túi bẩn"},{"category":"hazard","id":"bulb","name":"Bóng đèn"},{"category":"organic","id":"tea","name":"Bã trà"},{"category":"other","id":"sponge","name":"Mút cũ"}]},"testScript":{"actions":[{"type":"waitUntilWin","timeoutMs":20000}]}},{"code":"G19_L44","num":44,"stage":5,"isSafeIntro":false,"origin":"new","title":"Mút Cũ Thùng Xám","goal":"Phân loại đúng 14 món rác vào 4 thùng để hồi sinh khu vườn đảo","hint":"Xem trước khay Món kế để chuẩn bị gạt cần 1, 2, 3 kịp lúc!","skillTag":"G19_S5_MASTER_GARDEN","skillLabel":"Thành thạo phân loại 3R tốc độ cao, hồi sinh toàn bộ khu vườn đảo xanh","winRule":"Phân loại xong 14 món rác khi còn ít nhất 1 lá chắn xanh","bonusRule":"Đạt 3 sao khi không sai món nào (giữ nguyên 4 lá chắn)","seed":19044,"config":{"layout":"tree4","bins":["recycle","hazard","other","organic"],"initSwitches":[1,0,1],"speed":140,"shields":4,"items":[{"category":"organic","id":"leaf","name":"Lá khô"},{"category":"other","id":"ceramic","name":"Gốm vỡ"},{"category":"other","id":"tape","name":"Băng keo"},{"category":"other","id":"foam","name":"Xốp bẩn"},{"category":"other","id":"ceramic","name":"Gốm vỡ"},{"category":"hazard","id":"battery","name":"Pin cũ"},{"category":"other","id":"tissue","name":"Giấy lau bẩn"},{"category":"recycle","id":"news","name":"Báo cũ"},{"category":"organic","id":"tea","name":"Bã trà"},{"category":"hazard","id":"glue","name":"Keo độc hại"},{"category":"recycle","id":"cardboard","name":"Thùng bìa"},{"category":"organic","id":"banana","name":"Vỏ chuối"},{"category":"recycle","id":"bottle","name":"Chai nhựa"},{"category":"hazard","id":"bulb","name":"Bóng đèn"}]},"testScript":{"actions":[{"type":"waitUntilWin","timeoutMs":20000}]}},{"code":"G19_L45","num":45,"stage":5,"isSafeIntro":false,"origin":"new","title":"Nhịp Chuyền Liên Hoàn","goal":"Phân loại đúng 14 món rác vào 4 thùng để hồi sinh khu vườn đảo","hint":"Xem trước khay Món kế để chuẩn bị gạt cần 1, 2, 3 kịp lúc!","skillTag":"G19_S5_MASTER_GARDEN","skillLabel":"Thành thạo phân loại 3R tốc độ cao, hồi sinh toàn bộ khu vườn đảo xanh","winRule":"Phân loại xong 14 món rác khi còn ít nhất 1 lá chắn xanh","bonusRule":"Đạt 3 sao khi không sai món nào (giữ nguyên 4 lá chắn)","seed":19045,"config":{"layout":"ladder4","bins":["organic","other","recycle","hazard"],"initSwitches":[1,0,1],"speed":142,"shields":4,"items":[{"category":"hazard","id":"glue","name":"Keo độc hại"},{"category":"recycle","id":"milkbox","name":"Hộp sữa giấy"},{"category":"other","id":"brush","name":"Bàn chải cũ"},{"category":"other","id":"tissue","name":"Giấy lau bẩn"},{"category":"hazard","id":"glue","name":"Keo độc hại"},{"category":"organic","id":"orange","name":"Vỏ cam"},{"category":"recycle","id":"bottle","name":"Chai nhựa"},{"category":"recycle","id":"cardboard","name":"Thùng bìa"},{"category":"other","id":"diaper","name":"Tã giấy"},{"category":"organic","id":"leaf","name":"Lá khô"},{"category":"hazard","id":"pesticide","name":"Lọ hóa chất"},{"category":"other","id":"tissue","name":"Giấy lau bẩn"},{"category":"other","id":"foam","name":"Xốp bẩn"},{"category":"hazard","id":"circuit","name":"Mạch điện"}]},"testScript":{"actions":[{"type":"waitUntilWin","timeoutMs":20000}]}},{"code":"G19_L46","num":46,"stage":5,"isSafeIntro":false,"origin":"new","title":"Vườn Bướm Nở Hoa","goal":"Phân loại đúng 14 món rác vào 4 thùng để hồi sinh khu vườn đảo","hint":"Xem trước khay Món kế để chuẩn bị gạt cần 1, 2, 3 kịp lúc!","skillTag":"G19_S5_MASTER_GARDEN","skillLabel":"Thành thạo phân loại 3R tốc độ cao, hồi sinh toàn bộ khu vườn đảo xanh","winRule":"Phân loại xong 14 món rác khi còn ít nhất 1 lá chắn xanh","bonusRule":"Đạt 3 sao khi không sai món nào (giữ nguyên 4 lá chắn)","seed":19046,"config":{"layout":"tree4","bins":["organic","recycle","hazard","other"],"initSwitches":[1,0,1],"speed":145,"shields":4,"items":[{"category":"other","id":"tape","name":"Băng keo"},{"category":"other","id":"sponge","name":"Mút cũ"},{"category":"organic","id":"orange","name":"Vỏ cam"},{"category":"other","id":"dirtybag","name":"Túi bẩn"},{"category":"organic","id":"leaf","name":"Lá khô"},{"category":"recycle","id":"can","name":"Lon nhôm"},{"category":"hazard","id":"glue","name":"Keo độc hại"},{"category":"recycle","id":"bottle","name":"Chai nhựa"},{"category":"organic","id":"tea","name":"Bã trà"},{"category":"other","id":"tape","name":"Băng keo"},{"category":"organic","id":"leaf","name":"Lá khô"},{"category":"organic","id":"rice","name":"Cơm thừa"},{"category":"organic","id":"tea","name":"Bã trà"},{"category":"recycle","id":"straw","name":"Ống hút giấy"}]},"testScript":{"actions":[{"type":"waitUntilWin","timeoutMs":20000}]}},{"code":"G19_L47","num":47,"stage":5,"isSafeIntro":false,"origin":"new","title":"Gốm Vỡ Khác Thủy Tinh","goal":"Phân loại đúng 14 món rác vào 4 thùng để hồi sinh khu vườn đảo","hint":"Xem trước khay Món kế để chuẩn bị gạt cần 1, 2, 3 kịp lúc!","skillTag":"G19_S5_MASTER_GARDEN","skillLabel":"Thành thạo phân loại 3R tốc độ cao, hồi sinh toàn bộ khu vườn đảo xanh","winRule":"Phân loại xong 14 món rác khi còn ít nhất 1 lá chắn xanh","bonusRule":"Đạt 3 sao khi không sai món nào (giữ nguyên 4 lá chắn)","seed":19047,"config":{"layout":"ladder4","bins":["organic","recycle","other","hazard"],"initSwitches":[1,0,1],"speed":147,"shields":4,"items":[{"category":"organic","id":"banana","name":"Vỏ chuối"},{"category":"hazard","id":"spray","name":"Bình xịt sơn"},{"category":"organic","id":"leaf","name":"Lá khô"},{"category":"recycle","id":"news","name":"Báo cũ"},{"category":"hazard","id":"circuit","name":"Mạch điện"},{"category":"organic","id":"rice","name":"Cơm thừa"},{"category":"recycle","id":"glass","name":"Lọ thủy tinh"},{"category":"hazard","id":"spray","name":"Bình xịt sơn"},{"category":"other","id":"sponge","name":"Mút cũ"},{"category":"other","id":"tissue","name":"Giấy lau bẩn"},{"category":"hazard","id":"spray","name":"Bình xịt sơn"},{"category":"organic","id":"orange","name":"Vỏ cam"},{"category":"organic","id":"leaf","name":"Lá khô"},{"category":"organic","id":"apple","name":"Lõi táo"}]},"testScript":{"actions":[{"type":"waitUntilWin","timeoutMs":20000}]}},{"code":"G19_L48","num":48,"stage":5,"isSafeIntro":false,"origin":"new","title":"Ắc Quy Nhỏ An Toàn","goal":"Phân loại đúng 15 món rác vào 4 thùng để hồi sinh khu vườn đảo","hint":"Xem trước khay Món kế để chuẩn bị gạt cần 1, 2, 3 kịp lúc!","skillTag":"G19_S5_MASTER_GARDEN","skillLabel":"Thành thạo phân loại 3R tốc độ cao, hồi sinh toàn bộ khu vườn đảo xanh","winRule":"Phân loại xong 15 món rác khi còn ít nhất 1 lá chắn xanh","bonusRule":"Đạt 3 sao khi không sai món nào (giữ nguyên 4 lá chắn)","seed":19048,"config":{"layout":"tree4","bins":["recycle","organic","hazard","other"],"initSwitches":[1,0,1],"speed":149,"shields":4,"items":[{"category":"organic","id":"egg","name":"Vỏ trứng"},{"category":"other","id":"tape","name":"Băng keo"},{"category":"other","id":"diaper","name":"Tã giấy"},{"category":"organic","id":"leaf","name":"Lá khô"},{"category":"hazard","id":"pesticide","name":"Lọ hóa chất"},{"category":"organic","id":"leaf","name":"Lá khô"},{"category":"recycle","id":"news","name":"Báo cũ"},{"category":"hazard","id":"thermo","name":"Nhiệt kế cũ"},{"category":"organic","id":"rice","name":"Cơm thừa"},{"category":"other","id":"sponge","name":"Mút cũ"},{"category":"hazard","id":"battery","name":"Pin cũ"},{"category":"other","id":"dirtybag","name":"Túi bẩn"},{"category":"recycle","id":"news","name":"Báo cũ"},{"category":"hazard","id":"glue","name":"Keo độc hại"},{"category":"hazard","id":"thermo","name":"Nhiệt kế cũ"}]},"testScript":{"actions":[{"type":"waitUntilWin","timeoutMs":20000}]}},{"code":"G19_L49","num":49,"stage":5,"isSafeIntro":false,"origin":"new","title":"Tổng Duyệt Tái Chế","goal":"Phân loại đúng 15 món rác vào 4 thùng để hồi sinh khu vườn đảo","hint":"Xem trước khay Món kế để chuẩn bị gạt cần 1, 2, 3 kịp lúc!","skillTag":"G19_S5_MASTER_GARDEN","skillLabel":"Thành thạo phân loại 3R tốc độ cao, hồi sinh toàn bộ khu vườn đảo xanh","winRule":"Phân loại xong 15 món rác khi còn ít nhất 1 lá chắn xanh","bonusRule":"Đạt 3 sao khi không sai món nào (giữ nguyên 4 lá chắn)","seed":19049,"config":{"layout":"ladder4","bins":["hazard","recycle","organic","other"],"initSwitches":[1,0,1],"speed":151,"shields":4,"items":[{"category":"recycle","id":"cardboard","name":"Thùng bìa"},{"category":"other","id":"foam","name":"Xốp bẩn"},{"category":"organic","id":"fishbone","name":"Xương cá"},{"category":"hazard","id":"circuit","name":"Mạch điện"},{"category":"recycle","id":"box","name":"Hộp giấy"},{"category":"recycle","id":"glass","name":"Lọ thủy tinh"},{"category":"recycle","id":"cardboard","name":"Thùng bìa"},{"category":"other","id":"foam","name":"Xốp bẩn"},{"category":"organic","id":"leaf","name":"Lá khô"},{"category":"other","id":"foam","name":"Xốp bẩn"},{"category":"organic","id":"rice","name":"Cơm thừa"},{"category":"hazard","id":"bulb","name":"Bóng đèn"},{"category":"hazard","id":"accu","name":"Ắc quy nhỏ"},{"category":"hazard","id":"bulb","name":"Bóng đèn"},{"category":"other","id":"brush","name":"Bàn chải cũ"}]},"testScript":{"actions":[{"type":"waitUntilWin","timeoutMs":20000}]}},{"code":"G19_L50","num":50,"stage":5,"isSafeIntro":false,"origin":"new","title":"Thiên Đường Đảo Xanh","goal":"Phân loại đúng 15 món rác vào 4 thùng để hồi sinh khu vườn đảo","hint":"Xem trước khay Món kế để chuẩn bị gạt cần 1, 2, 3 kịp lúc!","skillTag":"G19_S5_MASTER_GARDEN","skillLabel":"Thành thạo phân loại 3R tốc độ cao, hồi sinh toàn bộ khu vườn đảo xanh","winRule":"Phân loại xong 15 món rác khi còn ít nhất 1 lá chắn xanh","bonusRule":"Đạt 3 sao khi không sai món nào (giữ nguyên 4 lá chắn)","seed":19050,"config":{"layout":"tree4","bins":["other","organic","recycle","hazard"],"initSwitches":[1,0,1],"speed":153,"shields":4,"items":[{"category":"hazard","id":"pesticide","name":"Lọ hóa chất"},{"category":"other","id":"brush","name":"Bàn chải cũ"},{"category":"hazard","id":"battery","name":"Pin cũ"},{"category":"hazard","id":"pesticide","name":"Lọ hóa chất"},{"category":"recycle","id":"milkbox","name":"Hộp sữa giấy"},{"category":"organic","id":"apple","name":"Lõi táo"},{"category":"other","id":"diaper","name":"Tã giấy"},{"category":"other","id":"tape","name":"Băng keo"},{"category":"organic","id":"egg","name":"Vỏ trứng"},{"category":"organic","id":"fishbone","name":"Xương cá"},{"category":"organic","id":"banana","name":"Vỏ chuối"},{"category":"recycle","id":"bottle","name":"Chai nhựa"},{"category":"recycle","id":"cardboard","name":"Thùng bìa"},{"category":"other","id":"dirtybag","name":"Túi bẩn"},{"category":"hazard","id":"glue","name":"Keo độc hại"}]},"testScript":{"actions":[{"type":"waitUntilWin","timeoutMs":20000}]}}];
  if (typeof window !== 'undefined') {
    window.LEVELS_19 = LEVELS_DATA;
  }

  registerGame(19, {
    slug: 'g19_khu_vuon_tai_che',
    name: 'Khu vườn tái chế',
    skillGroup: 'Phân loại rác 3R, chuyển ray băng chuyền & hồi sinh cây xanh',
    levels: LEVELS_DATA,
    create(levelIdx, ctx) {
      const lv = ctx.level;
      const cfg = lv.config || {};
      const assist = !!ctx.assist;
      const topo = getTopology(cfg.layout || 'ladder3');
      const bins = (cfg.bins || ['organic', 'recycle', 'hazard']).slice();
      const items = (cfg.items || []).map((it, idx) => ({ ...it, idx }));
      const maxShields = cfg.shields || 3;
      const baseSpeed = (cfg.speed || 95) * (assist ? 0.78 : 1.0);
      const switches = (cfg.initSwitches || [0, 0, 0]).slice(0, topo.switches.length);

      const BOOST_BTN = { x: 36, y: 556, w: 190, h: 52 };

      let shields = maxShields;
      let nextIdx = 0;
      let activeItem = null; // { item, fromId, toId, dist, edgeLen, x, y, boosted }
      let correctCount = 0;
      let wrongCount = 0;
      let streak = 0;
      let recoverCount = 0;
      let switchFlips = 0;
      let bloomProgress = 0;
      let targetBloom = 0;
      let wiltShakeT = 0;
      let spawnDelay = 0.45;
      let t = 0;
      let done = false;

      const binFlash = bins.map(() => 0);
      const particles = [];
      const greenOrbs = [];
      const popNotes = [];
      const butterflies = [
        { x: 360, y: 148, seed: 0.4, col: '#f472b6' },
        { x: 640, y: 132, seed: 1.9, col: '#facc15' },
        { x: 920, y: 150, seed: 3.1, col: '#38bdf8' }
      ];
      let bgCache = null;

      function updateHudLabel() {
        const doneTotal = correctCount + wrongCount;
        const shStr = '🛡️'.repeat(max(0, shields));
        ctx.setLabel('Lá chắn ' + shields + '/' + maxShields + '  •  Đã phân loại ' + doneTotal + '/' + items.length);
      }
      updateHudLabel();

      function addNote(msg, x, y, col = gold) {
        popNotes.push({ msg, x: max(150, min(1130, x)), y: max(112, y), life: 1.6, maxLife: 1.6, col });
        if (popNotes.length > 5) popNotes.shift();
      }

      function spawnParticles(x, y, col, count = 14) {
        for (let i = 0; i < count; i++) {
          const ang = (PI * 2 * i) / count + (i % 2) * 0.25;
          const spd = 65 + (i % 4) * 35;
          particles.push({
            x, y,
            vx: cos(ang) * spd,
            vy: sin(ang) * spd - 35,
            life: 0.45 + (i % 3) * 0.14,
            maxLife: 0.7,
            r: 3 + (i % 3) * 1.4,
            col: col || '#4ade80'
          });
        }
      }

      function spawnGreenOrbs(sx, sy) {
        const treeTargets = [230, 435, 640, 845, 1050];
        for (let i = 0; i < 6; i++) {
          const tx = treeTargets[(correctCount + i) % treeTargets.length] + ((i % 3) - 1) * 24;
          const ty = 145 + (i % 2) * 20;
          greenOrbs.push({
            x: sx, y: sy,
            sx, sy,
            tx, ty,
            t: 0,
            dur: 0.52 + i * 0.05
          });
        }
      }

      function flipSwitch(swIdx) {
        if (done || swIdx < 0 || swIdx >= switches.length) return;
        switches[swIdx] = switches[swIdx] ? 0 : 1;
        switchFlips++;
        playTone(switches[swIdx] ? 587 : 494, 0.08, 'triangle', 0.09);
      }

      function triggerBoost() {
        if (done || !activeItem) return;
        activeItem.boosted = true;
        playTone(740, 0.08, 'sine', 0.08);
      }

      function spawnNextItem() {
        if (nextIdx >= items.length) return;
        const it = items[nextIdx++];
        const n0 = topo.nodes[topo.firstEdge[0]];
        const n1 = topo.nodes[topo.firstEdge[1]];
        activeItem = {
          item: it,
          fromId: topo.firstEdge[0],
          toId: topo.firstEdge[1],
          dist: 0,
          edgeLen: hypot(n1.x - n0.x, n1.y - n0.y),
          x: n0.x,
          y: n0.y,
          boosted: false
        };
      }

      function finishGame(win, summary) {
        if (done) return;
        done = true;
        const stars = win ? (wrongCount === 0 ? 3 : (shields >= max(2, maxShields - 1) ? 2 : 1)) : 0;
        ctx.finish(win, {
          stars,
          summary,
          challengeDone: win && wrongCount === 0,
          skills: {
            'Phân loại đúng': correctCount + '/' + items.length,
            'Sức sống vườn': round(targetBloom * 100) + '%',
            'Phục hồi lá chắn': recoverCount
          }
        });
      }

      function handleBinArrival(binIdx) {
        const binCat = bins[binIdx];
        const binNode = topo.nodes['b' + binIdx];
        const it = activeItem.item;
        const ok = (it.category === binCat);
        binFlash[binIdx] = ok ? 1 : -1;

        if (ok) {
          correctCount++;
          streak++;
          targetBloom = min(1, correctCount / max(1, items.length));
          spawnParticles(binNode.x, binNode.y, '#4ade80', 16);
          spawnGreenOrbs(binNode.x, binNode.y - 16);
          addNote('Đúng! +Hạt xanh 🌱', binNode.x - 40, binNode.y - 46, '#86efac');
          playTone(660, 0.11, 'triangle', 0.11);
          playTone(880, 0.14, 'sine', 0.10);

          // Cho phép phục hồi 1 lá chắn nếu đạt chuỗi 3 món đúng khi đang thiếu lá chắn
          if (streak >= 3 && shields < maxShields) {
            shields++;
            streak = 0;
            recoverCount++;
            addNote('Chuỗi 3 đúng: Phục hồi +1 lá chắn!', 640, 200, '#fef08a');
            playTone(1046.5, 0.18, 'triangle', 0.12);
          }
        } else {
          wrongCount++;
          streak = 0;
          shields = max(0, shields - 1);
          wiltShakeT = 0.45;
          spawnParticles(binNode.x, binNode.y, '#fb7185', 16);
          const expected = BIN_META[it.category] ? BIN_META[it.category].label : '';
          addNote(it.name + ' → ' + expected + ' (-1 lá chắn)', binNode.x - 60, binNode.y - 46, '#fda4af');
          playTone(196, 0.2, 'sawtooth', 0.1);
        }

        activeItem = null;
        spawnDelay = 0.35;
        updateHudLabel();

        if (shields <= 0) {
          finishGame(false, 'Khu vườn hết lá chắn xanh rồi! Hãy gạt cần sớm hơn ở ngã rẽ nhé!');
          return;
        }
        if (nextIdx >= items.length && !activeItem) {
          finishGame(true, 'Tuyệt vời! Khu vườn đã nở hoa với ' + correctCount + '/' + items.length + ' món rác đúng thùng!');
        }
      }

      function stepSim(dt) {
        t += dt;
        if (wiltShakeT > 0) wiltShakeT = max(0, wiltShakeT - dt);
        bloomProgress += (targetBloom - bloomProgress) * min(1, dt * 4);

        for (let i = 0; i < binFlash.length; i++) {
          if (binFlash[i] > 0) binFlash[i] = max(0, binFlash[i] - dt * 2.2);
          else if (binFlash[i] < 0) binFlash[i] = min(0, binFlash[i] + dt * 2.2);
        }

        if (!done) {
          if (!activeItem) {
            if (nextIdx < items.length) {
              spawnDelay -= dt;
              if (spawnDelay <= 0) spawnNextItem();
            }
          } else {
            const spd = baseSpeed * (activeItem.boosted ? 3.2 : 1.0);
            activeItem.dist += spd * dt;
            while (activeItem && activeItem.dist >= activeItem.edgeLen) {
              const over = activeItem.dist - activeItem.edgeLen;
              const arrived = topo.nodes[activeItem.toId];
              if (!arrived) { activeItem = null; break; }
              if (arrived.type === 'bin') {
                handleBinArrival(arrived.binIdx);
                break;
              }
              if (arrived.type === 'switch') {
                const st = switches[arrived.swIdx] ? 1 : 0;
                const nextId = arrived.out[st];
                const n1 = topo.nodes[nextId];
                activeItem.fromId = activeItem.toId;
                activeItem.toId = nextId;
                activeItem.edgeLen = hypot(n1.x - arrived.x, n1.y - arrived.y);
                activeItem.dist = over;
              } else {
                activeItem = null;
                break;
              }
            }
            if (activeItem) {
              const n0 = topo.nodes[activeItem.fromId];
              const n1 = topo.nodes[activeItem.toId];
              const u = max(0, min(1, activeItem.dist / max(1, activeItem.edgeLen)));
              activeItem.x = n0.x + (n1.x - n0.x) * u;
              activeItem.y = n0.y + (n1.y - n0.y) * u;
            }
          }
        }

        for (let i = greenOrbs.length - 1; i >= 0; i--) {
          const g = greenOrbs[i];
          g.t += dt;
          const u = min(1, g.t / g.dur);
          const arc = sin(u * PI) * 45;
          g.x = g.sx + (g.tx - g.sx) * u;
          g.y = g.sy + (g.ty - g.sy) * u - arc;
          if (u >= 1) {
            spawnParticles(g.tx, g.ty, '#fde047', 6);
            greenOrbs.splice(i, 1);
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
          nt.y -= dt * 15;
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
        sky.addColorStop(0, '#0ea5e9');
        sky.addColorStop(0.28, '#bae6fd');
        sky.addColorStop(0.32, '#0f3d2e');
        sky.addColorStop(1, '#092338');
        g.fillStyle = sky;
        g.fillRect(0, 0, 1280, cvb.height);
        bgCache = cvb;
        return bgCache;
      }

      function drawItemIcon(x, y, it) {
        const catCol = BIN_META[it.category] ? BIN_META[it.category].hex : '#94a3b8';
        at(x, y);
        oval(0, 0, 24, 24, '#ffffff', catCol, 3);
        const id = it.id;
        if (id === 'banana' || id === 'orange') {
          path('M-11 4 Q0 -12 12 2 Q2 10 -11 4 Z', '#facc15', '#a16207', 2);
        } else if (id === 'apple' || id === 'rice') {
          oval(0, 0, 9, 10, '#f87171', '#991b1b', 2);
          path('M0 -10 Q4 -15 8 -12', null, '#15803d', 2.2);
        } else if (id === 'leaf' || id === 'tea') {
          path('M-11 7 Q0 -13 12 -6 Q6 10 -11 7 Z', '#22c55e', '#14532d', 2);
        } else if (id === 'fishbone' || id === 'egg') {
          path('M-12 0 H12 M-6 -5 V5 M0 -6 V6 M6 -5 V5', null, '#475569', 2.2);
        } else if (id === 'bottle' || id === 'glass') {
          box(-6, -11, 12, 22, 4, '#60a5fa', '#1e40af', 2);
          box(-3, -15, 6, 5, 1, '#93c5fd', '#1e40af', 1.6);
        } else if (id === 'can' || id === 'milkbox') {
          box(-8, -11, 16, 22, 3, '#cbd5e1', '#334155', 2);
          box(-8, -3, 16, 6, 0, '#3b82f6');
        } else if (id === 'news' || id === 'box' || id === 'cardboard' || id === 'straw') {
          box(-11, -9, 22, 18, 2, '#fde68a', '#92400e', 2);
          path('M-7 -3 H7 M-7 3 H5', null, '#78350f', 2);
        } else if (id === 'battery' || id === 'accu' || id === 'circuit') {
          box(-8, -11, 16, 22, 3, '#ef4444', '#7f1d1d', 2);
          box(-4, -15, 8, 4, 1, '#fbbf24', '#7f1d1d', 1.5);
          txt('⚡', 0, 1, 13, '#fef08a');
        } else if (id === 'bulb') {
          oval(0, -3, 9, 9, '#fef08a', '#b45309', 2);
          box(-4, 5, 8, 7, 2, '#64748b', '#1e293b', 1.6);
        } else if (id === 'spray' || id === 'pesticide' || id === 'thermo' || id === 'glue') {
          box(-7, -9, 14, 20, 3, '#fb923c', '#7c2d12', 2);
          txt('!', 0, 1, 14, '#7f1d1d');
        } else {
          // Nhóm Còn lại (gốm vỡ, túi bẩn, xốp, tã...)
          path('M-11 -4 L-3 -10 L10 -3 L7 9 L-8 8 Z', '#94a3b8', '#334155', 2);
          path('M-4 -8 L2 6', null, '#475569', 1.6);
        }
        end();
      }

      function drawGardenTop() {
        // Khu vườn sinh thái trên đảo (y = 96..226)
        box(24, 96, 1232, 130, 22, grad(96, 130, '#38bdf8', '#bae6fd', '#86efac'), '#7dd3fc', 2.5);
        // Đồi cỏ xanh tươi dần theo bloomProgress
        const hillCol = bloomProgress > 0.5 ? '#22c55e' : (bloomProgress > 0.2 ? '#4ade80' : '#84cc16');
        oval(640, 232, 610, 56, hillCol, '#15803d', 2.5);

        // 5 cây xanh hồi sinh & nở hoa theo bloomProgress
        const shake = wiltShakeT > 0 ? sin(t * 50) * 3 : 0;
        const treeXs = [265, 445, 640, 835, 1015];
        treeXs.forEach((tx, idx) => {
          const threshold = idx * 0.18;
          const growth = max(0.25, min(1, (bloomProgress - threshold + 0.25) / 0.35));
          const bloomed = bloomProgress >= threshold + 0.18;
          at(tx + shake, 198);
          // Thân cây
          box(-7, -38, 14, 42, 4, '#92400e', '#451a03', 2);
          // Tán lá
          const r = 20 + growth * 20;
          const leafC = bloomed ? '#16a34a' : '#65a30d';
          const leafLight = bloomed ? '#4ade80' : '#a3e635';
          oval(0, -48, r, r * 0.78, leafC, '#14532d', 2.2);
          oval(-r * 0.42, -38, r * 0.65, r * 0.55, leafLight);
          oval(r * 0.42, -38, r * 0.65, r * 0.55, leafLight);
          // Hoa nở rực rỡ khi cây hồi sinh
          if (bloomed) {
            const flCols = ['#fb7185', '#facc15', '#e879f9', '#f472b6', '#fef08a'];
            const fc = flCols[idx % flCols.length];
            oval(-12, -52, 5, 5, fc, '#ffffff', 1.2);
            oval(12, -46, 5, 5, fc, '#ffffff', 1.2);
            oval(0, -64, 5.5, 5.5, '#fef08a', '#ffffff', 1.2);
          }
          end();
        });

        // Bướm bay khi vườn xanh >= 30%
        if (bloomProgress >= 0.25) {
          butterflies.forEach((bf, i) => {
            if (bloomProgress < 0.25 + i * 0.25) return;
            const bx = bf.x + sin(t * 2.2 + bf.seed) * 32;
            const by = bf.y + cos(t * 3 + bf.seed) * 10;
            const flap = 0.5 + 0.5 * abs(sin(t * 14 + bf.seed));
            at(bx, by);
            oval(-4 * flap, 0, 5 * flap, 3.5, bf.col, '#ffffff', 1);
            oval(4 * flap, 0, 5 * flap, 3.5, bf.col, '#ffffff', 1);
            end();
          });
        }

        // Bảng Lá chắn & Tiến độ bên trái
        box(38, 106, 178, 108, 16, '#082f49e6', '#7dd3fc', 2);
        txt('Lá chắn xanh:', 127, 126, 14, '#bae6fd');
        let shX = 127 - ((maxShields - 1) * 26) * 0.5;
        for (let i = 0; i < maxShields; i++) {
          const alive = i < shields;
          oval(shX + i * 26, 152, 10, 11, alive ? '#22c55e' : '#334155', alive ? '#ffffff' : '#64748b', 1.8);
          if (alive) txt('✓', shX + i * 26, 152, 11, '#ffffff');
        }
        txt('Đúng: ' + correctCount + '/' + items.length, 127, 182, 15, gold);
        txt('Vườn: ' + round(bloomProgress * 100) + '%', 127, 202, 13, '#86efac');

        // Khay "Món sắp tới" bên phải vườn
        box(1064, 106, 178, 108, 16, '#082f49e6', '#7dd3fc', 2);
        txt('Món sắp tới:', 1153, 125, 14, '#bae6fd');
        if (nextIdx < items.length) {
          const up = items[nextIdx];
          drawItemIcon(1105, 162, up);
          txt(up.name, 1176, 162, 13, '#ffffff');
          if (nextIdx + 1 < items.length) {
            txt('Tiếp: ' + items[nextIdx + 1].name, 1153, 196, 12, '#93c5fd');
          } else {
            txt('(Món cuối!)', 1153, 196, 12, gold);
          }
        } else {
          txt(activeItem ? 'Đang tới thùng!' : 'Hoàn tất!', 1153, 166, 14, '#86efac');
        }
      }

      function drawConveyorAndBins() {
        // Nền xưởng tái chế phía dưới (y = 232..626)
        box(24, 234, 1232, 392, 24, '#082c4d', '#38bdf866', 2.5);

        const activeTrace = traceActivePath(topo, switches);
        const activeEdgeSet = new Set(activeTrace.edges.map(e => e[0] + '->' + e[1]));

        // Vẽ tất cả các đoạn đường ray băng chuyền
        const drawEdge = (idA, idB) => {
          const a = topo.nodes[idA];
          const b = topo.nodes[idB];
          const isOn = activeEdgeSet.has(idA + '->' + idB);
          // Đế băng chuyền
          c.save();
          c.lineCap = 'round';
          c.strokeStyle = isOn ? '#1e3a8a' : '#1e293b';
          c.lineWidth = 28;
          c.beginPath(); c.moveTo(a.x, a.y); c.lineTo(b.x, b.y); c.stroke();

          // Viền sáng
          c.strokeStyle = isOn ? '#facc15' : '#475569';
          c.lineWidth = isOn ? 10 : 6;
          c.setLineDash(isOn ? [14, 12] : []);
          if (isOn) c.lineDashOffset = -(t * 65);
          c.beginPath(); c.moveTo(a.x, a.y); c.lineTo(b.x, b.y); c.stroke();
          c.restore();
        };

        drawEdge(topo.firstEdge[0], topo.firstEdge[1]);
        for (const sw of topo.switches) {
          const node = topo.nodes[sw.nodeId];
          drawEdge(sw.nodeId, node.out[0]);
          drawEdge(sw.nodeId, node.out[1]);
        }

        // Cổng nạp rác bên trái
        const st = topo.nodes.start;
        box(st.x - 62, st.y - 44, 78, 88, 16, '#1e3a8a', '#93c5fd', 2.5);
        txt('Nạp', st.x - 23, st.y - 10, 16, '#ffffff');
        txt('rác', st.x - 23, st.y + 12, 16, gold);

        // Vẽ các Thùng phân loại ở bên phải
        const bh = topo.binH;
        bins.forEach((cat, idx) => {
          const bn = topo.nodes['b' + idx];
          const meta = BIN_META[cat];
          const bx = bn.x;
          const by = bn.y - bh * 0.5;
          const bw = 216;
          const isTargeted = activeTrace.targetNodeId === ('b' + idx);
          const fl = binFlash[idx];
          const strokeCol = fl > 0 ? '#4ade80' : (fl < 0 ? '#fb7185' : (isTargeted ? gold : '#ffffff'));

          box(bx, by + 4, bw, bh, 18, '#00000044');
          box(bx, by, bw, bh, 18, meta.hex, strokeCol, isTargeted ? 4 : 2.5);
          // Nắp/viền trong
          box(bx + 10, by + 8, bw - 20, bh - 16, 12, meta.dark + '55');
          // Biểu tượng vector phân loại bên trái thùng
          oval(bx + 38, bn.y, 22, 22, '#ffffff', meta.dark, 2);
          at(bx + 38, bn.y);
          if (cat === 'organic') {
            path('M-9 7 Q0 -12 10 -6 Q5 9 -9 7 Z', '#16a34a', '#14532d', 1.8);
          } else if (cat === 'recycle') {
            path('M0 -11 L9 5 L-9 5 Z', null, '#2563eb', 3);
            oval(0, 0, 4, 4, '#2563eb');
          } else if (cat === 'hazard') {
            path('M2 -12 L-8 1 L0 1 L-3 12 L8 -1 L0 -1 Z', '#ef4444', '#7f1d1d', 1.5);
          } else {
            box(-8, -8, 16, 17, 3, '#64748b', '#1e293b', 1.8);
            box(-10, -10, 20, 4, 2, '#475569');
          }
          end();
          // Tên & ví dụ rác
          txt(meta.short, bx + 128, bn.y - 12, 20, meta.ink);
          txt(meta.sub, bx + 128, bn.y + 14, 12, meta.light);
        });

        // Vẽ các Cần gạt chuyển hướng [1], [2], [3]
        for (const sw of topo.switches) {
          const stVal = switches[sw.idx] ? 1 : 0;
          const node = topo.nodes[sw.nodeId];
          const targetOut = topo.nodes[node.out[stVal]];
          const ang = Math.atan2(targetOut.y - node.y, targetOut.x - node.x);

          // Đế khớp nối
          oval(sw.x, sw.y, 26, 26, '#0f172a', '#93c5fd', 2.5);
          // Tay gạt xoay về nhánh đang mở
          at(sw.x, sw.y, 1, ang);
          box(0, -6, 40, 12, 6, gold, '#78350f', 2);
          path('M34 -9 L45 0 L34 9 Z', '#ffffff', '#78350f', 1.5);
          end();

          // Nút số [1], [2], [3] to rõ ngay dưới/trên ngã rẽ để dễ bấm
          oval(sw.x, sw.y, 18, 18, '#f59e0b', '#ffffff', 2.5);
          txt(sw.key, sw.x, sw.y, 19, '#082f49');
          txt(stVal === 0 ? '▲ Trên' : '▼ Dưới', sw.x, sw.y + 38, 13, '#fef08a', '#082f49');
        }

        // Vẽ món rác đang chạy trên băng chuyền
        if (activeItem) {
          drawItemIcon(activeItem.x, activeItem.y, activeItem.item);
          box(activeItem.x - 58, activeItem.y + 27, 116, 24, 10, '#0f172ae6', gold, 1.8);
          txt(activeItem.item.name, activeItem.x, activeItem.y + 39, 14, '#ffffff');
        }

        // Nút Tăng tốc / Xả nhanh ở góc dưới trái
        box(BOOST_BTN.x, BOOST_BTN.y + 4, BOOST_BTN.w, BOOST_BTN.h, 16, '#00000044');
        box(BOOST_BTN.x, BOOST_BTN.y, BOOST_BTN.w, BOOST_BTN.h, 16,
          activeItem && activeItem.boosted ? '#4ade80' : gold, '#ffffff', 2.2);
        txt('⚡ Xả nhanh (Space)', BOOST_BTN.x + BOOST_BTN.w / 2, BOOST_BTN.y + 26, 16, '#082f49');
      }

      return {
        draw(dt) {
          stepSim(min(0.05, dt || 0));
          const bg = ensureBg();
          if (bg) c.drawImage(bg, 0, STAGE_TOP);
          else box(0, STAGE_TOP, 1280, STAGE_BOT - STAGE_TOP, 0, '#092338');

          drawGardenTop();
          drawConveyorAndBins();

          // Hạt xanh bay lên tưới cây
          for (const g of greenOrbs) {
            oval(g.x, g.y, 8, 8, '#4ade80', '#ffffff', 1.8);
          }

          // Hạt nổ & thông báo nổi
          for (const p of particles) {
            c.save();
            c.globalAlpha = max(0, min(1, p.life / p.maxLife));
            oval(p.x, p.y, p.r, p.r, p.col);
            c.restore();
          }
          for (const nt of popNotes) {
            c.save();
            c.globalAlpha = max(0, min(1, nt.life * 1.4));
            txt(nt.msg, nt.x, nt.y, 17, nt.col, '#082f49');
            c.restore();
          }
        },
        tap(x, y) {
          if (done) return;
          // 1. Chạm vào các cần gạt chuyển hướng (bán kính rộng 46px để bé dễ chạm)
          for (const sw of topo.switches) {
            if (hypot(x - sw.x, y - sw.y) <= 46) {
              flipSwitch(sw.idx);
              return;
            }
          }
          // 2. Chạm nút Xả nhanh
          if (x >= BOOST_BTN.x && x <= BOOST_BTN.x + BOOST_BTN.w && y >= BOOST_BTN.y && y <= BOOST_BTN.y + BOOST_BTN.h) {
            triggerBoost();
          }
        },
        move() {},
        onkeydown(e) {
          if (done) return;
          const k = (e.key || '').toLowerCase();
          if (k === '1' || k === '2' || k === '3') {
            const idx = Number(k) - 1;
            if (idx < topo.switches.length) flipSwitch(idx);
            return;
          }
          if (k === ' ' || k === 'enter') {
            triggerBoost();
          }
        },
        onkeyup() {},
        cancel() {},
        onblur() {},
        onResume() {},
        debugState() {
          return {
            levelNum: lv.num,
            levelCode: lv.code,
            layout: cfg.layout,
            bins: bins.slice(),
            switches: switches.slice(),
            shields,
            maxShields,
            correctCount,
            wrongCount,
            nextIdx,
            totalItems: items.length,
            activeItem: activeItem ? { name: activeItem.item.name, category: activeItem.item.category, toId: activeItem.toId } : null,
            bloomProgress: +bloomProgress.toFixed(2),
            switchFlips,
            recoverCount,
            done
          };
        }
      };
    }
  });
})();

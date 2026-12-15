/* ============================================================================
 * ĐẢO 13 (GAME 12) — CẦU CÂN CÚ MÈO
 * Cân thăng bằng Toán học, tìm ẩn x & quy đổi đơn vị kg ↔ g (50 màn, 5 chặng)
 * Tương thích hoàn toàn với 10-dao/man.html (Canvas 1280x720, clip y: 90..635)
 * ============================================================================ */
(() => {
  'use strict';

  const STAGE_TOP = 90;
  const STAGE_BOT = 635;
  const PIVOT_X = 640;
  const PIVOT_Y = 266;
  const BEAM_HALF = 285;
  const LEFT_PAN_X = PIVOT_X - BEAM_HALF;   // 355
  const RIGHT_PAN_X = PIVOT_X + BEAM_HALF;  // 925

  const TRAY_AREA = { x: 28, y: 522, w: 818, h: 102 };
  const BTN_DOUBLE = { x: 856, y: 522, w: 94, h: 48 };
  const BTN_UNDO   = { x: 856, y: 576, w: 94, h: 48 };
  const BTN_CHECK  = { x: 962, y: 522, w: 192, h: 52 };
  const BTN_RESET  = { x: 962, y: 580, w: 192, h: 44 };
  const BTN_HINT_X = 1166;

  if (typeof names !== 'undefined' && Array.isArray(names)) {
    names[12] = 'Cầu cân cú mèo';
  }
  if (typeof defaultHints !== 'undefined' && Array.isArray(defaultHints)) {
    defaultHints[12] = 'Chạm quả cân (hoặc phím 1-7) rồi chạm đĩa Trái/Phải • ×2 nhân đôi • Enter kiểm tra';
  }

  const TITLES_12 = {
    1: 'Cành Cây Ban Mai',
    2: 'Đôi Cân Bằng Hữu',
    3: 'Túi Hạt Thông Rừng',
    4: 'Cân Hai Quả Nhỏ',
    5: 'Nhịp Cân Đôi Bên',
    6: 'Thử Thách Ba Quả',
    7: 'Bù Trừ Đĩa Trái',
    8: 'Cân Khéo Không Dư',
    9: 'Ghép Bộ Bốn Quả',
    10: 'Cầu Gỗ Đầu Rừng',
    11: 'Hai Bên Cân Sức',
    12: 'Bù Thêm Cho Vừa',
    13: 'Không Có Quả Lẻ',
    14: 'Nhịp Cân Phép Trừ',
    15: 'Hộp Bí Ẩn Đầu Tiên',
    16: 'Tìm Khối Hộp Xanh',
    17: 'Chiếc Hộp Khóa Vàng',
    18: 'Cặp Hộp Bằng Nhau',
    19: 'Cân Hộp Qua Hai Đĩa',
    20: 'Cú Mèo Giải Đố',
    21: 'Làm Quen Đơn Vị Gam',
    22: 'Một Ki-lô-gam Tròn',
    23: 'Nửa Ki-lô-gam Vàng',
    24: 'Đổi Gam Sang Ki-lô',
    25: 'Cân Túi Bột Rừng',
    26: 'Bội Đôi Nhân Nhanh',
    27: 'Hai Lần Năm Trăm',
    28: 'Tròn Hai Ki-lô-gam',
    29: 'Lệch Trăm Gam Nhỏ',
    30: 'Kho Lúa Cú Mèo',
    31: 'Hộp Bí Ẩn Theo Gam',
    32: 'Một Ki-lô Cộng Gam',
    33: 'Hai Hộp Một Ki-lô',
    34: 'Nhân Đôi Vượt Khó',
    35: 'Hộp X Cân Với Ki-lô',
    36: 'Tìm X Chia Đều',
    37: 'Cân Hộp Hai Vế Gam',
    38: 'Quả Cân Bội Đôi',
    39: 'Bí Mật Thư Viện Gỗ',
    40: 'Trưởng Tháp Cân Bằng',
    41: 'Hai Trăm Năm Mươi Gam',
    42: 'Ba Hộp Cùng Nặng',
    43: 'Hỗn Hợp Ki-lô Và Gam',
    44: 'Nhân Đôi Kép Thần Tốc',
    45: 'Cân Lệch Hai Bên Hộp',
    46: 'Kho Báu Hai Ngàn Gam',
    47: 'Phép Cân Bốn Tầng',
    48: 'Giải Mã Ba Chiếc Hộp',
    49: 'Thử Thách Trăm Năm Mươi',
    50: 'Đại Hội Cầu Cân Cú Mèo'
  };

  if (typeof window !== 'undefined') {
    window.EXTRA_CATALOG_TITLES = window.EXTRA_CATALOG_TITLES || {};
    window.EXTRA_CATALOG_TITLES[12] = Object.assign({}, TITLES_12);
  }

  function fmtWeight(g) {
    const val = Math.round(g);
    if (val === 0) return '0 g';
    if (val >= 1000 && val % 1000 === 0) return (val / 1000) + ' kg';
    if (val < 1000) return val + ' g';
    const kg = Math.floor(val / 1000);
    const rem = val % 1000;
    return kg + ' kg ' + rem + ' g';
  }

  function fmtShort(g) {
    const val = Math.round(g);
    if (val >= 1000 && val % 1000 === 0) return (val / 1000) + 'kg';
    if (val < 1000) return val + 'g';
    const kg = Math.floor(val / 1000);
    const rem = val % 1000;
    return kg + 'kg' + rem;
  }

  function traySlotRect(idx, total) {
    const n = Math.max(1, total);
    const gap = n >= 6 ? 8 : 12;
    const w = Math.min(118, Math.floor((TRAY_AREA.w - gap * (n - 1)) / n));
    const totalW = w * n + gap * (n - 1);
    const sx = TRAY_AREA.x + (TRAY_AREA.w - totalW) * 0.5;
    return { x: sx + idx * (w + gap), y: TRAY_AREA.y + 4, w, h: TRAY_AREA.h - 8 };
  }

  function playTone(freq, dur = 0.12, type = 'sine', vol = 0.1) {
    try {
      if (window.DaoSound && window.DaoSound.getMuted && window.DaoSound.getMuted()) return;
      let ac = window.DaoSound && window.DaoSound.getContext ? window.DaoSound.getContext() : null;
      if (!ac && typeof BaySound !== 'undefined' && BaySound.wakeContext) {
        ac = BaySound.wakeContext(null);
      }
      if (!ac || ac.state !== 'running') return;
      const scale = window.DaoSound && window.DaoSound.getSettings ? window.DaoSound.getSettings().sfxVol : 0.65;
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

  function sfxPick() { playTone(540, 0.08, 'triangle', 0.1); }
  function sfxPlace() {
    playTone(420, 0.08, 'sine', 0.12);
    setTimeout(() => playTone(630, 0.1, 'triangle', 0.09), 40);
  }
  function sfxRemove() { playTone(310, 0.09, 'sine', 0.09); }
  function sfxDouble() {
    playTone(587.33, 0.08, 'triangle', 0.11);
    setTimeout(() => playTone(880, 0.12, 'triangle', 0.11), 50);
  }
  function sfxWrong() {
    playTone(230, 0.14, 'sawtooth', 0.09);
    setTimeout(() => playTone(170, 0.18, 'sawtooth', 0.09), 90);
  }
  function sfxWin() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      setTimeout(() => playTone(f, 0.18, 'triangle', 0.12), i * 75);
    });
  }

  // Dữ liệu 50 vòng (đều kiểm chứng tồn tại nghiệm chính xác bằng solver)
  const RAW_LEVELS = [
    // ================= CHẶNG 1 (1–10): LÀM QUEN CÂN THĂNG BẰNG (KG TRÒN) =================
    {
      num: 1, stage: 1, isSafeIntro: true,
      goal: 'Đặt quả cân vừa đúng 5 kg lên đĩa Phải để cầu cân thăng bằng',
      hint: 'Chạm quả 5 kg ở khay dưới, chạm Đĩa Phải rồi bấm Kiểm tra',
      skillTag: 'G12_S1_EQUAL_SINGLE', skillLabel: 'Nhận biết thăng bằng đơn giản với 1 quả cân',
      leftFixed: [5000], rightFixed: [],
      tray: [{ g: 5000, qty: 2 }, { g: 2000, qty: 2 }, { g: 1000, qty: 2 }],
      maxDoubles: 0, parMoves: 1,
      sol: [{ s: 'R', g: 5000 }]
    },
    {
      num: 2, stage: 1,
      goal: 'Đĩa Trái nặng 4 kg. Hãy đặt quả cân lên đĩa Phải cho cân bằng',
      hint: 'Ghép 2 quả cân cộng lại bằng 4 kg (ví dụ 2 kg + 2 kg)',
      skillTag: 'G12_S1_ADD_TWO', skillLabel: 'Cộng 2 quả cân để đạt khối lượng cho trước',
      leftFixed: [4000], rightFixed: [],
      tray: [{ g: 2000, qty: 3 }, { g: 1000, qty: 2 }, { g: 3000, qty: 1 }],
      maxDoubles: 0, parMoves: 2,
      sol: [{ s: 'R', g: 2000 }, { s: 'R', g: 2000 }]
    },
    {
      num: 3, stage: 1,
      goal: 'Đĩa Phải có túi hạt 7 kg. Đặt quả cân lên đĩa Trái cho cân bằng',
      hint: 'Tìm hai quả cân có tổng bằng 7 kg đặt sang Đĩa Trái',
      skillTag: 'G12_S1_LEFT_ADD', skillLabel: 'Cân bằng từ phía bên trái cầu cân',
      leftFixed: [], rightFixed: [7000],
      tray: [{ g: 5000, qty: 1 }, { g: 2000, qty: 2 }, { g: 1000, qty: 2 }],
      maxDoubles: 0, parMoves: 2,
      sol: [{ s: 'L', g: 5000 }, { s: 'L', g: 2000 }]
    },
    {
      num: 4, stage: 1,
      goal: 'Đĩa Trái có 9 kg, đĩa Phải đã có 4 kg. Đặt thêm phần còn thiếu!',
      hint: 'Tính phép trừ: 9 kg - 4 kg = 5 kg, đặt thêm lên Đĩa Phải',
      skillTag: 'G12_S1_DIFF_ONE', skillLabel: 'Tìm phần chênh lệch giữa hai đĩa cân',
      leftFixed: [9000], rightFixed: [4000],
      tray: [{ g: 5000, qty: 1 }, { g: 3000, qty: 2 }, { g: 1000, qty: 2 }],
      maxDoubles: 0, parMoves: 1,
      sol: [{ s: 'R', g: 5000 }]
    },
    {
      num: 5, stage: 1,
      goal: 'Đĩa Trái có 3 kg + 5 kg, đĩa Phải có 2 kg. Cân bằng hai đĩa!',
      hint: 'Đĩa Trái đang có 8 kg. Đĩa Phải cần thêm 6 kg nữa!',
      skillTag: 'G12_S1_MULTI_FIXED', skillLabel: 'Cộng khối lượng có sẵn trên mỗi đĩa rồi bù phần thiếu',
      leftFixed: [3000, 5000], rightFixed: [2000],
      tray: [{ g: 4000, qty: 1 }, { g: 2000, qty: 2 }, { g: 1000, qty: 2 }],
      maxDoubles: 0, parMoves: 2,
      sol: [{ s: 'R', g: 4000 }, { s: 'R', g: 2000 }]
    },
    {
      num: 6, stage: 1,
      goal: 'Đĩa Trái có 6 kg, đĩa Phải có 13 kg. Hãy bù đủ vào đĩa Trái!',
      hint: '13 kg - 6 kg = 7 kg. Ghép 5 kg + 2 kg lên Đĩa Trái',
      skillTag: 'G12_S1_BRIDGE_7', skillLabel: 'Bù hiệu số 7 kg bằng cặp quả cân',
      leftFixed: [6000], rightFixed: [13000],
      tray: [{ g: 5000, qty: 1 }, { g: 2000, qty: 2 }, { g: 1000, qty: 2 }],
      maxDoubles: 0, parMoves: 2,
      sol: [{ s: 'L', g: 5000 }, { s: 'L', g: 2000 }]
    },
    {
      num: 7, stage: 1,
      goal: 'Đĩa Trái có 4 kg, đĩa Phải có 7 kg. Chỉ dùng 2 quả 5 kg và 2 kg!',
      hint: 'Đặt 5 kg sang Trái (4+5=9) và 2 kg sang Phải (7+2=9)!',
      skillTag: 'G12_S1_BOTH_SIDES_INTRO', skillLabel: 'Đặt quả cân ở cả hai đĩa để bù trừ cân bằng',
      leftFixed: [4000], rightFixed: [7000],
      tray: [{ g: 5000, qty: 1 }, { g: 2000, qty: 1 }, { g: 1000, qty: 1 }],
      maxDoubles: 0, parMoves: 2,
      sol: [{ s: 'L', g: 5000 }, { s: 'R', g: 2000 }]
    },
    {
      num: 8, stage: 1,
      goal: 'Đĩa Trái 15 kg, đĩa Phải 6 kg. Ghép tròn 9 kg vào đĩa Phải!',
      hint: 'Có thể ghép 5 kg + 3 kg + 1 kg hoặc 4 kg + 5 kg',
      skillTag: 'G12_S1_TRIPLE_SUM', skillLabel: 'Ghép 3 quả cân để tạo tổng 9 kg',
      leftFixed: [15000], rightFixed: [6000],
      tray: [{ g: 5000, qty: 1 }, { g: 3000, qty: 1 }, { g: 2000, qty: 1 }, { g: 1000, qty: 2 }],
      maxDoubles: 0, parMoves: 3,
      sol: [{ s: 'R', g: 5000 }, { s: 'R', g: 3000 }, { s: 'R', g: 1000 }]
    },
    {
      num: 9, stage: 1,
      goal: 'Cân bằng 5 kg + 6 kg (Trái) với 3 kg (Phải) bằng các quả cân lẻ',
      hint: 'Tổng Trái là 11 kg, Phải cần thêm 8 kg = 4 kg + 3 kg + 1 kg',
      skillTag: 'G12_S1_SUM_11', skillLabel: 'Tổng hợp hai vế dưới 20 kg',
      leftFixed: [5000, 6000], rightFixed: [3000],
      tray: [{ g: 4000, qty: 1 }, { g: 3000, qty: 1 }, { g: 2000, qty: 1 }, { g: 1000, qty: 2 }],
      maxDoubles: 0, parMoves: 3,
      sol: [{ s: 'R', g: 4000 }, { s: 'R', g: 3000 }, { s: 'R', g: 1000 }]
    },
    {
      num: 10, stage: 1,
      goal: 'Đĩa Trái 12 kg, đĩa Phải 17 kg. Cân bằng bằng đúng 2 quả cân!',
      hint: 'Thử đặt 8 kg vào Trái và 3 kg vào Phải: 12 + 8 = 17 + 3 = 20 kg',
      skillTag: 'G12_S1_BOSS_BOTH', skillLabel: 'Vận dụng đặt cả hai bên vượt chặng 1',
      leftFixed: [12000], rightFixed: [17000],
      tray: [{ g: 8000, qty: 1 }, { g: 4000, qty: 1 }, { g: 3000, qty: 1 }],
      maxDoubles: 0, parMoves: 2,
      sol: [{ s: 'L', g: 8000 }, { s: 'R', g: 3000 }]
    },

    // ================= CHẶNG 2 (11–20): BÙ TRỪ HAI BÊN & HỘP BÍ ẨN X (KG) =================
    {
      num: 11, stage: 2,
      goal: 'Đĩa Trái 8 kg + 7 kg, đĩa Phải 9 kg. Đặt cân cho hai đĩa bằng nhau!',
      hint: '8 + 7 = 15 kg. Đặt thêm 6 kg vào Đĩa Phải (hoặc bù 2 bên)',
      skillTag: 'G12_S2_ADD_DIFF', skillLabel: 'Tính tổng nhiều khối rồi bù chênh lệch',
      leftFixed: [8000, 7000], rightFixed: [9000],
      tray: [{ g: 4000, qty: 1 }, { g: 2000, qty: 2 }, { g: 1000, qty: 2 }],
      maxDoubles: 1, parMoves: 2,
      sol: [{ s: 'R', g: 4000 }, { s: 'R', g: 2000 }]
    },
    {
      num: 12, stage: 2,
      goal: 'Trái có 9 kg, Phải có 14 kg. Không có quả 5 kg, hãy cân bằng 2 đĩa!',
      hint: 'Đặt 7 kg bên Trái và 2 kg bên Phải để cùng đạt 16 kg!',
      skillTag: 'G12_S2_NO_DIRECT_5', skillLabel: 'Cân bằng hai bên khi không có quả cân bằng đúng hiệu số',
      leftFixed: [9000], rightFixed: [14000],
      tray: [{ g: 7000, qty: 1 }, { g: 3000, qty: 1 }, { g: 2000, qty: 1 }],
      maxDoubles: 0, parMoves: 2,
      sol: [{ s: 'L', g: 7000 }, { s: 'R', g: 2000 }]
    },
    {
      num: 13, stage: 2,
      goal: 'Trái có 11 kg, Phải có 4 kg. Hãy dùng cả 2 đĩa nếu cần!',
      hint: 'Đặt 10 kg sang Phải và 3 kg sang Trái, hoặc dùng ×2 với quả 3 kg?',
      skillTag: 'G12_S2_SWAP_BAL', skillLabel: 'Tìm cặp bù trừ 7 kg qua phép đặt 2 bên',
      leftFixed: [11000], rightFixed: [4000],
      tray: [{ g: 10000, qty: 1 }, { g: 3000, qty: 1 }, { g: 2000, qty: 1 }],
      maxDoubles: 0, parMoves: 2,
      sol: [{ s: 'R', g: 10000 }, { s: 'L', g: 3000 }]
    },
    {
      num: 14, stage: 2,
      goal: 'Trái 6 kg + 8 kg, Phải 5 kg + 4 kg. Cân bằng chỉ với quả 5 kg và 2 kg!',
      hint: 'Trái = 14 kg, Phải = 9 kg (thiếu 5 kg). Bấm ×2 quả 2 kg + 1 kg? Hoặc đặt 5 kg!',
      skillTag: 'G12_S2_MULTI_BOTH', skillLabel: 'Tổng hợp nhiều khối cố định trên cả hai đĩa',
      leftFixed: [6000, 8000], rightFixed: [5000, 4000],
      tray: [{ g: 5000, qty: 1 }, { g: 2000, qty: 2 }, { g: 1000, qty: 1 }],
      maxDoubles: 1, parMoves: 1,
      sol: [{ s: 'R', g: 5000 }]
    },
    {
      num: 15, stage: 2,
      goal: 'Hộp bí ẩn x đầu tiên! Biết x + 2 kg = 6 kg. Cân bằng đĩa có hộp x!',
      hint: 'Giải ra x = 4 kg. Đĩa Trái có x (4 kg), vậy đặt 4 kg lên Đĩa Phải!',
      skillTag: 'G12_S2_X_INTRO', skillLabel: 'Giải tìm giá trị hộp bí ẩn x cơ bản',
      leftFixed: [], rightFixed: [], leftX: 1, rightX: 0, secretX: 4000,
      xClue: 'Biết: x + 2 kg = 6 kg',
      tray: [{ g: 4000, qty: 1 }, { g: 3000, qty: 1 }, { g: 1000, qty: 2 }],
      maxDoubles: 0, parMoves: 1,
      sol: [{ s: 'R', g: 4000 }]
    },
    {
      num: 16, stage: 2,
      goal: 'Biết x + 3 kg = 10 kg. Đĩa Trái có x + 2 kg. Hãy cân bằng đĩa Phải!',
      hint: 'Tìm x = 7 kg -> Đĩa Trái nặng 7 + 2 = 9 kg. Đặt 9 kg lên Đĩa Phải!',
      skillTag: 'G12_S2_X_PLUS_CONST', skillLabel: 'Tính tổng x + hằng số để cân bằng đĩa đối diện',
      leftFixed: [2000], rightFixed: [], leftX: 1, rightX: 0, secretX: 7000,
      xClue: 'Biết: x + 3 kg = 10 kg',
      tray: [{ g: 5000, qty: 1 }, { g: 4000, qty: 1 }, { g: 3000, qty: 1 }, { g: 1000, qty: 2 }],
      maxDoubles: 0, parMoves: 2,
      sol: [{ s: 'R', g: 5000 }, { s: 'R', g: 4000 }]
    },
    {
      num: 17, stage: 2,
      goal: 'Biết x - 2 kg = 4 kg. Đĩa Phải có x + 1 kg, đĩa Trái có 3 kg!',
      hint: 'x = 6 kg nên Đĩa Phải là 7 kg. Đĩa Trái mới có 3 kg, cần thêm 4 kg!',
      skillTag: 'G12_S2_X_MINUS', skillLabel: 'Tìm x từ phép trừ và bù phần thiếu',
      leftFixed: [3000], rightFixed: [1000], leftX: 0, rightX: 1, secretX: 6000,
      xClue: 'Biết: x - 2 kg = 4 kg',
      tray: [{ g: 4000, qty: 1 }, { g: 2000, qty: 2 }, { g: 1000, qty: 2 }],
      maxDoubles: 1, parMoves: 1,
      sol: [{ s: 'L', g: 4000 }]
    },
    {
      num: 18, stage: 2,
      goal: 'Cặp hộp bằng nhau! Biết 2 × x = 10 kg. Đĩa Trái có 2 hộp x, đĩa Phải có 3 kg!',
      hint: '2 × x = 10 kg, trừ sẵn 3 kg bên Phải -> cần thêm 7 kg bên Phải!',
      skillTag: 'G12_S2_TWO_X', skillLabel: 'Cân bằng khi trên đĩa có 2 hộp x',
      leftFixed: [], rightFixed: [3000], leftX: 2, rightX: 0, secretX: 5000,
      xClue: 'Biết: 2 × x = 10 kg',
      tray: [{ g: 5000, qty: 1 }, { g: 2000, qty: 2 }, { g: 1000, qty: 2 }],
      maxDoubles: 0, parMoves: 2,
      sol: [{ s: 'R', g: 5000 }, { s: 'R', g: 2000 }]
    },
    {
      num: 19, stage: 2,
      goal: 'Mỗi bên đều có hộp x! Trái có x + 8 kg, Phải có x + 3 kg!',
      hint: 'Vì x giống nhau ở cả 2 bên nên chỉ cần bù phần chênh 8 - 3 = 5 kg!',
      skillTag: 'G12_S2_X_BOTH_SIDES', skillLabel: 'Rút gọn ẩn x xuất hiện ở cả hai vế cân',
      leftFixed: [8000], rightFixed: [3000], leftX: 1, rightX: 1, secretX: 6000,
      xClue: 'Biết: hai hộp x nặng bằng nhau (x > 0)',
      tray: [{ g: 5000, qty: 1 }, { g: 3000, qty: 1 }, { g: 2000, qty: 1 }],
      maxDoubles: 0, parMoves: 1,
      sol: [{ s: 'R', g: 5000 }]
    },
    {
      num: 20, stage: 2,
      goal: 'Biết x + 4 kg = 12 kg. Trái có 2 × x, Phải có x + 3 kg. Cân bằng hai đĩa!',
      hint: 'x = 8 kg -> Trái = 16 kg, Phải = 11 kg. Hoặc rút 1 hộp x: còn x vs 3 kg -> bù 5 kg!',
      skillTag: 'G12_S2_BOSS_2X_VS_X', skillLabel: 'Giải phương trình 2x = x + 3 + phần bù',
      leftFixed: [], rightFixed: [3000], leftX: 2, rightX: 1, secretX: 8000,
      xClue: 'Biết: x + 4 kg = 12 kg',
      tray: [{ g: 4000, qty: 1 }, { g: 3000, qty: 1 }, { g: 1000, qty: 2 }],
      maxDoubles: 1, parMoves: 2,
      sol: [{ s: 'R', g: 4000 }, { s: 'R', g: 1000 }]
    },

    // ================= CHẶNG 3 (21–30): QUY ĐỔI 1 KG = 1000 G & NÚT ×2 =================
    {
      num: 21, stage: 3,
      goal: 'Làm quen gam! Đĩa Trái nặng 800 g. Đặt quả cân lên đĩa Phải cho cân bằng',
      hint: 'Ghép 500 g + 300 g = 800 g lên Đĩa Phải',
      skillTag: 'G12_S3_GRAM_INTRO', skillLabel: 'Cộng khối lượng đơn vị gam (g)',
      leftFixed: [800], rightFixed: [],
      tray: [{ g: 500, qty: 2 }, { g: 300, qty: 1 }, { g: 200, qty: 2 }],
      maxDoubles: 0, parMoves: 2,
      sol: [{ s: 'R', g: 500 }, { s: 'R', g: 300 }]
    },
    {
      num: 22, stage: 3,
      goal: 'Đổi đơn vị: 1 kg = 1000 g! Cân bằng túi 1 kg bằng các quả cân gam',
      hint: '1 kg = 1000 g. Hãy ghép các quả gam cộng lại vừa tròn 1000 g!',
      skillTag: 'G12_S3_1KG_TO_G', skillLabel: 'Quy đổi 1 kg = 1000 g bằng tổng các quả gam',
      leftFixed: [1000], rightFixed: [],
      tray: [{ g: 500, qty: 1 }, { g: 300, qty: 1 }, { g: 200, qty: 2 }],
      maxDoubles: 0, parMoves: 3,
      sol: [{ s: 'R', g: 500 }, { s: 'R', g: 300 }, { s: 'R', g: 200 }]
    },
    {
      num: 23, stage: 3,
      goal: 'Đĩa Trái có 500 g + 500 g. Đặt 1 quả cân kg lên đĩa Phải!',
      hint: '500 g + 500 g = 1000 g = 1 kg!',
      skillTag: 'G12_S3_G_TO_1KG', skillLabel: 'Nhận biết 500 g + 500 g = 1 kg',
      leftFixed: [500, 500], rightFixed: [],
      tray: [{ g: 1000, qty: 1 }, { g: 2000, qty: 1 }, { g: 400, qty: 2 }],
      maxDoubles: 0, parMoves: 1,
      sol: [{ s: 'R', g: 1000 }]
    },
    {
      num: 24, stage: 3,
      goal: 'Đĩa Trái 1 kg 300 g, đĩa Phải 600 g. Đặt thêm phần còn thiếu!',
      hint: '1 kg 300 g = 1300 g. Còn thiếu 1300 - 600 = 700 g!',
      skillTag: 'G12_S3_MIX_SUB', skillLabel: 'Đổi hỗn hợp kg g ra gam để làm phép trừ',
      leftFixed: [1300], rightFixed: [600],
      tray: [{ g: 500, qty: 1 }, { g: 200, qty: 2 }, { g: 100, qty: 2 }],
      maxDoubles: 0, parMoves: 2,
      sol: [{ s: 'R', g: 500 }, { s: 'R', g: 200 }]
    },
    {
      num: 25, stage: 3,
      goal: 'Đĩa Trái 900 g, đĩa Phải 2 kg. Bù vào đĩa Trái cho cân bằng!',
      hint: '2 kg = 2000 g. 2000 - 900 = 1100 g = 1 kg + 100 g!',
      skillTag: 'G12_S3_2KG_SUB', skillLabel: 'Đổi 2 kg = 2000 g rồi trừ số gam lẻ',
      leftFixed: [900], rightFixed: [2000],
      tray: [{ g: 1000, qty: 1 }, { g: 500, qty: 1 }, { g: 100, qty: 2 }],
      maxDoubles: 0, parMoves: 2,
      sol: [{ s: 'L', g: 1000 }, { s: 'L', g: 100 }]
    },
    {
      num: 26, stage: 3,
      goal: 'Dùng nút ×2! Chỉ có 1 quả 500 g trong khay, hãy cân bằng 1 kg!',
      hint: 'Bấm nút ×2 sáng lên, chọn quả 500 g rồi chạm Đĩa Phải để đặt 1000 g!',
      skillTag: 'G12_S3_DOUBLE_INTRO', skillLabel: 'Sử dụng nút nhân đôi ×2 biến 500 g thành 1 kg',
      leftFixed: [1000], rightFixed: [],
      tray: [{ g: 500, qty: 1 }, { g: 200, qty: 1 }, { g: 100, qty: 1 }],
      maxDoubles: 1, parMoves: 1,
      sol: [{ s: 'R', g: 500, d: true }]
    },
    {
      num: 27, stage: 3,
      goal: 'Đĩa Trái 1 kg 600 g, đĩa Phải 400 g. Dùng ×2 cùng quả cân vừa khít!',
      hint: 'Thiếu 1200 g. Có thể dùng ×2 cho quả 500 g (1000 g) + 200 g!',
      skillTag: 'G12_S3_DOUBLE_PLUS', skillLabel: 'Kết hợp quả nhân đôi ×2 với quả đơn',
      leftFixed: [1600], rightFixed: [400],
      tray: [{ g: 500, qty: 1 }, { g: 200, qty: 2 }, { g: 100, qty: 1 }],
      maxDoubles: 1, parMoves: 2,
      sol: [{ s: 'R', g: 500, d: true }, { s: 'R', g: 200 }]
    },
    {
      num: 28, stage: 3,
      goal: 'Đĩa Trái 1 kg 400 g, đĩa Phải 2 kg 200 g. Cân bằng cả hai đĩa!',
      hint: 'Chênh lệch 800 g. Đặt 1 kg bên Trái và 200 g bên Phải (hoặc 500+300)!',
      skillTag: 'G12_S3_BOTH_GRAMS', skillLabel: 'Bù trừ qua 2 đĩa với đơn vị kg và gam',
      leftFixed: [1400], rightFixed: [2200],
      tray: [{ g: 1000, qty: 1 }, { g: 200, qty: 2 }, { g: 100, qty: 1 }],
      maxDoubles: 0, parMoves: 2,
      sol: [{ s: 'L', g: 1000 }, { s: 'R', g: 200 }]
    },
    {
      num: 29, stage: 3,
      goal: 'Đĩa Trái 2 kg 500 g, đĩa Phải 700 g. Cần thêm 1 kg 800 g bằng nút ×2!',
      hint: 'Thử ×2 quả 500 g (1000 g) + 500 g? Không, ×2 quả 400 g (800 g) + 1 kg!',
      skillTag: 'G12_S3_DOUBLE_400', skillLabel: 'Nhân đôi 400 g thành 800 g cộng thêm 1 kg',
      leftFixed: [2500], rightFixed: [700],
      tray: [{ g: 1000, qty: 1 }, { g: 400, qty: 1 }, { g: 300, qty: 1 }],
      maxDoubles: 1, parMoves: 2,
      sol: [{ s: 'R', g: 1000 }, { s: 'R', g: 400, d: true }]
    },
    {
      num: 30, stage: 3,
      goal: 'Kho lúa Cú Mèo! Trái 3 kg, Phải 1 kg 300 g. Cân bằng bằng tối đa 2 lần đặt!',
      hint: 'Thiếu 1700 g. Dùng ×2 quả 800 g + 100 g hoặc đặt 1 kg bên Phải + ...',
      skillTag: 'G12_S3_BOSS_GRAM', skillLabel: 'Tổng hợp đổi đơn vị và nhân đôi chặng 3',
      leftFixed: [3000], rightFixed: [1300],
      tray: [{ g: 800, qty: 1 }, { g: 500, qty: 1 }, { g: 100, qty: 2 }],
      maxDoubles: 1, parMoves: 2,
      sol: [{ s: 'R', g: 800, d: true }, { s: 'R', g: 100 }]
    },

    // ================= CHẶNG 4 (31–40): HỘP BÍ ẨN X + QUY ĐỔI KG ↔ G + ×2 =================
    {
      num: 31, stage: 4,
      goal: 'Biết x + 400 g = 1 kg. Đĩa Trái có hộp x, hãy cân bằng đĩa Phải!',
      hint: '1 kg = 1000 g -> x = 600 g. Đặt 500 g + 100 g lên Đĩa Phải!',
      skillTag: 'G12_S4_X_GRAM_1KG', skillLabel: 'Tìm ẩn x theo phép đổi 1 kg = 1000 g',
      leftFixed: [], rightFixed: [], leftX: 1, rightX: 0, secretX: 600,
      xClue: 'Biết: x + 400 g = 1 kg',
      tray: [{ g: 500, qty: 1 }, { g: 200, qty: 1 }, { g: 100, qty: 2 }],
      maxDoubles: 0, parMoves: 2,
      sol: [{ s: 'R', g: 500 }, { s: 'R', g: 100 }]
    },
    {
      num: 32, stage: 4,
      goal: 'Biết x + 700 g = 1 kg 500 g. Đĩa Trái có x + 200 g, đĩa Phải có 400 g!',
      hint: 'x = 800 g -> Trái = 1000 g. Phải đang có 400 g nên cần thêm 600 g!',
      skillTag: 'G12_S4_X_1500G', skillLabel: 'Tính giá trị x và cân bằng hiệu số gam',
      leftFixed: [200], rightFixed: [400], leftX: 1, rightX: 0, secretX: 800,
      xClue: 'Biết: x + 700 g = 1 kg 500 g',
      tray: [{ g: 300, qty: 1 }, { g: 200, qty: 1 }, { g: 100, qty: 2 }],
      maxDoubles: 1, parMoves: 1,
      sol: [{ s: 'R', g: 300, d: true }]
    },
    {
      num: 33, stage: 4,
      goal: 'Biết 2 × x = 1 kg 400 g. Đĩa Trái có 1 hộp x, đĩa Phải có 1 kg!',
      hint: 'Một nửa của 1400 g là x = 700 g. Đĩa Trái thiếu 300 g so với 1 kg!',
      skillTag: 'G12_S4_HALF_X', skillLabel: 'Chia đôi 1 kg 400 g để tìm giá trị hộp x',
      leftFixed: [], rightFixed: [1000], leftX: 1, rightX: 0, secretX: 700,
      xClue: 'Biết: 2 × x = 1 kg 400 g',
      tray: [{ g: 500, qty: 1 }, { g: 300, qty: 1 }, { g: 200, qty: 1 }],
      maxDoubles: 0, parMoves: 1,
      sol: [{ s: 'L', g: 300 }]
    },
    {
      num: 34, stage: 4,
      goal: 'Đĩa Trái 2 kg 600 g, đĩa Phải 1 kg. Dùng nút ×2 để cân bằng!',
      hint: 'Thiếu 1600 g. Bật ×2 với quả 800 g = 1600 g trong 1 lượt!',
      skillTag: 'G12_S4_DOUBLE_800', skillLabel: 'Dùng nhân đôi 800 g = 1 kg 600 g',
      leftFixed: [2600], rightFixed: [1000],
      tray: [{ g: 800, qty: 1 }, { g: 500, qty: 1 }, { g: 100, qty: 2 }],
      maxDoubles: 1, parMoves: 1,
      sol: [{ s: 'R', g: 800, d: true }]
    },
    {
      num: 35, stage: 4,
      goal: 'Biết x + 1 kg = 2 kg 200 g. Trái có x, Phải có 500 g. Cân bằng hai đĩa!',
      hint: 'x = 1200 g. Phải cần thêm 700 g = 500 g + 200 g!',
      skillTag: 'G12_S4_X_OVER_KG', skillLabel: 'Tìm x lớn hơn 1 kg và bù gam',
      leftFixed: [], rightFixed: [500], leftX: 1, rightX: 0, secretX: 1200,
      xClue: 'Biết: x + 1 kg = 2 kg 200 g',
      tray: [{ g: 500, qty: 1 }, { g: 200, qty: 2 }, { g: 100, qty: 1 }],
      maxDoubles: 1, parMoves: 2,
      sol: [{ s: 'R', g: 500 }, { s: 'R', g: 200 }]
    },
    {
      num: 36, stage: 4,
      goal: 'Biết 2 × x + 200 g = 2 kg. Đĩa Trái có 2 × x, đĩa Phải có 600 g!',
      hint: '2 × x = 1800 g (x = 900 g). Phải thiếu 1200 g = ×2(600 g) hoặc 1 kg + 200 g!',
      skillTag: 'G12_S4_2X_EQ_2KG', skillLabel: 'Giải phương trình hai bước với đơn vị gam',
      leftFixed: [], rightFixed: [600], leftX: 2, rightX: 0, secretX: 900,
      xClue: 'Biết: 2 × x + 200 g = 2 kg',
      tray: [{ g: 600, qty: 1 }, { g: 500, qty: 1 }, { g: 200, qty: 1 }],
      maxDoubles: 1, parMoves: 1,
      sol: [{ s: 'R', g: 600, d: true }]
    },
    {
      num: 37, stage: 4,
      goal: 'Hai vế đều có x! Trái có x + 1 kg 500 g, Phải có x + 700 g!',
      hint: 'Rút gọn x hai bên: 1500 g - 700 g = 800 g. Đặt 800 g sang Phải!',
      skillTag: 'G12_S4_X_CANCEL_G', skillLabel: 'Rút gọn x hai vế kèm đổi đơn vị gam',
      leftFixed: [1500], rightFixed: [700], leftX: 1, rightX: 1, secretX: 1100,
      xClue: 'Biết: hai hộp x nặng như nhau (x > 0)',
      tray: [{ g: 400, qty: 1 }, { g: 300, qty: 1 }, { g: 100, qty: 2 }],
      maxDoubles: 1, parMoves: 1,
      sol: [{ s: 'R', g: 400, d: true }]
    },
    {
      num: 38, stage: 4,
      goal: 'Đĩa Trái 3 kg 400 g, đĩa Phải 1 kg 100 g. Cân bằng bằng quả cân bội đôi!',
      hint: 'Chênh 2300 g -> dùng ×2 quả 1 kg (= 2 kg) + 300 g lên Đĩa Phải!',
      skillTag: 'G12_S4_DOUBLE_1KG', skillLabel: 'Nhân đôi quả 1 kg kết hợp quả gam lẻ',
      leftFixed: [3400], rightFixed: [1100],
      tray: [{ g: 1000, qty: 1 }, { g: 300, qty: 1 }, { g: 200, qty: 1 }],
      maxDoubles: 1, parMoves: 2,
      sol: [{ s: 'R', g: 1000, d: true }, { s: 'R', g: 300 }]
    },
    {
      num: 39, stage: 4,
      goal: 'Biết x - 300 g = 1 kg 200 g. Trái có x + 500 g, Phải có 2 kg 400 g!',
      hint: 'x = 1500 g -> Trái = 2000 g. Phải = 2400 g. Vậy Trái thiếu 400 g!',
      skillTag: 'G12_S4_X_SUB_MIX', skillLabel: 'Cộng 1 kg 200 g với 300 g tìm x rồi so sánh hai vế',
      leftFixed: [500], rightFixed: [2400], leftX: 1, rightX: 0, secretX: 1500,
      xClue: 'Biết: x - 300 g = 1 kg 200 g',
      tray: [{ g: 500, qty: 1 }, { g: 400, qty: 1 }, { g: 200, qty: 1 }],
      maxDoubles: 0, parMoves: 1,
      sol: [{ s: 'L', g: 400 }]
    },
    {
      num: 40, stage: 4,
      goal: 'Biết x + 500 g = 1 kg 600 g. Trái có 2 × x, Phải có x + 300 g!',
      hint: 'x = 1100 g. Bên Trái hơn bên Phải đúng 1100 - 300 = 800 g!',
      skillTag: 'G12_S4_BOSS_CH4', skillLabel: 'Giải phương trình hai vế có x và đổi kg ↔ g',
      leftFixed: [], rightFixed: [300], leftX: 2, rightX: 1, secretX: 1100,
      xClue: 'Biết: x + 500 g = 1 kg 600 g',
      tray: [{ g: 500, qty: 1 }, { g: 300, qty: 1 }, { g: 200, qty: 1 }, { g: 100, qty: 1 }],
      maxDoubles: 1, parMoves: 2,
      sol: [{ s: 'R', g: 500 }, { s: 'R', g: 300 }]
    },

    // ================= CHẶNG 5 (41–50): THỬ THÁCH ĐỈNH CAO (250G/150G, NHIỀU HỘP X, ×2 KÉP) =================
    {
      num: 41, stage: 5,
      goal: 'Làm quen 250 g! Đĩa Trái 1 kg 250 g, đĩa Phải 500 g. Cân bằng hai đĩa!',
      hint: '1250 - 500 = 750 g = 500 g + 250 g!',
      skillTag: 'G12_S5_QUARTER_KG', skillLabel: 'Tính toán với mức 250 g (1/4 kg)',
      leftFixed: [1250], rightFixed: [500],
      tray: [{ g: 500, qty: 1 }, { g: 250, qty: 2 }, { g: 100, qty: 1 }],
      maxDoubles: 1, parMoves: 2,
      sol: [{ s: 'R', g: 500 }, { s: 'R', g: 250 }]
    },
    {
      num: 42, stage: 5,
      goal: 'Biết 3 × x = 2 kg 250 g. Đĩa Trái có 2 × x, đĩa Phải có 1 kg!',
      hint: 'x = 750 g nên 2 × x = 1500 g. Đĩa Phải thiếu 500 g!',
      skillTag: 'G12_S5_THREE_X', skillLabel: 'Chia 3 tìm x = 750 g rồi suy ra 2x',
      leftFixed: [], rightFixed: [1000], leftX: 2, rightX: 0, secretX: 750,
      xClue: 'Biết: 3 × x = 2 kg 250 g',
      tray: [{ g: 250, qty: 2 }, { g: 500, qty: 1 }, { g: 100, qty: 1 }],
      maxDoubles: 1, parMoves: 1,
      sol: [{ s: 'R', g: 500 }]
    },
    {
      num: 43, stage: 5,
      goal: 'Đĩa Trái 2 kg 750 g, đĩa Phải 1 kg 250 g. Dùng nút ×2 thật khéo!',
      hint: 'Thiếu 1500 g. Bật ×2 với quả 750 g (hoặc 1 kg + 500 g)!',
      skillTag: 'G12_S5_DOUBLE_750', skillLabel: 'Nhân đôi 750 g = 1 kg 500 g',
      leftFixed: [2750], rightFixed: [1250],
      tray: [{ g: 750, qty: 1 }, { g: 500, qty: 1 }, { g: 250, qty: 1 }],
      maxDoubles: 1, parMoves: 1,
      sol: [{ s: 'R', g: 750, d: true }]
    },
    {
      num: 44, stage: 5,
      goal: 'Nhân đôi kép! Đĩa Trái 3 kg, đĩa Phải 600 g. Dùng 2 lần ×2 với 700 g và 500 g!',
      hint: 'Thiếu 2400 g = (700 × 2) + (500 × 2) = 1400 + 1000 g!',
      skillTag: 'G12_S5_DOUBLE_TWICE', skillLabel: 'Dùng hai lần nút ×2 để tạo tổng 2 kg 400 g',
      leftFixed: [3000], rightFixed: [600],
      tray: [{ g: 700, qty: 1 }, { g: 500, qty: 1 }, { g: 200, qty: 1 }],
      maxDoubles: 2, parMoves: 2,
      sol: [{ s: 'R', g: 700, d: true }, { s: 'R', g: 500, d: true }]
    },
    {
      num: 45, stage: 5,
      goal: 'Biết 2 × x + 500 g = 2 kg 100 g. Trái có x + 400 g, Phải có 1 kg 900 g!',
      hint: '2 × x = 1600 g -> x = 800 g. Trái = 1200 g, Phải = 1900 g -> Trái thiếu 700 g!',
      skillTag: 'G12_S5_X_2100', skillLabel: 'Giải phương trình ẩn x và cân vào vế trái',
      leftFixed: [400], rightFixed: [1900], leftX: 1, rightX: 0, secretX: 800,
      xClue: 'Biết: 2 × x + 500 g = 2 kg 100 g',
      tray: [{ g: 500, qty: 1 }, { g: 200, qty: 2 }, { g: 100, qty: 1 }],
      maxDoubles: 1, parMoves: 2,
      sol: [{ s: 'L', g: 500 }, { s: 'L', g: 200 }]
    },
    {
      num: 46, stage: 5,
      goal: 'Đĩa Trái 1 kg 850 g, đĩa Phải 2 kg 600 g. Không có quả 750 g, đặt cả 2 bên!',
      hint: 'Chênh 750 g. Đặt 1 kg bên Trái và 250 g bên Phải để cùng bằng 2 kg 850 g!',
      skillTag: 'G12_S5_TWO_PAN_750', skillLabel: 'Đặt cân 2 bên tạo hiệu số 750 g',
      leftFixed: [1850], rightFixed: [2600],
      tray: [{ g: 1000, qty: 1 }, { g: 250, qty: 1 }, { g: 150, qty: 1 }],
      maxDoubles: 0, parMoves: 2,
      sol: [{ s: 'L', g: 1000 }, { s: 'R', g: 250 }]
    },
    {
      num: 47, stage: 5,
      goal: 'Đĩa Trái 4 kg 100 g, đĩa Phải 1 kg 300 g. Dùng 2 lần ×2 và quả lẻ!',
      hint: 'Thiếu 2800 g = ×2(1 kg) + ×2(400 g)!',
      skillTag: 'G12_S5_FOUR_KG_DIFF', skillLabel: 'Phối hợp 2 lần nhân đôi vượt mốc 4 kg',
      leftFixed: [4100], rightFixed: [1300],
      tray: [{ g: 1000, qty: 1 }, { g: 400, qty: 1 }, { g: 200, qty: 1 }],
      maxDoubles: 2, parMoves: 2,
      sol: [{ s: 'R', g: 1000, d: true }, { s: 'R', g: 400, d: true }]
    },
    {
      num: 48, stage: 5,
      goal: 'Biết 3 × x = 1 kg 950 g. Trái có 2 × x + 200 g, Phải có x + 1 kg 250 g!',
      hint: 'x = 650 g. Trái = 1500 g, Phải = 1900 g -> Đĩa Trái thiếu 400 g!',
      skillTag: 'G12_S5_3X_VS_X', skillLabel: 'Giải x = 650 g và đối chiếu 2x + 200 với x + 1250',
      leftFixed: [200], rightFixed: [1250], leftX: 2, rightX: 1, secretX: 650,
      xClue: 'Biết: 3 × x = 1 kg 950 g',
      tray: [{ g: 250, qty: 1 }, { g: 200, qty: 1 }, { g: 150, qty: 1 }],
      maxDoubles: 1, parMoves: 1,
      sol: [{ s: 'L', g: 200, d: true }]
    },
    {
      num: 49, stage: 5,
      goal: 'Đĩa Trái 3 kg 350 g, đĩa Phải 1 kg 900 g. Cân bằng cả hai đĩa với số lẻ 150 g!',
      hint: 'Chênh 1450 g. Hoặc đặt 1 kg 600 g? Hãy đặt ×2(800 g) bên Phải và 150 g bên Trái!',
      skillTag: 'G12_S5_ODD_150G', skillLabel: 'Bù trừ hai đĩa với bội số 150 g',
      leftFixed: [3350], rightFixed: [1900],
      tray: [{ g: 800, qty: 1 }, { g: 150, qty: 1 }, { g: 100, qty: 1 }],
      maxDoubles: 1, parMoves: 2,
      sol: [{ s: 'R', g: 800, d: true }, { s: 'L', g: 150 }]
    },
    {
      num: 50, stage: 5,
      goal: 'Đại hội Cầu Cân! Biết 2 × x + 500 g = 3 kg. Trái có 2 × x, Phải có x + 250 g!',
      hint: '2 × x = 2500 g -> x = 1250 g. Trái = 2500 g, Phải = 1500 g -> thiếu 1000 g!',
      skillTag: 'G12_S5_FINAL_BOSS', skillLabel: 'Tổng hợp đại số ẩn x, đổi đơn vị kg ↔ g và nhân đôi',
      leftFixed: [], rightFixed: [250], leftX: 2, rightX: 1, secretX: 1250,
      xClue: 'Biết: 2 × x + 500 g = 3 kg',
      tray: [{ g: 500, qty: 1 }, { g: 250, qty: 2 }, { g: 100, qty: 1 }],
      maxDoubles: 1, parMoves: 1,
      sol: [{ s: 'R', g: 500, d: true }]
    }
  ];

  function buildTestScript(spec) {
    const actions = [];
    const trayLen = spec.tray.length;
    for (const step of spec.sol) {
      if (step.d) {
        actions.push({
          type: 'click',
          x: BTN_DOUBLE.x + BTN_DOUBLE.w / 2,
          y: BTN_DOUBLE.y + BTN_DOUBLE.h / 2,
          afterMs: 140
        });
      }
      const idx = spec.tray.findIndex((t) => t.g === step.g);
      const r = traySlotRect(Math.max(0, idx), trayLen);
      actions.push({ type: 'click', x: Math.round(r.x + r.w / 2), y: Math.round(r.y + r.h / 2), afterMs: 140 });
      actions.push({ type: 'click', x: step.s === 'L' ? LEFT_PAN_X : RIGHT_PAN_X, y: 365, afterMs: 180 });
    }
    actions.push({
      type: 'click',
      x: BTN_CHECK.x + BTN_CHECK.w / 2,
      y: BTN_CHECK.y + BTN_CHECK.h / 2,
      afterMs: 220
    });
    actions.push({ type: 'waitUntilWin', timeoutMs: 8000 });
    return { actions };
  }

  window.LEVELS_12 = RAW_LEVELS.map((sp) => ({
    code: 'G12_L' + String(sp.num).padStart(2, '0'),
    num: sp.num,
    stage: sp.stage,
    isSafeIntro: !!sp.isSafeIntro,
    origin: 'new',
    title: TITLES_12[sp.num] || ('Màn ' + sp.num),
    goal: sp.goal,
    hint: sp.hint,
    skillTag: sp.skillTag,
    skillLabel: sp.skillLabel,
    winRule: 'Làm cầu cân đứng thẳng cân bằng hai bên trước khi mất hết 3 tim',
    bonusRule: 'Đạt 3 sao khi kiểm tra đúng ngay lần đầu và dùng không quá ' + sp.parMoves + ' lượt đặt',
    seed: 1200 + sp.num,
    config: {
      leftFixed: sp.leftFixed.slice(),
      rightFixed: sp.rightFixed.slice(),
      leftX: sp.leftX || 0,
      rightX: sp.rightX || 0,
      secretX: sp.secretX || 0,
      xClue: sp.xClue || '',
      tray: sp.tray.map((t) => ({ g: t.g, qty: t.qty })),
      maxDoubles: sp.maxDoubles || 0,
      parMoves: sp.parMoves || 2,
      sol: sp.sol.slice()
    },
    testScript: buildTestScript(sp)
  }));

  registerGame(12, {
    slug: 'cau_can_cu_meo',
    name: 'Cầu cân cú mèo',
    skillGroup: 'Cân bằng phương trình & Đổi đơn vị khối lượng',
    levels: window.LEVELS_12,

    create(levelIdx, ctx) {
      const lv = ctx.level || window.LEVELS_12[levelIdx] || window.LEVELS_12[0];
      const cfg = lv.config;

      let t = 0;
      let lives = 3;
      let wrongChecks = 0;
      let moveCount = 0;
      let doublesUsed = 0;
      let selectedTrayIdx = -1;
      let doubleActive = false;
      let done = false;
      let winningAnim = false;
      let winTimer = 0;

      // Bản sao khay quả cân
      const tray = cfg.tray.map((item, idx) => ({
        idx,
        g: item.g,
        totalQty: item.qty,
        remQty: item.qty
      }));

      // Các quả cân người chơi đặt lên 2 đĩa
      const leftPlaced = [];
      const rightPlaced = [];
      const undoStack = [];

      // Hiệu ứng vật lý cầu bập bênh & hạt
      let tiltAngle = 0;
      let tiltVel = 0;
      let owlBob = 0;
      let owlHappy = 0;
      let shakeTimer = 0;
      let feedbackMsg = '';
      let feedbackCol = '#fef08a';
      let feedbackTimer = 0;
      const particles = [];

      // Offscreen background cache (an toàn cả Node VM lẫn Browser)
      let bgCanvas = null;
      function drawBgTo(gCtx) {
        // Bầu trời rừng đêm hoàng hôn ấm áp (y: 90..635)
        const sky = gCtx.createLinearGradient(0, STAGE_TOP, 0, STAGE_BOT);
        sky.addColorStop(0, '#091f3e');
        sky.addColorStop(0.55, '#123a63');
        sky.addColorStop(1, '#0b2640');
        gCtx.fillStyle = sky;
        gCtx.fillRect(0, STAGE_TOP, 1280, STAGE_BOT - STAGE_TOP);

        // Mặt trăng tròn dịu phía sau tháp cây
        gCtx.fillStyle = 'rgba(254, 249, 195, 0.14)';
        gCtx.beginPath(); gCtx.arc(210, 185, 82, 0, PI * 2); gCtx.fill();
        gCtx.fillStyle = 'rgba(254, 240, 138, 0.28)';
        gCtx.beginPath(); gCtx.arc(210, 185, 48, 0, PI * 2); gCtx.fill();

        // Đồi rêu và bóng cây rừng xa
        gCtx.fillStyle = '#0c304b';
        gCtx.beginPath();
        gCtx.moveTo(0, 470);
        gCtx.quadraticCurveTo(280, 410, 640, 455);
        gCtx.quadraticCurveTo(1000, 495, 1280, 430);
        gCtx.lineTo(1280, 540);
        gCtx.lineTo(0, 540);
        gCtx.closePath();
        gCtx.fill();

        // Thảm cỏ bệ gỗ dưới chân trụ cân
        gCtx.fillStyle = '#134e4a';
        gCtx.fillRect(0, 490, 1280, 42);
        gCtx.fillStyle = '#071b33';
        gCtx.fillRect(0, 514, 1280, 125);
      }

      function ensureBg() {
        if (bgCanvas) return bgCanvas;
        if (typeof document !== 'undefined' && document.createElement) {
          bgCanvas = document.createElement('canvas');
          bgCanvas.width = 1280;
          bgCanvas.height = 720;
          const bCtx = bgCanvas.getContext('2d');
          drawBgTo(bCtx);
          return bgCanvas;
        }
        return null;
      }

      function calcSums() {
        const leftFixedSum = cfg.leftFixed.reduce((s, v) => s + v, 0);
        const rightFixedSum = cfg.rightFixed.reduce((s, v) => s + v, 0);
        const leftBase = leftFixedSum + (cfg.leftX || 0) * (cfg.secretX || 0);
        const rightBase = rightFixedSum + (cfg.rightX || 0) * (cfg.secretX || 0);
        const leftAdd = leftPlaced.reduce((s, it) => s + it.g * (it.dbl ? 2 : 1), 0);
        const rightAdd = rightPlaced.reduce((s, it) => s + it.g * (it.dbl ? 2 : 1), 0);
        return {
          leftFixedSum,
          rightFixedSum,
          leftBase,
          rightBase,
          leftAdd,
          rightAdd,
          leftTotal: leftBase + leftAdd,
          rightTotal: rightBase + rightAdd
        };
      }

      function spawnBurst(x, y, col, count = 14) {
        for (let i = 0; i < count; i++) {
          const ang = (PI * 2 * i) / count + (i % 3) * 0.15;
          const spd = 75 + (i % 4) * 42;
          particles.push({
            x, y,
            vx: cos(ang) * spd,
            vy: sin(ang) * spd - 45,
            life: 0.65,
            maxLife: 0.65,
            r: 3 + (i % 3) * 1.4,
            col
          });
        }
      }

      function setFeedback(msg, col = '#fef08a', dur = 2.2) {
        feedbackMsg = msg;
        feedbackCol = col;
        feedbackTimer = dur;
      }

      function updateHudLabel() {
        const sums = calcSums();
        const remDoubles = max(0, (cfg.maxDoubles || 0) - doublesUsed);
        const dTxt = cfg.maxDoubles > 0 ? (' • ×2 còn ' + remDoubles) : '';
        ctx.setLabel('Lượt đặt: ' + moveCount + '/' + cfg.parMoves + dTxt + (sums.leftTotal === sums.rightTotal && moveCount > 0 ? ' • Đã cân bằng!' : ''));
      }

      function selectFirstAvailable() {
        if (selectedTrayIdx >= 0 && tray[selectedTrayIdx] && tray[selectedTrayIdx].remQty > 0) return;
        const found = tray.findIndex((it) => it.remQty > 0);
        selectedTrayIdx = found >= 0 ? found : -1;
      }

      function placeOnPan(side) {
        if (done || winningAnim) return;
        if (selectedTrayIdx < 0 || !tray[selectedTrayIdx] || tray[selectedTrayIdx].remQty <= 0) {
          selectFirstAvailable();
          if (selectedTrayIdx < 0) {
            setFeedback('Hết quả cân ở khay rồi! Bấm quả trên đĩa để gỡ lại.', '#fda4af');
            sfxWrong();
            return;
          }
        }
        const arr = side === 'L' ? leftPlaced : rightPlaced;
        if (arr.length >= 7) {
          setFeedback('Đĩa đã đầy 7 quả rồi!', '#fda4af');
          sfxWrong();
          return;
        }
        const slot = tray[selectedTrayIdx];
        const useDouble = doubleActive && doublesUsed < (cfg.maxDoubles || 0);
        if (doubleActive && !useDouble) {
          doubleActive = false;
        }
        slot.remQty--;
        if (useDouble) {
          doublesUsed++;
          doubleActive = false;
        }
        const item = {
          id: moveCount + 1,
          trayIdx: slot.idx,
          g: slot.g,
          dbl: useDouble
        };
        arr.push(item);
        undoStack.push({ side, item });
        moveCount++;

        const panX = side === 'L' ? LEFT_PAN_X : RIGHT_PAN_X;
        spawnBurst(panX, 375, useDouble ? '#facc15' : '#7dd3fc', 10);
        sfxPlace();
        setFeedback((side === 'L' ? 'Đặt vào Đĩa Trái: ' : 'Đặt vào Đĩa Phải: ') + fmtWeight(item.g * (item.dbl ? 2 : 1)), '#bae6fd', 1.4);
        if (slot.remQty <= 0) selectFirstAvailable();
        updateHudLabel();
      }

      function removeSpecific(side, idx) {
        if (done || winningAnim) return false;
        const arr = side === 'L' ? leftPlaced : rightPlaced;
        if (idx < 0 || idx >= arr.length) return false;
        const [removed] = arr.splice(idx, 1);
        tray[removed.trayIdx].remQty++;
        if (removed.dbl) doublesUsed = max(0, doublesUsed - 1);
        const uIdx = undoStack.findIndex((u) => u.item === removed);
        if (uIdx >= 0) undoStack.splice(uIdx, 1);
        selectedTrayIdx = removed.trayIdx;
        sfxRemove();
        setFeedback('Đã gỡ ' + fmtWeight(removed.g * (removed.dbl ? 2 : 1)), '#e2e8f0', 1.2);
        updateHudLabel();
        return true;
      }

      function undoLast() {
        if (done || winningAnim) return;
        const last = undoStack.pop();
        if (!last) {
          setFeedback('Chưa có quả cân nào để gỡ!', '#cbd5e1', 1.2);
          return;
        }
        const arr = last.side === 'L' ? leftPlaced : rightPlaced;
        const idx = arr.indexOf(last.item);
        if (idx >= 0) arr.splice(idx, 1);
        tray[last.item.trayIdx].remQty++;
        if (last.item.dbl) doublesUsed = max(0, doublesUsed - 1);
        selectedTrayIdx = last.item.trayIdx;
        sfxRemove();
        setFeedback('Đã gỡ quả vừa đặt', '#e2e8f0', 1.2);
        updateHudLabel();
      }

      function resetAll() {
        if (done || winningAnim) return;
        leftPlaced.length = 0;
        rightPlaced.length = 0;
        undoStack.length = 0;
        tray.forEach((it) => { it.remQty = it.totalQty; });
        doublesUsed = 0;
        doubleActive = false;
        moveCount = 0;
        selectedTrayIdx = -1;
        sfxRemove();
        setFeedback('Đã đặt lại toàn bộ quả cân!', '#bae6fd', 1.4);
        updateHudLabel();
      }

      function toggleDouble() {
        if (done || winningAnim) return;
        if ((cfg.maxDoubles || 0) <= 0) {
          setFeedback('Màn này không cần dùng nút ×2!', '#fde68a', 1.5);
          sfxWrong();
          return;
        }
        if (doublesUsed >= cfg.maxDoubles && !doubleActive) {
          setFeedback('Đã dùng hết lượt ×2 của màn này!', '#fda4af', 1.6);
          sfxWrong();
          return;
        }
        doubleActive = !doubleActive;
        sfxDouble();
        setFeedback(doubleActive ? 'Đang bật ×2: quả tiếp theo sẽ nhân đôi!' : 'Đã tắt chế độ ×2', '#fde047', 1.5);
      }

      function checkBalance() {
        if (done || winningAnim) return;
        const sums = calcSums();
        if (leftPlaced.length + rightPlaced.length === 0 && sums.leftTotal !== sums.rightTotal) {
          setFeedback('Hãy đặt quả cân lên đĩa trước khi kiểm tra nhé!', '#fde68a', 1.8);
          sfxWrong();
          return;
        }

        if (sums.leftTotal === sums.rightTotal) {
          winningAnim = true;
          winTimer = 0;
          owlHappy = 1;
          sfxWin();
          spawnBurst(PIVOT_X, 200, '#fde047', 24);
          spawnBurst(LEFT_PAN_X, 340, '#6ee7b7', 16);
          spawnBurst(RIGHT_PAN_X, 340, '#6ee7b7', 16);
          setFeedback('Chính xác tuyệt đối! Cầu cân thăng bằng!', '#6ee7b7', 3.0);
          return;
        }

        // Sai cân bằng
        wrongChecks++;
        lives = max(0, lives - 1);
        shakeTimer = 0.45;
        sfxWrong();
        const diff = abs(sums.leftTotal - sums.rightTotal);
        const heavier = sums.leftTotal > sums.rightTotal ? 'Đĩa Trái đang nặng hơn' : 'Đĩa Phải đang nặng hơn';
        const extra = ctx.getAssist() ? (' (' + fmtWeight(diff) + ')') : '';
        setFeedback(heavier + extra + '! Hãy chỉnh lại nhé.', '#fda4af', 2.4);

        if (lives <= 0) {
          done = true;
          ctx.finish(false, {
            summary: 'Hết 3 lượt kiểm tra! Hãy tính tổng khối lượng hai đĩa và đổi 1 kg = 1000 g nhé.'
          });
        }
      }

      function panGeometry() {
        const lTipX = PIVOT_X - cos(tiltAngle) * BEAM_HALF;
        const lTipY = PIVOT_Y - sin(tiltAngle) * BEAM_HALF;
        const rTipX = PIVOT_X + cos(tiltAngle) * BEAM_HALF;
        const rTipY = PIVOT_Y + sin(tiltAngle) * BEAM_HALF;
        const chainLen = 112;
        return {
          lTipX, lTipY,
          rTipX, rTipY,
          lPanX: lTipX, lPanY: lTipY + chainLen,
          rPanX: rTipX, rPanY: rTipY + chainLen
        };
      }

      function itemPositionsOnPan(panX, panY, fixedCount, placedCount) {
        const total = fixedCount + placedCount;
        const positions = [];
        const maxPerRow = 4;
        for (let i = 0; i < total; i++) {
          const row = Math.floor(i / maxPerRow);
          const col = i % maxPerRow;
          const rowItems = row === 0 ? Math.min(maxPerRow, total) : total - maxPerRow;
          const spacing = rowItems >= 4 ? 54 : 60;
          const x = panX + (col - (rowItems - 1) * 0.5) * spacing;
          const y = panY - 22 - row * 46;
          positions.push({ x, y });
        }
        return positions;
      }

      function drawFixedWeight(x, y, g, isBoxX) {
        if (isBoxX) {
          box(x - 24, y - 24, 48, 44, 10, '#7c3aed', '#e9d5ff', 2.5);
          box(x - 20, y - 20, 40, 12, 5, '#5b21b6');
          txt('x', x, y + 4, 24, '#fef08a', '#3b0764');
          return;
        }
        const isKg = g >= 1000 && g % 1000 === 0;
        const col = isKg ? '#d97706' : '#0284c7';
        const rim = isKg ? '#fde68a' : '#bae6fd';
        box(x - 25, y - 19, 50, 38, 9, col, rim, 2.2);
        txt(fmtShort(g), x, y + 1, 14, '#ffffff', '#0f172a');
      }

      function drawPlacedWeight(x, y, item) {
        const col = item.dbl ? '#eab308' : (item.g >= 1000 ? '#10b981' : '#38bdf8');
        const dark = item.dbl ? '#854d0e' : (item.g >= 1000 ? '#065f46' : '#0369a1');
        // Hình quả cân có quai tròn
        oval(x, y - 20, 9, 7, null, '#f8fafc', 2.5);
        path(`M${x - 21} ${y + 18} L${x - 16} ${y - 14} L${x + 16} ${y - 14} L${x + 21} ${y + 18} Z`, col, '#ffffff', 2.2);
        txt(fmtShort(item.g), x, y + 3, 13, '#ffffff', dark);
        if (item.dbl) {
          box(x + 8, y - 26, 26, 16, 8, '#ef4444', '#ffffff', 1.5);
          txt('×2', x + 21, y - 18, 11, '#ffffff');
        }
      }

      function drawOwl(cx, cy) {
        const happyHop = owlHappy > 0 ? abs(sin(t * 14)) * 12 : 0;
        const headTilt = clampTilt(tiltAngle * 0.9);
        const wingFlap = owlHappy > 0 ? sin(t * 18) * 0.45 : sin(t * 2.5) * 0.05;

        at(cx, cy - happyHop, 1, headTilt * 0.25);
        // Cánh trái & phải
        at(-24, 4, 1, -0.25 - wingFlap);
        oval(0, 8, 11, 22, '#92400e', '#fef3c7', 2);
        end();
        at(24, 4, 1, 0.25 + wingFlap);
        oval(0, 8, 11, 22, '#92400e', '#fef3c7', 2);
        end();

        // Thân cú
        oval(0, 6, 26, 28, '#b45309', '#fde68a', 2.5);
        oval(0, 12, 16, 17, '#fef3c7');
        // Đầu & tai cú
        path('M-22 -24 L-12 -14 L-6 -20 Z', '#92400e', '#fde68a', 1.8);
        path('M22 -24 L12 -14 L6 -20 Z', '#92400e', '#fde68a', 1.8);
        oval(0, -14, 22, 18, '#b45309', '#fde68a', 2.3);

        // Mắt cú liếc theo bên nặng hơn
        const lookDx = tiltAngle > 0.02 ? 2.5 : (tiltAngle < -0.02 ? -2.5 : 0);
        oval(-9, -15, 8.5, 8.5, '#fef9c3', '#451a03', 2);
        oval(9, -15, 8.5, 8.5, '#fef9c3', '#451a03', 2);
        oval(-9 + lookDx, -15, 3.6, 4.2, '#0f172a');
        oval(9 + lookDx, -15, 3.6, 4.2, '#0f172a');
        oval(-10 + lookDx, -17, 1.4, 1.4, '#ffffff');
        oval(8 + lookDx, -17, 1.4, 1.4, '#ffffff');

        // Mỏ & chân bám trụ
        path('M-4 -9 L4 -9 L0 -2 Z', '#facc15', '#78350f', 1.5);
        oval(-10, 32, 6, 3.5, '#f59e0b', '#78350f', 1.5);
        oval(10, 32, 6, 3.5, '#f59e0b', '#78350f', 1.5);
        end();
      }

      function clampTilt(v) {
        return max(-0.28, min(0.28, v));
      }

      function update(dt) {
        if (dt <= 0) return;
        t += dt;
        if (shakeTimer > 0) shakeTimer = max(0, shakeTimer - dt);
        if (feedbackTimer > 0) feedbackTimer = max(0, feedbackTimer - dt);

        const sums = calcSums();
        const diff = sums.rightTotal - sums.leftTotal;
        const targetTilt = clampTilt(Math.atan(diff / 2200) * 0.32);
        const spring = (targetTilt - tiltAngle) * 28 - tiltVel * 7.5;
        tiltVel += spring * dt;
        tiltAngle += tiltVel * dt;

        for (let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i];
          p.life -= dt;
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.vy += 220 * dt;
          if (p.life <= 0) particles.splice(i, 1);
        }

        if (winningAnim && !done) {
          winTimer += dt;
          if (winTimer >= 1.05) {
            done = true;
            const stars = wrongChecks === 0 && moveCount <= cfg.parMoves ? 3 : (wrongChecks <= 1 ? 2 : 1);
            ctx.finish(true, {
              stars,
              challengeDone: stars === 3,
              summary: 'Cầu cân thăng bằng hoàn hảo ở mức ' + fmtWeight(sums.leftTotal) + '!',
              skills: {
                'Cân bằng chuẩn': 1,
                'Đổi kg ↔ g': cfg.leftFixed.concat(cfg.rightFixed).some((v) => v % 1000 !== 0) ? 1 : 0,
                'Giải ẩn x': (cfg.leftX || cfg.rightX) ? 1 : 0
              }
            });
          }
        }
      }

      function draw(dt) {
        update(dt);

        const bg = ensureBg();
        if (bg) c.drawImage(bg, 0, 0);
        else drawBgTo(c);

        const shakeX = shakeTimer > 0 ? sin(t * 52) * 5 * (shakeTimer / 0.45) : 0;
        const sums = calcSums();
        const balanced = sums.leftTotal === sums.rightTotal;

        // 1. Thanh HUD trên đỉnh vùng chơi (y: 96..144)
        // Trái: 3 Tim
        box(26, 98, 152, 42, 21, '#072448e6', '#93c5fd', 2);
        for (let i = 0; i < 3; i++) {
          txt(i < lives ? '♥' : '♡', 62 + i * 38, 119, 23, i < lives ? '#fb7185' : '#475569');
        }

        // Giữa: Bảng dữ kiện / Quy đổi
        const hasX = (cfg.leftX || 0) + (cfg.rightX || 0) > 0;
        const infoText = hasX
          ? cfg.xClue
          : (lv.stage >= 3 ? 'Quy đổi chuẩn: 1 kg = 1000 g • Đạt cân bằng 2 bên' : lv.goal);
        box(194, 98, 868, 42, 21, hasX ? '#3b1d6ee6' : '#072448e6', hasX ? '#d8b4fe' : '#60a5fa', 2);
        txt(infoText, 628, 119, min(19, 820 / max(1, infoText.length * 0.52)), hasX ? '#fef08a' : '#e0f2fe');

        // Phải: Chỉ báo cân bằng
        box(1078, 98, 176, 42, 21, balanced ? '#064e3be6' : '#072448e6', balanced ? '#6ee7b7' : '#94a3b8', 2);
        txt(balanced ? '✓ CÂN BẰNG' : '⚖ ĐANG LỆCH', 1166, 119, 16, balanced ? '#6ee7b7' : '#fde68a');

        // 2. Trụ cân gỗ & Cú Mèo ở trung tâm
        at(shakeX, 0);
        box(PIVOT_X - 96, 474, 192, 28, 12, '#78350f', '#fde68a', 2.5);
        box(PIVOT_X - 54, 452, 108, 26, 10, '#92400e', '#fde68a', 2);
        path(`M${PIVOT_X - 18} 454 L${PIVOT_X - 10} 266 L${PIVOT_X + 10} 266 L${PIVOT_X + 18} 454 Z`, '#b45309', '#fde68a', 2.5);

        // Chú Cú Mèo đậu trên đỉnh trụ
        drawOwl(PIVOT_X, PIVOT_Y - 38);

        // Kim chỉ thăng bằng trên trụ
        const pointerAng = tiltAngle * 1.4;
        at(PIVOT_X, PIVOT_Y + 34);
        oval(0, 0, 26, 26, '#0f172a', balanced ? '#34d399' : '#f59e0b', 2.5);
        path('M0 -20 L0 -12', null, '#34d399', 3);
        at(0, 0, 1, pointerAng);
        path('M-4 4 L0 -18 L4 4 Z', balanced ? '#34d399' : '#fb7185', '#ffffff', 1.2);
        end();
        end();

        // 3. Đòn cân & Hai đĩa cân
        const g = panGeometry();

        // Thanh ngang đòn cân
        at(PIVOT_X, PIVOT_Y, 1, tiltAngle);
        box(-BEAM_HALF - 16, -9, BEAM_HALF * 2 + 32, 18, 9, '#d97706', '#fef3c7', 2.5);
        oval(-BEAM_HALF, 0, 8, 8, '#fbbf24', '#78350f', 2);
        oval(BEAM_HALF, 0, 8, 8, '#fbbf24', '#78350f', 2);
        oval(0, 0, 11, 11, '#fbbf24', '#78350f', 2.5);
        end();

        // Vẽ 2 đĩa cân (Trái & Phải)
        const pans = [
          {
            side: 'L',
            tipX: g.lTipX, tipY: g.lTipY,
            panX: g.lPanX, panY: g.lPanY,
            fixed: cfg.leftFixed,
            xCnt: cfg.leftX || 0,
            placed: leftPlaced,
            fixedSum: sums.leftFixedSum,
            addSum: sums.leftAdd,
            label: 'ĐĨA TRÁI'
          },
          {
            side: 'R',
            tipX: g.rTipX, tipY: g.rTipY,
            panX: g.rPanX, panY: g.rPanY,
            fixed: cfg.rightFixed,
            xCnt: cfg.rightX || 0,
            placed: rightPlaced,
            fixedSum: sums.rightFixedSum,
            addSum: sums.rightAdd,
            label: 'ĐĨA PHẢI'
          }
        ];

        for (const p of pans) {
          // Dây treo đĩa chữ V
          c.strokeStyle = '#cbd5e1';
          c.lineWidth = 3;
          c.beginPath();
          c.moveTo(p.tipX, p.tipY);
          c.lineTo(p.panX - 96, p.panY - 4);
          c.moveTo(p.tipX, p.tipY);
          c.lineTo(p.panX + 96, p.panY - 4);
          c.stroke();

          // Mâm đĩa cân
          box(p.panX - 118, p.panY - 6, 236, 18, 9, '#1e3a5f', selectedTrayIdx >= 0 ? '#7dd3fc' : '#cbd5e1', 2.5);
          path(`M${p.panX - 102} ${p.panY + 12} Q${p.panX} ${p.panY + 26} ${p.panX + 102} ${p.panY + 12} Z`, '#0f294a', '#64748b', 2);

          // Danh sách vật cố định + hộp x + quả cân đặt lên
          const fixedObjs = [];
          for (let i = 0; i < p.xCnt; i++) fixedObjs.push({ isX: true, g: cfg.secretX });
          for (const fg of p.fixed) fixedObjs.push({ isX: false, g: fg });

          const positions = itemPositionsOnPan(p.panX, p.panY, fixedObjs.length, p.placed.length);
          for (let i = 0; i < fixedObjs.length; i++) {
            drawFixedWeight(positions[i].x, positions[i].y, fixedObjs[i].g, fixedObjs[i].isX);
          }
          for (let i = 0; i < p.placed.length; i++) {
            const pos = positions[fixedObjs.length + i];
            p.placed[i]._x = pos.x;
            p.placed[i]._y = pos.y;
            drawPlacedWeight(pos.x, pos.y, p.placed[i]);
          }

          // Biển hiển thị tổng cân hiện có trên đĩa (nếu có x thì viết theo biểu thức x + ...)
          const knownTotal = p.fixedSum + p.addSum;
          let sumLabel = fmtWeight(knownTotal);
          if (p.xCnt > 0) {
            const xTerm = p.xCnt > 1 ? (p.xCnt + 'x') : 'x';
            sumLabel = knownTotal > 0 ? (xTerm + ' + ' + fmtWeight(knownTotal)) : xTerm;
          }
          box(p.panX - 92, p.panY + 28, 184, 30, 15, '#072242e6', '#7dd3fc', 1.8);
          txt(p.label + ': ' + sumLabel, p.panX, p.panY + 43, 14, '#ffffff');
        }
        end();

        // 4. Thông báo nổi phản hồi (đặt dưới banner mục tiêu để không đè đĩa cân)
        if (feedbackTimer > 0 && feedbackMsg) {
          c.save();
          c.globalAlpha = min(1, feedbackTimer * 1.3);
          box(340, 148, 600, 32, 16, '#061a36ee', feedbackCol, 2);
          txt(feedbackMsg, 640, 164, 15, feedbackCol);
          c.restore();
        }

        // 5. Hạt nổ pháo hoa
        for (const p of particles) {
          c.save();
          c.globalAlpha = max(0, p.life / p.maxLife);
          oval(p.x, p.y, p.r, p.r, p.col);
          c.restore();
        }

        // 6. Khay quả cân & Thanh nút điều khiển đáy (y: 514..632)
        box(0, 514, 1280, 121, 0, '#071b36f2', '#38bdf866', 2);

        tray.forEach((slot, i) => {
          const r = traySlotRect(i, tray.length);
          const sel = selectedTrayIdx === i && slot.remQty > 0;
          const empty = slot.remQty <= 0;
          const fill = empty ? '#0f172a' : (sel ? '#1e3a8a' : '#0f2d56');
          const border = empty ? '#334155' : (sel ? gold : '#60a5fa');
          box(r.x, r.y, r.w, r.h, 14, fill, border, sel ? 3.5 : 2);

          // Vẽ icon quả cân nhỏ bên trong ô
          const cx = r.x + r.w / 2;
          const cy = r.y + r.h / 2 - 4;
          const wCol = empty ? '#475569' : (slot.g >= 1000 ? '#f59e0b' : '#38bdf8');
          oval(cx, cy - 12, 7, 5, null, empty ? '#64748b' : '#f8fafc', 2);
          path(`M${cx - 22} ${cy + 18} L${cx - 17} ${cy - 8} L${cx + 17} ${cy - 8} L${cx + 22} ${cy + 18} Z`, wCol, '#ffffff99', 1.8);
          txt(fmtShort(slot.g), cx, cy + 5, 13, empty ? '#94a3b8' : '#ffffff', '#0f172a');

          // Phím số tắt [1..7] & số lượng còn lại
          txt('[' + (i + 1) + ']', r.x + 17, r.y + 15, 12, '#93c5fd');
          box(r.x + r.w - 36, r.y + 5, 30, 18, 9, empty ? '#1e293b' : '#0c4a6e', '#7dd3fc88', 1);
          txt('×' + slot.remQty, r.x + r.w - 21, r.y + 14, 12, empty ? '#64748b' : '#fef08a');
        });

        // Nút ×2 Nhân đôi
        const remDoubles = max(0, (cfg.maxDoubles || 0) - doublesUsed);
        const canDbl = (cfg.maxDoubles || 0) > 0 && remDoubles > 0;
        box(BTN_DOUBLE.x, BTN_DOUBLE.y, BTN_DOUBLE.w, BTN_DOUBLE.h, 13,
          doubleActive ? '#facc15' : (canDbl ? '#312e81' : '#1e293b'),
          doubleActive ? '#ffffff' : (canDbl ? '#a78bfa' : '#475569'), doubleActive ? 3 : 2);
        txt('×2 (' + remDoubles + ')', BTN_DOUBLE.x + BTN_DOUBLE.w / 2, BTN_DOUBLE.y + BTN_DOUBLE.h / 2, 16,
          doubleActive ? '#0f172a' : (canDbl ? '#fef08a' : '#64748b'));

        // Nút Gỡ cân (Undo)
        box(BTN_UNDO.x, BTN_UNDO.y, BTN_UNDO.w, BTN_UNDO.h, 13, '#1e3a5f', '#93c5fd', 2);
        txt('↩ Gỡ cân', BTN_UNDO.x + BTN_UNDO.w / 2, BTN_UNDO.y + BTN_UNDO.h / 2, 15, '#ffffff');

        // Nút Kiểm tra (Enter)
        box(BTN_CHECK.x, BTN_CHECK.y, BTN_CHECK.w, BTN_CHECK.h, 15, gold, '#ffffff', 2.5);
        txt('⚖ Kiểm tra', BTN_CHECK.x + BTN_CHECK.w / 2, BTN_CHECK.y + BTN_CHECK.h / 2, 20, '#092244');

        // Nút Đặt lại
        box(BTN_RESET.x, BTN_RESET.y, BTN_RESET.w, BTN_RESET.h, 13, '#0e365c', '#60a5fa', 2);
        txt('↻ Đặt lại', BTN_RESET.x + BTN_RESET.w / 2, BTN_RESET.y + BTN_RESET.h / 2, 16, '#e0f2fe');

        // Gợi ý phím tắt nhỏ ở cột ngoài cùng bên phải (trong vùng an toàn y < 635)
        box(BTN_HINT_X, 522, 92, 102, 13, '#0a2240', '#38bdf855', 1.5);
        txt('Phím tắt', BTN_HINT_X + 46, 540, 13, '#7dd3fc');
        txt('1-7: Chọn', BTN_HINT_X + 46, 562, 12, '#cbd5e1');
        txt('← →: Đặt', BTN_HINT_X + 46, 582, 12, '#cbd5e1');
        txt('Enter: Thử', BTN_HINT_X + 46, 602, 12, '#fde047');
      }

      function inRect(x, y, r) {
        return x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h;
      }

      function tap(x, y) {
        if (done || winningAnim) return;

        // 1. Khay quả cân dưới
        for (let i = 0; i < tray.length; i++) {
          const r = traySlotRect(i, tray.length);
          if (inRect(x, y, r)) {
            if (tray[i].remQty > 0) {
              selectedTrayIdx = i;
              sfxPick();
              setFeedback('Đã chọn ' + fmtWeight(tray[i].g) + ' — chạm Đĩa Trái hoặc Đĩa Phải!', '#bae6fd', 1.3);
            } else {
              setFeedback('Quả ' + fmtWeight(tray[i].g) + ' đã hết trong khay!', '#fda4af', 1.2);
              sfxWrong();
            }
            return;
          }
        }

        // 2. Các nút điều khiển
        if (inRect(x, y, BTN_DOUBLE)) { toggleDouble(); return; }
        if (inRect(x, y, BTN_UNDO)) { undoLast(); return; }
        if (inRect(x, y, BTN_CHECK)) { checkBalance(); return; }
        if (inRect(x, y, BTN_RESET)) { resetAll(); return; }

        // 3. Chạm trực tiếp quả cân đã đặt trên đĩa để gỡ (nếu chạm trúng quả mà không trùng nút đặt, hoặc đang không chọn quả)
        const g = panGeometry();
        for (let i = leftPlaced.length - 1; i >= 0; i--) {
          const it = leftPlaced[i];
          if (it._x != null && abs(x - it._x) <= 24 && abs(y - it._y) <= 24 && selectedTrayIdx < 0) {
            removeSpecific('L', i);
            return;
          }
        }
        for (let i = rightPlaced.length - 1; i >= 0; i--) {
          const it = rightPlaced[i];
          if (it._x != null && abs(x - it._x) <= 24 && abs(y - it._y) <= 24 && selectedTrayIdx < 0) {
            removeSpecific('R', i);
            return;
          }
        }

        // 4. Chạm vùng Đĩa Trái / Đĩa Phải
        if (y >= 165 && y <= 505) {
          if (x >= g.lPanX - 150 && x <= g.lPanX + 150) {
            if (selectedTrayIdx >= 0 && tray[selectedTrayIdx]?.remQty > 0) {
              placeOnPan('L');
            } else if (leftPlaced.length > 0) {
              removeSpecific('L', leftPlaced.length - 1);
            }
            return;
          }
          if (x >= g.rPanX - 150 && x <= g.rPanX + 150) {
            if (selectedTrayIdx >= 0 && tray[selectedTrayIdx]?.remQty > 0) {
              placeOnPan('R');
            } else if (rightPlaced.length > 0) {
              removeSpecific('R', rightPlaced.length - 1);
            }
            return;
          }
        }
      }

      function onkeydown(e) {
        if (done || winningAnim) return;
        const k = (e.key || '').toLowerCase();
        if (k >= '1' && k <= '9') {
          const idx = Number(k) - 1;
          if (idx < tray.length && tray[idx].remQty > 0) {
            selectedTrayIdx = idx;
            sfxPick();
          }
          return;
        }
        if (k === 'arrowleft' || k === 'a') {
          if (selectedTrayIdx < 0) selectFirstAvailable();
          placeOnPan('L');
          return;
        }
        if (k === 'arrowright' || k === 'd') {
          if (selectedTrayIdx < 0) selectFirstAvailable();
          placeOnPan('R');
          return;
        }
        if (k === 'arrowup' || k === 'w' || k === 'x') { toggleDouble(); return; }
        if (k === 'backspace' || k === 'z') { undoLast(); return; }
        if (k === 'enter' || k === ' ') { checkBalance(); return; }
      }

      function debugState() {
        const sums = calcSums();
        return {
          levelNum: lv.num,
          levelCode: lv.code,
          lives,
          moveCount,
          doublesUsed,
          doubleActive,
          selectedTrayIdx,
          leftTotal: sums.leftTotal,
          rightTotal: sums.rightTotal,
          balanced: sums.leftTotal === sums.rightTotal,
          leftPlaced: leftPlaced.map((it) => ({ g: it.g, dbl: it.dbl })),
          rightPlaced: rightPlaced.map((it) => ({ g: it.g, dbl: it.dbl })),
          done
        };
      }

      updateHudLabel();

      return {
        draw,
        tap,
        onkeydown,
        onkeyup() {},
        cancel() {},
        onblur() {},
        debugState
      };
    }
  });
})();

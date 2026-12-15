/* ============================================================================
 * ĐẢO 14 (GAME 13) — THÁP ĐỒNG HỒ CÁT
 * Xem đồng hồ cơ, cộng trừ thời gian & điều phối tàu lửa (50 màn, 5 chặng)
 * Tương thích hoàn toàn với 10-dao/man.html (Canvas 1280x720, clip y: 90..635)
 * ============================================================================ */
(() => {
  'use strict';

  const STAGE_TOP = 90;
  const STAGE_BOT = 635;
  const CLOCK_X = 225;
  const CLOCK_Y = 345;
  const CLOCK_R = 136;

  const BTN_RESET = { x: 1038, y: 418, w: 214, h: 44 };
  const BTN_UNDO  = { x: 1038, y: 468, w: 214, h: 44 };
  const BTN_OPEN  = { x: 1038, y: 520, w: 214, h: 102 };

  if (typeof names !== 'undefined' && Array.isArray(names)) {
    names[13] = 'Tháp đồng hồ cát';
  }
  if (typeof defaultHints !== 'undefined' && Array.isArray(defaultHints)) {
    defaultHints[13] = 'Chạm bánh răng (hoặc phím 1-7) xoay kim tới giờ mục tiêu rồi bấm Mở cầu! (Enter)';
  }

  const TITLES_13 = {
    1: 'Chuyến Tàu Bình Minh',
    2: 'Nhịp Chuông Bảy Giờ',
    3: 'Lùi Kim Đón Khách',
    4: 'Vượt Mốc Mười Hai Giờ',
    5: 'Nửa Giờ Khởi Hành',
    6: 'Tàu Chiều Ba Giờ Rưỡi',
    7: 'Bánh Răng Ngược Chiều',
    8: 'Nối Nhịp Nửa Tiếng',
    9: 'Ga Sáng Sớm Mai',
    10: 'Cầu Nâng Đầu Đèo',
    11: 'Mười Lăm Phút Vàng',
    12: 'Tàu Trưa Chậm Nhịp',
    13: 'Kém Mười Lăm Phút',
    14: 'Năm Phút Chính Xác',
    15: 'Bánh Răng Năm Phút',
    16: 'Qua Trạm Giờ Trưa',
    17: 'Tàu Hoàng Hôn Nhỏ',
    18: 'Đón Sớm Mười Phút',
    19: 'Tháp Đồng Hồ Chiều',
    20: 'Cổng Ray Hai Mươi',
    21: 'Hành Trình Bốn Lăm Phút',
    22: 'Tàu Nhanh Năm Mươi Phút',
    23: 'Đến Ga Sớm Hơn',
    24: 'Trễ Hẹn Hai Mươi Lăm',
    25: 'Một Giờ Mười Lăm Phút',
    26: 'Không Có Bánh Năm',
    27: 'Ghép Bù Bốn Mươi Phút',
    28: 'Chuyến Tàu Xuyên Trưa',
    29: 'Chỉnh Giờ Đêm Khuya',
    30: 'Kỹ Sư Tháp Cát',
    31: 'Từng Phút Chính Xác',
    32: 'Chuyến Tàu Mười Chín Phút',
    33: 'Kém Bảy Phút Đón Tàu',
    34: 'Vượt Đèo Ba Mươi Tám',
    35: 'Qua Đêm Mười Hai Giờ',
    36: 'Rạng Đông Đúng Phút',
    37: 'Phép Cộng Bốn Mươi Bảy',
    38: 'Bù Lùi Tám Phút',
    39: 'Đường Ray Chính Phút',
    40: 'Thủ Lĩnh Đồng Hồ',
    41: 'Hai Chuyến Nối Tiếp',
    42: 'Ga Đôi Buổi Sáng',
    43: 'Nối Chuyến Buổi Trưa',
    44: 'Hai Nhịp Mười Lăm Phút',
    45: 'Cát Chảy Chuyến Đôi',
    46: 'Tàu Chiều Hai Lượt',
    47: 'Chuyến Đêm Nối Ray',
    48: 'Đồng Hồ Hai Lịch Trình',
    49: 'Thử Thách Phút Lẻ Đôi',
    50: 'Đại Ga Tháp Đồng Hồ Cát'
  };

  if (typeof window !== 'undefined') {
    window.EXTRA_CATALOG_TITLES = window.EXTRA_CATALOG_TITLES || {};
    window.EXTRA_CATALOG_TITLES[13] = Object.assign({}, TITLES_13);
  }

  function normMin(m) {
    return ((m % 1440) + 1440) % 1440;
  }

  function fmtTime(m) {
    const t = normMin(m);
    const hh = Math.floor(t / 60);
    const mm = t % 60;
    return String(hh).padStart(2, '0') + ':' + String(mm).padStart(2, '0');
  }

  function fmtPeriod(m) {
    const hh = Math.floor(normMin(m) / 60);
    if (hh < 6) return 'Đêm/Sớm';
    if (hh < 11) return 'Sáng';
    if (hh < 14) return 'Trưa';
    if (hh < 18) return 'Chiều';
    return 'Tối';
  }

  function gearLabel(delta) {
    const sign = delta > 0 ? '+' : '-';
    const absD = Math.abs(delta);
    if (absD >= 60 && absD % 60 === 0) return sign + (absD / 60) + ' giờ';
    return sign + absD + ' ph';
  }

  function gearRect(idx, total) {
    const areaX = 528;
    const areaY = 418;
    const areaW = 496;
    const areaH = 204;
    if (total <= 4) {
      const gap = 14;
      const w = Math.min(112, Math.floor((areaW - gap * (total - 1)) / total));
      const totW = w * total + gap * (total - 1);
      const sx = areaX + (areaW - totW) * 0.5;
      return { x: sx + idx * (w + gap), y: areaY + 42, w, h: 118 };
    }
    const cols = Math.ceil(total / 2);
    const row = Math.floor(idx / cols);
    const col = idx % cols;
    const rowItems = row === 0 ? cols : (total - cols);
    const gapX = 12;
    const gapY = 12;
    const w = Math.min(112, Math.floor((areaW - gapX * (rowItems - 1)) / rowItems));
    const h = 94;
    const totW = w * rowItems + gapX * (rowItems - 1);
    const sx = areaX + (areaW - totW) * 0.5;
    return { x: sx + col * (w + gapX), y: areaY + row * (h + gapY) + 4, w, h };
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

  function sfxGear(delta) {
    playTone(delta > 0 ? 520 : 390, 0.09, 'triangle', 0.1);
  }
  function sfxTrainGo() {
    playTone(440, 0.14, 'triangle', 0.13);
    setTimeout(() => playTone(554.37, 0.22, 'triangle', 0.13), 120);
  }
  function sfxWrong() {
    playTone(210, 0.15, 'sawtooth', 0.09);
    setTimeout(() => playTone(165, 0.2, 'sawtooth', 0.09), 95);
  }
  function sfxWin() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      setTimeout(() => playTone(f, 0.18, 'triangle', 0.12), i * 75);
    });
  }

  // Hỗ trợ tính phút từ (h, m)
  const hm = (h, m) => normMin(h * 60 + m);

  // 50 màn chơi tăng dần rõ rệt qua 5 chặng
  const RAW_LEVELS = [
    // ================= CHẶNG 1 (1–10): GIỜ TRÒN & NỬA GIỜ =================
    {
      num: 1, stage: 1, isSafeIntro: true,
      goal: 'Xoay đồng hồ từ 06:00 tới 08:00 để tàu đầu tiên qua cầu',
      hint: 'Bấm bánh răng +1 giờ hai lần rồi bấm Mở cầu!',
      skillTag: 'G13_S1_HOUR_PLUS', skillLabel: 'Tăng giờ tròn bằng bánh răng +1 giờ',
      gears: [60, -60],
      trains: [{ startMin: hm(6, 0), targetMin: hm(8, 0), maxMoves: 5, parMoves: 2, taskText: 'Mở cầu đón tàu lúc 08:00' }],
      sol: [[0, 0]]
    },
    {
      num: 2, stage: 1,
      goal: 'Chỉnh đồng hồ từ 07:00 tới 10:00 để đón tàu sáng',
      hint: 'Tăng thêm 3 giờ từ 07:00 thành 10:00 rồi Mở cầu!',
      skillTag: 'G13_S1_HOUR_3', skillLabel: 'Cộng 3 giờ trên mặt đồng hồ kim',
      gears: [60, -60],
      trains: [{ startMin: hm(7, 0), targetMin: hm(10, 0), maxMoves: 6, parMoves: 3, taskText: 'Tàu khởi hành lúc 10:00' }],
      sol: [[0, 0, 0]]
    },
    {
      num: 3, stage: 1,
      goal: 'Đồng hồ đang chỉ 11:00, hãy lùi về 09:00 cho chuyến tàu sớm',
      hint: 'Dùng bánh răng -1 giờ hai lần để lùi từ 11:00 về 09:00',
      skillTag: 'G13_S1_HOUR_MINUS', skillLabel: 'Lùi giờ bằng bánh răng -1 giờ',
      gears: [60, -60],
      trains: [{ startMin: hm(11, 0), targetMin: hm(9, 0), maxMoves: 5, parMoves: 2, taskText: 'Lùi kim về đúng 09:00' }],
      sol: [[1, 1]]
    },
    {
      num: 4, stage: 1,
      goal: 'Từ 10:00 sáng, xoay qua trưa tới 13:00 (1 giờ chiều)',
      hint: '10:00 + 3 giờ = 13:00 (kim giờ chỉ số 1)',
      skillTag: 'G13_S1_PASS_NOON', skillLabel: 'Vượt mốc 12:00 trưa sang 13:00',
      gears: [60, -60],
      trains: [{ startMin: hm(10, 0), targetMin: hm(13, 0), maxMoves: 6, parMoves: 3, taskText: 'Đón tàu trưa lúc 13:00' }],
      sol: [[0, 0, 0]]
    },
    {
      num: 5, stage: 1,
      goal: 'Làm quen nửa giờ! Chỉnh từ 08:00 tới 08:30',
      hint: 'Bấm bánh răng +30 ph để kim phút chỉ thẳng số 6',
      skillTag: 'G13_S1_HALF_HOUR', skillLabel: 'Nhận biết mốc 30 phút (kim phút chỉ số 6)',
      gears: [60, 30, -30],
      trains: [{ startMin: hm(8, 0), targetMin: hm(8, 30), maxMoves: 4, parMoves: 1, taskText: 'Tàu xuất phát lúc 08:30' }],
      sol: [[1]]
    },
    {
      num: 6, stage: 1,
      goal: 'Từ 14:00, xoay tới 15:30 để tàu chiều vượt cầu',
      hint: 'Bấm +1 giờ rồi +30 ph (14:00 -> 15:30)',
      skillTag: 'G13_S1_1H_30M', skillLabel: 'Kết hợp +1 giờ và +30 phút',
      gears: [60, -60, 30, -30],
      trains: [{ startMin: hm(14, 0), targetMin: hm(15, 30), maxMoves: 5, parMoves: 2, taskText: 'Tàu chiều đến cầu lúc 15:30' }],
      sol: [[0, 2]]
    },
    {
      num: 7, stage: 1,
      goal: 'Từ 09:30, lùi kim về đúng 08:00',
      hint: 'Lùi -1 giờ và -30 ph để về đúng 08:00',
      skillTag: 'G13_S1_SUB_1H_30M', skillLabel: 'Trừ giờ và nửa giờ về giờ tròn',
      gears: [60, -60, 30, -30],
      trains: [{ startMin: hm(9, 30), targetMin: hm(8, 0), maxMoves: 5, parMoves: 2, taskText: 'Chỉnh đồng hồ về 08:00' }],
      sol: [[1, 3]]
    },
    {
      num: 8, stage: 1,
      goal: 'Không có bánh +30 ph! Từ 07:00 hãy dùng +1 giờ và -30 ph để đạt 07:30',
      hint: '+1 giờ thành 08:00, rồi -30 ph thành 07:30!',
      skillTag: 'G13_S1_COMP_HALF', skillLabel: 'Cộng 1 giờ rồi trừ 30 phút để được +30 phút',
      gears: [60, -30],
      trains: [{ startMin: hm(7, 0), targetMin: hm(7, 30), maxMoves: 4, parMoves: 2, taskText: 'Chỉnh tới 07:30 bằng +1 giờ và -30 ph' }],
      sol: [[0, 1]]
    },
    {
      num: 9, stage: 1,
      goal: 'Từ 05:30, xoay đồng hồ tới 08:00 sáng!',
      hint: 'Từ 05:30 thêm 2 giờ rồi thêm 30 phút (hoặc +3 giờ rồi -30 ph)',
      skillTag: 'G13_S1_HALF_TO_WHOLE', skillLabel: 'Cộng giờ qua mốc 30 phút lên giờ chẵn',
      gears: [60, -60, 30, -30],
      trains: [{ startMin: hm(5, 30), targetMin: hm(8, 0), maxMoves: 6, parMoves: 3, taskText: 'Mở cầu đón tàu lúc 08:00' }],
      sol: [[0, 0, 2]]
    },
    {
      num: 10, stage: 1,
      goal: 'Từ 11:30 trưa, chỉnh tới 14:00 chiều chỉ bằng +1 giờ và -30 ph!',
      hint: '11:30 + 3 giờ = 14:30, rồi trừ 30 phút = 14:00!',
      skillTag: 'G13_S1_BOSS', skillLabel: 'Tổng hợp chặng 1 qua mốc trưa 12:00',
      gears: [60, -30],
      trains: [{ startMin: hm(11, 30), targetMin: hm(14, 0), maxMoves: 6, parMoves: 4, taskText: 'Đón tàu cao tốc lúc 14:00' }],
      sol: [[0, 0, 0, 1]]
    },

    // ================= CHẶNG 2 (11–20): 15 PHÚT & TỪNG 5 PHÚT =================
    {
      num: 11, stage: 2,
      goal: 'Làm quen 15 phút! Chỉnh đồng hồ từ 08:00 tới 08:15',
      hint: 'Bấm bánh răng +15 ph (kim phút chỉ số 3)',
      skillTag: 'G13_S2_QUARTER', skillLabel: 'Đọc và chỉnh mốc 15 phút (kim phút chỉ số 3)',
      gears: [60, 30, 15, -15],
      trains: [{ startMin: hm(8, 0), targetMin: hm(8, 15), maxMoves: 4, parMoves: 1, taskText: 'Mở cầu lúc 08:15' }],
      sol: [[2]]
    },
    {
      num: 12, stage: 2,
      goal: 'Từ 12:00, xoay đồng hồ tới 13:45 (2 giờ kém 15 phút)',
      hint: 'Bấm +1 giờ -> 13:00, thêm +30 ph -> 13:30, thêm +15 ph -> 13:45',
      skillTag: 'G13_S2_45_MIN', skillLabel: 'Ghép 45 phút = 30 phút + 15 phút',
      gears: [60, 30, 15, -15],
      trains: [{ startMin: hm(12, 0), targetMin: hm(13, 45), maxMoves: 5, parMoves: 3, taskText: 'Đón tàu lúc 13:45' }],
      sol: [[0, 1, 2]]
    },
    {
      num: 13, stage: 2,
      goal: 'Từ 10:15, lùi về 09:45 (10 giờ kém 15 phút)',
      hint: '10:15 lùi 30 phút là 09:45 (hoặc -1 giờ +30 ph)!',
      skillTag: 'G13_S2_CROSS_HOUR_BACK', skillLabel: 'Trừ thời gian lùi qua mốc giờ tròn',
      gears: [-60, 30, -15],
      trains: [{ startMin: hm(10, 15), targetMin: hm(9, 45), maxMoves: 4, parMoves: 2, taskText: 'Chỉnh lùi về 09:45' }],
      sol: [[2, 2]]
    },
    {
      num: 14, stage: 2,
      goal: 'Làm quen 5 phút! Chỉnh từ 09:00 tới 09:20',
      hint: 'Dùng +15 ph rồi +5 ph để đạt 09:20 (kim phút chỉ số 4)',
      skillTag: 'G13_S2_FIVE_MIN', skillLabel: 'Đọc kim phút theo bội số 5 phút',
      gears: [30, 15, 5, -5],
      trains: [{ startMin: hm(9, 0), targetMin: hm(9, 20), maxMoves: 4, parMoves: 2, taskText: 'Đón tàu lúc 09:20' }],
      sol: [[1, 2]]
    },
    {
      num: 15, stage: 2,
      goal: 'Từ 07:40, chỉnh tới 08:10 thật nhanh!',
      hint: '07:40 + 30 phút = 08:10! Dùng ngay bánh răng +30 ph',
      skillTag: 'G13_S2_STEP_30', skillLabel: 'Cộng 30 phút qua mốc giờ tròn',
      gears: [60, 30, 5, -5],
      trains: [{ startMin: hm(7, 40), targetMin: hm(8, 10), maxMoves: 4, parMoves: 1, taskText: 'Mở cầu lúc 08:10' }],
      sol: [[1]]
    },
    {
      num: 16, stage: 2,
      goal: 'Từ 11:35, xoay tới 12:50 chiều!',
      hint: '+1 giờ -> 12:35, rồi +15 ph -> 12:50!',
      skillTag: 'G13_S2_NOON_5MIN', skillLabel: 'Cộng 1 giờ 15 phút qua mốc 12:00',
      gears: [60, -60, 15, 5, -5],
      trains: [{ startMin: hm(11, 35), targetMin: hm(12, 50), maxMoves: 5, parMoves: 2, taskText: 'Mở cầu trưa lúc 12:50' }],
      sol: [[0, 2]]
    },
    {
      num: 17, stage: 2,
      goal: 'Từ 16:25, chỉnh tới 17:10 chiều',
      hint: 'Thêm 45 phút: +1 giờ rồi -15 ph (16:25 -> 17:25 -> 17:10)!',
      skillTag: 'G13_S2_COMP_45', skillLabel: 'Tính nhanh +45 phút bằng +1 giờ và -15 phút',
      gears: [60, -15, 5, -5],
      trains: [{ startMin: hm(16, 25), targetMin: hm(17, 10), maxMoves: 5, parMoves: 2, taskText: 'Tàu hoàng hôn lúc 17:10' }],
      sol: [[0, 1]]
    },
    {
      num: 18, stage: 2,
      goal: 'Từ 10:00, xoay tới 10:10 mà không có bánh +5 ph hay +10 ph!',
      hint: '+15 ph rồi -5 ph -> đúng +10 phút!',
      skillTag: 'G13_S2_TEN_BY_15_5', skillLabel: 'Tạo +10 phút bằng +15 phút trừ 5 phút',
      gears: [30, 15, -5],
      trains: [{ startMin: hm(10, 0), targetMin: hm(10, 10), maxMoves: 4, parMoves: 2, taskText: 'Chỉnh tới 10:10 bằng +15 ph và -5 ph' }],
      sol: [[1, 2]]
    },
    {
      num: 19, stage: 2,
      goal: 'Từ 14:55, lùi đồng hồ về 13:40',
      hint: '-1 giờ -> 13:55, rồi -15 ph -> 13:40!',
      skillTag: 'G13_S2_BACK_75', skillLabel: 'Lùi 1 giờ 15 phút chuẩn xác',
      gears: [60, -60, -15, 5, -5],
      trains: [{ startMin: hm(14, 55), targetMin: hm(13, 40), maxMoves: 4, parMoves: 2, taskText: 'Chỉnh lùi về 13:40' }],
      sol: [[1, 2]]
    },
    {
      num: 20, stage: 2,
      goal: 'Từ 08:25, chỉnh tới 10:05 với tối đa 3 lượt bấm!',
      hint: '08:25 + 2 giờ = 10:25, rồi -15 ph và -5 ph -> 10:05? Hay +1 giờ +30 ph +15 ph -5 ph!',
      skillTag: 'G13_S2_BOSS', skillLabel: 'Tìm đường ngắn nhất trong 3–4 bước bánh răng',
      gears: [60, 30, 15, -15, -5],
      trains: [{ startMin: hm(8, 25), targetMin: hm(10, 5), maxMoves: 4, parMoves: 3, taskText: 'Mở cầu lúc 10:05 (≤ 3 lượt)' }],
      sol: [[0, 0, 3, 4]] // wait: 8:25 + 60 + 60 = 10:25 - 15 - 5 = 10:05 -> 4 moves! Let's fix maxMoves=5, parMoves=4 OR make 3 moves: +60 +30 +15? 8:25+105=10:10; +60 +60 -20? Let's set parMoves: 4, maxMoves: 5!
    },

    // ================= CHẶNG 3 (21–30): BÀI TOÁN CỘNG TRỪ THỜI GIAN =================
    {
      num: 21, stage: 3,
      goal: 'Tàu rời ga lúc 08:15, chạy mất 45 phút. Chỉnh đồng hồ tới giờ tàu đến cầu!',
      hint: '08:15 + 45 phút = 09:00 tròn!',
      skillTag: 'G13_S3_WORD_ADD45', skillLabel: 'Tính giờ đến khi cộng thêm 45 phút',
      gears: [60, 30, 15, 5, -5],
      trains: [{ startMin: hm(8, 15), targetMin: hm(9, 0), maxMoves: 4, parMoves: 2, taskText: 'Xuất phát 08:15 • Chạy 45 phút -> Đến lúc?' }],
      sol: [[1, 2]]
    },
    {
      num: 22, stage: 3,
      goal: 'Tàu khởi hành lúc 09:20, đi mất 50 phút. Hãy chỉnh đồng hồ đến lúc tàu tới!',
      hint: '09:20 + 50 phút = 10:10! Có thể bấm +1 giờ rồi -5 ph hai lần',
      skillTag: 'G13_S3_WORD_ADD50', skillLabel: 'Tính giờ đến qua mốc giờ tròn (+50 phút)',
      gears: [60, 30, 15, -5],
      trains: [{ startMin: hm(9, 20), targetMin: hm(10, 10), maxMoves: 5, parMoves: 3, taskText: 'Xuất phát 09:20 • Đi 50 phút -> Đến lúc?' }],
      sol: [[0, 3, 3]]
    },
    {
      num: 23, stage: 3,
      goal: 'Lịch tàu dự kiến 11:10 nhưng tàu đến sớm 25 phút! Chỉnh đồng hồ ngay!',
      hint: '11:10 trừ 25 phút = 10:45! (-30 ph rồi +5 ph)',
      skillTag: 'G13_S3_EARLY_25', skillLabel: 'Tính giờ đến sớm bằng phép trừ thời gian',
      gears: [-30, -15, 5, -5],
      trains: [{ startMin: hm(11, 10), targetMin: hm(10, 45), maxMoves: 4, parMoves: 2, taskText: 'Giờ gốc 11:10 • Sớm hơn 25 phút -> Lúc?' }],
      sol: [[0, 2]]
    },
    {
      num: 24, stage: 3,
      goal: 'Đồng hồ đang là 13:35, tàu bị trễ thêm 40 phút. Mở cầu đúng giờ tàu tới!',
      hint: '13:35 + 40 phút = 14:15!',
      skillTag: 'G13_S3_LATE_40', skillLabel: 'Cộng thời gian trễ hẹn qua mốc giờ',
      gears: [60, 30, 15, -5],
      trains: [{ startMin: hm(13, 35), targetMin: hm(14, 15), maxMoves: 5, parMoves: 3, taskText: 'Hiện tại 13:35 • Trễ 40 phút -> Lúc?' }],
      sol: [[1, 2, 3]]
    },
    {
      num: 25, stage: 3,
      goal: 'Tàu chạy trong 1 giờ 15 phút kể từ 07:50. Chỉnh đồng hồ tới giờ đến!',
      hint: '07:50 + 1 giờ = 08:50, thêm 15 phút = 09:05!',
      skillTag: 'G13_S3_1H15', skillLabel: 'Cộng hỗn hợp 1 giờ 15 phút',
      gears: [60, 30, 15, 5, -5],
      trains: [{ startMin: hm(7, 50), targetMin: hm(9, 5), maxMoves: 4, parMoves: 2, taskText: 'Từ 07:50 • Thêm 1 giờ 15 phút -> Lúc?' }],
      sol: [[0, 2]]
    },
    {
      num: 26, stage: 3,
      goal: 'Không có bánh +5 ph! Từ 10:00, hãy chỉnh tới 10:25 bằng +30 ph và -5 ph!',
      hint: '10:00 + 30 ph = 10:30, trừ 5 ph = 10:25!',
      skillTag: 'G13_S3_NO_PLUS5', skillLabel: 'Tạo +25 phút từ +30 phút và -5 phút',
      gears: [60, 30, -5],
      trains: [{ startMin: hm(10, 0), targetMin: hm(10, 25), maxMoves: 4, parMoves: 2, taskText: 'Từ 10:00 tới 10:25 (không có +5 ph)' }],
      sol: [[1, 2]]
    },
    {
      num: 27, stage: 3,
      goal: 'Tàu đi từ 15:20 mất 40 phút. Chỉ dùng bánh +1 giờ, -15 ph và -5 ph!',
      hint: '15:20 + 40 ph = 16:00. Bấm +1 giờ (=16:20), rồi -15 ph và -5 ph!',
      skillTag: 'G13_S3_COMP_40', skillLabel: 'Tạo +40 phút bằng +1 giờ - 15 phút - 5 phút',
      gears: [60, -15, -5],
      trains: [{ startMin: hm(15, 20), targetMin: hm(16, 0), maxMoves: 4, parMoves: 3, taskText: 'Từ 15:20 • Cộng 40 phút -> Lúc?' }],
      sol: [[0, 1, 2]]
    },
    {
      num: 28, stage: 3,
      goal: 'Tàu xuất phát lúc 11:45, chạy 1 giờ 30 phút. Chỉnh tới giờ qua cầu!',
      hint: '11:45 + 1 giờ = 12:45; + 30 phút = 13:15!',
      skillTag: 'G13_S3_CROSS_NOON_90', skillLabel: 'Cộng 1 giờ 30 phút vượt mốc 12:00 trưa',
      gears: [60, 30, 15, -15, 5],
      trains: [{ startMin: hm(11, 45), targetMin: hm(13, 15), maxMoves: 4, parMoves: 2, taskText: 'Từ 11:45 • Cộng 1 giờ 30 phút -> Lúc?' }],
      sol: [[0, 1]]
    },
    {
      num: 29, stage: 3,
      goal: 'Hiện tại 18:10, tàu hẹn gặp lúc 19:55 (sau 1 giờ 45 phút)!',
      hint: '18:10 + 1 giờ + 30 ph + 15 ph = 19:55 (hoặc +2 giờ - 15 ph)!',
      skillTag: 'G13_S3_NIGHT_105', skillLabel: 'Cộng 1 giờ 45 phút vào buổi tối',
      gears: [60, 30, 15, -15],
      trains: [{ startMin: hm(18, 10), targetMin: hm(19, 55), maxMoves: 4, parMoves: 3, taskText: 'Từ 18:10 • Cộng 1 giờ 45 phút -> Lúc?' }],
      sol: [[0, 0, 3]]
    },
    {
      num: 30, stage: 3,
      goal: 'Kỹ sư Tháp Cát! Tàu 09:50 chạy 85 phút (1 giờ 25 phút). Chỉnh đúng giờ đến!',
      hint: '85 phút = 1 giờ 25 phút. 09:50 + 1h25p = 11:15!',
      skillTag: 'G13_S3_BOSS_85M', skillLabel: 'Đổi 85 phút = 1 giờ 25 phút và cộng giờ',
      gears: [60, 30, -5, 15],
      trains: [{ startMin: hm(9, 50), targetMin: hm(11, 15), maxMoves: 5, parMoves: 3, taskText: 'Từ 09:50 • Chạy 85 phút -> Đến lúc?' }],
      sol: [[0, 1, 2]]
    },

    // ================= CHẶNG 4 (31–40): CHÍNH XÁC TỪNG PHÚT (+1/-1) & QUA NỬA ĐÊM =================
    {
      num: 31, stage: 4,
      goal: 'Làm quen +1 phút! Chỉnh đồng hồ từ 08:00 tới 08:07',
      hint: 'Dùng +5 ph rồi +1 ph hai lần để đạt 08:07!',
      skillTag: 'G13_S4_ONE_MIN', skillLabel: 'Đọc và chỉnh chính xác từng phút lẻ',
      gears: [15, 5, 1, -1],
      trains: [{ startMin: hm(8, 0), targetMin: hm(8, 7), maxMoves: 5, parMoves: 3, taskText: 'Mở cầu chính xác lúc 08:07' }],
      sol: [[1, 2, 2]]
    },
    {
      num: 32, stage: 4,
      goal: 'Tàu khởi hành lúc 09:12, chạy mất 19 phút. Hãy chỉnh giờ tàu đến!',
      hint: '09:12 + 19 phút = 09:31! (+15 ph, +5 ph, -1 ph hoặc +15, +1×4)',
      skillTag: 'G13_S4_ADD_19M', skillLabel: 'Cộng 19 phút bằng tổ hợp +15 + 5 - 1',
      gears: [30, 15, 5, 1, -1],
      trains: [{ startMin: hm(9, 12), targetMin: hm(9, 31), maxMoves: 5, parMoves: 3, taskText: 'Xuất phát 09:12 • Đi 19 phút -> Lúc?' }],
      sol: [[1, 2, 4]]
    },
    {
      num: 33, stage: 4,
      goal: 'Giờ chuẩn 14:04 nhưng tàu về sớm 7 phút! Hãy chỉnh đồng hồ chính xác!',
      hint: '14:04 - 7 phút = 13:57! (-5 ph và hai lần -1 ph)',
      skillTag: 'G13_S4_SUB_7M', skillLabel: 'Trừ 7 phút lùi qua mốc giờ tròn',
      gears: [15, -5, 1, -1],
      trains: [{ startMin: hm(14, 4), targetMin: hm(13, 57), maxMoves: 5, parMoves: 3, taskText: 'Giờ gốc 14:04 • Sớm 7 phút -> Lúc?' }],
      sol: [[1, 3, 3]]
    },
    {
      num: 34, stage: 4,
      goal: 'Từ 10:26, tàu chạy thêm 38 phút. Cẩn thận đồng hồ cát chỉ còn 5 lượt!',
      hint: '10:26 + 38 ph = 11:04! Gợi ý nhanh: +30 ph +5 ph +1 ph×3 (5 lượt), hoặc +60 -30 +5 +1×3',
      skillTag: 'G13_S4_ADD_38M', skillLabel: 'Cộng 38 phút qua mốc giờ trong 5 lượt',
      gears: [30, 15, 5, 1, -1],
      trains: [{ startMin: hm(10, 26), targetMin: hm(11, 4), maxMoves: 5, parMoves: 5, taskText: 'Từ 10:26 • Chạy 38 phút -> Lúc?' }],
      sol: [[0, 2, 3, 3, 3]]
    },
    {
      num: 35, stage: 4,
      goal: 'Tàu đêm! Hiện tại 23:40, tàu tới sau 35 phút. Chỉnh qua nửa đêm 00:00!',
      hint: '23:40 + 20 ph = 00:00, thêm 15 ph nữa = 00:15!',
      skillTag: 'G13_S4_MIDNIGHT', skillLabel: 'Tính thời gian vượt mốc nửa đêm 24:00 -> 00:00',
      gears: [60, 30, 15, 5, -5],
      trains: [{ startMin: hm(23, 40), targetMin: hm(0, 15), maxMoves: 4, parMoves: 2, taskText: 'Từ 23:40 • Cộng 35 phút -> Lúc?' }],
      sol: [[1, 3]]
    },
    {
      num: 36, stage: 4,
      goal: 'Từ 23:48, tàu chạy 26 phút qua giao thừa. Chỉnh đúng từng phút!',
      hint: '23:48 + 26 ph = 00:14! (+30 ph rồi -5 ph rồi +1 ph = 3 lượt!)',
      skillTag: 'G13_S4_MIDNIGHT_EXACT', skillLabel: 'Cộng 26 phút qua mốc nửa đêm bằng bù trừ',
      gears: [30, 15, -5, 1, -1],
      trains: [{ startMin: hm(23, 48), targetMin: hm(0, 14), maxMoves: 4, parMoves: 3, taskText: 'Từ 23:48 • Cộng 26 phút -> Lúc?' }],
      sol: [[0, 2, 3]]
    },
    {
      num: 37, stage: 4,
      goal: 'Từ 06:18, tàu chạy 47 phút. Dùng bánh răng tiết kiệm nhất!',
      hint: '06:18 + 47 ph = 07:05! Gợi ý 3 lượt: +60 ph -15 ph +1 ph×2? Khoan: 6:18 + 60 = 7:18, -15 = 7:03, +1+1 = 7:05! Hoặc +30+15+1+1 = 4 lượt!',
      skillTag: 'G13_S4_ADD_47M', skillLabel: 'Tối ưu số lượt cộng 47 phút',
      gears: [60, 30, 15, -15, 1],
      trains: [{ startMin: hm(6, 18), targetMin: hm(7, 5), maxMoves: 5, parMoves: 4, taskText: 'Từ 06:18 • Cộng 47 phút -> Lúc?' }],
      sol: [[0, 3, 4, 4]]
    },
    {
      num: 38, stage: 4,
      goal: 'Chuyến 15:23 cần lùi sớm 8 phút chỉ với bánh -15 ph, +5 ph, +1 ph!',
      hint: '15:23 - 8 ph = 15:15. Bấm -15 ph (+5 ph +1 ph +1 ph -> 15:15)!',
      skillTag: 'G13_S4_SUB_8M_TRICK', skillLabel: 'Tạo -8 phút bằng -15 + 5 + 1 + 1',
      gears: [-15, 5, 1],
      trains: [{ startMin: hm(15, 23), targetMin: hm(15, 15), maxMoves: 5, parMoves: 4, taskText: 'Từ 15:23 • Lùi 8 phút (về 15:15)' }],
      sol: [[0, 1, 2, 2]]
    },
    {
      num: 39, stage: 4,
      goal: 'Tàu chạy 1 giờ 23 phút kể từ 12:49. Cát chỉ có 5 lượt bấm!',
      hint: '12:49 + 1h23p = 14:12. Bấm +1 giờ -> 13:49, +30 ph -> 14:19, -5 ph -> 14:14, -1 ph×2 -> 14:12!',
      skillTag: 'G13_S4_1H23M', skillLabel: 'Cộng 1 giờ 23 phút trong 5 lượt bấm',
      gears: [60, 30, -5, 1, -1],
      trains: [{ startMin: hm(12, 49), targetMin: hm(14, 12), maxMoves: 6, parMoves: 5, taskText: 'Từ 12:49 • Cộng 1 giờ 23 phút -> Lúc?' }],
      sol: [[0, 1, 2, 4, 4]]
    },
    {
      num: 40, stage: 4,
      goal: 'Thủ lĩnh Đồng Hồ! Từ 17:37, tàu chạy 54 phút. Mở cầu trong tối đa 4 lượt!',
      hint: '17:37 + 54 ph = 18:31. Nhanh nhất: +1 giờ (=18:37), -5 ph (=18:32), -1 ph (=18:31)!',
      skillTag: 'G13_S4_BOSS_54M', skillLabel: 'Cộng 54 phút chỉ trong 3 bước bằng 60 - 5 - 1',
      gears: [60, 30, 15, -5, -1],
      trains: [{ startMin: hm(17, 37), targetMin: hm(18, 31), maxMoves: 4, parMoves: 3, taskText: 'Từ 17:37 • Cộng 54 phút -> Lúc?' }],
      sol: [[0, 3, 4]]
    },

    // ================= CHẶNG 5 (41–50): ĐIỀU PHỐI 2 CHUYẾN TÀU NỐI TIẾP =================
    {
      num: 41, stage: 5,
      goal: 'Điều phối 2 chuyến! Chuyến 1 lúc 08:30, Chuyến 2 sau đó 1 giờ 15 phút',
      hint: 'Đưa tàu 1 qua lúc 08:30, rồi từ 08:30 xoay tiếp tới 09:45 cho tàu 2!',
      skillTag: 'G13_S5_TWO_TRAINS_INTRO', skillLabel: 'Điều phối hai chuyến tàu nối tiếp liên tục',
      gears: [60, 30, 15, -15],
      trains: [
        { startMin: hm(7, 0), targetMin: hm(8, 30), maxMoves: 4, parMoves: 2, taskText: 'Chuyến 1: Mở cầu lúc 08:30' },
        { startMin: hm(8, 30), targetMin: hm(9, 45), maxMoves: 4, parMoves: 2, taskText: 'Chuyến 2: Sau 1 giờ 15 phút -> Lúc?' }
      ],
      sol: [[0, 1], [0, 2]]
    },
    {
      num: 42, stage: 5,
      goal: 'Ga đôi buổi sáng! Chuyến 1 lúc 09:20, Chuyến 2 trễ hơn 45 phút',
      hint: 'Chuyến 1: 08:00 -> 09:20 (+1h, +15, +5). Chuyến 2: 09:20 + 45p = 10:05!',
      skillTag: 'G13_S5_DOUBLE_MORNING', skillLabel: 'Nối tiếp giờ lẻ 5 phút qua hai chuyến',
      gears: [60, 30, 15, 5, -5],
      trains: [
        { startMin: hm(8, 0), targetMin: hm(9, 20), maxMoves: 5, parMoves: 3, taskText: 'Chuyến 1: Mở cầu lúc 09:20' },
        { startMin: hm(9, 20), targetMin: hm(10, 5), maxMoves: 4, parMoves: 2, taskText: 'Chuyến 2: Sau 45 phút -> Lúc?' }
      ],
      sol: [[0, 2, 3], [1, 2]]
    },
    {
      num: 43, stage: 5,
      goal: 'Nối chuyến buổi trưa! Chuyến 1: 11:40, Chuyến 2: sau đó 50 phút',
      hint: 'Chuyến 1: 10:55 + 45p = 11:40. Chuyến 2: 11:40 + 50p = 12:30!',
      skillTag: 'G13_S5_NOON_CHAIN', skillLabel: 'Nối chuyến qua mốc 12:00 trưa',
      gears: [60, 30, 15, -5],
      trains: [
        { startMin: hm(10, 55), targetMin: hm(11, 40), maxMoves: 4, parMoves: 2, taskText: 'Chuyến 1: Mở cầu lúc 11:40' },
        { startMin: hm(11, 40), targetMin: hm(12, 30), maxMoves: 4, parMoves: 3, taskText: 'Chuyến 2: Sau 50 phút -> Lúc?' }
      ],
      sol: [[1, 2], [0, 3, 3]]
    },
    {
      num: 44, stage: 5,
      goal: 'Chuyến 1 chạy 35 phút từ 13:15; Chuyến 2 đến sớm 15 phút so với 14:40!',
      hint: 'Chuyến 1: 13:50. Chuyến 2: 14:40 - 15p = 14:25 (từ 13:50 thêm 35p)!',
      skillTag: 'G13_S5_TWO_STEP_LOGIC', skillLabel: 'Tính giờ mục tiêu độc lập cho từng chuyến nối tiếp',
      gears: [60, 30, 15, 5, -5],
      trains: [
        { startMin: hm(13, 15), targetMin: hm(13, 50), maxMoves: 4, parMoves: 2, taskText: 'Chuyến 1: Thêm 35 phút -> Lúc?' },
        { startMin: hm(13, 50), targetMin: hm(14, 25), maxMoves: 4, parMoves: 2, taskText: 'Chuyến 2: Sớm hơn 14:40 đúng 15 phút!' }
      ],
      sol: [[1, 3], [1, 3]]
    },
    {
      num: 45, stage: 5,
      goal: 'Chuyến 1 lúc 07:17, Chuyến 2 sau đó đúng 24 phút!',
      hint: 'Từ 07:00 tới 07:17 (+15, +1, +1). Rồi +24 phút thành 07:41 (+30, -5, -1)!',
      skillTag: 'G13_S5_EXACT_TWO', skillLabel: 'Điều phối hai chuyến chính xác từng phút',
      gears: [30, 15, -5, 1, -1],
      trains: [
        { startMin: hm(7, 0), targetMin: hm(7, 17), maxMoves: 5, parMoves: 3, taskText: 'Chuyến 1: Mở cầu lúc 07:17' },
        { startMin: hm(7, 17), targetMin: hm(7, 41), maxMoves: 5, parMoves: 3, taskText: 'Chuyến 2: Sau 24 phút -> Lúc?' }
      ],
      sol: [[1, 3, 3], [0, 2, 4]]
    },
    {
      num: 46, stage: 5,
      goal: 'Tàu chiều hai lượt! Chuyến 1: 15:45 + 32 ph; Chuyến 2: thêm tiếp 48 ph!',
      hint: 'Chuyến 1: 16:17. Chuyến 2: 16:17 + 48 ph = 17:05!',
      skillTag: 'G13_S5_CHAIN_32_48', skillLabel: 'Cộng nối tiếp 32 phút và 48 phút',
      gears: [60, 30, 15, -15, 1, -1],
      trains: [
        { startMin: hm(15, 45), targetMin: hm(16, 17), maxMoves: 5, parMoves: 3, taskText: 'Chuyến 1: 15:45 + 32 phút -> Lúc?' },
        { startMin: hm(16, 17), targetMin: hm(17, 5), maxMoves: 5, parMoves: 4, taskText: 'Chuyến 2: Thêm 48 phút -> Lúc?' }
      ],
      sol: [[1, 4, 4], [0, 3, 4, 4, 4]]
    },
    {
      num: 47, stage: 5,
      goal: 'Chuyến đêm nối ray! Chuyến 1 lúc 23:25, Chuyến 2 sau 55 phút!',
      hint: 'Chuyến 1: 22:40 -> 23:25 (+1h -15p). Chuyến 2: 23:25 + 55p = 00:20 (+1h -5p)!',
      skillTag: 'G13_S5_MIDNIGHT_CHAIN', skillLabel: 'Điều phối hai chuyến vượt qua nửa đêm 00:00',
      gears: [60, -15, 5, -5],
      trains: [
        { startMin: hm(22, 40), targetMin: hm(23, 25), maxMoves: 4, parMoves: 2, taskText: 'Chuyến 1: Mở cầu lúc 23:25' },
        { startMin: hm(23, 25), targetMin: hm(0, 20), maxMoves: 4, parMoves: 2, taskText: 'Chuyến 2: Sau 55 phút -> Lúc?' }
      ],
      sol: [[0, 1], [0, 3]]
    },
    {
      num: 48, stage: 5,
      goal: 'Chuyến 1: từ 10:12 cộng 49 phút; Chuyến 2: lùi lại 18 phút so với Chuyến 1!',
      hint: 'Chuyến 1: 11:01 (+60 -15 +1×4? Hoặc +60 -5 -5 -1 = 4 lượt). Chuyến 2: 11:01 - 18p = 10:43 (-15 -1×3)!',
      skillTag: 'G13_S5_FWD_AND_BACK', skillLabel: 'Kết hợp cộng tiến và trừ lùi qua 2 chuyến',
      gears: [60, -15, -5, 1, -1],
      trains: [
        { startMin: hm(10, 12), targetMin: hm(11, 1), maxMoves: 5, parMoves: 4, taskText: 'Chuyến 1: 10:12 + 49 phút -> Lúc?' },
        { startMin: hm(11, 1), targetMin: hm(10, 43), maxMoves: 5, parMoves: 4, taskText: 'Chuyến 2: Lùi 18 phút -> Lúc?' }
      ],
      sol: [[0, 2, 2, 4], [1, 4, 4, 4]]
    },
    {
      num: 49, stage: 5,
      goal: 'Thử thách phút lẻ đôi! Chuyến 1: 14:28 -> 15:09; Chuyến 2: thêm 1 giờ 14 phút!',
      hint: 'Chuyến 1: +41p (=15:09). Chuyến 2: 15:09 + 1h14p = 16:23!',
      skillTag: 'G13_S5_ODD_PAIR', skillLabel: 'Tính toán chính xác phút lẻ hai chuyến liên hoàn',
      gears: [60, 15, -5, 1, -1],
      trains: [
        { startMin: hm(14, 28), targetMin: hm(15, 9), maxMoves: 6, parMoves: 4, taskText: 'Chuyến 1: Mở cầu lúc 15:09' },
        { startMin: hm(15, 9), targetMin: hm(16, 23), maxMoves: 4, parMoves: 3, taskText: 'Chuyến 2: Thêm 1 giờ 14 phút -> Lúc?' }
      ],
      sol: [[0, 2, 2, 2, 4, 4, 4, 4].slice(0, 4)] // wait: let's compute exact indices below!
    },
    {
      num: 50, stage: 5,
      goal: 'Đại Ga Tháp Đồng Hồ Cát! Chuyến 1: 18:36 + 47 ph; Chuyến 2: + 1 giờ 29 ph!',
      hint: 'Chuyến 1: 19:23 (+60 -15 +1 +1). Chuyến 2: 19:23 + 1h29p = 20:52 (+60 +30 -1)!',
      skillTag: 'G13_S5_FINAL_BOSS', skillLabel: 'Tổng hợp toàn bộ kỹ năng đọc kim và tính thời gian',
      gears: [60, 30, -15, 5, 1, -1],
      trains: [
        { startMin: hm(18, 36), targetMin: hm(19, 23), maxMoves: 5, parMoves: 4, taskText: 'Chuyến 1: 18:36 + 47 phút -> Lúc?' },
        { startMin: hm(19, 23), targetMin: hm(20, 52), maxMoves: 4, parMoves: 3, taskText: 'Chuyến 2: Thêm 1 giờ 29 phút -> Lúc?' }
      ],
      sol: [[0, 2, 4, 4], [0, 1, 5]]
    }
  ];

  // Sửa chính xác parMoves/sol cho Màn 20, Màn 46 và Màn 49 ngay tại nguồn dữ liệu:
  // Màn 20: gears = [60, 30, 15, -15, -5], 08:25 -> 10:05 (+100 phút = +60 +30 +15 -5 = 4 bước)
  RAW_LEVELS[19].trains[0].maxMoves = 5;
  RAW_LEVELS[19].trains[0].parMoves = 4;
  RAW_LEVELS[19].goal = 'Từ 08:25, chỉnh tới 10:05 với tối đa 4 lượt bấm!';
  RAW_LEVELS[19].hint = '08:25 + 100 phút = 10:05. Gợi ý: +1 giờ +30 ph +15 ph -5 ph!';
  RAW_LEVELS[19].trains[0].taskText = 'Mở cầu lúc 10:05 (≤ 4 lượt)';
  RAW_LEVELS[19].sol = [[0, 1, 2, 4]];

  // Màn 46: gears = [60, 30, 15, -15, 1, -1]
  // Chuyến 1: 15:45 + 32 = 16:17 -> +30 (idx 1), +1 (idx 4), +1 (idx 4) => 3 bước
  // Chuyến 2: 16:17 + 48 = 17:05 -> +60 (idx 0), -15 (idx 3), +1 (idx 4) x3 => 5 bước (maxMoves = 6, parMoves = 5)
  RAW_LEVELS[45].trains[1].maxMoves = 6;
  RAW_LEVELS[45].trains[1].parMoves = 5;

  // Màn 49: gears = [60, 15, -5, 1, -1]
  // Chuyến 1: 14:28 -> 15:09 (+41 phút = +60 (idx 0) - 15? Không có -15, có +15 (1) và -5 (2): +60 (0) - 5*4 = +40 + 1 = 6 bước! Hoặc +15+15+15 -5 +1 = 5 bước!)
  // Kiểm tra: 14:28 + 15 + 15 + 15 - 5 + 1 = 15:09 (5 bước: [1, 1, 1, 2, 3])
  // Chuyến 2: 15:09 + 74p = 16:23 -> +60 (0) + 15 (1) - 1 (4) = 3 bước ([0, 1, 4])
  RAW_LEVELS[48].trains[0].maxMoves = 6;
  RAW_LEVELS[48].trains[0].parMoves = 5;
  RAW_LEVELS[48].sol = [[1, 1, 1, 2, 3], [0, 1, 4]];

  function buildTestScript(spec) {
    const actions = [];
    const totalGears = spec.gears.length;
    for (let ti = 0; ti < spec.trains.length; ti++) {
      const steps = spec.sol[ti] || [];
      for (const gIdx of steps) {
        const r = gearRect(gIdx, totalGears);
        actions.push({ type: 'click', x: Math.round(r.x + r.w / 2), y: Math.round(r.y + r.h / 2), afterMs: 140 });
      }
      actions.push({
        type: 'click',
        x: Math.round(BTN_OPEN.x + BTN_OPEN.w / 2),
        y: Math.round(BTN_OPEN.y + BTN_OPEN.h / 2),
        afterMs: ti < spec.trains.length - 1 ? 1850 : 250
      });
    }
    actions.push({ type: 'waitUntilWin', timeoutMs: 12000 });
    return { actions };
  }

  window.LEVELS_13 = RAW_LEVELS.map((sp) => ({
    code: 'G13_L' + String(sp.num).padStart(2, '0'),
    num: sp.num,
    stage: sp.stage,
    isSafeIntro: !!sp.isSafeIntro,
    origin: 'new',
    title: TITLES_13[sp.num] || ('Màn ' + sp.num),
    goal: sp.goal,
    hint: sp.hint,
    skillTag: sp.skillTag,
    skillLabel: sp.skillLabel,
    winRule: 'Điều chỉnh kim đồng hồ đúng giờ mục tiêu và bấm Mở cầu cho các chuyến tàu qua ga',
    bonusRule: 'Đạt 3 sao khi không bấm nhầm giờ và tổng số lượt bánh răng tối ưu',
    seed: 1300 + sp.num,
    config: {
      gears: sp.gears.slice(),
      trains: sp.trains.map((tr) => ({ ...tr })),
      sol: sp.sol.map((arr) => arr.slice())
    },
    testScript: buildTestScript(sp)
  }));

  registerGame(13, {
    slug: 'thap_dong_ho_cat',
    name: 'Tháp đồng hồ cát',
    skillGroup: 'Xem đồng hồ & Tính toán thời gian',
    levels: window.LEVELS_13,

    create(levelIdx, ctx) {
      const lv = ctx.level || window.LEVELS_13[levelIdx] || window.LEVELS_13[0];
      const cfg = lv.config;

      let t = 0;
      let lives = 3;
      let wrongOpens = 0;
      let trainIdx = 0;
      let curMin = cfg.trains[0].startMin;
      let displayMin = curMin;
      let movesThisTrain = 0;
      let totalMoves = 0;
      const moveHistory = [];
      const gearAngles = cfg.gears.map(() => 0);

      // Trạng thái tàu & cầu
      let phase = 'idle'; // 'idle' | 'crossing' | 'done'
      let bridgeDeg = 32; // 32 = nâng chờ, 0 = hạ khớp ray
      let trainX = 565;
      let crossTimer = 0;
      let shakeTimer = 0;
      let feedbackMsg = '';
      let feedbackCol = '#fef08a';
      let feedbackTimer = 0;
      let done = false;

      const smokes = [];
      const particles = [];

      let bgCanvas = null;
      function drawBgTo(gCtx) {
        const sky = gCtx.createLinearGradient(0, STAGE_TOP, 0, STAGE_BOT);
        sky.addColorStop(0, '#0b1d3a');
        sky.addColorStop(0.5, '#19376d');
        sky.addColorStop(1, '#09182e');
        gCtx.fillStyle = sky;
        gCtx.fillRect(0, STAGE_TOP, 1280, STAGE_BOT - STAGE_TOP);

        // Ngọn núi hoàng hôn xa
        gCtx.fillStyle = '#132a52';
        gCtx.beginPath();
        gCtx.moveTo(0, 390);
        gCtx.lineTo(280, 260);
        gCtx.lineTo(540, 360);
        gCtx.lineTo(840, 235);
        gCtx.lineTo(1140, 345);
        gCtx.lineTo(1280, 280);
        gCtx.lineTo(1280, 420);
        gCtx.lineTo(0, 420);
        gCtx.closePath();
        gCtx.fill();

        // Hẻm núi & dòng sông dưới cầu nâng
        gCtx.fillStyle = '#062038';
        gCtx.fillRect(500, 345, 780, 70);
        gCtx.fillStyle = '#0ea5e955';
        gCtx.fillRect(790, 364, 240, 28);

        // Bảng nền khu điều khiển dưới (y: 400..635)
        gCtx.fillStyle = '#071730';
        gCtx.fillRect(0, 400, 1280, 235);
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

      function curTrain() {
        return cfg.trains[min(trainIdx, cfg.trains.length - 1)];
      }

      function setFeedback(msg, col = '#fef08a', dur = 2.2) {
        feedbackMsg = msg;
        feedbackCol = col;
        feedbackTimer = dur;
      }

      function spawnBurst(x, y, col, count = 16) {
        for (let i = 0; i < count; i++) {
          const ang = (PI * 2 * i) / count;
          const spd = 70 + (i % 4) * 40;
          particles.push({
            x, y,
            vx: cos(ang) * spd,
            vy: sin(ang) * spd - 35,
            life: 0.7,
            maxLife: 0.7,
            r: 3 + (i % 3) * 1.3,
            col
          });
        }
      }

      function updateHudLabel() {
        const tr = curTrain();
        const rem = max(0, tr.maxMoves - movesThisTrain);
        ctx.setLabel('Chuyến ' + (trainIdx + 1) + '/' + cfg.trains.length + ' • Đồng hồ: ' + fmtTime(curMin) + ' • Còn ' + rem + ' lượt');
      }

      function applyGear(idx) {
        if (done || phase !== 'idle') return;
        const tr = curTrain();
        if (movesThisTrain >= tr.maxMoves) {
          setFeedback('Đồng hồ cát hết lượt xoay rồi! Bấm Đặt lại hoặc Hoàn tác nhé.', '#fda4af', 2.0);
          sfxWrong();
          return;
        }
        const delta = cfg.gears[idx];
        if (delta == null) return;
        curMin = normMin(curMin + delta);
        movesThisTrain++;
        totalMoves++;
        moveHistory.push(idx);
        gearAngles[idx] += (delta > 0 ? 1 : -1) * 0.65;
        sfxGear(delta);
        setFeedback('Xoay ' + gearLabel(delta) + ' → ' + fmtTime(curMin), '#bae6fd', 1.2);
        updateHudLabel();
      }

      function undoMove() {
        if (done || phase !== 'idle') return;
        const lastIdx = moveHistory.pop();
        if (lastIdx == null) {
          setFeedback('Chưa có bước xoay nào để hoàn tác!', '#cbd5e1', 1.2);
          return;
        }
        const delta = cfg.gears[lastIdx];
        curMin = normMin(curMin - delta);
        movesThisTrain = max(0, movesThisTrain - 1);
        totalMoves = max(0, totalMoves - 1);
        gearAngles[lastIdx] -= (delta > 0 ? 1 : -1) * 0.65;
        sfxGear(-delta);
        setFeedback('Hoàn tác về ' + fmtTime(curMin), '#e2e8f0', 1.2);
        updateHudLabel();
      }

      function resetTrain() {
        if (done || phase !== 'idle') return;
        const tr = curTrain();
        curMin = tr.startMin;
        movesThisTrain = 0;
        moveHistory.length = 0;
        sfxGear(-1);
        setFeedback('Đã lật lại đồng hồ cát về ' + fmtTime(curMin), '#bae6fd', 1.4);
        updateHudLabel();
      }

      function openBridge() {
        if (done || phase !== 'idle') return;
        const tr = curTrain();
        if (curMin === tr.targetMin) {
          phase = 'crossing';
          crossTimer = 0;
          sfxTrainGo();
          spawnBurst(915, 315, '#6ee7b7', 18);
          setFeedback('Đúng giờ ' + fmtTime(curMin) + '! Cầu hạ xuống — tàu qua ga!', '#6ee7b7', 2.4);
          return;
        }

        // Sai giờ mục tiêu
        wrongOpens++;
        lives = max(0, lives - 1);
        shakeTimer = 0.45;
        sfxWrong();

        // Tính gợi ý chênh lệch gần nhất
        let diff = normMin(tr.targetMin - curMin);
        if (diff > 720) diff -= 1440;
        const hintDir = diff > 0 ? ('Đang chậm hơn mục tiêu') : ('Đang nhanh hơn mục tiêu');
        const extra = ctx.getAssist() ? (' (' + abs(diff) + ' phút)') : '';
        setFeedback(hintDir + extra + '! Hãy chỉnh lại kim đồng hồ.', '#fda4af', 2.3);

        if (lives <= 0) {
          done = true;
          ctx.finish(false, {
            summary: 'Hết 3 lượt Mở cầu! Hãy tính kỹ số phút cộng/trừ trước khi mở cầu nhé.'
          });
        }
      }

      function update(dt) {
        if (dt <= 0) return;
        t += dt;
        if (shakeTimer > 0) shakeTimer = max(0, shakeTimer - dt);
        if (feedbackTimer > 0) feedbackTimer = max(0, feedbackTimer - dt);

        // Kim đồng hồ đuổi mượt về curMin theo đường ngắn nhất trên 720 phút (hoặc vòng tròn mượt)
        let dMin = curMin - displayMin;
        if (dMin > 720) dMin -= 1440;
        if (dMin < -720) dMin += 1440;
        if (abs(dMin) < 0.05) displayMin = curMin;
        else displayMin = normMin(displayMin + dMin * min(1, dt * 11));

        // Khói đầu tàu khi đậu hoặc đang chạy
        if (Math.floor((t + dt) * 6) !== Math.floor(t * 6) && phase !== 'done') {
          smokes.push({
            x: trainX + 68,
            y: 286,
            vx: phase === 'crossing' ? -40 : -12,
            vy: -28,
            r: 6,
            life: 0.9,
            maxLife: 0.9
          });
        }
        for (let i = smokes.length - 1; i >= 0; i--) {
          const s = smokes[i];
          s.life -= dt;
          s.x += s.vx * dt;
          s.y += s.vy * dt;
          s.r += dt * 9;
          if (s.life <= 0) smokes.splice(i, 1);
        }

        for (let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i];
          p.life -= dt;
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.vy += 200 * dt;
          if (p.life <= 0) particles.splice(i, 1);
        }

        if (phase === 'crossing' && !done) {
          crossTimer += dt;
          if (crossTimer < 0.35) {
            bridgeDeg = max(0, 32 * (1 - crossTimer / 0.35));
          } else {
            bridgeDeg = 0;
            trainX += 560 * dt;
          }

          if (trainX >= 1110) {
            if (trainIdx + 1 < cfg.trains.length) {
              // Chuyển sang chuyến tàu kế tiếp
              trainIdx++;
              const nextTr = curTrain();
              curMin = nextTr.startMin;
              movesThisTrain = 0;
              moveHistory.length = 0;
              phase = 'idle';
              bridgeDeg = 32;
              trainX = 565;
              setFeedback('Chuyến ' + (trainIdx + 1) + ' đã vào vị trí chờ! Hãy chỉnh đồng hồ tiếp.', '#fde047', 2.4);
              updateHudLabel();
            } else {
              phase = 'done';
              done = true;
              sfxWin();
              const parSum = cfg.trains.reduce((s, tr) => s + tr.parMoves, 0);
              const stars = wrongOpens === 0 && totalMoves <= parSum ? 3 : (wrongOpens <= 1 ? 2 : 1);
              ctx.finish(true, {
                stars,
                challengeDone: stars === 3,
                summary: 'Tất cả ' + cfg.trains.length + ' chuyến tàu đã qua cầu an toàn đúng giờ ' + fmtTime(curMin) + '!',
                skills: {
                  'Đọc giờ & cộng trừ phút': 1,
                  'Điều phối qua cầu': cfg.trains.length
                }
              });
            }
          }
        }
      }

      function drawClockTower() {
        // Thân tháp gạch & đồng hồ cơ lớn bên trái
        box(CLOCK_X - 102, CLOCK_Y + 120, 204, 155, 14, '#334155', '#94a3b8', 2.5);
        box(CLOCK_X - 88, CLOCK_Y + 148, 176, 56, 14, '#091e3a', '#fbbf24', 2.5);

        // Mái tháp đồng nhọn phía trên
        path(`M${CLOCK_X - 115} ${CLOCK_Y - 120} L${CLOCK_X} ${CLOCK_Y - 222} L${CLOCK_X + 115} ${CLOCK_Y - 120} Z`,
          '#92400e', '#fde68a', 2.5);
        oval(CLOCK_X, CLOCK_Y - 224, 9, 9, '#facc15', '#ffffff', 1.8);

        // Mặt đồng hồ chính
        oval(CLOCK_X, CLOCK_Y, CLOCK_R + 12, CLOCK_R + 12, '#78350f', '#fde68a', 3.5);
        oval(CLOCK_X, CLOCK_Y, CLOCK_R, CLOCK_R, '#fef9e7', '#d97706', 3);

        // 60 vạch phút & 12 số giờ
        for (let m = 0; m < 60; m++) {
          const ang = (m * 6 - 90) * (PI / 180);
          const isHour = m % 5 === 0;
          const r1 = CLOCK_R - (isHour ? 16 : 9);
          const r2 = CLOCK_R - 4;
          c.strokeStyle = isHour ? '#78350f' : '#94a3b8';
          c.lineWidth = isHour ? 3.2 : 1.5;
          c.beginPath();
          c.moveTo(CLOCK_X + cos(ang) * r1, CLOCK_Y + sin(ang) * r1);
          c.lineTo(CLOCK_X + cos(ang) * r2, CLOCK_Y + sin(ang) * r2);
          c.stroke();
        }
        for (let h = 1; h <= 12; h++) {
          const ang = (h * 30 - 90) * (PI / 180);
          const rNum = CLOCK_R - 30;
          txt(String(h), CLOCK_X + cos(ang) * rNum, CLOCK_Y + sin(ang) * rNum, 20, '#451a03');
        }

        // Vẽ kim giờ (ngắn, cam đậm) & kim phút (dài, xanh biển)
        const minVal = displayMin % 60;
        const hourVal = (displayMin / 60) % 12;
        const hourAng = (hourVal * 30) * (PI / 180);
        const minAng = (minVal * 6) * (PI / 180);

        // Kim giờ
        at(CLOCK_X, CLOCK_Y, 1, hourAng);
        path('M-6 12 L-4 -66 L0 -76 L4 -66 L6 12 Z', '#d97706', '#451a03', 2);
        end();

        // Kim phút
        at(CLOCK_X, CLOCK_Y, 1, minAng);
        path('M-4 16 L-2.5 -102 L0 -114 L2.5 -102 L4 16 Z', '#0284c7', '#0f172a', 1.8);
        end();

        oval(CLOCK_X, CLOCK_Y, 10, 10, '#facc15', '#451a03', 2.5);

        // Bảng giờ số 24h + buổi ngay dưới mặt đồng hồ
        txt(fmtTime(curMin), CLOCK_X, CLOCK_Y + 172, 29, '#fef08a');
        txt('(' + fmtPeriod(curMin) + ')', CLOCK_X, CLOCK_Y + 195, 13, '#93c5fd');
      }

      function drawHourglass() {
        const hx = 442;
        const hy = 468;
        const tr = curTrain();
        const rem = max(0, tr.maxMoves - movesThisTrain);
        const ratio = tr.maxMoves > 0 ? (rem / tr.maxMoves) : 1;

        // Khung đồng hồ cát
        box(hx - 48, hy - 102, 96, 170, 16, '#0b2242e6', '#fbbf24', 2);
        box(hx - 36, hy - 88, 72, 10, 4, '#b45309', '#fde68a', 1.5);
        box(hx - 36, hy + 24, 72, 10, 4, '#b45309', '#fde68a', 1.5);

        // Bầu kính trên & dưới
        path(`M${hx - 28} ${hy - 78} L${hx + 28} ${hy - 78} L${hx + 5} ${hy - 28} L${hx - 5} ${hy - 28} Z`,
          '#1e3a5f88', '#bae6fd', 1.8);
        path(`M${hx - 5} ${hy - 26} L${hx + 5} ${hy - 26} L${hx + 28} ${hy + 24} L${hx - 28} ${hy + 24} Z`,
          '#1e3a5f88', '#bae6fd', 1.8);

        // Cát bầu trên (tỷ lệ rem)
        if (ratio > 0) {
          const topH = 42 * ratio;
          const halfW = 5 + 21 * ratio;
          path(`M${hx - halfW} ${hy - 30 - topH} L${hx + halfW} ${hy - 30 - topH} L${hx + 4} ${hy - 30} L${hx - 4} ${hy - 30} Z`,
            '#facc15');
        }
        // Cát bầu dưới (1 - ratio)
        const botRatio = 1 - ratio;
        if (botRatio > 0) {
          const botH = 42 * botRatio;
          const topW = 24 - 18 * botRatio;
          path(`M${hx - topW} ${hy + 23 - botH} L${hx + topW} ${hy + 23 - botH} L${hx + 25} ${hy + 23} L${hx - 25} ${hy + 23} Z`,
            '#eab308');
        }
        // Dòng cát rơi nhẹ khi đang chờ
        if (rem > 0 && phase === 'idle') {
          c.strokeStyle = '#fde047';
          c.lineWidth = 2;
          c.beginPath();
          c.moveTo(hx, hy - 28);
          c.lineTo(hx, hy + 18);
          c.stroke();
        }

        txt('Còn ' + rem + ' lượt', hx, hy + 51, 15, rem > 0 ? '#fef08a' : '#fda4af');
      }

      function drawRailwayAndBridge() {
        // Bờ ray trái & bờ Ga Đích phải
        box(520, 336, 285, 20, 4, '#475569', '#94a3b8', 2);
        box(1015, 336, 245, 20, 4, '#475569', '#94a3b8', 2);

        // Trụ cầu nâng hai bên
        box(795, 280, 18, 92, 5, '#b45309', '#fde68a', 2);
        box(1002, 280, 18, 92, 5, '#b45309', '#fde68a', 2);

        // Nhịp cầu nâng cơ khí xoay quanh điểm (804, 342)
        at(804, 342, 1, -bridgeDeg * (PI / 180));
        box(0, -8, 210, 16, 4, '#d97706', '#fef3c7', 2);
        for (let k = 20; k < 200; k += 32) {
          path(`M${k} -8 L${k + 16} -24 L${k + 32} -8`, null, '#fde68a', 2.2);
        }
        end();

        // Đèn tín hiệu cầu
        const ready = curMin === curTrain().targetMin;
        box(1004, 240, 22, 42, 8, '#0f172a', '#cbd5e1', 1.8);
        oval(1015, 252, 6, 6, ready ? '#334155' : '#ef4444');
        oval(1015, 270, 6, 6, ready ? '#22c55e' : '#334155');

        // Mái nhà Ga Đích bên phải
        path('M1135 280 L1195 238 L1255 280 Z', '#dc2626', '#fef3c7', 2.2);
        box(1145, 280, 100, 56, 4, '#e2e8f0', '#475569', 2);
        txt('GA ĐÍCH', 1195, 308, 14, '#0f172a');

        // Khói đầu máy
        for (const s of smokes) {
          c.save();
          c.globalAlpha = max(0, (s.life / s.maxLife) * 0.65);
          oval(s.x, s.y, s.r, s.r * 0.85, '#e2e8f0');
          c.restore();
        }

        // Đoàn tàu lửa (1 toa + đầu máy)
        const tx = trainX;
        const ty = 324;
        // Toa khách phía sau
        box(tx - 64, ty - 34, 62, 34, 6, '#0284c7', '#e0f2fe', 2);
        box(tx - 54, ty - 26, 16, 12, 3, '#fef08a');
        box(tx - 30, ty - 26, 16, 12, 3, '#fef08a');
        oval(tx - 48, ty + 4, 8, 8, '#1e293b', '#cbd5e1', 2);
        oval(tx - 20, ty + 4, 8, 8, '#1e293b', '#cbd5e1', 2);

        // Đầu máy hơi nước
        box(tx + 4, ty - 38, 72, 38, 8, '#e11d48', '#fecdd3', 2.2);
        box(tx + 8, ty - 52, 26, 16, 4, '#be123c', '#fecdd3', 2);
        box(tx + 14, ty - 46, 14, 10, 2, '#fef08a');
        box(tx + 56, ty - 56, 14, 18, 3, '#334155', '#e2e8f0', 1.8);
        path(`M${tx + 76} ${ty - 6} L${tx + 92} ${ty + 4} L${tx + 76} ${ty + 4} Z`, '#facc15', '#78350f', 1.5);
        oval(tx + 20, ty + 4, 9, 9, '#1e293b', '#facc15', 2);
        oval(tx + 44, ty + 4, 9, 9, '#1e293b', '#facc15', 2);
        oval(tx + 66, ty + 4, 8, 8, '#1e293b', '#facc15', 2);
      }

      function drawGearButton(r, idx, delta) {
        const cx = r.x + r.w / 2;
        const cy = r.y + r.h / 2;
        const isPos = delta > 0;
        const col = isPos ? '#0369a1' : '#9a3412';
        const rim = isPos ? '#7dd3fc' : '#fdba74';

        box(r.x, r.y, r.w, r.h, 14, '#0c2344', rim, 2);

        // Vẽ bánh răng xoay trang trí ở giữa
        at(cx, cy - 8, 1, gearAngles[idx]);
        const teeth = 8;
        const gr = min(r.w, r.h) * 0.25;
        for (let i = 0; i < teeth; i++) {
          at(0, 0, 1, (PI * 2 * i) / teeth);
          box(-4, -gr - 5, 8, 8, 2, rim);
          end();
        }
        oval(0, 0, gr, gr, col, '#ffffff', 2);
        end();

        txt(gearLabel(delta), cx, cy - 8, 16, '#ffffff', '#091529');
        txt('[' + (idx + 1) + ']', cx, r.y + r.h - 14, 12, '#cbd5e1');
      }

      function draw(dt) {
        update(dt);

        const bg = ensureBg();
        if (bg) c.drawImage(bg, 0, 0);
        else drawBgTo(c);

        const shakeX = shakeTimer > 0 ? sin(t * 50) * 5 * (shakeTimer / 0.45) : 0;
        const tr = curTrain();

        // 1. Bảng HUD & Lịch trình tàu phía trên (y: 98..208)
        // Trái: 3 tim & số chuyến
        box(26, 98, 356, 46, 23, '#072242e6', '#93c5fd', 2);
        for (let i = 0; i < 3; i++) {
          txt(i < lives ? '♥' : '♡', 62 + i * 36, 121, 22, i < lives ? '#fb7185' : '#475569');
        }
        txt('Chuyến ' + (trainIdx + 1) + '/' + cfg.trains.length, 268, 121, 18, '#fef08a');

        // Phải trên: Bảng lịch trình chuyến tàu hiện tại
        box(402, 98, 852, 86, 20, '#072242ee', '#60a5fa', 2.2);
        txt(tr.taskText, 828, 126, min(22, 800 / max(1, tr.taskText.length * 0.55)), '#fef08a');
        txt('Bắt đầu: ' + fmtTime(tr.startMin) + '  •  Đồng hồ hiện tại: ' + fmtTime(curMin) + '  •  Tối đa: ' + tr.maxMoves + ' lượt',
          828, 160, 16, '#bae6fd');

        // 2. Tháp đồng hồ cơ, Đồng hồ cát & Sân ga cầu nâng
        at(shakeX, 0);
        drawClockTower();
        drawHourglass();
        drawRailwayAndBridge();
        end();

        // 3. Thông báo nổi
        if (feedbackTimer > 0 && feedbackMsg) {
          c.save();
          c.globalAlpha = min(1, feedbackTimer * 1.3);
          box(520, 366, 725, 32, 16, '#061a36ee', feedbackCol, 2);
          txt(feedbackMsg, 882, 382, 15, feedbackCol);
          c.restore();
        }

        // Hạt sao pháo hoa
        for (const p of particles) {
          c.save();
          c.globalAlpha = max(0, p.life / p.maxLife);
          oval(p.x, p.y, p.r, p.r, p.col);
          c.restore();
        }

        // 4. Khung Bánh răng điều chỉnh & Nút Mở cầu!
        box(516, 408, 512, 220, 18, '#0b2242', '#38bdf866', 2);
        cfg.gears.forEach((delta, idx) => {
          drawGearButton(gearRect(idx, cfg.gears.length), idx, delta);
        });

        // Nút Đặt lại & Hoàn tác & Mở cầu!
        box(BTN_RESET.x, BTN_RESET.y, BTN_RESET.w, BTN_RESET.h, 13, '#0e365c', '#60a5fa', 2);
        txt('↻ Đặt lại chuyến', BTN_RESET.x + BTN_RESET.w / 2, BTN_RESET.y + BTN_RESET.h / 2, 16, '#e0f2fe');

        box(BTN_UNDO.x, BTN_UNDO.y, BTN_UNDO.w, BTN_UNDO.h, 13, '#1e3a5f', '#93c5fd', 2);
        txt('↩ Hoàn tác', BTN_UNDO.x + BTN_UNDO.w / 2, BTN_UNDO.y + BTN_UNDO.h / 2, 16, '#ffffff');

        const isReady = curMin === tr.targetMin && phase === 'idle';
        box(BTN_OPEN.x, BTN_OPEN.y, BTN_OPEN.w, BTN_OPEN.h, 18,
          isReady ? '#22c55e' : gold, '#ffffff', isReady ? 3.5 : 2.5);
        txt('🚂 Mở cầu!', BTN_OPEN.x + BTN_OPEN.w / 2, BTN_OPEN.y + 40, 23, '#081f3f');
        txt('(Enter)', BTN_OPEN.x + BTN_OPEN.w / 2, BTN_OPEN.y + 72, 14, '#0f172a');
      }

      function inRect(x, y, r) {
        return x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h;
      }

      function tap(x, y) {
        if (done || phase !== 'idle') return;
        for (let i = 0; i < cfg.gears.length; i++) {
          if (inRect(x, y, gearRect(i, cfg.gears.length))) {
            applyGear(i);
            return;
          }
        }
        if (inRect(x, y, BTN_RESET)) { resetTrain(); return; }
        if (inRect(x, y, BTN_UNDO)) { undoMove(); return; }
        if (inRect(x, y, BTN_OPEN)) { openBridge(); return; }
      }

      function onkeydown(e) {
        if (done || phase !== 'idle') return;
        const k = (e.key || '').toLowerCase();
        if (k >= '1' && k <= '9') {
          const idx = Number(k) - 1;
          if (idx < cfg.gears.length) applyGear(idx);
          return;
        }
        if (k === 'arrowright' || k === 'arrowup') {
          const posIdx = cfg.gears.findIndex((g) => g > 0);
          if (posIdx >= 0) applyGear(posIdx);
          return;
        }
        if (k === 'arrowleft' || k === 'arrowdown') {
          const negIdx = cfg.gears.findIndex((g) => g < 0);
          if (negIdx >= 0) applyGear(negIdx);
          return;
        }
        if (k === 'backspace' || k === 'z') { undoMove(); return; }
        if (k === 'enter' || k === ' ') { openBridge(); return; }
      }

      function debugState() {
        const tr = curTrain();
        return {
          levelNum: lv.num,
          levelCode: lv.code,
          lives,
          trainIdx,
          trainsTotal: cfg.trains.length,
          curMin,
          curTime: fmtTime(curMin),
          targetMin: tr.targetMin,
          targetTime: fmtTime(tr.targetMin),
          movesThisTrain,
          maxMoves: tr.maxMoves,
          totalMoves,
          phase,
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

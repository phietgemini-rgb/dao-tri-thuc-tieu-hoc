// Dữ liệu màn chơi mở rộng lấp đủ 20 màn cho Đảo 00 (Vịnh Rái Cá), Đảo 05 (Hạt giống bay) và Đảo 09 (Ngân hà phân số)
(() => {
 function mergeAndSort(arrName, extras, specId) {
  const base = Array.isArray(window[arrName]) ? window[arrName] : (window[arrName] = []);
  const byNum = new Map();
  for (const lv of base) {
   if (lv && typeof lv.num === 'number' && !byNum.has(lv.num)) {
    byNum.set(lv.num, lv);
   }
  }
  for (const lv of extras) {
   if (lv && typeof lv.num === 'number' && !byNum.has(lv.num)) {
    byNum.set(lv.num, lv);
   }
  }
  const merged = Array.from(byNum.values()).sort((a, b) => a.num - b.num);
  base.length = 0;
  for (const lv of merged) base.push(lv);
  try {
   if (typeof GAME_SPECS !== 'undefined' && Array.isArray(GAME_SPECS) && GAME_SPECS[specId]) {
    GAME_SPECS[specId].levels = base.slice();
   }
  } catch (_) {}
 }

 // =========================================================================
 // ĐẢO 00 — VỊNH RÁI CÁ: 10 màn còn thiếu (4, 7, 9, 12, 13, 14, 16, 17, 18, 19)
 // =========================================================================
 const EXTRA_00 = [
  {
   code: 'G00_L04',
   num: 4,
   stage: 1,
   isSafeIntro: false,
   origin: 'new',
   title: 'Vịnh Sao Biển',
   goal: 'Đưa 18 rái cá về Bến Sao Biển bằng tàu 9 chỗ trong 2 chuyến vừa khít',
   hint: 'Ghép cặp tròn 9 (5+4 và 6+3) • Vòng qua 3 xoáy nước giữa vịnh',
   skillTag: 'G00_SKILL_PACK9_3HOLES',
   skillLabel: 'Ghép cặp tròn 9 chỗ (5+4, 6+3) và luồn qua 3 xoáy nước',
   novelty: 'Mở rộng Chặng 1 với tàu 9 chỗ và 2 cặp bè cân đối giữa 3 xoáy nước',
   winRule: 'Đưa toàn bộ 18 rái cá về Bến Sao Biển an toàn trước khi hết 3 tim',
   bonusRule: 'Đạt 3 sao khi hoàn thành đúng 2 chuyến tối thiểu và giữ đủ 3 tim',
   seed: 1004,
   signature: 'G00_SIG_04_CAP9_R4_H3',
   config: {
    cap: 9,
    hp: 3,
    boatStart: [150, 380],
    docks: [
     { id: 'D1', x: 1070, y: 270, name: 'BẾN SAO BIỂN', tideRule: 'any' }
    ],
    rafts: [
     [220, 190, 5],
     [430, 540, 4],
     [690, 185, 6],
     [900, 535, 3]
    ],
    holes: [
     [360, 345, 55, 50],
     [630, 385, 55, 55],
     [870, 295, 50, 45]
    ],
    currents: [],
    shoals: [],
    pearls: [],
    tide: null
   },
   testScript: {
    actions: [
     { type: 'click', x: 220, y: 190, afterMs: 1200 },
     { type: 'click', x: 430, y: 540, afterMs: 1650 },
     { type: 'click', x: 1070, y: 270, afterMs: 2200 },
     { type: 'click', x: 690, y: 185, afterMs: 1550 },
     { type: 'click', x: 900, y: 535, afterMs: 1600 },
     { type: 'click', x: 1070, y: 270, afterMs: 1550 },
     { type: 'waitUntilWin', timeoutMs: 25000 }
    ]
   }
  },
  {
   code: 'G00_L07',
   num: 7,
   stage: 2,
   isSafeIntro: false,
   origin: 'new',
   title: 'Lạch Nước Xanh',
   goal: 'Gom 6 bè rái cá (18 bạn) thành 2 chuyến tròn 9 theo dòng chảy Lạch Xanh',
   hint: 'Ghép bộ ba 2+3+4=9 và 1+5+3=9 • Mượn lực đẩy Lạch Xanh khi về bến',
   skillTag: 'G00_SKILL_TRIPLE_PACK9_CURR',
   skillLabel: 'Ghép 2 cụm ba bè tròn 9 chỗ tận dụng dòng chảy thuận',
   novelty: 'Chặng 2: 6 bè nhỏ phân tán quanh 2 xoáy lớn và dòng chảy trung tâm',
   winRule: 'Đưa đủ 18 rái cá về Bến Lạch Xanh an toàn trước khi hết 3 tim',
   bonusRule: 'Đạt 3 sao khi hoàn thành đúng 2 chuyến tối thiểu và giữ đủ 3 tim',
   seed: 1007,
   signature: 'G00_SIG_07_CAP9_R6_CURR1',
   config: {
    cap: 9,
    hp: 3,
    boatStart: [150, 365],
    docks: [
     { id: 'D1', x: 1080, y: 275, name: 'BẾN LẠCH XANH', tideRule: 'any' }
    ],
    rafts: [
     [200, 180, 2],
     [510, 175, 3],
     [820, 190, 4],
     [255, 545, 1],
     [585, 550, 5],
     [910, 495, 3]
    ],
    holes: [
     [385, 355, 55, 45],
     [745, 365, 55, 50]
    ],
    currents: [
     { x: 230, y: 125, w: 690, h: 100, vx: 80, vy: 0, label: 'Lạch Xanh' }
    ],
    shoals: [],
    pearls: [
     [555, 360],
     [940, 330]
    ],
    tide: null
   },
   testScript: {
    actions: [
     { type: 'click', x: 200, y: 180, afterMs: 1150 },
     { type: 'click', x: 510, y: 175, afterMs: 1350 },
     { type: 'click', x: 820, y: 190, afterMs: 1350 },
     { type: 'click', x: 1080, y: 275, afterMs: 1400 },
     { type: 'click', x: 910, y: 495, afterMs: 1450 },
     { type: 'click', x: 585, y: 550, afterMs: 1650 },
     { type: 'click', x: 255, y: 545, afterMs: 1650 },
     { type: 'click', x: 1080, y: 275, afterMs: 2600 },
     { type: 'waitUntilWin', timeoutMs: 25000 }
    ]
   }
  },
  {
   code: 'G00_L09',
   num: 9,
   stage: 2,
   isSafeIntro: false,
   origin: 'new',
   title: 'Rừng Đước Uốn Lượn',
   goal: 'Chở 24 rái cá bằng tàu 12 chỗ qua 2 dòng chảy ngược chiều và 3 xoáy nước',
   hint: 'Ghép 5+4+3=12 và 7+5=12 • Chạm Ngọc khiên khi băng ngang vùng xoáy',
   skillTag: 'G00_SKILL_PACK12_DUAL_CURR',
   skillLabel: 'Ghép bộ ba 5+4+3 và cặp 7+5 vừa khít tàu 12 chỗ giữa 2 dòng chảy',
   novelty: '5 bè phân bổ trên 2 luồng ngược chiều kết hợp 3 xoáy và 2 Ngọc khiên',
   winRule: 'Đưa toàn bộ 24 rái cá về Bến Rừng Đước trong tối đa 3 tim',
   bonusRule: 'Đạt 3 sao khi hoàn thành đúng 2 chuyến tối thiểu và còn nguyên 3 tim',
   seed: 1009,
   signature: 'G00_SIG_09_CAP12_R5_DUALCURR',
   config: {
    cap: 12,
    hp: 3,
    boatStart: [155, 375],
    docks: [
     { id: 'D1', x: 1080, y: 265, name: 'BẾN RỪNG ĐƯỚC', tideRule: 'any' }
    ],
    rafts: [
     [220, 175, 5],
     [540, 180, 4],
     [880, 185, 3],
     [300, 545, 7],
     [770, 535, 5]
    ],
    holes: [
     [400, 355, 50, 48],
     [670, 325, 50, 52],
     [905, 395, 48, 45]
    ],
    currents: [
     { x: 210, y: 120, w: 720, h: 105, vx: 88, vy: 0, label: 'Luồng Trên' },
     { x: 250, y: 485, w: 640, h: 105, vx: -80, vy: 0, label: 'Luồng Dưới' }
    ],
    shoals: [],
    pearls: [
     [520, 375],
     [970, 275]
    ],
    tide: null
   },
   testScript: {
    actions: [
     { type: 'click', x: 220, y: 175, afterMs: 1250 },
     { type: 'click', x: 540, y: 180, afterMs: 1400 },
     { type: 'click', x: 880, y: 185, afterMs: 1400 },
     { type: 'click', x: 1080, y: 265, afterMs: 1300 },
     { type: 'click', x: 770, y: 535, afterMs: 1650 },
     { type: 'click', x: 300, y: 545, afterMs: 1750 },
     { type: 'click', x: 1080, y: 265, afterMs: 2450 },
     { type: 'waitUntilWin', timeoutMs: 25000 }
    ]
   }
  },
  {
   code: 'G00_L12',
   num: 12,
   stage: 3,
   isSafeIntro: false,
   origin: 'new',
   title: 'Vịnh Đá Ngầm',
   goal: 'Ghép 3 chuyến tròn 10 (4+6, 3+7, 2+8) vượt đá ngầm theo nhịp thủy triều',
   hint: 'Khi triều rút, đá ngầm chắn lối giữa • Đi vòng luồng Nam hoặc chờ triều lên',
   skillTag: 'G00_SKILL_PACK10_TIDE_SHOAL1',
   skillLabel: 'Ghép 3 cặp tròn 10 và chọn lối tránh dãy đá ngầm khi triều thấp',
   novelty: 'Đá ngầm thủy triều ở giữa vịnh kết hợp dòng chảy Nam và 2 Ngọc khiên',
   winRule: 'Đưa toàn bộ 30 rái cá về Cảng Đá Ngầm an toàn',
   bonusRule: 'Đạt 3 sao khi hoàn thành đúng 3 chuyến tối thiểu và giữ đủ 3 tim',
   seed: 1012,
   signature: 'G00_SIG_12_CAP10_R6_SHOAL1',
   config: {
    cap: 10,
    hp: 3,
    boatStart: [150, 365],
    docks: [
     { id: 'D1', x: 1085, y: 255, name: 'CẢNG ĐÁ NGẦM', tideRule: 'any' }
    ],
    rafts: [
     [205, 185, 4],
     [465, 185, 6],
     [235, 545, 3],
     [590, 550, 7],
     [835, 200, 2],
     [940, 485, 8]
    ],
    holes: [
     [385, 355, 45, 45],
     [755, 370, 45, 45]
    ],
    currents: [
     { x: 240, y: 490, w: 580, h: 100, vx: 82, vy: 0, label: 'Luồng Nam' }
    ],
    shoals: [
     { x: 585, y: 125, w: 90, h: 190, blockAt: 'low', name: 'Đá ngầm Trung Tâm' }
    ],
    pearls: [
     [295, 355],
     [905, 315]
    ],
    tide: {
     cycle: 19,
     highRatio: 0.52,
     warnRatio: 0.16,
     lowRatio: 0.21,
     riseRatio: 0.11,
     phaseOffset: 0
    }
   },
   testScript: {
    actions: [
     { type: 'click', x: 205, y: 185, afterMs: 1200 },
     { type: 'click', x: 465, y: 185, afterMs: 1450 },
     { type: 'click', x: 1085, y: 255, afterMs: 2100 },
     { type: 'click', x: 940, y: 485, afterMs: 1500 },
     { type: 'click', x: 835, y: 200, afterMs: 1550 },
     { type: 'click', x: 1085, y: 255, afterMs: 1500 },
     { type: 'click', x: 590, y: 550, afterMs: 2100 },
     { type: 'click', x: 235, y: 545, afterMs: 1800 },
     { type: 'click', x: 1085, y: 255, afterMs: 2600 },
     { type: 'waitUntilWin', timeoutMs: 25000 }
    ]
   }
  },
  {
   code: 'G00_L13',
   num: 13,
   stage: 3,
   isSafeIntro: false,
   origin: 'new',
   title: 'Eo Biển Triều Rút',
   goal: 'Cứu 36 rái cá trên 7 bè (3+4+5, 2+10, 6+6) qua 2 bãi đá ngầm thủy triều',
   hint: 'Ghép 3+4+5=12, 2+10=12, 6+6=12 • Quan sát cả 2 dãy đá khi thủy triều đổi pha',
   skillTag: 'G00_SKILL_CAP12_R7_2SHOALS',
   skillLabel: 'Phối hợp ghép 7 bè thành 3 chuyến tròn 12 qua 2 dãy đá ngầm',
   novelty: '7 bè quy mô lớn trên tàu 12 chỗ cùng 2 dãy đá ngầm và 2 dòng chảy đối hướng',
   winRule: 'Đưa toàn bộ 36 rái cá về Cảng Eo Biển an toàn',
   bonusRule: 'Đạt 3 sao khi hoàn thành đúng 3 chuyến tối thiểu và giữ đủ 3 tim',
   seed: 1013,
   signature: 'G00_SIG_13_CAP12_R7_2SHOALS',
   config: {
    cap: 12,
    hp: 3,
    boatStart: [150, 360],
    docks: [
     { id: 'D1', x: 1085, y: 250, name: 'CẢNG EO BIỂN', tideRule: 'any' }
    ],
    rafts: [
     [200, 190, 3],
     [430, 185, 4],
     [755, 200, 5],
     [240, 540, 2],
     [520, 545, 10],
     [785, 535, 6],
     [960, 375, 6]
    ],
    holes: [
     [385, 355, 42, 42],
     [695, 365, 42, 42]
    ],
    currents: [
     { x: 220, y: 135, w: 300, h: 100, vx: 80, vy: 0, label: 'Luồng Bắc' },
     { x: 260, y: 485, w: 480, h: 100, vx: 85, vy: 0, label: 'Luồng Nam' }
    ],
    shoals: [
     { x: 560, y: 120, w: 85, h: 185, blockAt: 'low', name: 'Đá Bắc' },
     { x: 865, y: 420, w: 95, h: 85, blockAt: 'low', name: 'Đá Nam' }
    ],
    pearls: [
     [515, 345],
     [910, 270]
    ],
    tide: {
     cycle: 19,
     highRatio: 0.5,
     warnRatio: 0.16,
     lowRatio: 0.22,
     riseRatio: 0.12,
     phaseOffset: 2
    }
   },
   testScript: {
    actions: [
     { type: 'click', x: 200, y: 190, afterMs: 1200 },
     { type: 'click', x: 430, y: 185, afterMs: 1350 },
     { type: 'click', x: 755, y: 200, afterMs: 1650 },
     { type: 'click', x: 1085, y: 250, afterMs: 1700 },
     { type: 'click', x: 960, y: 375, afterMs: 1300 },
     { type: 'click', x: 785, y: 535, afterMs: 1400 },
     { type: 'click', x: 1085, y: 250, afterMs: 1900 },
     { type: 'click', x: 520, y: 545, afterMs: 2050 },
     { type: 'click', x: 240, y: 540, afterMs: 1650 },
     { type: 'click', x: 1085, y: 250, afterMs: 2700 },
     { type: 'waitUntilWin', timeoutMs: 25000 }
    ]
   }
  },
  {
   code: 'G00_L14',
   num: 14,
   stage: 3,
   isSafeIntro: false,
   origin: 'new',
   title: 'Cảng Gió Chướng',
   goal: 'Điều phối tàu 14 chỗ ghép 3 cặp (6+8, 5+9, 4+10) về 2 bến theo nhịp triều',
   hint: 'Bến Cao mở mọi lúc • Bến Cạn chỉ đón khi triều cao • Canh 2 dãy đá khi triều rút',
   skillTag: 'G00_SKILL_CAP14_2DOCK_TIDE',
   skillLabel: 'Ghép 14 chỗ (6+8, 5+9, 4+10) kết hợp 2 bến và thủy triều',
   novelty: 'Mở rộng cơ chế 2 bến (any & high) với tàu lớn 14 chỗ và 3 xoáy nước',
   winRule: 'Đưa toàn bộ 42 rái cá về 2 bến an toàn trước khi hết 3 tim',
   bonusRule: 'Đạt 3 sao khi hoàn thành đúng 3 chuyến tối thiểu và giữ đủ 3 tim',
   seed: 1014,
   signature: 'G00_SIG_14_CAP14_2DOCK_SHOALS2',
   config: {
    cap: 14,
    hp: 3,
    boatStart: [150, 360],
    docks: [
     { id: 'D1', x: 1090, y: 215, name: 'BẾN CAO', tideRule: 'any' },
     { id: 'D2', x: 1085, y: 530, name: 'BẾN CẠN', tideRule: 'high' }
    ],
    rafts: [
     [205, 195, 6],
     [455, 190, 8],
     [230, 540, 5],
     [535, 545, 9],
     [775, 290, 4],
     [945, 355, 10]
    ],
    holes: [
     [405, 355, 42, 42],
     [705, 420, 45, 45],
     [820, 175, 38, 38]
    ],
    currents: [
     { x: 220, y: 135, w: 300, h: 110, vx: 82, vy: 0, label: 'Luồng Bắc' },
     { x: 260, y: 485, w: 540, h: 105, vx: 85, vy: 0, label: 'Luồng Nam' }
    ],
    shoals: [
     { x: 560, y: 120, w: 85, h: 190, blockAt: 'low', name: 'Đá ngầm Bắc' },
     { x: 865, y: 415, w: 100, h: 85, blockAt: 'low', name: 'Đá ngầm Nam' }
    ],
    pearls: [
     [520, 345],
     [915, 270]
    ],
    tide: {
     cycle: 18,
     highRatio: 0.5,
     warnRatio: 0.16,
     lowRatio: 0.22,
     riseRatio: 0.12,
     phaseOffset: 0
    }
   },
   testScript: {
    actions: [
     { type: 'click', x: 205, y: 195, afterMs: 1250 },
     { type: 'click', x: 455, y: 190, afterMs: 1450 },
     { type: 'click', x: 1090, y: 215, afterMs: 2200 },
     { type: 'click', x: 945, y: 355, afterMs: 1350 },
     { type: 'click', x: 775, y: 290, afterMs: 1650 },
     { type: 'click', x: 1090, y: 215, afterMs: 1800 },
     { type: 'click', x: 535, y: 545, afterMs: 2200 },
     { type: 'click', x: 230, y: 540, afterMs: 1700 },
     { type: 'click', x: 1090, y: 215, afterMs: 2600 },
     { type: 'waitUntilWin', timeoutMs: 25000 }
    ]
   }
  },
  {
   code: 'G00_L16',
   num: 16,
   stage: 4,
   isSafeIntro: true,
   origin: 'new',
   title: 'Đảo San Hô Kép',
   goal: 'Chở 33 rái cá bằng tàu 11 chỗ (4+7, 3+8, 2+9) qua 2 bãi đá triều lệch pha',
   hint: 'Mở đầu Chặng 4: một rặng đá nổi khi triều thấp, bãi san hô nổi khi triều cao!',
   skillTag: 'G00_SKILL_S4_ALT_SHOAL_11',
   skillLabel: 'Thích ứng 2 bãi đá đóng luân phiên (low & high) trên tàu 11 chỗ',
   novelty: 'Mở đầu Chặng 4: đá ngầm đóng luân phiên theo cả triều cao lẫn triều thấp',
   winRule: 'Đưa toàn bộ 33 rái cá về 2 bến an toàn trước khi hết 3 tim',
   bonusRule: 'Đạt 3 sao khi hoàn thành đúng 3 chuyến tối thiểu và giữ đủ 3 tim',
   seed: 1016,
   signature: 'G00_SIG_16_CAP11_ALT_SHOALS',
   config: {
    cap: 11,
    hp: 3,
    boatStart: [150, 360],
    docks: [
     { id: 'D1', x: 1090, y: 210, name: 'BẾN BẮC', tideRule: 'any' },
     { id: 'D2', x: 1085, y: 535, name: 'BẾN SAN HÔ', tideRule: 'high' }
    ],
    rafts: [
     [205, 195, 4],
     [455, 190, 7],
     [230, 540, 3],
     [535, 545, 8],
     [775, 290, 2],
     [950, 355, 9]
    ],
    holes: [
     [405, 355, 44, 42],
     [705, 420, 46, 44],
     [820, 175, 40, 38]
    ],
    currents: [
     { x: 220, y: 135, w: 310, h: 110, vx: 85, vy: 8, label: 'Luồng Bắc' },
     { x: 260, y: 480, w: 540, h: 105, vx: 88, vy: -8, label: 'Luồng Nam' }
    ],
    shoals: [
     { x: 560, y: 120, w: 85, h: 185, blockAt: 'low', name: 'Rặng đá Bắc' },
     { x: 865, y: 415, w: 100, h: 85, blockAt: 'high', name: 'San hô Nam' }
    ],
    pearls: [
     [520, 345],
     [915, 270]
    ],
    tide: {
     cycle: 18,
     highRatio: 0.48,
     warnRatio: 0.16,
     lowRatio: 0.24,
     riseRatio: 0.12,
     phaseOffset: 0
    }
   },
   testScript: {
    actions: [
     { type: 'click', x: 205, y: 195, afterMs: 1250 },
     { type: 'click', x: 455, y: 190, afterMs: 1450 },
     { type: 'click', x: 1090, y: 210, afterMs: 2200 },
     { type: 'click', x: 950, y: 355, afterMs: 1350 },
     { type: 'click', x: 775, y: 290, afterMs: 1650 },
     { type: 'click', x: 1090, y: 210, afterMs: 1800 },
     { type: 'click', x: 535, y: 545, afterMs: 2200 },
     { type: 'click', x: 230, y: 540, afterMs: 1700 },
     { type: 'click', x: 1090, y: 210, afterMs: 2600 },
     { type: 'waitUntilWin', timeoutMs: 25000 }
    ]
   }
  },
  {
   code: 'G00_L17',
   num: 17,
   stage: 4,
   isSafeIntro: false,
   origin: 'new',
   title: 'Vùng Xoáy Hải Lưu',
   goal: 'Cứu trọn 8 bè (48 rái cá) trong 4 chuyến tròn 12 qua hải lưu xoáy mạnh',
   hint: 'Ghép 5+7, 4+8, 3+9, 6+6 đều tròn 12 • Chú ý luồng đẩy chéo và 3 xoáy nước',
   skillTag: 'G00_SKILL_CAP12_R8_4TRIPS',
   skillLabel: 'Tổ hợp 8 bè thành 4 chuyến tròn 12 qua 2 hải lưu và 2 rặng đá',
   novelty: '8 bè rái cá với 4 cặp tròn 12 liên hoàn trong không gian 2 bến và 2 hải lưu',
   winRule: 'Đưa toàn bộ 48 rái cá về 2 bến an toàn trước khi hết 3 tim',
   bonusRule: 'Đạt 3 sao khi hoàn thành đúng 4 chuyến tối thiểu và giữ đủ 3 tim',
   seed: 1017,
   signature: 'G00_SIG_17_CAP12_R8_4TRIPS',
   config: {
    cap: 12,
    hp: 3,
    boatStart: [150, 360],
    docks: [
     { id: 'D1', x: 1090, y: 205, name: 'BẾN ĐÔNG', tideRule: 'any' },
     { id: 'D2', x: 1085, y: 540, name: 'BẾN NAM', tideRule: 'high' }
    ],
    rafts: [
     [195, 190, 5],
     [435, 185, 7],
     [225, 540, 4],
     [515, 545, 8],
     [755, 290, 3],
     [940, 355, 9],
     [310, 295, 6],
     [785, 535, 6]
    ],
    holes: [
     [420, 375, 45, 45],
     [695, 415, 48, 45],
     [820, 175, 40, 38]
    ],
    currents: [
     { x: 220, y: 135, w: 320, h: 110, vx: 88, vy: 10, label: 'Hải lưu Bắc' },
     { x: 260, y: 475, w: 560, h: 110, vx: 90, vy: -10, label: 'Hải lưu Nam' }
    ],
    shoals: [
     { x: 560, y: 120, w: 85, h: 185, blockAt: 'low', name: 'Đá ngầm Bắc' },
     { x: 865, y: 410, w: 105, h: 90, blockAt: 'low', name: 'Bãi cạn Nam' }
    ],
    pearls: [
     [520, 345],
     [915, 270]
    ],
    tide: {
     cycle: 18,
     highRatio: 0.48,
     warnRatio: 0.16,
     lowRatio: 0.24,
     riseRatio: 0.12,
     phaseOffset: 0
    }
   },
   testScript: {
    actions: [
     { type: 'click', x: 195, y: 190, afterMs: 1150 },
     { type: 'click', x: 435, y: 185, afterMs: 1350 },
     { type: 'click', x: 1090, y: 205, afterMs: 2150 },
     { type: 'click', x: 940, y: 355, afterMs: 1300 },
     { type: 'click', x: 755, y: 290, afterMs: 1500 },
     { type: 'click', x: 1090, y: 205, afterMs: 1650 },
     { type: 'click', x: 785, y: 535, afterMs: 1800 },
     { type: 'click', x: 310, y: 295, afterMs: 2150 },
     { type: 'click', x: 1090, y: 205, afterMs: 2400 },
     { type: 'click', x: 515, y: 545, afterMs: 2150 },
     { type: 'click', x: 225, y: 540, afterMs: 1650 },
     { type: 'click', x: 1090, y: 205, afterMs: 2700 },
     { type: 'waitUntilWin', timeoutMs: 28000 }
    ]
   }
  },
  {
   code: 'G00_L18',
   num: 18,
   stage: 4,
   isSafeIntro: false,
   origin: 'new',
   title: 'Kênh Đào Thủy Triều',
   goal: 'Phân nhóm 7 bè (4+5+6, 7+8, 3+12) tròn 15 chỗ qua 2 bến và triều đảo pha',
   hint: 'Tàu 15 chỗ: gom cụm 4+5+6, cặp 7+8 và cặp 3+12 • Cẩn thận đá nổi khi triều lên',
   skillTag: 'G00_SKILL_CAP15_R7_TIDE_MIX',
   skillLabel: 'Ghép 7 bè thành 3 chuyến tròn 15 vượt đá ngầm đóng luân phiên',
   novelty: 'Kết hợp nhóm 3 bè (4+5+6) cùng bè lớn 12 bạn trên tàu 15 chỗ giữa triều đảo pha',
   winRule: 'Đưa toàn bộ 45 rái cá về 2 bến an toàn trước khi hết 3 tim',
   bonusRule: 'Đạt 3 sao khi hoàn thành đúng 3 chuyến tối thiểu và giữ đủ 3 tim',
   seed: 1018,
   signature: 'G00_SIG_18_CAP15_R7_ALTSHOAL',
   config: {
    cap: 15,
    hp: 3,
    boatStart: [150, 360],
    docks: [
     { id: 'D1', x: 1090, y: 205, name: 'CẢNG KÊNH ĐÀO', tideRule: 'any' },
     { id: 'D2', x: 1085, y: 535, name: 'BẾN HẠ LƯU', tideRule: 'high' }
    ],
    rafts: [
     [195, 190, 4],
     [430, 185, 5],
     [755, 200, 6],
     [235, 540, 7],
     [535, 545, 8],
     [775, 315, 3],
     [950, 360, 12]
    ],
    holes: [
     [405, 355, 45, 45],
     [700, 425, 48, 45],
     [820, 175, 40, 38]
    ],
    currents: [
     { x: 220, y: 135, w: 320, h: 110, vx: 90, vy: 10, label: 'Kênh Bắc' },
     { x: 260, y: 475, w: 560, h: 110, vx: -85, vy: -8, label: 'Kênh Nam' }
    ],
    shoals: [
     { x: 560, y: 120, w: 85, h: 185, blockAt: 'low', name: 'Đá ngầm Bắc' },
     { x: 865, y: 410, w: 105, h: 90, blockAt: 'high', name: 'Bãi nổi Nam' }
    ],
    pearls: [
     [520, 345],
     [915, 270]
    ],
    tide: {
     cycle: 18,
     highRatio: 0.48,
     warnRatio: 0.16,
     lowRatio: 0.24,
     riseRatio: 0.12,
     phaseOffset: 4
    }
   },
   testScript: {
    actions: [
     { type: 'click', x: 195, y: 190, afterMs: 1200 },
     { type: 'click', x: 430, y: 185, afterMs: 1350 },
     { type: 'click', x: 755, y: 200, afterMs: 1650 },
     { type: 'click', x: 1090, y: 205, afterMs: 1650 },
     { type: 'click', x: 950, y: 360, afterMs: 1300 },
     { type: 'click', x: 775, y: 315, afterMs: 1500 },
     { type: 'click', x: 1090, y: 205, afterMs: 1700 },
     { type: 'click', x: 535, y: 545, afterMs: 2150 },
     { type: 'click', x: 235, y: 540, afterMs: 1750 },
     { type: 'click', x: 1090, y: 205, afterMs: 2700 },
     { type: 'waitUntilWin', timeoutMs: 26000 }
    ]
   }
  },
  {
   code: 'G00_L19',
   num: 19,
   stage: 4,
   isSafeIntro: false,
   origin: 'new',
   title: 'Cửa Vịnh Bão Tố',
   goal: 'Vận hành đại tàu 16 chỗ cứu 48 rái cá (7+9, 5+11, 4+6+6) qua vùng bão xoáy',
   hint: 'Ghép 7+9=16, 5+11=16, 4+6+6=16 • Chỉ 1 Ngọc khiên duy nhất, tận dụng Lướt đúng lúc!',
   skillTag: 'G00_SKILL_CAP16_R7_STORM',
   skillLabel: 'Tổ hợp 16 chỗ (7+9, 5+11, 4+6+6) vượt bão xoáy với tài nguyên khiên hạn chế',
   novelty: 'Thử thách tiền chung kết: sức chứa 16 chỗ, 2 dòng chảy mạnh và chỉ 1 Ngọc khiên',
   winRule: 'Đưa toàn bộ 48 rái cá về 2 bến an toàn trước khi hết 3 tim',
   bonusRule: 'Đạt 3 sao khi hoàn thành đúng 3 chuyến tối thiểu và giữ đủ 3 tim',
   seed: 1019,
   signature: 'G00_SIG_19_CAP16_R7_STORM',
   config: {
    cap: 16,
    hp: 3,
    boatStart: [150, 360],
    docks: [
     { id: 'D1', x: 1090, y: 200, name: 'CẢNG BÌNH MINH', tideRule: 'any' },
     { id: 'D2', x: 1085, y: 540, name: 'BẾN TRÁNH BÃO', tideRule: 'high' }
    ],
    rafts: [
     [200, 190, 7],
     [450, 185, 9],
     [230, 540, 5],
     [530, 545, 11],
     [755, 295, 4],
     [945, 355, 6],
     [785, 535, 6]
    ],
    holes: [
     [410, 355, 48, 45],
     [700, 415, 48, 46],
     [820, 175, 42, 40]
    ],
    currents: [
     { x: 220, y: 135, w: 320, h: 115, vx: 92, vy: 14, label: 'Dòng Bão Bắc' },
     { x: 260, y: 475, w: 560, h: 110, vx: 94, vy: -12, label: 'Dòng Bão Nam' }
    ],
    shoals: [
     { x: 560, y: 120, w: 88, h: 190, blockAt: 'low', name: 'Đá ngầm Bắc' },
     { x: 865, y: 410, w: 110, h: 95, blockAt: 'low', name: 'Bãi cạn Nam' }
    ],
    pearls: [
     [525, 345]
    ],
    tide: {
     cycle: 17,
     highRatio: 0.47,
     warnRatio: 0.17,
     lowRatio: 0.24,
     riseRatio: 0.12,
     phaseOffset: 0
    }
   },
   testScript: {
    actions: [
     { type: 'click', x: 200, y: 190, afterMs: 1200 },
     { type: 'click', x: 450, y: 185, afterMs: 1400 },
     { type: 'click', x: 1090, y: 200, afterMs: 2150 },
     { type: 'click', x: 945, y: 355, afterMs: 1350 },
     { type: 'click', x: 785, y: 535, afterMs: 1450 },
     { type: 'click', x: 755, y: 295, afterMs: 1650 },
     { type: 'click', x: 1090, y: 200, afterMs: 1800 },
     { type: 'click', x: 530, y: 545, afterMs: 2150 },
     { type: 'click', x: 230, y: 540, afterMs: 1700 },
     { type: 'click', x: 1090, y: 200, afterMs: 2700 },
     { type: 'waitUntilWin', timeoutMs: 26000 }
    ]
   }
  }
 ];

 // =========================================================================
 // ĐẢO 05 — HẠT GIỐNG BAY: 17 màn còn thiếu (2..9, 11..19)
 // =========================================================================
 const EXTRA_05 = [
  {
   code: 'G05_L02',
   num: 2,
   stage: 1,
   isSafeIntro: false,
   origin: 'new',
   title: 'Nhịp Gieo Đều Tay',
   goal: 'Gieo hạt trúng 3 chậu xếp bậc tăng dần khi trời êm gió',
   hint: '↑ ↓ chỉnh góc bắn • Giữ nút Gieo hạt đúng lúc thanh lực đạt mức phù hợp',
   skillTag: 'G05_SKILL_STEPPED_FLAT_NO_WIND',
   skillLabel: 'Điều chỉnh lực phóng tương ứng khoảng cách gần – trung – xa',
   novelty: '3 chậu đặt cách đều ở 2 độ cao nhẹ, chưa có gió và chưa có mái che',
   winRule: 'Gieo trúng cả 3 chậu trong tối đa 9 hạt',
   bonusRule: 'Đạt 3 sao khi dùng tối đa 4 hạt',
   seed: 5002,
   signature: 'G05_SIG_02_3POTS_NEAR_FAR',
   config: {
    legacyPreview: false,
    initAngle: 45,
    initPower: 700,
    minAngle: 25,
    maxAngle: 65,
    angleStep: 5,
    minPower: 550,
    maxPower: 940,
    powerStep: 10,
    seeds: 9,
    bonusMaxShots: 4,
    challengeShots: 3,
    roofs: [],
    pots: [
     { x: 540, y: 485, hitRadius: 55, wind: 0 },
     { x: 745, y: 455, hitRadius: 55, wind: 0 },
     { x: 950, y: 485, hitRadius: 55, wind: 0 }
    ]
   }
  },
  {
   code: 'G05_L03',
   num: 3,
   stage: 1,
   isSafeIntro: false,
   origin: 'new',
   title: 'Luống Hoa Bậc Thang',
   goal: 'Gieo trúng 3 chậu đặt trên ba bậc thềm cao dần',
   hint: 'Chậu càng cao cần góc nâng lớn hơn • Quan sát vệt quỹ đạo trước',
   skillTag: 'G05_SKILL_ELEVATED_POTS',
   skillLabel: 'Điều chỉnh góc cao để hạt rơi từ trên xuống trúng miệng chậu nâng cao',
   novelty: '3 chậu đặt trên bậc thềm cao dần 470 -> 410 -> 355',
   winRule: 'Gieo trúng cả 3 chậu trong tối đa 9 hạt',
   bonusRule: 'Đạt 3 sao khi dùng tối đa 4 hạt',
   seed: 5003,
   signature: 'G05_SIG_03_3POTS_TERRACE',
   config: {
    legacyPreview: false,
    initAngle: 50,
    initPower: 740,
    minAngle: 25,
    maxAngle: 65,
    angleStep: 5,
    minPower: 550,
    maxPower: 940,
    powerStep: 10,
    seeds: 9,
    bonusMaxShots: 4,
    challengeShots: 3,
    roofs: [],
    pots: [
     { x: 560, y: 470, hitRadius: 55, wind: 0 },
     { x: 740, y: 410, hitRadius: 55, wind: 0 },
     { x: 910, y: 355, hitRadius: 55, wind: 0 }
    ]
   }
  },
  {
   code: 'G05_L04',
   num: 4,
   stage: 1,
   isSafeIntro: false,
   origin: 'new',
   title: 'Làn Gió Nhẹ Đầu Mùa',
   goal: 'Làm quen gió xuôi nhẹ (+35) và gió ngược nhẹ (-35) khi gieo 3 chậu',
   hint: 'Cờ gió bay sang phải là gió xuôi (giảm nhẹ lực) • Bay sang trái là gió ngược',
   skillTag: 'G05_SKILL_MILD_WIND_INTRO',
   skillLabel: 'Nhận biết hướng gió qua cờ gió và bù trừ lực phóng nhẹ',
   novelty: 'Xuất hiện gió cấp 1 (+35 / -35) trên sân thoáng không vật cản',
   winRule: 'Gieo trúng cả 3 chậu trong tối đa 9 hạt',
   bonusRule: 'Đạt 3 sao khi dùng tối đa 4 hạt',
   seed: 5004,
   signature: 'G05_SIG_04_3POTS_MILD_WIND',
   config: {
    legacyPreview: false,
    initAngle: 45,
    initPower: 750,
    minAngle: 25,
    maxAngle: 65,
    angleStep: 5,
    minPower: 550,
    maxPower: 940,
    powerStep: 10,
    seeds: 9,
    bonusMaxShots: 4,
    challengeShots: 3,
    roofs: [],
    pots: [
     { x: 600, y: 485, hitRadius: 55, wind: 35 },
     { x: 800, y: 435, hitRadius: 55, wind: -35 },
     { x: 960, y: 485, hitRadius: 55, wind: 40 }
    ]
   }
  },
  {
   code: 'G05_L05',
   num: 5,
   stage: 1,
   isSafeIntro: false,
   origin: 'new',
   title: 'Vườn Cải Xanh Mát',
   goal: 'Vượt tán lá nhỏ và gió đổi chiều để gieo đủ 3 luống cải',
   hint: 'Nâng góc bắn cao hơn 45° để vượt qua mái che gỗ ở giữa sân',
   skillTag: 'G05_SKILL_FIRST_ROOF_ARC',
   skillLabel: 'Chọn góc cầu vồng vượt tán che gỗ đầu tiên ở Chặng 1',
   novelty: 'Tổng kết Chặng 1: 1 tán che gỗ nhẹ kèm gió xuôi/ngược vừa phải',
   winRule: 'Gieo trúng cả 3 chậu trong tối đa 9 hạt',
   bonusRule: 'Đạt 3 sao khi dùng tối đa 4 hạt',
   seed: 5005,
   signature: 'G05_SIG_05_3POTS_1ROOF_WIND',
   config: {
    legacyPreview: false,
    initAngle: 50,
    initPower: 760,
    minAngle: 25,
    maxAngle: 70,
    angleStep: 5,
    minPower: 550,
    maxPower: 940,
    powerStep: 10,
    seeds: 9,
    bonusMaxShots: 4,
    challengeShots: 3,
    roofs: [
     { x: 560, y: 320, w: 110, h: 20, kind: 'wood' }
    ],
    pots: [
     { x: 510, y: 485, hitRadius: 55, wind: 45 },
     { x: 790, y: 430, hitRadius: 55, wind: 0 },
     { x: 940, y: 485, hitRadius: 55, wind: -45 }
    ]
   }
  },
  {
   code: 'G05_L06',
   num: 6,
   stage: 2,
   isSafeIntro: true,
   origin: 'new',
   title: 'Mái Che Vườn Nắng',
   goal: 'Phóng đường cầu vồng cao qua giàn gỗ đón gió xuôi ở Chặng 2',
   hint: 'Mở đầu Chặng 2: giữ góc 55°–65° để bóng bay vồng qua giàn mái gỗ',
   skillTag: 'G05_SKILL_S2_HIGH_ARC_ROOF',
   skillLabel: 'Phối hợp góc cao vượt mái gỗ và gió xuôi cấp 2',
   novelty: 'Mở đầu Chặng 2: mái gỗ tầm trung chắn trước hai chậu phía sau',
   winRule: 'Gieo trúng cả 3 chậu trong tối đa 10 hạt',
   bonusRule: 'Đạt 3 sao khi dùng tối đa 5 hạt',
   seed: 5006,
   signature: 'G05_SIG_06_SAFE_ROOF_ARC',
   config: {
    legacyPreview: false,
    initAngle: 55,
    initPower: 760,
    minAngle: 20,
    maxAngle: 70,
    angleStep: 5,
    minPower: 550,
    maxPower: 940,
    powerStep: 10,
    seeds: 10,
    bonusMaxShots: 5,
    challengeShots: 4,
    roofs: [
     { x: 580, y: 295, w: 120, h: 22, kind: 'wood' }
    ],
    pots: [
     { x: 520, y: 450, hitRadius: 55, wind: 60 },
     { x: 770, y: 470, hitRadius: 55, wind: 75 },
     { x: 960, y: 420, hitRadius: 55, wind: 55 }
    ]
   }
  },
  {
   code: 'G05_L07',
   num: 7,
   stage: 2,
   isSafeIntro: false,
   origin: 'new',
   title: 'Gió Ngược Triền Đồi',
   goal: 'Bù lực mạnh hơn khi gặp gió ngược cấp 2 (-65 đến -85)',
   hint: 'Gió thổi ngược ← sẽ hãm hạt lại • Hãy hạ góc vừa 40°–50° hoặc tăng lực',
   skillTag: 'G05_SKILL_HEADWIND_COMP',
   skillLabel: 'Tính toán bù trừ gió ngược cấp 2 cho 3 chậu trên triền dốc',
   novelty: 'Cả 3 chậu đều có gió ngược tăng dần theo khoảng cách',
   winRule: 'Gieo trúng cả 3 chậu trong tối đa 10 hạt',
   bonusRule: 'Đạt 3 sao khi dùng tối đa 5 hạt',
   seed: 5007,
   signature: 'G05_SIG_07_3POTS_HEADWIND',
   config: {
    legacyPreview: false,
    initAngle: 45,
    initPower: 780,
    minAngle: 20,
    maxAngle: 70,
    angleStep: 5,
    minPower: 550,
    maxPower: 940,
    powerStep: 10,
    seeds: 10,
    bonusMaxShots: 5,
    challengeShots: 4,
    roofs: [
     { x: 470, y: 310, w: 105, h: 20, kind: 'wood' }
    ],
    pots: [
     { x: 590, y: 465, hitRadius: 55, wind: -65 },
     { x: 760, y: 410, hitRadius: 55, wind: -75 },
     { x: 890, y: 475, hitRadius: 55, wind: -85 }
    ]
   }
  },
  {
   code: 'G05_L08',
   num: 8,
   stage: 2,
   isSafeIntro: false,
   origin: 'new',
   title: 'Hai Nhịp Vượt Tán',
   goal: 'Luồn góc thấp dưới giàn hoặc vồng cao qua giàn đá để gieo 3 chậu',
   hint: 'Chậu gần có thể bắn thấp dưới tán • Chậu xa bay vồng qua trên tán',
   skillTag: 'G05_SKILL_LOW_HIGH_SPLIT',
   skillLabel: 'Phân biệt đường đạn thấp luồn gầm và đường đạn cao vượt mái',
   novelty: 'Mái đá cao vừa cho phép chọn tuyến bay thấp hoặc bay vồng tùy vị trí chậu',
   winRule: 'Gieo trúng cả 3 chậu trong tối đa 10 hạt',
   bonusRule: 'Đạt 3 sao khi dùng tối đa 5 hạt',
   seed: 5008,
   signature: 'G05_SIG_08_UNDER_OVER_ROOF',
   config: {
    legacyPreview: false,
    initAngle: 35,
    initPower: 740,
    minAngle: 20,
    maxAngle: 70,
    angleStep: 5,
    minPower: 550,
    maxPower: 940,
    powerStep: 10,
    seeds: 10,
    bonusMaxShots: 5,
    challengeShots: 4,
    roofs: [
     { x: 540, y: 265, w: 130, h: 22, kind: 'stone' }
    ],
    pots: [
     { x: 640, y: 485, hitRadius: 55, wind: 40 },
     { x: 810, y: 380, hitRadius: 55, wind: -55 },
     { x: 990, y: 475, hitRadius: 55, wind: 75 }
    ]
   }
  },
  {
   code: 'G05_L09',
   num: 9,
   stage: 2,
   isSafeIntro: false,
   origin: 'new',
   title: 'Thung Lũng Bốn Chậu',
   goal: 'Lần đầu gieo 4 chậu với hướng gió luân phiên xuôi – ngược',
   hint: 'Mỗi chậu có cờ gió riêng • Chú ý cờ đổi hướng ngay khi chuyển chậu!',
   skillTag: 'G05_SKILL_4POTS_ALTERNATING_WIND',
   skillLabel: 'Thích ứng 4 chậu liên tiếp với gió đổi chiều xen kẽ',
   novelty: 'Mở rộng lên 4 chậu từ màn 9 cùng mái gỗ chắn giữa thung lũng',
   winRule: 'Gieo trúng cả 4 chậu trong tối đa 11 hạt',
   bonusRule: 'Đạt 3 sao khi dùng tối đa 6 hạt',
   seed: 5009,
   signature: 'G05_SIG_09_4POTS_ALT_WIND',
   config: {
    legacyPreview: false,
    initAngle: 45,
    initPower: 760,
    minAngle: 20,
    maxAngle: 70,
    angleStep: 5,
    minPower: 550,
    maxPower: 940,
    powerStep: 10,
    seeds: 11,
    bonusMaxShots: 6,
    challengeShots: 5,
    roofs: [
     { x: 600, y: 280, w: 120, h: 22, kind: 'wood' }
    ],
    pots: [
     { x: 500, y: 475, hitRadius: 55, wind: 60 },
     { x: 690, y: 425, hitRadius: 55, wind: -60 },
     { x: 840, y: 370, hitRadius: 55, wind: 80 },
     { x: 960, y: 480, hitRadius: 55, wind: -70 }
    ]
   }
  },
  {
   code: 'G05_L11',
   num: 11,
   stage: 3,
   isSafeIntro: true,
   origin: 'new',
   title: 'Chậu Trượt Đường Ray',
   goal: 'Làm quen chậu di chuyển ngang trên ray gỗ ở Chặng 3',
   hint: 'Mở đầu Chặng 3: canh nhịp khi chậu trượt tới điểm giữa quỹ đạo rồi thả hạt!',
   skillTag: 'G05_SKILL_S3_MOVING_X_INTRO',
   skillLabel: 'Đón pha chậu di chuyển ngang theo chu kỳ đều',
   novelty: 'Mở đầu Chặng 3: xuất hiện chậu di chuyển ngang trên ray đỡ',
   winRule: 'Gieo trúng cả 3 chậu trong tối đa 10 hạt',
   bonusRule: 'Đạt 3 sao khi dùng tối đa 5 hạt',
   seed: 5011,
   signature: 'G05_SIG_11_SAFE_MOVING_X',
   config: {
    legacyPreview: false,
    initAngle: 45,
    initPower: 750,
    minAngle: 20,
    maxAngle: 70,
    angleStep: 5,
    minPower: 550,
    maxPower: 940,
    powerStep: 10,
    seeds: 10,
    bonusMaxShots: 5,
    challengeShots: 4,
    roofs: [
     { x: 570, y: 275, w: 115, h: 22, kind: 'wood' }
    ],
    pots: [
     { x: 540, y: 455, hitRadius: 56, wind: 50 },
     { x: 770, y: 465, hitRadius: 58, wind: 0, moveAxis: 'x', moveAmp: 40, moveSpeed: 0.9, phase: 0.0 },
     { x: 940, y: 420, hitRadius: 56, wind: -65 }
    ]
   }
  },
  {
   code: 'G05_L12',
   num: 12,
   stage: 3,
   isSafeIntro: false,
   origin: 'new',
   title: 'Thang Nâng Hạt Nắng',
   goal: 'Canh nhịp chậu nâng hạ theo chiều dọc khi có gió xuôi cấp 2',
   hint: 'Chậu nâng lên hạ xuống • Bắn nhắm vào khoảng giữa hành trình để dễ trúng nhất',
   skillTag: 'G05_SKILL_MOVING_Y_WIND',
   skillLabel: 'Đón pha chậu di chuyển dọc kết hợp gió xuôi và mái che',
   novelty: 'Giới thiệu chậu nâng hạ trục dọc (moveAxis: y) trên trụ đỡ cơ khí',
   winRule: 'Gieo trúng cả 3 chậu trong tối đa 10 hạt',
   bonusRule: 'Đạt 3 sao khi dùng tối đa 5 hạt',
   seed: 5012,
   signature: 'G05_SIG_12_MOVING_Y_POT',
   config: {
    legacyPreview: false,
    initAngle: 50,
    initPower: 760,
    minAngle: 20,
    maxAngle: 70,
    angleStep: 5,
    minPower: 550,
    maxPower: 940,
    powerStep: 10,
    seeds: 10,
    bonusMaxShots: 5,
    challengeShots: 4,
    roofs: [
     { x: 510, y: 265, w: 115, h: 22, kind: 'stone' }
    ],
    pots: [
     { x: 580, y: 470, hitRadius: 56, wind: 75 },
     { x: 765, y: 385, hitRadius: 58, wind: 60, moveAxis: 'y', moveAmp: 35, moveSpeed: 0.95, phase: 0.3 },
     { x: 965, y: 455, hitRadius: 56, wind: -55 }
    ]
   }
  },
  {
   code: 'G05_L13',
   num: 13,
   stage: 3,
   isSafeIntro: false,
   origin: 'new',
   title: 'Song Mái Che Vườn',
   goal: 'Vượt qua 2 mái che tầng cao thấp để gieo hạt vào 4 chậu hoa',
   hint: 'Hai mái che đặt so le • Chọn góc cao cho chậu giữa và góc vừa cho chậu xa',
   skillTag: 'G05_SKILL_DUAL_ROOF_SLALOM',
   skillLabel: 'Điều hướng quỹ đạo qua khe hở giữa 2 mái che gỗ và đá',
   novelty: '2 mái che đặt lệch độ cao đòi hỏi thay đổi góc bắn linh hoạt giữa các chậu',
   winRule: 'Gieo trúng cả 4 chậu trong tối đa 11 hạt',
   bonusRule: 'Đạt 3 sao khi dùng tối đa 6 hạt',
   seed: 5013,
   signature: 'G05_SIG_13_DUAL_ROOF_4POTS',
   config: {
    legacyPreview: false,
    initAngle: 50,
    initPower: 770,
    minAngle: 20,
    maxAngle: 75,
    angleStep: 5,
    minPower: 550,
    maxPower: 940,
    powerStep: 10,
    seeds: 11,
    bonusMaxShots: 6,
    challengeShots: 5,
    roofs: [
     { x: 435, y: 335, w: 105, h: 22, kind: 'wood' },
     { x: 735, y: 245, w: 115, h: 22, kind: 'stone' }
    ],
    pots: [
     { x: 565, y: 470, hitRadius: 56, wind: 70 },
     { x: 690, y: 375, hitRadius: 56, wind: -60 },
     { x: 865, y: 465, hitRadius: 56, wind: 85 },
     { x: 995, y: 400, hitRadius: 58, wind: -50, moveAxis: 'x', moveAmp: 35, moveSpeed: 0.9, phase: 0.0 }
    ]
   }
  },
  {
   code: 'G05_L14',
   num: 14,
   stage: 3,
   isSafeIntro: false,
   origin: 'new',
   title: 'Cơn Gió Chập Chờn',
   goal: 'Canh nhịp gió dao động mạnh nhẹ theo thời gian khi gieo 4 chậu',
   hint: 'Nhìn vệt gió trên trời và lá cờ thay đổi nhanh chậm để chọn thời điểm thả hạt!',
   skillTag: 'G05_SKILL_OSCILLATING_WIND',
   skillLabel: 'Quan sát biến thiên gió theo chu kỳ (windAmp) và đón chậu di chuyển',
   novelty: 'Xuất hiện gió dao động (windAmp) kết hợp 1 chậu di chuyển ngang và 1 di chuyển dọc',
   winRule: 'Gieo trúng cả 4 chậu trong tối đa 11 hạt',
   bonusRule: 'Đạt 3 sao khi dùng tối đa 6 hạt',
   seed: 5014,
   signature: 'G05_SIG_14_OSC_WIND_4POTS',
   config: {
    legacyPreview: false,
    initAngle: 45,
    initPower: 760,
    minAngle: 20,
    maxAngle: 75,
    angleStep: 5,
    minPower: 550,
    maxPower: 940,
    powerStep: 10,
    seeds: 11,
    bonusMaxShots: 6,
    challengeShots: 5,
    roofs: [
     { x: 560, y: 270, w: 120, h: 22, kind: 'wood' }
    ],
    pots: [
     { x: 525, y: 450, hitRadius: 56, wind: 85, windAmp: 20, windSpeed: 1.1, windPhase: 0 },
     { x: 720, y: 390, hitRadius: 58, wind: -70, moveAxis: 'y', moveAmp: 32, moveSpeed: 0.95, phase: 0.2 },
     { x: 880, y: 470, hitRadius: 56, wind: 95, windAmp: 25, windSpeed: 1.0, windPhase: 1.2 },
     { x: 960, y: 375, hitRadius: 58, wind: -60, moveAxis: 'x', moveAmp: 38, moveSpeed: 0.95, phase: 0.6 }
    ]
   }
  },
  {
   code: 'G05_L15',
   num: 15,
   stage: 3,
   isSafeIntro: false,
   origin: 'new',
   title: 'Vườn Treo Gió Mạnh',
   goal: 'Vượt hai mái đá bảo vệ chậu để gieo đủ 4 luống hoa Chặng 3',
   hint: 'Tổng kết Chặng 3: gió mạnh tới ±105 • Cẩn thận chậu di chuyển nhanh hơn',
   skillTag: 'G05_SKILL_S3_CAPSTONE',
   skillLabel: 'Tổng hợp mái che kép, gió mạnh cấp 3 và hai chậu di động trục X/Y',
   novelty: 'Tổng kết Chặng 3: 4 chậu với 2 chậu động, gió cấp 3 và 2 mái chắn lệch tầng',
   winRule: 'Gieo trúng cả 4 chậu trong tối đa 11 hạt',
   bonusRule: 'Đạt 3 sao khi dùng tối đa 6 hạt',
   seed: 5015,
   signature: 'G05_SIG_15_S3_CAPSTONE',
   config: {
    legacyPreview: false,
    initAngle: 50,
    initPower: 770,
    minAngle: 20,
    maxAngle: 75,
    angleStep: 5,
    minPower: 550,
    maxPower: 940,
    powerStep: 10,
    seeds: 11,
    bonusMaxShots: 6,
    challengeShots: 5,
    roofs: [
     { x: 445, y: 345, w: 110, h: 22, kind: 'wood' },
     { x: 745, y: 245, w: 115, h: 22, kind: 'stone' }
    ],
    pots: [
     { x: 600, y: 455, hitRadius: 56, wind: 105 },
     { x: 675, y: 340, hitRadius: 58, wind: -80, moveAxis: 'y', moveAmp: 36, moveSpeed: 1.0, phase: 0.0 },
     { x: 895, y: 470, hitRadius: 56, wind: 100 },
     { x: 935, y: 370, hitRadius: 58, wind: -75, moveAxis: 'x', moveAmp: 40, moveSpeed: 1.0, phase: 0.5 }
    ]
   }
  },
  {
   code: 'G05_L16',
   num: 16,
   stage: 4,
   isSafeIntro: true,
   origin: 'new',
   title: 'Khúc Dạo Gió Đêm',
   goal: 'Làm quen tốc độ gió Chặng 4 trên 4 chậu kết hợp mái che đá',
   hint: 'Mở đầu Chặng 4: gió xuôi và ngược luân phiên ±110 • Đọc cờ gió trước mỗi phát bắn',
   skillTag: 'G05_SKILL_S4_WIND_MASTER_INTRO',
   skillLabel: 'Làm quen gió cấp 3–4 với chậu di động trên sân 2 mái che',
   novelty: 'Mở đầu Chặng 4: giữ chậu rộng thân thiện để bé quen nhịp gió lớn',
   winRule: 'Gieo trúng cả 4 chậu trong tối đa 12 hạt',
   bonusRule: 'Đạt 3 sao khi dùng tối đa 6 hạt',
   seed: 5016,
   signature: 'G05_SIG_16_SAFE_S4_INTRO',
   config: {
    legacyPreview: false,
    initAngle: 50,
    initPower: 770,
    minAngle: 20,
    maxAngle: 75,
    angleStep: 5,
    minPower: 550,
    maxPower: 940,
    powerStep: 10,
    seeds: 12,
    bonusMaxShots: 6,
    challengeShots: 5,
    roofs: [
     { x: 435, y: 350, w: 110, h: 22, kind: 'stone' },
     { x: 740, y: 245, w: 110, h: 22, kind: 'wood' }
    ],
    pots: [
     { x: 585, y: 445, hitRadius: 58, wind: 110 },
     { x: 670, y: 345, hitRadius: 58, wind: -85, moveAxis: 'y', moveAmp: 35, moveSpeed: 1.0, phase: 0.0 },
     { x: 920, y: 465, hitRadius: 58, wind: 110 },
     { x: 930, y: 375, hitRadius: 58, wind: -70, moveAxis: 'x', moveAmp: 42, moveSpeed: 0.95, phase: 0.4 }
    ]
   }
  },
  {
   code: 'G05_L17',
   num: 17,
   stage: 4,
   isSafeIntro: false,
   origin: 'new',
   title: 'Đài Hoa Hai Tầng',
   goal: 'Bắn luồn khe và bắn cầu vồng qua 2 mái đá để gieo đủ 4 chậu di động',
   hint: '3 chậu di chuyển liên tục! Đón điểm dừng ở hai đầu biên để tỉ lệ trúng cao nhất',
   skillTag: 'G05_SKILL_MULTI_MOVING_POTS',
   skillLabel: 'Đón pha 3 chậu di chuyển liên tiếp kết hợp gió đổi chiều',
   novelty: '3 trên 4 chậu chuyển động trên trục X và Y với 2 mái đá so le',
   winRule: 'Gieo trúng cả 4 chậu trong tối đa 12 hạt',
   bonusRule: 'Đạt 3 sao khi dùng tối đa 6 hạt',
   seed: 5017,
   signature: 'G05_SIG_17_3MOVING_DUAL_ROOF',
   config: {
    legacyPreview: false,
    initAngle: 50,
    initPower: 770,
    minAngle: 20,
    maxAngle: 75,
    angleStep: 5,
    minPower: 550,
    maxPower: 940,
    powerStep: 10,
    seeds: 12,
    bonusMaxShots: 6,
    challengeShots: 5,
    roofs: [
     { x: 430, y: 355, w: 115, h: 22, kind: 'stone' },
     { x: 745, y: 240, w: 110, h: 22, kind: 'stone' }
    ],
    pots: [
     { x: 615, y: 450, hitRadius: 56, wind: 115, moveAxis: 'x', moveAmp: 35, moveSpeed: 1.0, phase: 0.0 },
     { x: 660, y: 330, hitRadius: 56, wind: -85, moveAxis: 'y', moveAmp: 36, moveSpeed: 1.05, phase: 0.5 },
     { x: 935, y: 460, hitRadius: 56, wind: 120 },
     { x: 920, y: 365, hitRadius: 58, wind: -75, moveAxis: 'x', moveAmp: 42, moveSpeed: 1.0, phase: 0.2 }
    ]
   }
  },
  {
   code: 'G05_L18',
   num: 18,
   stage: 4,
   isSafeIntro: false,
   origin: 'new',
   title: 'Gió Lốc Thảo Nguyên',
   goal: 'Khắc phục gió cấp 4 (±125) thổi lệch quỹ đạo để gieo 4 chậu thảo nguyên',
   hint: 'Gió cấp 4 rất mạnh! Gió xuôi giảm mạnh lực; gió ngược cần bắn góc vừa lực lớn',
   skillTag: 'G05_SKILL_GALE_WIND_4',
   skillLabel: 'Làm chủ gió cấp 4 kết hợp biến thiên gió và 2 mái chắn',
   novelty: 'Gió mạnh tới ±125 kèm biên độ dao động trên bộ 4 chậu cao thấp',
   winRule: 'Gieo trúng cả 4 chậu trong tối đa 12 hạt',
   bonusRule: 'Đạt 3 sao khi dùng tối đa 6 hạt',
   seed: 5018,
   signature: 'G05_SIG_18_GALE_WIND_4POTS',
   config: {
    legacyPreview: false,
    initAngle: 50,
    initPower: 760,
    minAngle: 20,
    maxAngle: 75,
    angleStep: 5,
    minPower: 550,
    maxPower: 940,
    powerStep: 10,
    seeds: 12,
    bonusMaxShots: 6,
    challengeShots: 5,
    roofs: [
     { x: 430, y: 360, w: 115, h: 22, kind: 'wood' },
     { x: 750, y: 235, w: 110, h: 22, kind: 'stone' }
    ],
    pots: [
     { x: 635, y: 435, hitRadius: 56, wind: 125, windAmp: 20, windSpeed: 1.0, windPhase: 0 },
     { x: 655, y: 315, hitRadius: 56, wind: -90, moveAxis: 'y', moveAmp: 38, moveSpeed: 1.05, phase: 0.0 },
     { x: 945, y: 455, hitRadius: 56, wind: 125 },
     { x: 915, y: 365, hitRadius: 58, wind: -80, moveAxis: 'x', moveAmp: 42, moveSpeed: 1.0, phase: 0.4 }
    ]
   }
  },
  {
   code: 'G05_L19',
   num: 19,
   stage: 4,
   isSafeIntro: false,
   origin: 'new',
   title: 'Vườn Mây Hoàng Hôn',
   goal: 'Chinh phục 4 chậu di chuyển toàn phần trong gió hoàng hôn đổi chiều',
   hint: 'Tất cả 4 chậu đều chuyển động! Quan sát chu kỳ ray và đón điểm giữa mượt mà',
   skillTag: 'G05_SKILL_ALL_MOVING_4POTS',
   skillLabel: 'Gieo hạt chính xác vào cả 4 chậu di động qua 2 mái đá và gió đổi chiều',
   novelty: 'Màn áp chót: toàn bộ 4 chậu đều di chuyển theo phương X hoặc Y',
   winRule: 'Gieo trúng cả 4 chậu trong tối đa 12 hạt',
   bonusRule: 'Đạt 3 sao khi dùng tối đa 6 hạt',
   seed: 5019,
   signature: 'G05_SIG_19_ALL4_MOVING_PRE_FINAL',
   config: {
    legacyPreview: false,
    initAngle: 50,
    initPower: 760,
    minAngle: 20,
    maxAngle: 75,
    angleStep: 5,
    minPower: 550,
    maxPower: 940,
    powerStep: 10,
    seeds: 12,
    bonusMaxShots: 6,
    challengeShots: 5,
    roofs: [
     { x: 430, y: 365, w: 115, h: 22, kind: 'stone' },
     { x: 750, y: 235, w: 110, h: 22, kind: 'stone' }
    ],
    pots: [
     { x: 640, y: 430, hitRadius: 56, wind: 120, moveAxis: 'x', moveAmp: 36, moveSpeed: 1.0, phase: 0.0 },
     { x: 655, y: 310, hitRadius: 56, wind: -85, moveAxis: 'y', moveAmp: 38, moveSpeed: 1.05, phase: 0.3 },
     { x: 950, y: 450, hitRadius: 56, wind: 130, moveAxis: 'y', moveAmp: 28, moveSpeed: 0.95, phase: 0.8 },
     { x: 920, y: 360, hitRadius: 58, wind: -75, moveAxis: 'x', moveAmp: 44, moveSpeed: 1.0, phase: 0.4 }
    ]
   }
  }
 ];

 // =========================================================================
 // ĐẢO 09 — NGÂN HÀ PHÂN SỐ: 10 màn còn thiếu (4, 7, 9, 12, 13, 14, 16, 17, 18, 19)
 // =========================================================================
 const EXTRA_09 = [
  {
   code: 'G09_L04',
   num: 4,
   stage: 1,
   isSafeIntro: false,
   origin: 'new',
   title: 'Cánh Sao Đệm Nảy',
   goal: 'Điều chỉnh thanh đỡ đưa bóng phá hết 12 khối phân số quanh 2 đệm tròn',
   hint: 'Hứng mảnh 1/n tích đĩa 6/6 mở rộng thanh đỡ • Đệm nảy tròn bật bóng lên khoang trên',
   skillTag: 'G09_S1_WING_BUMPER_ARENA',
   skillLabel: 'Phối hợp góc nảy qua 2 đệm tròn đối xứng phá khối 1/2, 1/3, 1/4',
   novelty: 'Đội hình hai cánh mở rộng với 2 đệm nảy đặt chéo tạo nhiều góc bật tự nhiên',
   winRule: 'Phá sạch cả 12 khối phân số trước khi hết 4 bóng',
   bonusRule: 'Đạt 3 sao khi giữ được ít nhất 3 bóng còn lại',
   seed: 1904,
   signature: 'G09_SIG_04_WING_BUMPERS',
   config: {
    lives: 4,
    paddleW: 242,
    ballR: 16,
    ballSpeed: 900,
    launchDeg: 24,
    enableTilt: true,
    enableCombine: false,
    obstacles: [
     { type: 'bumper', x: 430, y: 368, r: 24 },
     { type: 'bumper', x: 850, y: 368, r: 24 }
    ],
    gates: [],
    blocks: [
     { x: 150, y: 126, h: 4, n: 4, bw: 114, bh: 52 },
     { x: 310, y: 126, h: 3, n: 3, bw: 114, bh: 52 },
     { x: 470, y: 126, h: 2, n: 2, bw: 114, bh: 52 },
     { x: 696, y: 126, h: 2, n: 2, bw: 114, bh: 52 },
     { x: 856, y: 126, h: 3, n: 3, bw: 114, bh: 52 },
     { x: 1016, y: 126, h: 4, n: 4, bw: 114, bh: 52 },
     { x: 225, y: 196, h: 3, n: 3, bw: 114, bh: 52 },
     { x: 583, y: 196, h: 4, n: 4, bw: 114, bh: 52 },
     { x: 941, y: 196, h: 3, n: 3, bw: 114, bh: 52 },
     { x: 380, y: 264, h: 2, n: 2, bw: 114, bh: 52 },
     { x: 583, y: 264, h: 2, n: 2, bw: 114, bh: 52 },
     { x: 786, y: 264, h: 2, n: 2, bw: 114, bh: 52 }
    ]
   }
  },
  {
   code: 'G09_L07',
   num: 7,
   stage: 2,
   isSafeIntro: false,
   origin: 'new',
   title: 'Nhịp Ghép Hai Cánh',
   goal: 'Phá đội hình bậc thang 12 khối và ghép mảnh 1/2, 1/3, 1/4 thành 1 đơn vị',
   hint: 'Hứng mảnh cùng mẫu số để nhận Bóng rộng hơn hoặc Phá lan 1/n!',
   skillTag: 'G09_S2_WING_COMBINE_STEP',
   skillLabel: 'Ưu tiên hứng mảnh cùng mẫu số giữa hai bức tường cánh thoáng',
   novelty: 'Hai tường ngắn hai bên chừa hành lang rộng ở giữa và hai mép ngoài',
   winRule: 'Phá sạch 12 khối phân số trước khi hết 5 bóng',
   bonusRule: 'Đạt 3 sao khi ghép được ít nhất 1 khối hoàn chỉnh (n/n = 1) và còn >= 3 bóng',
   seed: 1907,
   signature: 'G09_SIG_07_SIDE_WALLS_COMBINE',
   config: {
    lives: 5,
    paddleW: 242,
    ballR: 16,
    ballSpeed: 900,
    launchDeg: 20,
    enableTilt: true,
    enableCombine: true,
    obstacles: [
     { type: 'wall', x: 240, y: 318, w: 220, h: 22 },
     { type: 'wall', x: 820, y: 318, w: 220, h: 22 }
    ],
    gates: [],
    blocks: [
     { x: 165, y: 126, h: 4, n: 4, bw: 114, bh: 52 },
     { x: 335, y: 126, h: 3, n: 3, bw: 114, bh: 52 },
     { x: 505, y: 126, h: 4, n: 4, bw: 114, bh: 52 },
     { x: 661, y: 126, h: 4, n: 4, bw: 114, bh: 52 },
     { x: 831, y: 126, h: 3, n: 3, bw: 114, bh: 52 },
     { x: 1001, y: 126, h: 4, n: 4, bw: 114, bh: 52 },
     { x: 250, y: 196, h: 3, n: 3, bw: 114, bh: 52 },
     { x: 470, y: 196, h: 2, n: 2, bw: 114, bh: 52 },
     { x: 696, y: 196, h: 2, n: 2, bw: 114, bh: 52 },
     { x: 916, y: 196, h: 3, n: 3, bw: 114, bh: 52 },
     { x: 505, y: 266, h: 2, n: 2, bw: 114, bh: 52 },
     { x: 661, y: 266, h: 2, n: 2, bw: 114, bh: 52 }
    ]
   }
  },
  {
   code: 'G09_L09',
   num: 9,
   stage: 2,
   isSafeIntro: false,
   origin: 'new',
   title: 'Ba Nhịp Phân Số',
   goal: 'Chỉnh góc thanh đỡ vượt 2 tường lệch và ghép mảnh 1/3, 1/4 dọn 14 khối',
   hint: '↑ ↓ đổi góc phóng • Đưa bóng vào hành lang mở phía phải để dọn tầng trên',
   skillTag: 'G09_S2_OFFSET_WALL_COMBINE',
   skillLabel: 'Phối hợp chỉnh góc nghiêng ±18° với ghép đơn vị vượt 2 tường lệch',
   novelty: 'Tường lệch trái–phải tạo tuyến bật chéo mượt qua giữa sân',
   winRule: 'Phá sạch 14 khối phân số trước khi hết 5 bóng',
   bonusRule: 'Đạt 3 sao khi ghép được ít nhất 1 khối hoàn chỉnh (n/n = 1) và còn >= 3 bóng',
   seed: 1909,
   signature: 'G09_SIG_09_OFFSET_WALL_COMBINE',
   config: {
    lives: 5,
    paddleW: 242,
    ballR: 16,
    ballSpeed: 900,
    launchDeg: -20,
    enableTilt: true,
    enableCombine: true,
    obstacles: [
     { type: 'wall', x: 185, y: 332, w: 250, h: 22 },
     { type: 'wall', x: 855, y: 295, w: 250, h: 22 },
     { type: 'bumper', x: 640, y: 375, r: 22 }
    ],
    gates: [],
    blocks: [
     { x: 155, y: 124, h: 4, n: 4, bw: 114, bh: 52 },
     { x: 325, y: 124, h: 3, n: 3, bw: 114, bh: 52 },
     { x: 495, y: 124, h: 4, n: 4, bw: 114, bh: 52 },
     { x: 671, y: 124, h: 4, n: 4, bw: 114, bh: 52 },
     { x: 841, y: 124, h: 3, n: 3, bw: 114, bh: 52 },
     { x: 1011, y: 124, h: 4, n: 4, bw: 114, bh: 52 },
     { x: 225, y: 194, h: 3, n: 3, bw: 114, bh: 52 },
     { x: 445, y: 194, h: 2, n: 2, bw: 114, bh: 52 },
     { x: 721, y: 194, h: 2, n: 2, bw: 114, bh: 52 },
     { x: 941, y: 194, h: 3, n: 3, bw: 114, bh: 52 },
     { x: 445, y: 264, h: 3, n: 3, bw: 114, bh: 52 },
     { x: 715, y: 264, h: 3, n: 3, bw: 114, bh: 52 },
     { x: 255, y: 376, h: 2, n: 2, bw: 114, bh: 52 },
     { x: 911, y: 344, h: 2, n: 2, bw: 114, bh: 52 }
    ]
   }
  },
  {
   code: 'G09_L12',
   num: 12,
   stage: 3,
   isSafeIntro: false,
   origin: 'new',
   title: 'Song Cổng Đổi Chiều',
   goal: 'Dẫn bóng qua 2 cổng dịch chuyển A↔A ở hai cánh để dọn lõi trung tâm',
   hint: 'Cổng A bên trái và phải đều đưa bóng vọt thẳng lên khoang giữa phía trên tường!',
   skillTag: 'G09_S3_WING_PORTAL_TO_CORE',
   skillLabel: 'Sử dụng cặp cổng dịch chuyển A↔A từ hai cánh đánh thẳng vào khoang giữa',
   novelty: 'Cổng dịch chuyển nối từ cánh trái vào khoang trung tâm trên tường chắn',
   winRule: 'Phá sạch 13 khối phân số trước khi hết 5 bóng',
   bonusRule: 'Đạt 3 sao khi ghép được ít nhất 1 khối hoàn chỉnh (n/n = 1) và còn >= 3 bóng',
   seed: 1912,
   signature: 'G09_SIG_12_WING_PORTAL_CORE',
   config: {
    lives: 5,
    paddleW: 242,
    ballR: 16,
    ballSpeed: 900,
    launchDeg: -24,
    enableTilt: true,
    enableCombine: true,
    obstacles: [
     { type: 'wall', x: 350, y: 300, w: 580, h: 22 },
     { type: 'bumper', x: 960, y: 385, r: 22 }
    ],
    gates: [
     { type: 'portal', x: 260, y: 392, r: 28, pairId: 'A', outAngleDeg: 22, color: '#53f3ff' },
     { type: 'portal', x: 640, y: 248, r: 24, pairId: 'A', outAngleDeg: -22, color: '#53f3ff' }
    ],
    blocks: [
     { x: 160, y: 124, h: 3, n: 3, bw: 110, bh: 50 },
     { x: 330, y: 124, h: 4, n: 4, bw: 110, bh: 50 },
     { x: 500, y: 124, h: 4, n: 4, bw: 110, bh: 50 },
     { x: 670, y: 124, h: 4, n: 4, bw: 110, bh: 50 },
     { x: 840, y: 124, h: 4, n: 4, bw: 110, bh: 50 },
     { x: 1010, y: 124, h: 3, n: 3, bw: 110, bh: 50 },
     { x: 210, y: 192, h: 2, n: 2, bw: 110, bh: 50 },
     { x: 400, y: 192, h: 3, n: 3, bw: 110, bh: 50 },
     { x: 770, y: 192, h: 3, n: 3, bw: 110, bh: 50 },
     { x: 960, y: 192, h: 2, n: 2, bw: 110, bh: 50 },
     { x: 380, y: 344, h: 2, n: 2, bw: 110, bh: 50 },
     { x: 585, y: 344, h: 3, n: 3, bw: 110, bh: 50 },
     { x: 790, y: 344, h: 2, n: 2, bw: 110, bh: 50 }
    ]
   }
  },
  {
   code: 'G09_L13',
   num: 13,
   stage: 3,
   isSafeIntro: false,
   origin: 'new',
   title: 'Cổng Xoay Bốn Hướng',
   goal: 'Xoay cổng đổi hướng ↻ đưa bóng quét sạch 13 khối trên vòm cung',
   hint: 'Chạm cổng ↻ hoặc nhấn phím C để đổi góc tia phóng sang trái hoặc sang phải!',
   skillTag: 'G09_S3_ROTATE_GATE_ARCH',
   skillLabel: 'Điều chỉnh góc cổng xoay ↻ chủ động hướng bóng vào hai cánh vòm',
   novelty: 'Cổng xoay trung tâm không bị tường che kín, hỗ trợ nhiều góc đánh sáng tạo',
   winRule: 'Phá sạch 13 khối phân số trước khi hết 5 bóng',
   bonusRule: 'Đạt 3 sao khi ghép được ít nhất 1 khối hoàn chỉnh (n/n = 1) và còn >= 3 bóng',
   seed: 1913,
   signature: 'G09_SIG_13_ROTATE_GATE_ARCH',
   config: {
    lives: 5,
    paddleW: 242,
    ballR: 16,
    ballSpeed: 910,
    launchDeg: 18,
    enableTilt: true,
    enableCombine: true,
    obstacles: [
     { type: 'wall', x: 380, y: 340, w: 180, h: 22 },
     { type: 'wall', x: 720, y: 340, w: 180, h: 22 }
    ],
    gates: [
     { type: 'redirect', x: 640, y: 346, r: 28, angleDeg: -38, rotatable: true, angles: [-52, -38, 0, 38, 52] }
    ],
    blocks: [
     { x: 160, y: 124, h: 4, n: 4, bw: 110, bh: 50 },
     { x: 330, y: 124, h: 4, n: 4, bw: 110, bh: 50 },
     { x: 500, y: 124, h: 3, n: 3, bw: 110, bh: 50 },
     { x: 670, y: 124, h: 3, n: 3, bw: 110, bh: 50 },
     { x: 840, y: 124, h: 4, n: 4, bw: 110, bh: 50 },
     { x: 1010, y: 124, h: 4, n: 4, bw: 110, bh: 50 },
     { x: 245, y: 194, h: 3, n: 3, bw: 110, bh: 50 },
     { x: 435, y: 194, h: 4, n: 4, bw: 110, bh: 50 },
     { x: 735, y: 194, h: 4, n: 4, bw: 110, bh: 50 },
     { x: 925, y: 194, h: 3, n: 3, bw: 110, bh: 50 },
     { x: 400, y: 262, h: 2, n: 2, bw: 110, bh: 50 },
     { x: 585, y: 262, h: 2, n: 2, bw: 110, bh: 50 },
     { x: 770, y: 262, h: 2, n: 2, bw: 110, bh: 50 }
    ]
   }
  },
  {
   code: 'G09_L14',
   num: 14,
   stage: 3,
   isSafeIntro: false,
   origin: 'new',
   title: 'Mạng Nhện Phần Năm',
   goal: 'Kết hợp cổng dịch chuyển A↔A và các khối 1/5 để kích hoạt nổ lan',
   hint: 'Hứng 5 mảnh 1/5 = 1 kích hoạt Phá lan 1/n quét nhanh cụm khối kế bên!',
   skillTag: 'G09_S3_PORTAL_FIFTHS_INTRO',
   skillLabel: 'Làm quen mẫu số 1/5 qua cặp cổng dịch chuyển A↔A vượt tường chắn',
   novelty: 'Mở đầu mẫu số 1/5 kết hợp cặp cổng A↔A và tường khiên 2 bên',
   winRule: 'Phá sạch 14 khối phân số (có khối 5/5) trước khi hết 5 bóng',
   bonusRule: 'Đạt 3 sao khi ghép được ít nhất 1 khối hoàn chỉnh (n/n = 1) và còn >= 3 bóng',
   seed: 1914,
   signature: 'G09_SIG_14_PORTAL_FIFTHS',
   config: {
    lives: 5,
    paddleW: 242,
    ballR: 16,
    ballSpeed: 910,
    launchDeg: -22,
    enableTilt: true,
    enableCombine: true,
    obstacles: [
     { type: 'wall', x: 390, y: 295, w: 500, h: 22 },
     { type: 'bumper', x: 250, y: 365, r: 22 },
     { type: 'bumper', x: 1030, y: 365, r: 22 }
    ],
    gates: [
     { type: 'portal', x: 640, y: 424, r: 28, pairId: 'A', outAngleDeg: 25, color: '#53f3ff' },
     { type: 'portal', x: 640, y: 245, r: 24, pairId: 'A', outAngleDeg: -25, color: '#53f3ff' }
    ],
    blocks: [
     { x: 165, y: 122, h: 4, n: 4, bw: 104, bh: 48 },
     { x: 325, y: 122, h: 5, n: 5, bw: 104, bh: 48 },
     { x: 485, y: 122, h: 3, n: 3, bw: 104, bh: 48 },
     { x: 691, y: 122, h: 3, n: 3, bw: 104, bh: 48 },
     { x: 851, y: 122, h: 5, n: 5, bw: 104, bh: 48 },
     { x: 1011, y: 122, h: 4, n: 4, bw: 104, bh: 48 },
     { x: 220, y: 186, h: 3, n: 3, bw: 104, bh: 48 },
     { x: 410, y: 186, h: 5, n: 5, bw: 104, bh: 48 },
     { x: 766, y: 186, h: 5, n: 5, bw: 104, bh: 48 },
     { x: 956, y: 186, h: 3, n: 3, bw: 104, bh: 48 },
     { x: 390, y: 340, h: 2, n: 2, bw: 104, bh: 48 },
     { x: 520, y: 340, h: 3, n: 3, bw: 104, bh: 48 },
     { x: 656, y: 340, h: 3, n: 3, bw: 104, bh: 48 },
     { x: 786, y: 340, h: 2, n: 2, bw: 104, bh: 48 }
    ]
   }
  },
  {
   code: 'G09_L16',
   num: 16,
   stage: 4,
   isSafeIntro: true,
   origin: 'new',
   title: 'Vòm Đôi Dịch Chuyển',
   goal: 'Vận dụng 2 cặp cổng A↔A và B↔B đưa bóng dọn sạch 14 khối phân số',
   hint: 'Mở đầu Chặng 4: Cổng A màu lam và Cổng B màu hồng dẫn bóng tới hai cánh trên cao!',
   skillTag: 'G09_S4_SAFE_DUAL_PORTAL',
   skillLabel: 'Sử dụng 2 cặp cổng dịch chuyển A↔A và B↔B trên sân Chặng 4',
   novelty: 'Mở đầu Chặng 4: xuất hiện đồng thời 2 cặp cổng dịch chuyển song song',
   winRule: 'Phá sạch 14 khối phân số trước khi hết 5 bóng',
   bonusRule: 'Đạt 3 sao khi ghép được ít nhất 1 khối hoàn chỉnh (n/n = 1) và còn >= 3 bóng',
   seed: 1916,
   signature: 'G09_SIG_16_SAFE_DUAL_PORTALS',
   config: {
    lives: 5,
    paddleW: 242,
    ballR: 16,
    ballSpeed: 910,
    launchDeg: 22,
    enableTilt: true,
    enableCombine: true,
    obstacles: [
     { type: 'wall', x: 220, y: 295, w: 300, h: 22 },
     { type: 'wall', x: 760, y: 295, w: 300, h: 22 }
    ],
    gates: [
     { type: 'portal', x: 370, y: 416, r: 28, pairId: 'A', outAngleDeg: -22, color: '#53f3ff' },
     { type: 'portal', x: 370, y: 245, r: 24, pairId: 'A', outAngleDeg: 24, color: '#53f3ff' },
     { type: 'portal', x: 910, y: 416, r: 28, pairId: 'B', outAngleDeg: 22, color: '#ff96e6' },
     { type: 'portal', x: 910, y: 245, r: 24, pairId: 'B', outAngleDeg: -24, color: '#ff96e6' }
    ],
    blocks: [
     { x: 160, y: 122, h: 4, n: 4, bw: 104, bh: 48 },
     { x: 315, y: 122, h: 5, n: 5, bw: 104, bh: 48 },
     { x: 470, y: 122, h: 3, n: 3, bw: 104, bh: 48 },
     { x: 706, y: 122, h: 3, n: 3, bw: 104, bh: 48 },
     { x: 861, y: 122, h: 5, n: 5, bw: 104, bh: 48 },
     { x: 1016, y: 122, h: 4, n: 4, bw: 104, bh: 48 },
     { x: 220, y: 186, h: 3, n: 3, bw: 104, bh: 48 },
     { x: 588, y: 186, h: 4, n: 4, bw: 104, bh: 48 },
     { x: 956, y: 186, h: 3, n: 3, bw: 104, bh: 48 },
     { x: 528, y: 240, h: 2, n: 2, bw: 104, bh: 48 },
     { x: 648, y: 240, h: 2, n: 2, bw: 104, bh: 48 },
     { x: 185, y: 336, h: 2, n: 2, bw: 104, bh: 48 },
     { x: 588, y: 336, h: 3, n: 3, bw: 104, bh: 48 },
     { x: 991, y: 336, h: 2, n: 2, bw: 104, bh: 48 }
    ]
   }
  },
  {
   code: 'G09_L17',
   num: 17,
   stage: 4,
   isSafeIntro: false,
   origin: 'new',
   title: 'Quỹ Đạo Tam Giác',
   goal: 'Phối hợp cổng xoay ↻ và cổng dịch chuyển dọn đội hình tam giác phần năm',
   hint: 'Nhấn C xoay cổng ở giữa để lái bóng vào hai cánh hoặc vào cổng dịch chuyển A!',
   skillTag: 'G09_S4_TRIANGLE_MIX_GATES',
   skillLabel: 'Phối hợp cổng xoay và cổng dịch chuyển vào khoang trung tâm',
   novelty: 'Đội hình tam giác trên kết hợp cổng xoay trung tâm và cổng dịch chuyển cánh trái',
   winRule: 'Phá sạch 15 khối phân số trước khi hết 5 bóng',
   bonusRule: 'Đạt 3 sao khi ghép được ít nhất 1 khối hoàn chỉnh (n/n = 1) và còn >= 3 bóng',
   seed: 1917,
   signature: 'G09_SIG_17_TRIANGLE_PORTAL_ROTATE',
   config: {
    lives: 5,
    paddleW: 242,
    ballR: 16,
    ballSpeed: 920,
    launchDeg: -20,
    enableTilt: true,
    enableCombine: true,
    obstacles: [
     { type: 'wall', x: 430, y: 300, w: 420, h: 22 },
     { type: 'bumper', x: 960, y: 375, r: 24 }
    ],
    gates: [
     { type: 'portal', x: 250, y: 382, r: 28, pairId: 'A', outAngleDeg: 22, color: '#53f3ff' },
     { type: 'portal', x: 640, y: 250, r: 24, pairId: 'A', outAngleDeg: -28, color: '#53f3ff' },
     { type: 'redirect', x: 640, y: 422, r: 28, angleDeg: -35, rotatable: true, angles: [-50, -35, 0, 35, 50] }
    ],
    blocks: [
     { x: 230, y: 122, h: 4, n: 4, bw: 100, bh: 46 },
     { x: 370, y: 122, h: 5, n: 5, bw: 100, bh: 46 },
     { x: 510, y: 122, h: 3, n: 3, bw: 100, bh: 46 },
     { x: 670, y: 122, h: 3, n: 3, bw: 100, bh: 46 },
     { x: 810, y: 122, h: 5, n: 5, bw: 100, bh: 46 },
     { x: 950, y: 122, h: 4, n: 4, bw: 100, bh: 46 },
     { x: 300, y: 184, h: 4, n: 4, bw: 100, bh: 46 },
     { x: 450, y: 184, h: 5, n: 5, bw: 100, bh: 46 },
     { x: 730, y: 184, h: 5, n: 5, bw: 100, bh: 46 },
     { x: 880, y: 184, h: 4, n: 4, bw: 100, bh: 46 },
     { x: 450, y: 246, h: 2, n: 2, bw: 100, bh: 46 },
     { x: 730, y: 246, h: 2, n: 2, bw: 100, bh: 46 },
     { x: 430, y: 336, h: 2, n: 2, bw: 100, bh: 46 },
     { x: 590, y: 336, h: 3, n: 3, bw: 100, bh: 46 },
     { x: 750, y: 336, h: 2, n: 2, bw: 100, bh: 46 }
    ]
   }
  },
  {
   code: 'G09_L18',
   num: 18,
   stage: 4,
   isSafeIntro: false,
   origin: 'new',
   title: 'Pháo Đài Sao Đêm',
   goal: 'Vượt hai tường cánh & cổng xoay trung tâm dọn sạch 15 khối lõi pháo đài',
   hint: 'Hứng đủ mảnh 1/5 kích hoạt tia phá lan để dọn nhanh lõi pháo đài phía trên!',
   skillTag: 'G09_S4_FORTRESS_SPLASH',
   skillLabel: 'Tích hợp 2 tường cánh, cổng xoay và tia phá lan 1/5 trong pháo đài',
   novelty: 'Pháo đài hai tường lệch tầng bảo vệ lõi khối 4/4 và 5/5 ở trung tâm',
   winRule: 'Phá sạch 15 khối phân số trước khi hết 5 bóng',
   bonusRule: 'Đạt 3 sao khi ghép được ít nhất 1 khối hoàn chỉnh (n/n = 1) và còn >= 3 bóng',
   seed: 1918,
   signature: 'G09_SIG_18_FORTRESS_CORE',
   config: {
    lives: 5,
    paddleW: 242,
    ballR: 16,
    ballSpeed: 920,
    launchDeg: 24,
    enableTilt: true,
    enableCombine: true,
    obstacles: [
     { type: 'wall', x: 200, y: 306, w: 280, h: 22 },
     { type: 'wall', x: 800, y: 306, w: 280, h: 22 },
     { type: 'bumper', x: 350, y: 268, r: 20 }
    ],
    gates: [
     { type: 'portal', x: 380, y: 416, r: 28, pairId: 'A', outAngleDeg: 26, color: '#53f3ff' },
     { type: 'portal', x: 640, y: 250, r: 24, pairId: 'A', outAngleDeg: -26, color: '#53f3ff' },
     { type: 'redirect', x: 640, y: 426, r: 28, angleDeg: 32, rotatable: true, angles: [-48, -32, 0, 32, 48] }
    ],
    blocks: [
     { x: 160, y: 122, h: 4, n: 4, bw: 98, bh: 46 },
     { x: 295, y: 122, h: 5, n: 5, bw: 98, bh: 46 },
     { x: 465, y: 122, h: 5, n: 5, bw: 98, bh: 46 },
     { x: 591, y: 122, h: 4, n: 4, bw: 98, bh: 46 },
     { x: 717, y: 122, h: 5, n: 5, bw: 98, bh: 46 },
     { x: 887, y: 122, h: 5, n: 5, bw: 98, bh: 46 },
     { x: 1022, y: 122, h: 4, n: 4, bw: 98, bh: 46 },
     { x: 220, y: 186, h: 3, n: 3, bw: 98, bh: 46 },
     { x: 465, y: 186, h: 3, n: 3, bw: 98, bh: 46 },
     { x: 717, y: 186, h: 3, n: 3, bw: 98, bh: 46 },
     { x: 962, y: 186, h: 3, n: 3, bw: 98, bh: 46 },
     { x: 525, y: 340, h: 2, n: 2, bw: 98, bh: 46 },
     { x: 657, y: 340, h: 2, n: 2, bw: 98, bh: 46 },
     { x: 170, y: 340, h: 2, n: 2, bw: 98, bh: 46 },
     { x: 1012, y: 340, h: 2, n: 2, bw: 98, bh: 46 }
    ]
   }
  },
  {
   code: 'G09_L19',
   num: 19,
   stage: 4,
   isSafeIntro: false,
   origin: 'new',
   title: 'Vành Đai Sao Chổi',
   goal: 'Vượt vành đai hai tầng tường và 2 cổng dịch chuyển dọn 15 khối 1/2..1/5',
   hint: 'Phá nhanh các khối 1/2 và 1/3 ở tầng dưới để mở rộng thanh đỡ và bóng to!',
   skillTag: 'G09_S4_COMET_BELT_MASTER',
   skillLabel: 'Phối hợp thanh đỡ nghiêng, cổng xoay và cặp cổng dịch chuyển ở tốc độ cao',
   novelty: 'Màn áp chót tốc độ 920 với đầy đủ khối 1/2, 1/3, 1/4, 1/5 và hệ thống cổng kép',
   winRule: 'Phá sạch 15 khối phân số trước khi hết 5 bóng',
   bonusRule: 'Đạt 3 sao khi ghép được ít nhất 1 khối hoàn chỉnh (n/n = 1) và còn >= 3 bóng',
   seed: 1919,
   signature: 'G09_SIG_19_COMET_BELT',
   config: {
    lives: 5,
    paddleW: 242,
    ballR: 16,
    ballSpeed: 920,
    launchDeg: -24,
    startTilt: 1,
    enableTilt: true,
    enableCombine: true,
    obstacles: [
     { type: 'wall', x: 420, y: 294, w: 440, h: 22 },
     { type: 'wall', x: 48, y: 318, w: 120, h: 22 },
     { type: 'wall', x: 1112, y: 318, w: 120, h: 22 }
    ],
    gates: [
     { type: 'portal', x: 980, y: 392, r: 28, pairId: 'A', outAngleDeg: -24, color: '#53f3ff' },
     { type: 'portal', x: 640, y: 252, r: 24, pairId: 'A', outAngleDeg: 26, color: '#53f3ff' },
     { type: 'redirect', x: 260, y: 390, r: 28, angleDeg: 28, rotatable: true, angles: [-45, -28, 0, 28, 45] }
    ],
    blocks: [
     { x: 430, y: 128, h: 5, n: 5, bw: 96, bh: 46 },
     { x: 540, y: 128, h: 4, n: 4, bw: 96, bh: 46 },
     { x: 650, y: 128, h: 4, n: 4, bw: 96, bh: 46 },
     { x: 760, y: 128, h: 5, n: 5, bw: 96, bh: 46 },
     { x: 475, y: 188, h: 3, n: 3, bw: 96, bh: 46 },
     { x: 715, y: 188, h: 3, n: 3, bw: 96, bh: 46 },
     { x: 160, y: 132, h: 3, n: 3, bw: 96, bh: 46 },
     { x: 280, y: 132, h: 2, n: 2, bw: 96, bh: 46 },
     { x: 220, y: 198, h: 4, n: 4, bw: 96, bh: 46 },
     { x: 904, y: 132, h: 2, n: 2, bw: 96, bh: 46 },
     { x: 1024, y: 132, h: 3, n: 3, bw: 96, bh: 46 },
     { x: 964, y: 198, h: 4, n: 4, bw: 96, bh: 46 },
     { x: 448, y: 340, h: 2, n: 2, bw: 96, bh: 46 },
     { x: 592, y: 340, h: 3, n: 3, bw: 96, bh: 46 },
     { x: 736, y: 340, h: 2, n: 2, bw: 96, bh: 46 }
    ]
   }
  }
 ];

 mergeAndSort('LEVELS_00', EXTRA_00, 0);
 mergeAndSort('LEVELS_05', EXTRA_05, 5);
 mergeAndSort('LEVELS_09', EXTRA_09, 9);
})();

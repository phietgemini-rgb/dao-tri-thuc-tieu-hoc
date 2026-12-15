// Dữ liệu màn chơi mở rộng đủ 50 màn cho Đảo 06 (Thỏ nhảy mây), Đảo 07 (Sân khấu gấu hồng)
// và bảng tiêu đề tiếng Việt cho các màn của Đảo 0, 5, 6, 7, 9.
(() => {
 function make3LetterRound(word, meaning, art, theme, speed, jumpVel, gravity, letterY) {
  return {
   word,
   meaning,
   art,
   theme,
   worldWidth: 1280,
   speed,
   jumpVel,
   gravity,
   maxJumps: 1,
   collectRadius: 52,
   spawnX: 100,
   spawnY: 468,
   goalX: 1205,
   platforms: [
    { id: 'p0', x1: -55, x2: 355, y: 468 },
    { id: 'p1', x1: 445, x2: 680, y: 468 },
    { id: 'p2', x1: 770, x2: 1005, y: 468 },
    { id: 'p3', x1: 1095, x2: 1340, y: 468 }
   ],
   letters: [
    { ch: word[0], x: 400, y: letterY },
    { ch: word[1], x: 725, y: letterY },
    { ch: word[2], x: 1050, y: letterY }
   ]
  };
 }

 function make4LetterRound(word, meaning, art, theme, speed, variant) {
  if (variant === 'top2') {
   return {
    word,
    meaning,
    art,
    theme,
    worldWidth: 1720,
    speed,
    jumpVel: -575,
    doubleJumpVel: -500,
    gravity: 1300,
    maxJumps: 2,
    collectRadius: 54,
    spawnX: 100,
    spawnY: 468,
    goalX: 1620,
    platforms: [
     { id: 'p0', x1: -50, x2: 350, y: 468 },
     { id: 'p1', x1: 425, x2: 800, y: 468 },
     { id: 'p2_top', x1: 520, x2: 1080, y: 335, tier: 1, oneWay: true },
     { id: 'p3', x1: 1030, x2: 1320, y: 468 },
     { id: 'p4', x1: 1400, x2: 1780, y: 468 }
    ],
    letters: [
     { ch: word[0], x: 220, y: 348, tier: 0 },
     { ch: word[1], x: 625, y: 245, tier: 1 },
     { ch: word[2], x: 925, y: 245, tier: 1 },
     { ch: word[3], x: 1360, y: 345, tier: 0 }
    ]
   };
  }
  return {
   word,
   meaning,
   art,
   theme,
   worldWidth: 1720,
   speed,
   jumpVel: -575,
   doubleJumpVel: -500,
   gravity: 1300,
   maxJumps: 2,
   collectRadius: 54,
   spawnX: 100,
   spawnY: 468,
   goalX: 1620,
   platforms: [
    { id: 'p0', x1: -50, x2: 310, y: 468 },
    { id: 'p1', x1: 410, x2: 820, y: 468 },
    { id: 'p2_top', x1: 540, x2: 930, y: 335, tier: 1, oneWay: true },
    { id: 'p3', x1: 870, x2: 1150, y: 468 },
    { id: 'p4', x1: 1235, x2: 1455, y: 468 },
    { id: 'p5', x1: 1530, x2: 1780, y: 468 }
   ],
   letters: [
    { ch: word[0], x: 385, y: 350, tier: 0 },
    { ch: word[1], x: 760, y: 225, tier: 1 },
    { ch: word[2], x: 1130, y: 350, tier: 0 },
    { ch: word[3], x: 1430, y: 345, tier: 0 }
   ]
  };
 }

 function make5LetterRound(word, meaning, art, theme, speed, moveMode) {
  const platforms = [
   { id: 'p0', x1: -50, x2: 340, y: 468 },
   { id: 'p1', x1: 415, x2: 790, y: 468 },
   { id: 'p2_top', x1: 540, x2: 960, y: 335, tier: 1, oneWay: true }
  ];
  let letter4Y = 348;
  if (moveMode === 'y') {
   platforms.push({ id: 'p3_vy', x1: 940, x2: 1210, y: 448, moveAxis: 'y', moveAmp: 18, moveSpeed: 1.4, movePhase: 0 });
   platforms.push({ id: 'p4', x1: 1270, x2: 1560, y: 468 });
   platforms.push({ id: 'p5', x1: 1630, x2: 2020, y: 468 });
  } else if (moveMode === 'x') {
   platforms.push({ id: 'p3', x1: 930, x2: 1230, y: 468 });
   platforms.push({ id: 'p4_vx', x1: 1290, x2: 1530, y: 468, moveAxis: 'x', moveAmp: 24, moveSpeed: 1.35, movePhase: 0 });
   platforms.push({ id: 'p5', x1: 1600, x2: 2020, y: 468 });
  } else if (moveMode === 'xy') {
   platforms.push({ id: 'p3_vy', x1: 940, x2: 1200, y: 448, moveAxis: 'y', moveAmp: 18, moveSpeed: 1.5, movePhase: 0 });
   platforms.push({ id: 'p4_vx', x1: 1270, x2: 1510, y: 468, moveAxis: 'x', moveAmp: 24, moveSpeed: 1.4, movePhase: 0.6 });
   platforms.push({ id: 'p5', x1: 1585, x2: 2020, y: 468 });
  } else if (moveMode === 'bounce') {
   platforms.push({ id: 'p3', x1: 930, x2: 1230, y: 468 });
   platforms.push({ id: 'p4_bounce', x1: 1300, x2: 1520, y: 468, bounce: 1.05 });
   platforms.push({ id: 'p5', x1: 1595, x2: 2020, y: 468 });
   letter4Y = 290;
  } else if (moveMode === 'bounce_xy') {
   platforms.push({ id: 'p3_vy', x1: 940, x2: 1200, y: 448, moveAxis: 'y', moveAmp: 18, moveSpeed: 1.55, movePhase: 0.2 });
   platforms.push({ id: 'p4_bounce', x1: 1275, x2: 1495, y: 468, bounce: 1.06 });
   platforms.push({ id: 'p5', x1: 1580, x2: 2020, y: 468 });
   letter4Y = 285;
  } else {
   platforms.push({ id: 'p3', x1: 930, x2: 1230, y: 468 });
   platforms.push({ id: 'p4', x1: 1310, x2: 1560, y: 468 });
   platforms.push({ id: 'p5', x1: 1635, x2: 2020, y: 468 });
  }
  return {
   word,
   meaning,
   art,
   theme,
   worldWidth: 1940,
   speed,
   jumpVel: -575,
   doubleJumpVel: -500,
   gravity: 1300,
   maxJumps: 2,
   collectRadius: 54,
   spawnX: 100,
   spawnY: 468,
   goalX: 1840,
   platforms,
   letters: [
    { ch: word[0], x: 220, y: 348, tier: 0 },
    { ch: word[1], x: 635, y: 242, tier: 1 },
    { ch: word[2], x: 925, y: 242, tier: 1 },
    { ch: word[3], x: 1255, y: 348, tier: 0 },
    { ch: word[4], x: 1585, y: letter4Y, tier: letter4Y < 320 ? 1 : 0 }
   ]
  };
 }

 function make6LetterRound(word, meaning, art, theme, speed, moveMode) {
  const platforms = [
   { id: 'p0', x1: -50, x2: 345, y: 468 },
   { id: 'p1', x1: 420, x2: 810, y: 468 },
   { id: 'p2_top', x1: 540, x2: 1040, y: 335, tier: 1, oneWay: true }
  ];
  let letter4Y = 348;
  let letter5Y = 348;
  if (moveMode === 'y_x') {
   platforms.push({ id: 'p3_vy', x1: 950, x2: 1230, y: 445, moveAxis: 'y', moveAmp: 18, moveSpeed: 1.45, movePhase: 0 });
   platforms.push({ id: 'p4', x1: 1290, x2: 1570, y: 468 });
   platforms.push({ id: 'p5_vx', x1: 1630, x2: 1860, y: 468, moveAxis: 'x', moveAmp: 24, moveSpeed: 1.4, movePhase: 0 });
   platforms.push({ id: 'p6', x1: 1925, x2: 2240, y: 468 });
  } else if (moveMode === 'bounce_x') {
   platforms.push({ id: 'p3', x1: 960, x2: 1250, y: 468 });
   platforms.push({ id: 'p4_bounce', x1: 1315, x2: 1535, y: 468, bounce: 1.06 });
   platforms.push({ id: 'p5_vx', x1: 1615, x2: 1860, y: 468, moveAxis: 'x', moveAmp: 24, moveSpeed: 1.5, movePhase: 0.3 });
   platforms.push({ id: 'p6', x1: 1930, x2: 2240, y: 468 });
   letter4Y = 285;
  } else if (moveMode === 'bounce_y') {
   platforms.push({ id: 'p3_vy', x1: 955, x2: 1230, y: 448, moveAxis: 'y', moveAmp: 18, moveSpeed: 1.55, movePhase: 0.2 });
   platforms.push({ id: 'p4', x1: 1295, x2: 1565, y: 468 });
   platforms.push({ id: 'p5_bounce', x1: 1625, x2: 1850, y: 468, bounce: 1.06 });
   platforms.push({ id: 'p6', x1: 1925, x2: 2240, y: 468 });
   letter5Y = 285;
  } else {
   platforms.push({ id: 'p3', x1: 970, x2: 1280, y: 468 });
   platforms.push({ id: 'p4_vx', x1: 1345, x2: 1575, y: 468, moveAxis: 'x', moveAmp: 24, moveSpeed: 1.45, movePhase: 0 });
   platforms.push({ id: 'p5_vy', x1: 1635, x2: 1875, y: 448, moveAxis: 'y', moveAmp: 18, moveSpeed: 1.5, movePhase: 0.4 });
   platforms.push({ id: 'p6', x1: 1940, x2: 2240, y: 468 });
  }
  return {
   word,
   meaning,
   art,
   theme,
   worldWidth: 2160,
   speed,
   jumpVel: -575,
   doubleJumpVel: -500,
   gravity: 1300,
   maxJumps: 2,
   collectRadius: 54,
   spawnX: 100,
   spawnY: 468,
   goalX: 2050,
   platforms,
   letters: [
    { ch: word[0], x: 220, y: 348, tier: 0 },
    { ch: word[1], x: 635, y: 242, tier: 1 },
    { ch: word[2], x: 945, y: 242, tier: 1 },
    { ch: word[3], x: 1275, y: 335, tier: 0 },
    { ch: word[4], x: 1565, y: letter4Y, tier: letter4Y < 320 ? 1 : 0 },
    { ch: word[5], x: 1890, y: letter5Y, tier: letter5Y < 320 ? 1 : 0 }
   ]
  };
 }

 function make7LetterRound(word, meaning, art, theme, speed, moveMode) {
  const platforms = [
   { id: 'p0', x1: -50, x2: 345, y: 468 },
   { id: 'p1', x1: 420, x2: 810, y: 468 },
   { id: 'p2_top', x1: 540, x2: 1050, y: 335, tier: 1, oneWay: true }
  ];
  let letter4Y = 348;
  let letter5Y = 348;
  if (moveMode === 'y_x') {
   platforms.push({ id: 'p3_vy', x1: 960, x2: 1240, y: 445, moveAxis: 'y', moveAmp: 18, moveSpeed: 1.5, movePhase: 0 });
   platforms.push({ id: 'p4', x1: 1295, x2: 1580, y: 468 });
   platforms.push({ id: 'p5_vx', x1: 1640, x2: 1880, y: 468, moveAxis: 'x', moveAmp: 24, moveSpeed: 1.45, movePhase: 0 });
   platforms.push({ id: 'p6', x1: 1945, x2: 2210, y: 468 });
   platforms.push({ id: 'p7', x1: 2265, x2: 2560, y: 468 });
  } else if (moveMode === 'bounce_chain') {
   platforms.push({ id: 'p3', x1: 970, x2: 1265, y: 468 });
   platforms.push({ id: 'p4_bounce', x1: 1330, x2: 1545, y: 468, bounce: 1.06 });
   platforms.push({ id: 'p5', x1: 1620, x2: 1900, y: 468 });
   platforms.push({ id: 'p6_vx', x1: 1960, x2: 2205, y: 468, moveAxis: 'x', moveAmp: 24, moveSpeed: 1.55, movePhase: 0.3 });
   platforms.push({ id: 'p7', x1: 2265, x2: 2560, y: 468 });
   letter4Y = 282;
  } else if (moveMode === 'dual_bounce') {
   platforms.push({ id: 'p3_vy', x1: 960, x2: 1235, y: 446, moveAxis: 'y', moveAmp: 18, moveSpeed: 1.58, movePhase: 0.25 });
   platforms.push({ id: 'p4', x1: 1295, x2: 1575, y: 468 });
   platforms.push({ id: 'p5_bounce', x1: 1635, x2: 1860, y: 468, bounce: 1.06 });
   platforms.push({ id: 'p6_vx', x1: 1935, x2: 2195, y: 468, moveAxis: 'x', moveAmp: 24, moveSpeed: 1.6, movePhase: 0.5 });
   platforms.push({ id: 'p7', x1: 2260, x2: 2560, y: 468 });
   letter5Y = 282;
  } else {
   platforms.push({ id: 'p3', x1: 970, x2: 1280, y: 468 });
   platforms.push({ id: 'p4_vx', x1: 1345, x2: 1580, y: 468, moveAxis: 'x', moveAmp: 24, moveSpeed: 1.5, movePhase: 0 });
   platforms.push({ id: 'p5_vy', x1: 1640, x2: 1885, y: 448, moveAxis: 'y', moveAmp: 18, moveSpeed: 1.55, movePhase: 0.4 });
   platforms.push({ id: 'p6', x1: 1945, x2: 2210, y: 468 });
   platforms.push({ id: 'p7', x1: 2265, x2: 2560, y: 468 });
  }
  return {
   word,
   meaning,
   art,
   theme,
   worldWidth: 2480,
   speed,
   jumpVel: -575,
   doubleJumpVel: -500,
   gravity: 1300,
   maxJumps: 2,
   collectRadius: 54,
   spawnX: 100,
   spawnY: 468,
   goalX: 2370,
   platforms,
   letters: [
    { ch: word[0], x: 225, y: 348, tier: 0 },
    { ch: word[1], x: 635, y: 242, tier: 1 },
    { ch: word[2], x: 945, y: 242, tier: 1 },
    { ch: word[3], x: 1280, y: 335, tier: 0 },
    { ch: word[4], x: 1585, y: letter4Y, tier: letter4Y < 320 ? 1 : 0 },
    { ch: word[5], x: 1895, y: letter5Y, tier: letter5Y < 320 ? 1 : 0 },
    { ch: word[6], x: 2225, y: 348, tier: 0 }
   ]
  };
 }

 const spaceScript = {
  actions: [
   {
    type: 'whileNotFinished',
    timeoutMs: 42000,
    actions: [{ type: 'key', key: 'Space', afterMs: 110 }]
   }
  ]
 };

 // =========================================================================
 // ĐẢO 06 — THỎ NHẢY MÂY: đủ 50 màn (1..50)
 // =========================================================================
 window.EXTRA_RABBIT_LEVELS = [
  {
   code: 'G06_L01',
   num: 1,
   stage: 1,
   isSafeIntro: true,
   origin: 'legacy',
   title: 'Nhảy mây đón chữ',
   goal: 'Nhảy qua khe mây để ghép đúng 3 từ SUN, CAT, BEE',
   hint: 'Nhảy lấy chữ',
   skillTag: 'G06_S1_JUMP_SPELL',
   skillLabel: 'Canh nhịp nhảy đơn & thu chữ theo thứ tự chính tả',
   novelty: 'Bản gốc chuẩn hóa kèm minh họa Canvas 2D cuối đường',
   winRule: 'Thu đủ chữ cái theo đúng thứ tự của cả 3 từ và về đích',
   bonusRule: 'Đạt 3 sao khi hoàn thành không mất lượt nào',
   seed: 1601,
   signature: 'G06_SIG_01_LEGACY_SUN_CAT_BEE',
   config: {
    lives: 5,
    rounds: [
     make3LetterRound('SUN', 'Mặt trời', 'sun', 'sunset', 215, -525, 1380, 352),
     make3LetterRound('CAT', 'Con mèo', 'cat', 'sunset', 238, -545, 1590, 355),
     make3LetterRound('BEE', 'Con ong', 'bee', 'sunset', 261, -565, 1810, 355)
    ]
   },
   testScript: spaceScript
  },
  {
   code: 'G06_L02',
   num: 2,
   stage: 1,
   isSafeIntro: false,
   origin: 'new',
   title: 'Đồi Mây Ban Mai',
   goal: 'Nhảy qua khe mây ban mai ghép đúng 3 từ DOG, ANT, OWL',
   hint: 'Chạm hoặc nhấn Space để nhảy qua mỗi khe mây và hứng chữ',
   skillTag: 'G06_S1_MORNING_3LETTER',
   skillLabel: 'Ổn định nhịp nhảy đơn cho bộ từ động vật 3 chữ cái',
   novelty: 'Tăng nhẹ nhịp chạy trên bầu trời ban mai với 3 từ động vật mới',
   winRule: 'Thu đủ chữ cái theo đúng thứ tự của cả 3 từ và về đích',
   bonusRule: 'Đạt 3 sao khi hoàn thành không mất lượt nào',
   seed: 1602,
   signature: 'G06_SIG_02_DOG_ANT_OWL',
   config: {
    lives: 5,
    rounds: [
     make3LetterRound('DOG', 'Chú chó', 'default', 'day', 215, -535, 1380, 352),
     make3LetterRound('ANT', 'Chú kiến', 'default', 'day', 232, -550, 1520, 352),
     make3LetterRound('OWL', 'Cú mèo', 'bird', 'day', 250, -565, 1680, 352)
    ]
   },
   testScript: spaceScript
  },
  {
   code: 'G06_L03',
   num: 3,
   stage: 1,
   isSafeIntro: false,
   origin: 'new',
   title: 'Khe Gió Nhẹ Nhàng',
   goal: 'Nhảy nhịp đều qua khe gió để ghép đúng 3 từ HAT, BOX, PEN',
   hint: 'Canh đúng mép đám mây trắng trước khi bật nhảy',
   skillTag: 'G06_S1_OBJECTS_3LETTER',
   skillLabel: 'Ước lượng mép bệ mây khi tốc độ chạy tăng nhẹ',
   novelty: '3 từ đồ vật quen thuộc (HAT, BOX, PEN) trên nền mây ban ngày',
   winRule: 'Thu đủ chữ cái theo đúng thứ tự của cả 3 từ và về đích',
   bonusRule: 'Đạt 3 sao khi hoàn thành không mất lượt nào',
   seed: 1603,
   signature: 'G06_SIG_03_HAT_BOX_PEN',
   config: {
    lives: 5,
    rounds: [
     make3LetterRound('HAT', 'Chiếc mũ', 'default', 'day', 222, -540, 1420, 352),
     make3LetterRound('BOX', 'Chiếc hộp', 'default', 'day', 240, -555, 1560, 352),
     make3LetterRound('PEN', 'Cây bút', 'default', 'day', 256, -570, 1720, 352)
    ]
   },
   testScript: spaceScript
  },
  {
   code: 'G06_L04',
   num: 4,
   stage: 1,
   isSafeIntro: false,
   origin: 'new',
   title: 'Sắc Mây Hoàng Hôn',
   goal: 'Vượt nhịp chiều hoàng hôn ghép đúng 3 từ BUS, CUP, KEY',
   hint: 'Giữ nhịp bấm đều khi thỏ chạy nhanh hơn ở vòng thứ ba',
   skillTag: 'G06_S1_SUNSET_3LETTER',
   skillLabel: 'Phản xạ nhịp nhảy nhanh dần qua 3 vòng liên tiếp',
   novelty: 'Mây hoàng hôn với tốc độ tăng đều từ 228 lên 264',
   winRule: 'Thu đủ chữ cái theo đúng thứ tự của cả 3 từ và về đích',
   bonusRule: 'Đạt 3 sao khi hoàn thành không mất lượt nào',
   seed: 1604,
   signature: 'G06_SIG_04_BUS_CUP_KEY',
   config: {
    lives: 5,
    rounds: [
     make3LetterRound('BUS', 'Xe buýt', 'default', 'sunset', 228, -545, 1460, 352),
     make3LetterRound('CUP', 'Chiếc cốc', 'default', 'sunset', 246, -560, 1620, 352),
     make3LetterRound('KEY', 'Chìa khóa', 'default', 'sunset', 264, -575, 1760, 352)
    ]
   },
   testScript: spaceScript
  },
  {
   code: 'G06_L05',
   num: 5,
   stage: 1,
   isSafeIntro: false,
   origin: 'new',
   title: 'Cánh Đồng Mây Trắng',
   goal: 'Tổng kết Chặng 1: vượt 3 vòng tốc độ cao ghép FOX, MAP, TOY',
   hint: 'Tổng kết Chặng 1 • Quan sát sớm chữ tiếp theo trên khe mây',
   skillTag: 'G06_S1_CAPSTONE_3LETTER',
   skillLabel: 'Thành thạo nhảy đơn chính xác ở tốc độ cao cuối Chặng 1',
   novelty: 'Màn chốt Chặng 1 với tốc độ chạy 235–268 trước khi mở khóa nhảy đúp',
   winRule: 'Thu đủ chữ cái theo đúng thứ tự của cả 3 từ và về đích',
   bonusRule: 'Đạt 3 sao khi hoàn thành không mất lượt nào',
   seed: 1605,
   signature: 'G06_SIG_05_FOX_MAP_TOY',
   config: {
    lives: 5,
    rounds: [
     make3LetterRound('FOX', 'Chú cáo', 'cat', 'sunset', 235, -550, 1480, 352),
     make3LetterRound('MAP', 'Bản đồ', 'default', 'sunset', 252, -565, 1650, 352),
     make3LetterRound('TOY', 'Đồ chơi', 'default', 'sunset', 268, -580, 1800, 352)
    ]
   },
   testScript: spaceScript
  },
  {
   code: 'G06_L06',
   num: 6,
   stage: 2,
   isSafeIntro: true,
   origin: 'new',
   title: 'Đôi Cánh Nhảy Đúp',
   goal: 'Làm quen nhảy đúp lên mây tầng trên ghép 2 từ 4 chữ MOON, TREE',
   hint: 'Mở đầu Chặng 2: nhấn nhảy lần 2 giữa không trung để vọt lên tầng mây trên!',
   skillTag: 'G06_S2_SAFE_DOUBLE_JUMP',
   skillLabel: 'Làm quen kỹ thuật nhảy đúp lên bệ mây tầng trên (4 chữ cái)',
   novelty: 'Mở đầu Chặng 2: mở khóa từ 4 chữ cái và nhảy đúp lên bệ một chiều',
   winRule: 'Thu đủ chữ cái của cả 2 từ MOON và TREE và về đích',
   bonusRule: 'Đạt 3 sao khi hoàn thành không mất lượt nào',
   seed: 1606,
   signature: 'G06_SIG_06_SAFE_MOON_TREE',
   config: {
    lives: 5,
    rounds: [
     make4LetterRound('MOON', 'Mặt trăng', 'moon', 'twilight', 218, 'top1'),
     make4LetterRound('TREE', 'Cây xanh', 'tree', 'day', 225, 'top2')
    ]
   },
   testScript: spaceScript
  },
  {
   code: 'G06_L07',
   num: 7,
   stage: 2,
   isSafeIntro: false,
   origin: 'new',
   title: 'Vườn Mây Bốn Chữ',
   goal: 'Chọn nhánh tầng trên hoặc tầng dưới hợp lý để ghép BOAT, FISH',
   hint: 'Ở trên mây tầng 1 có thể nhấn ↓ để tụt nhanh xuống tầng dưới',
   skillTag: 'G06_S2_BOAT_FISH_4LETTER',
   skillLabel: 'Phối hợp lên tầng 1 và trở lại tầng 0 thu chữ chính tả',
   novelty: 'Luyện phân nhánh hai tầng với chủ đề biển và cá (BOAT, FISH)',
   winRule: 'Thu đủ chữ cái của cả 2 từ BOAT và FISH và về đích',
   bonusRule: 'Đạt 3 sao khi hoàn thành không mất lượt nào',
   seed: 1607,
   signature: 'G06_SIG_07_BOAT_FISH',
   config: {
    lives: 5,
    rounds: [
     make4LetterRound('BOAT', 'Chiếc thuyền', 'boat', 'day', 224, 'top2'),
     make4LetterRound('FISH', 'Con cá', 'fish', 'day', 232, 'top1')
    ]
   },
   testScript: spaceScript
  },
  {
   code: 'G06_L08',
   num: 8,
   stage: 2,
   isSafeIntro: false,
   origin: 'new',
   title: 'Bầu Trời Chim Ca',
   goal: 'Nhảy đúp nối nhịp ghép 2 từ 4 chữ BIRD, CAKE',
   hint: 'Nhảy sớm khi gặp chữ tầng 0 rồi nhấn nhảy lần 2 nếu chữ sau ở tầng trên',
   skillTag: 'G06_S2_BIRD_CAKE',
   skillLabel: 'Giữ nhịp nhảy đúp liên hoàn giữa 2 tầng mây',
   novelty: 'Kết hợp nhánh 1 chữ tầng trên và nhánh 2 chữ tầng trên',
   winRule: 'Thu đủ chữ cái của cả 2 từ BIRD và CAKE và về đích',
   bonusRule: 'Đạt 3 sao khi hoàn thành không mất lượt nào',
   seed: 1608,
   signature: 'G06_SIG_08_BIRD_CAKE',
   config: {
    lives: 5,
    rounds: [
     make4LetterRound('BIRD', 'Chim nhỏ', 'bird', 'day', 228, 'top1'),
     make4LetterRound('CAKE', 'Bánh ngọt', 'default', 'sunset', 236, 'top2')
    ]
   },
   testScript: spaceScript
  },
  {
   code: 'G06_L09',
   num: 9,
   stage: 2,
   isSafeIntro: false,
   origin: 'new',
   title: 'Hành Lang Mây Gió',
   goal: 'Vượt nhịp chạy nhanh trên 2 tầng mây ghép FROG, KITE',
   hint: 'Tốc độ tăng dần • Đừng quên dùng nhảy đúp để chỉnh điểm rơi an toàn',
   skillTag: 'G06_S2_FROG_KITE',
   skillLabel: 'Kiểm soát điểm đáp sau cú nhảy đúp ở tốc độ 232–240',
   novelty: 'Thử thách tốc độ Chặng 2 với bộ từ FROG và KITE',
   winRule: 'Thu đủ chữ cái của cả 2 từ FROG và KITE và về đích',
   bonusRule: 'Đạt 3 sao khi hoàn thành không mất lượt nào',
   seed: 1609,
   signature: 'G06_SIG_09_FROG_KITE',
   config: {
    lives: 5,
    rounds: [
     make4LetterRound('FROG', 'Chú ếch', 'default', 'day', 232, 'top2'),
     make4LetterRound('KITE', 'Cánh diều', 'default', 'sunset', 240, 'top1')
    ]
   },
   testScript: spaceScript
  },
  {
   code: 'G06_L10',
   num: 10,
   stage: 2,
   isSafeIntro: false,
   origin: 'new',
   title: 'Nhánh mây hai tầng',
   goal: 'Nhảy đúp lên nhánh mây tầng trên và đáp tầng dưới để ghép RAIN, STAR',
   hint: 'Nhấn nhảy lần 2 trên không để lên mây tầng trên • ↓ tụt xuống nhanh',
   skillTag: 'G06_S2_BRANCH_DOUBLE_RAIN_STAR',
   skillLabel: 'Chọn nhánh mây tầng trên/tầng dưới bằng kỹ thuật nhảy đúp',
   novelty: 'Mây phân nhánh hai tầng với nhảy đúp chuyển tầng',
   winRule: 'Hoàn thành 2 vòng RAIN và STAR đúng thứ tự chữ cái',
   bonusRule: 'Đạt 3 sao khi không mất lượt nào',
   seed: 1610,
   signature: 'G06_SIG_10_BRANCH_DOUBLE_RAIN_STAR',
   config: {
    lives: 5,
    rounds: [
     make4LetterRound('RAIN', 'Mưa rơi', 'rain', 'day', 225, 'top1'),
     make4LetterRound('STAR', 'Ngôi sao', 'star', 'day', 235, 'top2')
    ]
   },
   testScript: spaceScript
  },
  {
   code: 'G06_L11',
   num: 11,
   stage: 3,
   isSafeIntro: true,
   origin: 'new',
   title: 'Vườn Mây Năm Chữ',
   goal: 'Mở đầu Chặng 3: nhảy qua 2 tầng mây ghép từ 5 chữ cái APPLE, GRAPE',
   hint: 'Mở đầu Chặng 3: từ dài 5 chữ cái! Đi theo thứ tự chữ từ trái sang phải',
   skillTag: 'G06_S3_SAFE_5LETTER_INTRO',
   skillLabel: 'Làm quen từ tiếng Anh 5 chữ cái trên đường đua 2 tầng',
   novelty: 'Mở đầu Chặng 3: tăng chiều dài đường bay lên 1940 px cho từ 5 chữ cái',
   winRule: 'Hoàn thành 2 vòng APPLE và GRAPE đúng thứ tự chữ cái',
   bonusRule: 'Đạt 3 sao khi không mất lượt nào',
   seed: 1611,
   signature: 'G06_SIG_11_SAFE_APPLE_GRAPE',
   config: {
    lives: 5,
    rounds: [
     make5LetterRound('APPLE', 'Quả táo', 'apple', 'day', 225, 'none'),
     make5LetterRound('GRAPE', 'Chùm nho', 'default', 'day', 230, 'none')
    ]
   },
   testScript: spaceScript
  },
  {
   code: 'G06_L12',
   num: 12,
   stage: 3,
   isSafeIntro: false,
   origin: 'new',
   title: 'Bệ Mây Trượt Ngang',
   goal: 'Làm quen bệ mây trượt ngang ⇄ để ghép CLOUD, SMILE',
   hint: 'Đứng trên bệ mây trượt ngang thỏ sẽ trôi theo bệ • Nhấn nhảy để sang bệ kế',
   skillTag: 'G06_S3_MOVING_X_5LETTER',
   skillLabel: 'Giữ thăng bằng và bật nhảy từ bệ mây trượt ngang',
   novelty: 'Giới thiệu bệ mây di động theo chiều ngang (moveAxis: x)',
   winRule: 'Hoàn thành 2 vòng CLOUD và SMILE đúng thứ tự chữ cái',
   bonusRule: 'Đạt 3 sao khi không mất lượt nào',
   seed: 1612,
   signature: 'G06_SIG_12_CLOUD_SMILE_MX',
   config: {
    lives: 5,
    rounds: [
     make5LetterRound('CLOUD', 'Đám mây', 'rain', 'day', 228, 'x'),
     make5LetterRound('SMILE', 'Nụ cười', 'sun', 'sunset', 234, 'x')
    ]
   },
   testScript: spaceScript
  },
  {
   code: 'G06_L13',
   num: 13,
   stage: 3,
   isSafeIntro: false,
   origin: 'new',
   title: 'Thang Mây Nhịp Nhàng',
   goal: 'Canh nhịp trên bệ mây nâng hạ dọc ⇅ để ghép TRAIN, PLANT',
   hint: 'Bệ mây nhấp nhô lên xuống • Dùng nhảy đúp nếu đáp xuống ở pha thấp',
   skillTag: 'G06_S3_MOVING_Y_5LETTER',
   skillLabel: 'Ước lượng độ cao bật nhảy từ bệ mây di chuyển dọc',
   novelty: 'Giới thiệu bệ mây di chuyển theo chiều dọc (moveAxis: y)',
   winRule: 'Hoàn thành 2 vòng TRAIN và PLANT đúng thứ tự chữ cái',
   bonusRule: 'Đạt 3 sao khi không mất lượt nào',
   seed: 1613,
   signature: 'G06_SIG_13_TRAIN_PLANT_MY',
   config: {
    lives: 5,
    rounds: [
     make5LetterRound('TRAIN', 'Đoàn tàu', 'default', 'day', 230, 'y'),
     make5LetterRound('PLANT', 'Cây non', 'tree', 'day', 236, 'y')
    ]
   },
   testScript: spaceScript
  },
  {
   code: 'G06_L14',
   num: 14,
   stage: 3,
   isSafeIntro: false,
   origin: 'new',
   title: 'Mây Trôi Hai Chiều',
   goal: 'Phối hợp cả bệ nâng dọc ⇅ lẫn bệ trượt ngang ⇄ ghép HOUSE, WATER',
   hint: 'Quan sát ký hiệu mũi tên trên mỗi đám mây di động phía trước!',
   skillTag: 'G06_S3_DUAL_MOVING_5LETTER',
   skillLabel: 'Kết hợp cả hai loại bệ di động X và Y trong cùng một chặng',
   novelty: 'Chuyển tiếp mượt từ bệ nâng dọc sang bệ trượt ngang cho từ 5 chữ cái',
   winRule: 'Hoàn thành 2 vòng HOUSE và WATER đúng thứ tự chữ cái',
   bonusRule: 'Đạt 3 sao khi không mất lượt nào',
   seed: 1614,
   signature: 'G06_SIG_14_HOUSE_WATER_MXY',
   config: {
    lives: 5,
    rounds: [
     make5LetterRound('HOUSE', 'Ngôi nhà', 'default', 'sunset', 234, 'xy'),
     make5LetterRound('WATER', 'Dòng nước', 'rain', 'day', 240, 'xy')
    ]
   },
   testScript: spaceScript
  },
  {
   code: 'G06_L15',
   num: 15,
   stage: 3,
   isSafeIntro: false,
   origin: 'new',
   title: 'Gió Chiều Chặng Ba',
   goal: 'Tổng kết Chặng 3: vượt nhịp tốc độ cao ghép MUSIC, LIGHT',
   hint: 'Tổng kết Chặng 3 • Giữ bình tĩnh và giữ lại cú nhảy đúp dự phòng khi vượt khe rộng',
   skillTag: 'G06_S3_CAPSTONE_5LETTER',
   skillLabel: 'Hoàn thiện kỹ năng ghép từ 5 chữ qua bệ di động ở tốc độ 242–248',
   novelty: 'Màn chốt Chặng 3 trước khi bước vào các từ dài 6 chữ cái',
   winRule: 'Hoàn thành 2 vòng MUSIC và LIGHT đúng thứ tự chữ cái',
   bonusRule: 'Đạt 3 sao khi không mất lượt nào',
   seed: 1615,
   signature: 'G06_SIG_15_MUSIC_LIGHT_CAP',
   config: {
    lives: 5,
    rounds: [
     make5LetterRound('MUSIC', 'Âm nhạc', 'default', 'twilight', 242, 'xy'),
     make5LetterRound('LIGHT', 'Ánh sáng', 'sun', 'twilight', 248, 'xy')
    ]
   },
   testScript: spaceScript
  },
  {
   code: 'G06_L16',
   num: 16,
   stage: 4,
   isSafeIntro: true,
   origin: 'new',
   title: 'Chân Trời Sáu Chữ',
   goal: 'Mở đầu Chặng 4: làm quen đường đua 6 chữ cái ghép PLANET, BRIDGE',
   hint: 'Mở đầu Chặng 4: từ dài 6 chữ cái! Luôn giữ thứ tự từng chữ từ trái sang phải',
   skillTag: 'G06_S4_SAFE_6LETTER_INTRO',
   skillLabel: 'Làm quen tuyến đường 2160 px và từ tiếng Anh 6 chữ cái',
   novelty: 'Mở đầu Chặng 4 với tốc độ vừa phải để làm chủ nhịp từ 6 chữ cái',
   winRule: 'Hoàn thành 2 vòng PLANET và BRIDGE đúng thứ tự chữ cái',
   bonusRule: 'Đạt 3 sao khi không mất lượt nào',
   seed: 1616,
   signature: 'G06_SIG_16_SAFE_PLANET_BRIDGE',
   config: {
    lives: 5,
    rounds: [
     make6LetterRound('PLANET', 'Hành tinh', 'moon', 'twilight', 230, 'y_x'),
     make6LetterRound('BRIDGE', 'Cây cầu', 'rainbow', 'day', 235, 'x_y')
    ]
   },
   testScript: spaceScript
  },
  {
   code: 'G06_L17',
   num: 17,
   stage: 4,
   isSafeIntro: false,
   origin: 'new',
   title: 'Khu Vườn Cổ Tích',
   goal: 'Nhảy qua vườn mây hai tầng & bệ di động ghép GARDEN, ANIMAL',
   hint: 'Chú ý hai chữ liên tiếp trên tầng 1 ở đầu đường chạy',
   skillTag: 'G06_S4_GARDEN_ANIMAL',
   skillLabel: 'Phối hợp lên tầng mây cao thu liên tiếp 2 chữ và hạ tầng đón bệ động',
   novelty: 'Bộ từ thiên nhiên 6 chữ cái trên hành trình bệ động đảo chiều',
   winRule: 'Hoàn thành 2 vòng GARDEN và ANIMAL đúng thứ tự chữ cái',
   bonusRule: 'Đạt 3 sao khi không mất lượt nào',
   seed: 1617,
   signature: 'G06_SIG_17_GARDEN_ANIMAL',
   config: {
    lives: 5,
    rounds: [
     make6LetterRound('GARDEN', 'Khu vườn', 'flower', 'day', 234, 'x_y'),
     make6LetterRound('ANIMAL', 'Động vật', 'cat', 'sunset', 238, 'y_x')
    ]
   },
   testScript: spaceScript
  },
  {
   code: 'G06_L18',
   num: 18,
   stage: 4,
   isSafeIntro: false,
   origin: 'new',
   title: 'Ngôi Trường Trên Mây',
   goal: 'Vượt chuỗi bệ di chuyển ngược pha để ghép SCHOOL, FRIEND',
   hint: 'Dùng nhảy đúp đúng nhịp khi chuyển từ bệ trượt ngang sang bệ nâng dọc',
   skillTag: 'G06_S4_SCHOOL_FRIEND',
   skillLabel: 'Điều chỉnh nhịp nhảy giữa 2 bệ di động liên tiếp nhau',
   novelty: 'Hai bệ di động X và Y đặt nối tiếp ở nửa sau đường chạy',
   winRule: 'Hoàn thành 2 vòng SCHOOL và FRIEND đúng thứ tự chữ cái',
   bonusRule: 'Đạt 3 sao khi không mất lượt nào',
   seed: 1618,
   signature: 'G06_SIG_18_SCHOOL_FRIEND',
   config: {
    lives: 5,
    rounds: [
     make6LetterRound('SCHOOL', 'Trường học', 'default', 'day', 238, 'y_x'),
     make6LetterRound('FRIEND', 'Bạn thân', 'default', 'sunset', 242, 'x_y')
    ]
   },
   testScript: spaceScript
  },
  {
   code: 'G06_L19',
   num: 19,
   stage: 4,
   isSafeIntro: false,
   origin: 'new',
   title: 'Lâu Đài Hoàng Hôn',
   goal: 'Chinh phục nhịp chạy nhanh ghép 2 từ 6 chữ ORANGE, CASTLE',
   hint: 'Còn 1 màn nữa tới Đỉnh mây! Quan sát sớm vị trí bệ di động trước mỗi cú nhảy',
   skillTag: 'G06_S4_ORANGE_CASTLE',
   skillLabel: 'Thành thạo điều hướng 6 chữ cái ở tốc độ cao trước màn chung kết',
   novelty: 'Màn áp chót tốc độ 242–246 trong ánh hoàng hôn rực rỡ',
   winRule: 'Hoàn thành 2 vòng ORANGE và CASTLE đúng thứ tự chữ cái',
   bonusRule: 'Đạt 3 sao khi không mất lượt nào',
   seed: 1619,
   signature: 'G06_SIG_19_ORANGE_CASTLE',
   config: {
    lives: 5,
    rounds: [
     make6LetterRound('ORANGE', 'Quả cam', 'apple', 'sunset', 242, 'x_y'),
     make6LetterRound('CASTLE', 'Lâu đài', 'star', 'twilight', 246, 'y_x')
    ]
   },
   testScript: spaceScript
  },
  {
   code: 'G06_L20',
   num: 20,
   stage: 4,
   isSafeIntro: false,
   origin: 'new',
   title: 'Đỉnh mây cầu vồng',
   goal: 'Vượt nhánh mây, bệ di động & nhảy liên tiếp ghép FLOWER, ROCKET',
   hint: 'Canh nhịp trên bệ mây di động ⇄ ⇅ và dùng nhảy đúp khi cần',
   skillTag: 'G06_S4_MASTER_MOVING_CHAIN',
   skillLabel: 'Phối hợp phân nhánh 2 tầng, bệ di động & nhảy liên tiếp cho từ 6 chữ',
   novelty: 'Tổng hợp toàn bộ cơ chế 4 chặng với từ tiếng Anh 6 chữ cái',
   winRule: 'Hoàn thành cả 2 vòng FLOWER và ROCKET đúng thứ tự chính tả',
   bonusRule: 'Đạt 3 sao khi không mất lượt nào',
   seed: 1620,
   signature: 'G06_SIG_20_MASTER_FLOWER_ROCKET',
   config: {
    lives: 5,
    rounds: [
     {
      word: 'FLOWER',
      meaning: 'Bông hoa',
      art: 'flower',
      theme: 'twilight',
      worldWidth: 2160,
      speed: 235,
      jumpVel: -575,
      doubleJumpVel: -500,
      gravity: 1300,
      maxJumps: 2,
      collectRadius: 54,
      spawnX: 100,
      spawnY: 468,
      goalX: 2050,
      platforms: [
       { id: 'p0', x1: -50, x2: 340, y: 468 },
       { id: 'p1', x1: 415, x2: 790, y: 468 },
       { id: 'p2_top', x1: 540, x2: 900, y: 335, tier: 1, oneWay: true },
       { id: 'p3_vy', x1: 930, x2: 1170, y: 440, moveAxis: 'y', moveAmp: 20, moveSpeed: 1.5, movePhase: 0 },
       { id: 'p4', x1: 1220, x2: 1460, y: 468 },
       { id: 'p5', x1: 1500, x2: 1620, y: 468 },
       { id: 'p6_vx', x1: 1650, x2: 1860, y: 468, moveAxis: 'x', moveAmp: 28, moveSpeed: 1.4, movePhase: 0 },
       { id: 'p7', x1: 1920, x2: 2240, y: 468 }
      ],
      letters: [
       { ch: 'F', x: 220, y: 350, tier: 0 },
       { ch: 'L', x: 635, y: 245, tier: 1 },
       { ch: 'O', x: 925, y: 245, tier: 1 },
       { ch: 'W', x: 1195, y: 290, tier: 0 },
       { ch: 'E', x: 1430, y: 348, tier: 0 },
       { ch: 'R', x: 1730, y: 348, tier: 0 }
      ]
     },
     {
      word: 'ROCKET',
      meaning: 'Tên lửa',
      art: 'rocket',
      theme: 'twilight',
      worldWidth: 2160,
      speed: 245,
      jumpVel: -575,
      doubleJumpVel: -500,
      gravity: 1300,
      maxJumps: 2,
      collectRadius: 54,
      spawnX: 100,
      spawnY: 468,
      goalX: 2050,
      platforms: [
       { id: 'p0', x1: -50, x2: 350, y: 468 },
       { id: 'p1', x1: 425, x2: 820, y: 468 },
       { id: 'p2_top', x1: 540, x2: 1050, y: 335, tier: 1, oneWay: true },
       { id: 'p3', x1: 1010, x2: 1300, y: 468 },
       { id: 'p4_vx', x1: 1355, x2: 1575, y: 468, moveAxis: 'x', moveAmp: 26, moveSpeed: 1.5, movePhase: 0 },
       { id: 'p5_vy', x1: 1620, x2: 1870, y: 445, moveAxis: 'y', moveAmp: 20, moveSpeed: 1.6, movePhase: 0 },
       { id: 'p6', x1: 1940, x2: 2240, y: 468 }
      ],
      letters: [
       { ch: 'R', x: 225, y: 348, tier: 0 },
       { ch: 'O', x: 640, y: 245, tier: 1 },
       { ch: 'C', x: 960, y: 245, tier: 1 },
       { ch: 'K', x: 1275, y: 265, tier: 0 },
       { ch: 'E', x: 1480, y: 348, tier: 0 },
       { ch: 'T', x: 1800, y: 348, tier: 0 }
      ]
     }
    ]
   },
   testScript: spaceScript
  },
  {
   code: 'G06_L21',
   num: 21,
   stage: 5,
   isSafeIntro: true,
   origin: 'new',
   title: 'Đệm Mây Bật Nảy',
   goal: 'Mở đầu Chặng 5: làm quen bệ mây bật nảy viền vàng để ghép RIVER, BEACH',
   hint: 'Mở đầu Chặng 5: chạm vào mây viền vàng thỏ sẽ tự động bật cao vút lên trời!',
   skillTag: 'G06_S5_SAFE_BOUNCE_INTRO',
   skillLabel: 'Làm quen bệ mây đàn hồi viền vàng cho từ 5 chữ cái',
   novelty: 'Mở đầu Chặng 5: giới thiệu bệ mây bật nảy tự động',
   winRule: 'Hoàn thành 2 vòng RIVER và BEACH đúng thứ tự chữ cái',
   bonusRule: 'Đạt 3 sao khi không mất lượt nào',
   seed: 1621,
   signature: 'G06_SIG_21_SAFE_RIVER_BEACH',
   config: {
    lives: 5,
    rounds: [
     make5LetterRound('RIVER', 'Dòng sông', 'boat', 'day', 236, 'bounce'),
     make5LetterRound('BEACH', 'Bãi biển', 'sun', 'day', 240, 'bounce')
    ]
   },
   testScript: spaceScript
  },
  {
   code: 'G06_L22',
   num: 22,
   stage: 5,
   isSafeIntro: false,
   origin: 'new',
   title: 'Bữa Sáng Ngọt Lành',
   goal: 'Kết hợp bệ nâng dọc và bệ bật nảy để ghép BREAD, HONEY',
   hint: 'Sau khi bật nảy từ mây vàng, có thể bấm nhảy lần nữa nếu cần chỉnh điểm đáp',
   skillTag: 'G06_S5_BREAD_HONEY',
   skillLabel: 'Phối hợp nhịp đáp từ bệ nâng dọc sang bệ bật nảy',
   novelty: 'Chủ đề đồ ăn sáng quen thuộc kết hợp bệ nâng dọc và bật nảy',
   winRule: 'Hoàn thành 2 vòng BREAD và HONEY đúng thứ tự chữ cái',
   bonusRule: 'Đạt 3 sao khi không mất lượt nào',
   seed: 1622,
   signature: 'G06_SIG_22_BREAD_HONEY',
   config: {
    lives: 5,
    rounds: [
     make5LetterRound('BREAD', 'Bánh mì', 'default', 'day', 240, 'bounce_xy'),
     make5LetterRound('HONEY', 'Mật ong', 'bee', 'sunset', 244, 'bounce_xy')
    ]
   },
   testScript: spaceScript
  },
  {
   code: 'G06_L23',
   num: 23,
   stage: 5,
   isSafeIntro: false,
   origin: 'new',
   title: 'Nhịp Đập Trái Tim',
   goal: 'Vượt chuỗi mây hai chiều ghép 2 từ 5 chữ HEART, SWEET',
   hint: 'Quan sát độ cao chữ cuối trên bệ bật nảy để căn góc bay chuẩn',
   skillTag: 'G06_S5_HEART_SWEET',
   skillLabel: 'Điều chỉnh nhịp nhảy trên chuỗi bệ động và bật nảy',
   novelty: 'Tăng nhẹ tốc độ 244–248 với bộ từ cảm xúc 5 chữ cái',
   winRule: 'Hoàn thành 2 vòng HEART và SWEET đúng thứ tự chữ cái',
   bonusRule: 'Đạt 3 sao khi không mất lượt nào',
   seed: 1623,
   signature: 'G06_SIG_23_HEART_SWEET',
   config: {
    lives: 5,
    rounds: [
     make5LetterRound('HEART', 'Trái tim', 'default', 'sunset', 244, 'xy'),
     make5LetterRound('SWEET', 'Ngọt ngào', 'flower', 'day', 248, 'bounce_xy')
    ]
   },
   testScript: spaceScript
  },
  {
   code: 'G06_L24',
   num: 24,
   stage: 5,
   isSafeIntro: false,
   origin: 'new',
   title: 'Thảo Nguyên Hoang Dã',
   goal: 'Nhảy qua thung lũng mây ghép bộ từ động vật TIGER, ZEBRA',
   hint: 'Giữ nhịp bấm ổn định khi vượt hai bệ di động liên tiếp',
   skillTag: 'G06_S5_TIGER_ZEBRA',
   skillLabel: 'Giữ nhịp chạy ổn định ở tốc độ trung bình cao',
   novelty: 'Bộ từ động vật thảo nguyên trên bầu trời nắng ấm',
   winRule: 'Hoàn thành 2 vòng TIGER và ZEBRA đúng thứ tự chữ cái',
   bonusRule: 'Đạt 3 sao khi không mất lượt nào',
   seed: 1624,
   signature: 'G06_SIG_24_TIGER_ZEBRA',
   config: {
    lives: 5,
    rounds: [
     make5LetterRound('TIGER', 'Con hổ', 'cat', 'sunset', 246, 'bounce_xy'),
     make5LetterRound('ZEBRA', 'Ngựa vằn', 'default', 'day', 250, 'xy')
    ]
   },
   testScript: spaceScript
  },
  {
   code: 'G06_L25',
   num: 25,
   stage: 5,
   isSafeIntro: false,
   origin: 'new',
   title: 'Nông Trại Trên Mây',
   goal: 'Băng qua đồng cỏ mây để ghép SHEEP, HORSE',
   hint: 'Dùng nhảy đúp đúng lúc sau khi rời tầng mây cao',
   skillTag: 'G06_S5_SHEEP_HORSE',
   skillLabel: 'Chuyển tầng mượt mà giữa bệ một chiều và bệ bật nảy',
   novelty: 'Chủ đề nông trại xanh mát với bộ từ SHEEP và HORSE',
   winRule: 'Hoàn thành 2 vòng SHEEP và HORSE đúng thứ tự chữ cái',
   bonusRule: 'Đạt 3 sao khi không mất lượt nào',
   seed: 1625,
   signature: 'G06_SIG_25_SHEEP_HORSE',
   config: {
    lives: 5,
    rounds: [
     make5LetterRound('SHEEP', 'Con cừu', 'default', 'day', 248, 'xy'),
     make5LetterRound('HORSE', 'Con ngựa', 'default', 'sunset', 252, 'bounce_xy')
    ]
   },
   testScript: spaceScript
  },
  {
   code: 'G06_L26',
   num: 26,
   stage: 5,
   isSafeIntro: false,
   origin: 'new',
   title: 'Góc Học Tập Nhỏ',
   goal: 'Vượt nhịp nhanh dần để ghép đúng 2 từ đồ vật CHAIR, TABLE',
   hint: 'Tốc độ đã lên 250+ • Canh mép mây thật sớm để không lỡ chữ',
   skillTag: 'G06_S5_CHAIR_TABLE',
   skillLabel: 'Phản xạ bật nhảy nhanh cho bộ từ đồ dùng quen thuộc',
   novelty: 'Tăng tốc độ chạy lên 250–254 với cặp từ CHAIR, TABLE',
   winRule: 'Hoàn thành 2 vòng CHAIR và TABLE đúng thứ tự chữ cái',
   bonusRule: 'Đạt 3 sao khi không mất lượt nào',
   seed: 1626,
   signature: 'G06_SIG_26_CHAIR_TABLE',
   config: {
    lives: 5,
    rounds: [
     make5LetterRound('CHAIR', 'Cái ghế', 'default', 'day', 250, 'bounce_xy'),
     make5LetterRound('TABLE', 'Cái bàn', 'default', 'day', 254, 'xy')
    ]
   },
   testScript: spaceScript
  },
  {
   code: 'G06_L27',
   num: 27,
   stage: 5,
   isSafeIntro: false,
   origin: 'new',
   title: 'Nhịp Điệu Buổi Sáng',
   goal: 'Giữ vững nhịp chạy nhanh ghép CLOCK, BRUSH',
   hint: 'Tận dụng bệ bật nảy để lấy chữ cuối trên cao thật dễ dàng',
   skillTag: 'G06_S5_CLOCK_BRUSH',
   skillLabel: 'Kiểm soát cú bật cao ở tốc độ 254–258',
   novelty: 'Thử thách tốc độ cao cuối nhóm 5 chữ cái',
   winRule: 'Hoàn thành 2 vòng CLOCK và BRUSH đúng thứ tự chữ cái',
   bonusRule: 'Đạt 3 sao khi không mất lượt nào',
   seed: 1627,
   signature: 'G06_SIG_27_CLOCK_BRUSH',
   config: {
    lives: 5,
    rounds: [
     make5LetterRound('CLOCK', 'Đồng hồ', 'sun', 'day', 254, 'xy'),
     make5LetterRound('BRUSH', 'Bàn chải', 'default', 'sunset', 258, 'bounce_xy')
    ]
   },
   testScript: spaceScript
  },
  {
   code: 'G06_L28',
   num: 28,
   stage: 5,
   isSafeIntro: false,
   origin: 'new',
   title: 'Rổ Trái Cây Tươi',
   goal: 'Mở rộng lên 6 chữ cái kèm bệ bật nảy để ghép BANANA, CARROT',
   hint: 'Quay lại tuyến đường 6 chữ cái kết hợp bệ bật nảy và bệ trượt ngang',
   skillTag: 'G06_S5_BANANA_CARROT',
   skillLabel: 'Phối hợp bệ bật nảy vào tuyến đường 6 chữ cái',
   novelty: 'Tuyến đường 6 chữ cái có thêm biến thể bệ bật nảy giữa chặng',
   winRule: 'Hoàn thành 2 vòng BANANA và CARROT đúng thứ tự chữ cái',
   bonusRule: 'Đạt 3 sao khi không mất lượt nào',
   seed: 1628,
   signature: 'G06_SIG_28_BANANA_CARROT',
   config: {
    lives: 5,
    rounds: [
     make6LetterRound('BANANA', 'Quả chuối', 'apple', 'day', 244, 'bounce_x'),
     make6LetterRound('CARROT', 'Củ cà rốt', 'default', 'sunset', 248, 'bounce_y')
    ]
   },
   testScript: spaceScript
  },
  {
   code: 'G06_L29',
   num: 29,
   stage: 5,
   isSafeIntro: false,
   origin: 'new',
   title: 'Đôi Bạn Rừng Xanh',
   goal: 'Nhảy qua tầng mây kép và bệ bật nảy ghép RABBIT, MONKEY',
   hint: 'Chú ý hai chữ liên tiếp trên tầng 1 rồi hạ tầng đón bệ bật nảy',
   skillTag: 'G06_S5_RABBIT_MONKEY',
   skillLabel: 'Làm chủ nhịp đảo tầng và bật nảy cho từ 6 chữ cái',
   novelty: 'Cặp từ động vật 6 chữ cái đầy màu sắc',
   winRule: 'Hoàn thành 2 vòng RABBIT và MONKEY đúng thứ tự chữ cái',
   bonusRule: 'Đạt 3 sao khi không mất lượt nào',
   seed: 1629,
   signature: 'G06_SIG_29_RABBIT_MONKEY',
   config: {
    lives: 5,
    rounds: [
     make6LetterRound('RABBIT', 'Con thỏ', 'default', 'day', 248, 'bounce_y'),
     make6LetterRound('MONKEY', 'Chú khỉ', 'tree', 'sunset', 252, 'bounce_x')
    ]
   },
   testScript: spaceScript
  },
  {
   code: 'G06_L30',
   num: 30,
   stage: 5,
   isSafeIntro: false,
   origin: 'new',
   title: 'Bốn Mùa Luân Chuyển',
   goal: 'Tổng kết Chặng 5: ghép bộ từ mùa nắng và tuyết SUMMER, WINTER',
   hint: 'Tổng kết Chặng 5 • Chuẩn bị bước vào thử thách 7 chữ cái ở Chặng 6!',
   skillTag: 'G06_S5_CAPSTONE_SUMMER_WINTER',
   skillLabel: 'Chốt vững kỹ năng nhảy đúp và bệ bật nảy ở tốc độ 256',
   novelty: 'Màn chốt Chặng 5 chuyển giao giữa mùa hè rực rỡ và mùa đông lung linh',
   winRule: 'Hoàn thành 2 vòng SUMMER và WINTER đúng thứ tự chữ cái',
   bonusRule: 'Đạt 3 sao khi không mất lượt nào',
   seed: 1630,
   signature: 'G06_SIG_30_SUMMER_WINTER',
   config: {
    lives: 5,
    rounds: [
     make6LetterRound('SUMMER', 'Mùa hè', 'sun', 'sunset', 252, 'bounce_x'),
     make6LetterRound('WINTER', 'Mùa đông', 'rain', 'twilight', 256, 'bounce_y')
    ]
   },
   testScript: spaceScript
  },
  {
   code: 'G06_L31',
   num: 31,
   stage: 6,
   isSafeIntro: true,
   origin: 'new',
   title: 'Đại Lộ Bảy Chữ',
   goal: 'Mở đầu Chặng 6: chinh phục tuyến đường 7 chữ cái đầu tiên RAINBOW, MORNING',
   hint: 'Mở đầu Chặng 6: đường chạy mở rộng 2480 px cho từ dài 7 chữ cái!',
   skillTag: 'G06_S6_SAFE_7LETTER_INTRO',
   skillLabel: 'Làm quen nhịp đường bay 7 chữ cái ở tốc độ vừa phải',
   novelty: 'Mở khóa thử thách 7 chữ cái với minh họa cầu vồng và mặt trời',
   winRule: 'Hoàn thành 2 vòng RAINBOW và MORNING đúng thứ tự chữ cái',
   bonusRule: 'Đạt 3 sao khi không mất lượt nào',
   seed: 1631,
   signature: 'G06_SIG_31_SAFE_RAINBOW_MORNING',
   config: {
    lives: 5,
    rounds: [
     make7LetterRound('RAINBOW', 'Cầu vồng', 'rainbow', 'day', 240, 'y_x'),
     make7LetterRound('MORNING', 'Buổi sáng', 'sun', 'day', 244, 'x_y')
    ]
   },
   testScript: spaceScript
  },
  {
   code: 'G06_L32',
   num: 32,
   stage: 6,
   isSafeIntro: false,
   origin: 'new',
   title: 'Rừng Xanh Biển Đảo',
   goal: 'Vượt nhịp chạy nhanh 6 chữ cái ghép FOREST, ISLAND',
   hint: 'Giữ nhịp nhảy đúp đều tay khi tốc độ vượt mức 254',
   skillTag: 'G06_S6_FOREST_ISLAND',
   skillLabel: 'Tăng tốc phản xạ trên đường đua 6 chữ cái kết hợp bệ động',
   novelty: 'Xen kẽ chặng 6 chữ tốc độ cao với khung cảnh rừng và đảo',
   winRule: 'Hoàn thành 2 vòng FOREST và ISLAND đúng thứ tự chữ cái',
   bonusRule: 'Đạt 3 sao khi không mất lượt nào',
   seed: 1632,
   signature: 'G06_SIG_32_FOREST_ISLAND',
   config: {
    lives: 5,
    rounds: [
     make6LetterRound('FOREST', 'Rừng xanh', 'tree', 'day', 254, 'y_x'),
     make6LetterRound('ISLAND', 'Hòn đảo', 'boat', 'sunset', 258, 'bounce_x')
    ]
   },
   testScript: spaceScript
  },
  {
   code: 'G06_L33',
   num: 33,
   stage: 6,
   isSafeIntro: false,
   origin: 'new',
   title: 'Vườn Thú Bảy Sắc',
   goal: 'Chinh phục chuỗi 7 chữ cái cùng bệ bật nảy ghép CHICKEN, DOLPHIN',
   hint: 'Quan sát bệ bật nảy ở giữa chặng để vọt lên lấy chữ cái thứ 5',
   skillTag: 'G06_S6_CHICKEN_DOLPHIN',
   skillLabel: 'Kết hợp bệ bật nảy trên đường đua dài 7 chữ cái',
   novelty: 'Giới thiệu chuỗi bật nảy trên hành trình 7 chữ cái',
   winRule: 'Hoàn thành 2 vòng CHICKEN và DOLPHIN đúng thứ tự chữ cái',
   bonusRule: 'Đạt 3 sao khi không mất lượt nào',
   seed: 1633,
   signature: 'G06_SIG_33_CHICKEN_DOLPHIN',
   config: {
    lives: 5,
    rounds: [
     make7LetterRound('CHICKEN', 'Con gà', 'bird', 'day', 244, 'bounce_chain'),
     make7LetterRound('DOLPHIN', 'Cá heo', 'fish', 'day', 248, 'y_x')
    ]
   },
   testScript: spaceScript
  },
  {
   code: 'G06_L34',
   num: 34,
   stage: 6,
   isSafeIntro: false,
   origin: 'new',
   title: 'Bảng Màu Rực Rỡ',
   goal: 'Vượt chuỗi bệ di động tốc độ cao ghép YELLOW, PURPLE',
   hint: 'Chú ý hướng mũi tên ⇄ và ⇅ để chọn thời điểm bật nhảy chuẩn',
   skillTag: 'G06_S6_YELLOW_PURPLE',
   skillLabel: 'Ổn định độ chính xác khi chuyển tiếp bệ trượt và bệ nâng',
   novelty: 'Cặp từ màu sắc YELLOW và PURPLE ở tốc độ 258–262',
   winRule: 'Hoàn thành 2 vòng YELLOW và PURPLE đúng thứ tự chữ cái',
   bonusRule: 'Đạt 3 sao khi không mất lượt nào',
   seed: 1634,
   signature: 'G06_SIG_34_YELLOW_PURPLE',
   config: {
    lives: 5,
    rounds: [
     make6LetterRound('YELLOW', 'Màu vàng', 'sun', 'day', 258, 'x_y'),
     make6LetterRound('PURPLE', 'Màu tím', 'flower', 'twilight', 262, 'bounce_y')
    ]
   },
   testScript: spaceScript
  },
  {
   code: 'G06_L35',
   num: 35,
   stage: 6,
   isSafeIntro: false,
   origin: 'new',
   title: 'Lớp Học Mơ Ước',
   goal: 'Ghép cặp từ trường học 7 chữ TEACHER, STUDENT',
   hint: 'Cẩn thận khi chuyển từ bệ bật nảy sang bệ trượt ngang ở cuối vòng',
   skillTag: 'G06_S6_TEACHER_STUDENT',
   skillLabel: 'Điều khiển nhịp bay dài với bộ từ học đường 7 chữ cái',
   novelty: 'Kết hợp bệ nâng dọc, bật nảy và trượt ngang trong cùng một vòng',
   winRule: 'Hoàn thành 2 vòng TEACHER và STUDENT đúng thứ tự chữ cái',
   bonusRule: 'Đạt 3 sao khi không mất lượt nào',
   seed: 1635,
   signature: 'G06_SIG_35_TEACHER_STUDENT',
   config: {
    lives: 5,
    rounds: [
     make7LetterRound('TEACHER', 'Cô giáo', 'default', 'day', 248, 'dual_bounce'),
     make7LetterRound('STUDENT', 'Học sinh', 'default', 'sunset', 252, 'bounce_chain')
    ]
   },
   testScript: spaceScript
  },
  {
   code: 'G06_L36',
   num: 36,
   stage: 6,
   isSafeIntro: false,
   origin: 'new',
   title: 'Hộp Bút Sắc Màu',
   goal: 'Vượt tốc độ cao 6 chữ cái ghép PENCIL, ERASER',
   hint: 'Chạm nhịp nhảy sớm hơn một chút khi thỏ chạy trên 260 px/s',
   skillTag: 'G06_S6_PENCIL_ERASER',
   skillLabel: 'Phản xạ tốc độ cao với dụng cụ học tập 6 chữ cái',
   novelty: 'Độ khó tốc độ tăng lên 262–265 ở chặng 6',
   winRule: 'Hoàn thành 2 vòng PENCIL và ERASER đúng thứ tự chữ cái',
   bonusRule: 'Đạt 3 sao khi không mất lượt nào',
   seed: 1636,
   signature: 'G06_SIG_36_PENCIL_ERASER',
   config: {
    lives: 5,
    rounds: [
     make6LetterRound('PENCIL', 'Bút chì', 'default', 'day', 262, 'bounce_x'),
     make6LetterRound('ERASER', 'Cục tẩy', 'default', 'sunset', 265, 'y_x')
    ]
   },
   testScript: spaceScript
  },
  {
   code: 'G06_L37',
   num: 37,
   stage: 6,
   isSafeIntro: false,
   origin: 'new',
   title: 'Mái Ấm Thân Thương',
   goal: 'Băng qua hành lang mây 7 chữ ghép KITCHEN, BEDROOM',
   hint: 'Giữ lại một lần nhảy đúp để phòng hờ khi tiếp đất lên bệ trượt',
   skillTag: 'G06_S6_KITCHEN_BEDROOM',
   skillLabel: 'Giữ thăng bằng trên chuỗi bệ động liên hoàn 7 chữ cái',
   novelty: 'Bộ từ ngôi nhà 7 chữ cái trên hành trình bệ động tổng hợp',
   winRule: 'Hoàn thành 2 vòng KITCHEN và BEDROOM đúng thứ tự chữ cái',
   bonusRule: 'Đạt 3 sao khi không mất lượt nào',
   seed: 1637,
   signature: 'G06_SIG_37_KITCHEN_BEDROOM',
   config: {
    lives: 5,
    rounds: [
     make7LetterRound('KITCHEN', 'Nhà bếp', 'default', 'sunset', 252, 'x_y'),
     make7LetterRound('BEDROOM', 'Phòng ngủ', 'moon', 'twilight', 256, 'dual_bounce')
    ]
   },
   testScript: spaceScript
  },
  {
   code: 'G06_L38',
   num: 38,
   stage: 6,
   isSafeIntro: false,
   origin: 'new',
   title: 'Gió Xuân Thu Sang',
   goal: 'Chinh phục nhịp chạy nhanh ghép SPRING, AUTUMN',
   hint: 'Chú ý pha nâng hạ của bệ dọc để không nhảy quá sớm',
   skillTag: 'G06_S6_SPRING_AUTUMN',
   skillLabel: 'Đọc pha chuyển động của bệ mây ở tốc độ 264–268',
   novelty: 'Hoàn thiện bộ tứ mùa cùng SPRING và AUTUMN',
   winRule: 'Hoàn thành 2 vòng SPRING và AUTUMN đúng thứ tự chữ cái',
   bonusRule: 'Đạt 3 sao khi không mất lượt nào',
   seed: 1638,
   signature: 'G06_SIG_38_SPRING_AUTUMN',
   config: {
    lives: 5,
    rounds: [
     make6LetterRound('SPRING', 'Mùa xuân', 'flower', 'day', 264, 'bounce_y'),
     make6LetterRound('AUTUMN', 'Mùa thu', 'tree', 'sunset', 268, 'x_y')
    ]
   },
   testScript: spaceScript
  },
  {
   code: 'G06_L39',
   num: 39,
   stage: 6,
   isSafeIntro: false,
   origin: 'new',
   title: 'Muông Thú Kỳ Thú',
   goal: 'Vượt chuỗi thử thách 7 chữ ghép GIRAFFE, PENGUIN',
   hint: 'Tập trung nhìn trước chữ kế tiếp hai bước để căn tầng mây chuẩn',
   skillTag: 'G06_S6_GIRAFFE_PENGUIN',
   skillLabel: 'Điều phối nhảy đúp và bật nảy ở tốc độ 256–260',
   novelty: 'Cặp từ động vật 7 chữ cái GIRAFFE và PENGUIN',
   winRule: 'Hoàn thành 2 vòng GIRAFFE và PENGUIN đúng thứ tự chữ cái',
   bonusRule: 'Đạt 3 sao khi không mất lượt nào',
   seed: 1639,
   signature: 'G06_SIG_39_GIRAFFE_PENGUIN',
   config: {
    lives: 5,
    rounds: [
     make7LetterRound('GIRAFFE', 'Hươu cao cổ', 'default', 'day', 256, 'bounce_chain'),
     make7LetterRound('PENGUIN', 'Chim cánh cụt', 'bird', 'twilight', 260, 'dual_bounce')
    ]
   },
   testScript: spaceScript
  },
  {
   code: 'G06_L40',
   num: 40,
   stage: 6,
   isSafeIntro: false,
   origin: 'new',
   title: 'Ngày Hội Bóng Bay',
   goal: 'Tổng kết Chặng 6: ghép hai từ 7 chữ BALLOON, BICYCLE',
   hint: 'Tổng kết Chặng 6 • Sắp chạm tới 10 màn cuối tốc độ siêu cao!',
   skillTag: 'G06_S6_CAPSTONE_BALLOON_BICYCLE',
   skillLabel: 'Thành thạo toàn bộ tuyến 7 chữ cái trước chặng cuối',
   novelty: 'Màn chốt Chặng 6 với bóng bay và xe đạp trên mây',
   winRule: 'Hoàn thành 2 vòng BALLOON và BICYCLE đúng thứ tự chữ cái',
   bonusRule: 'Đạt 3 sao khi không mất lượt nào',
   seed: 1640,
   signature: 'G06_SIG_40_BALLOON_BICYCLE',
   config: {
    lives: 5,
    rounds: [
     make7LetterRound('BALLOON', 'Bóng bay', 'rainbow', 'day', 260, 'y_x'),
     make7LetterRound('BICYCLE', 'Xe đạp', 'default', 'sunset', 264, 'dual_bounce')
    ]
   },
   testScript: spaceScript
  },
  {
   code: 'G06_L41',
   num: 41,
   stage: 7,
   isSafeIntro: true,
   origin: 'new',
   title: 'Chân Trời Bình Minh',
   goal: 'Mở đầu Chặng 7: bứt tốc qua bình minh và hoàng hôn ghép SUNRISE, EVENING',
   hint: 'Mở đầu Chặng 7: chặng nước rút 10 màn cuối! Giữ nhịp thật đều tay',
   skillTag: 'G06_S7_SAFE_SUNRISE_EVENING',
   skillLabel: 'Làm quen tốc độ cao của Chặng 7 trên đường đua 7 chữ cái',
   novelty: 'Mở đầu Chặng 7 với chuyển cảnh bình minh sang buổi tối đầy sao',
   winRule: 'Hoàn thành 2 vòng SUNRISE và EVENING đúng thứ tự chữ cái',
   bonusRule: 'Đạt 3 sao khi không mất lượt nào',
   seed: 1641,
   signature: 'G06_SIG_41_SAFE_SUNRISE_EVENING',
   config: {
    lives: 5,
    rounds: [
     make7LetterRound('SUNRISE', 'Bình minh', 'sun', 'sunset', 262, 'x_y'),
     make7LetterRound('EVENING', 'Buổi tối', 'moon', 'twilight', 266, 'bounce_chain')
    ]
   },
   testScript: spaceScript
  },
  {
   code: 'G06_L42',
   num: 42,
   stage: 7,
   isSafeIntro: false,
   origin: 'new',
   title: 'Ánh Nến Lung Linh',
   goal: 'Vượt tốc độ nước rút 6 chữ cái ghép CANDLE, MIRROR',
   hint: 'Nhảy ngắn gọn trên các bệ hẹp ở tốc độ gần 275 px/s',
   skillTag: 'G06_S7_CANDLE_MIRROR',
   skillLabel: 'Phản xạ tốc độ siêu nhanh trên bệ trượt và bệ bật nảy',
   novelty: 'Đẩy tốc độ chặng 6 chữ lên mức 270–274',
   winRule: 'Hoàn thành 2 vòng CANDLE và MIRROR đúng thứ tự chữ cái',
   bonusRule: 'Đạt 3 sao khi không mất lượt nào',
   seed: 1642,
   signature: 'G06_SIG_42_CANDLE_MIRROR',
   config: {
    lives: 5,
    rounds: [
     make6LetterRound('CANDLE', 'Ngọn nến', 'star', 'twilight', 270, 'bounce_x'),
     make6LetterRound('MIRROR', 'Chiếc gương', 'default', 'twilight', 274, 'bounce_y')
    ]
   },
   testScript: spaceScript
  },
  {
   code: 'G06_L43',
   num: 43,
   stage: 7,
   isSafeIntro: false,
   origin: 'new',
   title: 'Đêm Hội Đèn Lồng',
   goal: 'Bay qua bầu trời đêm sao ghép LANTERN, CRYSTAL',
   hint: 'Canh nhịp chạm bệ bật nảy để đón chữ trên cao mà không bị lố đà',
   skillTag: 'G06_S7_LANTERN_CRYSTAL',
   skillLabel: 'Kiểm soát quỹ đạo bay sau bật nảy ở tốc độ 266–270',
   novelty: 'Khung cảnh đêm lấp lánh với bộ từ LANTERN và CRYSTAL',
   winRule: 'Hoàn thành 2 vòng LANTERN và CRYSTAL đúng thứ tự chữ cái',
   bonusRule: 'Đạt 3 sao khi không mất lượt nào',
   seed: 1643,
   signature: 'G06_SIG_43_LANTERN_CRYSTAL',
   config: {
    lives: 5,
    rounds: [
     make7LetterRound('LANTERN', 'Đèn lồng', 'star', 'twilight', 266, 'dual_bounce'),
     make7LetterRound('CRYSTAL', 'Pha lê', 'star', 'twilight', 270, 'y_x')
    ]
   },
   testScript: spaceScript
  },
  {
   code: 'G06_L44',
   num: 44,
   stage: 7,
   isSafeIntro: false,
   origin: 'new',
   title: 'Băng Giá Và Núi Lửa',
   goal: 'Chinh phục tuyến đường đối lập ghép ICEBERG, VOLCANO',
   hint: 'Thỏ chạy nhanh hơn • Bấm nhảy trước mép khe khoảng nửa giây',
   skillTag: 'G06_S7_ICEBERG_VOLCANO',
   skillLabel: 'Chuyển trạng thái nhịp nhanh trên bệ di động liên tiếp',
   novelty: 'Hai kỳ quan thiên nhiên hùng vĩ ICEBERG và VOLCANO',
   winRule: 'Hoàn thành 2 vòng ICEBERG và VOLCANO đúng thứ tự chữ cái',
   bonusRule: 'Đạt 3 sao khi không mất lượt nào',
   seed: 1644,
   signature: 'G06_SIG_44_ICEBERG_VOLCANO',
   config: {
    lives: 5,
    rounds: [
     make7LetterRound('ICEBERG', 'Tảng băng', 'rain', 'day', 268, 'bounce_chain'),
     make7LetterRound('VOLCANO', 'Núi lửa', 'rocket', 'sunset', 272, 'dual_bounce')
    ]
   },
   testScript: spaceScript
  },
  {
   code: 'G06_L45',
   num: 45,
   stage: 7,
   isSafeIntro: false,
   origin: 'new',
   title: 'Thư Viện Tri Thức',
   goal: 'Ghép chuẩn từng chữ cái trong bộ từ học thuật LIBRARY, SCIENCE',
   hint: 'Để ý thứ tự từng chữ cái giống nhau trong LIBRARY và SCIENCE',
   skillTag: 'G06_S7_LIBRARY_SCIENCE',
   skillLabel: 'Giữ chính xác chính tả từ khó 7 chữ ở tốc độ cao',
   novelty: 'Bộ từ tri thức LIBRARY và SCIENCE trên bầu trời hoàng hôn',
   winRule: 'Hoàn thành 2 vòng LIBRARY và SCIENCE đúng thứ tự chữ cái',
   bonusRule: 'Đạt 3 sao khi không mất lượt nào',
   seed: 1645,
   signature: 'G06_SIG_45_LIBRARY_SCIENCE',
   config: {
    lives: 5,
    rounds: [
     make7LetterRound('LIBRARY', 'Thư viện', 'default', 'day', 270, 'x_y'),
     make7LetterRound('SCIENCE', 'Khoa học', 'rocket', 'twilight', 274, 'dual_bounce')
    ]
   },
   testScript: spaceScript
  },
  {
   code: 'G06_L46',
   num: 46,
   stage: 7,
   isSafeIntro: false,
   origin: 'new',
   title: 'Phi Trường Trên Mây',
   goal: 'Cất cánh qua chuỗi bệ động tốc độ cao ghép AIRPORT, STADIUM',
   hint: 'Dùng nhảy đúp đúng nhịp khi qua hai bệ di chuyển ngược hướng',
   skillTag: 'G06_S7_AIRPORT_STADIUM',
   skillLabel: 'Làm chủ nhịp chuyển bệ tốc độ 272–276',
   novelty: 'Chủ đề công trình hiện đại AIRPORT và STADIUM',
   winRule: 'Hoàn thành 2 vòng AIRPORT và STADIUM đúng thứ tự chữ cái',
   bonusRule: 'Đạt 3 sao khi không mất lượt nào',
   seed: 1646,
   signature: 'G06_SIG_46_AIRPORT_STADIUM',
   config: {
    lives: 5,
    rounds: [
     make7LetterRound('AIRPORT', 'Sân bay', 'rocket', 'day', 272, 'bounce_chain'),
     make7LetterRound('STADIUM', 'Sân vận động', 'sun', 'sunset', 276, 'y_x')
    ]
   },
   testScript: spaceScript
  },
  {
   code: 'G06_L47',
   num: 47,
   stage: 7,
   isSafeIntro: false,
   origin: 'new',
   title: 'Gia Đình Ấm Áp',
   goal: 'Vượt nhịp nhanh ghép cặp từ gia đình BROTHER, GRANDMA',
   hint: 'Còn 3 màn nữa là về đích toàn Đảo 6! Tập trung giữ đủ 5 lượt nhé',
   skillTag: 'G06_S7_BROTHER_GRANDMA',
   skillLabel: 'Ổn định phản xạ ở ngưỡng tốc độ 274–278',
   novelty: 'Bộ từ gia đình thân thuộc BROTHER và GRANDMA',
   winRule: 'Hoàn thành 2 vòng BROTHER và GRANDMA đúng thứ tự chữ cái',
   bonusRule: 'Đạt 3 sao khi không mất lượt nào',
   seed: 1647,
   signature: 'G06_SIG_47_BROTHER_GRANDMA',
   config: {
    lives: 5,
    rounds: [
     make7LetterRound('BROTHER', 'Anh trai', 'default', 'day', 274, 'dual_bounce'),
     make7LetterRound('GRANDMA', 'Bà nội', 'flower', 'sunset', 278, 'x_y')
    ]
   },
   testScript: spaceScript
  },
  {
   code: 'G06_L48',
   num: 48,
   stage: 7,
   isSafeIntro: false,
   origin: 'new',
   title: 'Lễ Hội Mùa Thu',
   goal: 'Chạy nước rút ghép POPCORN, PUMPKIN giữa bầu trời đêm hội',
   hint: 'Canh chuẩn pha bệ bật nảy để không bỏ sót chữ cái thứ 6',
   skillTag: 'G06_S7_POPCORN_PUMPKIN',
   skillLabel: 'Phản xạ chính xác trên bệ bật nảy ở tốc độ 276–280',
   novelty: 'Khung cảnh lễ hội rực rỡ với POPCORN và PUMPKIN',
   winRule: 'Hoàn thành 2 vòng POPCORN và PUMPKIN đúng thứ tự chữ cái',
   bonusRule: 'Đạt 3 sao khi không mất lượt nào',
   seed: 1648,
   signature: 'G06_SIG_48_POPCORN_PUMPKIN',
   config: {
    lives: 5,
    rounds: [
     make7LetterRound('POPCORN', 'Bắp rang', 'star', 'sunset', 276, 'bounce_chain'),
     make7LetterRound('PUMPKIN', 'Bí ngô', 'default', 'twilight', 280, 'dual_bounce')
    ]
   },
   testScript: spaceScript
  },
  {
   code: 'G06_L49',
   num: 49,
   stage: 7,
   isSafeIntro: false,
   origin: 'new',
   title: 'Kho Báu Sấm Sét',
   goal: 'Màn áp chót tốc độ đỉnh cao ghép DIAMOND, THUNDER',
   hint: 'Chỉ còn 1 màn cuối cùng! Giữ thật chắc nhịp nhảy đúp qua các bệ trượt',
   skillTag: 'G06_S7_DIAMOND_THUNDER',
   skillLabel: 'Chinh phục nhịp chạy áp chót 278–282 qua bệ động liên hoàn',
   novelty: 'Màn thử thách áp chót với viên kim cương và tiếng sấm vang',
   winRule: 'Hoàn thành 2 vòng DIAMOND và THUNDER đúng thứ tự chữ cái',
   bonusRule: 'Đạt 3 sao khi không mất lượt nào',
   seed: 1649,
   signature: 'G06_SIG_49_DIAMOND_THUNDER',
   config: {
    lives: 5,
    rounds: [
     make7LetterRound('DIAMOND', 'Kim cương', 'star', 'twilight', 278, 'y_x'),
     make7LetterRound('THUNDER', 'Tiếng sấm', 'rain', 'twilight', 282, 'dual_bounce')
    ]
   },
   testScript: spaceScript
  },
  {
   code: 'G06_L50',
   num: 50,
   stage: 7,
   isSafeIntro: false,
   origin: 'new',
   title: 'Khúc Khải Hoàn Mây Trời',
   goal: 'Màn chung kết 50: vượt đỉnh mây tối thượng ghép JOURNEY, VICTORY',
   hint: 'Màn 50 Chung kết • Phối hợp tất cả kỹ năng nhảy đúp, tụt tầng, bệ trượt và bật nảy!',
   skillTag: 'G06_S7_FINAL_JOURNEY_VICTORY',
   skillLabel: 'Làm chủ tuyệt đối mọi cơ chế Đảo 6 ở tốc độ 280–284',
   novelty: 'Chung kết Đảo 06 với 2 từ 7 chữ ý nghĩa JOURNEY và VICTORY',
   winRule: 'Hoàn thành cả 2 vòng JOURNEY và VICTORY đúng thứ tự chữ cái và về đích',
   bonusRule: 'Đạt 3 sao khi không mất lượt nào',
   seed: 1650,
   signature: 'G06_SIG_50_FINAL_JOURNEY_VICTORY',
   config: {
    lives: 5,
    rounds: [
     make7LetterRound('JOURNEY', 'Hành trình', 'rainbow', 'twilight', 280, 'bounce_chain'),
     make7LetterRound('VICTORY', 'Chiến thắng', 'rocket', 'twilight', 284, 'dual_bounce')
    ]
   },
   testScript: spaceScript
  }
 ];

 // =========================================================================
 // ĐẢO 07 — SÂN KHẤU GẤU HỒNG: đủ 50 màn (1..50), giai điệu từ 3 lên 8 nốt
 // =========================================================================
 const BEAR_SONGS_RAW = [
  { num: 1,  stage: 1, noteRange: 3, title: 'Ba Nốt Mở Màn',        subtitle: 'Three-Note Warmup',     bpm: 82,  pattern: '123-321-11223-2-123-321-13221---' },
  { num: 2,  stage: 1, noteRange: 3, title: 'Bước Chân Gấu Nhỏ',     subtitle: 'Little Bear March',     bpm: 86,  pattern: '1122332-32123-1-1122332-32121---' },
  { num: 3,  stage: 1, noteRange: 3, title: 'Cánh Đồng Hoa Nắng',    subtitle: 'Sunny Meadow',          bpm: 90,  pattern: '321-233-222-333-321-233-22321---' },
  { num: 4,  stage: 1, noteRange: 4, title: 'Tiếng Chuông Ban Mai',   subtitle: 'Morning Chimes',        bpm: 88,  pattern: '12355321-1353212-12355321-32151---' },
  { num: 5,  stage: 1, noteRange: 4, title: 'Suối Hát Trên Đồi',     subtitle: 'Hillside Brook',        bpm: 92,  pattern: '12344321-2344321-1234432-34321---' },
  { num: 6,  stage: 2, noteRange: 4, title: 'Cừu con của Mary',      subtitle: 'Mary Had a Little Lamb',bpm: 100, pattern: '3212333-222-355-3212333322321---' },
  { num: 7,  stage: 2, noteRange: 5, title: 'Gió Thổi Đồi Thông',    subtitle: 'Pine Hill Breeze',      bpm: 92,  pattern: '12345-54321-1353421-3455432-321---' },
  { num: 8,  stage: 2, noteRange: 5, title: 'Trăng Rằm Soi Bóng',    subtitle: 'Moonlit Pond',          bpm: 94,  pattern: '356-653-235321-356-653-23521---' },
  { num: 9,  stage: 2, noteRange: 5, title: 'Chuông ngân vang',      subtitle: 'Jingle Bells',          bpm: 110, pattern: '333-333-35,1,23---4444433,3,332232-5-333-333-35,1,23---4444433,3,355421---' },
  { num: 10, stage: 2, noteRange: 5, title: 'Khúc hoan ca',          subtitle: 'Beethoven',             bpm: 100, pattern: '3345543211233.2,2-3345543211232.1,1-' },
  { num: 11, stage: 3, noteRange: 6, title: 'Kìa ngôi sao',          subtitle: 'Twinkle, Twinkle',      bpm: 96,  pattern: '1155665-4433221-5544332-5544332-1155665-4433221-' },
  { num: 12, stage: 3, noteRange: 6, title: 'Cầu Luân Đôn',          subtitle: 'London Bridge',         bpm: 98,  pattern: '5.6,54345-234-345-5.6,54345-2-5-31--' },
  { num: 13, stage: 3, noteRange: 6, title: 'Chuyến Tàu Mùa Hè',     subtitle: 'Summer Train',          bpm: 100, pattern: '1235653-4324321-1235653-54321651-' },
  { num: 14, stage: 3, noteRange: 6, title: 'Vũ Điệu Cầu Vồng',      subtitle: 'Rainbow Waltz',         bpm: 104, pattern: '3456543-2345432-1356531-43251---' },
  { num: 15, stage: 3, noteRange: 7, title: 'Sáo Trúc Bên Sông',     subtitle: 'Riverside Flute',       bpm: 98,  pattern: '1234567-7654321-3576543-4567531-' },
  { num: 16, stage: 4, noteRange: 7, title: 'Đêm Hội Hoa Đăng',      subtitle: 'Lantern Festival',      bpm: 102, pattern: '5675345-6765432-1357654-345721--' },
  { num: 17, stage: 4, noteRange: 7, title: 'Cánh Diều No Gió',      subtitle: 'Soaring Kite',          bpm: 106, pattern: '357-654-3456765-246-543-23457531-' },
  { num: 18, stage: 4, noteRange: 8, title: 'Thang Âm Ngân Vang',    subtitle: 'Eight-Note Cascade',    bpm: 96,  pattern: '12345678-87654321-1358753-46875321-' },
  { num: 19, stage: 4, noteRange: 8, title: 'Niềm vui đến rồi',      subtitle: 'Joy to the World',      bpm: 86,  pattern: '8-7.6,5-4-3-2-1---5-6-6-7-7-8---887654.3,887654.3,' },
  { num: 20, stage: 4, noteRange: 8, title: 'Gala Gấu Hồng',         subtitle: 'Pink Bear Grand Gala',  bpm: 108, pattern: '1358-8765-4687543-24687654-3587654321---' },
  { num: 21, stage: 5, noteRange: 5, title: 'Ngôi Nhà Nhỏ Xinh',     subtitle: 'Cozy Little Cottage',   bpm: 96,  pattern: '135-531-2454321-135-531-2354321---' },
  { num: 22, stage: 5, noteRange: 5, title: 'Đàn Vịt Con Bơi Lội',   subtitle: 'Little Ducklings',      bpm: 100, pattern: '12345-5-44443-3-22221---12345-5-44332-1---' },
  { num: 23, stage: 5, noteRange: 6, title: 'Đoàn Tàu Xuyên Đêm',    subtitle: 'Midnight Express',      bpm: 104, pattern: '1,1,35653-2,2,46542-1,1,35653-54321---' },
  { num: 24, stage: 5, noteRange: 5, title: 'Nhịp Cầu Tre Làng',     subtitle: 'Village Bamboo Bridge', bpm: 102, pattern: '565321-235321-5653235-65321---' },
  { num: 25, stage: 5, noteRange: 6, title: 'Khúc Hát Ru Em',        subtitle: 'Gentle Lullaby',        bpm: 94,  pattern: '3,3,5-3,3,5-3,5,65432-2,3,422,3,4-2,4,65451---' },
  { num: 26, stage: 5, noteRange: 6, title: 'Anh Em Một Nhà',        subtitle: 'Frere Jacques',         bpm: 108, pattern: '12311231-345-345-5,6,5,4,31-5,6,5,4,31-151-151---' },
  { num: 27, stage: 5, noteRange: 6, title: 'Hành Khúc Thiếu Nhi',   subtitle: 'Children March',        bpm: 110, pattern: '1.2,3565-432431-1.2,3565-42531---' },
  { num: 28, stage: 5, noteRange: 7, title: 'Chú Cáo Nhanh Trí',     subtitle: 'Clever Little Fox',     bpm: 104, pattern: '1357653-2465432-1357654-3575321-' },
  { num: 29, stage: 5, noteRange: 7, title: 'Mùa Xuân Đang Tới',     subtitle: 'Spring Is Here',        bpm: 106, pattern: '3567-7653-4567654-3576543-2465321-' },
  { num: 30, stage: 5, noteRange: 7, title: 'Khúc Ca Hè Về',         subtitle: 'Summer Breeze Chorus',  bpm: 112, pattern: '5,6,75345-6,7,65432-1357654-3456751---' },
  { num: 31, stage: 6, noteRange: 7, title: 'Khu Vườn Hoa Cúc',      subtitle: 'Daisy Garden',          bpm: 100, pattern: '3.4,5675-6.5,4324-1.2,3576-54321---' },
  { num: 32, stage: 6, noteRange: 8, title: 'Chúc Mừng Sinh Nhật',   subtitle: 'Happy Birthday',        bpm: 104, pattern: '1,1,2143-1,1,2154-1,1,86432-7,7,6454---' },
  { num: 33, stage: 6, noteRange: 6, title: 'Chèo Thuyền Ra Khơi',   subtitle: 'Row Your Boat',         bpm: 108, pattern: '1-1-1.2,3-3.2,3.4,5--8,8,8,5,5,5,3,3,3,1,1,1,5.4,3.2,1---' },
  { num: 34, stage: 6, noteRange: 7, title: 'Bướm Bay Vườn Hoa',     subtitle: 'Garden Butterfly',      bpm: 112, pattern: '3575642-1357653-4675351-2467531-' },
  { num: 35, stage: 6, noteRange: 8, title: 'Đêm Sao An Lành',       subtitle: 'Starry Peaceful Night', bpm: 92,  pattern: '5.6,53-5.6,53-8-86-7-75-6-68.7,65.6,53-421---' },
  { num: 36, stage: 6, noteRange: 8, title: 'Cánh Chim Hải Âu',      subtitle: 'Seagull Flight',        bpm: 110, pattern: '1358765-4687654-3586452-1358531-' },
  { num: 37, stage: 6, noteRange: 8, title: 'Nhịp Trống Khai Trường',subtitle: 'School Drumbeat',       bpm: 114, pattern: '1,1,3,5,8-7,6,5-4,4,6,8,765-3,5,8,7,654321---' },
  { num: 38, stage: 6, noteRange: 8, title: 'Dòng Suối Pha Lê',      subtitle: 'Crystal Stream',        bpm: 108, pattern: '87654321-2345678-86423578-53158---' },
  { num: 39, stage: 6, noteRange: 8, title: 'Chú Mèo Đi Hia',        subtitle: 'Puss in Boots',         bpm: 116, pattern: '1,3,5,8,765-4,6,8,7,654-3,5,7,8,6543-2468531-' },
  { num: 40, stage: 6, noteRange: 8, title: 'Vũ Hội Mùa Thu',        subtitle: 'Autumn Masquerade',     bpm: 118, pattern: '5.6,785-4.5,674-3.4,568765-46875321---' },
  { num: 41, stage: 7, noteRange: 8, title: 'Sân Khấu Ánh Sao',      subtitle: 'Starlight Stage',       bpm: 112, pattern: '1358-531-2468-642-3578-8765-46875321-' },
  { num: 42, stage: 7, noteRange: 8, title: 'Hành Tinh Xanh',        subtitle: 'Blue Planet Waltz',     bpm: 116, pattern: '158-765-468-753-246-543-13587651-' },
  { num: 43, stage: 7, noteRange: 8, title: 'Bình Minh Trên Biển',   subtitle: 'Ocean Sunrise',         bpm: 120, pattern: '3,5,8,7,6543-2,4,6,8,7654-5,6,7,8,8765-432158---' },
  { num: 44, stage: 7, noteRange: 8, title: 'Cơn Mưa Pha Lê',        subtitle: 'Crystal Raindrops',     bpm: 118, pattern: '8,7,6,5,4,3,2,1-1,3,5,8,6,4,2,5-8,6,4,7,5,3,1,8---' },
  { num: 45, stage: 7, noteRange: 8, title: 'Cỗ Xe Tuần Lộc',        subtitle: 'Reindeer Sleigh',       bpm: 122, pattern: '3,3,5,8,7,5,6-4,4,6,8,7,6,5-3,5,8,7,6,5,4,3-2,4,6,7,8,5,3,1---' },
  { num: 46, stage: 7, noteRange: 8, title: 'Đỉnh Núi Tuyết Trắng',  subtitle: 'Snowy Summit',          bpm: 120, pattern: '1.3,5.8,765-2.4,6.8,753-1.5,8.7,6543-2468531---' },
  { num: 47, stage: 7, noteRange: 8, title: 'Phi Thuyền Ngân Hà',    subtitle: 'Galaxy Cruiser',        bpm: 124, pattern: '1,5,8,5,6,4,5,3-2,6,8,6,7,5,6,4-3,5,7,8,8,7,6,5-4,6,8,7,5,3,1---' },
  { num: 48, stage: 7, noteRange: 8, title: 'Hợp Xướng Mùa Xuân',    subtitle: 'Spring Symphony',       bpm: 125, pattern: '3,4,5,8,7,6,5,4-3,5,6,8,7,5,4,3-2,4,6,8,7,6,5,4-3,5,8,7,5,3,1---' },
  { num: 49, stage: 7, noteRange: 8, title: 'Pháo Hoa Đêm Hội',      subtitle: 'Festival Fireworks',    bpm: 126, pattern: '8,8,5,3,8,8,5,3-6,7,8,6,5,4,3,2-1,3,5,8,7,6,5,8-4,6,8,7,5,3,1---' },
  { num: 50, stage: 7, noteRange: 8, title: 'Đại Nhạc Hội Tri Thức', subtitle: 'Grand Knowledge Finale',bpm: 128, pattern: '1,3,5,8,8,7,6,5-4,6,8,7,6,5,4,3-2,4,6,8,7,5,6,4-3,5,8,7,6,5,4,3,2,1,5,8---' }
 ];

 window.EXTRA_BEAR_STAGE_LEVELS = BEAR_SONGS_RAW.map((s) => {
  const used = Array.from(new Set(s.pattern.match(/[1-8]/g).map(Number))).sort((a, b) => a - b);
  return {
   num: s.num,
   code: 'G07_L' + String(s.num).padStart(2, '0'),
   stage: s.stage,
   title: s.title,
   subtitle: s.subtitle,
   bpm: s.bpm,
   pattern: s.pattern,
   noteRange: s.noteRange,
   distinctNotes: used,
   song: [s.title, s.subtitle, s.bpm, s.pattern],
   goal: `Đàn đúng nhịp bài "${s.title}" sử dụng ${s.noteRange} nốt nhạc`,
   hint: 'Bấm phím A S D F G H J K hoặc 1–8 trùng lúc nốt rơi vào vạch sáng!',
   seed: 1700 + s.num
  };
 });

 // =========================================================================
 // BẢNG TIÊU ĐỀ TIẾNG VIỆT CHO CÁC ĐẢO 0, 5, 6 (50 MÀN), 7 (50 MÀN), 9
 // =========================================================================
 window.EXTRA_CATALOG_TITLES = {
  0: {
   1: 'Vịnh Yên Bình',
   2: 'Eo Biển Ba Xoáy',
   3: 'Vòng Xoáy Bốn Bề',
   4: 'Vịnh Sao Biển',
   5: 'Đón Bè Tròn Mười',
   6: 'Đầm Sen Vàng',
   7: 'Lạch Nước Xanh',
   8: 'Kênh Dừa Xanh',
   9: 'Rừng Đước Uốn Lượn',
   10: 'Luồng Nước Đôi',
   11: 'Cửa Biển Hải Đăng',
   12: 'Vịnh Đá Ngầm',
   13: 'Eo Biển Triều Rút',
   14: 'Cảng Gió Chướng',
   15: 'Bến Sông Mùa Lũ',
   16: 'Đảo San Hô Kép',
   17: 'Vùng Xoáy Hải Lưu',
   18: 'Kênh Đào Thủy Triều',
   19: 'Cửa Vịnh Bão Tố',
   20: 'Đại Vịnh Thủy Triều'
  },
  5: {
   1: 'Vườn nắng đầu tiên',
   2: 'Nhịp Gieo Đều Tay',
   3: 'Luống Hoa Bậc Thang',
   4: 'Làn Gió Nhẹ Đầu Mùa',
   5: 'Vườn Cải Xanh Mát',
   6: 'Mái Che Vườn Nắng',
   7: 'Gió Ngược Triền Đồi',
   8: 'Hai Nhịp Vượt Tán',
   9: 'Thung Lũng Bốn Chậu',
   10: 'Gió đổi chiều',
   11: 'Chậu Trượt Đường Ray',
   12: 'Thang Nâng Hạt Nắng',
   13: 'Song Mái Che Vườn',
   14: 'Cơn Gió Chập Chờn',
   15: 'Vườn Treo Gió Mạnh',
   16: 'Khúc Dạo Gió Đêm',
   17: 'Đài Hoa Hai Tầng',
   18: 'Gió Lốc Thảo Nguyên',
   19: 'Vườn Mây Hoàng Hôn',
   20: 'Vườn mây lướt gió'
  },
  6: {
   1: 'Nhảy mây đón chữ',
   2: 'Đồi Mây Ban Mai',
   3: 'Khe Gió Nhẹ Nhàng',
   4: 'Sắc Mây Hoàng Hôn',
   5: 'Cánh Đồng Mây Trắng',
   6: 'Đôi Cánh Nhảy Đúp',
   7: 'Vườn Mây Bốn Chữ',
   8: 'Bầu Trời Chim Ca',
   9: 'Hành Lang Mây Gió',
   10: 'Nhánh mây hai tầng',
   11: 'Vườn Mây Năm Chữ',
   12: 'Bệ Mây Trượt Ngang',
   13: 'Thang Mây Nhịp Nhàng',
   14: 'Mây Trôi Hai Chiều',
   15: 'Gió Chiều Chặng Ba',
   16: 'Chân Trời Sáu Chữ',
   17: 'Khu Vườn Cổ Tích',
   18: 'Ngôi Trường Trên Mây',
   19: 'Lâu Đài Hoàng Hôn',
   20: 'Đỉnh mây cầu vồng',
   21: 'Đệm Mây Bật Nảy',
   22: 'Bữa Sáng Ngọt Lành',
   23: 'Nhịp Đập Trái Tim',
   24: 'Thảo Nguyên Hoang Dã',
   25: 'Nông Trại Trên Mây',
   26: 'Góc Học Tập Nhỏ',
   27: 'Nhịp Điệu Buổi Sáng',
   28: 'Rổ Trái Cây Tươi',
   29: 'Đôi Bạn Rừng Xanh',
   30: 'Bốn Mùa Luân Chuyển',
   31: 'Đại Lộ Bảy Chữ',
   32: 'Rừng Xanh Biển Đảo',
   33: 'Vườn Thú Bảy Sắc',
   34: 'Bảng Màu Rực Rỡ',
   35: 'Lớp Học Mơ Ước',
   36: 'Hộp Bút Sắc Màu',
   37: 'Mái Ấm Thân Thương',
   38: 'Gió Xuân Thu Sang',
   39: 'Muông Thú Kỳ Thú',
   40: 'Ngày Hội Bóng Bay',
   41: 'Chân Trời Bình Minh',
   42: 'Ánh Nến Lung Linh',
   43: 'Đêm Hội Đèn Lồng',
   44: 'Băng Giá Và Núi Lửa',
   45: 'Thư Viện Tri Thức',
   46: 'Phi Trường Trên Mây',
   47: 'Gia Đình Ấm Áp',
   48: 'Lễ Hội Mùa Thu',
   49: 'Kho Báu Sấm Sét',
   50: 'Khúc Khải Hoàn Mây Trời'
  },
  7: {
   1: 'Ba Nốt Mở Màn',
   2: 'Bước Chân Gấu Nhỏ',
   3: 'Cánh Đồng Hoa Nắng',
   4: 'Tiếng Chuông Ban Mai',
   5: 'Suối Hát Trên Đồi',
   6: 'Cừu con của Mary',
   7: 'Gió Thổi Đồi Thông',
   8: 'Trăng Rằm Soi Bóng',
   9: 'Chuông ngân vang',
   10: 'Khúc hoan ca',
   11: 'Kìa ngôi sao',
   12: 'Cầu Luân Đôn',
   13: 'Chuyến Tàu Mùa Hè',
   14: 'Vũ Điệu Cầu Vồng',
   15: 'Sáo Trúc Bên Sông',
   16: 'Đêm Hội Hoa Đăng',
   17: 'Cánh Diều No Gió',
   18: 'Thang Âm Ngân Vang',
   19: 'Niềm vui đến rồi',
   20: 'Gala Gấu Hồng',
   21: 'Ngôi Nhà Nhỏ Xinh',
   22: 'Đàn Vịt Con Bơi Lội',
   23: 'Đoàn Tàu Xuyên Đêm',
   24: 'Nhịp Cầu Tre Làng',
   25: 'Khúc Hát Ru Em',
   26: 'Anh Em Một Nhà',
   27: 'Hành Khúc Thiếu Nhi',
   28: 'Chú Cáo Nhanh Trí',
   29: 'Mùa Xuân Đang Tới',
   30: 'Khúc Ca Hè Về',
   31: 'Khu Vườn Hoa Cúc',
   32: 'Chúc Mừng Sinh Nhật',
   33: 'Chèo Thuyền Ra Khơi',
   34: 'Bướm Bay Vườn Hoa',
   35: 'Đêm Sao An Lành',
   36: 'Cánh Chim Hải Âu',
   37: 'Nhịp Trống Khai Trường',
   38: 'Dòng Suối Pha Lê',
   39: 'Chú Mèo Đi Hia',
   40: 'Vũ Hội Mùa Thu',
   41: 'Sân Khấu Ánh Sao',
   42: 'Hành Tinh Xanh',
   43: 'Bình Minh Trên Biển',
   44: 'Cơn Mưa Pha Lê',
   45: 'Cỗ Xe Tuần Lộc',
   46: 'Đỉnh Núi Tuyết Trắng',
   47: 'Phi Thuyền Ngân Hà',
   48: 'Hợp Xướng Mùa Xuân',
   49: 'Pháo Hoa Đêm Hội',
   50: 'Đại Nhạc Hội Tri Thức'
  },
  9: {
   1: 'Vườn sao phân số',
   2: 'Tháp sao phần tư',
   3: 'Hai cột ngân hà',
   4: 'Cánh Sao Đệm Nảy',
   5: 'Vòng cung đệm nảy',
   6: 'Khay ghép đơn vị',
   7: 'Nhịp Ghép Hai Cánh',
   8: 'Khiên V phân số',
   9: 'Ba Nhịp Phân Số',
   10: 'Ghép mảnh vượt rào',
   11: 'Cổng dịch chuyển',
   12: 'Song Cổng Đổi Chiều',
   13: 'Cổng Xoay Bốn Hướng',
   14: 'Mạng Nhện Phần Năm',
   15: 'Cổng xoay phân số',
   16: 'Vòm Đôi Dịch Chuyển',
   17: 'Quỹ Đạo Tam Giác',
   18: 'Pháo Đài Sao Đêm',
   19: 'Vành Đai Sao Chổi',
   20: 'Đại ngân hà 5/5'
  }
 };
})();

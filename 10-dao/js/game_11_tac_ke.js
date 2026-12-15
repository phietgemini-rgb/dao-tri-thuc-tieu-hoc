/* ============================================================================
 * DAO_TRI_THUC — Đảo 12 (Game 11): Họa Sĩ Tắc Kè
 * Pha màu cơ bản, hòa sắc ngụy trang & tương phản ánh sáng (50 màn G11_L01..G11_L50)
 * Đồng bộ 100% API Canvas 2D của 10-dao/man.html
 * ============================================================================ */
(() => {
 'use strict';

 // Mã màu bitmask: 0=Trắng, 1=Đỏ, 2=Vàng, 4=Lam, 3=Cam, 6=Xanh lá, 5=Tím, 7=Xám xỉn
 const COLOR_META = {
  0: { id: 'white',  name: 'Trắng',   hex: '#f8fafc', dark: '#cbd5e1', light: '#ffffff', ink: '#334155', recipe: 'Vòi sương' },
  1: { id: 'red',    name: 'Đỏ',      hex: '#ef4444', dark: '#b91c1c', light: '#fca5a5', ink: '#ffffff', recipe: 'Đỏ' },
  2: { id: 'yellow', name: 'Vàng',    hex: '#facc15', dark: '#ca8a04', light: '#fef08a', ink: '#422006', recipe: 'Vàng' },
  4: { id: 'blue',   name: 'Lam',     hex: '#2563eb', dark: '#1d4ed8', light: '#93c5fd', ink: '#ffffff', recipe: 'Lam' },
  3: { id: 'orange', name: 'Cam',     hex: '#f97316', dark: '#c2410c', light: '#fdba74', ink: '#ffffff', recipe: 'Đỏ + Vàng' },
  6: { id: 'green',  name: 'Xanh lá', hex: '#22c55e', dark: '#15803d', light: '#86efac', ink: '#ffffff', recipe: 'Vàng + Lam' },
  5: { id: 'purple', name: 'Tím',     hex: '#9333ea', dark: '#6b21a8', light: '#d8b4fe', ink: '#ffffff', recipe: 'Đỏ + Lam' },
  7: { id: 'mud',    name: 'Xám xỉn', hex: '#78716c', dark: '#44403c', light: '#a8a29e', ink: '#ffffff', recipe: 'Cần rửa!' }
 };

 const BASE_MASKS = [1, 2, 4];

 function mixColorState(state, dropMask) {
  if (!BASE_MASKS.includes(dropMask)) return state;
  if (state.mask === 0) {
   return { mask: dropMask, slots: [dropMask, 0] };
  }
  if (state.mask === 7) {
   return { mask: 7, slots: [...state.slots] };
  }
  // Chạm lại chính màu đang có (cơ bản hoặc thành phần đã có trong màu pha) -> giữ nguyên
  if ((state.mask & dropMask) !== 0) {
   return { mask: state.mask, slots: [...state.slots] };
  }
  const nextMask = state.mask | dropMask;
  if (nextMask === 7) {
   return { mask: 7, slots: [state.slots[0], state.slots[1]] };
  }
  const s0 = state.slots[0] || dropMask;
  const s1 = state.slots[1] || dropMask;
  return { mask: nextMask, slots: [s0, s1] };
 }

 function contrastOf(mask) {
  if (mask >= 1 && mask <= 6) return 7 ^ mask;
  return 0;
 }

 function shortestAngleDiff(a, b) {
  let d = (b - a) % (PI * 2);
  if (d > PI) d -= PI * 2;
  if (d < -PI) d += PI * 2;
  return d;
 }

 // 15 màn chơi liên tục qua 4 chặng
 window.LEVELS_11 = [
  // ================= CHẶNG 1: LÀM QUEN MÀU CƠ BẢN & NGỤY TRANG =================
  {
   code: 'G11_L01',
   num: 1,
   stage: 1,
   isSafeIntro: true,
   origin: 'new',
   title: 'Vườn Sơn Ban Mai',
   goal: 'Chạm giọt Đỏ, nấp trên thảm Đỏ qua đèn Cú và đánh thức 2 Tượng Hoa Đỏ',
   hint: 'Chạm hoặc dùng mũi tên/WASD di chuyển • Cùng màu thảm để ẩn mình',
   skillTag: 'G11_SKILL_PRIMARY_CAMO',
   skillLabel: 'Nhận biết màu cơ bản và ngụy trang trùng màu thảm',
   novelty: 'Mở đầu Đảo 12: Tắc Kè trắng lấy giọt Đỏ, ngụy trang dưới đèn Cú',
   winRule: 'Đánh thức đủ 2 Tượng Hoa Đỏ rồi bước vào Cổng Cầu Vồng',
   bonusRule: 'Đạt 3 sao khi giữ đủ 3 tim và chạm tối đa 2 giọt sơn',
   seed: 1101,
   config: {
    parMoves: 2,
    start: [130, 360],
    portal: [1125, 360],
    bushes: [[130, 360], [800, 520]],
    drops: [
     { x: 265, y: 315, mask: 1 },
     { x: 265, y: 495, mask: 2 }
    ],
    fountains: [[240, 565]],
    carpets: [
     { x: 560, y: 325, rx: 195, ry: 95, mask: 1 }
    ],
    owls: [
     { x: 560, y: 145, range: 235, fovDeg: 54, baseDeg: 90, sweepDeg: 36, speed: 1.05, phase: 0 }
    ],
    statues: [
     { x: 560, y: 325, mask: 1 },
     { x: 930, y: 360, mask: 1 }
    ],
    bells: [],
    obstacles: []
   },
   testScript: {
    actions: [
     { type: 'click', x: 265, y: 315, afterMs: 950 },
     { type: 'click', x: 560, y: 325, afterMs: 1450 },
     { type: 'click', x: 930, y: 360, afterMs: 1650 },
     { type: 'click', x: 1125, y: 360, afterMs: 1150 },
     { type: 'waitUntilWin', timeoutMs: 15000 }
    ]
   }
  },
  {
   code: 'G11_L02',
   num: 2,
   stage: 1,
   isSafeIntro: false,
   origin: 'new',
   title: 'Suối Sương Tinh Khiết',
   goal: 'Đánh thức Hoa Vàng rồi rửa sạch ở Vòi Sương để lấy màu Lam mở Hoa Lam',
   hint: 'Đi qua Vòi Sương để rửa về Trắng trước khi đổi sang màu mới',
   skillTag: 'G11_SKILL_WASH_PRIMARY',
   skillLabel: 'Rửa màu ở Vòi Sương để đổi giữa các màu cơ bản',
   novelty: 'Làm quen Vòi Sương rửa trắng và chuyển từ Vàng sang Lam',
   winRule: 'Đánh thức đủ Hoa Vàng và Hoa Lam rồi vào Cổng Cầu Vồng',
   bonusRule: 'Đạt 3 sao khi không mất tim và chỉ rửa đúng 1 lần',
   seed: 1102,
   config: {
    parMoves: 3,
    start: [120, 360],
    portal: [1135, 360],
    bushes: [[120, 360], [600, 360]],
    drops: [
     { x: 245, y: 260, mask: 2 },
     { x: 650, y: 490, mask: 4 }
    ],
    fountains: [[595, 260]],
    carpets: [
     { x: 400, y: 260, rx: 175, ry: 90, mask: 2 },
     { x: 895, y: 445, rx: 185, ry: 95, mask: 4 }
    ],
    owls: [
     { x: 400, y: 125, range: 195, fovDeg: 50, baseDeg: 90, sweepDeg: 32, speed: 1.15, phase: 0.4 },
     { x: 895, y: 585, range: 200, fovDeg: 50, baseDeg: -90, sweepDeg: 32, speed: 1.15, phase: 1.9 }
    ],
    statues: [
     { x: 400, y: 260, mask: 2 },
     { x: 895, y: 445, mask: 4 }
    ],
    bells: [],
    obstacles: [
     { type: 'rock', x: 730, y: 220, r: 40 }
    ]
   },
   testScript: {
    actions: [
     { type: 'click', x: 245, y: 260, afterMs: 950 },
     { type: 'click', x: 400, y: 260, afterMs: 900 },
     { type: 'click', x: 595, y: 260, afterMs: 1000 },
     { type: 'click', x: 650, y: 490, afterMs: 1250 },
     { type: 'click', x: 895, y: 445, afterMs: 1250 },
     { type: 'click', x: 1135, y: 360, afterMs: 1250 },
     { type: 'waitUntilWin', timeoutMs: 18000 }
    ]
   }
  },
  {
   code: 'G11_L03',
   num: 3,
   stage: 1,
   isSafeIntro: false,
   origin: 'new',
   title: 'Ba Sắc Cầu Nắng',
   goal: 'Thuần thục Đỏ, Vàng, Lam qua 3 thảm màu và đánh thức 3 Tượng Hoa',
   hint: 'Nấp trên thảm cùng màu khi tia đèn Cú quét tới • Rửa trắng trước khi đổi màu',
   skillTag: 'G11_SKILL_THREE_PRIMARIES',
   skillLabel: 'Điều phối lộ trình 3 màu cơ bản qua nhiều vùng đèn quét',
   novelty: 'Tổng kết Chặng 1: đủ 3 màu cơ bản Đỏ - Vàng - Lam và 2 đèn Cú',
   winRule: 'Đánh thức đủ 3 Tượng Hoa (Đỏ, Vàng, Lam) rồi về Cổng Cầu Vồng',
   bonusRule: 'Đạt 3 sao khi giữ đủ 3 tim và không bị xám xỉn lần nào',
   seed: 1103,
   config: {
    parMoves: 6,
    start: [120, 360],
    portal: [1140, 360],
    bushes: [[120, 360], [560, 360], [960, 195]],
    drops: [
     { x: 245, y: 205, mask: 1 },
     { x: 470, y: 530, mask: 2 },
     { x: 790, y: 205, mask: 4 }
    ],
    fountains: [[360, 360], [680, 360]],
    carpets: [
     { x: 380, y: 205, rx: 105, ry: 68, mask: 1 },
     { x: 635, y: 525, rx: 115, ry: 72, mask: 2 },
     { x: 960, y: 360, rx: 120, ry: 85, mask: 4 }
    ],
    owls: [
     { x: 430, y: 350, range: 245, fovDeg: 48, baseDeg: -70, sweepDeg: 75, speed: 1.25, phase: 0.2 },
     { x: 880, y: 155, range: 280, fovDeg: 52, baseDeg: 75, sweepDeg: 42, speed: 1.35, phase: 1.5 }
    ],
    statues: [
     { x: 380, y: 205, mask: 1 },
     { x: 635, y: 525, mask: 2 },
     { x: 960, y: 360, mask: 4 }
    ],
    bells: [],
    obstacles: [
     { type: 'rock', x: 760, y: 425, r: 40 }
    ]
   },
   testScript: {
    actions: [
     { type: 'click', x: 245, y: 205, afterMs: 950 },
     { type: 'click', x: 380, y: 205, afterMs: 900 },
     { type: 'click', x: 360, y: 360, afterMs: 1000 },
     { type: 'click', x: 470, y: 530, afterMs: 1150 },
     { type: 'click', x: 635, y: 525, afterMs: 1050 },
     { type: 'click', x: 680, y: 360, afterMs: 1100 },
     { type: 'click', x: 790, y: 205, afterMs: 1100 },
     { type: 'click', x: 960, y: 360, afterMs: 1200 },
     { type: 'click', x: 1140, y: 360, afterMs: 1100 },
     { type: 'waitUntilWin', timeoutMs: 22000 }
    ]
   }
  },

  // ================= CHẶNG 2: PHA MÀU THỨ CẤP (CAM, XANH LÁ, TÍM) =================
  {
   code: 'G11_L04',
   num: 4,
   stage: 2,
   isSafeIntro: true,
   origin: 'new',
   title: 'Mật Cam Rực Rỡ',
   goal: 'Pha Đỏ + Vàng thành màu Cam để ngụy trang trên thảm Cam và mở Hoa Cam',
   hint: 'Đỏ + Vàng = Cam • Đứng trên thảm Cam khi đèn Cú quét qua',
   skillTag: 'G11_SKILL_MIX_ORANGE',
   skillLabel: 'Pha màu thứ cấp Cam từ Đỏ và Vàng',
   novelty: 'Mở đầu Chặng 2: pha 2 giọt Đỏ + Vàng tạo màu Cam ngụy trang',
   winRule: 'Đánh thức đủ 2 Tượng Hoa (Đỏ và Cam) rồi bước vào Cổng Cầu Vồng',
   bonusRule: 'Đạt 3 sao khi không rửa màu và giữ đủ 3 tim (lấy Đỏ mở Hoa Đỏ rồi thêm Vàng)',
   seed: 1104,
   config: {
    parMoves: 2,
    start: [120, 360],
    portal: [1135, 360],
    bushes: [[120, 360], [630, 520]],
    drops: [
     { x: 260, y: 245, mask: 1 },
     { x: 560, y: 245, mask: 2 }
    ],
    fountains: [[400, 510]],
    carpets: [
     { x: 835, y: 345, rx: 175, ry: 95, mask: 3 }
    ],
    owls: [
     { x: 835, y: 145, range: 245, fovDeg: 54, baseDeg: 90, sweepDeg: 36, speed: 1.2, phase: 0 }
    ],
    statues: [
     { x: 410, y: 245, mask: 1 },
     { x: 835, y: 345, mask: 3 }
    ],
    bells: [],
    obstacles: []
   },
   testScript: {
    actions: [
     { type: 'click', x: 260, y: 245, afterMs: 950 },
     { type: 'click', x: 410, y: 245, afterMs: 850 },
     { type: 'click', x: 560, y: 245, afterMs: 850 },
     { type: 'click', x: 835, y: 345, afterMs: 1400 },
     { type: 'click', x: 1135, y: 360, afterMs: 1400 },
     { type: 'waitUntilWin', timeoutMs: 18000 }
    ]
   }
  },
  {
   code: 'G11_L05',
   num: 5,
   stage: 2,
   isSafeIntro: false,
   origin: 'new',
   title: 'Thảm Lá Xanh Tươi',
   goal: 'Pha Vàng + Lam = Xanh lá, đồng thời mở Hoa Cam và Hoa Xanh lá',
   hint: 'Vàng + Lam = Xanh lá • Rửa màu khi muốn đổi từ Cam sang Xanh lá',
   skillTag: 'G11_SKILL_MIX_GREEN',
   skillLabel: 'Pha màu Xanh lá và quản lý thứ tự không chạm màu thứ 3',
   novelty: 'Tránh bẫy màu thứ 3 gây xám xỉn bằng Vòi Sương ở giữa vườn',
   winRule: 'Đánh thức đủ 2 Tượng Hoa (Cam và Xanh lá) rồi vào Cổng Cầu Vồng',
   bonusRule: 'Đạt 3 sao khi không bị xám xỉn và giữ đủ 3 tim',
   seed: 1105,
   config: {
    parMoves: 5,
    start: [120, 360],
    portal: [1140, 360],
    bushes: [[120, 360], [640, 360]],
    drops: [
     { x: 225, y: 215, mask: 1 },
     { x: 340, y: 215, mask: 2 },
     { x: 720, y: 500, mask: 2 },
     { x: 830, y: 500, mask: 4 }
    ],
    fountains: [[615, 300]],
    carpets: [
     { x: 475, y: 245, rx: 130, ry: 78, mask: 3 },
     { x: 965, y: 365, rx: 145, ry: 90, mask: 6 }
    ],
    owls: [
     { x: 475, y: 120, range: 185, fovDeg: 50, baseDeg: 90, sweepDeg: 32, speed: 1.25, phase: 0.3 },
     { x: 965, y: 155, range: 245, fovDeg: 52, baseDeg: 90, sweepDeg: 34, speed: 1.35, phase: 1.8 }
    ],
    statues: [
     { x: 475, y: 245, mask: 3 },
     { x: 965, y: 365, mask: 6 }
    ],
    bells: [],
    obstacles: [
     { type: 'rock', x: 735, y: 220, r: 38 }
    ]
   },
   testScript: {
    actions: [
     { type: 'click', x: 225, y: 215, afterMs: 950 },
     { type: 'click', x: 340, y: 215, afterMs: 800 },
     { type: 'click', x: 475, y: 245, afterMs: 850 },
     { type: 'click', x: 615, y: 300, afterMs: 850 },
     { type: 'click', x: 720, y: 500, afterMs: 1100 },
     { type: 'click', x: 830, y: 500, afterMs: 750 },
     { type: 'click', x: 965, y: 365, afterMs: 1000 },
     { type: 'click', x: 1140, y: 360, afterMs: 1000 },
     { type: 'waitUntilWin', timeoutMs: 22000 }
    ]
   }
  },
  {
   code: 'G11_L06',
   num: 6,
   stage: 2,
   isSafeIntro: false,
   origin: 'new',
   title: 'Hoàng Hôn Sắc Tím',
   goal: 'Pha Đỏ + Lam = Tím để vượt thảm Tím và đánh thức 3 Tượng Hoa',
   hint: 'Đỏ + Lam = Tím • Đánh thức Hoa Đỏ trước khi thêm Lam thành Tím!',
   skillTag: 'G11_SKILL_MIX_PURPLE',
   skillLabel: 'Pha màu Tím (Đỏ + Lam) và tận dụng màu trung gian mở hoa cơ bản',
   novelty: 'Mở khóa Hoa Đỏ ngay trên đường đi lấy giọt Lam pha Tím để tiết kiệm lượt',
   winRule: 'Đánh thức đủ 3 Tượng Hoa (Đỏ, Tím, Vàng) rồi vào Cổng Cầu Vồng',
   bonusRule: 'Đạt 3 sao khi tận dụng màu trung gian và giữ đủ 3 tim',
   seed: 1106,
   config: {
    parMoves: 4,
    start: [120, 360],
    portal: [1140, 360],
    bushes: [[120, 360], [680, 505]],
    drops: [
     { x: 250, y: 225, mask: 1 },
     { x: 545, y: 225, mask: 4 },
     { x: 890, y: 505, mask: 2 }
    ],
    fountains: [[780, 505]],
    carpets: [
     { x: 730, y: 245, rx: 145, ry: 82, mask: 5 },
     { x: 995, y: 375, rx: 135, ry: 85, mask: 2 }
    ],
    owls: [
     { x: 730, y: 120, range: 195, fovDeg: 50, baseDeg: 90, sweepDeg: 34, speed: 1.3, phase: 0.7 },
     { x: 995, y: 155, range: 255, fovDeg: 52, baseDeg: 90, sweepDeg: 36, speed: 1.3, phase: 2.1 }
    ],
    statues: [
     { x: 395, y: 225, mask: 1 },
     { x: 730, y: 245, mask: 5 },
     { x: 995, y: 375, mask: 2 }
    ],
    bells: [],
    obstacles: [
     { type: 'rock', x: 520, y: 385, r: 40 }
    ]
   },
   testScript: {
    actions: [
     { type: 'click', x: 250, y: 225, afterMs: 950 },
     { type: 'click', x: 395, y: 225, afterMs: 850 },
     { type: 'click', x: 545, y: 225, afterMs: 850 },
     { type: 'click', x: 730, y: 245, afterMs: 1000 },
     { type: 'click', x: 780, y: 505, afterMs: 1350 },
     { type: 'click', x: 890, y: 505, afterMs: 750 },
     { type: 'click', x: 995, y: 375, afterMs: 950 },
     { type: 'click', x: 1140, y: 360, afterMs: 950 },
     { type: 'waitUntilWin', timeoutMs: 24000 }
    ]
   }
  },
  {
   code: 'G11_L07',
   num: 7,
   stage: 2,
   isSafeIntro: false,
   origin: 'new',
   title: 'Bảng Pha Ba Sắc',
   goal: 'Pha đủ Cam, Xanh lá và Tím để đánh thức 3 Tượng Hoa trong vườn Cú đôi',
   hint: 'Cam (Đỏ+Vàng) • Xanh lá (Vàng+Lam) • Tím (Đỏ+Lam) • Chú ý đèn Cú quét chéo',
   skillTag: 'G11_SKILL_ALL_SECONDARIES',
   skillLabel: 'Thành thạo cả 3 màu thứ cấp (Cam, Xanh lá, Tím)',
   novelty: 'Tổng kết Chặng 2: phối hợp đủ 3 công thức pha màu thứ cấp',
   winRule: 'Đánh thức đủ 3 Tượng Hoa Cam, Xanh lá, Tím rồi vào Cổng Cầu Vồng',
   bonusRule: 'Đạt 3 sao khi không mất tim và hoàn thành với tối đa 8 lượt chạm sơn/rửa',
   seed: 1107,
   config: {
    parMoves: 8,
    start: [115, 360],
    portal: [1145, 360],
    bushes: [[115, 360], [540, 360], [875, 360]],
    drops: [
     { x: 225, y: 215, mask: 1 },
     { x: 225, y: 505, mask: 2 },
     { x: 635, y: 515, mask: 2 },
     { x: 735, y: 515, mask: 4 },
     { x: 760, y: 215, mask: 1 },
     { x: 850, y: 215, mask: 4 }
    ],
    fountains: [[540, 260], [840, 440]],
    carpets: [
     { x: 390, y: 245, rx: 145, ry: 85, mask: 3 },
     { x: 735, y: 360, rx: 120, ry: 72, mask: 6 },
     { x: 1015, y: 255, rx: 145, ry: 85, mask: 5 }
    ],
    owls: [
     { x: 390, y: 120, range: 180, fovDeg: 48, baseDeg: 90, sweepDeg: 32, speed: 1.35, phase: 0 },
     { x: 1015, y: 120, range: 175, fovDeg: 50, baseDeg: 90, sweepDeg: 34, speed: 1.4, phase: 1.4 }
    ],
    statues: [
     { x: 390, y: 245, mask: 3 },
     { x: 735, y: 360, mask: 6 },
     { x: 1015, y: 255, mask: 5 }
    ],
    bells: [],
    obstacles: [
     { type: 'rock', x: 590, y: 425, r: 32 }
    ]
   },
   testScript: {
    actions: [
     { type: 'click', x: 225, y: 215, afterMs: 900 },
     { type: 'click', x: 225, y: 505, afterMs: 1350 },
     { type: 'click', x: 255, y: 260, afterMs: 1200 },
     { type: 'click', x: 390, y: 245, afterMs: 850 },
     { type: 'click', x: 540, y: 260, afterMs: 850 },
     { type: 'click', x: 635, y: 515, afterMs: 1550 },
     { type: 'click', x: 735, y: 515, afterMs: 750 },
     { type: 'click', x: 735, y: 360, afterMs: 900 },
     { type: 'click', x: 840, y: 440, afterMs: 750 },
     { type: 'click', x: 850, y: 215, afterMs: 1150 },
     { type: 'click', x: 760, y: 215, afterMs: 700 },
     { type: 'click', x: 1015, y: 255, afterMs: 1200 },
     { type: 'click', x: 1145, y: 360, afterMs: 950 },
     { type: 'waitUntilWin', timeoutMs: 32000 }
    ]
   }
  },

  // ================= CHẶNG 3: BÚP HOA CHUÔNG & ĐÀN BƯỚM TƯƠNG PHẢN =================
  {
   code: 'G11_L08',
   num: 8,
   stage: 3,
   isSafeIntro: true,
   origin: 'new',
   title: 'Chuông Bướm Tương Phản',
   goal: 'Pha Xanh lá rồi nhấn Space / Phun màu lên Búp Chuông nền Đỏ để gọi Bướm dời đèn Cú',
   hint: 'Nền Đỏ cần phun Xanh lá (tương phản) • Bấm Space hoặc nút Phun màu gần Búp Chuông',
   skillTag: 'G11_SKILL_CONTRAST_RED_GREEN',
   skillLabel: 'Phun màu tương phản Đỏ – Xanh lá gọi Bướm Ánh Sáng dời đèn Cú',
   novelty: 'Mở đầu Chặng 3: giới thiệu Búp Hoa Chuông & Đàn Bướm Ánh Sáng',
   winRule: 'Gọi Bướm kéo đèn Cú ra chỗ khác rồi đánh thức Hoa Lam vào Cổng Cầu Vồng',
   bonusRule: 'Đạt 3 sao khi gọi thành công Bướm Ánh Sáng và còn nguyên 3 tim',
   seed: 1108,
   config: {
    parMoves: 5,
    start: [120, 360],
    portal: [1140, 360],
    bushes: [[120, 360], [560, 520]],
    drops: [
     { x: 245, y: 215, mask: 2 },
     { x: 375, y: 215, mask: 4 },
     { x: 680, y: 520, mask: 4 }
    ],
    fountains: [[560, 385]],
    carpets: [],
    owls: [
     { x: 890, y: 230, range: 295, fovDeg: 78, baseDeg: 115, sweepDeg: 22, speed: 1.2, phase: 0 }
    ],
    statues: [
     { x: 890, y: 390, mask: 4 }
    ],
    bells: [
     { x: 520, y: 215, bgMask: 1, owlIndices: [0], distractDeg: -10, duration: 11 }
    ],
    obstacles: [
     { type: 'rock', x: 720, y: 245, r: 42 }
    ]
   },
   testScript: {
    actions: [
     { type: 'click', x: 245, y: 215, afterMs: 950 },
     { type: 'click', x: 375, y: 215, afterMs: 950 },
     { type: 'click', x: 520, y: 215, afterMs: 1000 },
     { type: 'key', key: ' ', afterMs: 450 },
     { type: 'click', x: 680, y: 520, afterMs: 1550 },
     { type: 'click', x: 890, y: 390, afterMs: 1200 },
     { type: 'click', x: 1140, y: 360, afterMs: 1300 },
     { type: 'waitUntilWin', timeoutMs: 22000 }
    ]
   }
  },
  {
   code: 'G11_L09',
   num: 9,
   stage: 3,
   isSafeIntro: false,
   origin: 'new',
   title: 'Cặp Đôi Vàng - Tím',
   goal: 'Pha màu Tím (Đỏ+Lam) phun vào Búp Chuông nền Vàng, đồng thời mở 2 Hoa',
   hint: 'Vàng <-> Tím là cặp tương phản! Rửa màu khi cần đổi giữa Tím và Vàng',
   skillTag: 'G11_SKILL_CONTRAST_YELLOW_PURPLE',
   skillLabel: 'Nhận biết cặp tương phản Vàng – Tím và Đỏ – Xanh lá',
   novelty: 'Dùng tương phản Vàng <-> Tím đánh lạc hướng Cú canh giữ Hoa Vàng',
   winRule: 'Đánh thức đủ 2 Tượng Hoa (Tím và Vàng) rồi tiến vào Cổng Cầu Vồng',
   bonusRule: 'Đạt 3 sao khi không mất tim và kích hoạt Búp Chuông chuẩn xác',
   seed: 1109,
   config: {
    parMoves: 5,
    start: [120, 360],
    portal: [1140, 360],
    bushes: [[120, 360], [610, 520]],
    drops: [
     { x: 245, y: 205, mask: 1 },
     { x: 380, y: 205, mask: 4 },
     { x: 790, y: 520, mask: 2 }
    ],
    fountains: [[610, 360]],
    carpets: [
     { x: 515, y: 205, rx: 95, ry: 65, mask: 5 }
    ],
    owls: [
     { x: 915, y: 210, range: 295, fovDeg: 74, baseDeg: 105, sweepDeg: 26, speed: 1.3, phase: 0.5 }
    ],
    statues: [
     { x: 515, y: 205, mask: 5 },
     { x: 915, y: 375, mask: 2 }
    ],
    bells: [
     { x: 645, y: 205, bgMask: 2, owlIndices: [0], distractDeg: -12, duration: 10 }
    ],
    obstacles: [
     { type: 'rock', x: 775, y: 270, r: 40 }
    ]
   },
   testScript: {
    actions: [
     { type: 'click', x: 245, y: 205, afterMs: 950 },
     { type: 'click', x: 380, y: 205, afterMs: 950 },
     { type: 'click', x: 515, y: 205, afterMs: 950 },
     { type: 'click', x: 645, y: 205, afterMs: 950 },
     { type: 'key', key: ' ', afterMs: 450 },
     { type: 'click', x: 610, y: 360, afterMs: 1000 },
     { type: 'click', x: 790, y: 520, afterMs: 1200 },
     { type: 'click', x: 915, y: 375, afterMs: 1150 },
     { type: 'click', x: 1140, y: 360, afterMs: 1200 },
     { type: 'waitUntilWin', timeoutMs: 24000 }
    ]
   }
  },
  {
   code: 'G11_L10',
   num: 10,
   stage: 3,
   isSafeIntro: false,
   origin: 'new',
   title: 'Ánh Sáng Cam - Lam',
   goal: 'Vận dụng cả 3 cặp tương phản (Cam <-> Lam, Đỏ <-> Xanh lá) vượt 2 đèn Cú',
   hint: 'Nền Lam phun Cam • Nền Xanh lá phun Đỏ • Bướm Ánh Sáng giúp mở đường',
   skillTag: 'G11_SKILL_CONTRAST_BLUE_ORANGE',
   skillLabel: 'Phối hợp nhiều cặp màu tương phản và ngụy trang thảm',
   novelty: '2 Búp Hoa Chuông dời 2 đèn Cú bảo vệ lối đi chữ Z',
   winRule: 'Đánh thức đủ 3 Tượng Hoa (Cam, Đỏ, Lam) rồi vào Cổng Cầu Vồng',
   bonusRule: 'Đạt 3 sao khi mở đủ 2 Búp Hoa Chuông và không mất tim',
   seed: 1110,
   config: {
    parMoves: 6,
    start: [120, 360],
    portal: [1140, 360],
    bushes: [[120, 360], [590, 360], [920, 520]],
    drops: [
     { x: 235, y: 200, mask: 1 },
     { x: 355, y: 200, mask: 2 },
     { x: 650, y: 525, mask: 1 },
     { x: 965, y: 525, mask: 4 }
    ],
    fountains: [[590, 200], [820, 525]],
    carpets: [
     { x: 510, y: 525, rx: 105, ry: 65, mask: 1 }
    ],
    owls: [
     { x: 510, y: 355, range: 200, fovDeg: 62, baseDeg: 90, sweepDeg: 28, speed: 1.35, phase: 0 },
     { x: 965, y: 210, range: 250, fovDeg: 68, baseDeg: 100, sweepDeg: 26, speed: 1.4, phase: 1.2 }
    ],
    statues: [
     { x: 475, y: 200, mask: 3 },
     { x: 510, y: 525, mask: 1 },
     { x: 965, y: 345, mask: 4 }
    ],
    bells: [
     { x: 390, y: 295, bgMask: 4, owlIndices: [0], distractDeg: 180, duration: 11 },
     { x: 745, y: 455, bgMask: 6, owlIndices: [1], distractDeg: -10, duration: 11 }
    ],
    obstacles: [
     { type: 'rock', x: 740, y: 255, r: 40 }
    ]
   },
   testScript: {
    actions: [
     { type: 'click', x: 235, y: 200, afterMs: 950 },
     { type: 'click', x: 355, y: 200, afterMs: 850 },
     { type: 'click', x: 475, y: 200, afterMs: 850 },
     { type: 'click', x: 390, y: 295, afterMs: 1000 },
     { type: 'key', key: ' ', afterMs: 450 },
     { type: 'click', x: 590, y: 200, afterMs: 1100 },
     { type: 'click', x: 650, y: 525, afterMs: 1500 },
     { type: 'click', x: 510, y: 525, afterMs: 900 },
     { type: 'click', x: 745, y: 455, afterMs: 1200 },
     { type: 'key', key: ' ', afterMs: 450 },
     { type: 'click', x: 820, y: 525, afterMs: 800 },
     { type: 'click', x: 965, y: 525, afterMs: 900 },
     { type: 'click', x: 965, y: 345, afterMs: 1050 },
     { type: 'click', x: 1140, y: 360, afterMs: 1050 },
     { type: 'waitUntilWin', timeoutMs: 28000 }
    ]
   }
  },
  {
   code: 'G11_L11',
   num: 11,
   stage: 3,
   isSafeIntro: false,
   origin: 'new',
   title: 'Ngã Tư Bướm Vàng',
   goal: 'Vượt mê cung đá để kích hoạt Chuông Tím (nền Vàng) và đánh thức 3 Tượng Hoa',
   hint: 'Nền Tím phun Vàng • Nền Vàng phun Tím • Dùng ngụy trang trên thảm Xanh lá',
   skillTag: 'G11_SKILL_MAZE_CONTRAST_CAMO',
   skillLabel: 'Kết hợp chiến thuật ngụy trang trên thảm và đánh lạc hướng bằng Bướm',
   novelty: 'Tổng kết Chặng 3: kết hợp thảm ngụy trang + 2 Búp Hoa Chuông đổi chiều',
   winRule: 'Đánh thức đủ 3 Tượng Hoa (Xanh lá, Vàng, Đỏ) rồi vào Cổng Cầu Vồng',
   bonusRule: 'Đạt 3 sao khi không mất tim và hoàn thành với tối đa 8 lượt chạm sơn/rửa',
   seed: 1111,
   config: {
    parMoves: 8,
    start: [120, 360],
    portal: [1140, 360],
    bushes: [[120, 360], [560, 210], [820, 515]],
    drops: [
     { x: 245, y: 505, mask: 2 },
     { x: 375, y: 505, mask: 4 },
     { x: 645, y: 205, mask: 1 },
     { x: 935, y: 210, mask: 2 }
    ],
    fountains: [[515, 360], [755, 290]],
    carpets: [
     { x: 390, y: 350, rx: 145, ry: 85, mask: 6 },
     { x: 840, y: 210, rx: 120, ry: 75, mask: 1 }
    ],
    owls: [
     { x: 390, y: 165, range: 205, fovDeg: 52, baseDeg: 90, sweepDeg: 32, speed: 1.35, phase: 0.2 },
     { x: 1020, y: 515, range: 215, fovDeg: 68, baseDeg: -100, sweepDeg: 24, speed: 1.4, phase: 1.1 }
    ],
    statues: [
     { x: 390, y: 350, mask: 6 },
     { x: 840, y: 210, mask: 1 },
     { x: 1015, y: 355, mask: 2 }
    ],
    bells: [
     { x: 755, y: 515, bgMask: 5, owlIndices: [1], distractDeg: 10, duration: 12 }
    ],
    obstacles: [
     { type: 'rock', x: 645, y: 385, r: 36 }
    ]
   },
   testScript: {
    actions: [
     { type: 'click', x: 245, y: 505, afterMs: 1050 },
     { type: 'click', x: 375, y: 505, afterMs: 850 },
     { type: 'click', x: 390, y: 350, afterMs: 950 },
     { type: 'click', x: 515, y: 360, afterMs: 850 },
     { type: 'click', x: 645, y: 205, afterMs: 1050 },
     { type: 'click', x: 840, y: 210, afterMs: 1050 },
     { type: 'click', x: 755, y: 290, afterMs: 750 },
     { type: 'click', x: 935, y: 210, afterMs: 1050 },
     { type: 'click', x: 880, y: 360, afterMs: 850 },
     { type: 'click', x: 755, y: 515, afterMs: 1000 },
     { type: 'key', key: ' ', afterMs: 450 },
     { type: 'click', x: 1015, y: 355, afterMs: 1450 },
     { type: 'click', x: 1140, y: 360, afterMs: 950 },
     { type: 'waitUntilWin', timeoutMs: 36000 }
    ]
   }
  },

  // ================= CHẶNG 4: THÀNH THẠO ĐA TẦNG & ĐẠI SẢNH HỌA SĨ =================
  {
   code: 'G11_L12',
   num: 12,
   stage: 4,
   isSafeIntro: true,
   origin: 'new',
   title: 'Vườn Gió Tam Cú',
   goal: 'Vượt 3 Đèn Quét Cú bằng ngụy trang Cam, Tím và 1 Búp Chuông nền Lam',
   hint: 'Nền Lam cần phun Cam • Nấp trên thảm cùng màu khi tia Cú đi qua',
   skillTag: 'G11_SKILL_TRIPLE_OWLS',
   skillLabel: 'Phối hợp ngụy trang giữa 3 vùng đèn Cú lệch nhịp',
   novelty: 'Mở đầu Chặng 4: 3 Đèn Quét Cú hoạt động song song với độ rộng lớn',
   winRule: 'Đánh thức đủ 3 Tượng Hoa (Cam, Tím, Xanh lá) rồi vào Cổng Cầu Vồng',
   bonusRule: 'Đạt 3 sao khi không mất tim và dùng tối đa 9 lượt chạm sơn/rửa',
   seed: 1112,
   config: {
    parMoves: 9,
    start: [115, 360],
    portal: [1145, 360],
    bushes: [[115, 360], [585, 360], [885, 360]],
    drops: [
     { x: 225, y: 225, mask: 1 },
     { x: 295, y: 280, mask: 2 },
     { x: 585, y: 525, mask: 1 },
     { x: 695, y: 525, mask: 4 },
     { x: 920, y: 205, mask: 2 },
     { x: 1020, y: 205, mask: 4 }
    ],
    fountains: [[585, 225], [855, 360]],
    carpets: [
     { x: 465, y: 295, rx: 165, ry: 92, mask: 3 },
     { x: 775, y: 215, rx: 135, ry: 78, mask: 5 }
    ],
    owls: [
     { x: 465, y: 125, range: 190, fovDeg: 52, baseDeg: 90, sweepDeg: 32, speed: 1.4, phase: 0 },
     { x: 775, y: 115, range: 145, fovDeg: 52, baseDeg: 90, sweepDeg: 30, speed: 1.45, phase: 1.2 },
     { x: 1025, y: 515, range: 235, fovDeg: 68, baseDeg: -100, sweepDeg: 26, speed: 1.5, phase: 2.3 }
    ],
    statues: [
     { x: 465, y: 315, mask: 3 },
     { x: 775, y: 215, mask: 5 },
     { x: 1020, y: 360, mask: 6 }
    ],
    bells: [
     { x: 355, y: 495, bgMask: 4, owlIndices: [2], distractDeg: 90, duration: 24 }
    ],
    obstacles: [
     { type: 'rock', x: 660, y: 355, r: 34 }
    ]
   },
   testScript: {
    actions: [
     { type: 'click', x: 225, y: 225, afterMs: 850 },
     { type: 'click', x: 295, y: 280, afterMs: 700 },
     { type: 'click', x: 465, y: 315, afterMs: 950 },
     { type: 'click', x: 355, y: 495, afterMs: 1150 },
     { type: 'key', key: ' ', afterMs: 450 },
     { type: 'click', x: 585, y: 360, afterMs: 1150 },
     { type: 'click', x: 585, y: 225, afterMs: 850 },
     { type: 'click', x: 585, y: 525, afterMs: 1350 },
     { type: 'click', x: 695, y: 525, afterMs: 800 },
     { type: 'click', x: 775, y: 215, afterMs: 1450 },
     { type: 'click', x: 855, y: 360, afterMs: 950 },
     { type: 'click', x: 920, y: 205, afterMs: 950 },
     { type: 'click', x: 1020, y: 205, afterMs: 850 },
     { type: 'click', x: 1020, y: 360, afterMs: 950 },
     { type: 'click', x: 1145, y: 360, afterMs: 950 },
     { type: 'waitUntilWin', timeoutMs: 38000 }
    ]
   }
  },
  {
   code: 'G11_L13',
   num: 13,
   stage: 4,
   isSafeIntro: false,
   origin: 'new',
   title: 'Chuỗi Sắc Nối Tiếp',
   goal: 'Dùng 1 lần gọi Bướm Ánh Sáng dời đồng thời 2 Đèn Cú và đánh thức 4 Tượng Hoa',
   hint: 'Búp Chuông ở giữa sẽ dời cả 2 Cú! Tận dụng màu trung gian để ít rửa nhất',
   skillTag: 'G11_SKILL_DUAL_OWL_BELL',
   skillLabel: 'Tối ưu 1 màu tương phản dời nhiều đèn Cú và xâu chuỗi Tượng Hoa',
   novelty: '1 Búp Hoa Chuông kéo cả 2 Đèn Cú quay đi cùng lúc',
   winRule: 'Đánh thức đủ 4 Tượng Hoa (Đỏ, Cam, Lam, Tím) rồi vào Cổng Cầu Vồng',
   bonusRule: 'Đạt 3 sao khi không mất tim và hoàn thành với tối đa 6 lượt chạm sơn/rửa',
   seed: 1113,
   config: {
    parMoves: 6,
    start: [115, 360],
    portal: [1145, 360],
    bushes: [[115, 360], [640, 360]],
    drops: [
     { x: 240, y: 205, mask: 1 },
     { x: 465, y: 205, mask: 2 },
     { x: 755, y: 525, mask: 4 },
     { x: 925, y: 525, mask: 1 }
    ],
    fountains: [[640, 205]],
    carpets: [
     { x: 345, y: 205, rx: 95, ry: 62, mask: 1 },
     { x: 840, y: 525, rx: 95, ry: 62, mask: 4 }
    ],
    owls: [
     { x: 880, y: 170, range: 265, fovDeg: 68, baseDeg: 90, sweepDeg: 28, speed: 1.5, phase: 0 },
     { x: 1030, y: 525, range: 250, fovDeg: 68, baseDeg: -95, sweepDeg: 28, speed: 1.5, phase: 1.5 }
    ],
    statues: [
     { x: 345, y: 205, mask: 1 },
     { x: 560, y: 205, mask: 3 },
     { x: 840, y: 525, mask: 4 },
     { x: 1005, y: 360, mask: 5 }
    ],
    bells: [
     { x: 560, y: 455, bgMask: 4, owlIndices: [0, 1], distractDeg: 0, duration: 12 }
    ],
    obstacles: [
     { type: 'rock', x: 730, y: 345, r: 42 }
    ]
   },
   testScript: {
    actions: [
     { type: 'click', x: 240, y: 205, afterMs: 950 },
     { type: 'click', x: 345, y: 205, afterMs: 850 },
     { type: 'click', x: 465, y: 205, afterMs: 950 },
     { type: 'click', x: 560, y: 205, afterMs: 850 },
     { type: 'click', x: 560, y: 455, afterMs: 1350 },
     { type: 'key', key: ' ', afterMs: 400 },
     { type: 'click', x: 640, y: 205, afterMs: 1350 },
     { type: 'click', x: 755, y: 525, afterMs: 1650 },
     { type: 'click', x: 840, y: 525, afterMs: 850 },
     { type: 'click', x: 925, y: 525, afterMs: 850 },
     { type: 'click', x: 1005, y: 360, afterMs: 1150 },
     { type: 'click', x: 1145, y: 360, afterMs: 1050 },
     { type: 'waitUntilWin', timeoutMs: 32000 }
    ]
   }
  },
  {
   code: 'G11_L14',
   num: 14,
   stage: 4,
   isSafeIntro: false,
   origin: 'new',
   title: 'Tứ Giác Hòa Sắc',
   goal: 'Hoàn thành 4 Tượng Hoa ở 4 góc vườn với lộ trình rửa và pha màu ngắn nhất',
   hint: 'Nền Cam phun Lam • Nền Tím phun Vàng • Nấp trên thảm cùng màu tránh Cú',
   skillTag: 'G11_SKILL_QUAD_ROUTE_OPT',
   skillLabel: 'Lập kế hoạch đường đi 4 màu pha + 2 cặp tương phản ít bước nhất',
   novelty: 'Bố cục đối xứng 4 góc màu, thử thách tối ưu số lượt rửa màu',
   winRule: 'Đánh thức đủ 4 Tượng Hoa (Cam, Xanh lá, Tím, Vàng) rồi vào Cổng Cầu Vồng',
   bonusRule: 'Đạt 3 sao khi không mất tim và hoàn thành với tối đa 10 lượt chạm sơn/rửa',
   seed: 1114,
   config: {
    parMoves: 10,
    start: [115, 360],
    portal: [1145, 360],
    bushes: [[115, 360], [640, 360]],
    drops: [
     { x: 235, y: 195, mask: 1 },
     { x: 360, y: 195, mask: 2 },
     { x: 475, y: 530, mask: 4 },
     { x: 760, y: 195, mask: 1 },
     { x: 880, y: 530, mask: 2 }
    ],
    fountains: [[520, 360], [775, 360]],
    carpets: [
     { x: 520, y: 200, rx: 120, ry: 72, mask: 3 },
     { x: 350, y: 525, rx: 155, ry: 82, mask: 6 },
     { x: 930, y: 205, rx: 155, ry: 82, mask: 5 }
    ],
    owls: [
     { x: 350, y: 345, range: 170, fovDeg: 50, baseDeg: 90, sweepDeg: 28, speed: 1.35, phase: 0.4 },
     { x: 1035, y: 585, range: 195, fovDeg: 58, baseDeg: -95, sweepDeg: 30, speed: 1.45, phase: 1.9 }
    ],
    statues: [
     { x: 520, y: 200, mask: 3 },
     { x: 350, y: 525, mask: 6 },
     { x: 930, y: 205, mask: 5 },
     { x: 1005, y: 510, mask: 2 }
    ],
    bells: [
     { x: 775, y: 510, bgMask: 5, owlIndices: [1], distractDeg: 0, duration: 14 }
    ],
    obstacles: [
     { type: 'rock', x: 640, y: 235, r: 32 },
     { type: 'rock', x: 640, y: 485, r: 32 }
    ]
   },
   testScript: {
    actions: [
     { type: 'click', x: 235, y: 195, afterMs: 850 },
     { type: 'click', x: 360, y: 195, afterMs: 850 },
     { type: 'click', x: 520, y: 200, afterMs: 900 },
     { type: 'click', x: 520, y: 360, afterMs: 900 },
     { type: 'click', x: 360, y: 195, afterMs: 1100 },
     { type: 'click', x: 200, y: 280, afterMs: 950 },
     { type: 'click', x: 200, y: 525, afterMs: 1100 },
     { type: 'click', x: 475, y: 530, afterMs: 1300 },
     { type: 'click', x: 350, y: 525, afterMs: 850 },
     { type: 'click', x: 520, y: 360, afterMs: 1250 },
     { type: 'click', x: 760, y: 195, afterMs: 1400 },
     { type: 'click', x: 640, y: 360, afterMs: 1050 },
     { type: 'click', x: 475, y: 530, afterMs: 1150 },
     { type: 'click', x: 865, y: 405, afterMs: 1850 },
     { type: 'click', x: 930, y: 205, afterMs: 1150 },
     { type: 'click', x: 775, y: 360, afterMs: 1150 },
     { type: 'click', x: 880, y: 530, afterMs: 1000 },
     { type: 'click', x: 775, y: 510, afterMs: 850 },
     { type: 'key', key: ' ', afterMs: 450 },
     { type: 'click', x: 1005, y: 510, afterMs: 1250 },
     { type: 'click', x: 1145, y: 360, afterMs: 1000 },
     { type: 'waitUntilWin', timeoutMs: 48000 }
    ]
   }
  },
  {
   code: 'G11_L15',
   num: 15,
   stage: 4,
   isSafeIntro: false,
   origin: 'new',
   title: 'Đại Sảnh Cầu Vồng',
   goal: 'Chinh phục 5 Tượng Hoa đủ sắc, 3 Búp Chuông & 3 Đèn Quét Cú mở Cổng Cầu Vồng!',
   hint: 'Kết hợp toàn bộ pha màu, ngụy trang thảm & phun tương phản gọi Bướm Ánh Sáng',
   skillTag: 'G11_SKILL_MASTER_PAINTER',
   skillLabel: 'Tổng hợp toàn diện pha màu, ngụy trang & tương phản ánh sáng',
   novelty: 'Màn tổng kết Đảo 12: 5 Tượng Hoa, 3 Đèn Cú, 3 Búp Chuông Ánh Sáng',
   winRule: 'Đánh thức đủ 5 Tượng Hoa (Đỏ, Cam, Xanh lá, Tím, Lam) rồi vào Cổng Cầu Vồng',
   bonusRule: 'Đạt 3 sao khi không mất tim và hoàn thành với tối đa 11 lượt chạm sơn/rửa',
   seed: 1115,
   config: {
    parMoves: 11,
    start: [110, 360],
    portal: [1155, 360],
    bushes: [[110, 360], [540, 360], [820, 360]],
    drops: [
     { x: 215, y: 195, mask: 1 },
     { x: 345, y: 195, mask: 2 },
     { x: 545, y: 525, mask: 4 },
     { x: 675, y: 525, mask: 2 },
     { x: 795, y: 200, mask: 1 },
     { x: 905, y: 200, mask: 4 }
    ],
    fountains: [[555, 290], [725, 360]],
    carpets: [
     { x: 415, y: 295, rx: 130, ry: 85, mask: 3 },
     { x: 675, y: 215, rx: 120, ry: 72, mask: 6 },
     { x: 970, y: 495, rx: 125, ry: 78, mask: 5 }
    ],
    owls: [
     { x: 415, y: 125, range: 155, fovDeg: 50, baseDeg: 90, sweepDeg: 30, speed: 1.45, phase: 0 },
     { x: 675, y: 115, range: 165, fovDeg: 50, baseDeg: 90, sweepDeg: 30, speed: 1.5, phase: 1.1 },
     { x: 1060, y: 200, range: 220, fovDeg: 68, baseDeg: 105, sweepDeg: 28, speed: 1.55, phase: 2.2 }
    ],
    statues: [
     { x: 280, y: 195, mask: 1 },
     { x: 415, y: 310, mask: 3 },
     { x: 675, y: 215, mask: 6 },
     { x: 970, y: 495, mask: 5 },
     { x: 1045, y: 360, mask: 4 }
    ],
    bells: [
     { x: 325, y: 495, bgMask: 4, owlIndices: [0], distractDeg: 180, duration: 10 },
     { x: 605, y: 435, bgMask: 1, owlIndices: [1], distractDeg: 180, duration: 10 },
     { x: 845, y: 360, bgMask: 2, owlIndices: [2], distractDeg: -10, duration: 14 }
    ],
    obstacles: [
     { type: 'rock', x: 625, y: 355, r: 28 },
     { type: 'rock', x: 830, y: 495, r: 32 }
    ]
   },
   testScript: {
    actions: [
     { type: 'click', x: 215, y: 195, afterMs: 850 },
     { type: 'click', x: 280, y: 195, afterMs: 650 },
     { type: 'click', x: 345, y: 195, afterMs: 650 },
     { type: 'click', x: 415, y: 310, afterMs: 900 },
     { type: 'click', x: 555, y: 290, afterMs: 900 },
     { type: 'click', x: 545, y: 525, afterMs: 1150 },
     { type: 'click', x: 675, y: 525, afterMs: 850 },
     { type: 'click', x: 675, y: 215, afterMs: 1550 },
     { type: 'click', x: 725, y: 360, afterMs: 950 },
     { type: 'click', x: 795, y: 200, afterMs: 950 },
     { type: 'click', x: 905, y: 200, afterMs: 750 },
     { type: 'click', x: 845, y: 360, afterMs: 950 },
     { type: 'key', key: ' ', afterMs: 450 },
     { type: 'click', x: 970, y: 495, afterMs: 950 },
     { type: 'click', x: 725, y: 360, afterMs: 1450 },
     { type: 'click', x: 905, y: 200, afterMs: 1250 },
     { type: 'click', x: 1045, y: 360, afterMs: 1050 },
     { type: 'click', x: 1155, y: 360, afterMs: 850 },
     { type: 'waitUntilWin', timeoutMs: 48000 }
    ]
   }
  },
  {
   code: 'G11_L16',
   num: 16,
   stage: 2,
   isSafeIntro: false,
   origin: 'new',
   title: 'Lối Mòn Vũng Bùn',
   goal: 'Né vũng bùn giữa vườn, pha màu Cam và Xanh lá để mở 2 Tượng Hoa',
   hint: 'Tránh dẫm vũng bùn nâu kẻo bị xỉn màu • Phun Xanh lá lên Chuông nền Đỏ',
   skillTag: 'G11_SKILL_MUD_DODGE',
   skillLabel: 'Di chuyển vòng tránh vũng bùn kết hợp pha màu và gọi Bướm',
   novelty: 'Mở đầu vùng vườn ẩm ướt có vũng bùn xỉn màu và tường đá ngăn lối',
   winRule: 'Đánh thức đủ 2 Tượng Hoa rồi bước vào Cổng Cầu Vồng',
   bonusRule: 'Đạt 3 sao khi không mất tim, không dẫm bùn và chạm tối đa 6 lượt sơn/rửa',
   seed: 1116,
   config: {
    parMoves: 6,
    start: [110, 360],
    portal: [1145, 360],
    bushes: [[110, 360], [600, 175]],
    drops: [
     { x: 230, y: 215, mask: 1 },
     { x: 365, y: 215, mask: 2 },
     { x: 675, y: 515, mask: 2 },
     { x: 805, y: 515, mask: 4 }
    ],
    fountains: [[535, 360]],
    carpets: [
     { x: 475, y: 215, rx: 115, ry: 70, mask: 3 }
    ],
    owls: [
     { x: 960, y: 170, range: 260, fovDeg: 70, baseDeg: 95, sweepDeg: 28, speed: 1.25, phase: 0 }
    ],
    statues: [
     { x: 475, y: 215, mask: 3 },
     { x: 965, y: 360, mask: 6 }
    ],
    bells: [
     { x: 775, y: 365, bgMask: 1, owlIndices: [0], distractDeg: -10, duration: 15 }
    ],
    obstacles: [
     { type: 'wall', x: 520, y: 415, w: 34, h: 155 },
     { type: 'rock', x: 710, y: 215, r: 36 }
    ],
    puddles: [
     { x: 350, y: 365, rx: 64, ry: 40 },
     { x: 855, y: 215, rx: 58, ry: 38 }
    ]
   },
   testScript: {
    actions: [
     { type: 'click', x: 230, y: 215, afterMs: 1051 },
     { type: 'click', x: 365, y: 215, afterMs: 850 },
     { type: 'click', x: 475, y: 215, afterMs: 756 },
     { type: 'click', x: 535, y: 360, afterMs: 933 },
     { type: 'click', x: 582, y: 392, afterMs: 555 },
     { type: 'click', x: 675, y: 515, afterMs: 922 },
     { type: 'click', x: 805, y: 515, afterMs: 831 },
     { type: 'click', x: 775, y: 365, afterMs: 918 },
     { type: 'key', key: ' ', afterMs: 450 },
     { type: 'click', x: 965, y: 360, afterMs: 1058 },
     { type: 'click', x: 1145, y: 360, afterMs: 1020 },
     { type: 'waitUntilWin', timeoutMs: 45000 }
    ]
   }
  },
  {
   code: 'G11_L17',
   num: 17,
   stage: 2,
   isSafeIntro: false,
   origin: 'new',
   title: 'Tường Đá Chia Đôi',
   goal: 'Vòng qua tường đá lớn ngăn giữa vườn, pha Tím đánh thức Hoa Tím và vượt 2 đèn Cú',
   hint: 'Tường đá chặn giữa lối • Nấp trên thảm Tím hoặc gọi Bướm dời đèn Cú',
   skillTag: 'G11_SKILL_WALL_DETOUR',
   skillLabel: 'Tìm đường vòng qua tường chắn và phối hợp thảm ngụy trang',
   novelty: 'Tường đá chắn dọc tạo lối đi chữ U trên dưới kèm vũng bùn',
   winRule: 'Đánh thức đủ 2 Tượng Hoa rồi bước vào Cổng Cầu Vồng',
   bonusRule: 'Đạt 3 sao khi không mất tim, không dẫm bùn và chạm tối đa 5 lượt sơn/rửa',
   seed: 1117,
   config: {
    parMoves: 5,
    start: [110, 360],
    portal: [1145, 360],
    bushes: [[110, 360], [630, 520]],
    drops: [
     { x: 240, y: 210, mask: 1 },
     { x: 375, y: 210, mask: 4 },
     { x: 830, y: 520, mask: 2 }
    ],
    fountains: [[630, 360]],
    carpets: [
     { x: 495, y: 210, rx: 120, ry: 72, mask: 5 }
    ],
    owls: [
     { x: 495, y: 115, range: 165, fovDeg: 54, baseDeg: 90, sweepDeg: 30, speed: 1.25, phase: 0.3 },
     { x: 990, y: 185, range: 255, fovDeg: 72, baseDeg: 100, sweepDeg: 26, speed: 1.3, phase: 1.2 }
    ],
    statues: [
     { x: 495, y: 210, mask: 5 },
     { x: 990, y: 360, mask: 2 }
    ],
    bells: [
     { x: 760, y: 210, bgMask: 2, owlIndices: [1], distractDeg: -10, duration: 15 }
    ],
    obstacles: [
     { type: 'wall', x: 585, y: 185, w: 34, h: 250 }
    ],
    puddles: [
     { x: 320, y: 455, rx: 68, ry: 42 },
     { x: 870, y: 215, rx: 56, ry: 36 }
    ]
   },
   testScript: {
    actions: [
     { type: 'click', x: 240, y: 210, afterMs: 1090 },
     { type: 'click', x: 375, y: 210, afterMs: 850 },
     { type: 'click', x: 495, y: 210, afterMs: 793 },
     { type: 'click', x: 572, y: 152, afterMs: 704 },
     { type: 'click', x: 712, y: 162, afterMs: 870 },
     { type: 'click', x: 760, y: 210, afterMs: 597 },
     { type: 'key', key: ' ', afterMs: 450 },
     { type: 'click', x: 652, y: 362, afterMs: 1044 },
     { type: 'click', x: 830, y: 520, afterMs: 1239 },
     { type: 'click', x: 990, y: 360, afterMs: 1194 },
     { type: 'click', x: 1145, y: 360, afterMs: 925 },
     { type: 'waitUntilWin', timeoutMs: 45000 }
    ]
   }
  },
  {
   code: 'G11_L18',
   num: 18,
   stage: 2,
   isSafeIntro: false,
   origin: 'new',
   title: 'Vườn Tím Lách Bùn',
   goal: 'Vượt 2 tường chắn so le, mở 3 Tượng Hoa (Đỏ, Tím, Cam) và 2 Búp Chuông',
   hint: 'Dùng màu Đỏ mở Hoa Đỏ trước khi thêm Lam thành Tím!',
   skillTag: 'G11_SKILL_STAGGER_WALLS',
   skillLabel: 'Di chuyển lách tường so le & tận dụng màu trung gian tiết kiệm lượt',
   novelty: 'Bố cục 2 tường chắn lệch tầng với 2 vũng bùn canh ngã rẽ',
   winRule: 'Đánh thức đủ 3 Tượng Hoa rồi bước vào Cổng Cầu Vồng',
   bonusRule: 'Đạt 3 sao khi không mất tim, không dẫm bùn và chạm tối đa 6 lượt sơn/rửa',
   seed: 1118,
   config: {
    parMoves: 6,
    start: [110, 360],
    portal: [1145, 360],
    bushes: [[110, 360], [565, 200]],
    drops: [
     { x: 225, y: 505, mask: 1 },
     { x: 485, y: 505, mask: 4 },
     { x: 825, y: 205, mask: 1 },
     { x: 955, y: 205, mask: 2 }
    ],
    fountains: [[690, 205]],
    carpets: [
     { x: 690, y: 505, rx: 110, ry: 68, mask: 5 }
    ],
    owls: [
     { x: 360, y: 220, range: 185, fovDeg: 56, baseDeg: 90, sweepDeg: 28, speed: 1.3, phase: 0 },
     { x: 1005, y: 545, range: 235, fovDeg: 70, baseDeg: -100, sweepDeg: 26, speed: 1.35, phase: 1.5 }
    ],
    statues: [
     { x: 355, y: 505, mask: 1 },
     { x: 690, y: 505, mask: 5 },
     { x: 1005, y: 360, mask: 3 }
    ],
    bells: [
     { x: 565, y: 360, bgMask: 2, owlIndices: [0], distractDeg: -90, duration: 15 },
     { x: 865, y: 360, bgMask: 4, owlIndices: [1], distractDeg: 85, duration: 15 }
    ],
    obstacles: [
     { type: 'wall', x: 405, y: 120, w: 32, h: 195 },
     { type: 'wall', x: 785, y: 365, w: 32, h: 195 }
    ],
    puddles: [
     { x: 270, y: 340, rx: 56, ry: 34 },
     { x: 650, y: 350, rx: 54, ry: 34 }
    ]
   },
   testScript: {
    actions: [
     { type: 'click', x: 225, y: 505, afterMs: 1039 },
     { type: 'click', x: 355, y: 505, afterMs: 831 },
     { type: 'click', x: 485, y: 505, afterMs: 831 },
     { type: 'click', x: 690, y: 505, afterMs: 1114 },
     { type: 'click', x: 565, y: 360, afterMs: 1063 },
     { type: 'key', key: ' ', afterMs: 450 },
     { type: 'click', x: 652, y: 242, afterMs: 894 },
     { type: 'click', x: 690, y: 205, afterMs: 541 },
     { type: 'click', x: 825, y: 205, afterMs: 850 },
     { type: 'click', x: 955, y: 205, afterMs: 831 },
     { type: 'click', x: 865, y: 360, afterMs: 1017 },
     { type: 'key', key: ' ', afterMs: 450 },
     { type: 'click', x: 1005, y: 360, afterMs: 869 },
     { type: 'click', x: 1145, y: 360, afterMs: 869 },
     { type: 'waitUntilWin', timeoutMs: 45000 }
    ]
   }
  },
  {
   code: 'G11_L19',
   num: 19,
   stage: 2,
   isSafeIntro: false,
   origin: 'new',
   title: 'Hành Lang Rửa Sương',
   goal: 'Đi qua hành lang chữ S né bùn, rửa màu ở 2 Vòi Sương và đánh thức 3 Tượng Hoa',
   hint: 'Rửa trắng ở Vòi Sương trước khi đổi sang Xanh lá hoặc Lam nhé!',
   skillTag: 'G11_SKILL_CORRIDOR_WASH',
   skillLabel: 'Điều phối rửa sương trong hành lang hẹp có tường chắn',
   novelty: 'Hành lang chữ S bảo vệ Vòi Sương trung tâm',
   winRule: 'Đánh thức đủ 3 Tượng Hoa rồi bước vào Cổng Cầu Vồng',
   bonusRule: 'Đạt 3 sao khi không mất tim, không dẫm bùn và chạm tối đa 7 lượt sơn/rửa',
   seed: 1119,
   config: {
    parMoves: 7,
    start: [110, 215],
    portal: [1145, 495],
    bushes: [[110, 215], [640, 360]],
    drops: [
     { x: 235, y: 215, mask: 2 },
     { x: 375, y: 215, mask: 4 },
     { x: 640, y: 515, mask: 1 },
     { x: 985, y: 215, mask: 4 }
    ],
    fountains: [[515, 360], [870, 360]],
    carpets: [
     { x: 525, y: 215, rx: 110, ry: 66, mask: 6 },
     { x: 775, y: 515, rx: 105, ry: 65, mask: 1 }
    ],
    owls: [
     { x: 525, y: 115, range: 150, fovDeg: 52, baseDeg: 90, sweepDeg: 28, speed: 1.3, phase: 0.4 },
     { x: 1020, y: 540, range: 235, fovDeg: 68, baseDeg: -100, sweepDeg: 26, speed: 1.35, phase: 1.7 }
    ],
    statues: [
     { x: 525, y: 215, mask: 6 },
     { x: 775, y: 515, mask: 1 },
     { x: 1025, y: 360, mask: 4 }
    ],
    bells: [
     { x: 775, y: 215, bgMask: 6, owlIndices: [1], distractDeg: 85, duration: 15 }
    ],
    obstacles: [
     { type: 'wall', x: 340, y: 315, w: 32, h: 255 },
     { type: 'wall', x: 880, y: 125, w: 32, h: 190 }
    ],
    puddles: [
     { x: 210, y: 465, rx: 64, ry: 38 },
     { x: 650, y: 205, rx: 52, ry: 32 }
    ]
   },
   testScript: {
    actions: [
     { type: 'click', x: 235, y: 215, afterMs: 812 },
     { type: 'click', x: 375, y: 215, afterMs: 869 },
     { type: 'click', x: 525, y: 215, afterMs: 907 },
     { type: 'click', x: 515, y: 360, afterMs: 889 },
     { type: 'click', x: 640, y: 515, afterMs: 1092 },
     { type: 'click', x: 775, y: 515, afterMs: 850 },
     { type: 'click', x: 775, y: 215, afterMs: 1473 },
     { type: 'key', key: ' ', afterMs: 450 },
     { type: 'click', x: 870, y: 360, afterMs: 995 },
     { type: 'click', x: 942, y: 342, afterMs: 621 },
     { type: 'click', x: 985, y: 215, afterMs: 846 },
     { type: 'click', x: 1025, y: 360, afterMs: 908 },
     { type: 'click', x: 1145, y: 495, afterMs: 1022 },
     { type: 'waitUntilWin', timeoutMs: 45000 }
    ]
   }
  },
  {
   code: 'G11_L20',
   num: 20,
   stage: 2,
   isSafeIntro: false,
   origin: 'new',
   title: 'Song Cổng Đèn Cú',
   goal: 'Tổng kết Chặng 2: vượt 2 tường đá và 2 vũng bùn đánh thức đủ 3 Tượng Hoa',
   hint: 'Cam (Đỏ+Vàng) • Lam • Tím (Đỏ+Lam) — chú ý 2 Búp Chuông tương phản!',
   skillTag: 'G11_SKILL_S2_FINALE',
   skillLabel: 'Tổng hợp pha màu, né bùn, vượt tường và gọi Bướm Ánh Sáng',
   novelty: 'Màn tổng kết Chặng 2 mở rộng với đầy đủ địa hình mê cung vườn tranh',
   winRule: 'Đánh thức đủ 3 Tượng Hoa rồi bước vào Cổng Cầu Vồng',
   bonusRule: 'Đạt 3 sao khi không mất tim, không dẫm bùn và chạm tối đa 7 lượt sơn/rửa',
   seed: 1120,
   config: {
    parMoves: 7,
    start: [110, 360],
    portal: [1145, 360],
    bushes: [[110, 360], [640, 210]],
    drops: [
     { x: 225, y: 205, mask: 1 },
     { x: 350, y: 205, mask: 2 },
     { x: 640, y: 515, mask: 4 },
     { x: 965, y: 515, mask: 1 }
    ],
    fountains: [[540, 360], [835, 360]],
    carpets: [
     { x: 475, y: 205, rx: 115, ry: 68, mask: 3 }
    ],
    owls: [
     { x: 475, y: 115, range: 150, fovDeg: 52, baseDeg: 90, sweepDeg: 28, speed: 1.35, phase: 0.2 },
     { x: 1005, y: 175, range: 265, fovDeg: 72, baseDeg: 95, sweepDeg: 26, speed: 1.4, phase: 1.4 }
    ],
    statues: [
     { x: 475, y: 205, mask: 3 },
     { x: 765, y: 515, mask: 4 },
     { x: 1015, y: 360, mask: 5 }
    ],
    bells: [
     { x: 765, y: 215, bgMask: 3, owlIndices: [1], distractDeg: -10, duration: 16 }
    ],
    obstacles: [
     { type: 'wall', x: 375, y: 365, w: 32, h: 200 },
     { type: 'wall', x: 865, y: 130, w: 32, h: 175 }
    ],
    puddles: [
     { x: 230, y: 495, rx: 62, ry: 38 },
     { x: 650, y: 365, rx: 52, ry: 34 }
    ]
   },
   testScript: {
    actions: [
     { type: 'click', x: 225, y: 205, afterMs: 1069 },
     { type: 'click', x: 350, y: 205, afterMs: 812 },
     { type: 'click', x: 475, y: 205, afterMs: 812 },
     { type: 'click', x: 540, y: 360, afterMs: 975 },
     { type: 'click', x: 640, y: 515, afterMs: 1037 },
     { type: 'click', x: 765, y: 515, afterMs: 812 },
     { type: 'click', x: 765, y: 215, afterMs: 1473 },
     { type: 'key', key: ' ', afterMs: 450 },
     { type: 'click', x: 782, y: 392, afterMs: 1011 },
     { type: 'click', x: 965, y: 515, afterMs: 1173 },
     { type: 'click', x: 1015, y: 360, afterMs: 955 },
     { type: 'click', x: 1145, y: 360, afterMs: 831 },
     { type: 'waitUntilWin', timeoutMs: 45000 }
    ]
   }
  },
  {
   code: 'G11_L21',
   num: 21,
   stage: 3,
   isSafeIntro: false,
   origin: 'new',
   title: 'Cổng Ziczac Xanh Lá',
   goal: 'Vượt mê cung tường ziczac, pha Xanh lá và Đỏ gọi 2 Búp Chuông mở đường về đích',
   hint: 'Nền Đỏ phun Xanh lá • Nền Xanh lá phun Đỏ • Né 2 vũng bùn hai bên',
   skillTag: 'G11_SKILL_ZIGZAG_CONTRAST',
   skillLabel: 'Phối hợp cặp tương phản Đỏ – Xanh lá qua mê cung ziczac',
   novelty: 'Mê cung ziczac 2 tường song song đối xứng',
   winRule: 'Đánh thức đủ 3 Tượng Hoa rồi bước vào Cổng Cầu Vồng',
   bonusRule: 'Đạt 3 sao khi không mất tim, không dẫm bùn và chạm tối đa 6 lượt sơn/rửa',
   seed: 1121,
   config: {
    parMoves: 6,
    start: [110, 515],
    portal: [1145, 210],
    bushes: [[110, 515], [610, 360]],
    drops: [
     { x: 235, y: 515, mask: 2 },
     { x: 235, y: 225, mask: 4 },
     { x: 725, y: 515, mask: 1 }
    ],
    fountains: [[610, 210]],
    carpets: [
     { x: 465, y: 225, rx: 110, ry: 66, mask: 6 },
     { x: 870, y: 515, rx: 110, ry: 66, mask: 1 }
    ],
    owls: [
     { x: 465, y: 115, range: 165, fovDeg: 52, baseDeg: 90, sweepDeg: 28, speed: 1.35, phase: 0 },
     { x: 1010, y: 140, range: 230, fovDeg: 70, baseDeg: 105, sweepDeg: 28, speed: 1.4, phase: 1.3 }
    ],
    statues: [
     { x: 465, y: 225, mask: 6 },
     { x: 870, y: 515, mask: 1 },
     { x: 1015, y: 315, mask: 1 }
    ],
    bells: [
     { x: 465, y: 400, bgMask: 1, owlIndices: [0], distractDeg: -90, duration: 14 },
     { x: 870, y: 360, bgMask: 6, owlIndices: [1], distractDeg: 0, duration: 15 }
    ],
    obstacles: [
     { type: 'wall', x: 335, y: 285, w: 32, h: 270 },
     { type: 'wall', x: 725, y: 115, w: 32, h: 285 }
    ],
    puddles: [
     { x: 235, y: 370, rx: 56, ry: 34 },
     { x: 1005, y: 475, rx: 58, ry: 36 }
    ]
   },
   testScript: {
    actions: [
     { type: 'click', x: 235, y: 515, afterMs: 812 },
     { type: 'click', x: 162, y: 382, afterMs: 913 },
     { type: 'click', x: 172, y: 282, afterMs: 720 },
     { type: 'click', x: 235, y: 225, afterMs: 661 },
     { type: 'click', x: 465, y: 225, afterMs: 1208 },
     { type: 'click', x: 465, y: 400, afterMs: 1001 },
     { type: 'key', key: ' ', afterMs: 450 },
     { type: 'click', x: 610, y: 210, afterMs: 1242 },
     { type: 'click', x: 725, y: 515, afterMs: 1571 },
     { type: 'click', x: 870, y: 515, afterMs: 888 },
     { type: 'click', x: 870, y: 360, afterMs: 925 },
     { type: 'key', key: ' ', afterMs: 450 },
     { type: 'click', x: 1015, y: 315, afterMs: 913 },
     { type: 'click', x: 1145, y: 210, afterMs: 971 },
     { type: 'waitUntilWin', timeoutMs: 45000 }
    ]
   }
  },
  {
   code: 'G11_L22',
   num: 22,
   stage: 3,
   isSafeIntro: false,
   origin: 'new',
   title: 'Đầm Tím Gọi Bướm',
   goal: 'Tạo màu Tím (Đỏ+Lam) rồi Tím phun Búp Chuông nền Vàng, né bùn mở 3 Hoa',
   hint: 'Tím <-> Vàng tương phản • Đừng quên ghé Vòi Sương trước khi lấy Lam mới',
   skillTag: 'G11_SKILL_PURPLE_YELLOW_MAZE',
   skillLabel: 'Phối hợp cặp Vàng – Tím trong mê cung có 2 vũng bùn',
   novelty: 'Mê cung 3 đá tảng và tường ngang phân tầng trên dưới',
   winRule: 'Đánh thức đủ 3 Tượng Hoa rồi bước vào Cổng Cầu Vồng',
   bonusRule: 'Đạt 3 sao khi không mất tim, không dẫm bùn và chạm tối đa 7 lượt sơn/rửa',
   seed: 1122,
   config: {
    parMoves: 7,
    start: [110, 215],
    portal: [1145, 360],
    bushes: [[110, 215], [640, 215], [880, 515]],
    drops: [
     { x: 225, y: 215, mask: 1 },
     { x: 335, y: 215, mask: 4 },
     { x: 685, y: 515, mask: 2 },
     { x: 985, y: 515, mask: 4 }
    ],
    fountains: [[545, 515], [855, 360]],
    carpets: [
     { x: 425, y: 285, rx: 145, ry: 100, mask: 5 },
     { x: 990, y: 215, rx: 115, ry: 68, mask: 4 }
    ],
    owls: [
     { x: 465, y: 120, range: 255, fovDeg: 46, baseDeg: 90, sweepDeg: 20, speed: 1.35, phase: 0.4 },
     { x: 990, y: 115, range: 135, fovDeg: 50, baseDeg: 90, sweepDeg: 28, speed: 1.4, phase: 1.8 }
    ],
    statues: [
     { x: 465, y: 350, mask: 5 },
     { x: 785, y: 515, mask: 2 },
     { x: 990, y: 215, mask: 4 }
    ],
    bells: [
     { x: 350, y: 515, bgMask: 2, owlIndices: [0], distractDeg: -90, duration: 16 },
     { x: 790, y: 215, bgMask: 5, owlIndices: [1], distractDeg: -90, duration: 15 }
    ],
    obstacles: [
     { type: 'wall', x: 560, y: 245, w: 220, h: 30 },
     { type: 'rock', x: 265, y: 370, r: 36 }
    ],
    puddles: [
     { x: 640, y: 360, rx: 56, ry: 34 },
     { x: 895, y: 445, rx: 52, ry: 32 }
    ]
   },
   testScript: {
    actions: [
     { type: 'click', x: 225, y: 215, afterMs: 774 },
     { type: 'click', x: 335, y: 215, afterMs: 756 },
     { type: 'click', x: 465, y: 350, afterMs: 1048 },
     { type: 'click', x: 350, y: 515, afterMs: 1099 },
     { type: 'key', key: ' ', afterMs: 450 },
     { type: 'click', x: 545, y: 515, afterMs: 1076 },
     { type: 'click', x: 685, y: 515, afterMs: 869 },
     { type: 'click', x: 785, y: 515, afterMs: 718 },
     { type: 'click', x: 812, y: 222, afterMs: 1451 },
     { type: 'click', x: 790, y: 215, afterMs: 428 },
     { type: 'key', key: ' ', afterMs: 450 },
     { type: 'click', x: 812, y: 222, afterMs: 428 },
     { type: 'click', x: 855, y: 360, afterMs: 886 },
     { type: 'click', x: 962, y: 412, afterMs: 789 },
     { type: 'click', x: 985, y: 515, afterMs: 739 },
     { type: 'click', x: 990, y: 215, afterMs: 1473 },
     { type: 'click', x: 1145, y: 360, afterMs: 1141 },
     { type: 'waitUntilWin', timeoutMs: 45000 }
    ]
   }
  },
  {
   code: 'G11_L23',
   num: 23,
   stage: 3,
   isSafeIntro: false,
   origin: 'new',
   title: 'Cầu Vồng Hai Cánh',
   goal: 'Vượt mê cung tường chữ T, dùng Cam và Lam mở khóa 2 Búp Chuông và 3 Hoa',
   hint: 'Cam <-> Lam là cặp tương phản! Rửa sạch ở Vòi Sương sau khi dùng Cam',
   skillTag: 'G11_SKILL_ORANGE_BLUE_T',
   skillLabel: 'Vận dụng cặp Cam – Lam vượt tường chắn chữ T',
   novelty: 'Tường chữ T phân chia khu vực trên dưới ở giữa sân vườn',
   winRule: 'Đánh thức đủ 3 Tượng Hoa rồi bước vào Cổng Cầu Vồng',
   bonusRule: 'Đạt 3 sao khi không mất tim, không dẫm bùn và chạm tối đa 7 lượt sơn/rửa',
   seed: 1123,
   config: {
    parMoves: 7,
    start: [110, 360],
    portal: [1145, 360],
    bushes: [[110, 360], [640, 210]],
    drops: [
     { x: 205, y: 215, mask: 1 },
     { x: 300, y: 215, mask: 2 },
     { x: 570, y: 515, mask: 4 },
     { x: 920, y: 215, mask: 2 }
    ],
    fountains: [[470, 515], [765, 215]],
    carpets: [
     { x: 355, y: 295, rx: 135, ry: 95, mask: 3 },
     { x: 880, y: 515, rx: 115, ry: 68, mask: 4 }
    ],
    owls: [
     { x: 380, y: 120, range: 265, fovDeg: 46, baseDeg: 90, sweepDeg: 18, speed: 1.4, phase: 0.2 },
     { x: 1020, y: 165, range: 245, fovDeg: 68, baseDeg: 100, sweepDeg: 28, speed: 1.45, phase: 1.5 }
    ],
    statues: [
     { x: 380, y: 360, mask: 3 },
     { x: 880, y: 515, mask: 4 },
     { x: 1030, y: 360, mask: 6 }
    ],
    bells: [
     { x: 255, y: 515, bgMask: 4, owlIndices: [0], distractDeg: -90, duration: 15 },
     { x: 720, y: 515, bgMask: 3, owlIndices: [1], distractDeg: -90, duration: 18 }
    ],
    obstacles: [
     { type: 'wall', x: 565, y: 185, w: 32, h: 245 },
     { type: 'wall', x: 565, y: 345, w: 195, h: 30 }
    ],
    puddles: [
     { x: 250, y: 360, rx: 52, ry: 34 },
     { x: 880, y: 350, rx: 56, ry: 34 }
    ]
   },
   testScript: {
    actions: [
     { type: 'click', x: 205, y: 215, afterMs: 995 },
     { type: 'click', x: 300, y: 215, afterMs: 699 },
     { type: 'click', x: 380, y: 360, afterMs: 965 },
     { type: 'click', x: 255, y: 515, afterMs: 1092 },
     { type: 'key', key: ' ', afterMs: 450 },
     { type: 'click', x: 470, y: 515, afterMs: 1152 },
     { type: 'click', x: 570, y: 515, afterMs: 718 },
     { type: 'click', x: 720, y: 515, afterMs: 907 },
     { type: 'key', key: ' ', afterMs: 450 },
     { type: 'click', x: 880, y: 515, afterMs: 944 },
     { type: 'click', x: 952, y: 362, afterMs: 979 },
     { type: 'click', x: 942, y: 232, afterMs: 833 },
     { type: 'click', x: 920, y: 215, afterMs: 445 },
     { type: 'click', x: 1030, y: 360, afterMs: 1027 },
     { type: 'click', x: 1145, y: 360, afterMs: 774 },
     { type: 'waitUntilWin', timeoutMs: 45000 }
    ]
   }
  },
  {
   code: 'G11_L24',
   num: 24,
   stage: 3,
   isSafeIntro: false,
   origin: 'new',
   title: 'Đèn Cú Canh Cổng',
   goal: 'Đánh thức 3 Tượng Hoa và dùng 3 Búp Chuông giữ 3 đèn Cú quay đi cùng lúc',
   hint: 'Kích hoạt Búp Chuông trước khi chạy qua hành lang về Cổng Cầu Vồng',
   skillTag: 'G11_SKILL_THREE_OWLS_GATE',
   skillLabel: 'Điều phối 3 Búp Chuông dời 3 đèn Cú trong mê cung',
   novelty: 'Lần đầu có cả 3 Búp Chuông tương phản phối hợp mở đường về đích',
   winRule: 'Đánh thức đủ 3 Tượng Hoa rồi bước vào Cổng Cầu Vồng',
   bonusRule: 'Đạt 3 sao khi không mất tim, không dẫm bùn và chạm tối đa 8 lượt sơn/rửa',
   seed: 1124,
   config: {
    parMoves: 8,
    start: [110, 360],
    portal: [1145, 360],
    bushes: [[110, 360], [610, 360]],
    drops: [
     { x: 215, y: 210, mask: 1 },
     { x: 305, y: 210, mask: 2 },
     { x: 615, y: 515, mask: 4 },
     { x: 785, y: 210, mask: 1 }
    ],
    fountains: [[515, 210], [685, 210]],
    carpets: [
     { x: 390, y: 295, rx: 140, ry: 98, mask: 3 },
     { x: 890, y: 515, rx: 110, ry: 66, mask: 4 }
    ],
    owls: [
     { x: 425, y: 120, range: 255, fovDeg: 46, baseDeg: 90, sweepDeg: 18, speed: 1.4, phase: 0 },
     { x: 890, y: 585, range: 215, fovDeg: 58, baseDeg: -90, sweepDeg: 24, speed: 1.4, phase: 1.1 },
     { x: 1035, y: 165, range: 245, fovDeg: 70, baseDeg: 80, sweepDeg: 22, speed: 1.45, phase: 2 }
    ],
    statues: [
     { x: 425, y: 360, mask: 3 },
     { x: 890, y: 515, mask: 4 },
     { x: 1035, y: 360, mask: 5 }
    ],
    bells: [
     { x: 270, y: 515, bgMask: 4, owlIndices: [0], distractDeg: -90, duration: 18 },
     { x: 730, y: 515, bgMask: 3, owlIndices: [1], distractDeg: 90, duration: 28 },
     { x: 785, y: 360, bgMask: 3, owlIndices: [2], distractDeg: -90, duration: 32 }
    ],
    obstacles: [
     { type: 'wall', x: 540, y: 275, w: 30, h: 170 },
     { type: 'rock', x: 705, y: 360, r: 30 }
    ],
    puddles: [
     { x: 255, y: 355, rx: 52, ry: 32 },
     { x: 425, y: 505, rx: 52, ry: 30 }
    ]
   },
   testScript: {
    actions: [
     { type: 'click', x: 215, y: 210, afterMs: 1031 },
     { type: 'click', x: 305, y: 210, afterMs: 680 },
     { type: 'click', x: 425, y: 360, afterMs: 1065 },
     { type: 'click', x: 270, y: 515, afterMs: 1168 },
     { type: 'key', key: ' ', afterMs: 450 },
     { type: 'click', x: 515, y: 210, afterMs: 1817 },
     { type: 'click', x: 602, y: 252, afterMs: 705 },
     { type: 'click', x: 615, y: 515, afterMs: 1334 },
     { type: 'click', x: 730, y: 515, afterMs: 774 },
     { type: 'key', key: ' ', afterMs: 450 },
     { type: 'click', x: 785, y: 360, afterMs: 961 },
     { type: 'key', key: ' ', afterMs: 450 },
     { type: 'click', x: 890, y: 515, afterMs: 1047 },
     { type: 'click', x: 785, y: 210, afterMs: 1558 },
     { type: 'click', x: 1035, y: 360, afterMs: 1441 },
     { type: 'click', x: 1145, y: 360, afterMs: 756 },
     { type: 'waitUntilWin', timeoutMs: 45000 }
    ]
   }
  },
  {
   code: 'G11_L25',
   num: 25,
   stage: 3,
   isSafeIntro: false,
   origin: 'new',
   title: 'Ba Phòng Mê Cung',
   goal: 'Vượt qua 3 khoang tường đá nối tiếp để đánh thức 3 Tượng Hoa',
   hint: 'Đi qua từng cửa khoang, chú ý né 3 vũng bùn rải dọc đường',
   skillTag: 'G11_SKILL_THREE_ROOMS',
   skillLabel: 'Di chuyển qua mê cung 3 phòng có vũng bùn canh cửa',
   novelty: 'Mê cung 3 khoang kín với cửa mở lệch trên – dưới',
   winRule: 'Đánh thức đủ 3 Tượng Hoa rồi bước vào Cổng Cầu Vồng',
   bonusRule: 'Đạt 3 sao khi không mất tim, không dẫm bùn và chạm tối đa 6 lượt sơn/rửa',
   seed: 1125,
   config: {
    parMoves: 6,
    start: [110, 210],
    portal: [1145, 505],
    bushes: [[110, 210], [585, 515], [965, 210]],
    drops: [
     { x: 225, y: 515, mask: 2 },
     { x: 325, y: 515, mask: 4 },
     { x: 685, y: 210, mask: 1 },
     { x: 810, y: 210, mask: 2 }
    ],
    fountains: [[585, 360]],
    carpets: [
     { x: 335, y: 210, rx: 105, ry: 66, mask: 6 },
     { x: 965, y: 360, rx: 115, ry: 68, mask: 3 }
    ],
    owls: [
     { x: 335, y: 115, range: 155, fovDeg: 52, baseDeg: 90, sweepDeg: 28, speed: 1.4, phase: 0.3 },
     { x: 965, y: 135, range: 245, fovDeg: 64, baseDeg: 90, sweepDeg: 28, speed: 1.45, phase: 1.6 }
    ],
    statues: [
     { x: 335, y: 210, mask: 6 },
     { x: 965, y: 360, mask: 3 },
     { x: 1015, y: 515, mask: 3 }
    ],
    bells: [
     { x: 215, y: 365, bgMask: 1, owlIndices: [0], distractDeg: -90, duration: 15 },
     { x: 685, y: 515, bgMask: 4, owlIndices: [1], distractDeg: -10, duration: 16 }
    ],
    obstacles: [
     { type: 'wall', x: 455, y: 110, w: 30, h: 310 },
     { type: 'wall', x: 815, y: 260, w: 30, h: 350 }
    ],
    puddles: [
     { x: 455, y: 515, rx: 54, ry: 32 },
     { x: 640, y: 360, rx: 52, ry: 32 },
     { x: 1070, y: 210, rx: 54, ry: 32 }
    ]
   },
   testScript: {
    actions: [
     { type: 'click', x: 225, y: 515, afterMs: 1571 },
     { type: 'click', x: 325, y: 515, afterMs: 718 },
     { type: 'click', x: 335, y: 210, afterMs: 1492 },
     { type: 'click', x: 215, y: 365, afterMs: 1080 },
     { type: 'key', key: ' ', afterMs: 450 },
     { type: 'click', x: 452, y: 452, afterMs: 1293 },
     { type: 'click', x: 512, y: 452, afterMs: 567 },
     { type: 'click', x: 572, y: 362, afterMs: 749 },
     { type: 'click', x: 582, y: 312, afterMs: 533 },
     { type: 'click', x: 685, y: 210, afterMs: 888 },
     { type: 'click', x: 810, y: 210, afterMs: 812 },
     { type: 'click', x: 782, y: 242, afterMs: 501 },
     { type: 'click', x: 685, y: 515, afterMs: 1434 },
     { type: 'key', key: ' ', afterMs: 450 },
     { type: 'click', x: 772, y: 172, afterMs: 1676 },
     { type: 'click', x: 812, y: 162, afterMs: 496 },
     { type: 'click', x: 852, y: 172, afterMs: 496 },
     { type: 'click', x: 965, y: 360, afterMs: 1168 },
     { type: 'click', x: 1015, y: 515, afterMs: 955 },
     { type: 'click', x: 1145, y: 505, afterMs: 833 },
     { type: 'waitUntilWin', timeoutMs: 45000 }
    ]
   }
  },
  {
   code: 'G11_L26',
   num: 26,
   stage: 3,
   isSafeIntro: false,
   origin: 'new',
   title: 'Đảo Màu Chữ U',
   goal: 'Vòng qua tường chữ U khổng lồ, dời 2 đèn Cú và mở 3 Tượng Hoa',
   hint: 'Giữ màu Đỏ mở Hoa Đỏ rồi thêm Lam thành Tím phun vào Chuông nền Vàng!',
   skillTag: 'G11_SKILL_U_WALL_CHAIN',
   skillLabel: 'Tối ưu chuỗi Đỏ -> Tím mở Hoa và kích hoạt Búp Chuông',
   novelty: 'Tường chữ U bao quanh khu vườn trung tâm',
   winRule: 'Đánh thức đủ 3 Tượng Hoa rồi bước vào Cổng Cầu Vồng',
   bonusRule: 'Đạt 3 sao khi không mất tim, không dẫm bùn và chạm tối đa 6 lượt sơn/rửa',
   seed: 1126,
   config: {
    parMoves: 6,
    start: [110, 360],
    portal: [1145, 360],
    bushes: [[110, 360], [640, 360]],
    drops: [
     { x: 225, y: 205, mask: 1 },
     { x: 475, y: 205, mask: 4 },
     { x: 765, y: 515, mask: 2 }
    ],
    fountains: [[640, 515]],
    carpets: [
     { x: 345, y: 205, rx: 100, ry: 64, mask: 1 },
     { x: 965, y: 215, rx: 115, ry: 68, mask: 2 }
    ],
    owls: [
     { x: 765, y: 120, range: 235, fovDeg: 64, baseDeg: 90, sweepDeg: 28, speed: 1.4, phase: 0.2 },
     { x: 965, y: 545, range: 235, fovDeg: 66, baseDeg: -95, sweepDeg: 26, speed: 1.45, phase: 1.6 }
    ],
    statues: [
     { x: 345, y: 205, mask: 1 },
     { x: 640, y: 205, mask: 5 },
     { x: 965, y: 215, mask: 2 }
    ],
    bells: [
     { x: 475, y: 360, bgMask: 2, owlIndices: [0], distractDeg: -90, duration: 15 },
     { x: 840, y: 215, bgMask: 5, owlIndices: [1], distractDeg: 90, duration: 15 }
    ],
    obstacles: [
     { type: 'wall', x: 545, y: 260, w: 30, h: 170 },
     { type: 'wall', x: 545, y: 400, w: 200, h: 30 },
     { type: 'wall', x: 715, y: 260, w: 30, h: 170 }
    ],
    puddles: [
     { x: 235, y: 510, rx: 60, ry: 36 },
     { x: 1055, y: 510, rx: 56, ry: 34 }
    ]
   },
   testScript: {
    actions: [
     { type: 'click', x: 225, y: 205, afterMs: 1069 },
     { type: 'click', x: 345, y: 205, afterMs: 793 },
     { type: 'click', x: 475, y: 205, afterMs: 831 },
     { type: 'click', x: 640, y: 205, afterMs: 963 },
     { type: 'click', x: 462, y: 152, afterMs: 1041 },
     { type: 'click', x: 422, y: 192, afterMs: 554 },
     { type: 'click', x: 475, y: 360, afterMs: 1005 },
     { type: 'key', key: ' ', afterMs: 450 },
     { type: 'click', x: 522, y: 462, afterMs: 764 },
     { type: 'click', x: 640, y: 515, afterMs: 829 },
     { type: 'click', x: 765, y: 515, afterMs: 812 },
     { type: 'click', x: 840, y: 215, afterMs: 1507 },
     { type: 'key', key: ' ', afterMs: 450 },
     { type: 'click', x: 965, y: 215, afterMs: 812 },
     { type: 'click', x: 1145, y: 360, afterMs: 1213 },
     { type: 'waitUntilWin', timeoutMs: 45000 }
    ]
   }
  },
  {
   code: 'G11_L27',
   num: 27,
   stage: 3,
   isSafeIntro: false,
   origin: 'new',
   title: 'Sân Vườn Bốn Bướm',
   goal: 'Gọi đủ 4 đàn Bướm Ánh Sáng vượt 3 đèn Cú mở 3 Tượng Hoa',
   hint: 'Cặp tương phản: Đỏ↔Xanh lá • Vàng↔Tím • Lam↔Cam',
   skillTag: 'G11_SKILL_FOUR_BELLS_STAGE3',
   skillLabel: 'Thực hành 4 Búp Chuông tương phản liên hoàn',
   novelty: '4 Búp Chuông phân bố đều 4 góc hành lang mê cung',
   winRule: 'Đánh thức đủ 3 Tượng Hoa rồi bước vào Cổng Cầu Vồng',
   bonusRule: 'Đạt 3 sao khi không mất tim, không dẫm bùn và chạm tối đa 8 lượt sơn/rửa',
   seed: 1127,
   config: {
    parMoves: 8,
    start: [110, 360],
    portal: [1145, 360],
    bushes: [[110, 360], [640, 360]],
    drops: [
     { x: 235, y: 205, mask: 1 },
     { x: 355, y: 205, mask: 2 },
     { x: 640, y: 515, mask: 4 },
     { x: 925, y: 205, mask: 2 }
    ],
    fountains: [[515, 360], [775, 360]],
    carpets: [
     { x: 465, y: 205, rx: 105, ry: 64, mask: 3 },
     { x: 970, y: 515, rx: 110, ry: 66, mask: 6 }
    ],
    owls: [
     { x: 465, y: 115, range: 135, fovDeg: 50, baseDeg: 90, sweepDeg: 26, speed: 1.4, phase: 0 },
     { x: 970, y: 175, range: 245, fovDeg: 70, baseDeg: 100, sweepDeg: 26, speed: 1.45, phase: 1.3 },
     { x: 970, y: 545, range: 215, fovDeg: 64, baseDeg: -95, sweepDeg: 26, speed: 1.45, phase: 2.2 }
    ],
    statues: [
     { x: 465, y: 205, mask: 3 },
     { x: 765, y: 515, mask: 4 },
     { x: 970, y: 515, mask: 6 }
    ],
    bells: [
     { x: 245, y: 515, bgMask: 4, owlIndices: [0], distractDeg: -90, duration: 15 },
     { x: 520, y: 515, bgMask: 3, owlIndices: [1], distractDeg: -90, duration: 18 },
     { x: 775, y: 205, bgMask: 1, owlIndices: [2], distractDeg: 90, duration: 16 },
     { x: 775, y: 435, bgMask: 5, owlIndices: [2], distractDeg: 90, duration: 18 }
    ],
    obstacles: [
     { type: 'wall', x: 350, y: 325, w: 30, h: 170 },
     { type: 'rock', x: 640, y: 215, r: 34 }
    ],
    puddles: [
     { x: 245, y: 360, rx: 52, ry: 32 },
     { x: 845, y: 360, rx: 52, ry: 32 }
    ]
   },
   testScript: {
    actions: [
     { type: 'click', x: 235, y: 205, afterMs: 1092 },
     { type: 'click', x: 355, y: 205, afterMs: 793 },
     { type: 'click', x: 465, y: 205, afterMs: 756 },
     { type: 'click', x: 322, y: 302, afterMs: 993 },
     { type: 'click', x: 302, y: 452, afterMs: 912 },
     { type: 'click', x: 245, y: 515, afterMs: 661 },
     { type: 'key', key: ' ', afterMs: 450 },
     { type: 'click', x: 362, y: 522, afterMs: 783 },
     { type: 'click', x: 412, y: 522, afterMs: 529 },
     { type: 'click', x: 515, y: 360, afterMs: 1065 },
     { type: 'click', x: 640, y: 515, afterMs: 1092 },
     { type: 'click', x: 520, y: 515, afterMs: 793 },
     { type: 'key', key: ' ', afterMs: 450 },
     { type: 'click', x: 632, y: 562, afterMs: 799 },
     { type: 'click', x: 712, y: 562, afterMs: 642 },
     { type: 'click', x: 765, y: 515, afterMs: 608 },
     { type: 'click', x: 775, y: 360, afterMs: 927 },
     { type: 'click', x: 792, y: 322, afterMs: 498 },
     { type: 'click', x: 925, y: 205, afterMs: 1009 },
     { type: 'click', x: 722, y: 332, afterMs: 1244 },
     { type: 'click', x: 722, y: 392, afterMs: 567 },
     { type: 'click', x: 775, y: 435, afterMs: 598 },
     { type: 'key', key: ' ', afterMs: 450 },
     { type: 'click', x: 640, y: 515, afterMs: 933 },
     { type: 'click', x: 970, y: 515, afterMs: 1586 },
     { type: 'click', x: 1145, y: 360, afterMs: 1223 },
     { type: 'waitUntilWin', timeoutMs: 45000 }
    ]
   }
  },
  {
   code: 'G11_L28',
   num: 28,
   stage: 3,
   isSafeIntro: false,
   origin: 'new',
   title: 'Cánh Đồng Đá Tảng',
   goal: 'Luồn lách qua bãi đá và vũng bùn, mở khóa 3 Tượng Hoa (Đỏ, Xanh lá, Tím)',
   hint: 'Dùng Búp Chuông kéo 2 Cú gác cổng về hai phía trước khi đi giữa sân',
   skillTag: 'G11_SKILL_BOULDER_SLALOM',
   skillLabel: 'Di chuyển khéo léo qua cụm đá tảng & vũng bùn',
   novelty: 'Mê cung kết hợp tường ngang và 4 đá tảng lệch hàng',
   winRule: 'Đánh thức đủ 3 Tượng Hoa rồi bước vào Cổng Cầu Vồng',
   bonusRule: 'Đạt 3 sao khi không mất tim, không dẫm bùn và chạm tối đa 7 lượt sơn/rửa',
   seed: 1128,
   config: {
    parMoves: 7,
    start: [110, 360],
    portal: [1145, 360],
    bushes: [[110, 360], [640, 360]],
    drops: [
     { x: 230, y: 205, mask: 1 },
     { x: 465, y: 515, mask: 2 },
     { x: 585, y: 515, mask: 4 },
     { x: 880, y: 205, mask: 1 }
    ],
    fountains: [[355, 515], [765, 205]],
    carpets: [
     { x: 345, y: 205, rx: 100, ry: 64, mask: 1 },
     { x: 765, y: 515, rx: 105, ry: 64, mask: 6 }
    ],
    owls: [
     { x: 640, y: 120, range: 210, fovDeg: 48, baseDeg: 90, sweepDeg: 22, speed: 1.45, phase: 0.2 },
     { x: 1015, y: 535, range: 235, fovDeg: 68, baseDeg: -100, sweepDeg: 26, speed: 1.45, phase: 1.6 }
    ],
    statues: [
     { x: 345, y: 205, mask: 1 },
     { x: 765, y: 515, mask: 6 },
     { x: 1015, y: 360, mask: 5 }
    ],
    bells: [
     { x: 430, y: 205, bgMask: 6, owlIndices: [0], distractDeg: -90, duration: 15 },
     { x: 925, y: 515, bgMask: 1, owlIndices: [1], distractDeg: 90, duration: 15 }
    ],
    obstacles: [
     { type: 'rock', x: 255, y: 365, r: 34 },
     { type: 'rock', x: 545, y: 365, r: 34 },
     { type: 'wall', x: 840, y: 325, w: 30, h: 165 }
    ],
    puddles: [
     { x: 400, y: 365, rx: 52, ry: 32 },
     { x: 695, y: 365, rx: 52, ry: 32 },
     { x: 1030, y: 205, rx: 54, ry: 32 }
    ]
   },
   testScript: {
    actions: [
     { type: 'click', x: 230, y: 205, afterMs: 1080 },
     { type: 'click', x: 345, y: 205, afterMs: 774 },
     { type: 'click', x: 430, y: 205, afterMs: 661 },
     { type: 'key', key: ' ', afterMs: 450 },
     { type: 'click', x: 472, y: 382, afterMs: 1027 },
     { type: 'click', x: 355, y: 515, afterMs: 1009 },
     { type: 'click', x: 465, y: 515, afterMs: 756 },
     { type: 'click', x: 585, y: 515, afterMs: 793 },
     { type: 'click', x: 765, y: 515, afterMs: 1020 },
     { type: 'click', x: 912, y: 522, afterMs: 896 },
     { type: 'click', x: 925, y: 515, afterMs: 396 },
     { type: 'key', key: ' ', afterMs: 450 },
     { type: 'click', x: 902, y: 292, afterMs: 1186 },
     { type: 'click', x: 765, y: 205, afterMs: 953 },
     { type: 'click', x: 880, y: 205, afterMs: 774 },
     { type: 'click', x: 742, y: 412, afterMs: 1279 },
     { type: 'click', x: 585, y: 515, afterMs: 1049 },
     { type: 'click', x: 902, y: 522, afterMs: 1537 },
     { type: 'click', x: 1015, y: 360, afterMs: 1086 },
     { type: 'click', x: 1145, y: 360, afterMs: 831 },
     { type: 'waitUntilWin', timeoutMs: 45000 }
    ]
   }
  },
  {
   code: 'G11_L29',
   num: 29,
   stage: 3,
   isSafeIntro: false,
   origin: 'new',
   title: 'Mê Cung Lăng Kính',
   goal: 'Vượt 2 bức tường chắn kép và 3 Cú canh giữ 3 Tượng Hoa (Vàng, Cam, Lam)',
   hint: 'Phun Cam lên chuông nền Lam để kéo Cú bên phải trước khi tiến vào!',
   skillTag: 'G11_SKILL_PRISM_MAZE',
   skillLabel: 'Dẫn dụ nhiều đèn Cú cùng lúc bằng màu tương phản chuẩn xác',
   novelty: 'Mê cung 2 phòng đôi chia 4 góc vườn',
   winRule: 'Đánh thức đủ 3 Tượng Hoa rồi bước vào Cổng Cầu Vồng',
   bonusRule: 'Đạt 3 sao khi không mất tim, không dẫm bùn và chạm tối đa 7 lượt sơn/rửa',
   seed: 1129,
   config: {
    parMoves: 7,
    start: [110, 360],
    portal: [1145, 360],
    bushes: [[110, 360], [640, 210]],
    drops: [
     { x: 235, y: 210, mask: 2 },
     { x: 465, y: 210, mask: 1 },
     { x: 790, y: 515, mask: 4 }
    ],
    fountains: [[640, 515]],
    carpets: [
     { x: 350, y: 210, rx: 100, ry: 64, mask: 2 },
     { x: 790, y: 210, rx: 115, ry: 68, mask: 3 }
    ],
    owls: [
     { x: 350, y: 115, range: 130, fovDeg: 50, baseDeg: 90, sweepDeg: 26, speed: 1.45, phase: 0 },
     { x: 985, y: 145, range: 235, fovDeg: 68, baseDeg: 95, sweepDeg: 26, speed: 1.45, phase: 1.1 },
     { x: 985, y: 560, range: 230, fovDeg: 68, baseDeg: -95, sweepDeg: 26, speed: 1.45, phase: 2.1 }
    ],
    statues: [
     { x: 350, y: 210, mask: 2 },
     { x: 790, y: 210, mask: 3 },
     { x: 990, y: 360, mask: 4 }
    ],
    bells: [
     { x: 640, y: 360, bgMask: 4, owlIndices: [1], distractDeg: -90, duration: 18 },
     { x: 730, y: 360, bgMask: 4, owlIndices: [2], distractDeg: 90, duration: 18 }
    ],
    obstacles: [
     { type: 'wall', x: 380, y: 325, w: 205, h: 30 },
     { type: 'wall', x: 705, y: 325, w: 180, h: 30 }
    ],
    puddles: [
     { x: 235, y: 505, rx: 58, ry: 34 },
     { x: 520, y: 505, rx: 54, ry: 32 },
     { x: 1015, y: 510, rx: 56, ry: 34 }
    ]
   },
   testScript: {
    actions: [
     { type: 'click', x: 235, y: 210, afterMs: 1077 },
     { type: 'click', x: 350, y: 210, afterMs: 774 },
     { type: 'click', x: 465, y: 210, afterMs: 774 },
     { type: 'click', x: 790, y: 210, afterMs: 1567 },
     { type: 'click', x: 672, y: 312, afterMs: 929 },
     { type: 'click', x: 640, y: 360, afterMs: 558 },
     { type: 'key', key: ' ', afterMs: 450 },
     { type: 'click', x: 692, y: 382, afterMs: 554 },
     { type: 'click', x: 732, y: 382, afterMs: 491 },
     { type: 'key', key: ' ', afterMs: 450 },
     { type: 'click', x: 640, y: 515, afterMs: 951 },
     { type: 'click', x: 790, y: 515, afterMs: 907 },
     { type: 'click', x: 990, y: 360, afterMs: 1295 },
     { type: 'click', x: 1145, y: 360, afterMs: 925 },
     { type: 'waitUntilWin', timeoutMs: 45000 }
    ]
   }
  },
  {
   code: 'G11_L30',
   num: 30,
   stage: 3,
   isSafeIntro: false,
   origin: 'new',
   title: 'Khúc Hát Sắc Màu',
   goal: 'Tổng kết Chặng 3: mở đủ 4 Tượng Hoa trong mê cung 3 Cú và 3 vũng bùn',
   hint: 'Vàng -> Xanh lá -> rửa sương -> Đỏ -> Tím! Né kỹ 3 vũng bùn giữa lối đi',
   skillTag: 'G11_SKILL_S3_FINALE',
   skillLabel: 'Tổng kết Chặng 3: thành thạo pha màu, ngụy trang & tương phản trong mê cung',
   novelty: 'Mê cung tổng kết Chặng 3 với 4 Tượng Hoa và 2 Búp Chuông chiến lược',
   winRule: 'Đánh thức đủ 4 Tượng Hoa rồi bước vào Cổng Cầu Vồng',
   bonusRule: 'Đạt 3 sao khi không mất tim, không dẫm bùn và chạm tối đa 7 lượt sơn/rửa',
   seed: 1130,
   config: {
    parMoves: 7,
    start: [110, 360],
    portal: [1145, 360],
    bushes: [[110, 360], [640, 205]],
    drops: [
     { x: 225, y: 205, mask: 2 },
     { x: 455, y: 205, mask: 4 },
     { x: 720, y: 515, mask: 1 },
     { x: 855, y: 515, mask: 4 }
    ],
    fountains: [[615, 515]],
    carpets: [
     { x: 340, y: 205, rx: 100, ry: 64, mask: 2 },
     { x: 575, y: 205, rx: 105, ry: 64, mask: 6 }
    ],
    owls: [
     { x: 340, y: 115, range: 130, fovDeg: 50, baseDeg: 90, sweepDeg: 26, speed: 1.45, phase: 0 },
     { x: 850, y: 155, range: 240, fovDeg: 66, baseDeg: 78, sweepDeg: 24, speed: 1.45, phase: 1.2 },
     { x: 1065, y: 540, range: 205, fovDeg: 64, baseDeg: -100, sweepDeg: 26, speed: 1.5, phase: 2.1 }
    ],
    statues: [
     { x: 340, y: 205, mask: 2 },
     { x: 575, y: 205, mask: 6 },
     { x: 790, y: 515, mask: 1 },
     { x: 1035, y: 360, mask: 5 }
    ],
    bells: [
     { x: 455, y: 360, bgMask: 1, owlIndices: [1], distractDeg: -90, duration: 34 },
     { x: 740, y: 215, bgMask: 2, owlIndices: [2], distractDeg: 90, duration: 28 }
    ],
    obstacles: [
     { type: 'wall', x: 350, y: 400, w: 185, h: 30 },
     { type: 'wall', x: 735, y: 295, w: 30, h: 150 }
    ],
    puddles: [
     { x: 225, y: 505, rx: 56, ry: 34 },
     { x: 640, y: 355, rx: 50, ry: 32 },
     { x: 1015, y: 205, rx: 56, ry: 34 }
    ]
   },
   testScript: {
    actions: [
     { type: 'click', x: 225, y: 205, afterMs: 1069 },
     { type: 'click', x: 340, y: 205, afterMs: 774 },
     { type: 'click', x: 455, y: 205, afterMs: 774 },
     { type: 'click', x: 575, y: 205, afterMs: 793 },
     { type: 'click', x: 455, y: 360, afterMs: 1080 },
     { type: 'key', key: ' ', afterMs: 450 },
     { type: 'click', x: 562, y: 372, afterMs: 747 },
     { type: 'click', x: 615, y: 515, afterMs: 916 },
     { type: 'click', x: 720, y: 515, afterMs: 737 },
     { type: 'click', x: 790, y: 515, afterMs: 605 },
     { type: 'click', x: 855, y: 515, afterMs: 586 },
     { type: 'click', x: 792, y: 262, afterMs: 1324 },
     { type: 'click', x: 740, y: 215, afterMs: 605 },
     { type: 'key', key: ' ', afterMs: 450 },
     { type: 'click', x: 1035, y: 360, afterMs: 1581 },
     { type: 'click', x: 1145, y: 360, afterMs: 756 },
     { type: 'waitUntilWin', timeoutMs: 45000 }
    ]
   }
  },
  {
   code: 'G11_L31',
   num: 31,
   stage: 4,
   isSafeIntro: false,
   origin: 'new',
   title: 'Pháo Đài Đá Rêu',
   goal: 'Chinh phục mê cung pháo đài 3 tường chắn, 3 vũng bùn và 4 Tượng Hoa',
   hint: 'Phun Lam lên Búp Chuông nền Cam để mở đường qua 2 đèn Cú ở hành lang phải',
   skillTag: 'G11_SKILL_FORTRESS_4',
   skillLabel: 'Di chuyển đa khoang trong pháo đài tường rêu & 4 Tượng Hoa',
   novelty: 'Mở đầu Chặng 4: pháo đài đá rêu 3 tường ngăn dọc – ngang',
   winRule: 'Đánh thức đủ 4 Tượng Hoa rồi bước vào Cổng Cầu Vồng',
   bonusRule: 'Đạt 3 sao khi không mất tim, không dẫm bùn và chạm tối đa 8 lượt sơn/rửa',
   seed: 1131,
   config: {
    parMoves: 8,
    start: [110, 360],
    portal: [1145, 360],
    bushes: [[110, 360], [565, 360]],
    drops: [
     { x: 225, y: 205, mask: 1 },
     { x: 465, y: 205, mask: 2 },
     { x: 695, y: 515, mask: 4 },
     { x: 930, y: 205, mask: 1 }
    ],
    fountains: [[565, 515], [840, 360]],
    carpets: [
     { x: 345, y: 205, rx: 100, ry: 64, mask: 1 },
     { x: 695, y: 205, rx: 105, ry: 64, mask: 3 }
    ],
    owls: [
     { x: 695, y: 115, range: 155, fovDeg: 54, baseDeg: 90, sweepDeg: 28, speed: 1.5, phase: 0 },
     { x: 990, y: 145, range: 245, fovDeg: 68, baseDeg: 95, sweepDeg: 28, speed: 1.5, phase: 1.1 },
     { x: 990, y: 545, range: 235, fovDeg: 68, baseDeg: -95, sweepDeg: 28, speed: 1.5, phase: 2.2 }
    ],
    statues: [
     { x: 345, y: 205, mask: 1 },
     { x: 695, y: 205, mask: 3 },
     { x: 840, y: 515, mask: 4 },
     { x: 1020, y: 360, mask: 5 }
    ],
    bells: [
     { x: 455, y: 360, bgMask: 4, owlIndices: [0], distractDeg: -90, duration: 15 },
     { x: 805, y: 515, bgMask: 3, owlIndices: [1, 2], distractDeg: 0, duration: 18 }
    ],
    obstacles: [
     { type: 'wall', x: 365, y: 405, w: 30, h: 165 },
     { type: 'wall', x: 525, y: 120, w: 30, h: 190 },
     { type: 'wall', x: 855, y: 185, w: 30, h: 150 }
    ],
    puddles: [
     { x: 225, y: 510, rx: 56, ry: 34 },
     { x: 695, y: 360, rx: 52, ry: 32 },
     { x: 1020, y: 205, rx: 56, ry: 34 }
    ]
   },
   testScript: {
    actions: [
     { type: 'click', x: 225, y: 205, afterMs: 1069 },
     { type: 'click', x: 345, y: 205, afterMs: 793 },
     { type: 'click', x: 465, y: 205, afterMs: 793 },
     { type: 'click', x: 455, y: 360, afterMs: 927 },
     { type: 'key', key: ' ', afterMs: 450 },
     { type: 'click', x: 582, y: 342, afterMs: 825 },
     { type: 'click', x: 695, y: 205, afterMs: 1011 },
     { type: 'click', x: 622, y: 362, afterMs: 994 },
     { type: 'click', x: 565, y: 515, afterMs: 957 },
     { type: 'click', x: 695, y: 515, afterMs: 831 },
     { type: 'click', x: 805, y: 515, afterMs: 756 },
     { type: 'key', key: ' ', afterMs: 450 },
     { type: 'click', x: 840, y: 515, afterMs: 473 },
     { type: 'click', x: 912, y: 352, afterMs: 1013 },
     { type: 'click', x: 930, y: 205, afterMs: 899 },
     { type: 'click', x: 912, y: 372, afterMs: 974 },
     { type: 'click', x: 862, y: 412, afterMs: 582 },
     { type: 'click', x: 695, y: 515, afterMs: 1081 },
     { type: 'click', x: 1020, y: 360, afterMs: 1699 },
     { type: 'click', x: 1145, y: 360, afterMs: 812 },
     { type: 'waitUntilWin', timeoutMs: 45000 }
    ]
   }
  },
  {
   code: 'G11_L32',
   num: 32,
   stage: 4,
   isSafeIntro: false,
   origin: 'new',
   title: 'Ngã Tư Hương Sương',
   goal: 'Phối hợp 2 Vòi Sương ở ngã tư mê cung, dời 3 Cú và mở 4 Tượng Hoa',
   hint: 'Rửa sạch đúng lúc ở 2 Vòi Sương để lần lượt pha Xanh lá, Cam và Tím',
   skillTag: 'G11_SKILL_CROSSROAD_MIST',
   skillLabel: 'Tối ưu 2 Vòi Sương tại ngã tư 4 buồng màu sắc',
   novelty: 'Mê cung chữ thập 4 góc có 2 Vòi Sương ở tâm',
   winRule: 'Đánh thức đủ 4 Tượng Hoa rồi bước vào Cổng Cầu Vồng',
   bonusRule: 'Đạt 3 sao khi không mất tim, không dẫm bùn và chạm tối đa 9 lượt sơn/rửa',
   seed: 1132,
   config: {
    parMoves: 9,
    start: [110, 360],
    portal: [1145, 360],
    bushes: [[110, 360], [640, 515]],
    drops: [
     { x: 230, y: 205, mask: 2 },
     { x: 350, y: 205, mask: 4 },
     { x: 575, y: 515, mask: 1 },
     { x: 705, y: 515, mask: 2 },
     { x: 915, y: 205, mask: 4 }
    ],
    fountains: [[515, 360], [765, 360]],
    carpets: [
     { x: 465, y: 205, rx: 105, ry: 64, mask: 6 },
     { x: 850, y: 515, rx: 105, ry: 64, mask: 3 }
    ],
    owls: [
     { x: 465, y: 115, range: 155, fovDeg: 52, baseDeg: 90, sweepDeg: 28, speed: 1.5, phase: 0.2 },
     { x: 850, y: 585, range: 155, fovDeg: 54, baseDeg: -90, sweepDeg: 28, speed: 1.5, phase: 1.4 },
     { x: 1035, y: 165, range: 255, fovDeg: 70, baseDeg: 100, sweepDeg: 26, speed: 1.55, phase: 2.3 }
    ],
    statues: [
     { x: 465, y: 205, mask: 6 },
     { x: 850, y: 515, mask: 3 },
     { x: 1020, y: 205, mask: 5 },
     { x: 1020, y: 360, mask: 5 }
    ],
    bells: [
     { x: 350, y: 360, bgMask: 1, owlIndices: [0], distractDeg: -90, duration: 14 },
     { x: 765, y: 205, bgMask: 4, owlIndices: [1, 2], distractDeg: 0, duration: 18 }
    ],
    obstacles: [
     { type: 'wall', x: 360, y: 400, w: 165, h: 30 },
     { type: 'wall', x: 755, y: 400, w: 165, h: 30 },
     { type: 'rock', x: 640, y: 215, r: 32 }
    ],
    puddles: [
     { x: 235, y: 505, rx: 56, ry: 34 },
     { x: 640, y: 360, rx: 48, ry: 30 },
     { x: 965, y: 510, rx: 54, ry: 32 }
    ]
   },
   testScript: {
    actions: [
     { type: 'click', x: 230, y: 205, afterMs: 1080 },
     { type: 'click', x: 350, y: 205, afterMs: 793 },
     { type: 'click', x: 465, y: 205, afterMs: 774 },
     { type: 'click', x: 350, y: 360, afterMs: 1069 },
     { type: 'key', key: ' ', afterMs: 450 },
     { type: 'click', x: 515, y: 360, afterMs: 963 },
     { type: 'click', x: 552, y: 372, afterMs: 487 },
     { type: 'click', x: 575, y: 515, afterMs: 887 },
     { type: 'click', x: 705, y: 515, afterMs: 831 },
     { type: 'click', x: 712, y: 252, afterMs: 1333 },
     { type: 'click', x: 765, y: 205, afterMs: 608 },
     { type: 'key', key: ' ', afterMs: 450 },
     { type: 'click', x: 712, y: 352, afterMs: 930 },
     { type: 'click', x: 722, y: 462, afterMs: 757 },
     { type: 'click', x: 850, y: 515, afterMs: 863 },
     { type: 'click', x: 722, y: 452, afterMs: 879 },
     { type: 'click', x: 722, y: 372, afterMs: 642 },
     { type: 'click', x: 765, y: 360, afterMs: 509 },
     { type: 'click', x: 682, y: 402, afterMs: 692 },
     { type: 'click', x: 575, y: 515, afterMs: 928 },
     { type: 'click', x: 712, y: 372, afterMs: 1088 },
     { type: 'click', x: 712, y: 322, afterMs: 529 },
     { type: 'click', x: 915, y: 205, afterMs: 1225 },
     { type: 'click', x: 1020, y: 205, afterMs: 737 },
     { type: 'click', x: 1020, y: 360, afterMs: 925 },
     { type: 'click', x: 1145, y: 360, afterMs: 812 },
     { type: 'waitUntilWin', timeoutMs: 45000 }
    ]
   }
  },
  {
   code: 'G11_L33',
   num: 33,
   stage: 4,
   isSafeIntro: false,
   origin: 'new',
   title: 'Bốn Chuông Tứ Sắc',
   goal: 'Kích hoạt cả 4 Búp Chuông tương phản khác nhau và đánh thức 4 Tượng Hoa',
   hint: 'Mỗi chuông giữ một Cú ở góc riêng: Đỏ↔Xanh lá, Vàng↔Tím, Lam↔Cam',
   skillTag: 'G11_SKILL_QUAD_BELL_MASTER',
   skillLabel: 'Vận dụng toàn bộ 3 cặp màu tương phản qua 4 Búp Chuông',
   novelty: '4 Búp Chuông tương phản kết hợp với 3 Cú và 3 vũng bùn',
   winRule: 'Đánh thức đủ 4 Tượng Hoa rồi bước vào Cổng Cầu Vồng',
   bonusRule: 'Đạt 3 sao khi không mất tim, không dẫm bùn và chạm tối đa 9 lượt sơn/rửa',
   seed: 1133,
   config: {
    parMoves: 9,
    start: [110, 360],
    portal: [1145, 360],
    bushes: [[110, 360], [640, 360]],
    drops: [
     { x: 225, y: 205, mask: 1 },
     { x: 455, y: 205, mask: 4 },
     { x: 750, y: 515, mask: 2 },
     { x: 965, y: 515, mask: 4 }
    ],
    fountains: [[570, 360], [840, 205]],
    carpets: [
     { x: 340, y: 205, rx: 100, ry: 64, mask: 1 },
     { x: 985, y: 360, rx: 110, ry: 66, mask: 6 }
    ],
    owls: [
     { x: 570, y: 130, range: 170, fovDeg: 48, baseDeg: 90, sweepDeg: 20, speed: 1.5, phase: 0 },
     { x: 855, y: 545, range: 220, fovDeg: 64, baseDeg: -95, sweepDeg: 26, speed: 1.5, phase: 1.2 },
     { x: 1025, y: 155, range: 245, fovDeg: 68, baseDeg: 95, sweepDeg: 28, speed: 1.55, phase: 2.1 }
    ],
    statues: [
     { x: 340, y: 205, mask: 1 },
     { x: 570, y: 205, mask: 5 },
     { x: 855, y: 360, mask: 2 },
     { x: 985, y: 360, mask: 6 }
    ],
    bells: [
     { x: 350, y: 515, bgMask: 2, owlIndices: [0], distractDeg: -90, duration: 16 },
     { x: 640, y: 515, bgMask: 5, owlIndices: [1], distractDeg: 90, duration: 16 },
     { x: 750, y: 205, bgMask: 1, owlIndices: [2], distractDeg: -90, duration: 18 },
     { x: 455, y: 360, bgMask: 2, owlIndices: [0], distractDeg: -90, duration: 16 }
    ],
    obstacles: [
     { type: 'wall', x: 485, y: 265, w: 30, h: 170 },
     { type: 'wall', x: 790, y: 265, w: 30, h: 170 }
    ],
    puddles: [
     { x: 225, y: 505, rx: 56, ry: 34 },
     { x: 695, y: 360, rx: 50, ry: 32 },
     { x: 1050, y: 505, rx: 56, ry: 34 }
    ]
   },
   testScript: {
    actions: [
     { type: 'click', x: 225, y: 205, afterMs: 1069 },
     { type: 'click', x: 340, y: 205, afterMs: 774 },
     { type: 'click', x: 455, y: 205, afterMs: 774 },
     { type: 'click', x: 455, y: 360, afterMs: 925 },
     { type: 'key', key: ' ', afterMs: 450 },
     { type: 'click', x: 402, y: 192, afterMs: 1005 },
     { type: 'click', x: 442, y: 152, afterMs: 554 },
     { type: 'click', x: 562, y: 192, afterMs: 818 },
     { type: 'click', x: 570, y: 205, afterMs: 398 },
     { type: 'click', x: 570, y: 360, afterMs: 925 },
     { type: 'click', x: 750, y: 515, afterMs: 1237 },
     { type: 'click', x: 640, y: 515, afterMs: 756 },
     { type: 'key', key: ' ', afterMs: 450 },
     { type: 'click', x: 752, y: 462, afterMs: 808 },
     { type: 'click', x: 852, y: 462, afterMs: 718 },
     { type: 'click', x: 855, y: 360, afterMs: 726 },
     { type: 'click', x: 965, y: 515, afterMs: 1058 },
     { type: 'click', x: 762, y: 462, afterMs: 1132 },
     { type: 'click', x: 762, y: 212, afterMs: 1284 },
     { type: 'click', x: 750, y: 205, afterMs: 393 },
     { type: 'key', key: ' ', afterMs: 450 },
     { type: 'click', x: 822, y: 152, afterMs: 678 },
     { type: 'click', x: 872, y: 152, afterMs: 529 },
     { type: 'click', x: 985, y: 360, afterMs: 1234 },
     { type: 'click', x: 1145, y: 360, afterMs: 944 },
     { type: 'waitUntilWin', timeoutMs: 45000 }
    ]
   }
  },
  {
   code: 'G11_L34',
   num: 34,
   stage: 4,
   isSafeIntro: false,
   origin: 'new',
   title: 'Vườn Đá Vòng Cung',
   goal: 'Vượt vòng cung đá tảng và 2 tường chắn, giữ màu sạch qua 3 đèn Cú mở 4 Hoa',
   hint: 'Lấy Đỏ mở Hoa Đỏ, thêm Vàng thành Cam mở Hoa Cam rồi rửa sạch!',
   skillTag: 'G11_SKILL_ARC_MAZE',
   skillLabel: 'Lập lộ trình vòng cung tối ưu giữa 4 đá tảng và tường chắn',
   novelty: 'Đội hình 4 đá tảng xếp vòng cung kèm 3 vũng bùn',
   winRule: 'Đánh thức đủ 4 Tượng Hoa rồi bước vào Cổng Cầu Vồng',
   bonusRule: 'Đạt 3 sao khi không mất tim, không dẫm bùn và chạm tối đa 8 lượt sơn/rửa',
   seed: 1134,
   config: {
    parMoves: 8,
    start: [110, 360],
    portal: [1145, 360],
    bushes: [[110, 360], [745, 360]],
    drops: [
     { x: 225, y: 205, mask: 1 },
     { x: 465, y: 205, mask: 2 },
     { x: 745, y: 515, mask: 4 },
     { x: 955, y: 515, mask: 1 }
    ],
    fountains: [[620, 515]],
    carpets: [
     { x: 345, y: 205, rx: 100, ry: 64, mask: 1 },
     { x: 765, y: 205, rx: 115, ry: 66, mask: 3 }
    ],
    owls: [
     { x: 765, y: 115, range: 175, fovDeg: 54, baseDeg: 90, sweepDeg: 28, speed: 1.5, phase: 0.3 },
     { x: 990, y: 155, range: 245, fovDeg: 68, baseDeg: 95, sweepDeg: 26, speed: 1.5, phase: 1.4 },
     { x: 990, y: 545, range: 225, fovDeg: 68, baseDeg: -95, sweepDeg: 26, speed: 1.55, phase: 2.3 }
    ],
    statues: [
     { x: 345, y: 205, mask: 1 },
     { x: 765, y: 205, mask: 3 },
     { x: 855, y: 515, mask: 4 },
     { x: 1025, y: 360, mask: 5 }
    ],
    bells: [
     { x: 545, y: 205, bgMask: 4, owlIndices: [0], distractDeg: -90, duration: 16 },
     { x: 745, y: 360, bgMask: 3, owlIndices: [1], distractDeg: -90, duration: 18 },
     { x: 855, y: 360, bgMask: 3, owlIndices: [2], distractDeg: 90, duration: 18 }
    ],
    obstacles: [
     { type: 'rock', x: 350, y: 365, r: 34 },
     { type: 'rock', x: 500, y: 450, r: 34 },
     { type: 'wall', x: 640, y: 265, w: 30, h: 165 }
    ],
    puddles: [
     { x: 225, y: 505, rx: 56, ry: 34 },
     { x: 545, y: 325, rx: 48, ry: 30 },
     { x: 1035, y: 205, rx: 56, ry: 34 }
    ]
   },
   testScript: {
    actions: [
     { type: 'click', x: 225, y: 205, afterMs: 1069 },
     { type: 'click', x: 345, y: 205, afterMs: 793 },
     { type: 'click', x: 465, y: 205, afterMs: 793 },
     { type: 'click', x: 545, y: 205, afterMs: 642 },
     { type: 'key', key: ' ', afterMs: 450 },
     { type: 'click', x: 765, y: 205, afterMs: 1171 },
     { type: 'click', x: 692, y: 462, afterMs: 1349 },
     { type: 'click', x: 620, y: 515, afterMs: 678 },
     { type: 'click', x: 745, y: 515, afterMs: 812 },
     { type: 'click', x: 745, y: 360, afterMs: 925 },
     { type: 'key', key: ' ', afterMs: 450 },
     { type: 'click', x: 855, y: 360, afterMs: 756 },
     { type: 'key', key: ' ', afterMs: 450 },
     { type: 'click', x: 855, y: 515, afterMs: 925 },
     { type: 'click', x: 955, y: 515, afterMs: 718 },
     { type: 'click', x: 1025, y: 360, afterMs: 982 },
     { type: 'click', x: 1145, y: 360, afterMs: 793 },
     { type: 'waitUntilWin', timeoutMs: 45000 }
    ]
   }
  },
  {
   code: 'G11_L35',
   num: 35,
   stage: 4,
   isSafeIntro: false,
   origin: 'new',
   title: 'Tháp Đèn Tam Giác',
   goal: 'Vượt mê cung tam giác 3 đèn Cú, mở 4 Tượng Hoa (Vàng, Xanh lá, Cam, Đỏ)',
   hint: 'Dùng thảm Xanh lá nấp dưới Cú 1 rồi phun Đỏ lên Búp Chuông gọi Bướm!',
   skillTag: 'G11_SKILL_TRIANGLE_OWLS',
   skillLabel: 'Kết hợp ngụy trang thảm màu và Búp Chuông dời 3 đèn Cú tam giác',
   novelty: '3 đèn Cú bố trí tam giác bao quanh trung tâm sân vườn',
   winRule: 'Đánh thức đủ 4 Tượng Hoa rồi bước vào Cổng Cầu Vồng',
   bonusRule: 'Đạt 3 sao khi không mất tim, không dẫm bùn và chạm tối đa 8 lượt sơn/rửa',
   seed: 1135,
   config: {
    parMoves: 8,
    start: [110, 360],
    portal: [1145, 360],
    bushes: [[110, 360], [545, 515]],
    drops: [
     { x: 225, y: 205, mask: 2 },
     { x: 345, y: 205, mask: 4 },
     { x: 655, y: 515, mask: 1 },
     { x: 895, y: 515, mask: 2 }
    ],
    fountains: [[545, 360], [790, 205]],
    carpets: [
     { x: 465, y: 205, rx: 105, ry: 64, mask: 6 },
     { x: 1015, y: 215, rx: 110, ry: 66, mask: 3 }
    ],
    owls: [
     { x: 465, y: 115, range: 130, fovDeg: 50, baseDeg: 90, sweepDeg: 26, speed: 1.5, phase: 0 },
     { x: 965, y: 145, range: 245, fovDeg: 66, baseDeg: 95, sweepDeg: 26, speed: 1.5, phase: 1.1 },
     { x: 965, y: 545, range: 230, fovDeg: 68, baseDeg: -95, sweepDeg: 26, speed: 1.55, phase: 2.2 }
    ],
    statues: [
     { x: 225, y: 515, mask: 2 },
     { x: 465, y: 205, mask: 6 },
     { x: 775, y: 515, mask: 1 },
     { x: 1015, y: 215, mask: 3 }
    ],
    bells: [
     { x: 655, y: 205, bgMask: 6, owlIndices: [1], distractDeg: -90, duration: 18 },
     { x: 745, y: 360, bgMask: 6, owlIndices: [2], distractDeg: 90, duration: 18 },
     { x: 350, y: 360, bgMask: 6, owlIndices: [0], distractDeg: -90, duration: 15 }
    ],
    obstacles: [
     { type: 'wall', x: 360, y: 405, w: 30, h: 155 },
     { type: 'wall', x: 845, y: 295, w: 30, h: 145 }
    ],
    puddles: [
     { x: 235, y: 360, rx: 50, ry: 32 },
     { x: 645, y: 360, rx: 50, ry: 32 },
     { x: 1030, y: 510, rx: 54, ry: 32 }
    ]
   },
   testScript: {
    actions: [
     { type: 'click', x: 225, y: 205, afterMs: 1069 },
     { type: 'click', x: 162, y: 372, afterMs: 1014 },
     { type: 'click', x: 225, y: 515, afterMs: 930 },
     { type: 'click', x: 302, y: 372, afterMs: 953 },
     { type: 'click', x: 345, y: 205, afterMs: 991 },
     { type: 'click', x: 465, y: 205, afterMs: 793 },
     { type: 'click', x: 545, y: 360, afterMs: 999 },
     { type: 'click', x: 655, y: 515, afterMs: 1058 },
     { type: 'click', x: 775, y: 515, afterMs: 793 },
     { type: 'click', x: 655, y: 205, afterMs: 1595 },
     { type: 'key', key: ' ', afterMs: 450 },
     { type: 'click', x: 745, y: 360, afterMs: 1017 },
     { type: 'key', key: ' ', afterMs: 450 },
     { type: 'click', x: 822, y: 472, afterMs: 853 },
     { type: 'click', x: 895, y: 515, afterMs: 660 },
     { type: 'click', x: 1015, y: 215, afterMs: 1560 },
     { type: 'click', x: 1145, y: 360, afterMs: 1075 },
     { type: 'waitUntilWin', timeoutMs: 45000 }
    ]
   }
  },
  {
   code: 'G11_L36',
   num: 36,
   stage: 4,
   isSafeIntro: false,
   origin: 'new',
   title: 'Cửa Ải Sáu Sắc',
   goal: 'Thu thập và pha đủ bộ màu đánh thức 4 Tượng Hoa qua mê cung tường đôi',
   hint: 'Lấy Lam -> Tím -> rửa sương -> Vàng -> Xanh lá -> Cam!',
   skillTag: 'G11_SKILL_SIX_COLOR_ROUTE',
   skillLabel: 'Hoạch định lộ trình đi qua đủ màu cơ bản & thứ cấp không dẫm bùn',
   novelty: 'Mê cung 2 cổng dọc kết hợp 3 vũng bùn và 3 Búp Chuông',
   winRule: 'Đánh thức đủ 4 Tượng Hoa rồi bước vào Cổng Cầu Vồng',
   bonusRule: 'Đạt 3 sao khi không mất tim, không dẫm bùn và chạm tối đa 9 lượt sơn/rửa',
   seed: 1136,
   config: {
    parMoves: 9,
    start: [110, 360],
    portal: [1145, 360],
    bushes: [[110, 360], [640, 360]],
    drops: [
     { x: 225, y: 205, mask: 4 },
     { x: 350, y: 205, mask: 1 },
     { x: 675, y: 515, mask: 2 },
     { x: 805, y: 515, mask: 4 },
     { x: 965, y: 205, mask: 1 }
    ],
    fountains: [[555, 360], [740, 395]],
    carpets: [
     { x: 465, y: 205, rx: 105, ry: 64, mask: 5 },
     { x: 990, y: 515, rx: 110, ry: 66, mask: 3 }
    ],
    owls: [
     { x: 465, y: 115, range: 130, fovDeg: 50, baseDeg: 90, sweepDeg: 26, speed: 1.5, phase: 0.1 },
     { x: 990, y: 150, range: 245, fovDeg: 68, baseDeg: 80, sweepDeg: 24, speed: 1.55, phase: 1.3 },
     { x: 990, y: 545, range: 190, fovDeg: 64, baseDeg: -95, sweepDeg: 26, speed: 1.55, phase: 2.3 }
    ],
    statues: [
     { x: 225, y: 515, mask: 4 },
     { x: 465, y: 205, mask: 5 },
     { x: 675, y: 205, mask: 6 },
     { x: 990, y: 515, mask: 3 }
    ],
    bells: [
     { x: 750, y: 295, bgMask: 1, owlIndices: [1], distractDeg: -90, duration: 28 },
     { x: 760, y: 515, bgMask: 4, owlIndices: [2], distractDeg: 90, duration: 26 },
     { x: 350, y: 360, bgMask: 2, owlIndices: [0], distractDeg: -90, duration: 16 }
    ],
    obstacles: [
     { type: 'wall', x: 365, y: 405, w: 30, h: 155 },
     { type: 'wall', x: 855, y: 120, w: 30, h: 185 }
    ],
    puddles: [
     { x: 235, y: 360, rx: 50, ry: 32 },
     { x: 555, y: 515, rx: 52, ry: 32 },
     { x: 1045, y: 205, rx: 54, ry: 32 }
    ]
   },
   testScript: {
    actions: [
     { type: 'click', x: 225, y: 205, afterMs: 1069 },
     { type: 'click', x: 162, y: 372, afterMs: 1014 },
     { type: 'click', x: 225, y: 515, afterMs: 930 },
     { type: 'click', x: 302, y: 372, afterMs: 953 },
     { type: 'click', x: 350, y: 205, afterMs: 996 },
     { type: 'click', x: 465, y: 205, afterMs: 774 },
     { type: 'click', x: 555, y: 360, afterMs: 1017 },
     { type: 'click', x: 675, y: 515, afterMs: 1080 },
     { type: 'click', x: 805, y: 515, afterMs: 831 },
     { type: 'click', x: 792, y: 322, afterMs: 1070 },
     { type: 'click', x: 675, y: 205, afterMs: 965 },
     { type: 'click', x: 750, y: 295, afterMs: 783 },
     { type: 'key', key: ' ', afterMs: 450 },
     { type: 'click', x: 740, y: 395, afterMs: 720 },
     { type: 'click', x: 675, y: 515, afterMs: 855 },
     { type: 'click', x: 912, y: 332, afterMs: 1470 },
     { type: 'click', x: 965, y: 205, afterMs: 860 },
     { type: 'click', x: 912, y: 332, afterMs: 860 },
     { type: 'click', x: 752, y: 502, afterMs: 1221 },
     { type: 'click', x: 752, y: 512, afterMs: 378 },
     { type: 'key', key: ' ', afterMs: 450 },
     { type: 'click', x: 782, y: 462, afterMs: 561 },
     { type: 'click', x: 982, y: 502, afterMs: 1110 },
     { type: 'click', x: 990, y: 515, afterMs: 398 },
     { type: 'click', x: 1145, y: 360, afterMs: 1168 },
     { type: 'waitUntilWin', timeoutMs: 45000 }
    ]
   }
  },
  {
   code: 'G11_L37',
   num: 37,
   stage: 4,
   isSafeIntro: false,
   origin: 'new',
   title: 'Mê Cung Lệch Tầng',
   goal: 'Vượt mê cung tường ngang lệch tầng, đánh thức 4 Tượng Hoa và gọi 3 Búp Chuông',
   hint: 'Mỗi tầng có 1 Búp Chuông canh đèn Cú — nhớ phun màu tương phản trước khi băng qua',
   skillTag: 'G11_SKILL_LAYERED_WALLS',
   skillLabel: 'Di chuyển qua 3 tầng tường ngang với 3 Búp Chuông tương phản',
   novelty: 'Mê cung 3 tầng ngang nối tiếp nhau từ trái qua phải',
   winRule: 'Đánh thức đủ 4 Tượng Hoa rồi bước vào Cổng Cầu Vồng',
   bonusRule: 'Đạt 3 sao khi không mất tim, không dẫm bùn và chạm tối đa 8 lượt sơn/rửa',
   seed: 1137,
   config: {
    parMoves: 8,
    start: [110, 205],
    portal: [1145, 515],
    bushes: [[110, 205], [640, 360]],
    drops: [
     { x: 235, y: 205, mask: 1 },
     { x: 365, y: 205, mask: 2 },
     { x: 695, y: 360, mask: 4 },
     { x: 935, y: 515, mask: 1 }
    ],
    fountains: [[575, 360], [835, 515]],
    carpets: [
     { x: 495, y: 205, rx: 105, ry: 64, mask: 3 },
     { x: 825, y: 360, rx: 105, ry: 64, mask: 4 }
    ],
    owls: [
     { x: 495, y: 115, range: 130, fovDeg: 50, baseDeg: 90, sweepDeg: 26, speed: 1.5, phase: 0 },
     { x: 965, y: 155, range: 235, fovDeg: 66, baseDeg: 95, sweepDeg: 26, speed: 1.55, phase: 1.1 },
     { x: 1030, y: 545, range: 225, fovDeg: 68, baseDeg: -100, sweepDeg: 26, speed: 1.55, phase: 2.1 }
    ],
    statues: [
     { x: 495, y: 205, mask: 3 },
     { x: 825, y: 360, mask: 4 },
     { x: 1035, y: 205, mask: 5 },
     { x: 1035, y: 360, mask: 1 }
    ],
    bells: [
     { x: 345, y: 515, bgMask: 4, owlIndices: [0], distractDeg: -90, duration: 15 },
     { x: 695, y: 205, bgMask: 3, owlIndices: [1], distractDeg: -90, duration: 16 },
     { x: 695, y: 515, bgMask: 3, owlIndices: [2], distractDeg: 90, duration: 16 }
    ],
    obstacles: [
     { type: 'wall', x: 245, y: 270, w: 260, h: 28 },
     { type: 'wall', x: 540, y: 420, w: 230, h: 28 }
    ],
    puddles: [
     { x: 225, y: 405, rx: 56, ry: 34 },
     { x: 595, y: 515, rx: 50, ry: 32 },
     { x: 935, y: 205, rx: 52, ry: 32 }
    ]
   },
   testScript: {
    actions: [
     { type: 'click', x: 235, y: 205, afterMs: 812 },
     { type: 'click', x: 365, y: 205, afterMs: 831 },
     { type: 'click', x: 495, y: 205, afterMs: 831 },
     { type: 'click', x: 532, y: 242, afterMs: 538 },
     { type: 'click', x: 575, y: 360, afterMs: 814 },
     { type: 'click', x: 695, y: 360, afterMs: 793 },
     { type: 'click', x: 695, y: 205, afterMs: 925 },
     { type: 'key', key: ' ', afterMs: 450 },
     { type: 'click', x: 982, y: 492, afterMs: 1872 },
     { type: 'click', x: 982, y: 552, afterMs: 567 },
     { type: 'click', x: 942, y: 562, afterMs: 496 },
     { type: 'click', x: 752, y: 572, afterMs: 1058 },
     { type: 'click', x: 695, y: 515, afterMs: 645 },
     { type: 'key', key: ' ', afterMs: 450 },
     { type: 'click', x: 832, y: 572, afterMs: 900 },
     { type: 'click', x: 972, y: 562, afterMs: 870 },
     { type: 'click', x: 982, y: 522, afterMs: 496 },
     { type: 'click', x: 982, y: 482, afterMs: 491 },
     { type: 'click', x: 825, y: 360, afterMs: 1091 },
     { type: 'click', x: 935, y: 515, afterMs: 1058 },
     { type: 'click', x: 1035, y: 205, afterMs: 1570 },
     { type: 'click', x: 835, y: 515, afterMs: 1733 },
     { type: 'click', x: 935, y: 515, afterMs: 718 },
     { type: 'click', x: 1035, y: 360, afterMs: 1037 },
     { type: 'click', x: 1145, y: 515, afterMs: 1058 },
     { type: 'waitUntilWin', timeoutMs: 45000 }
    ]
   }
  },
  {
   code: 'G11_L38',
   num: 38,
   stage: 4,
   isSafeIntro: false,
   origin: 'new',
   title: 'Đêm Sương Bướm Bạc',
   goal: 'Vượt hành lang sương mờ né 3 vũng bùn, mở 4 Tượng Hoa và 3 Búp Chuông',
   hint: 'Phun Tím lên nền Vàng và Xanh lá lên nền Đỏ đúng lúc Cú quét qua',
   skillTag: 'G11_SKILL_MIST_BUTTERFLY',
   skillLabel: 'Kết hợp 3 cặp tương phản trong hành lang sương có nhiều bùn',
   novelty: 'Hành lang hẹp có 3 vũng bùn so le và 2 tường chắn đôi',
   winRule: 'Đánh thức đủ 4 Tượng Hoa rồi bước vào Cổng Cầu Vồng',
   bonusRule: 'Đạt 3 sao khi không mất tim, không dẫm bùn và chạm tối đa 8 lượt sơn/rửa',
   seed: 1138,
   config: {
    parMoves: 8,
    start: [110, 360],
    portal: [1145, 360],
    bushes: [[110, 360], [640, 210]],
    drops: [
     { x: 225, y: 205, mask: 1 },
     { x: 350, y: 205, mask: 4 },
     { x: 685, y: 515, mask: 2 },
     { x: 810, y: 515, mask: 4 },
     { x: 965, y: 205, mask: 1 }
    ],
    fountains: [[565, 360], [875, 360]],
    carpets: [
     { x: 465, y: 205, rx: 100, ry: 64, mask: 5 },
     { x: 985, y: 515, rx: 110, ry: 66, mask: 6 }
    ],
    owls: [
     { x: 465, y: 115, range: 130, fovDeg: 50, baseDeg: 90, sweepDeg: 26, speed: 1.55, phase: 0 },
     { x: 985, y: 150, range: 245, fovDeg: 68, baseDeg: 95, sweepDeg: 28, speed: 1.55, phase: 1.2 },
     { x: 985, y: 545, range: 220, fovDeg: 66, baseDeg: -95, sweepDeg: 26, speed: 1.55, phase: 2.3 }
    ],
    statues: [
     { x: 465, y: 205, mask: 5 },
     { x: 755, y: 205, mask: 2 },
     { x: 985, y: 515, mask: 6 },
     { x: 1030, y: 360, mask: 1 }
    ],
    bells: [
     { x: 565, y: 515, bgMask: 2, owlIndices: [0], distractDeg: -90, duration: 15 },
     { x: 755, y: 360, bgMask: 5, owlIndices: [1], distractDeg: -90, duration: 18 },
     { x: 755, y: 515, bgMask: 1, owlIndices: [2], distractDeg: 90, duration: 18 }
    ],
    obstacles: [
     { type: 'wall', x: 365, y: 330, w: 30, h: 170 },
     { type: 'wall', x: 855, y: 130, w: 30, h: 170 }
    ],
    puddles: [
     { x: 235, y: 505, rx: 56, ry: 34 },
     { x: 690, y: 205, rx: 48, ry: 30 },
     { x: 1045, y: 205, rx: 54, ry: 32 }
    ]
   },
   testScript: {
    actions: [
     { type: 'click', x: 225, y: 205, afterMs: 1069 },
     { type: 'click', x: 350, y: 205, afterMs: 812 },
     { type: 'click', x: 465, y: 205, afterMs: 774 },
     { type: 'click', x: 552, y: 502, afterMs: 1508 },
     { type: 'click', x: 565, y: 515, afterMs: 410 },
     { type: 'key', key: ' ', afterMs: 450 },
     { type: 'click', x: 565, y: 360, afterMs: 925 },
     { type: 'click', x: 685, y: 515, afterMs: 1080 },
     { type: 'click', x: 755, y: 205, afterMs: 1540 },
     { type: 'click', x: 762, y: 282, afterMs: 632 },
     { type: 'click', x: 755, y: 360, afterMs: 636 },
     { type: 'key', key: ' ', afterMs: 450 },
     { type: 'click', x: 810, y: 515, afterMs: 961 },
     { type: 'click', x: 755, y: 515, afterMs: 548 },
     { type: 'key', key: ' ', afterMs: 450 },
     { type: 'click', x: 782, y: 562, afterMs: 545 },
     { type: 'click', x: 932, y: 562, afterMs: 907 },
     { type: 'click', x: 985, y: 515, afterMs: 608 },
     { type: 'click', x: 875, y: 360, afterMs: 1058 },
     { type: 'click', x: 912, y: 322, afterMs: 541 },
     { type: 'click', x: 965, y: 205, afterMs: 825 },
     { type: 'click', x: 1030, y: 360, afterMs: 975 },
     { type: 'click', x: 1145, y: 360, afterMs: 774 },
     { type: 'waitUntilWin', timeoutMs: 45000 }
    ]
   }
  },
  {
   code: 'G11_L39',
   num: 39,
   stage: 4,
   isSafeIntro: false,
   origin: 'new',
   title: 'Đại Lộ Mười Giọt Sơn',
   goal: 'Tối ưu chọn giọt sơn giữa mê cung, tránh bị xám xỉn và mở đủ 4 Tượng Hoa',
   hint: 'Có nhiều giọt sơn nhưng chỉ chọn đúng 2 giọt mỗi lần — đừng chạm màu thứ 3!',
   skillTag: 'G11_SKILL_DECOY_DROPS',
   skillLabel: 'Phân biệt chọn đúng giọt sơn cần thiết giữa các giọt gây nhiễu',
   novelty: 'Mê cung có nhiều giọt sơn phụ dễ pha nhầm thành Xám xỉn (7)',
   winRule: 'Đánh thức đủ 4 Tượng Hoa rồi bước vào Cổng Cầu Vồng',
   bonusRule: 'Đạt 3 sao khi không mất tim, không dẫm bùn và chạm tối đa 7 lượt sơn/rửa',
   seed: 1139,
   config: {
    parMoves: 7,
    start: [110, 360],
    portal: [1145, 360],
    bushes: [[110, 360], [640, 360]],
    drops: [
     { x: 225, y: 205, mask: 1 },
     { x: 225, y: 515, mask: 4 },
     { x: 465, y: 205, mask: 2 },
     { x: 715, y: 515, mask: 4 },
     { x: 845, y: 205, mask: 1 },
     { x: 965, y: 515, mask: 2 }
    ],
    fountains: [[565, 360], [835, 360]],
    carpets: [
     { x: 345, y: 205, rx: 100, ry: 64, mask: 1 },
     { x: 735, y: 205, rx: 105, ry: 64, mask: 3 }
    ],
    owls: [
     { x: 735, y: 115, range: 135, fovDeg: 50, baseDeg: 90, sweepDeg: 26, speed: 1.55, phase: 0.2 },
     { x: 1020, y: 155, range: 245, fovDeg: 68, baseDeg: 95, sweepDeg: 26, speed: 1.55, phase: 1.3 },
     { x: 1020, y: 545, range: 225, fovDeg: 68, baseDeg: -95, sweepDeg: 26, speed: 1.55, phase: 2.3 }
    ],
    statues: [
     { x: 345, y: 205, mask: 1 },
     { x: 735, y: 205, mask: 3 },
     { x: 870, y: 515, mask: 4 },
     { x: 1025, y: 360, mask: 6 }
    ],
    bells: [
     { x: 565, y: 205, bgMask: 4, owlIndices: [0], distractDeg: -90, duration: 15 },
     { x: 735, y: 360, bgMask: 3, owlIndices: [1], distractDeg: -90, duration: 18 },
     { x: 785, y: 515, bgMask: 3, owlIndices: [2], distractDeg: 90, duration: 18 }
    ],
    obstacles: [
     { type: 'wall', x: 365, y: 325, w: 30, h: 175 },
     { type: 'rock', x: 500, y: 495, r: 34 },
     { type: 'wall', x: 895, y: 265, w: 30, h: 155 }
    ],
    puddles: [
     { x: 290, y: 360, rx: 52, ry: 32 },
     { x: 645, y: 515, rx: 48, ry: 30 },
     { x: 1030, y: 205, rx: 54, ry: 32 }
    ]
   },
   testScript: {
    actions: [
     { type: 'click', x: 225, y: 205, afterMs: 1069 },
     { type: 'click', x: 345, y: 205, afterMs: 793 },
     { type: 'click', x: 465, y: 205, afterMs: 793 },
     { type: 'click', x: 735, y: 205, afterMs: 1359 },
     { type: 'click', x: 565, y: 360, afterMs: 1209 },
     { type: 'click', x: 712, y: 492, afterMs: 1086 },
     { type: 'click', x: 715, y: 515, afterMs: 428 },
     { type: 'click', x: 735, y: 360, afterMs: 930 },
     { type: 'key', key: ' ', afterMs: 450 },
     { type: 'click', x: 785, y: 515, afterMs: 955 },
     { type: 'key', key: ' ', afterMs: 450 },
     { type: 'click', x: 870, y: 515, afterMs: 661 },
     { type: 'click', x: 965, y: 515, afterMs: 699 },
     { type: 'click', x: 1025, y: 360, afterMs: 968 },
     { type: 'click', x: 1145, y: 360, afterMs: 793 },
     { type: 'waitUntilWin', timeoutMs: 45000 }
    ]
   }
  },
  {
   code: 'G11_L40',
   num: 40,
   stage: 4,
   isSafeIntro: false,
   origin: 'new',
   title: 'Cổng Trời Tam Sắc Cú',
   goal: 'Tổng kết Chặng 4: vượt 3 tường chắn, 3 vũng bùn, 3 Cú mở đủ 4 Hoa và 3 Chuông',
   hint: 'Kết hợp nhuần nhuyễn thảm màu, Vòi Sương và 3 Búp Chuông tương phản!',
   skillTag: 'G11_SKILL_S4_FINALE',
   skillLabel: 'Tổng kết Chặng 4: làm chủ mê cung đa tầng và 3 Cú tuần tra',
   novelty: 'Mê cung Chặng 4 hoàn chỉnh với 3 tường chắn, 3 Cú, 3 Chuông, 4 Hoa',
   winRule: 'Đánh thức đủ 4 Tượng Hoa rồi bước vào Cổng Cầu Vồng',
   bonusRule: 'Đạt 3 sao khi không mất tim, không dẫm bùn và chạm tối đa 9 lượt sơn/rửa',
   seed: 1140,
   config: {
    parMoves: 9,
    start: [110, 360],
    portal: [1145, 360],
    bushes: [[110, 360], [640, 360]],
    drops: [
     { x: 225, y: 205, mask: 1 },
     { x: 455, y: 205, mask: 2 },
     { x: 685, y: 515, mask: 4 },
     { x: 915, y: 515, mask: 1 }
    ],
    fountains: [[565, 360], [820, 205]],
    carpets: [
     { x: 340, y: 205, rx: 100, ry: 64, mask: 1 },
     { x: 575, y: 205, rx: 105, ry: 64, mask: 3 }
    ],
    owls: [
     { x: 575, y: 115, range: 155, fovDeg: 52, baseDeg: 90, sweepDeg: 28, speed: 1.55, phase: 0 },
     { x: 985, y: 150, range: 245, fovDeg: 68, baseDeg: 95, sweepDeg: 28, speed: 1.55, phase: 1.1 },
     { x: 985, y: 545, range: 225, fovDeg: 68, baseDeg: -95, sweepDeg: 28, speed: 1.6, phase: 2.2 }
    ],
    statues: [
     { x: 340, y: 205, mask: 1 },
     { x: 575, y: 205, mask: 3 },
     { x: 825, y: 515, mask: 4 },
     { x: 1025, y: 360, mask: 5 }
    ],
    bells: [
     { x: 455, y: 360, bgMask: 4, owlIndices: [0], distractDeg: -90, duration: 15 },
     { x: 745, y: 360, bgMask: 3, owlIndices: [1, 2], distractDeg: 0, duration: 18 },
     { x: 950, y: 205, bgMask: 2, owlIndices: [1], distractDeg: -10, duration: 16 }
    ],
    obstacles: [
     { type: 'wall', x: 360, y: 400, w: 30, h: 160 },
     { type: 'wall', x: 700, y: 120, w: 30, h: 175 },
     { type: 'wall', x: 865, y: 295, w: 30, h: 145 }
    ],
    puddles: [
     { x: 225, y: 505, rx: 56, ry: 34 },
     { x: 635, y: 515, rx: 46, ry: 30 },
     { x: 1045, y: 505, rx: 54, ry: 32 }
    ]
   },
   testScript: {
    actions: [
     { type: 'click', x: 225, y: 205, afterMs: 1069 },
     { type: 'click', x: 340, y: 205, afterMs: 774 },
     { type: 'click', x: 455, y: 205, afterMs: 774 },
     { type: 'click', x: 575, y: 205, afterMs: 793 },
     { type: 'click', x: 565, y: 360, afterMs: 927 },
     { type: 'click', x: 702, y: 502, afterMs: 1085 },
     { type: 'click', x: 702, y: 512, afterMs: 378 },
     { type: 'click', x: 745, y: 360, afterMs: 937 },
     { type: 'key', key: ' ', afterMs: 450 },
     { type: 'click', x: 825, y: 515, afterMs: 999 },
     { type: 'click', x: 915, y: 515, afterMs: 680 },
     { type: 'click', x: 1025, y: 360, afterMs: 1058 },
     { type: 'click', x: 1145, y: 360, afterMs: 793 },
     { type: 'waitUntilWin', timeoutMs: 45000 }
    ]
   }
  },
  {
   code: 'G11_L41',
   num: 41,
   stage: 5,
   isSafeIntro: false,
   origin: 'new',
   title: 'Khởi Đầu Sắc Bậc Thầy',
   goal: 'Chặng 5 mở màn: vượt mê cung chữ H 3 đèn Cú, mở 4 Hoa & 3 Búp Chuông',
   hint: 'Đi khéo qua giữa chữ H • Nền Cam phun Lam • Nền Đỏ phun Xanh lá',
   skillTag: 'G11_SKILL_S5_H_MAZE',
   skillLabel: 'Chinh phục mê cung chữ H với 3 đèn Cú tốc độ cao',
   novelty: 'Mở đầu Chặng 5: cấu trúc mê cung chữ H đối xứng',
   winRule: 'Đánh thức đủ 4 Tượng Hoa rồi bước vào Cổng Cầu Vồng',
   bonusRule: 'Đạt 3 sao khi không mất tim, không dẫm bùn và chạm tối đa 9 lượt sơn/rửa',
   seed: 1141,
   config: {
    parMoves: 9,
    start: [110, 360],
    portal: [1145, 360],
    bushes: [[110, 360], [640, 360]],
    drops: [
     { x: 225, y: 205, mask: 1 },
     { x: 350, y: 205, mask: 2 },
     { x: 675, y: 515, mask: 4 },
     { x: 915, y: 205, mask: 2 }
    ],
    fountains: [[560, 360], [835, 360]],
    carpets: [
     { x: 470, y: 205, rx: 105, ry: 64, mask: 3 },
     { x: 965, y: 515, rx: 110, ry: 66, mask: 6 }
    ],
    owls: [
     { x: 470, y: 115, range: 130, fovDeg: 50, baseDeg: 90, sweepDeg: 26, speed: 1.6, phase: 0 },
     { x: 965, y: 150, range: 245, fovDeg: 68, baseDeg: 80, sweepDeg: 24, speed: 1.6, phase: 1.2 },
     { x: 965, y: 545, range: 200, fovDeg: 64, baseDeg: -95, sweepDeg: 26, speed: 1.6, phase: 2.3 }
    ],
    statues: [
     { x: 470, y: 205, mask: 3 },
     { x: 760, y: 515, mask: 4 },
     { x: 965, y: 515, mask: 6 },
     { x: 1030, y: 360, mask: 2 }
    ],
    bells: [
     { x: 560, y: 515, bgMask: 4, owlIndices: [0], distractDeg: -90, duration: 15 },
     { x: 715, y: 205, bgMask: 3, owlIndices: [1], distractDeg: -90, duration: 18 },
     { x: 715, y: 360, bgMask: 3, owlIndices: [2], distractDeg: 90, duration: 18 }
    ],
    obstacles: [
     { type: 'wall', x: 360, y: 280, w: 30, h: 170 },
     { type: 'wall', x: 525, y: 280, w: 30, h: 170 },
     { type: 'wall', x: 360, y: 350, w: 195, h: 28 }
    ],
    puddles: [
     { x: 225, y: 505, rx: 56, ry: 34 },
     { x: 645, y: 205, rx: 50, ry: 32 },
     { x: 1045, y: 205, rx: 54, ry: 32 }
    ]
   },
   testScript: {
    actions: [
     { type: 'click', x: 225, y: 205, afterMs: 1069 },
     { type: 'click', x: 350, y: 205, afterMs: 812 },
     { type: 'click', x: 470, y: 205, afterMs: 793 },
     { type: 'click', x: 582, y: 252, afterMs: 799 },
     { type: 'click', x: 582, y: 362, afterMs: 756 },
     { type: 'click', x: 675, y: 515, afterMs: 1016 },
     { type: 'click', x: 760, y: 515, afterMs: 661 },
     { type: 'click', x: 715, y: 360, afterMs: 950 },
     { type: 'key', key: ' ', afterMs: 450 },
     { type: 'click', x: 715, y: 205, afterMs: 925 },
     { type: 'key', key: ' ', afterMs: 450 },
     { type: 'click', x: 915, y: 205, afterMs: 1095 },
     { type: 'click', x: 965, y: 515, afterMs: 1525 },
     { type: 'click', x: 835, y: 360, afterMs: 1104 },
     { type: 'click', x: 915, y: 205, afterMs: 999 },
     { type: 'click', x: 1030, y: 360, afterMs: 1069 },
     { type: 'click', x: 1145, y: 360, afterMs: 774 },
     { type: 'waitUntilWin', timeoutMs: 45000 }
    ]
   }
  },
  {
   code: 'G11_L42',
   num: 42,
   stage: 5,
   isSafeIntro: false,
   origin: 'new',
   title: 'Đồi Hoa Nắng Gió',
   goal: 'Vượt mê cung đường chéo, né 3 vũng bùn, mở 4 Tượng Hoa và 4 Búp Chuông',
   hint: 'Tím + Vàng là cặp đôi chủ đạo ở hành lang cuối!',
   skillTag: 'G11_SKILL_S5_DIAGONAL',
   skillLabel: 'Điều phối lộ trình chéo qua 4 Búp Chuông và 4 Tượng Hoa',
   novelty: 'Mê cung chéo 4 đảo đá rêu',
   winRule: 'Đánh thức đủ 4 Tượng Hoa rồi bước vào Cổng Cầu Vồng',
   bonusRule: 'Đạt 3 sao khi không mất tim, không dẫm bùn và chạm tối đa 9 lượt sơn/rửa',
   seed: 1142,
   config: {
    parMoves: 9,
    start: [110, 515],
    portal: [1145, 205],
    bushes: [[110, 515], [675, 515]],
    drops: [
     { x: 225, y: 515, mask: 1 },
     { x: 355, y: 515, mask: 4 },
     { x: 675, y: 205, mask: 2 },
     { x: 810, y: 205, mask: 4 }
    ],
    fountains: [[545, 360], [835, 360]],
    carpets: [
     { x: 470, y: 515, rx: 105, ry: 64, mask: 5 },
     { x: 965, y: 205, rx: 110, ry: 66, mask: 6 }
    ],
    owls: [
     { x: 470, y: 585, range: 165, fovDeg: 54, baseDeg: -90, sweepDeg: 28, speed: 1.6, phase: 0.2 },
     { x: 965, y: 120, range: 175, fovDeg: 58, baseDeg: 90, sweepDeg: 28, speed: 1.6, phase: 1.3 },
     { x: 1020, y: 545, range: 235, fovDeg: 68, baseDeg: -95, sweepDeg: 28, speed: 1.6, phase: 2.2 }
    ],
    statues: [
     { x: 470, y: 515, mask: 5 },
     { x: 675, y: 515, mask: 2 },
     { x: 965, y: 205, mask: 6 },
     { x: 1030, y: 360, mask: 2 }
    ],
    bells: [
     { x: 545, y: 205, bgMask: 2, owlIndices: [0], distractDeg: 90, duration: 15 },
     { x: 750, y: 515, bgMask: 5, owlIndices: [1, 2], distractDeg: 0, duration: 18 },
     { x: 355, y: 205, bgMask: 6, owlIndices: [0], distractDeg: 90, duration: 15 },
     { x: 895, y: 360, bgMask: 1, owlIndices: [1], distractDeg: -10, duration: 16 }
    ],
    obstacles: [
     { type: 'wall', x: 360, y: 125, w: 30, h: 175 },
     { type: 'wall', x: 755, y: 265, w: 30, h: 170 }
    ],
    puddles: [
     { x: 225, y: 205, rx: 56, ry: 34 },
     { x: 630, y: 360, rx: 48, ry: 30 },
     { x: 990, y: 510, rx: 54, ry: 32 }
    ]
   },
   testScript: {
    actions: [
     { type: 'click', x: 225, y: 515, afterMs: 774 },
     { type: 'click', x: 355, y: 515, afterMs: 831 },
     { type: 'click', x: 470, y: 515, afterMs: 774 },
     { type: 'click', x: 545, y: 360, afterMs: 990 },
     { type: 'click', x: 675, y: 205, afterMs: 1104 },
     { type: 'click', x: 702, y: 422, afterMs: 1166 },
     { type: 'click', x: 675, y: 515, afterMs: 706 },
     { type: 'click', x: 750, y: 515, afterMs: 624 },
     { type: 'key', key: ' ', afterMs: 450 },
     { type: 'click', x: 892, y: 382, afterMs: 1075 },
     { type: 'click', x: 872, y: 262, afterMs: 800 },
     { type: 'click', x: 810, y: 205, afterMs: 658 },
     { type: 'click', x: 965, y: 205, afterMs: 925 },
     { type: 'click', x: 835, y: 360, afterMs: 1104 },
     { type: 'click', x: 862, y: 172, afterMs: 1057 },
     { type: 'click', x: 792, y: 152, afterMs: 615 },
     { type: 'click', x: 675, y: 205, afterMs: 825 },
     { type: 'click', x: 822, y: 152, afterMs: 930 },
     { type: 'click', x: 862, y: 182, afterMs: 529 },
     { type: 'click', x: 1030, y: 360, afterMs: 1264 },
     { type: 'click', x: 1145, y: 205, afterMs: 1069 },
     { type: 'waitUntilWin', timeoutMs: 45000 }
    ]
   }
  },
  {
   code: 'G11_L43',
   num: 43,
   stage: 5,
   isSafeIntro: false,
   origin: 'new',
   title: 'Bí Mật Vườn Hoa Đá',
   goal: 'Luồn qua 4 đá tảng và 2 tường rêu, giữ màu mở 4 Tượng Hoa (Đỏ, Cam, Lam, Tím)',
   hint: 'Đi theo thứ tự Đỏ -> Cam -> rửa -> Lam -> Tím để không đi vòng lại',
   skillTag: 'G11_SKILL_S5_STONE_GARDEN',
   skillLabel: 'Tối ưu thứ tự pha 4 sắc qua mê cung đá tảng rêu',
   novelty: 'Khu vườn 4 đá tảng lớn & 2 tường chắn lệch',
   winRule: 'Đánh thức đủ 4 Tượng Hoa rồi bước vào Cổng Cầu Vồng',
   bonusRule: 'Đạt 3 sao khi không mất tim, không dẫm bùn và chạm tối đa 8 lượt sơn/rửa',
   seed: 1143,
   config: {
    parMoves: 8,
    start: [110, 360],
    portal: [1145, 360],
    bushes: [[110, 360], [515, 515]],
    drops: [
     { x: 225, y: 205, mask: 1 },
     { x: 465, y: 205, mask: 2 },
     { x: 735, y: 515, mask: 4 },
     { x: 955, y: 515, mask: 1 }
    ],
    fountains: [[615, 515]],
    carpets: [
     { x: 345, y: 205, rx: 100, ry: 64, mask: 1 },
     { x: 575, y: 205, rx: 100, ry: 64, mask: 3 }
    ],
    owls: [
     { x: 575, y: 115, range: 130, fovDeg: 50, baseDeg: 90, sweepDeg: 26, speed: 1.6, phase: 0 },
     { x: 985, y: 150, range: 245, fovDeg: 68, baseDeg: 80, sweepDeg: 24, speed: 1.6, phase: 1.1 },
     { x: 985, y: 545, range: 215, fovDeg: 66, baseDeg: -95, sweepDeg: 28, speed: 1.6, phase: 2.2 }
    ],
    statues: [
     { x: 345, y: 205, mask: 1 },
     { x: 575, y: 205, mask: 3 },
     { x: 845, y: 515, mask: 4 },
     { x: 1025, y: 360, mask: 5 }
    ],
    bells: [
     { x: 665, y: 205, bgMask: 3, owlIndices: [1], distractDeg: -90, duration: 18 },
     { x: 745, y: 515, bgMask: 3, owlIndices: [2], distractDeg: 90, duration: 18 },
     { x: 465, y: 515, bgMask: 4, owlIndices: [0], distractDeg: -90, duration: 15 }
    ],
    obstacles: [
     { type: 'rock', x: 345, y: 360, r: 34 },
     { type: 'rock', x: 640, y: 360, r: 32 },
     { type: 'wall', x: 855, y: 125, w: 30, h: 175 },
     { type: 'rock', x: 725, y: 360, r: 32 }
    ],
    puddles: [
     { x: 225, y: 505, rx: 56, ry: 34 },
     { x: 520, y: 360, rx: 48, ry: 30 },
     { x: 1045, y: 205, rx: 54, ry: 32 }
    ]
   },
   testScript: {
    actions: [
     { type: 'click', x: 225, y: 205, afterMs: 1069 },
     { type: 'click', x: 345, y: 205, afterMs: 793 },
     { type: 'click', x: 465, y: 205, afterMs: 793 },
     { type: 'click', x: 575, y: 205, afterMs: 756 },
     { type: 'click', x: 452, y: 352, afterMs: 1064 },
     { type: 'click', x: 462, y: 392, afterMs: 496 },
     { type: 'click', x: 615, y: 515, afterMs: 1081 },
     { type: 'click', x: 735, y: 515, afterMs: 793 },
     { type: 'click', x: 745, y: 515, afterMs: 378 },
     { type: 'key', key: ' ', afterMs: 450 },
     { type: 'click', x: 782, y: 372, afterMs: 898 },
     { type: 'click', x: 782, y: 322, afterMs: 529 },
     { type: 'click', x: 665, y: 205, afterMs: 965 },
     { type: 'key', key: ' ', afterMs: 450 },
     { type: 'click', x: 782, y: 332, afterMs: 992 },
     { type: 'click', x: 845, y: 515, afterMs: 1071 },
     { type: 'click', x: 955, y: 515, afterMs: 756 },
     { type: 'click', x: 1025, y: 360, afterMs: 982 },
     { type: 'click', x: 1145, y: 360, afterMs: 793 },
     { type: 'waitUntilWin', timeoutMs: 45000 }
    ]
   }
  },
  {
   code: 'G11_L44',
   num: 44,
   stage: 5,
   isSafeIntro: false,
   origin: 'new',
   title: 'Lâu Đài Ba Ngọn Đèn',
   goal: 'Vượt mê cung lâu đài với 3 tường chắn, 3 Cú và 3 Búp Chuông mở 4 Hoa',
   hint: 'Ngụy trang màu Lam trên thảm Lam, rồi thêm Vàng thành Xanh lá!',
   skillTag: 'G11_SKILL_S5_CASTLE_3_OWLS',
   skillLabel: 'Tận dụng màu trung gian (Lam -> Xanh lá) trong lâu đài 3 tường',
   novelty: 'Bố cục lâu đài 3 cổng nối tiếp nhau',
   winRule: 'Đánh thức đủ 4 Tượng Hoa rồi bước vào Cổng Cầu Vồng',
   bonusRule: 'Đạt 3 sao khi không mất tim, không dẫm bùn và chạm tối đa 9 lượt sơn/rửa',
   seed: 1144,
   config: {
    parMoves: 9,
    start: [110, 360],
    portal: [1145, 360],
    bushes: [[110, 360], [535, 515]],
    drops: [
     { x: 225, y: 205, mask: 4 },
     { x: 465, y: 205, mask: 2 },
     { x: 735, y: 515, mask: 1 },
     { x: 955, y: 515, mask: 2 }
    ],
    fountains: [[615, 515], [840, 205]],
    carpets: [
     { x: 345, y: 205, rx: 100, ry: 64, mask: 4 },
     { x: 575, y: 205, rx: 100, ry: 64, mask: 6 }
    ],
    owls: [
     { x: 575, y: 115, range: 130, fovDeg: 50, baseDeg: 90, sweepDeg: 26, speed: 1.6, phase: 0.2 },
     { x: 985, y: 150, range: 245, fovDeg: 68, baseDeg: 95, sweepDeg: 28, speed: 1.6, phase: 1.4 },
     { x: 985, y: 545, range: 225, fovDeg: 68, baseDeg: -95, sweepDeg: 28, speed: 1.6, phase: 2.3 }
    ],
    statues: [
     { x: 345, y: 205, mask: 4 },
     { x: 575, y: 205, mask: 6 },
     { x: 845, y: 515, mask: 1 },
     { x: 1025, y: 360, mask: 3 }
    ],
    bells: [
     { x: 350, y: 515, bgMask: 3, owlIndices: [0], distractDeg: -90, duration: 15 },
     { x: 735, y: 205, bgMask: 6, owlIndices: [1], distractDeg: -90, duration: 18 },
     { x: 765, y: 360, bgMask: 6, owlIndices: [2], distractDeg: 90, duration: 18 }
    ],
    obstacles: [
     { type: 'wall', x: 360, y: 315, w: 30, h: 145 },
     { type: 'wall', x: 640, y: 280, w: 30, h: 155 },
     { type: 'wall', x: 880, y: 130, w: 30, h: 165 }
    ],
    puddles: [
     { x: 225, y: 505, rx: 56, ry: 34 },
     { x: 515, y: 360, rx: 48, ry: 30 },
     { x: 1045, y: 205, rx: 54, ry: 32 }
    ]
   },
   testScript: {
    actions: [
     { type: 'click', x: 225, y: 205, afterMs: 1069 },
     { type: 'click', x: 345, y: 205, afterMs: 793 },
     { type: 'click', x: 465, y: 205, afterMs: 793 },
     { type: 'click', x: 575, y: 205, afterMs: 756 },
     { type: 'click', x: 615, y: 515, afterMs: 1520 },
     { type: 'click', x: 735, y: 515, afterMs: 793 },
     { type: 'click', x: 735, y: 205, afterMs: 1510 },
     { type: 'key', key: ' ', afterMs: 450 },
     { type: 'click', x: 765, y: 360, afterMs: 936 },
     { type: 'key', key: ' ', afterMs: 450 },
     { type: 'click', x: 845, y: 515, afterMs: 999 },
     { type: 'click', x: 955, y: 515, afterMs: 756 },
     { type: 'click', x: 1025, y: 360, afterMs: 982 },
     { type: 'click', x: 1145, y: 360, afterMs: 793 },
     { type: 'waitUntilWin', timeoutMs: 45000 }
    ]
   }
  },
  {
   code: 'G11_L45',
   num: 45,
   stage: 5,
   isSafeIntro: false,
   origin: 'new',
   title: 'Mê Cung Bảy Sắc',
   goal: 'Vượt mê cung nhiều nhánh, né 4 vũng bùn nhỏ và đánh thức đủ 4 Tượng Hoa',
   hint: '4 vũng bùn nằm sát cửa rẽ — chọn lối đi vòng khéo để giữ màu tinh khiết',
   skillTag: 'G11_SKILL_S5_FOUR_PUDDLES',
   skillLabel: 'Điều khiển chuẩn xác qua 4 vũng bùn và 3 đèn Cú',
   novelty: 'Mê cung có 4 vũng bùn rải đều các ngã rẽ',
   winRule: 'Đánh thức đủ 4 Tượng Hoa rồi bước vào Cổng Cầu Vồng',
   bonusRule: 'Đạt 3 sao khi không mất tim, không dẫm bùn và chạm tối đa 9 lượt sơn/rửa',
   seed: 1145,
   config: {
    parMoves: 9,
    start: [110, 360],
    portal: [1145, 360],
    bushes: [[110, 360], [640, 360]],
    drops: [
     { x: 225, y: 205, mask: 1 },
     { x: 350, y: 205, mask: 4 },
     { x: 685, y: 515, mask: 2 },
     { x: 810, y: 515, mask: 4 },
     { x: 955, y: 205, mask: 1 }
    ],
    fountains: [[560, 360], [840, 360]],
    carpets: [
     { x: 465, y: 205, rx: 100, ry: 64, mask: 5 },
     { x: 970, y: 515, rx: 105, ry: 64, mask: 6 }
    ],
    owls: [
     { x: 465, y: 115, range: 130, fovDeg: 50, baseDeg: 90, sweepDeg: 26, speed: 1.6, phase: 0 },
     { x: 985, y: 150, range: 245, fovDeg: 68, baseDeg: 95, sweepDeg: 28, speed: 1.6, phase: 1.2 },
     { x: 985, y: 545, range: 225, fovDeg: 68, baseDeg: -95, sweepDeg: 28, speed: 1.6, phase: 2.3 }
    ],
    statues: [
     { x: 465, y: 205, mask: 5 },
     { x: 685, y: 205, mask: 2 },
     { x: 970, y: 515, mask: 6 },
     { x: 1030, y: 360, mask: 1 }
    ],
    bells: [
     { x: 560, y: 515, bgMask: 2, owlIndices: [0], distractDeg: -90, duration: 15 },
     { x: 750, y: 360, bgMask: 1, owlIndices: [1], distractDeg: -90, duration: 18 },
     { x: 750, y: 515, bgMask: 1, owlIndices: [2], distractDeg: 90, duration: 18 }
    ],
    obstacles: [
     { type: 'wall', x: 365, y: 325, w: 30, h: 170 },
     { type: 'wall', x: 855, y: 130, w: 30, h: 165 }
    ],
    puddles: [
     { x: 225, y: 505, rx: 52, ry: 32 },
     { x: 515, y: 295, rx: 46, ry: 28 },
     { x: 755, y: 215, rx: 48, ry: 30 },
     { x: 1055, y: 505, rx: 52, ry: 32 }
    ]
   },
   testScript: {
    actions: [
     { type: 'click', x: 225, y: 205, afterMs: 1069 },
     { type: 'click', x: 350, y: 205, afterMs: 812 },
     { type: 'click', x: 465, y: 205, afterMs: 774 },
     { type: 'click', x: 452, y: 302, afterMs: 710 },
     { type: 'click', x: 560, y: 515, afterMs: 1242 },
     { type: 'key', key: ' ', afterMs: 450 },
     { type: 'click', x: 560, y: 360, afterMs: 925 },
     { type: 'click', x: 685, y: 515, afterMs: 1092 },
     { type: 'click', x: 685, y: 205, afterMs: 1510 },
     { type: 'click', x: 810, y: 515, afterMs: 1602 },
     { type: 'click', x: 750, y: 360, afterMs: 968 },
     { type: 'key', key: ' ', afterMs: 450 },
     { type: 'click', x: 750, y: 515, afterMs: 925 },
     { type: 'key', key: ' ', afterMs: 450 },
     { type: 'click', x: 782, y: 562, afterMs: 555 },
     { type: 'click', x: 922, y: 562, afterMs: 869 },
     { type: 'click', x: 970, y: 515, afterMs: 594 },
     { type: 'click', x: 840, y: 360, afterMs: 1104 },
     { type: 'click', x: 912, y: 322, afterMs: 648 },
     { type: 'click', x: 955, y: 205, afterMs: 811 },
     { type: 'click', x: 1030, y: 360, afterMs: 990 },
     { type: 'click', x: 1145, y: 360, afterMs: 774 },
     { type: 'waitUntilWin', timeoutMs: 45000 }
    ]
   }
  },
  {
   code: 'G11_L46',
   num: 46,
   stage: 5,
   isSafeIntro: false,
   origin: 'new',
   title: 'Xoắn Ốc Ánh Sáng',
   goal: 'Đi vào mê cung xoắn ốc, gọi 3 đàn Bướm Ánh Sáng và mở 4 Tượng Hoa',
   hint: 'Mỗi vòng xoắn là một màu mới — dùng 2 Vòi Sương đổi sắc mượt mà',
   skillTag: 'G11_SKILL_S5_SPIRAL',
   skillLabel: 'Di chuyển theo đường xoắn ốc trong mê cung tường đá',
   novelty: 'Mê cung xoắn ốc nhiều lớp tường ngang dọc',
   winRule: 'Đánh thức đủ 4 Tượng Hoa rồi bước vào Cổng Cầu Vồng',
   bonusRule: 'Đạt 3 sao khi không mất tim, không dẫm bùn và chạm tối đa 9 lượt sơn/rửa',
   seed: 1146,
   config: {
    parMoves: 9,
    start: [110, 515],
    portal: [1145, 360],
    bushes: [[110, 515], [640, 360]],
    drops: [
     { x: 225, y: 205, mask: 1 },
     { x: 350, y: 205, mask: 2 },
     { x: 695, y: 515, mask: 4 },
     { x: 915, y: 205, mask: 1 }
    ],
    fountains: [[555, 360], [835, 360]],
    carpets: [
     { x: 470, y: 205, rx: 100, ry: 64, mask: 3 },
     { x: 970, y: 515, rx: 105, ry: 64, mask: 5 }
    ],
    owls: [
     { x: 470, y: 115, range: 130, fovDeg: 50, baseDeg: 90, sweepDeg: 26, speed: 1.6, phase: 0.1 },
     { x: 985, y: 150, range: 245, fovDeg: 68, baseDeg: 95, sweepDeg: 28, speed: 1.6, phase: 1.2 },
     { x: 985, y: 545, range: 225, fovDeg: 68, baseDeg: -95, sweepDeg: 28, speed: 1.65, phase: 2.3 }
    ],
    statues: [
     { x: 470, y: 205, mask: 3 },
     { x: 775, y: 515, mask: 4 },
     { x: 970, y: 515, mask: 5 },
     { x: 1030, y: 360, mask: 1 }
    ],
    bells: [
     { x: 555, y: 515, bgMask: 4, owlIndices: [0], distractDeg: -90, duration: 15 },
     { x: 735, y: 205, bgMask: 3, owlIndices: [1], distractDeg: -90, duration: 18 },
     { x: 765, y: 360, bgMask: 3, owlIndices: [2], distractDeg: 90, duration: 18 }
    ],
    obstacles: [
     { type: 'wall', x: 300, y: 280, w: 30, h: 280 },
     { type: 'wall', x: 300, y: 280, w: 220, h: 28 },
     { type: 'wall', x: 725, y: 295, w: 160, h: 28 }
    ],
    puddles: [
     { x: 215, y: 350, rx: 50, ry: 30 },
     { x: 640, y: 205, rx: 48, ry: 30 },
     { x: 1045, y: 205, rx: 54, ry: 32 }
    ]
   },
   testScript: {
    actions: [
     { type: 'click', x: 162, y: 262, afterMs: 1315 },
     { type: 'click', x: 225, y: 205, afterMs: 661 },
     { type: 'click', x: 350, y: 205, afterMs: 812 },
     { type: 'click', x: 470, y: 205, afterMs: 793 },
     { type: 'click', x: 552, y: 262, afterMs: 717 },
     { type: 'click', x: 555, y: 360, afterMs: 710 },
     { type: 'click', x: 695, y: 515, afterMs: 1129 },
     { type: 'click', x: 702, y: 232, afterMs: 1409 },
     { type: 'click', x: 735, y: 205, afterMs: 501 },
     { type: 'key', key: ' ', afterMs: 450 },
     { type: 'click', x: 692, y: 292, afterMs: 707 },
     { type: 'click', x: 692, y: 352, afterMs: 567 },
     { type: 'click', x: 765, y: 360, afterMs: 618 },
     { type: 'key', key: ' ', afterMs: 450 },
     { type: 'click', x: 775, y: 515, afterMs: 927 },
     { type: 'click', x: 912, y: 352, afterMs: 1144 },
     { type: 'click', x: 915, y: 205, afterMs: 895 },
     { type: 'click', x: 970, y: 515, afterMs: 1529 },
     { type: 'click', x: 835, y: 360, afterMs: 1116 },
     { type: 'click', x: 912, y: 352, afterMs: 633 },
     { type: 'click', x: 915, y: 205, afterMs: 895 },
     { type: 'click', x: 1030, y: 360, afterMs: 1069 },
     { type: 'click', x: 1145, y: 360, afterMs: 774 },
     { type: 'waitUntilWin', timeoutMs: 45000 }
    ]
   }
  },
  {
   code: 'G11_L47',
   num: 47,
   stage: 5,
   isSafeIntro: false,
   origin: 'new',
   title: 'Cầu Vồng Phản Chiếu',
   goal: 'Sử dụng 4 Búp Chuông tương phản hoàn chỉnh để dẫn đường qua 3 Cú và mở 4 Hoa',
   hint: 'Cam↔Lam, Đỏ↔Xanh lá, Vàng↔Tím — mỗi màu đều có vai trò kép!',
   skillTag: 'G11_SKILL_S5_DUAL_ROLE',
   skillLabel: 'Khai thác vai trò kép của từng màu: vừa mở hoa vừa gọi Bướm tương phản',
   novelty: 'Mỗi màu vừa đánh thức Tượng Hoa vừa kích hoạt Búp Chuông',
   winRule: 'Đánh thức đủ 4 Tượng Hoa rồi bước vào Cổng Cầu Vồng',
   bonusRule: 'Đạt 3 sao khi không mất tim, không dẫm bùn và chạm tối đa 8 lượt sơn/rửa',
   seed: 1147,
   config: {
    parMoves: 8,
    start: [110, 360],
    portal: [1145, 360],
    bushes: [[110, 360], [565, 515]],
    drops: [
     { x: 225, y: 205, mask: 1 },
     { x: 455, y: 205, mask: 2 },
     { x: 695, y: 515, mask: 4 },
     { x: 925, y: 205, mask: 1 }
    ],
    fountains: [[565, 360], [835, 360]],
    carpets: [
     { x: 340, y: 205, rx: 100, ry: 64, mask: 1 },
     { x: 575, y: 205, rx: 100, ry: 64, mask: 3 }
    ],
    owls: [
     { x: 575, y: 115, range: 155, fovDeg: 52, baseDeg: 90, sweepDeg: 28, speed: 1.6, phase: 0 },
     { x: 990, y: 150, range: 245, fovDeg: 68, baseDeg: 95, sweepDeg: 28, speed: 1.65, phase: 1.1 },
     { x: 990, y: 545, range: 225, fovDeg: 68, baseDeg: -95, sweepDeg: 28, speed: 1.65, phase: 2.2 }
    ],
    statues: [
     { x: 340, y: 205, mask: 1 },
     { x: 575, y: 205, mask: 3 },
     { x: 825, y: 515, mask: 4 },
     { x: 1025, y: 360, mask: 5 }
    ],
    bells: [
     { x: 455, y: 360, bgMask: 6, owlIndices: [0], distractDeg: -90, duration: 15 },
     { x: 745, y: 205, bgMask: 4, owlIndices: [1, 2], distractDeg: 0, duration: 18 },
     { x: 745, y: 515, bgMask: 3, owlIndices: [1, 2], distractDeg: 0, duration: 18 },
     { x: 925, y: 515, bgMask: 2, owlIndices: [2], distractDeg: 85, duration: 16 }
    ],
    obstacles: [
     { type: 'wall', x: 360, y: 400, w: 30, h: 160 },
     { type: 'wall', x: 865, y: 295, w: 30, h: 145 }
    ],
    puddles: [
     { x: 225, y: 505, rx: 56, ry: 34 },
     { x: 645, y: 360, rx: 48, ry: 30 },
     { x: 1045, y: 205, rx: 54, ry: 32 }
    ]
   },
   testScript: {
    actions: [
     { type: 'click', x: 225, y: 205, afterMs: 1069 },
     { type: 'click', x: 340, y: 205, afterMs: 774 },
     { type: 'click', x: 455, y: 205, afterMs: 774 },
     { type: 'click', x: 575, y: 205, afterMs: 793 },
     { type: 'click', x: 565, y: 360, afterMs: 927 },
     { type: 'click', x: 695, y: 515, afterMs: 1104 },
     { type: 'click', x: 745, y: 515, afterMs: 529 },
     { type: 'key', key: ' ', afterMs: 450 },
     { type: 'click', x: 825, y: 515, afterMs: 642 },
     { type: 'click', x: 782, y: 372, afterMs: 904 },
     { type: 'click', x: 782, y: 312, afterMs: 567 },
     { type: 'click', x: 925, y: 205, afterMs: 1014 },
     { type: 'click', x: 1025, y: 360, afterMs: 1037 },
     { type: 'click', x: 1145, y: 360, afterMs: 793 },
     { type: 'waitUntilWin', timeoutMs: 45000 }
    ]
   }
  },
  {
   code: 'G11_L48',
   num: 48,
   stage: 5,
   isSafeIntro: false,
   origin: 'new',
   title: 'Khu Rừng Sắc Tím Huyền',
   goal: 'Vượt mê cung 3 tường chắn & 4 vũng bùn, gọi Bướm mở đường đánh thức 4 Tượng Hoa',
   hint: 'Phun Vàng lên nền Tím, Tím lên nền Vàng và Cam lên nền Lam',
   skillTag: 'G11_SKILL_S5_DEEP_FOREST',
   skillLabel: 'Thành thạo chuyển đổi liên tục giữa các màu pha trong rừng rậm',
   novelty: 'Mê cung 3 tường rêu dựng xen kẽ 4 vũng bùn',
   winRule: 'Đánh thức đủ 4 Tượng Hoa rồi bước vào Cổng Cầu Vồng',
   bonusRule: 'Đạt 3 sao khi không mất tim, không dẫm bùn và chạm tối đa 9 lượt sơn/rửa',
   seed: 1148,
   config: {
    parMoves: 9,
    start: [110, 205],
    portal: [1145, 515],
    bushes: [[110, 205], [640, 360]],
    drops: [
     { x: 225, y: 205, mask: 1 },
     { x: 350, y: 205, mask: 4 },
     { x: 685, y: 515, mask: 2 },
     { x: 810, y: 515, mask: 1 },
     { x: 965, y: 205, mask: 4 }
    ],
    fountains: [[560, 360], [840, 360]],
    carpets: [
     { x: 465, y: 205, rx: 100, ry: 64, mask: 5 },
     { x: 965, y: 360, rx: 105, ry: 64, mask: 3 }
    ],
    owls: [
     { x: 465, y: 115, range: 130, fovDeg: 50, baseDeg: 90, sweepDeg: 26, speed: 1.6, phase: 0 },
     { x: 985, y: 150, range: 245, fovDeg: 68, baseDeg: 95, sweepDeg: 28, speed: 1.65, phase: 1.2 },
     { x: 985, y: 545, range: 225, fovDeg: 68, baseDeg: -95, sweepDeg: 28, speed: 1.65, phase: 2.3 }
    ],
    statues: [
     { x: 465, y: 205, mask: 5 },
     { x: 685, y: 205, mask: 2 },
     { x: 965, y: 360, mask: 3 },
     { x: 1030, y: 515, mask: 4 }
    ],
    bells: [
     { x: 560, y: 515, bgMask: 2, owlIndices: [0], distractDeg: -90, duration: 15 },
     { x: 750, y: 360, bgMask: 5, owlIndices: [1], distractDeg: -90, duration: 18 },
     { x: 750, y: 205, bgMask: 5, owlIndices: [2], distractDeg: 90, duration: 18 }
    ],
    obstacles: [
     { type: 'wall', x: 325, y: 325, w: 30, h: 170 },
     { type: 'wall', x: 635, y: 120, w: 30, h: 165 },
     { type: 'wall', x: 855, y: 400, w: 30, h: 160 }
    ],
    puddles: [
     { x: 215, y: 405, rx: 52, ry: 32 },
     { x: 515, y: 305, rx: 46, ry: 28 },
     { x: 755, y: 285, rx: 44, ry: 26 },
     { x: 1055, y: 205, rx: 52, ry: 32 }
    ]
   },
   testScript: {
    actions: [
     { type: 'click', x: 225, y: 205, afterMs: 774 },
     { type: 'click', x: 350, y: 205, afterMs: 812 },
     { type: 'click', x: 465, y: 205, afterMs: 774 },
     { type: 'click', x: 582, y: 282, afterMs: 869 },
     { type: 'click', x: 572, y: 352, afterMs: 607 },
     { type: 'click', x: 560, y: 360, afterMs: 395 },
     { type: 'click', x: 685, y: 515, afterMs: 1092 },
     { type: 'click', x: 692, y: 222, afterMs: 1446 },
     { type: 'click', x: 692, y: 202, afterMs: 416 },
     { type: 'click', x: 750, y: 205, afterMs: 560 },
     { type: 'key', key: ' ', afterMs: 450 },
     { type: 'click', x: 692, y: 272, afterMs: 675 },
     { type: 'click', x: 702, y: 322, afterMs: 533 },
     { type: 'click', x: 750, y: 360, afterMs: 572 },
     { type: 'key', key: ' ', afterMs: 450 },
     { type: 'click', x: 810, y: 515, afterMs: 968 },
     { type: 'click', x: 832, y: 592, afterMs: 643 },
     { type: 'click', x: 912, y: 592, afterMs: 642 },
     { type: 'click', x: 965, y: 360, afterMs: 1239 },
     { type: 'click', x: 840, y: 360, afterMs: 812 },
     { type: 'click', x: 965, y: 205, afterMs: 1092 },
     { type: 'click', x: 1030, y: 515, afterMs: 1536 },
     { type: 'click', x: 1145, y: 515, afterMs: 774 },
     { type: 'waitUntilWin', timeoutMs: 45000 }
    ]
   }
  },
  {
   code: 'G11_L49',
   num: 49,
   stage: 5,
   isSafeIntro: false,
   origin: 'new',
   title: 'Bốn Mùa Rực Rỡ',
   goal: 'Áp chót Chặng 5: chinh phục mê cung 4 Tượng Hoa, 4 Búp Chuông và 3 đèn Cú',
   hint: 'Mỗi màu sắc mở khóa một góc vườn — quan sát kỹ trước khi chạm giọt sơn',
   skillTag: 'G11_SKILL_S5_PENULTIMATE',
   skillLabel: 'Tổng hợp tốc độ, đường đi và chiến thuật màu sắc áp chót',
   novelty: 'Màn áp chót với đầy đủ 4 tường/đá, 4 vũng bùn, 3 Cú, 4 Chuông, 4 Hoa',
   winRule: 'Đánh thức đủ 4 Tượng Hoa rồi bước vào Cổng Cầu Vồng',
   bonusRule: 'Đạt 3 sao khi không mất tim, không dẫm bùn và chạm tối đa 9 lượt sơn/rửa',
   seed: 1149,
   config: {
    parMoves: 9,
    start: [110, 360],
    portal: [1145, 360],
    bushes: [[110, 360], [560, 515]],
    drops: [
     { x: 225, y: 205, mask: 2 },
     { x: 350, y: 205, mask: 4 },
     { x: 685, y: 515, mask: 1 },
     { x: 810, y: 515, mask: 2 },
     { x: 955, y: 205, mask: 4 }
    ],
    fountains: [[560, 360], [835, 360]],
    carpets: [
     { x: 465, y: 205, rx: 100, ry: 64, mask: 6 },
     { x: 970, y: 515, rx: 105, ry: 64, mask: 3 }
    ],
    owls: [
     { x: 465, y: 115, range: 155, fovDeg: 52, baseDeg: 90, sweepDeg: 30, speed: 1.65, phase: 0.1 },
     { x: 985, y: 150, range: 245, fovDeg: 68, baseDeg: 95, sweepDeg: 28, speed: 1.65, phase: 1.2 },
     { x: 985, y: 545, range: 225, fovDeg: 68, baseDeg: -95, sweepDeg: 28, speed: 1.65, phase: 2.3 }
    ],
    statues: [
     { x: 465, y: 205, mask: 6 },
     { x: 685, y: 205, mask: 1 },
     { x: 970, y: 515, mask: 3 },
     { x: 1030, y: 360, mask: 5 }
    ],
    bells: [
     { x: 350, y: 515, bgMask: 1, owlIndices: [0], distractDeg: -90, duration: 15 },
     { x: 560, y: 515, bgMask: 6, owlIndices: [1, 2], distractDeg: 0, duration: 18 },
     { x: 750, y: 360, bgMask: 4, owlIndices: [1, 2], distractDeg: 0, duration: 18 },
     { x: 905, y: 205, bgMask: 2, owlIndices: [1], distractDeg: -10, duration: 16 }
    ],
    obstacles: [
     { type: 'wall', x: 365, y: 330, w: 30, h: 160 },
     { type: 'rock', x: 645, y: 360, r: 30 },
     { type: 'wall', x: 855, y: 130, w: 30, h: 160 }
    ],
    puddles: [
     { x: 225, y: 505, rx: 52, ry: 32 },
     { x: 515, y: 295, rx: 46, ry: 28 },
     { x: 755, y: 215, rx: 48, ry: 30 },
     { x: 1055, y: 505, rx: 52, ry: 32 }
    ]
   },
   testScript: {
    actions: [
     { type: 'click', x: 225, y: 205, afterMs: 1069 },
     { type: 'click', x: 350, y: 205, afterMs: 812 },
     { type: 'click', x: 465, y: 205, afterMs: 774 },
     { type: 'click', x: 582, y: 272, afterMs: 849 },
     { type: 'click', x: 572, y: 352, afterMs: 645 },
     { type: 'click', x: 560, y: 360, afterMs: 395 },
     { type: 'click', x: 685, y: 515, afterMs: 1092 },
     { type: 'click', x: 702, y: 342, afterMs: 996 },
     { type: 'click', x: 685, y: 205, afterMs: 861 },
     { type: 'click', x: 810, y: 515, afterMs: 1602 },
     { type: 'click', x: 750, y: 360, afterMs: 968 },
     { type: 'key', key: ' ', afterMs: 450 },
     { type: 'click', x: 812, y: 412, afterMs: 646 },
     { type: 'click', x: 970, y: 515, afterMs: 1052 },
     { type: 'click', x: 835, y: 360, afterMs: 1116 },
     { type: 'click', x: 685, y: 515, afterMs: 1154 },
     { type: 'click', x: 892, y: 392, afterMs: 1249 },
     { type: 'click', x: 955, y: 205, afterMs: 1085 },
     { type: 'click', x: 1030, y: 360, afterMs: 990 },
     { type: 'click', x: 1145, y: 360, afterMs: 774 },
     { type: 'waitUntilWin', timeoutMs: 45000 }
    ]
   }
  },
  {
   code: 'G11_L50',
   num: 50,
   stage: 5,
   isSafeIntro: false,
   origin: 'new',
   title: 'Đại Sảnh Bậc Thầy Tắc Kè',
   goal: 'Chung kết 50: chinh phục đại mê cung 4 Tượng Hoa, 4 Búp Chuông, 3 Cú và 4 vũng bùn mở Cổng Cầu Vồng!',
   hint: 'Tổng hợp toàn bộ kỹ năng pha màu, ngụy trang & tương phản để tốt nghiệp Đảo 12!',
   skillTag: 'G11_SKILL_GRAND_CHAMPION',
   skillLabel: 'Tốt nghiệp Đảo 12: làm chủ 50 màn pha màu, ngụy trang & tương phản ánh sáng',
   novelty: 'Màn chung kết 50 của Đảo 12 Họa Sĩ Tắc Kè',
   winRule: 'Đánh thức đủ 4 Tượng Hoa rồi bước vào Cổng Cầu Vồng',
   bonusRule: 'Đạt 3 sao khi không mất tim, không dẫm bùn và chạm tối đa 9 lượt sơn/rửa',
   seed: 1150,
   config: {
    parMoves: 9,
    start: [110, 360],
    portal: [1145, 360],
    bushes: [[110, 360], [560, 515]],
    drops: [
     { x: 225, y: 205, mask: 1 },
     { x: 350, y: 205, mask: 2 },
     { x: 685, y: 515, mask: 4 },
     { x: 810, y: 515, mask: 2 },
     { x: 965, y: 205, mask: 1 }
    ],
    fountains: [[560, 360], [840, 360]],
    carpets: [
     { x: 465, y: 205, rx: 100, ry: 64, mask: 3 },
     { x: 970, y: 515, rx: 105, ry: 64, mask: 6 }
    ],
    owls: [
     { x: 465, y: 115, range: 130, fovDeg: 50, baseDeg: 90, sweepDeg: 26, speed: 1.65, phase: 0 },
     { x: 985, y: 150, range: 245, fovDeg: 68, baseDeg: 95, sweepDeg: 28, speed: 1.65, phase: 1.2 },
     { x: 985, y: 545, range: 225, fovDeg: 68, baseDeg: -95, sweepDeg: 28, speed: 1.65, phase: 2.3 }
    ],
    statues: [
     { x: 465, y: 205, mask: 3 },
     { x: 685, y: 205, mask: 4 },
     { x: 970, y: 515, mask: 6 },
     { x: 1030, y: 360, mask: 5 }
    ],
    bells: [
     { x: 560, y: 515, bgMask: 4, owlIndices: [0], distractDeg: -90, duration: 15 },
     { x: 750, y: 360, bgMask: 3, owlIndices: [1], distractDeg: -90, duration: 18 },
     { x: 750, y: 205, bgMask: 3, owlIndices: [2], distractDeg: 90, duration: 18 },
     { x: 905, y: 205, bgMask: 2, owlIndices: [1], distractDeg: -90, duration: 16 }
    ],
    obstacles: [
     { type: 'wall', x: 365, y: 330, w: 30, h: 160 },
     { type: 'wall', x: 645, y: 280, w: 30, h: 140 },
     { type: 'wall', x: 855, y: 130, w: 30, h: 160 }
    ],
    puddles: [
     { x: 225, y: 505, rx: 52, ry: 32 },
     { x: 515, y: 295, rx: 46, ry: 28 },
     { x: 755, y: 280, rx: 44, ry: 26 },
     { x: 1055, y: 505, rx: 52, ry: 32 }
    ]
   },
   testScript: {
    actions: [
     { type: 'click', x: 225, y: 205, afterMs: 1069 },
     { type: 'click', x: 350, y: 205, afterMs: 812 },
     { type: 'click', x: 465, y: 205, afterMs: 774 },
     { type: 'click', x: 582, y: 272, afterMs: 849 },
     { type: 'click', x: 572, y: 352, afterMs: 645 },
     { type: 'click', x: 560, y: 360, afterMs: 395 },
     { type: 'click', x: 632, y: 462, afterMs: 812 },
     { type: 'click', x: 685, y: 515, afterMs: 623 },
     { type: 'click', x: 612, y: 432, afterMs: 758 },
     { type: 'click', x: 612, y: 252, afterMs: 1020 },
     { type: 'click', x: 685, y: 205, afterMs: 668 },
     { type: 'click', x: 750, y: 205, afterMs: 586 },
     { type: 'key', key: ' ', afterMs: 450 },
     { type: 'click', x: 822, y: 272, afterMs: 712 },
     { type: 'click', x: 802, y: 322, afterMs: 544 },
     { type: 'click', x: 750, y: 360, afterMs: 584 },
     { type: 'key', key: ' ', afterMs: 450 },
     { type: 'click', x: 810, y: 515, afterMs: 968 },
     { type: 'click', x: 970, y: 515, afterMs: 944 },
     { type: 'click', x: 840, y: 360, afterMs: 1104 },
     { type: 'click', x: 685, y: 515, afterMs: 1168 },
     { type: 'click', x: 892, y: 392, afterMs: 1249 },
     { type: 'click', x: 965, y: 205, afterMs: 1098 },
     { type: 'click', x: 1030, y: 360, afterMs: 975 },
     { type: 'click', x: 1145, y: 360, afterMs: 774 },
     { type: 'waitUntilWin', timeoutMs: 45000 }
    ]
   }
  }
 ];

 registerGame(11, {
  slug: 'g11_hoa_si_tac_ke',
  name: 'Họa sĩ tắc kè',
  skillGroup: 'Pha màu cơ bản, hòa sắc ngụy trang & tương phản ánh sáng',
  levels: window.LEVELS_11,
  create(levelIdx, ctx) {
   const lv = ctx.level;
   const cfg = lv.config || {};
   const assist = !!ctx.assist;

   // Ranh giới vùng vườn chơi nằm trọn trong vùng clip y ∈ [90, 635] của man.html
   const ARENA_L = 32, ARENA_R = 1248, ARENA_T = 102, ARENA_B = 622;
   const SPRAY_BTN = { x: 1084, y: 556, w: 152, h: 54 };

   const maxLives = 3;
   let lives = maxLives;
   let t = 0;
   let done = false;

   const startPt = cfg.start || [120, 360];
   const player = {
    x: startPt[0],
    y: startPt[1],
    vx: 0,
    vy: 0,
    angle: 0,
    mask: 0,
    slots: [0, 0],
    invuln: 0,
    camo: false,
    camoTimer: 0,
    inBush: true,
    stepPhase: 0
   };

   const portal = {
    x: (cfg.portal && cfg.portal[0]) || 1140,
    y: (cfg.portal && cfg.portal[1]) || 360,
    open: false,
    pulse: 0
   };

   const bushes = (cfg.bushes || [startPt]).map((b, idx) => ({
    id: idx,
    x: Array.isArray(b) ? b[0] : b.x,
    y: Array.isArray(b) ? b[1] : b.y,
    r: 38
   }));

   const drops = (cfg.drops || []).map((d, idx) => ({
    id: idx,
    x: d.x,
    y: d.y,
    mask: d.mask,
    r: 23,
    cd: 0,
    bobSeed: idx * 1.37
   }));

   const fountains = (cfg.fountains || []).map((f, idx) => ({
    id: idx,
    x: Array.isArray(f) ? f[0] : f.x,
    y: Array.isArray(f) ? f[1] : f.y,
    r: 30,
    cd: 0
   }));

   const carpets = (cfg.carpets || []).map((cp, idx) => ({
    id: idx,
    x: cp.x,
    y: cp.y,
    rx: cp.rx || 105,
    ry: cp.ry || 68,
    mask: cp.mask,
    glow: 0
   }));

   const owls = (cfg.owls || []).map((o, idx) => {
    const baseRad = ((o.baseDeg != null ? o.baseDeg : 90) * PI) / 180;
    const sweepRad = ((o.sweepDeg != null ? o.sweepDeg : 35) * PI) / 180;
    const fovRad = ((o.fovDeg != null ? o.fovDeg : 54) * PI) / 180;
    const speedScale = assist ? 0.72 : 1.0;
    return {
     id: idx,
     x: o.x,
     y: o.y,
     range: (o.range || 250) * (assist ? 0.9 : 1.0),
     fov: fovRad,
     baseAngle: baseRad,
     sweep: sweepRad,
     speed: (o.speed || 1.2) * speedScale,
     phase: o.phase || 0,
     angle: baseRad,
     distractTimer: 0,
     distractAngle: baseRad,
     alertFlash: 0
    };
   });

   const statues = (cfg.statues || []).map((s, idx) => ({
    id: idx,
    x: s.x,
    y: s.y,
    mask: s.mask,
    awake: false,
    bloomAnim: 0,
    warnCd: 0
   }));

   const bells = (cfg.bells || []).map((bl, idx) => ({
    id: idx,
    x: bl.x,
    y: bl.y,
    bgMask: bl.bgMask,
    contrastMask: contrastOf(bl.bgMask),
    owlIndices: bl.owlIndices || [],
    distractRad: ((bl.distractDeg != null ? bl.distractDeg : 0) * PI) / 180,
    duration: (bl.duration || 10) * (assist ? 1.35 : 1.0),
    activeTimer: 0,
    ringAnim: 0
   }));

   const obstacles = (cfg.obstacles || []).map((ob, idx) => ({
    id: idx,
    type: ob.type || 'rock',
    x: ob.x,
    y: ob.y,
    r: ob.r || 38,
    w: ob.w || 0,
    h: ob.h || 0
   }));

   const puddles = (cfg.puddles || []).map((pd, idx) => ({
    id: idx,
    x: pd.x,
    y: pd.y,
    rx: pd.rx || 52,
    ry: pd.ry || 34,
    cd: 0
   }));

   // Thống kê & trạng thái phụ
   let target = null;
   let pointerHeld = false;
   let localKeys = {};
   let sprayCd = 0;
   let colorPickCount = 0;
   let washCount = 0;
   let mudCount = 0;
   let camoSuccessCount = 0;
   let bellSuccessCount = 0;
   let detectedCount = 0;
   let activeCamoCarpetId = -1;

   let particles = [];
   let butterflies = [];
   let notes = [];
   let sprayRings = [];
   let bgCache = null;

   function sfxPaint(mask) {
    const freqMap = { 1: 440, 2: 523, 4: 622, 3: 698, 6: 740, 5: 784, 7: 210 };
    if (window.DaoSound) {
     window.DaoSound.sfx(2, mask > 0 && mask < 7 && [3, 5, 6].includes(mask) ? 'mix_color' : 'pump_balloon', {
      rate: mask === 7 ? 0.65 : 0.95 + (mask % 4) * 0.08
     });
    } else {
     sound(freqMap[mask] || 480, 0.14);
    }
   }

   function sfxWash() {
    if (window.DaoSound) window.DaoSound.sfx(2, 'flush_color', { rate: 1.1 });
    else sound(660, 0.15);
   }

   function sfxFlower() {
    if (window.DaoSound) window.DaoSound.sfx(2, 'order_correct', { rate: 1.08 });
    else sound(880, 0.24);
   }

   function sfxBellSuccess() {
    if (window.DaoSound) window.DaoSound.sfx(0, 'pearl_shield', { rate: 1.12 });
    else sound(980, 0.3);
   }

   function sfxAlert() {
    if (window.DaoSound) window.DaoSound.sfx(2, 'order_wrong', { rate: 0.95 });
    else sound(185, 0.26);
   }

   function sfxWarn() {
    if (window.DaoSound) window.DaoSound.sfx(2, 'swap_tray', { rate: 0.85, gain: 0.6 });
    else sound(320, 0.09);
   }

   function pushNote(msg, x, y, color = '#ffffff') {
    // Giữ tối đa 3 ghi chú để tránh rối mắt
    if (notes.length >= 3) notes.shift();
    notes.push({ msg, x, y: max(ARENA_T + 38, y), color, life: 1.7, maxLife: 1.7 });
   }

   function addBurst(x, y, color, count = 14, speed = 135) {
    for (let i = 0; i < count; i++) {
     const a = (PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
     const sp = speed * (0.45 + Math.random() * 0.75);
     particles.push({
      x, y,
      vx: cos(a) * sp,
      vy: sin(a) * sp,
      r: 3 + Math.random() * 5,
      color,
      life: 0.45 + Math.random() * 0.38,
      maxLife: 0.83
     });
    }
   }

   function spawnButterflySwarm(bell, targetOwls) {
    const destOwl = targetOwls[0];
    const tx = destOwl ? destOwl.x + cos(bell.distractRad) * 68 : bell.x;
    const ty = destOwl ? destOwl.y + sin(bell.distractRad) * 68 : bell.y - 60;
    for (let i = 0; i < 6; i++) {
     butterflies.push({
      x: bell.x + (Math.random() - 0.5) * 28,
      y: bell.y + (Math.random() - 0.5) * 28,
      tx, ty,
      orbitAng: (PI * 2 * i) / 6,
      orbitR: 22 + (i % 3) * 10,
      color: i % 2 === 0 ? COLOR_META[bell.contrastMask].light : '#fef08a',
      accent: COLOR_META[bell.contrastMask].hex,
      wingSeed: i * 0.9,
      life: bell.duration,
      maxLife: bell.duration
     });
    }
   }

   function buildBgCanvas() {
    if (bgCache) return bgCache;
    const off = document.createElement('canvas');
    off.width = 1280;
    off.height = 545;
    const g = off.getContext('2d');

    // Nền cỏ vườn tranh rực rỡ ấm áp
    const bgGrad = g.createLinearGradient(0, 0, 0, 545);
    bgGrad.addColorStop(0, '#bfe88b');
    bgGrad.addColorStop(0.5, '#9ed96f');
    bgGrad.addColorStop(1, '#7fc258');
    g.fillStyle = bgGrad;
    g.fillRect(0, 0, 1280, 545);

    // Khung đất vườn tranh bo tròn sáng hơn ở giữa
    g.beginPath();
    g.roundRect(22, 12, 1236, 520, 34);
    const yardGrad = g.createLinearGradient(0, 12, 0, 532);
    yardGrad.addColorStop(0, '#eef7d4');
    yardGrad.addColorStop(0.55, '#dff0bc');
    yardGrad.addColorStop(1, '#cce6a3');
    g.fillStyle = yardGrad;
    g.fill();
    g.lineWidth = 5;
    g.strokeStyle = '#6da948';
    g.stroke();

    // Đường cọ / lối sỏi nghệ thuật nhạt ở nền (không gây nhiễu thảm màu)
    const rng = makeRng((lv.seed || 1101) + 77);
    g.fillStyle = '#ffffff40';
    for (let i = 0; i < 36; i++) {
     const gx = 60 + rng() * 1160;
     const gy = 30 + rng() * 485;
     g.beginPath();
     g.ellipse(gx, gy, 18 + rng() * 24, 9 + rng() * 12, rng() * PI, 0, PI * 2);
     g.fill();
    }

    // Cụm cỏ & chấm hoa nhỏ trang trí viền vườn
    for (let i = 0; i < 42; i++) {
     const fx = 38 + rng() * 1204;
     const fy = i % 2 === 0 ? 22 + rng() * 18 : 504 + rng() * 18;
     g.fillStyle = '#5a9938';
     g.beginPath();
     g.arc(fx, fy, 4 + rng() * 3, 0, PI * 2);
     g.fill();
     g.fillStyle = i % 3 === 0 ? '#fff6a9' : '#ffffffcc';
     g.beginPath();
     g.arc(fx + 2, fy - 2, 2.3, 0, PI * 2);
     g.fill();
    }

    bgCache = off;
    return off;
   }

   function updateHudLabel() {
    const awakeCnt = statues.filter(s => s.awake).length;
    const cm = COLOR_META[player.mask];
    const lbl = 'Màu: ' + cm.name + '  •  Hoa: ' + awakeCnt + '/' + statues.length + '  •  Tim: ' + lives + '/' + maxLives;
    ctx.setLabel(lbl);
   }

   function clampPlayerPos() {
    player.x = max(ARENA_L + 22, min(ARENA_R - 22, player.x));
    player.y = max(ARENA_T + 22, min(ARENA_B - 22, player.y));
   }

   function resolveObstacles() {
    const pr = 21;
    for (const ob of obstacles) {
     if (ob.type === 'wall') {
      const rx0 = ob.x;
      const ry0 = ob.y;
      const rx1 = ob.x + ob.w;
      const ry1 = ob.y + ob.h;
      const cx = max(rx0, min(rx1, player.x));
      const cy = max(ry0, min(ry1, player.y));
      const dx = player.x - cx;
      const dy = player.y - cy;
      const dist = hypot(dx, dy);
      if (dist === 0) {
       const dl = player.x - rx0;
       const dr = rx1 - player.x;
       const dTop = player.y - ry0;
       const dBot = ry1 - player.y;
       const m = min(dl, dr, dTop, dBot);
       if (m === dl) player.x = rx0 - pr;
       else if (m === dr) player.x = rx1 + pr;
       else if (m === dTop) player.y = ry0 - pr;
       else player.y = ry1 + pr;
      } else if (dist < pr) {
       player.x = cx + (dx / dist) * pr;
       player.y = cy + (dy / dist) * pr;
      }
      continue;
     }
     const dx = player.x - ob.x;
     const dy = player.y - ob.y;
     const dist = hypot(dx, dy);
     const minD = ob.r + pr;
     if (dist < minD) {
      if (dist > 0.001) {
       player.x = ob.x + (dx / dist) * minD;
       player.y = ob.y + (dy / dist) * minD;
      } else {
       player.x = ob.x + minD;
      }
     }
    }
    clampPlayerPos();
   }

   function isInsidePuddle(x, y, pd) {
    const nx = (x - pd.x) / (pd.rx * 0.88);
    const ny = (y - pd.y) / (pd.ry * 0.88);
    return nx * nx + ny * ny <= 1.0;
   }

   function nearestSafeBush(x, y) {
    let best = bushes[0];
    let bestD = Infinity;
    for (const b of bushes) {
     const d = hypot(b.x - x, b.y - y);
     if (d < bestD) { bestD = d; best = b; }
    }
    return best;
   }

   function isInsideCarpet(x, y, cp) {
    const nx = (x - cp.x) / cp.rx;
    const ny = (y - cp.y) / cp.ry;
    return nx * nx + ny * ny <= 1.0;
   }

   function triggerSpray() {
    if (done || sprayCd > 0) return;
    sprayCd = 0.42;

    const pCol = COLOR_META[player.mask];
    sprayRings.push({
     x: player.x,
     y: player.y,
     r: 16,
     maxR: 92,
     color: pCol.hex,
     life: 0.45,
     maxLife: 0.45
    });
    addBurst(player.x, player.y, pCol.light, 16, 155);

    if (player.mask === 0 || player.mask === 7) {
     sfxWarn();
     pushNote(player.mask === 0 ? 'Chưa có màu! Chạm giọt sơn trước nhé' : 'Màu bị xỉn! Hãy rửa ở Vòi Sương trước', player.x, player.y - 34, '#fef08a');
     return;
    }

    // Kiểm tra các Búp Hoa Chuông lân cận
    let hitBell = null;
    let minBellDist = Infinity;
    for (const bl of bells) {
     const d = hypot(player.x - bl.x, player.y - bl.y);
     if (d <= 92 && d < minBellDist) {
      minBellDist = d;
      hitBell = bl;
     }
    }

    if (!hitBell) {
     sfxPaint(player.mask);
     pushNote('Phun màu ' + pCol.name + '!', player.x, player.y - 34, pCol.light);
     return;
    }

    if (player.mask === hitBell.contrastMask) {
     hitBell.activeTimer = hitBell.duration;
     hitBell.ringAnim = 1.0;
     bellSuccessCount++;
     const affectedOwls = [];
     for (const oi of hitBell.owlIndices) {
      const ow = owls[oi];
      if (ow) {
       ow.distractTimer = hitBell.duration;
       ow.distractAngle = hitBell.distractRad;
       affectedOwls.push(ow);
      }
     }
     spawnButterflySwarm(hitBell, affectedOwls);
     addBurst(hitBell.x, hitBell.y, '#fef08a', 22, 185);
     sfxBellSuccess();
     pushNote('Bướm Ánh Sáng dời đèn Cú rồi!', hitBell.x, hitBell.y - 42, '#fef08a');
     ctx.recordSkill('Phun tương phản gọi Bướm', 1);
    } else {
     sfxWarn();
     const needMeta = COLOR_META[hitBell.contrastMask];
     const bgMeta = COLOR_META[hitBell.bgMask];
     pushNote('Nền ' + bgMeta.name + ' cần màu tương phản ' + needMeta.name + ' (' + needMeta.recipe + ')!', hitBell.x, hitBell.y - 42, '#fed7aa');
    }
   }

   function finishWin() {
    if (done) return;
    done = true;
    const par = cfg.parMoves || 6;
    let stars = 1;
    let challengeDone = false;
    if (lives === maxLives && colorPickCount <= par && mudCount === 0) {
     stars = 3;
     challengeDone = true;
    } else if (lives >= 2 && mudCount <= 1) {
     stars = 2;
    }
    if (window.DaoSound) window.DaoSound.sfx(0, 'rescue_dock', { rate: 1.05 });
    else sound(1046, 0.35);

    ctx.finish(true, {
     stars,
     challengeDone,
     summary: 'Tắc Kè đã đánh thức đủ ' + statues.length + ' Tượng Hoa và mở Cổng Cầu Vồng!',
     skills: {
      'Pha & giữ màu chuẩn': mudCount === 0 ? 1 : 0,
      'Ngụy trang thành công': camoSuccessCount,
      'Gọi Bướm tương phản': bellSuccessCount
     }
    });
   }

   function finishLose() {
    if (done) return;
    done = true;
    ctx.finish(false, {
     summary: 'Đèn Cú đã phát hiện Tắc Kè hết 3 lần! Hãy nấp trên thảm cùng màu nhé!'
    });
   }

   function update(dt) {
    if (done || dt <= 0) return;
    t += dt;
    if (sprayCd > 0) sprayCd = max(0, sprayCd - dt);
    if (player.invuln > 0) player.invuln = max(0, player.invuln - dt);
    if (portal.open) portal.pulse += dt * 3;

    // 1. Điều khiển hướng di chuyển mượt
    const gKeys = typeof keys !== 'undefined' ? keys : {};
    let kx = (localKeys.arrowright || localKeys.d || gKeys.arrowright || gKeys.d ? 1 : 0) -
             (localKeys.arrowleft || localKeys.a || gKeys.arrowleft || gKeys.a ? 1 : 0);
    let ky = (localKeys.arrowdown || localKeys.s || gKeys.arrowdown || gKeys.s ? 1 : 0) -
             (localKeys.arrowup || localKeys.w || gKeys.arrowup || gKeys.w ? 1 : 0);

    if (kx !== 0 || ky !== 0) {
     target = null;
    }

    let speed = 265;
    let inMudPuddle = false;
    for (const pd of puddles) {
     if (pd.cd > 0) pd.cd = max(0, pd.cd - dt);
     if (isInsidePuddle(player.x, player.y, pd)) {
      inMudPuddle = true;
      if (pd.cd <= 0 && player.mask !== 7) {
       pd.cd = 1.25;
       player.mask = 7;
       player.slots = [0, 0];
       mudCount++;
       sfxPaint(7);
       addBurst(player.x, player.y, '#a8a29e', 14, 120);
       pushNote('Dẫm vũng bùn xỉn! Rửa ở Vòi Sương nhé!', player.x, player.y - 34, '#fda4af');
      }
     }
    }
    if (inMudPuddle) speed *= 0.68;
    let dx = kx, dy = ky;
    if (target) {
     dx = target.x - player.x;
     dy = target.y - player.y;
     const dist = hypot(dx, dy);
     if (dist < 7) {
      target = null;
      dx = dy = 0;
     } else {
      speed = min(speed, dist * 7.5);
     }
    }

    const mag = hypot(dx, dy);
    const dvx = mag > 0 ? (dx / mag) * speed : 0;
    const dvy = mag > 0 ? (dy / mag) * speed : 0;
    player.vx += (dvx - player.vx) * min(1, dt * 14);
    player.vy += (dvy - player.vy) * min(1, dt * 14);

    const moveSpd = hypot(player.vx, player.vy);
    if (moveSpd > 14) {
     const desiredAng = Math.atan2(player.vy, player.vx);
     player.angle += shortestAngleDiff(player.angle, desiredAng) * min(1, dt * 14);
     player.stepPhase += dt * (moveSpd / 28);
    }

    player.x += player.vx * dt;
    player.y += player.vy * dt;
    resolveObstacles();

    // 2. Cập nhật Bụi An Toàn & Thảm Màu dưới chân
    player.inBush = bushes.some(b => hypot(player.x - b.x, player.y - b.y) <= b.r + 6);

    let matchedCarpet = null;
    for (const cp of carpets) {
     if (cp.glow > 0) cp.glow = max(0, cp.glow - dt * 1.6);
     if (player.mask >= 1 && player.mask <= 6 && player.mask === cp.mask && isInsideCarpet(player.x, player.y, cp)) {
      matchedCarpet = cp;
      cp.glow = min(1, cp.glow + dt * 4);
     }
    }
    player.camo = !!matchedCarpet;
    if (player.camo) {
     player.camoTimer += dt;
     if (activeCamoCarpetId !== matchedCarpet.id) {
      activeCamoCarpetId = matchedCarpet.id;
      camoSuccessCount++;
      ctx.recordSkill('Ngụy trang đúng màu thảm', 1);
     }
    } else {
     player.camoTimer = 0;
     activeCamoCarpetId = -1;
    }

    // 3. Chạm Giọt Sơn Cơ Bản
    for (const d of drops) {
     if (d.cd > 0) d.cd = max(0, d.cd - dt);
     if (d.cd <= 0 && hypot(player.x - d.x, player.y - d.y) <= d.r + 18) {
      d.cd = 0.85;
      const prevMask = player.mask;
      const next = mixColorState({ mask: player.mask, slots: player.slots }, d.mask);
      if (next.mask !== prevMask) {
       player.mask = next.mask;
       player.slots = next.slots;
       colorPickCount++;
       sfxPaint(player.mask);
       addBurst(d.x, d.y, COLOR_META[player.mask].light, 15, 130);
       if (player.mask === 7) {
        mudCount++;
        pushNote('Ôi xỉn màu rồi! Rửa ở Vòi Sương nhé!', player.x, player.y - 34, '#fda4af');
       } else {
        const cm = COLOR_META[player.mask];
        const msg = next.slots[1] ? (COLOR_META[next.slots[0]].name + ' + ' + COLOR_META[next.slots[1]].name + ' = ' + cm.name + '!') : ('Màu ' + cm.name + '!');
        pushNote(msg, player.x, player.y - 34, cm.light);
       }
      } else {
       sfxWarn();
       pushNote('Đang giữ màu ' + COLOR_META[player.mask].name + ' rồi!', d.x, d.y - 30, COLOR_META[player.mask].light);
      }
     }
    }

    // 4. Chạm Vòi Sương rửa sạch về Trắng
    for (const f of fountains) {
     if (f.cd > 0) f.cd = max(0, f.cd - dt);
     if (f.cd <= 0 && player.mask !== 0 && hypot(player.x - f.x, player.y - f.y) <= f.r + 18) {
      f.cd = 0.9;
      player.mask = 0;
      player.slots = [0, 0];
      washCount++;
      colorPickCount++;
      sfxWash();
      addBurst(f.x, f.y, '#e0f2fe', 18, 140);
      pushNote('Rửa sạch về Trắng!', f.x, f.y - 34, '#bae6fd');
     }
    }

    // 5. Chạm Tượng Hoa
    for (const s of statues) {
     if (s.warnCd > 0) s.warnCd = max(0, s.warnCd - dt);
     if (s.awake) {
      if (s.bloomAnim < 1) s.bloomAnim = min(1, s.bloomAnim + dt * 2.5);
      continue;
     }
     if (hypot(player.x - s.x, player.y - s.y) <= 44) {
      if (player.mask === s.mask) {
       s.awake = true;
       s.bloomAnim = 0.05;
       sfxFlower();
       addBurst(s.x, s.y, COLOR_META[s.mask].light, 24, 175);
       pushNote('Hoa ' + COLOR_META[s.mask].name + ' đã nở!', s.x, s.y - 38, '#fef08a');
       ctx.recordSkill('Đánh thức Tượng Hoa', 1);
       if (statues.every(st => st.awake)) {
        portal.open = true;
        addBurst(portal.x, portal.y, '#fef08a', 28, 190);
        pushNote('Cổng Cầu Vồng đã mở!', portal.x, portal.y - 44, '#fef08a');
       }
      } else if (s.warnCd <= 0) {
       s.warnCd = 1.15;
       sfxWarn();
       const need = COLOR_META[s.mask];
       const hintFormula = need.recipe === need.name ? ('Cần màu ' + need.name + '!') : ('Cần ' + need.name + ' (' + need.recipe + ')!');
       pushNote(hintFormula, s.x, s.y - 38, need.light);
      }
     }
    }

    // 6. Búp Hoa Chuông & Đàn Bướm Ánh Sáng
    for (const bl of bells) {
     if (bl.activeTimer > 0) bl.activeTimer = max(0, bl.activeTimer - dt);
     if (bl.ringAnim > 0) bl.ringAnim = max(0, bl.ringAnim - dt * 1.4);
    }

    // 7. Đèn Quét Cú Mắt Thần & Kiểm tra phát hiện
    for (const ow of owls) {
     if (ow.alertFlash > 0) ow.alertFlash = max(0, ow.alertFlash - dt * 2.2);
     if (ow.distractTimer > 0) {
      ow.distractTimer = max(0, ow.distractTimer - dt);
      ow.angle += shortestAngleDiff(ow.angle, ow.distractAngle) * min(1, dt * 6);
     } else {
      const targetAng = ow.baseAngle + sin(t * ow.speed + ow.phase) * ow.sweep;
      ow.angle += shortestAngleDiff(ow.angle, targetAng) * min(1, dt * 8);
     }

     // Kiểm tra vùng quét
     if (!player.inBush && !player.camo && player.invuln <= 0) {
      const dxo = player.x - ow.x;
      const dyo = player.y - ow.y;
      const dist = hypot(dxo, dyo);
      if (dist <= ow.range - 8) {
       const angToPlayer = Math.atan2(dyo, dxo);
       const diff = abs(shortestAngleDiff(ow.angle, angToPlayer));
       if (diff <= ow.fov * 0.5) {
        // Bị đèn Cú phát hiện!
        ow.alertFlash = 1.0;
        lives--;
        detectedCount++;
        sfxAlert();
        addBurst(player.x, player.y, '#fca5a5', 20, 160);
        if (lives <= 0) {
         finishLose();
         return;
        }
        const safe = nearestSafeBush(player.x, player.y);
        player.x = safe.x;
        player.y = safe.y;
        player.vx = player.vy = 0;
        player.invuln = 1.75;
        target = null;
        pushNote('Ôi, bị đèn Cú soi rồi! Lùi về bụi cây an toàn!', safe.x, safe.y - 42, '#fecaca');
       }
      }
     }
    }

    // 8. Kiểm tra vào Cổng Cầu Vồng
    if (portal.open && hypot(player.x - portal.x, player.y - portal.y) <= 48) {
     finishWin();
     return;
    }

    // 9. Cập nhật hiệu ứng hạt, bướm, vòng phun, ghi chú
    for (const p of particles) {
     p.x += p.vx * dt;
     p.y += p.vy * dt;
     p.vx *= 0.94;
     p.vy *= 0.94;
     p.life -= dt;
    }
    particles = particles.filter(p => p.life > 0);

    for (const bf of butterflies) {
     bf.life -= dt;
     bf.orbitAng += dt * 3.1;
     const goalX = bf.tx + cos(bf.orbitAng) * bf.orbitR;
     const goalY = bf.ty + sin(bf.orbitAng) * bf.orbitR;
     bf.x += (goalX - bf.x) * min(1, dt * 4.2);
     bf.y += (goalY - bf.y) * min(1, dt * 4.2);
    }
    butterflies = butterflies.filter(bf => bf.life > 0);

    for (const sr of sprayRings) {
     sr.life -= dt;
     sr.r = sr.maxR * (1 - sr.life / sr.maxLife);
    }
    sprayRings = sprayRings.filter(sr => sr.life > 0);

    for (const n of notes) n.life -= dt;
    notes = notes.filter(n => n.life > 0);

    updateHudLabel();
   }

   // ==================== VẼ ĐỒ HỌA HOẠT HÌNH 2.5D ====================
   function drawBush(b) {
    at(b.x, b.y);
    oval(0, 8, 38, 22, '#00000024');
    // 3 lớp tán lá mềm
    oval(-16, 4, 21, 17, '#3f8f34', '#266121', 2.5);
    oval(16, 4, 21, 17, '#4ca33f', '#266121', 2.5);
    oval(0, -8, 26, 20, '#62bc49', '#2b6b25', 2.5);
    oval(-4, -12, 14, 9, '#8ee068');
    // Bông hoa nhỏ & biểu tượng an toàn
    oval(-13, -10, 4.5, 4.5, '#fef08a');
    oval(13, 3, 4.5, 4.5, '#ffffff');
    txt('An toàn', 0, 22, 12, '#ecfccb', '#22541c');
    end();
   }

   function drawCarpet(cp) {
    const cm = COLOR_META[cp.mask];
    const active = player.camo && player.mask === cp.mask && isInsideCarpet(player.x, player.y, cp);
    at(cp.x, cp.y);
    // Bóng thảm mềm
    oval(0, 5, cp.rx + 4, cp.ry + 4, '#0000001c');
    // Thảm chính
    c.save();
    c.globalAlpha = 0.86;
    oval(0, 0, cp.rx, cp.ry, cm.hex, active ? '#ffffff' : cm.dark, active ? 5 : 3);
    c.restore();

    // Vân cọ bên trong thảm
    c.save();
    c.globalAlpha = 0.35 + cp.glow * 0.35;
    oval(-cp.rx * 0.28, -cp.ry * 0.18, cp.rx * 0.42, cp.ry * 0.32, cm.light);
    oval(cp.rx * 0.25, cp.ry * 0.2, cp.rx * 0.3, cp.ry * 0.24, cm.light);
    c.restore();

    if (active) {
     c.save();
     c.strokeStyle = '#ffffff';
     c.lineWidth = 3;
     c.setLineDash([10, 8]);
     c.beginPath();
     c.ellipse(0, 0, cp.rx + 8 + sin(t * 7) * 2, cp.ry + 8 + sin(t * 7) * 2, 0, 0, PI * 2);
     c.stroke();
     c.restore();
    }

    // Nhãn màu nhã nhặn ở mép dưới thảm
    box(-44, cp.ry - 16, 88, 22, 11, '#0f172a88', cm.light, 1.5);
    txt(cm.name, 0, cp.ry - 5, 13, '#ffffff');
    end();
   }

   function drawDrop(d) {
    const cm = COLOR_META[d.mask];
    const bob = sin(t * 3.4 + d.bobSeed) * 4;
    const ready = d.cd <= 0;
    at(d.x, d.y);
    oval(0, 15, 18, 8, '#00000028');
    c.save();
    c.globalAlpha = ready ? 1 : 0.4;
    at(0, bob);
    // Hình giọt sơn 2.5D
    path('M0 -24 C14 -6 20 3 18 14 C16 23 8 26 0 26 C-8 26 -16 23 -18 14 C-20 3 -14 -6 0 -24 Z', cm.hex, '#ffffff', 3);
    oval(-6, 5, 5, 9, '#ffffffaa');
    oval(5, 12, 3.5, 4, cm.light);
    end();
    c.restore();
    txt(cm.name, 0, 32, 13, '#ffffff', '#1e293b');
    end();
   }

   function drawFountain(f) {
    at(f.x, f.y);
    oval(0, 10, 32, 16, '#00000026');
    oval(0, 0, 29, 24, '#e2e8f0', '#64748b', 3);
    oval(0, -2, 22, 17, '#38bdf8', '#0284c7', 2);
    // Các tia sương xoay nhẹ
    for (let i = 0; i < 4; i++) {
     const a = t * 2.2 + (i * PI) / 2;
     const sx = cos(a) * 14, sy = sin(a) * 10 - 6;
     oval(sx, sy, 5, 5, '#e0f2febb');
    }
    oval(0, -10 + sin(t * 6) * 2, 7, 7, '#ffffff', '#7dd3fc', 2);
    txt('Rửa màu', 0, 31, 13, '#ffffff', '#0369a1');
    end();
   }

   function drawBell(bl) {
    const bgMeta = COLOR_META[bl.bgMask];
    const needMeta = COLOR_META[bl.contrastMask];
    const isNear = hypot(player.x - bl.x, player.y - bl.y) <= 92;
    const active = bl.activeTimer > 0;
    const swing = bl.ringAnim > 0 ? sin(t * 26) * 0.25 * bl.ringAnim : (active ? sin(t * 8) * 0.08 : 0);

    at(bl.x, bl.y);
    // Nền màu đặc trưng quanh Búp Hoa Chuông để nhận biết màu cần tương phản
    oval(0, 6, 46, 36, '#00000022');
    oval(0, 0, 44, 34, bgMeta.hex, isNear ? '#fef08a' : '#ffffff', isNear ? 4 : 2.5);

    // Vòng chỉ dẫn tương phản khi người chơi đứng gần
    if (isNear && !active) {
     c.save();
     c.strokeStyle = '#fef08a';
     c.lineWidth = 3;
     c.setLineDash([7, 5]);
     c.beginPath();
     c.arc(0, 0, 52 + sin(t * 6) * 3, 0, PI * 2);
     c.stroke();
     c.restore();
    }

    // Thân búp chuông
    at(0, -6, 1, swing);
    path('M0 -24 C-14 -20 -18 -2 -20 12 L20 12 C18 -2 14 -20 0 -24 Z', active ? '#fef08a' : '#f8fafc', '#475569', 2.8);
    oval(0, 13, 6, 5, '#f59e0b', '#92400e', 1.8);
    oval(-5, -10, 4, 8, '#ffffffcc');
    end();

    // Nhãn ngắn gọn
    const tag = active ? ('Bướm ' + ceil(bl.activeTimer) + 's') : ('Nền ' + bgMeta.name);
    box(-44, 24, 88, 22, 11, '#0f172abb', active ? '#fde047' : needMeta.light, 1.6);
    txt(tag, 0, 35, 12, active ? '#fef08a' : '#ffffff');
    end();
   }

   function drawStatue(s) {
    const cm = COLOR_META[s.mask];
    at(s.x, s.y);
    oval(0, 14, 28, 12, '#0000002a');

    if (!s.awake) {
     // Tượng đá chưa thức tỉnh có lõi đá quý màu cần tìm
     box(-20, -2, 40, 18, 6, '#94a3b8', '#475569', 2.5);
     oval(0, -10, 20, 18, '#cbd5e1', '#475569', 2.5);
     for (let i = 0; i < 5; i++) {
      const a = -PI / 2 + (i - 2) * 0.45;
      oval(cos(a) * 14, -14 + sin(a) * 10, 7, 10, cm.hex, '#334155', 1.8);
     }
     oval(0, -12, 9, 9, cm.hex, '#ffffff', 2.2);
     txt('Hoa ' + cm.name, 0, 28, 13, '#ffffff', cm.dark);
    } else {
     // Hoa đã thức tỉnh bung 6 cánh lung linh
     const sc = 0.7 + 0.3 * s.bloomAnim;
     at(0, -6, sc, t * 0.6);
     for (let i = 0; i < 6; i++) {
      const a = (PI * 2 * i) / 6;
      at(cos(a) * 17, sin(a) * 17, 1, a);
      oval(0, 0, 13, 8, cm.hex, '#ffffff', 2);
      oval(2, 0, 6, 4, cm.light);
      end();
     }
     oval(0, 0, 11, 11, '#fde047', '#ca8a04', 2.2);
     oval(-3, -3, 4, 4, '#ffffffaa');
     end();
     txt('Đã nở ✓', 0, 28, 13, '#fef08a', '#166534');
    }
    end();
   }

   function drawOwl(ow) {
    // 1. Tia đèn quét Cú Mắt Thần
    const beamColor = ow.alertFlash > 0 ? 'rgba(239,68,68,0.44)' : (ow.distractTimer > 0 ? 'rgba(253,224,71,0.18)' : 'rgba(253,224,71,0.34)');
    const beamEdge = ow.alertFlash > 0 ? '#ef4444' : (ow.distractTimer > 0 ? '#fde04788' : '#facc15aa');

    c.save();
    c.beginPath();
    c.moveTo(ow.x, ow.y);
    c.arc(ow.x, ow.y, ow.range, ow.angle - ow.fov * 0.5, ow.angle + ow.fov * 0.5);
    c.closePath();
    const rg = c.createRadialGradient(ow.x, ow.y, 18, ow.x, ow.y, ow.range);
    rg.addColorStop(0, ow.alertFlash > 0 ? 'rgba(248,113,113,0.58)' : 'rgba(254,240,138,0.52)');
    rg.addColorStop(0.7, beamColor);
    rg.addColorStop(1, 'rgba(254,240,138,0.04)');
    c.fillStyle = rg;
    c.fill();
    c.strokeStyle = beamEdge;
    c.lineWidth = 2;
    c.stroke();
    c.restore();

    // 2. Bệ đá và Cú Mắt Thần xoay theo góc chiếu
    at(ow.x, ow.y);
    oval(0, 10, 26, 13, '#00000030');
    oval(0, 2, 24, 21, '#78350f', '#451a03', 2.8);
    at(0, -4, 1, ow.angle + PI * 0.5);
    // Cánh cú
    oval(-17, 4, 8, 13, '#92400e', '#451a03', 2);
    oval(17, 4, 8, 13, '#92400e', '#451a03', 2);
    // Thân & đầu cú
    oval(0, 0, 18, 17, '#b45309', '#451a03', 2.5);
    // Hai mắt thần phát sáng hướng lên (-y theo rotation)
    oval(-7, -7, 7, 7, '#fef08a', '#451a03', 2);
    oval(7, -7, 7, 7, '#fef08a', '#451a03', 2);
    oval(-7, -9, 3, 3.5, '#1e293b');
    oval(7, -9, 3, 3.5, '#1e293b');
    // Mỏ
    path('M-4 -4 L4 -4 L0 2 Z', '#f59e0b', '#78350f', 1.5);
    end();
    if (ow.distractTimer > 0) {
     txt('✨ ' + ceil(ow.distractTimer) + 's', 0, -32, 13, '#fef08a', '#78350f');
    }
    end();
   }

   function drawPortal() {
    at(portal.x, portal.y);
    oval(0, 14, 42, 15, '#00000028');
    const cols = ['#ef4444', '#f97316', '#facc15', '#22c55e', '#38bdf8', '#9333ea'];
    c.save();
    c.globalAlpha = portal.open ? 1 : 0.42;
    for (let i = 0; i < cols.length; i++) {
     const r = 40 - i * 4.5;
     c.beginPath();
     c.arc(0, -4, r, PI, PI * 2);
     c.strokeStyle = cols[i];
     c.lineWidth = 4.5;
     c.stroke();
    }
    if (portal.open) {
     oval(0, -2, 20 + sin(portal.pulse) * 2, 18 + sin(portal.pulse) * 2, '#fef9c3cc', '#ffffff', 2);
     txt('VÀO CỔNG!', 0, 32, 15, '#fef08a', '#0f172a');
    } else {
     const rem = statues.filter(s => !s.awake).length;
     box(-38, 18, 76, 22, 11, '#0f172acc', '#94a3b8', 1.5);
     txt('Còn ' + rem + ' hoa', 0, 29, 12, '#e2e8f0');
    }
    c.restore();
    end();
   }

   function drawChameleon() {
    if (player.invuln > 0 && Math.floor(t * 14) % 2 === 0) return;

    const cm = COLOR_META[player.mask];
    const wag = sin(player.stepPhase * 0.9) * 0.14;

    at(player.x, player.y);
    // Hào quang ngụy trang khi trùng màu thảm
    if (player.camo) {
     const pr = 34 + sin(t * 8) * 3;
     oval(0, 0, pr, pr, cm.light + '44', '#ffffffcc', 2.5);
    }

    oval(0, 10, 22, 12, '#00000028');

    c.save();
    if (player.camo) c.globalAlpha = 0.78;
    at(0, 0, 1, player.angle);

    // Đuôi xoắn ốc phía sau (-x)
    at(-18, 0, 1, wag);
    path('M0 0 C-12 -10 -24 -6 -22 4 C-20 12 -11 10 -12 3', null, cm.dark, 7);
    path('M0 0 C-12 -10 -24 -6 -22 4 C-20 12 -11 10 -12 3', null, cm.hex, 4);
    end();

    // 4 chân bước nhịp nhàng
    const legOff = sin(player.stepPhase) * 4;
    oval(8 + legOff, -15, 6, 4.5, cm.dark, '#1e293b', 1.5);
    oval(8 - legOff, 15, 6, 4.5, cm.dark, '#1e293b', 1.5);
    oval(-9 - legOff, -14, 6, 4.5, cm.dark, '#1e293b', 1.5);
    oval(-9 + legOff, 14, 6, 4.5, cm.dark, '#1e293b', 1.5);

    // Thân Tắc Kè 2.5D
    oval(0, 0, 20, 14, cm.hex, cm.dark, 2.8);
    oval(-2, -3, 12, 7, cm.light);
    // Vài đốm họa sĩ trên lưng
    oval(-6, 0, 3.2, 2.4, cm.dark);
    oval(2, 3, 2.6, 2, cm.dark);

    // Đầu Tắc Kè & 2 mắt lồi láo liên
    oval(17, 0, 11, 10, cm.hex, cm.dark, 2.5);
    const lookX = target ? cos(Math.atan2(target.y - player.y, target.x - player.x) - player.angle) * 1.5 : 1.5;
    const lookY = target ? sin(Math.atan2(target.y - player.y, target.x - player.x) - player.angle) * 1.5 : 0;
    oval(18, -8, 5.2, 5.2, '#ffffff', '#1e293b', 1.8);
    oval(18, 8, 5.2, 5.2, '#ffffff', '#1e293b', 1.8);
    oval(18 + lookX, -8 + lookY, 2.4, 2.4, '#0f172a');
    oval(18 + lookX, 8 + lookY, 2.4, 2.4, '#0f172a');

    // Mũ beret họa sĩ đội lệch trên đầu
    at(11, -3, 1, -0.25);
    oval(0, 0, 8.5, 6.5, '#1e3a8a', '#ffffff', 1.5);
    oval(-2, -1, 2.5, 1.5, '#93c5fd');
    end();

    end();
    c.restore();

    if (player.camo) {
     txt('Ẩn mình!', 0, -32, 13, '#ffffff', '#1e293b');
    }
    end();
   }

   function drawButterflies() {
    for (const bf of butterflies) {
     const flap = abs(sin(t * 18 + bf.wingSeed));
     at(bf.x, bf.y, 1, bf.orbitAng + PI / 2);
     oval(0, 0, 11, 11, bf.color + '44');
     oval(-4, -3, 6 * (0.35 + 0.65 * flap), 4, bf.color, bf.accent, 1.3);
     oval(4, -3, 6 * (0.35 + 0.65 * flap), 4, bf.color, bf.accent, 1.3);
     oval(0, 0, 2, 5, '#78350f');
     end();
    }
   }

   function drawPlayHud() {
    // 1. Bảng 2 ô màu + Màu Tắc Kè ở góc trái trên (y = 104)
    box(24, 102, 314, 52, 26, '#07365ae6', '#93c5fd', 2.2);
    const s0 = player.slots[0];
    const s1 = player.slots[1];
    const cm = COLOR_META[player.mask];

    // Ô màu 1
    oval(54, 128, 15, 15, s0 ? COLOR_META[s0].hex : '#1e293b', '#ffffff', 2);
    if (!s0) txt('?', 54, 128, 14, '#94a3b8');
    txt('+', 77, 128, 18, '#e2e8f0');
    // Ô màu 2
    oval(100, 128, 15, 15, s1 ? COLOR_META[s1].hex : '#1e293b', '#ffffff', 2);
    if (!s1) txt('?', 100, 128, 14, '#94a3b8');
    txt('=', 123, 128, 18, '#e2e8f0');
    // Ô kết quả màu Tắc Kè
    box(139, 111, 126, 34, 17, cm.hex, '#ffffff', 2);
    txt(cm.name, 202, 128, 16, cm.ink);

    // 3 Tim
    for (let i = 0; i < maxLives; i++) {
     const hx = 282 + i * 20;
     const alive = i < lives;
     txt(alive ? '♥' : '♡', hx, 128, 20, alive ? '#fb7185' : '#64748b');
    }

    // 2. Bảng tiến độ Hoa & Cổng ở góc phải trên
    const awakeCnt = statues.filter(s => s.awake).length;
    box(1062, 102, 194, 48, 24, '#07365ae6', portal.open ? '#fde047' : '#93c5fd', 2.2);
    txt('Hoa: ' + awakeCnt + '/' + statues.length + (portal.open ? ' • Mở cổng!' : ''), 1159, 126, 17, portal.open ? '#fde047' : '#ffffff');

    // 3. Nút Phun màu (Space) ở góc dưới phải (khi màn có Búp Hoa Chuông hoặc cho phép phun trang trí)
    const nearBell = bells.some(bl => hypot(player.x - bl.x, player.y - bl.y) <= 92);
    const canSpray = player.mask >= 1 && player.mask <= 6;
    const btnFill = nearBell && canSpray ? '#fde047' : (canSpray ? cm.hex : '#1e293b');
    const btnStroke = nearBell ? '#ffffff' : '#93c5fd';
    box(SPRAY_BTN.x, SPRAY_BTN.y + 4, SPRAY_BTN.w, SPRAY_BTN.h, 27, '#00000044');
    box(SPRAY_BTN.x, SPRAY_BTN.y, SPRAY_BTN.w, SPRAY_BTN.h, 27, btnFill, btnStroke, nearBell ? 3.5 : 2);
    txt('Phun màu', SPRAY_BTN.x + SPRAY_BTN.w / 2, SPRAY_BTN.y + 21, 17, nearBell && canSpray ? '#0f172a' : (canSpray ? cm.ink : '#94a3b8'));
    txt('(Space)', SPRAY_BTN.x + SPRAY_BTN.w / 2, SPRAY_BTN.y + 41, 12, nearBell && canSpray ? '#334155' : '#e2e8f0');
   }

   function draw(dt) {
    update(dt);
    c.drawImage(buildBgCanvas(), 0, 90);

    // Chấm đích di chuyển khi chạm chuột
    if (target) {
     at(target.x, target.y);
     oval(0, 0, 10 + sin(t * 10) * 2, 10 + sin(t * 10) * 2, null, '#ffffffcc', 2.5);
     end();
    }

    // Lớp vũng bùn -> thảm màu -> bụi -> vòi sương -> giọt sơn -> đá/tường -> chuông -> tượng hoa -> cổng
    for (const pd of puddles) {
     at(pd.x, pd.y);
     oval(0, 3, pd.rx + 4, pd.ry + 3, '#44403c44');
     oval(0, 0, pd.rx, pd.ry, '#785c48', '#44403c', 2.8);
     oval(-pd.rx * 0.25, -pd.ry * 0.15, pd.rx * 0.42, pd.ry * 0.35, '#8c6d56');
     const b1 = sin(t * 3.2 + pd.id) * 2;
     oval(pd.rx * 0.22, b1, 5, 3.5, '#a8a29e88');
     oval(-pd.rx * 0.1, pd.ry * 0.22 - b1 * 0.6, 4, 3, '#a8a29e88');
     txt('Bùn', 0, 0, 12, '#fef3c7cc', '#44403c');
     end();
    }
    for (const cp of carpets) drawCarpet(cp);
    for (const b of bushes) drawBush(b);
    for (const f of fountains) drawFountain(f);
    for (const d of drops) drawDrop(d);

    for (const ob of obstacles) {
     if (ob.type === 'wall') {
      box(ob.x + 3, ob.y + 6, ob.w, ob.h, 12, '#00000028');
      box(ob.x, ob.y, ob.w, ob.h, 12, '#64748b', '#334155', 3);
      box(ob.x + 5, ob.y + 5, max(4, ob.w - 10), max(4, ob.h - 14), 8, '#94a3b866');
      if (ob.w >= ob.h) {
       for (let rx = ob.x + 18; rx < ob.x + ob.w - 16; rx += 34) {
        oval(rx, ob.y + 8, 9, 5, '#4ade8099');
       }
      } else {
       for (let ry = ob.y + 18; ry < ob.y + ob.h - 16; ry += 34) {
        oval(ob.x + 8, ry, 5, 9, '#4ade8099');
       }
      }
     } else {
      at(ob.x, ob.y);
      oval(0, 8, ob.r + 3, ob.r * 0.72, '#00000028');
      oval(0, 0, ob.r, ob.r * 0.85, '#64748b', '#334155', 3);
      oval(-ob.r * 0.25, -ob.r * 0.2, ob.r * 0.45, ob.r * 0.3, '#94a3b8');
      end();
     }
    }

    for (const bl of bells) drawBell(bl);
    for (const s of statues) drawStatue(s);
    drawPortal();

    // Vòng phun sơn
    for (const sr of sprayRings) {
     c.save();
     c.globalAlpha = max(0, sr.life / sr.maxLife);
     c.beginPath();
     c.arc(sr.x, sr.y, sr.r, 0, PI * 2);
     c.strokeStyle = sr.color;
     c.lineWidth = 6;
     c.stroke();
     c.restore();
    }

    // Tia sáng Cú & thân Cú
    for (const ow of owls) drawOwl(ow);

    // Chú Tắc Kè Họa Sĩ
    drawChameleon();

    // Đàn Bướm Ánh Sáng & hạt màu
    drawButterflies();
    for (const p of particles) {
     c.save();
     c.globalAlpha = max(0, p.life / p.maxLife);
     oval(p.x, p.y, p.r, p.r, p.color);
     c.restore();
    }

    // Ghi chú nổi
    for (const n of notes) {
     c.save();
     c.globalAlpha = min(1, n.life * 1.4);
     const dy = (1 - n.life / n.maxLife) * -18;
     txt(n.msg, n.x, n.y + dy, 17, n.color, '#0f172a');
     c.restore();
    }

    drawPlayHud();
   }

   function inSprayBtn(x, y) {
    return x >= SPRAY_BTN.x && x <= SPRAY_BTN.x + SPRAY_BTN.w && y >= SPRAY_BTN.y && y <= SPRAY_BTN.y + SPRAY_BTN.h;
   }

   function tap(x, y) {
    if (done) return;
    if (inSprayBtn(x, y)) {
     triggerSpray();
     return;
    }
    target = { x, y };
   }

   function move(x, y) {
    if (done) return;
    if (inSprayBtn(x, y)) return;
    target = { x, y };
   }

   function onkeydown(e) {
    if (done) return;
    const k = e.key.toLowerCase();
    if (k === ' ' || k === 'enter' || k === 'f') {
     triggerSpray();
     return;
    }
    if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', 'w', 'a', 's', 'd'].includes(k)) {
     localKeys[k] = 1;
     target = null;
    }
   }

   function onkeyup(e) {
    delete localKeys[e.key.toLowerCase()];
   }

   function key(k) {
    if (k === ' ' || k === 'enter' || k === 'f') triggerSpray();
   }

   function cancel() {
    localKeys = {};
    pointerHeld = false;
   }

   function onblur() {
    cancel();
   }

   function debugState() {
    return {
     levelNum: lv.num,
     levelCode: lv.code,
     lives,
     player: {
      x: round(player.x),
      y: round(player.y),
      mask: player.mask,
      colorName: COLOR_META[player.mask].name,
      slots: [...player.slots],
      camo: player.camo,
      inBush: player.inBush
     },
     statuesAwake: statues.filter(s => s.awake).length,
     statuesTotal: statues.length,
     portalOpen: portal.open,
     colorPickCount,
     washCount,
     mudCount,
     camoSuccessCount,
     bellSuccessCount,
     detectedCount,
     done
    };
   }

   updateHudLabel();

   return {
    draw,
    tap,
    move,
    onkeydown,
    onkeyup,
    key,
    cancel,
    onblur,
    debugState
   };
  }
 });

 const titles11 = {};
 for (let i = 0; i < window.LEVELS_11.length; i++) {
  const lv = window.LEVELS_11[i];
  titles11[String(lv.num)] = lv.title;
 }
 window.EXTRA_CATALOG_TITLES = window.EXTRA_CATALOG_TITLES || {};
 window.EXTRA_CATALOG_TITLES[11] = Object.assign({}, window.EXTRA_CATALOG_TITLES[11] || {}, titles11);
})();

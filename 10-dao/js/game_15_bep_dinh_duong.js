/* ============================================================================
 * ĐẢO 16 (GAME 15) — BẾP TRƯỞNG DINH DƯỠNG
 * 4 nhóm chất dinh dưỡng (Tinh bột, Đạm, Vitamin-Khoáng, Chất béo) & An toàn thực phẩm
 * Đủ 50 vòng (num: 1..50, stage: 1..5) — Tương thích 100% 10-dao/man.html
 * ============================================================================ */
(() => {
  'use strict';

  const GAME_ID = 15;
  const STAGE_TOP = 90;
  const STAGE_BOT = 635;

  if (typeof names !== 'undefined' && Array.isArray(names)) {
    names[GAME_ID] = 'Bếp trưởng dinh dưỡng';
  }
  if (typeof defaultHints !== 'undefined' && Array.isArray(defaultHints)) {
    defaultHints[GAME_ID] = 'Chạm món trên băng chuyền để gắp vào Khay • Bấm Loại bỏ (hoặc X) với đồ ôi thiu, ruồi bám, nước ngọt!';
  }

  const GROUPS = [
    { id: 'carb',    name: 'Tinh bột',        short: 'Tinh bột', col: '#f59e0b', bg: '#451a03cc', bd: '#fde68a' },
    { id: 'protein', name: 'Chất đạm',        short: 'Chất đạm', col: '#ef4444', bg: '#450a0acc', bd: '#fecaca' },
    { id: 'vitamin', name: 'Vitamin-Khoáng',  short: 'Vitamin',  col: '#22c55e', bg: '#052e16cc', bd: '#bbf7d0' },
    { id: 'fat',     name: 'Chất béo',        short: 'Chất béo', col: '#38bdf8', bg: '#082f49cc', bd: '#bae6fd' }
  ];

  const FOODS = [
    // Nhóm 1: Tinh bột
    { id: 'rice',     name: 'Cơm',      group: 'carb',    col: '#f8fafc', accent: '#cbd5e1' },
    { id: 'bread',    name: 'Bánh mì',  group: 'carb',    col: '#d97706', accent: '#fde68a' },
    { id: 'potato',   name: 'Khoai',    group: 'carb',    col: '#a855f7', accent: '#fef08a' },
    { id: 'corn',     name: 'Bắp ngô',  group: 'carb',    col: '#facc15', accent: '#65a30d' },
    { id: 'noodle',   name: 'Mì sợi',   group: 'carb',    col: '#fde047', accent: '#ef4444' },
    // Nhóm 2: Chất đạm
    { id: 'salmon',   name: 'Cá hồi',   group: 'protein', col: '#fb7185', accent: '#fed7aa' },
    { id: 'egg',      name: 'Trứng',    group: 'protein', col: '#ffffff', accent: '#facc15' },
    { id: 'tofu',     name: 'Đậu hũ',   group: 'protein', col: '#fef3c7', accent: '#d97706' },
    { id: 'chicken',  name: 'Thịt gà',  group: 'protein', col: '#b45309', accent: '#fef3c7' },
    { id: 'shrimp',   name: 'Tôm tươi', group: 'protein', col: '#f97316', accent: '#fed7aa' },
    // Nhóm 3: Vitamin & Khoáng
    { id: 'greens',   name: 'Rau xanh', group: 'vitamin', col: '#22c55e', accent: '#86efac' },
    { id: 'tomato',   name: 'Cà chua',  group: 'vitamin', col: '#ef4444', accent: '#4ade80' },
    { id: 'orange',   name: 'Quả cam',  group: 'vitamin', col: '#fb923c', accent: '#4ade80' },
    { id: 'apple',    name: 'Quả táo',  group: 'vitamin', col: '#dc2626', accent: '#bbf7d0' },
    { id: 'carrot',   name: 'Cà rốt',   group: 'vitamin', col: '#f97316', accent: '#22c55e' },
    // Nhóm 4: Chất béo
    { id: 'milk',     name: 'Sữa tươi', group: 'fat',     col: '#e0f2fe', accent: '#38bdf8' },
    { id: 'cheese',   name: 'Phô mai',  group: 'fat',     col: '#facc15', accent: '#fef08a' },
    { id: 'avocado',  name: 'Quả bơ',   group: 'fat',     col: '#65a30d', accent: '#fde047' },
    { id: 'olive',    name: 'Dầu ô-liu',group: 'fat',     col: '#84cc16', accent: '#fef08a' },
    // Món hỏng / Kém vệ sinh cần gạt vào Thùng rác lọc
    { id: 'spoiled',  name: 'Món ôi thiu', group: 'bad',  col: '#65a30d', accent: '#a3e635' },
    { id: 'flyfood',  name: 'Ruồi bám!',   group: 'bad',  col: '#78716c', accent: '#1e293b' },
    { id: 'soda',     name: 'Nước ngọt',   group: 'bad',  col: '#ec4899', accent: '#f9a8d4' }
  ];

  const FOOD_BY_ID = {};
  for (const f of FOODS) FOOD_BY_ID[f.id] = f;

  function playTone(freq, dur = 0.12, type = 'sine', vol = 0.1) {
    try {
      if (window.DaoSound && window.DaoSound.getMuted && window.DaoSound.getMuted()) return;
      let ac = window.DaoSound && window.DaoSound.getContext ? window.DaoSound.getContext() : null;
      if (!ac && typeof BaySound !== 'undefined' && BaySound.wakeContext) {
        ac = BaySound.wakeContext(null);
      }
      if (!ac || ac.state !== 'running') return;
      const sfxVol = window.DaoSound && window.DaoSound.getSettings ? window.DaoSound.getSettings().sfxVol : 0.65;
      const now = ac.currentTime;
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(max(0.001, vol * sfxVol), now);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + dur);
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start(now);
      osc.stop(now + dur + 0.02);
    } catch (_) {}
  }

  function sfxPick() { playTone(587.33, 0.09, 'triangle', 0.1); setTimeout(() => playTone(880, 0.1, 'sine', 0.09), 45); }
  function sfxTrash() { playTone(440, 0.08, 'triangle', 0.1); setTimeout(() => playTone(659.25, 0.12, 'sine', 0.09), 40); }
  function sfxWarn() { playTone(220, 0.14, 'sawtooth', 0.09); setTimeout(() => playTone(165, 0.18, 'sawtooth', 0.08), 80); }

  const LEVEL_TITLES = [
    // Chặng 1 (1..10): Làm quen 4 nhóm chất
    'Bữa Sáng Đầu Tiên', 'Năng Lượng Tinh Bột', 'Thêm Đạm Cho Bé', 'Rau Xanh Tươi Mát', 'Đủ 4 Nhóm Chất',
    'Khay Cơm Cầu Vồng', 'Mâm Cơm Đầy Đặn', 'Trứng Cá Và Rau', 'Bữa Trưa Vui Vẻ', 'Đầu Bếp Tập Sự',
    // Chặng 2 (11..20): An toàn thực phẩm — gạt món hỏng & ruồi bám
    'Tránh Xa Đồ Ôi Thiu', 'Xua Đuổi Ruồi Bám', 'Nước Ngọt Hay Sữa Tươi?', 'Giữ Bếp Sạch Sẽ', 'Lọc Sạch Băng Chuyền',
    'Mâm Cơm An Toàn', 'Chọn Tươi Bỏ Hỏng', 'Bếp Trưa Vệ Sinh', 'Kiểm Tra Thực Phẩm', 'Vệ Sinh Hạng Nhất',
    // Chặng 3 (21..30): Thực đơn theo thực khách
    'Thực Đơn Vận Động Viên', 'Bữa Sáng Học Đường', 'Hộp Cơm Cô Họa Sĩ', 'Bữa Tối Thanh Mát', 'Năng Lượng Chạy Bộ',
    'Tiệc Trái Cây Tươi', 'Thực Khách Khó Tính', 'Mâm Cơm Gia Đình', 'Bếp Nhí Đảm Đang', 'Đầu Bếp Bạc',
    // Chặng 4 (31..40): Chế độ ăn cân bằng (không thừa chất)
    'Cân Bằng Bốn Nhóm', 'Không Ăn Quá Nhiều', 'Khay Dinh Dưỡng Chuẩn', 'Bữa Ăn Phi Hành Gia', 'Chọn Lọc Tinh Hoa',
    'Đĩa Cơm Cân Đối', 'Tiệc Mùa Hè Sạch', 'Bếp Nhanh Tay Lẹ Mắt', 'Thử Thách Cân Bằng', 'Đầu Bếp Vàng',
    // Chặng 5 (41..50): Bếp trưởng 5 sao
    'Đại Tiệc Dinh Dưỡng', 'Băng Chuyền Tốc Độ', 'Thực Đơn Bác Sĩ Nhí', 'Đêm Hội Ẩm Thực', 'Chuẩn Bếp Trưởng',
    'Mười Món Tuyệt Hảo', 'Siêu Đầu Bếp Sạch', 'Bàn Tiệc Cầu Vồng', 'Tinh Hoa Bốn Nhóm', 'Bếp Trưởng 5 Sao'
  ];

  const GUESTS = [
    { name: 'Bạn Na',      hatCol: '#fb7185', shirtCol: '#38bdf8', quote: 'Cho mình bữa ăn đủ chất nhé!' },
    { name: 'Bé Tí',       hatCol: '#facc15', shirtCol: '#22c55e', quote: 'Mình cần sức khỏe học bài!' },
    { name: 'Vận động viên',hatCol: '#38bdf8', shirtCol: '#f97316', quote: 'Thêm đạm & tinh bột để chạy nhanh!' },
    { name: 'Cô Họa sĩ',   hatCol: '#c084fc', shirtCol: '#ec4899', quote: 'Nhiều vitamin tươi mát nha!' },
    { name: 'Phi hành gia',hatCol: '#94a3b8', shirtCol: '#2563eb', quote: 'Cân bằng 4 nhóm & sạch tuyệt đối!' }
  ];

  function buildAllLevels50() {
    const list = [];
    for (let num = 1; num <= 50; num++) {
      const stage = ceil(num / 10);
      const seed = 15000 + num * 41;
      const guest = GUESTS[(num - 1) % GUESTS.length];

      // Thiết kế target 4 nhóm chất tăng dần hợp lý
      let targets = { carb: 1, protein: 1, vitamin: 1, fat: 1 };
      let trashTarget = 0;
      let speed = 56;
      let badRate = 0;
      let strictBalance = false;

      if (stage === 1) {
        if (num === 1) targets = { carb: 1, protein: 1, vitamin: 0, fat: 0 };
        else if (num <= 3) targets = { carb: 1, protein: 1, vitamin: 1, fat: 0 };
        else if (num <= 6) targets = { carb: 1, protein: 1, vitamin: 1, fat: 1 };
        else targets = { carb: 2, protein: 1, vitamin: 1 + (num % 2), fat: 1 };
        trashTarget = num >= 8 ? 1 : 0;
        badRate = num >= 8 ? 0.18 : 0;
        speed = 54 + (num - 1) * 1.4;
      } else if (stage === 2) {
        targets = { carb: 1 + (num % 2), protein: 1 + ((num + 1) % 2), vitamin: 2, fat: 1 };
        trashTarget = num === 11 ? 2 : 2 + floor((num - 11) / 4);
        badRate = 0.28;
        speed = 64 + (num - 11) * 1.1;
      } else if (stage === 3) {
        const focus = num % 3;
        targets = {
          carb: focus === 0 ? 3 : 2,
          protein: focus === 1 ? 3 : 2,
          vitamin: focus === 2 ? 3 : 2,
          fat: 1 + (num % 2)
        };
        trashTarget = 3 + (num % 3);
        badRate = 0.32;
        speed = 73 + (num - 21) * 1.1;
      } else if (stage === 4) {
        strictBalance = true;
        targets = {
          carb: 2 + (num % 2),
          protein: 2 + ((num + 1) % 2),
          vitamin: 2 + (num % 2),
          fat: 2
        };
        trashTarget = 4 + (num % 3);
        badRate = 0.36;
        speed = 81 + (num - 31) * 1.0;
      } else {
        strictBalance = true;
        targets = {
          carb: 3,
          protein: 2 + (num % 2),
          vitamin: 3,
          fat: 2 + ((num + 1) % 2)
        };
        trashTarget = 5 + (num % 3);
        badRate = 0.4;
        speed = 89 + (num - 41) * 0.9;
      }

      // Pool món ăn phù hợp vòng
      const goodPool = [];
      for (const f of FOODS) {
        if (f.group === 'bad') continue;
        if (targets[f.group] > 0 || stage >= 2) goodPool.push(f.id);
      }
      const badPool = num <= 10 ? ['spoiled'] : num === 11 ? ['spoiled', 'flyfood'] : ['spoiled', 'flyfood', 'soda'];

      const totalNeed = targets.carb + targets.protein + targets.vitamin + targets.fat;
      const title = LEVEL_TITLES[num - 1] || ('Thực Đơn ' + num);
      const goal = trashTarget > 0
        ? `Gắp đủ ${totalNeed} món theo 4 nhóm chất và lọc ${trashTarget} đồ hỏng/nước ngọt`
        : `Gắp đủ ${totalNeed} món vào Khay 4 nhóm chất cho ${guest.name}`;

      let hint = 'Chạm món ăn trên băng chuyền để gắp vào đúng ngăn nhóm chất!';
      if (trashTarget > 0) hint = 'Chạm món tươi để gắp vào Khay • Bấm 🗑 Bỏ (hoặc X) với đồ ôi thiu, ruồi bám, nước ngọt!';
      if (strictBalance) hint = 'Đủ ngăn nào thì dừng ngăn đó kẻo thừa chất • Lọc sạch đồ hỏng!';

      const stageLabels = [
        'Nhận biết 4 nhóm chất dinh dưỡng',
        'Vệ sinh an toàn thực phẩm',
        'Thực đơn dinh dưỡng theo nhu cầu',
        'Chế độ ăn cân bằng không thừa chất',
        'Bếp trưởng 5 sao tốc độ cao'
      ];

      list.push({
        code: 'G15_L' + String(num).padStart(2, '0'),
        num,
        stage,
        isSafeIntro: num === 1 || num === 11 || num === 21 || num === 31 || num === 41,
        origin: 'new',
        title,
        goal,
        hint,
        skillTag: 'G15_S' + stage + (trashTarget > 0 ? '_FOOD_SAFETY' : '_NUTRITION'),
        skillLabel: stageLabels[stage - 1],
        novelty: `Chặng ${stage} • ${totalNeed} món dinh dưỡng` + (trashTarget > 0 ? ` • Lọc ${trashTarget} đồ hỏng` : ''),
        winRule: trashTarget > 0
          ? `Gắp đủ 4 nhóm chất và loại bỏ tối thiểu ${trashTarget} món hỏng trước khi mất hết 3 tim`
          : `Gắp đủ các nhóm chất mục tiêu cho thực khách`,
        bonusRule: 'Đạt 3 sao khi giữ đủ 3 tim, không gắp đồ hỏng và không bỏ nhầm món tươi quá 1 lần',
        seed,
        config: {
          targets,
          trashTarget,
          speed,
          badRate,
          strictBalance,
          goodPool,
          badPool,
          guest
        }
      });
    }
    return list;
  }

  window.LEVELS_15 = buildAllLevels50();

  window.EXTRA_CATALOG_TITLES = window.EXTRA_CATALOG_TITLES || {};
  window.EXTRA_CATALOG_TITLES[GAME_ID] = {};
  for (const lv of window.LEVELS_15) {
    window.EXTRA_CATALOG_TITLES[GAME_ID][String(lv.num)] = lv.title;
  }

  // Vẽ hình minh họa món ăn Canvas 2D siêu dễ thương
  function drawFoodIllustration(id, x, y, sc = 1, animT = 0) {
    at(x, y, sc);
    if (id === 'rice') {
      oval(0, 10, 24, 10, '#0f172a44');
      path('M-24 2 Q-22 20 0 20 Q22 20 24 2 Z', '#38bdf8', '#ffffff', 2);
      oval(0, 1, 22, 12, '#ffffff', '#e2e8f0', 1.8);
      oval(-6, -2, 3, 2, '#e2e8f0'); oval(5, -3, 3, 2, '#e2e8f0'); oval(0, -5, 3, 2, '#e2e8f0');
    } else if (id === 'bread') {
      oval(0, 4, 26, 15, '#d97706', '#78350f', 2.2);
      oval(-2, 0, 21, 10, '#fbbf24');
      c.strokeStyle = '#92400e'; c.lineWidth = 2.2;
      c.beginPath(); c.moveTo(-11, -6); c.lineTo(-6, 3); c.moveTo(0, -7); c.lineTo(5, 3); c.moveTo(10, -5); c.lineTo(14, 3); c.stroke();
    } else if (id === 'potato') {
      oval(0, 2, 23, 13, '#9333ea', '#581c87', 2.2);
      oval(-4, 0, 15, 7, '#fef08a');
    } else if (id === 'corn') {
      oval(0, 0, 12, 22, '#facc15', '#a16207', 2);
      path('M-13 6 Q-18 22 0 24 Q18 22 13 6 Q0 16 -13 6 Z', '#65a30d', '#365314', 1.8);
    } else if (id === 'noodle') {
      path('M-23 2 Q-20 20 0 20 Q20 20 23 2 Z', '#f97316', '#fff', 2);
      oval(0, 2, 20, 9, '#fde047', '#ca8a04', 1.6);
      oval(-5, 0, 5, 4, '#ef4444');
    } else if (id === 'salmon') {
      oval(0, 2, 25, 13, '#fb7185', '#9f1239', 2);
      c.strokeStyle = '#fed7aa'; c.lineWidth = 2;
      c.beginPath(); c.moveTo(-12, -5); c.lineTo(-8, 9); c.moveTo(0, -6); c.lineTo(4, 10); c.moveTo(11, -5); c.lineTo(14, 8); c.stroke();
    } else if (id === 'egg') {
      oval(0, 2, 24, 17, '#ffffff', '#cbd5e1', 2);
      oval(3, 1, 10, 9, '#facc15', '#ea580c', 1.5);
    } else if (id === 'tofu') {
      box(-17, -13, 34, 26, 5, '#fef3c7', '#d97706', 2);
      box(-10, -6, 14, 10, 3, '#fde68a');
    } else if (id === 'chicken') {
      oval(-4, 1, 17, 13, '#b45309', '#78350f', 2);
      box(10, -4, 15, 8, 4, '#fef3c7', '#d97706', 1.8);
      oval(23, 0, 5, 6, '#fef3c7', '#d97706', 1.5);
    } else if (id === 'shrimp') {
      path('M-16 8 Q-18 -14 4 -14 Q20 -12 18 4 Q14 14 4 10 Q10 0 2 -4 Q-8 -4 -10 8 Z', '#f97316', '#9a3412', 2);
      oval(8, -8, 2, 2, '#0f172a');
    } else if (id === 'greens') {
      oval(-8, 2, 13, 15, '#22c55e', '#14532d', 2);
      oval(8, 2, 13, 15, '#16a34a', '#14532d', 2);
      oval(0, -4, 14, 15, '#4ade80', '#15803d', 2);
    } else if (id === 'tomato') {
      oval(0, 3, 19, 17, '#ef4444', '#991b1b', 2);
      oval(-6, -3, 5, 4, '#fca5a5');
      path('M0 -14 L-6 -19 L-2 -12 L6 -19 L2 -12 Z', '#22c55e', '#14532d', 1.6);
    } else if (id === 'orange') {
      oval(0, 2, 18, 18, '#fb923c', '#c2410c', 2);
      oval(5, -14, 6, 4, '#22c55e', '#14532d', 1.5);
    } else if (id === 'apple') {
      oval(-5, 3, 13, 16, '#dc2626', '#7f1d1d', 2);
      oval(5, 3, 13, 16, '#ef4444', '#7f1d1d', 2);
      oval(6, -14, 6, 4, '#4ade80', '#14532d', 1.5);
    } else if (id === 'carrot') {
      path('M-18 -6 L18 4 L-14 14 Z', '#f97316', '#9a3412', 2);
      oval(-20, 2, 7, 5, '#22c55e', '#14532d', 1.5);
    } else if (id === 'milk') {
      box(-13, -16, 26, 34, 5, '#e0f2fe', '#0284c7', 2);
      box(-10, -21, 20, 6, 3, '#38bdf8', '#0284c7', 1.6);
      box(-13, -2, 26, 12, 0, '#38bdf8');
      txt('SỮA', 0, 4, 9, '#ffffff');
    } else if (id === 'cheese') {
      path('M-20 12 L20 12 L16 -12 L-20 2 Z', '#facc15', '#a16207', 2);
      oval(-6, 5, 4, 4, '#ca8a04'); oval(6, 2, 3, 3, '#ca8a04');
    } else if (id === 'avocado') {
      oval(0, 2, 15, 20, '#365314', '#1a2e05', 2);
      oval(0, 2, 11, 15, '#bef264');
      oval(0, 6, 6, 6, '#78350f');
    } else if (id === 'olive') {
      box(-10, -10, 20, 28, 6, '#a3e635', '#365314', 2);
      box(-4, -20, 8, 10, 2, '#facc15', '#854d0e', 1.6);
    } else if (id === 'spoiled') {
      oval(0, 4, 22, 14, '#65a30d', '#365314', 2.2);
      oval(-7, 2, 5, 4, '#1a2e05'); oval(6, 5, 4, 3, '#3f6212');
      // Khói mùi ôi thiu bay lên
      c.strokeStyle = '#a3e635'; c.lineWidth = 2.2;
      for (let i = -1; i <= 1; i++) {
        const sx = i * 9 + sin(animT * 5 + i) * 3;
        c.beginPath(); c.moveTo(sx, -10); c.quadraticCurveTo(sx - 4, -18, sx + 3, -24); c.stroke();
      }
    } else if (id === 'flyfood') {
      oval(0, 6, 22, 12, '#78716c', '#44403c', 2);
      // 2 con ruồi bay quanh
      for (let i = 0; i < 2; i++) {
        const fx = cos(animT * 7 + i * 3) * 14;
        const fy = -10 + sin(animT * 9 + i * 2) * 5;
        oval(fx - 4, fy - 3, 4, 2.5, '#e2e8f0');
        oval(fx + 4, fy - 3, 4, 2.5, '#e2e8f0');
        oval(fx, fy, 4, 3, '#0f172a');
      }
    } else if (id === 'soda') {
      box(-12, -17, 24, 35, 6, '#ec4899', '#831843', 2);
      box(-12, -4, 24, 11, 0, '#fbcfe8');
      txt('GAS', 0, 2, 10, '#831843');
      path('M4 -17 L10 -26', null, '#fde047', 2.5);
    }
    end();
  }

  if (typeof registerGame === 'function') {
    registerGame(GAME_ID, {
      slug: 'g15_bep_dinh_duong',
      name: 'Bếp trưởng dinh dưỡng',
      skillGroup: '4 nhóm chất dinh dưỡng & vệ sinh an toàn thực phẩm',
      levels: window.LEVELS_15,
      create(levelIdx, ctx) {
        const lv = ctx.level;
        const cfg = lv.config;
        const assist = !!ctx.assist;
        const rng = typeof ctx.rng === 'function' ? ctx.rng : (() => Math.random());

        const targets = { ...cfg.targets };
        const counts = { carb: 0, protein: 0, vitamin: 0, fat: 0 };
        const trayItems = { carb: [], protein: [], vitamin: [], fat: [] };
        let lives = 3;
        let trashed = 0;
        let falseTrash = 0;
        let overfilled = 0;
        let done = false;
        let winTimer = 0;
        let t = 0;
        let bgCanvas = null;

        // Vùng băng chuyền
        const BELT_Y = 104;
        const BELT_H = 152;
        const BELT_L = 40;
        const BELT_R = 1110;
        const TRASH_BOX = { x: 1126, y: 112, w: 126, h: 136 };
        const FOCUS_ZONE = { x1: 455, x2: 675 }; // Khung vàng tiêu điểm cho phím tắt / nút nhanh

        // Nút thao tác nhanh dưới băng chuyền
        const BTN_PICK = { x: 400, y: 266, w: 230, h: 42 };
        const BTN_TRASH = { x: 650, y: 266, w: 230, h: 42 };

        // Hàng đợi đĩa trên băng chuyền (7 slot giữ băng chuyền luôn đầy đặn)
        const beltSpeed = assist ? cfg.speed * 0.68 : cfg.speed;
        const SPACING = 166;
        const beltItems = [];
        let nextFoodSeq = 0;
        let flyingItems = [];
        let particles = [];
        let popNotes = [];

        function pickNextFoodId() {
          nextFoodSeq++;
          // Tìm nhóm còn thiếu nhất
          const missingGroups = GROUPS.map((g) => g.id).filter((gid) => counts[gid] < targets[gid]);
          const needTrash = trashed < cfg.trashTarget;

          // Bảo đảm chu kỳ cứ 3-4 món luôn có món còn thiếu hoặc đồ hỏng cần lọc
          const mod = nextFoodSeq % 4;
          if (mod === 1 && missingGroups.length > 0) {
            const gid = missingGroups[floor(rng() * missingGroups.length)];
            const cand = cfg.goodPool.filter((fid) => FOOD_BY_ID[fid].group === gid);
            if (cand.length) return cand[floor(rng() * cand.length)];
          }
          if (mod === 2 && needTrash && cfg.badPool.length > 0) {
            return cfg.badPool[floor(rng() * cfg.badPool.length)];
          }
          if (mod === 3 && missingGroups.length > 0) {
            const gid = missingGroups[(nextFoodSeq + floor(rng() * missingGroups.length)) % missingGroups.length];
            const cand = cfg.goodPool.filter((fid) => FOOD_BY_ID[fid].group === gid);
            if (cand.length) return cand[floor(rng() * cand.length)];
          }

          // Nếu chỉ còn thiếu lọc đồ hỏng mà khay đã đủ, ưu tiên sinh đồ hỏng cao hơn
          const effBadRate = (missingGroups.length === 0 && needTrash) ? max(0.65, cfg.badRate) : cfg.badRate;
          if (cfg.badPool.length > 0 && (needTrash ? rng() < effBadRate : rng() < cfg.badRate * 0.5)) {
            return cfg.badPool[floor(rng() * cfg.badPool.length)];
          }
          if (missingGroups.length > 0 && rng() < 0.78) {
            const gid = missingGroups[floor(rng() * missingGroups.length)];
            const cand = cfg.goodPool.filter((fid) => FOOD_BY_ID[fid].group === gid);
            if (cand.length) return cand[floor(rng() * cand.length)];
          }
          return cfg.goodPool[floor(rng() * cfg.goodPool.length)];
        }

        // Khởi tạo 7 đĩa sẵn trên băng chuyền
        for (let i = 0; i < 7; i++) {
          beltItems.push({
            uid: nextFoodSeq,
            foodId: pickNextFoodId(),
            x: BELT_L + 40 + i * SPACING,
            y: BELT_Y + 66
          });
        }

        function traySlotRect(idx) {
          const baseX = 368;
          const baseY = 324;
          const w = 426;
          const h = 142;
          const gapX = 24;
          const gapY = 18;
          const col = idx % 2;
          const row = floor(idx / 2);
          return {
            x: baseX + col * (w + gapX),
            y: baseY + row * (h + gapY),
            w,
            h
          };
        }

        function updateHud() {
          const got = GROUPS.reduce((s, g) => s + min(counts[g.id], targets[g.id]), 0);
          const tot = GROUPS.reduce((s, g) => s + targets[g.id], 0);
          const trashStr = cfg.trashTarget > 0 ? ` • Lọc: ${trashed}/${cfg.trashTarget}` : '';
          ctx.setLabel(`Màn ${lv.num} • Khay: ${got}/${tot}${trashStr}`);
        }
        updateHud();

        function ensureBg() {
          if (bgCanvas) return bgCanvas;
          if (typeof document === 'undefined') return null;
          const cvBg = document.createElement('canvas');
          cvBg.width = 1280;
          cvBg.height = 545;
          const g = cvBg.getContext('2d');
          const gr = g.createLinearGradient(0, 0, 0, 545);
          gr.addColorStop(0, '#1e293b');
          gr.addColorStop(0.5, '#0f172a');
          gr.addColorStop(1, '#1e1b4b');
          g.fillStyle = gr;
          g.fillRect(0, 0, 1280, 545);

          // Gạch tường bếp nhẹ nhàng
          g.strokeStyle = 'rgba(255, 255, 255, 0.04)';
          g.lineWidth = 1.5;
          for (let y = 0; y < 260; y += 36) {
            g.beginPath(); g.moveTo(0, y); g.lineTo(1280, y); g.stroke();
          }
          for (let x = 0; x < 1280; x += 64) {
            g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 260); g.stroke();
          }
          bgCanvas = cvBg;
          return bgCanvas;
        }

        function pushNote(msg, x, y, col = '#fef08a') {
          popNotes.push({ msg, x, y, col, life: 1.5 });
        }

        function addBurst(x, y, col, count = 12) {
          for (let i = 0; i < count; i++) {
            const ang = (PI * 2 * i) / count;
            const spd = 70 + (i % 3) * 40;
            particles.push({ x, y, vx: cos(ang) * spd, vy: sin(ang) * spd, col, life: 0.55, maxLife: 0.55, r: 3.5 });
          }
        }

        function isAllGoalMet() {
          const allGroupsMet = GROUPS.every((g) => counts[g.id] >= targets[g.id]);
          return allGroupsMet && trashed >= cfg.trashTarget;
        }

        function respawnBeltItem(item) {
          // Đặt về đầu bên trái ngay khi có chỗ trống, không để trôi âm quá xa
          let minX = Infinity;
          for (const it of beltItems) {
            if (it !== item && it.x < minX) minX = it.x;
          }
          const entryX = BELT_L - 30;
          item.x = minX > entryX + SPACING ? entryX : minX - SPACING;
          item.foodId = pickNextFoodId();
          item.uid = nextFoodSeq;
        }

        function pickItemToTray(item) {
          if (done || !item) return;
          const food = FOOD_BY_ID[item.foodId];
          if (!food) return;

          if (food.group === 'bad') {
            lives = max(0, lives - 1);
            sfxWarn();
            addBurst(item.x, item.y, '#fb7185', 16);
            pushNote(`Ôi! ${food.name} gây đau bụng! (-1 ♥)`, item.x, item.y + 34, '#fda4af');
            respawnBeltItem(item);
            updateHud();
            if (lives <= 0) {
              done = true;
              ctx.finish(false, {
                summary: 'Thực khách ăn nhầm quá nhiều đồ hỏng rồi! Hãy bấm Loại bỏ đồ ôi thiu nhé.',
                skills: { 'Phát hiện thực phẩm hỏng': 0 }
              });
            }
            return;
          }

          const gIdx = GROUPS.findIndex((g) => g.id === food.group);
          const rect = traySlotRect(gIdx);
          const tx = rect.x + rect.w / 2;
          const ty = rect.y + rect.h / 2;

          if (counts[food.group] >= targets[food.group]) {
            if (cfg.strictBalance) {
              overfilled++;
              sfxWarn();
              pushNote(`Ngăn ${GROUPS[gIdx].short} đủ rồi! Tránh thừa chất nhé`, item.x, item.y + 34, '#fde047');
              respawnBeltItem(item);
              updateHud();
              return;
            }
          }

          counts[food.group]++;
          trayItems[food.group].push(food.id);
          sfxPick();
          ctx.recordSkill('Phân loại 4 nhóm chất', 1);
          flyingItems.push({
            foodId: food.id,
            sx: item.x, sy: item.y,
            tx, ty,
            prog: 0
          });
          addBurst(item.x, item.y, GROUPS[gIdx].bd, 10);
          pushNote(`+${food.name} (${GROUPS[gIdx].short})`, item.x, item.y - 24, GROUPS[gIdx].bd);
          respawnBeltItem(item);
          updateHud();
        }

        function trashItem(item) {
          if (done || !item) return;
          const food = FOOD_BY_ID[item.foodId];
          if (!food) return;

          const tx = TRASH_BOX.x + TRASH_BOX.w / 2;
          const ty = TRASH_BOX.y + TRASH_BOX.h / 2;
          if (food.group === 'bad') {
            trashed++;
            sfxTrash();
            ctx.recordSkill('Loại bỏ thực phẩm không an toàn', 1);
            flyingItems.push({ foodId: food.id, sx: item.x, sy: item.y, tx, ty, prog: 0 });
            addBurst(tx, ty, '#4ade80', 14);
            pushNote(`Đã lọc sạch ${food.name}!`, item.x, item.y - 24, '#86efac');
          } else {
            falseTrash++;
            sfxWarn();
            pushNote(`${food.name} còn tươi ngon mà!`, item.x, item.y - 24, '#fde047');
          }
          respawnBeltItem(item);
          updateHud();
        }

        // Tìm món gần tâm Vùng Đón Sáng nhất để hỗ trợ nút nhanh & bàn phím
        function getFocusBeltItem() {
          const mid = (FOCUS_ZONE.x1 + FOCUS_ZONE.x2) / 2;
          let best = null;
          let bestDist = Infinity;
          for (const it of beltItems) {
            if (it.x < BELT_L - 20 || it.x > BELT_R + 20) continue;
            const d = abs(it.x - mid);
            if (d < bestDist) { bestDist = d; best = it; }
          }
          return best;
        }

        function drawConveyor() {
          // Khung băng chuyền
          box(BELT_L - 12, BELT_Y, BELT_R - BELT_L + 24, BELT_H, 20, '#0f172a', '#38bdf866', 2.5);
          // Mặt băng chuyền xám xanh
          box(BELT_L, BELT_Y + 26, BELT_R - BELT_L, 96, 14, '#334155', '#64748b', 2);

          // Vạch sọc chuyển động trên băng chuyền
          c.save();
          c.beginPath();
          c.roundRect(BELT_L + 4, BELT_Y + 28, BELT_R - BELT_L - 8, 92, 12);
          c.clip();
          const offset = (t * beltSpeed) % 48;
          c.strokeStyle = 'rgba(148, 163, 184, 0.25)';
          c.lineWidth = 4;
          for (let sx = BELT_L - 48 + offset; sx < BELT_R + 48; sx += 48) {
            c.beginPath();
            c.moveTo(sx, BELT_Y + 32);
            c.lineTo(sx + 16, BELT_Y + 74);
            c.lineTo(sx, BELT_Y + 116);
            c.stroke();
          }
          c.restore();

          // Khung Vùng Đón Sáng giữa băng chuyền cho phím tắt / nút nhanh
          const fx = FOCUS_ZONE.x1;
          const fw = FOCUS_ZONE.x2 - FOCUS_ZONE.x1;
          box(fx, BELT_Y + 8, fw, BELT_H - 16, 16, 'rgba(250, 204, 21, 0.08)', '#fde04788', 2.2);
          txt('VÙNG CHỌN NHANH (1 / 2)', fx + fw / 2, BELT_Y + 16, 11, '#fef08a');

          // Các đĩa thức ăn trên băng chuyền
          const focusIt = getFocusBeltItem();
          for (const it of beltItems) {
            if (it.x < BELT_L - 60 || it.x > BELT_R + 40) continue;
            const food = FOOD_BY_ID[it.foodId];
            if (!food) continue;
            const isBad = food.group === 'bad';
            const grp = GROUPS.find((g) => g.id === food.group);
            const isFocused = it === focusIt;
            const needed = !isBad && counts[food.group] < targets[food.group];

            // Bóng đĩa
            oval(it.x, it.y + 8, 46, 32, '#0f172a66');
            // Đĩa tròn
            const ringCol = isBad ? '#fb7185' : grp ? grp.bd : '#ffffff';
            oval(it.x, it.y, 44, 31, '#f8fafc', isFocused ? gold : ringCol, isFocused ? 4 : 2.5);
            oval(it.x, it.y, 35, 24, '#e2e8f0');

            // Gợi ý trực quan khi bật Trợ giúp (assist)
            if (assist && !done) {
              if (needed && sin(t * 6) > 0) {
                oval(it.x, it.y, 50, 36, null, '#4ade80', 3);
              } else if (isBad && cfg.trashTarget > trashed && sin(t * 6) > 0) {
                oval(it.x, it.y, 50, 36, null, '#fb7185', 3);
              }
            }

            drawFoodIllustration(food.id, it.x, it.y - 4, 0.92, t);

            // Nhãn tên món
            box(it.x - 48, it.y + 22, 96, 22, 8, isBad ? '#7f1d1d' : '#0f172a', ringCol, 1.5);
            txt(food.name, it.x, it.y + 33, 12, '#ffffff');

            // Nút nhỏ 🗑 Bỏ ngay dưới đĩa
            box(it.x - 36, it.y + 47, 72, 24, 9, '#b91c1c', '#fecaca', 1.5);
            txt('🗑 Bỏ', it.x, it.y + 59, 12, '#ffffff');
          }

          // Thùng rác lọc bên phải
          box(TRASH_BOX.x, TRASH_BOX.y, TRASH_BOX.w, TRASH_BOX.h, 18, '#450a0aee', '#fb7185', 2.5);
          box(TRASH_BOX.x + 32, TRASH_BOX.y + 24, 62, 54, 8, '#991b1b', '#fecaca', 2);
          box(TRASH_BOX.x + 26, TRASH_BOX.y + 18, 74, 10, 4, '#ef4444', '#fff', 1.5);
          txt('🗑', TRASH_BOX.x + TRASH_BOX.w / 2, TRASH_BOX.y + 52, 24, '#fff');
          txt('THÙNG LỌC', TRASH_BOX.x + TRASH_BOX.w / 2, TRASH_BOX.y + 96, 13, '#fecaca');
          if (cfg.trashTarget > 0) {
            txt(`${trashed} / ${cfg.trashTarget}`, TRASH_BOX.x + TRASH_BOX.w / 2, TRASH_BOX.y + 118, 16, trashed >= cfg.trashTarget ? '#4ade80' : gold);
          } else {
            txt('Lọc đồ hỏng', TRASH_BOX.x + TRASH_BOX.w / 2, TRASH_BOX.y + 118, 12, '#cbd5e1');
          }

          // 2 Nút nhanh dưới băng chuyền
          box(BTN_PICK.x, BTN_PICK.y, BTN_PICK.w, BTN_PICK.h, 14, '#15803d', '#86efac', 2.2);
          txt('🍽 Gắp món sáng (1)', BTN_PICK.x + BTN_PICK.w / 2, BTN_PICK.y + BTN_PICK.h / 2, 16, '#ffffff');

          box(BTN_TRASH.x, BTN_TRASH.y, BTN_TRASH.w, BTN_TRASH.h, 14, '#b91c1c', '#fecaca', 2.2);
          txt('🗑 Loại bỏ món sáng (2)', BTN_TRASH.x + BTN_TRASH.w / 2, BTN_TRASH.y + BTN_TRASH.h / 2, 16, '#ffffff');
        }

        function drawGuestPanel() {
          const px = 28, py = 324, pw = 318, ph = 302;
          box(px, py, pw, ph, 22, '#082644ee', '#7dd3fc88', 2.5);

          // Thực khách dễ thương bên trái
          const gx = px + 68, gy = py + 76;
          oval(gx, gy, 38, 38, '#1e3a8a', '#bae6fd', 2);
          // Thân áo
          path(`M${gx - 24} ${gy + 34} Q${gx} ${gy + 16} ${gx + 24} ${gy + 34} Z`, cfg.guest.shirtCol, '#fff', 1.8);
          // Đầu tròn
          oval(gx, gy - 2, 20, 20, '#fde68a', '#92400e', 2);
          // Mũ
          box(gx - 18, gy - 28, 36, 14, 7, cfg.guest.hatCol, '#fff', 1.8);
          // Mắt & nụ cười
          oval(gx - 7, gy - 4, 2.5, 3, '#0f172a');
          oval(gx + 7, gy - 4, 2.5, 3, '#0f172a');
          c.strokeStyle = '#92400e'; c.lineWidth = 2;
          c.beginPath(); c.arc(gx, gy + 2, 6, 0.2, PI - 0.2); c.stroke();

          // Tên & 3 tim an toàn thực phẩm
          txt(cfg.guest.name, px + 206, py + 40, 18, gold);
          for (let i = 0; i < 3; i++) {
            txt(i < lives ? '♥' : '♡', px + 172 + i * 34, py + 72, 24, i < lives ? '#fb7185' : '#475569');
          }

          // Bong bóng đơn hàng
          box(px + 18, py + 126, pw - 36, 62, 14, '#0f172a', '#93c5fd66', 1.8);
          txt(cfg.guest.quote, px + pw / 2, py + 157, 13, '#e0f2fe');

          // Tóm tắt mục tiêu 4 nhóm chất
          box(px + 18, py + 200, pw - 36, 84, 14, '#0d2f4f', '#38bdf855', 1.8);
          txt('CHỈ TIÊU BỮA ĂN', px + pw / 2, py + 220, 14, gold);
          const got = GROUPS.reduce((s, g) => s + min(counts[g.id], targets[g.id]), 0);
          const tot = GROUPS.reduce((s, g) => s + targets[g.id], 0);
          txt(`Đủ chất: ${got}/${tot}  •  Lọc hỏng: ${trashed}/${cfg.trashTarget}`, px + pw / 2, py + 246, 14, '#ffffff');
          txt(cfg.strictBalance ? 'Chú ý: Không gắp thừa ngăn đã đủ!' : 'Chạm món trên băng chuyền để gắp', px + pw / 2, py + 269, 12, cfg.strictBalance ? '#fde047' : '#bae6fd');
        }

        function drawTray4Groups() {
          GROUPS.forEach((g, idx) => {
            const r = traySlotRect(idx);
            const cur = counts[g.id];
            const tar = targets[g.id];
            const met = cur >= tar;
            box(r.x, r.y, r.w, r.h, 20, g.bg, met ? '#4ade80' : g.bd, met ? 3.5 : 2);

            // Tiêu đề nhóm & tiến độ
            box(r.x + 14, r.y + 12, 168, 30, 12, g.col, '#ffffff', 1.6);
            txt(g.name, r.x + 98, r.y + 27, 14, '#0f172a');

            const progTxt = tar === 0 ? 'Không cần (0)' : met ? `Đủ rồi! (${cur}/${tar})` : `Cần: ${cur} / ${tar}`;
            txt(progTxt, r.x + r.w - 86, r.y + 27, 15, met ? '#86efac' : '#ffffff');

            // Thanh tiến độ
            const barX = r.x + 16, barY = r.y + 52, barW = r.w - 32, barH = 12;
            box(barX, barY, barW, barH, 6, '#0f172a');
            if (tar > 0) {
              const ratio = min(1, cur / tar);
              if (ratio > 0) box(barX, barY, max(12, barW * ratio), barH, 6, met ? '#4ade80' : g.col);
            }

            // Vẽ các món đã gắp vào ngăn
            const items = trayItems[g.id];
            const maxShow = min(items.length, 5);
            for (let k = 0; k < maxShow; k++) {
              const ix = r.x + 48 + k * 72;
              const iy = r.y + 102;
              oval(ix, iy, 28, 20, '#f8fafc', g.bd, 1.5);
              drawFoodIllustration(items[k], ix, iy - 2, 0.62, t);
            }
            if (items.length === 0 && tar > 0) {
              txt('Chạm món ' + g.short.toLowerCase() + ' trên băng chuyền', r.x + r.w / 2, r.y + 102, 14, '#94a3b8');
            }
          });
        }

        return {
          tap(x, y) {
            if (done || isAllGoalMet()) return;

            // 1. Nút nhanh dưới băng chuyền
            if (x >= BTN_PICK.x && x <= BTN_PICK.x + BTN_PICK.w && y >= BTN_PICK.y && y <= BTN_PICK.y + BTN_PICK.h) {
              const it = getFocusBeltItem();
              if (it) pickItemToTray(it);
              return;
            }
            if (x >= BTN_TRASH.x && x <= BTN_TRASH.x + BTN_TRASH.w && y >= BTN_TRASH.y && y <= BTN_TRASH.y + BTN_TRASH.h) {
              const it = getFocusBeltItem();
              if (it) trashItem(it);
              return;
            }

            // 2. Chạm trực tiếp vào từng đĩa trên băng chuyền hoặc nút 🗑 Bỏ dưới đĩa
            for (const it of beltItems) {
              if (it.x < BELT_L - 40 || it.x > BELT_R + 30) continue;
              // Nút 🗑 Bỏ dưới đĩa
              if (abs(x - it.x) <= 40 && y >= it.y + 42 && y <= it.y + 76) {
                trashItem(it);
                return;
              }
              // Đĩa món ăn -> gắp vào khay
              if (abs(x - it.x) <= 48 && y >= it.y - 38 && y <= it.y + 42) {
                pickItemToTray(it);
                return;
              }
            }
          },
          move() {},
          cancel() {},
          onkeydown(e) {
            if (done || isAllGoalMet()) return;
            const k = (e.key || '').toLowerCase();
            if (k === '1' || k === ' ' || k === 'enter') {
              const it = getFocusBeltItem();
              if (it) pickItemToTray(it);
            } else if (k === '2' || k === 'x' || k === 'delete' || k === 'backspace') {
              const it = getFocusBeltItem();
              if (it) trashItem(it);
            }
          },
          onkeyup() {},
          onblur() {},
          onResume() {},
          draw(dt) {
            const d = min(0.05, dt || 0);
            t += d;

            // Chuyển động băng chuyền
            if (!done && !isAllGoalMet()) {
              for (const it of beltItems) {
                it.x += beltSpeed * d;
              }
              for (const it of beltItems) {
                if (it.x > BELT_R + 30) {
                  respawnBeltItem(it);
                }
              }
            }

            const bg = ensureBg();
            if (bg) c.drawImage(bg, 0, STAGE_TOP);
            else box(0, STAGE_TOP, 1280, STAGE_BOT - STAGE_TOP, 0, '#0f172a');

            drawConveyor();
            drawGuestPanel();
            drawTray4Groups();

            // Món ăn đang bay vào khay / thùng rác
            for (let i = flyingItems.length - 1; i >= 0; i--) {
              const fl = flyingItems[i];
              fl.prog += d * 3.4;
              if (fl.prog >= 1) { flyingItems.splice(i, 1); continue; }
              const u = fl.prog;
              const cx = fl.sx + (fl.tx - fl.sx) * u;
              const cy = fl.sy + (fl.ty - fl.sy) * u - sin(u * PI) * 45;
              drawFoodIllustration(fl.foodId, cx, cy, 0.85 - u * 0.2, t);
            }

            // Hạt hiệu ứng
            for (let i = particles.length - 1; i >= 0; i--) {
              const p = particles[i];
              p.life -= d;
              p.x += p.vx * d;
              p.y += p.vy * d;
              if (p.life <= 0) { particles.splice(i, 1); continue; }
              c.globalAlpha = max(0, min(1, p.life / p.maxLife));
              oval(p.x, p.y, p.r, p.r, p.col);
              c.globalAlpha = 1;
            }

            // Ghi chú nổi
            for (let i = popNotes.length - 1; i >= 0; i--) {
              const nt = popNotes[i];
              nt.life -= d;
              nt.y -= d * 18;
              if (nt.life <= 0) { popNotes.splice(i, 1); continue; }
              c.globalAlpha = max(0, min(1, nt.life * 1.3));
              txt(nt.msg, nt.x, nt.y, 16, nt.col, '#0f172a');
              c.globalAlpha = 1;
            }

            if (isAllGoalMet() && !done) {
              winTimer += d;
              if (winTimer >= 0.7) {
                done = true;
                const stars = lives === 3 && falseTrash <= 1 && overfilled <= 1 ? 3 : lives >= 2 ? 2 : 1;
                ctx.finish(true, {
                  stars,
                  challengeDone: lives === 3 && falseTrash === 0 && overfilled === 0,
                  summary: `Hoàn thành thực đơn đủ 4 nhóm chất và lọc ${trashed} món hỏng!`,
                  skills: {
                    'Phân loại 4 nhóm chất': 1,
                    'An toàn thực phẩm': lives === 3 ? 1 : 0
                  }
                });
              }
            }
          },
          debugState() {
            return {
              levelNum: lv.num,
              levelCode: lv.code,
              lives,
              counts: { ...counts },
              targets: { ...targets },
              trashed,
              trashTarget: cfg.trashTarget,
              falseTrash,
              overfilled,
              done,
              beltItems: beltItems.map((it) => ({
                foodId: it.foodId,
                group: FOOD_BY_ID[it.foodId] ? FOOD_BY_ID[it.foodId].group : '',
                x: round(it.x),
                y: round(it.y)
              }))
            };
          }
        };
      }
    });
  }
})();

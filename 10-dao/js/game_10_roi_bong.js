/* ============================================================================
 * ĐẢO 11 (GAME 10) — SÂN KHẤU RỐI BÓNG
 * Biến đổi vật lý thế giới qua nghĩa từ và chính tả Tiếng Việt (15 màn)
 * Tương thích hoàn toàn với 10-dao/man.html (Canvas 1280x720, clip y: 90..635)
 * ============================================================================ */
(() => {
  'use strict';

  const STAGE_L = 44;
  const STAGE_R = 1236;
  const STAGE_TOP = 90;
  const STAGE_BOT = 635;
  const FLOOR_Y = 515;
  const GROUND_H = 52;
  const DOCK_Y = 567;
  const DOCK_H = 66;

  const RW = 15;
  const RH = 44;
  const MOVE_SPEED = 248;
  const GLIDE_SPEED = 272;
  const GRAVITY = 1400;
  const GLIDE_GRAVITY = 210;
  const JUMP_VY = -595;
  const BOUNCE_HIGH_VY = -875;
  const BOUNCE_MID_VY = -450;

  if (typeof names !== 'undefined' && Array.isArray(names)) {
    names[10] = 'Sân khấu rối bóng';
  }
  if (typeof defaultHints !== 'undefined' && Array.isArray(defaultHints)) {
    defaultHints[10] = 'Chạm thẻ chữ hoặc bấm 1-4 để biến hình • Mũi tên / WASD • Bấm Đi thử';
  }

  // Từ điển vật lý ngữ nghĩa & chính tả cho học sinh tiểu học
  const WORD_DEFS = {
    'đá':     { kind: 'heavy',  sub: 'Nặng, lấp hố cạn',    color: '#94a3b8', accent: '#cbd5e1', lightRadius: 0 },
    'bè':     { kind: 'float',  sub: 'Nổi trên mặt nước',   color: '#f59e0b', accent: '#fde68a', lightRadius: 0 },
    'thuyền': { kind: 'float',  sub: 'Chèo qua suối rộng',  color: '#fb923c', accent: '#fed7aa', lightRadius: 0 },
    'cầu':    { kind: 'bridge', sub: 'Bắc nhịp qua khe',    color: '#38bdf8', accent: '#bae6fd', lightRadius: 0 },
    'câu':    { kind: 'inert',  sub: 'Cần câu, không bắc',  color: '#64748b', accent: '#94a3b8', lightRadius: 0 },
    'bóng':   { kind: 'bounce', sub: 'Nảy vọt qua tường',   color: '#f43f5e', accent: '#fecdd3', lightRadius: 0, bounceVy: BOUNCE_HIGH_VY },
    'bông':   { kind: 'soft',   sub: 'Mềm xốp, không nảy',  color: '#cbd5e1', accent: '#f8fafc', lightRadius: 0 },
    'đèn':    { kind: 'light',  sub: 'Tỏa sáng xua tối',    color: '#facc15', accent: '#fef08a', lightRadius: 270 },
    'dây':    { kind: 'inert',  sub: 'Cuộn dây không sáng', color: '#a16207', accent: '#fde047', lightRadius: 0 },
    'dù':     { kind: 'glide',  sub: 'Mở cánh lướt gió',    color: '#2dd4bf', accent: '#99f6e4', lightRadius: 0 },
    'túi':    { kind: 'inert',  sub: 'Túi vải, không bay',  color: '#78716c', accent: '#d6d3d1', lightRadius: 0 },
    'gỗ':     { kind: 'bridge', sub: 'Ván gỗ cứng bắc cầu', color: '#d97706', accent: '#fde68a', lightRadius: 0 },
    'gối':    { kind: 'soft',   sub: 'Gối êm, nảy nhẹ',     color: '#a855f7', accent: '#e9d5ff', lightRadius: 0, bounceVy: BOUNCE_MID_VY },
    'nến':    { kind: 'light',  sub: 'Ngọn lửa soi hang',   color: '#fbbf24', accent: '#fef9c3', lightRadius: 250 },
    'nền':    { kind: 'heavy',  sub: 'Lát phẳng hố cạn',    color: '#60a5fa', accent: '#dbeafe', lightRadius: 0 },
    'thang':  { kind: 'ladder', sub: 'Leo lên vách cao',    color: '#eab308', accent: '#fef08a', lightRadius: 0 },
    'than':   { kind: 'inert',  sub: 'Cục than nằm im',     color: '#475569', accent: '#94a3b8', lightRadius: 0 },
    'sao':    { kind: 'light',  sub: 'Ngôi sao tỏa sáng',   color: '#fde047', accent: '#fef9c3', lightRadius: 265 },
    'sào':    { kind: 'inert',  sub: 'Cây sào không sáng',  color: '#84cc16', accent: '#d9f99d', lightRadius: 0 },
    'mây':    { kind: 'cloud',  sub: 'Bệ mây bay lơ lửng',  color: '#7dd3fc', accent: '#f0f9ff', lightRadius: 0 },
    'máy':    { kind: 'heavy',  sub: 'Hộp máy rơi nặng',    color: '#64748b', accent: '#cbd5e1', lightRadius: 0 },
    'cánh':   { kind: 'glide',  sub: 'Đôi cánh lướt gió',   color: '#38bdf8', accent: '#e0f2fe', lightRadius: 0 },
    'cành':   { kind: 'inert',  sub: 'Cành khô, không bay', color: '#854d0e', accent: '#fde047', lightRadius: 0 },
    'bánh':   { kind: 'inert',  sub: 'Bánh xe, chìm nước',  color: '#92400e', accent: '#fed7aa', lightRadius: 0 }
  };

  function playTone(freq, dur = 0.14, type = 'sine', vol = 0.11) {
    try {
      if (window.DaoSound && window.DaoSound.getMuted && window.DaoSound.getMuted()) return;
      let ac = window.DaoSound && window.DaoSound.getContext ? window.DaoSound.getContext() : null;
      if (!ac && typeof BaySound !== 'undefined' && BaySound.wakeContext) {
        ac = BaySound.wakeContext(null);
      }
      if (!ac || ac.state !== 'running') return;
      const sfxGainScale = window.DaoSound && window.DaoSound.getSettings ? window.DaoSound.getSettings().sfxVol : 0.65;
      const now = ac.currentTime;
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(Math.max(0.001, vol * sfxGainScale), now);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + dur);
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start(now);
      osc.stop(now + dur + 0.02);
    } catch (_) {}
  }

  function playMorphFx() {
    playTone(523.25, 0.09, 'triangle', 0.12);
    setTimeout(() => playTone(783.99, 0.13, 'sine', 0.11), 55);
  }
  function playJumpFx() { playTone(392, 0.11, 'sine', 0.10); }
  function playBounceFx() {
    playTone(330, 0.08, 'triangle', 0.13);
    setTimeout(() => playTone(659.25, 0.16, 'triangle', 0.12), 45);
  }
  function playHurtFx() {
    playTone(220, 0.14, 'sawtooth', 0.09);
    setTimeout(() => playTone(155, 0.18, 'sawtooth', 0.09), 90);
  }
  function playGlideFx() { playTone(660, 0.18, 'sine', 0.08); }

  function cardLayoutPositions(spots) {
    const n = spots.length;
    return spots.map((s, idx) => ({
      cx: Math.max(120, Math.min(1160, s.cardX != null ? s.cardX : s.x)),
      cy: s.cardY != null ? s.cardY : (n >= 3 && idx % 2 === 1 ? 268 : 196)
    }));
  }

  function makeTestScript(cfg) {
    const actions = [];
    const posList = cardLayoutPositions(cfg.spots);
    cfg.spots.forEach((s, idx) => {
      const targetIdx = cfg.solveIndices[idx];
      const clicks = (targetIdx - (s.init || 0) + s.forms.length) % s.forms.length;
      const pos = posList[idx];
      for (let k = 0; k < clicks; k++) {
        actions.push({ type: 'click', x: pos.cx, y: pos.cy, afterMs: 180 });
      }
    });
    actions.push({ type: 'click', x: 1128, y: 599, afterMs: 220 });
    actions.push({ type: 'waitUntilWin', timeoutMs: 14000 });
    return { actions };
  }

  function buildLevel(spec) {
    return {
      code: spec.code,
      num: spec.num,
      stage: spec.stage,
      isSafeIntro: !!spec.isSafeIntro,
      origin: 'new',
      title: spec.title,
      goal: spec.goal,
      hint: spec.hint,
      skillTag: spec.skillTag,
      skillLabel: spec.skillLabel,
      winRule: 'Đưa Rối Nhỏ chạm tới Ngọn Đèn Bướm trước khi mất hết 3 tim',
      bonusRule: 'Đạt 3 sao khi giữ đủ 3 tim và không bấm nhầm thẻ thừa',
      seed: 2000 + spec.num,
      config: spec.config,
      testScript: makeTestScript(spec.config)
    };
  }

  window.LEVELS_10 = [
    // Chặng 1: Làm quen (Màn 1–3)
    buildLevel({
      code: 'G10_L01', num: 1, stage: 1, isSafeIntro: true,
      title: 'Suối Trăng Đầu Rừng',
      goal: 'Đổi đá thành bè để Rối Nhỏ vượt suối tới Đèn Bướm',
      hint: 'Chạm thẻ chữ [1] hoặc bấm phím 1 đổi đá → bè rồi bấm ▶ Đi thử',
      skillTag: 'G10_S1_FLOAT_STONE',
      skillLabel: 'Phân biệt nghĩa vật nổi (bè) và vật chìm (đá)',
      config: {
        startX: 100, goalX: 1145,
        hazards: [{ type: 'water', x: 470, w: 230 }],
        spots: [{ id: 1, x: 585, cardX: 585, cardY: 204, forms: ['đá', 'bè'], init: 0, hazardIdx: 0 }],
        solveIndices: [1]
      }
    }),
    buildLevel({
      code: 'G10_L02', num: 2, stage: 1,
      title: 'Bức Tường Đêm Hội',
      goal: 'Đổi thanh điệu bông → bóng để bật cao vượt tường gỗ',
      hint: 'Đổi thẻ [1] thành bóng để bật tung qua tường cao • Phím 1 và ▶ Đi thử',
      skillTag: 'G10_S1_TONE_BOUNCE',
      skillLabel: 'Phân biệt thanh ngang/sắc (bông ↔ bóng) tạo lực đàn hồi',
      config: {
        startX: 100, goalX: 1145,
        hazards: [{ type: 'wall', x: 625, w: 54, h: 164 }],
        spots: [{ id: 1, x: 545, cardX: 545, cardY: 204, forms: ['bông', 'bóng'], init: 0, hazardIdx: 0 }],
        solveIndices: [1]
      }
    }),
    buildLevel({
      code: 'G10_L03', num: 3, stage: 1,
      title: 'Hang Dơi Ngủ Say',
      goal: 'Đổi d/đ từ dây → đèn để thắp sáng hang tối',
      hint: 'Đổi thẻ [1] từ dây thành đèn để dơi ngủ yên trong ánh sáng',
      skillTag: 'G10_S1_D_DD_LIGHT',
      skillLabel: 'Phân biệt phụ âm đầu d/đ (dây ↔ đèn) để chiếu sáng hang',
      config: {
        startX: 100, goalX: 1145,
        hazards: [{ type: 'dark', x: 515, w: 255 }],
        spots: [{ id: 1, x: 455, cardX: 455, cardY: 204, forms: ['dây', 'đèn'], init: 0, hazardIdx: 0 }],
        solveIndices: [1]
      }
    }),

    // Chặng 2: Kết hợp & phân biệt thanh/vần (Màn 4–7)
    buildLevel({
      code: 'G10_L04', num: 4, stage: 2,
      title: 'Khe Gió Hú',
      goal: 'Đổi túi thành dù để lướt êm qua khe gió sâu',
      hint: 'Đổi thẻ [1] thành dù để mở cánh lướt gió qua hẻm vực rộng',
      skillTag: 'G10_S2_GLIDE_UMBRELLA',
      skillLabel: 'Nhận biết nghĩa từ dù (bung cánh lướt gió) thay túi nặng',
      config: {
        startX: 100, goalX: 1145,
        hazards: [{ type: 'wind', x: 455, w: 285 }],
        spots: [{ id: 1, x: 410, cardX: 465, cardY: 204, forms: ['túi', 'dù'], init: 0, hazardIdx: 0 }],
        solveIndices: [1]
      }
    }),
    buildLevel({
      code: 'G10_L05', num: 5, stage: 2,
      title: 'Hố Cạn Và Bờ Suối',
      goal: 'Lấp hố cạn bằng đá rồi bắc cầu qua suối sâu',
      hint: 'Hố cạn cần đá lấp • Suối sâu cần cầu (khác câu!) • Bấm 1, 2 để đổi',
      skillTag: 'G10_S2_PIT_BRIDGE',
      skillLabel: 'Phân biệt thanh hỏi/huyền (câu ↔ cầu) và vật nặng lấp hố',
      config: {
        startX: 95, goalX: 1155,
        hazards: [
          { type: 'pit', x: 325, w: 150 },
          { type: 'water', x: 685, w: 215 }
        ],
        spots: [
          { id: 1, x: 400, cardX: 390, cardY: 200, forms: ['gối', 'đá'], init: 0, hazardIdx: 0 },
          { id: 2, x: 792, cardX: 792, cardY: 200, forms: ['câu', 'cầu'], init: 0, hazardIdx: 1 }
        ],
        solveIndices: [1, 1]
      }
    }),
    buildLevel({
      code: 'G10_L06', num: 6, stage: 2,
      title: 'Ngọn Nến Trên Nền Đá',
      goal: 'Phân biệt sắc/huyền: lát nền lấp hố, thắp nến soi hang',
      hint: 'Cùng cặp nến / nền: hố cạn chọn nền, hang tối chọn nến!',
      skillTag: 'G10_S2_NEN_TONE',
      skillLabel: 'Phân biệt chính tả thanh sắc/huyền (nến ↔ nền) theo ngữ cảnh',
      config: {
        startX: 95, goalX: 1155,
        hazards: [
          { type: 'pit', x: 310, w: 155 },
          { type: 'dark', x: 690, w: 235 }
        ],
        spots: [
          { id: 1, x: 388, cardX: 388, cardY: 200, forms: ['nến', 'nền'], init: 0, hazardIdx: 0 },
          { id: 2, x: 635, cardX: 660, cardY: 200, forms: ['nền', 'nến'], init: 0, hazardIdx: 1 }
        ],
        solveIndices: [1, 1]
      }
    }),
    buildLevel({
      code: 'G10_L07', num: 7, stage: 2,
      title: 'Vách Đá Và Tán Sao',
      goal: 'Dựng thang leo vách đá rồi thắp sao xua tối hang',
      hint: 'Đổi than → thang để leo vách • Đổi sào → sao để soi sáng hang',
      skillTag: 'G10_S2_AN_ANG_AO',
      skillLabel: 'Phân biệt vần an/ang (than ↔ thang) và thanh sao ↔ sào',
      config: {
        startX: 95, goalX: 1155,
        hazards: [
          { type: 'wall', x: 415, w: 58, h: 158 },
          { type: 'dark', x: 710, w: 235 }
        ],
        spots: [
          { id: 1, x: 378, cardX: 378, cardY: 200, forms: ['than', 'thang'], init: 0, hazardIdx: 0 },
          { id: 2, x: 660, cardX: 675, cardY: 200, forms: ['sào', 'sao'], init: 0, hazardIdx: 1 }
        ],
        solveIndices: [1, 1]
      }
    }),

    // Chặng 3: Lập kế hoạch phối hợp (Màn 8–11)
    buildLevel({
      code: 'G10_L08', num: 8, stage: 3,
      title: 'Nhịp Cầu Qua Bụi Gai',
      goal: 'Bắc cầu vọt qua bụi gai và dùng bóng bật tường cao',
      hint: 'Bụi gai chọn cầu (không đá hay câu) • Tường cao chọn bóng (không gối)',
      skillTag: 'G10_S3_THORN_WALL',
      skillLabel: 'Chọn đúng công cụ trong 3 lựa chọn (cầu, bóng)',
      config: {
        startX: 95, goalX: 1155,
        hazards: [
          { type: 'thorn', x: 320, w: 165 },
          { type: 'wall', x: 770, w: 54, h: 168 }
        ],
        spots: [
          { id: 1, x: 402, cardX: 402, cardY: 200, forms: ['câu', 'đá', 'cầu'], init: 0, hazardIdx: 0 },
          { id: 2, x: 690, cardX: 690, cardY: 200, forms: ['bông', 'gối', 'bóng'], init: 0, hazardIdx: 1 }
        ],
        solveIndices: [2, 2]
      }
    }),
    buildLevel({
      code: 'G10_L09', num: 9, stage: 3,
      title: 'Đám Mây Trên Đỉnh Gió',
      goal: 'Tạo bệ mây nhảy qua tường rồi giương cánh lướt khe gió',
      hint: 'Đổi máy → mây làm bệ nhảy qua tường • Đổi cành → cánh lướt gió',
      skillTag: 'G10_S3_CLOUD_WING',
      skillLabel: 'Phân biệt vần ay/ây (máy ↔ mây) và anh/ánh (cành ↔ cánh)',
      config: {
        startX: 95, goalX: 1155,
        hazards: [
          { type: 'wall', x: 430, w: 56, h: 162 },
          { type: 'wind', x: 685, w: 270 }
        ],
        spots: [
          { id: 1, x: 345, cardX: 345, cardY: 200, forms: ['máy', 'mây'], init: 0, hazardIdx: 0 },
          { id: 2, x: 642, cardX: 675, cardY: 200, forms: ['cành', 'cánh'], init: 0, hazardIdx: 1 }
        ],
        solveIndices: [1, 1]
      }
    }),
    buildLevel({
      code: 'G10_L10', num: 10, stage: 3,
      title: 'Con Thuyền Vượt Bóng Đêm',
      goal: 'Chèo thuyền qua suối, thắp đèn soi hang, nảy bóng vượt tường',
      hint: 'Mở đủ 3 thẻ theo thứ tự: thuyền → đèn → bóng',
      skillTag: 'G10_S3_TRIPLE_CHAIN',
      skillLabel: 'Phối hợp liên hoàn 3 phép biến đổi từ vựng trên sân khấu',
      config: {
        startX: 85, goalX: 1165,
        hazards: [
          { type: 'water', x: 245, w: 195 },
          { type: 'dark', x: 560, w: 210 },
          { type: 'wall', x: 950, w: 52, h: 164 }
        ],
        spots: [
          { id: 1, x: 342, cardX: 330, cardY: 192, forms: ['bánh', 'thuyền'], init: 0, hazardIdx: 0 },
          { id: 2, x: 515, cardX: 560, cardY: 266, forms: ['dây', 'đèn'], init: 0, hazardIdx: 1 },
          { id: 3, x: 876, cardX: 876, cardY: 192, forms: ['bông', 'bóng'], init: 0, hazardIdx: 2 }
        ],
        solveIndices: [1, 1, 1]
      }
    }),
    buildLevel({
      code: 'G10_L11', num: 11, stage: 3,
      title: 'Gỗ Cứng Hay Gối Mềm',
      goal: 'Phân biệt gối/gỗ qua bụi gai, thả bè qua suối, mở dù lướt gió',
      hint: 'Bụi gai cần ván gỗ cứng (không gối!) • Suối cần bè • Gió cần dù',
      skillTag: 'G10_S3_GO_GOI_CHAIN',
      skillLabel: 'Phân biệt vần ô/ôi (gỗ ↔ gối) kết hợp bè và dù',
      config: {
        startX: 85, goalX: 1165,
        hazards: [
          { type: 'thorn', x: 230, w: 155 },
          { type: 'water', x: 500, w: 190 },
          { type: 'wind', x: 820, w: 255 }
        ],
        spots: [
          { id: 1, x: 308, cardX: 308, cardY: 192, forms: ['gối', 'gỗ'], init: 0, hazardIdx: 0 },
          { id: 2, x: 595, cardX: 595, cardY: 266, forms: ['đá', 'bè'], init: 0, hazardIdx: 1 },
          { id: 3, x: 782, cardX: 840, cardY: 192, forms: ['túi', 'dù'], init: 0, hazardIdx: 2 }
        ],
        solveIndices: [1, 1, 1]
      }
    }),

    // Chặng 4: Thành thạo sân khấu lớn (Màn 12–15)
    buildLevel({
      code: 'G10_L12', num: 12, stage: 4,
      title: 'Ba Phép Biến Hình',
      goal: 'Chọn đúng cầu, thang, sao giữa 3 thẻ từ gần âm mỗi chặng',
      hint: 'Bấm 1, 2, 3 chọn đúng bộ: cầu • thang • sao rồi bấm ▶ Đi thử',
      skillTag: 'G10_S4_MULTI_CHOICE_1',
      skillLabel: 'Tổng hợp phân biệt chính tả 3 lựa chọn mỗi vị trí',
      config: {
        startX: 85, goalX: 1165,
        hazards: [
          { type: 'water', x: 235, w: 190 },
          { type: 'wall', x: 585, w: 54, h: 164 },
          { type: 'dark', x: 795, w: 220 }
        ],
        spots: [
          { id: 1, x: 330, cardX: 330, cardY: 192, forms: ['câu', 'đá', 'cầu'], init: 0, hazardIdx: 0 },
          { id: 2, x: 548, cardX: 555, cardY: 266, forms: ['than', 'dây', 'thang'], init: 0, hazardIdx: 1 },
          { id: 3, x: 750, cardX: 810, cardY: 192, forms: ['sào', 'nền', 'sao'], init: 0, hazardIdx: 2 }
        ],
        solveIndices: [2, 2, 2]
      }
    }),
    buildLevel({
      code: 'G10_L13', num: 13, stage: 4,
      title: 'Thung Lũng Gió Đêm',
      goal: 'Lấp hố bằng đá, bung cánh vượt gió, thắp nến soi hang',
      hint: 'Hố cần đá • Khe gió cần cánh • Hang tối cần nến',
      skillTag: 'G10_S4_MULTI_CHOICE_2',
      skillLabel: 'Đọc nhanh ngữ nghĩa & vần chính xác qua 3 chướng ngại',
      config: {
        startX: 85, goalX: 1165,
        hazards: [
          { type: 'pit', x: 225, w: 145 },
          { type: 'wind', x: 475, w: 265 },
          { type: 'dark', x: 845, w: 215 }
        ],
        spots: [
          { id: 1, x: 298, cardX: 298, cardY: 192, forms: ['bông', 'dù', 'đá'], init: 0, hazardIdx: 0 },
          { id: 2, x: 438, cardX: 520, cardY: 266, forms: ['cành', 'túi', 'cánh'], init: 0, hazardIdx: 1 },
          { id: 3, x: 798, cardX: 855, cardY: 192, forms: ['nền', 'dây', 'nến'], init: 0, hazardIdx: 2 }
        ],
        solveIndices: [2, 2, 2]
      }
    }),
    buildLevel({
      code: 'G10_L14', num: 14, stage: 4,
      title: 'Lâu Đài Rối Bóng',
      goal: 'Vượt hai bức tường cao bằng mây và bóng xen kẽ suối sâu',
      hint: 'Tường 1 chọn mây • Suối giữa chọn thuyền • Tường 2 chọn bóng',
      skillTag: 'G10_S4_DOUBLE_WALL',
      skillLabel: 'Lập kế hoạch đường đi nhiều tầng kết hợp mây, thuyền, bóng',
      config: {
        startX: 85, goalX: 1165,
        hazards: [
          { type: 'wall', x: 335, w: 54, h: 160 },
          { type: 'water', x: 510, w: 185 },
          { type: 'wall', x: 920, w: 54, h: 170 }
        ],
        spots: [
          { id: 1, x: 250, cardX: 270, cardY: 192, forms: ['máy', 'gối', 'mây'], init: 0, hazardIdx: 0 },
          { id: 2, x: 602, cardX: 602, cardY: 266, forms: ['bánh', 'đá', 'thuyền'], init: 0, hazardIdx: 1 },
          { id: 3, x: 845, cardX: 875, cardY: 192, forms: ['bông', 'nền', 'bóng'], init: 0, hazardIdx: 2 }
        ],
        solveIndices: [2, 2, 2]
      }
    }),
    buildLevel({
      code: 'G10_L15', num: 15, stage: 4,
      title: 'Đêm Hội Đèn Bướm',
      goal: 'Vượt trọn 4 thử thách: suối, tường, hang dơi và khe gió cuối cùng',
      hint: 'Mở đúng 4 thẻ [1]..[4]: bè • bóng • đèn • dù rồi bấm ▶ Đi thử!',
      skillTag: 'G10_S4_GRAND_FINALE',
      skillLabel: 'Tổng hợp thành thạo nghĩa từ, thanh điệu và chính tả qua 4 chướng ngại',
      config: {
        startX: 75, goalX: 1175,
        hazards: [
          { type: 'water', x: 185, w: 165 },
          { type: 'wall', x: 485, w: 48, h: 165 },
          { type: 'dark', x: 615, w: 185 },
          { type: 'wind', x: 875, w: 235 }
        ],
        spots: [
          { id: 1, x: 268, cardX: 245, cardY: 190, forms: ['đá', 'câu', 'bè'], init: 0, hazardIdx: 0 },
          { id: 2, x: 422, cardX: 465, cardY: 264, forms: ['bông', 'gối', 'bóng'], init: 0, hazardIdx: 1 },
          { id: 3, x: 580, cardX: 690, cardY: 190, forms: ['dây', 'nền', 'đèn'], init: 0, hazardIdx: 2 },
          { id: 4, x: 845, cardX: 960, cardY: 264, forms: ['túi', 'than', 'dù'], init: 0, hazardIdx: 3 }
        ],
        solveIndices: [2, 2, 2, 2]
      }
    })
  ];

  // Hàm tính hình học thế giới động dựa trên các thẻ chữ hiện tại
  function buildWorldState(hazards, spots) {
    const bridges = [];
    const solids = []; // tường & đá lấp hố
    const platforms = []; // bệ đứng 1 chiều (mây, đỉnh cầu vòm)
    const bounces = [];
    const ladders = [];
    const glides = [];
    const lights = [];

    // Phân tích từng thẻ chữ đang chọn
    spots.forEach((s, idx) => {
      const word = s.forms[s.cur];
      const def = WORD_DEFS[word] || { kind: 'inert', lightRadius: 0 };
      const hz = hazards[s.hazardIdx];
      s.activeWord = word;
      s.def = def;

      if (def.lightRadius > 0) {
        lights.push({ x: s.x, y: FLOOR_Y - 46, r: def.lightRadius, word });
      }

      if (def.kind === 'float' && hz && hz.type === 'water') {
        bridges.push({ x: hz.x - 4, y: FLOOR_Y, w: hz.w + 8, kind: word, spotIdx: idx });
      } else if (def.kind === 'bridge') {
        if (hz && hz.type === 'thorn') {
          // Cầu vòm bắc cao qua bụi gai kèm 2 dốc lên xuống 2 đầu
          const elev = FLOOR_Y - 40;
          platforms.push({
            x: hz.x - 22, y: elev, w: hz.w + 44, kind: word, spotIdx: idx,
            rampL: 28, rampR: 28, baseY: FLOOR_Y
          });
        } else if (hz && (hz.type === 'water' || hz.type === 'pit')) {
          bridges.push({ x: hz.x - 6, y: FLOOR_Y, w: hz.w + 12, kind: word, spotIdx: idx });
        } else {
          bridges.push({ x: s.x - 56, y: FLOOR_Y, w: 112, kind: word, spotIdx: idx });
        }
      } else if (def.kind === 'heavy' && hz && hz.type === 'pit') {
        if (word === 'đá' || word === 'nền') {
          bridges.push({ x: hz.x - 2, y: FLOOR_Y, w: hz.w + 4, kind: word, spotIdx: idx });
        }
      } else if (def.kind === 'bounce' || (def.kind === 'soft' && def.bounceVy)) {
        bounces.push({
          x: s.x, y: FLOOR_Y - 18, r: 24,
          vy: def.bounceVy, word, spotIdx: idx
        });
      } else if (def.kind === 'ladder' && hz && hz.type === 'wall') {
        ladders.push({
          x: hz.x - 20, y: FLOOR_Y - hz.h - 4, w: 46, h: hz.h + 4,
          topY: FLOOR_Y - hz.h, wallRight: hz.x + hz.w, spotIdx: idx
        });
      } else if (def.kind === 'cloud') {
        platforms.push({
          x: s.x - 54, y: FLOOR_Y - 98, w: 108, kind: 'mây', spotIdx: idx,
          rampL: 0, rampR: 0, baseY: FLOOR_Y - 98
        });
      } else if (def.kind === 'glide' && hz && hz.type === 'wind') {
        glides.push({
          x: s.x - 28, endX: hz.x + hz.w + 18, hzX: hz.x, hzW: hz.w,
          word, spotIdx: idx
        });
      }
    });

    // Tường chắn vật lý
    hazards.forEach((h, hi) => {
      if (h.type === 'wall') {
        solids.push({ x: h.x, y: FLOOR_Y - h.h, w: h.w, h: h.h, hazardIdx: hi });
      }
    });

    // Đánh dấu hang tối nào được chiếu sáng
    const litMap = hazards.map((h) => {
      if (h.type !== 'dark') return true;
      const cx = h.x + h.w * 0.5;
      return lights.some((lt) => Math.abs(lt.x - cx) <= lt.r + 30 && Math.abs(lt.x - h.x) <= lt.r);
    });

    return { bridges, solids, platforms, bounces, ladders, glides, lights, litMap };
  }

  // Kiểm tra mặt sàn tại tọa độ x (trả về y sàn cao nhất tại x hoặc null nếu là khe hở)
  function getFloorAt(x, hazards, world) {
    // Kiểm tra cầu / bè / nền lấp hố trước
    for (let i = 0; i < world.bridges.length; i++) {
      const b = world.bridges[i];
      if (x >= b.x && x <= b.x + b.w) return b.y;
    }
    // Kiểm tra xem x có nằm trong hố/suối/khe gió hở không
    for (let i = 0; i < hazards.length; i++) {
      const h = hazards[i];
      if (h.type === 'water' || h.type === 'pit' || h.type === 'wind') {
        if (x > h.x + 6 && x < h.x + h.w - 6) return null;
      }
    }
    if (x < STAGE_L || x > STAGE_R) return null;
    return FLOOR_Y;
  }

  // Bề mặt platform 1 chiều (mây / cầu vòm có ramp) tại x
  function getPlatformYAt(x, platform) {
    if (x < platform.x || x > platform.x + platform.w) return null;
    if (platform.rampL > 0 && x < platform.x + platform.rampL) {
      const ratio = (x - platform.x) / platform.rampL;
      return platform.baseY + (platform.y - platform.baseY) * ratio;
    }
    if (platform.rampR > 0 && x > platform.x + platform.w - platform.rampR) {
      const ratio = (platform.x + platform.w - x) / platform.rampR;
      return platform.baseY + (platform.y - platform.baseY) * ratio;
    }
    return platform.y;
  }

  registerGame(10, {
    slug: 'g10_san_khau_roi_bong',
    name: 'Sân khấu rối bóng',
    skillGroup: 'Biến đổi vật lý thế giới qua nghĩa từ và chính tả',
    levels: window.LEVELS_10 || [],
    create(levelIdx, ctx) {
      const lv = ctx.level;
      const cfg = lv.config || {};
      const hazards = (cfg.hazards || []).map((h, i) => ({ ...h, idx: i }));
      const rawSpots = cfg.spots || [];
      const cardPos = cardLayoutPositions(rawSpots);
      const spots = rawSpots.map((s, i) => ({
        id: s.id != null ? s.id : i + 1,
        x: s.x,
        y: s.y != null ? s.y : FLOOR_Y,
        cardX: cardPos[i].cx,
        cardY: cardPos[i].cy,
        forms: s.forms.slice(),
        cur: s.init || 0,
        hazardIdx: s.hazardIdx != null ? s.hazardIdx : i,
        morphAnim: 0,
        bounceSquash: 0
      }));
      const solveIndices = cfg.solveIndices || spots.map((s) => s.forms.length - 1);

      const startX = cfg.startX != null ? cfg.startX : 95;
      const goalX = cfg.goalX != null ? cfg.goalX : 1155;
      const goalY = FLOOR_Y;

      let lives = 3;
      let px = startX;
      let py = FLOOR_Y;
      let vx = 0;
      let vy = 0;
      let facing = 1;
      let onGround = true;
      let onLadder = false;
      let glideType = null; // null | 'dù' | 'cánh'
      let coyoteT = 0;
      let jumpBufT = 0;
      let invulnT = 0;
      let safeX = startX;
      let safeY = FLOOR_Y;
      let autoRun = false;
      let focusSpot = 0;
      let touchHold = null; // 'left' | 'right' | null
      let done = false;
      let t = 0;
      let morphCount = 0;
      let mistakes = 0;
      let simAcc = 0;

      const particles = [];
      const popNotes = [];
      let bgCanvas = null;

      function spawnBurst(x, y, col, count = 14) {
        for (let i = 0; i < count; i++) {
          const ang = (i / count) * PI * 2 + (i % 2) * 0.2;
          const spd = 70 + (i % 4) * 45;
          particles.push({
            x, y,
            vx: cos(ang) * spd,
            vy: sin(ang) * spd - 50,
            life: 0.45 + (i % 3) * 0.14,
            maxLife: 0.65,
            size: 3 + (i % 3) * 1.4,
            col: col || gold
          });
        }
      }

      function addNote(msg, x, y, col = gold) {
        popNotes.push({ msg, x: max(180, min(1100, x)), y, life: 1.55, col });
        if (popNotes.length > 4) popNotes.shift();
      }

      function updateHudLabel() {
        const solved = spots.filter((s, i) => s.cur === solveIndices[i]).length;
        const hStr = '♥'.repeat(max(0, lives)) + '♡'.repeat(max(0, 3 - lives));
        ctx.setLabel(hStr + '  •  Thẻ ' + solved + '/' + spots.length);
      }
      updateHudLabel();

      function cycleSpot(idx) {
        if (done || idx < 0 || idx >= spots.length) return;
        const s = spots[idx];
        s.cur = (s.cur + 1) % s.forms.length;
        s.morphAnim = 1;
        morphCount++;
        focusSpot = idx;
        const word = s.forms[s.cur];
        const def = WORD_DEFS[word] || { sub: '', color: gold };
        playMorphFx();
        spawnBurst(s.x, FLOOR_Y - 26, def.color, 16);
        spawnBurst(s.cardX, s.cardY, def.accent || gold, 10);
        addNote('[' + (idx + 1) + '] ' + word + ' — ' + def.sub, s.cardX, s.cardY + 52, def.accent || gold);
        updateHudLabel();
      }

      function triggerHurt(reasonMsg) {
        if (done || invulnT > 0) return;
        lives--;
        mistakes++;
        autoRun = false;
        touchHold = null;
        playHurtFx();
        spawnBurst(px, py - 20, '#fb7185', 16);
        updateHudLabel();
        if (lives <= 0) {
          done = true;
          ctx.finish(false, {
            summary: reasonMsg || 'Rối Nhỏ hết tim rồi! Hãy đổi thẻ chữ rồi thử lại nhé.'
          });
          return;
        }
        px = safeX;
        py = safeY;
        vx = 0;
        vy = 0;
        glideType = null;
        onLadder = false;
        onGround = true;
        invulnT = 0.85;
        addNote(reasonMsg + ' (Còn ' + lives + ' tim)', max(220, min(1060, px + 80)), 162, '#fda4af');
      }

      function triggerJump() {
        jumpBufT = 0.14;
      }

      function isSpotSafeSpot(x, hazards, world) {
        const fy = getFloorAt(x, hazards, world);
        if (fy !== FLOOR_Y) return false;
        for (let i = 0; i < hazards.length; i++) {
          const h = hazards[i];
          if (h.type === 'water' || h.type === 'pit' || h.type === 'wind' || h.type === 'thorn') {
            if (x > h.x - 24 && x < h.x + h.w + 24) return false;
          }
          if (h.type === 'dark' && x > h.x - 16 && x < h.x + h.w + 16) return false;
          if (h.type === 'wall' && x > h.x - 18 && x < h.x + h.w + 18) return false;
        }
        return true;
      }

      function shouldAutoJump(world) {
        if (!onGround && coyoteT <= 0) return false;
        // 1. Gần bệ mây trước tường
        for (let i = 0; i < world.platforms.length; i++) {
          const p = world.platforms[i];
          if (p.kind === 'mây') {
            // Nhảy từ đất lên mây
            if (py > p.y + 20 && px >= p.x - 62 && px <= p.x - 12) return true;
            // Đang đứng trên mây, tới mép phải để nhảy qua tường
            if (abs(py - p.y) < 10 && px >= p.x + p.w - 36 && px <= p.x + p.w + 6) return true;
          }
        }
        // 2. Mép khe gió khi đã có dù/cánh
        for (let i = 0; i < world.glides.length; i++) {
          const g = world.glides[i];
          if (px >= g.hzX - 24 && px <= g.hzX + 10) return true;
        }
        // 3. Trước mặt có tường cao vừa tầm nhảy thường (<= 112px)
        for (let i = 0; i < world.solids.length; i++) {
          const s = world.solids[i];
          if (px < s.x && s.x - px <= 52 && py - s.y <= 114 && py - s.y > 16) return true;
        }
        return false;
      }

      function stepPhysics(dt) {
        if (done) return;
        const world = buildWorldState(hazards, spots);

        if (invulnT > 0) invulnT = max(0, invulnT - dt);
        if (coyoteT > 0) coyoteT = max(0, coyoteT - dt);
        if (jumpBufT > 0) jumpBufT = max(0, jumpBufT - dt);

        for (let i = 0; i < spots.length; i++) {
          if (spots[i].morphAnim > 0) spots[i].morphAnim = max(0, spots[i].morphAnim - dt * 2.8);
          if (spots[i].bounceSquash > 0) spots[i].bounceSquash = max(0, spots[i].bounceSquash - dt * 4);
        }

        // Nhả giữ cảm ứng nếu pointer đã release ở man.html
        if (touchHold && typeof held !== 'undefined' && !held) {
          touchHold = null;
        }

        let moveDir = 0;
        const keyLeft = keys.arrowleft || keys.a || touchHold === 'left';
        const keyRight = keys.arrowright || keys.d || touchHold === 'right';
        if (keyLeft) moveDir -= 1;
        if (keyRight) moveDir += 1;
        if (moveDir !== 0) autoRun = false; // Tay chạm điều khiển -> ưu tiên tay

        if (autoRun) moveDir = 1;
        if (moveDir !== 0) facing = moveDir;

        // Kiểm tra thang leo
        let activeLadder = null;
        for (let i = 0; i < world.ladders.length; i++) {
          const ld = world.ladders[i];
          if (px >= ld.x - 10 && px <= ld.x + ld.w + 10 && py >= ld.topY - 6 && py <= FLOOR_Y + 6) {
            activeLadder = ld;
            break;
          }
        }

        if (activeLadder && (keys.arrowup || keys.w || autoRun || moveDir > 0) && py > activeLadder.topY) {
          onLadder = true;
          glideType = null;
          vy = -225;
          vx = moveDir * 90;
        } else {
          onLadder = false;
        }

        if (!onLadder) {
          // Kiểm tra vùng gió & lướt dù/cánh
          let activeGlide = null;
          for (let i = 0; i < world.glides.length; i++) {
            const g = world.glides[i];
            if (px >= g.x && px <= g.endX) {
              activeGlide = g;
              break;
            }
          }

          if (autoRun && shouldAutoJump(world)) {
            jumpBufT = 0.12;
          }

          if (jumpBufT > 0 && (onGround || coyoteT > 0)) {
            vy = JUMP_VY;
            onGround = false;
            coyoteT = 0;
            jumpBufT = 0;
            playJumpFx();
          }

          if (activeGlide && !onGround && vy >= -40 && px >= activeGlide.hzX - 14 && px <= activeGlide.hzX + activeGlide.hzW + 14) {
            if (!glideType) playGlideFx();
            glideType = activeGlide.word;
          } else if (onGround || !activeGlide || px < activeGlide.hzX - 14 || px > activeGlide.hzX + activeGlide.hzW + 14) {
            glideType = null;
          }

          // Vận tốc ngang (có gió cản nếu ở vùng wind mà chưa mở dù/cánh)
          let windPushX = 0;
          for (let i = 0; i < hazards.length; i++) {
            const h = hazards[i];
            if (h.type === 'wind' && px >= h.x && px <= h.x + h.w && !glideType) {
              windPushX = -85;
            }
          }

          const targetVx = moveDir * (glideType ? GLIDE_SPEED : MOVE_SPEED) + windPushX;
          vx = targetVx;

          // Trọng lực & lực nâng gió giữ độ cao vừa phải qua khe gió
          if (glideType) {
            if (py > FLOOR_Y - 38) {
              vy = max(-110, vy - 520 * dt);
            } else {
              vy += GLIDE_GRAVITY * dt;
              if (vy > 48) vy = 48;
            }
          } else {
            vy += GRAVITY * dt;
            if (vy > 920) vy = 920;
          }
        }

        // Di chuyển theo trục X + xử lý tường
        const prevX = px;
        px += vx * dt;
        px = max(STAGE_L + RW, min(STAGE_R - RW, px));

        for (let i = 0; i < world.solids.length; i++) {
          const s = world.solids[i];
          const inY = py > s.y + 4 && py - RH < s.y + s.h;
          if (inY && px + RW > s.x && px - RW < s.x + s.w) {
            if (prevX <= s.x) px = s.x - RW;
            else if (prevX >= s.x + s.w) px = s.x + s.w + RW;
            else if (vx > 0) px = s.x - RW;
            else px = s.x + s.w + RW;
          }
        }

        // Di chuyển theo trục Y + xử lý va chạm đứng
        const prevY = py;
        py += vy * dt;
        onGround = false;

        // 1. Mặt tường / đỉnh tường
        for (let i = 0; i < world.solids.length; i++) {
          const s = world.solids[i];
          if (px + RW - 2 > s.x && px - RW + 2 < s.x + s.w) {
            if (vy >= 0 && prevY <= s.y + 10 && py >= s.y) {
              py = s.y;
              vy = 0;
              onGround = true;
            }
          }
        }

        // 2. Bệ 1 chiều (mây / cầu vòm trên bụi gai)
        for (let i = 0; i < world.platforms.length; i++) {
          const p = world.platforms[i];
          const pY = getPlatformYAt(px, p);
          if (pY != null) {
            const prevPY = getPlatformYAt(prevX, p);
            const refY = prevPY != null ? prevPY : pY;
            if (vy >= 0 && prevY <= refY + 14 && py >= pY - 2) {
              py = pY;
              vy = 0;
              onGround = true;
            }
          }
        }

        // 3. Mặt sàn / cầu / bè
        const floorAtX = getFloorAt(px, hazards, world);
        if (floorAtX != null && vy >= 0 && prevY <= floorAtX + 14 && py >= floorAtX) {
          py = floorAtX;
          vy = 0;
          onGround = true;
        }

        if (onGround) {
          coyoteT = 0.1;
          if (isSpotSafeSpot(px, hazards, world)) {
            safeX = px;
            safeY = py;
          }
        }

        // 4. Bật nảy trên bóng hoặc gối
        for (let i = 0; i < world.bounces.length; i++) {
          const b = world.bounces[i];
          if (abs(px - b.x) <= b.r + 12 && py >= b.y - 12 && py <= FLOOR_Y + 6 && vy >= -140) {
            vy = b.vy;
            py = b.y - 4;
            onGround = false;
            coyoteT = 0;
            spots[b.spotIdx].bounceSquash = 1;
            playBounceFx();
            spawnBurst(b.x, b.y, b.word === 'bóng' ? '#fda4af' : '#d8b4fe', 10);
          }
        }

        // 5. Kiểm tra bẫy (nước sâu, hố cạn, khe gió, bụi gai, hang tối)
        for (let i = 0; i < hazards.length; i++) {
          const h = hazards[i];
          if (h.type === 'water' || h.type === 'pit' || h.type === 'wind') {
            if (px > h.x + 8 && px < h.x + h.w - 8 && py > FLOOR_Y + 34) {
              const msg = h.type === 'water'
                ? 'Suối sâu quá! Đổi sang Bè / Cầu / Thuyền nhé'
                : h.type === 'pit'
                  ? 'Hố sâu rồi! Dùng Đá / Nền lấp hố nhé'
                  : 'Khe gió rộng quá! Cần Dù hoặc Cánh để lướt';
              triggerHurt(msg);
              return;
            }
          } else if (h.type === 'thorn') {
            if (px + RW - 5 > h.x + 10 && px - RW + 5 < h.x + h.w - 10 && py > FLOOR_Y - 24 && py < FLOOR_Y + 12) {
              triggerHurt('Vướng bụi gai! Hãy bắc Cầu hoặc ván Gỗ phía trên');
              return;
            }
          } else if (h.type === 'dark' && !world.litMap[i]) {
            if (px > h.x + 22 && px < h.x + h.w - 18 && py > FLOOR_Y - 120) {
              triggerHurt('Hang tối có dơi! Thắp Đèn / Nến / Sao trước khi vào');
              return;
            }
          }
        }

        // Rơi khỏi mép dưới sân khấu
        if (py > STAGE_BOT + 30) {
          triggerHurt('Hụt chân rồi! Đổi thẻ mở đường nhé');
          return;
        }

        // 6. Kiểm tra chạm đích Ngọn Đèn Bướm (tính cả quầng sáng phía trên khi bay dù/nhảy)
        if (abs(px - goalX) <= 38 && py >= goalY - 125 && py <= goalY + 20) {
          done = true;
          autoRun = false;
          spawnBurst(goalX, goalY - 36, gold, 26);
          const stars = lives === 3 ? (mistakes === 0 ? 3 : 2) : (lives === 2 ? 2 : 1);
          ctx.finish(true, {
            stars,
            challengeDone: lives === 3 && mistakes === 0,
            summary: 'Rối Nhỏ đã mang ánh sáng về Ngọn Đèn Bướm!',
            skills: {
              'Biến đổi nghĩa từ & chính tả': spots.length,
              'Vượt chướng ngại an toàn': { mode: 'max', val: lives }
            }
          });
        }
      }

      // ----------------- VẼ ĐỒ HỌA 2.5D -----------------
      function ensureBgCanvas() {
        if (bgCanvas) return bgCanvas;
        const off = document.createElement('canvas');
        off.width = 1280;
        off.height = 545;
        const g = off.getContext('2d');

        // Bầu trời đêm rừng sâu
        const sky = g.createLinearGradient(0, 0, 0, 545);
        sky.addColorStop(0, '#07122b');
        sky.addColorStop(0.55, '#122b56');
        sky.addColorStop(1, '#1d4875');
        g.fillStyle = sky;
        g.fillRect(0, 0, 1280, 545);

        // Mặt trăng tròn dịu + hào quang
        const moonG = g.createRadialGradient(1040, 96, 12, 1040, 96, 130);
        moonG.addColorStop(0, 'rgba(255, 245, 190, 0.95)');
        moonG.addColorStop(0.28, 'rgba(255, 232, 150, 0.32)');
        moonG.addColorStop(1, 'rgba(255, 232, 150, 0)');
        g.fillStyle = moonG;
        g.beginPath(); g.arc(1040, 96, 130, 0, PI * 2); g.fill();
        g.fillStyle = '#fef3c7';
        g.beginPath(); g.arc(1040, 96, 36, 0, PI * 2); g.fill();
        g.fillStyle = '#fde68a88';
        g.beginPath(); g.arc(1028, 88, 9, 0, PI * 2); g.fill();
        g.beginPath(); g.arc(1054, 106, 6, 0, PI * 2); g.fill();

        // Lớp đồi rừng xa (2.5D)
        g.fillStyle = '#0c1e3e';
        g.beginPath();
        g.moveTo(0, 440);
        for (let x = 0; x <= 1280; x += 40) {
          const h = 365 + sin(x * 0.008) * 28 + cos(x * 0.022) * 14;
          g.lineTo(x, h);
        }
        g.lineTo(1280, 545); g.lineTo(0, 545); g.closePath(); g.fill();

        // Rặng thông bóng mờ lớp gần
        g.fillStyle = '#091731';
        for (let i = 0; i < 24; i++) {
          const tx = 35 + i * 54;
          const th = 70 + ((i * 37) % 55);
          const ty = 435;
          g.beginPath();
          g.moveTo(tx, ty - th);
          g.lineTo(tx - 24, ty);
          g.lineTo(tx + 24, ty);
          g.closePath();
          g.fill();
        }

        // Ánh đèn sân khấu rọi chéo dịu từ trên
        for (let i = 0; i < 3; i++) {
          const sx = 320 + i * 320;
          const beam = g.createLinearGradient(sx, 0, sx, 430);
          beam.addColorStop(0, 'rgba(255, 226, 130, 0.11)');
          beam.addColorStop(1, 'rgba(255, 226, 130, 0)');
          g.fillStyle = beam;
          g.beginPath();
          g.moveTo(sx - 35, 0); g.lineTo(sx + 35, 0);
          g.lineTo(sx + 160, 430); g.lineTo(sx - 160, 430);
          g.closePath(); g.fill();
        }

        bgCanvas = off;
        return bgCanvas;
      }

      function drawStarsAndFireflies() {
        for (let i = 0; i < 42; i++) {
          const sx = (i * 197 + 45) % 1200 + 40;
          const sy = 104 + ((i * 89) % 210);
          const a = 0.35 + 0.55 * abs(sin(t * 1.7 + i));
          c.globalAlpha = a;
          oval(sx, sy, 1.8 + (i % 2) * 0.9, 1.8 + (i % 2) * 0.9, '#fef9c3');
        }
        c.globalAlpha = 1;
        // Đom đóm bay nhẹ
        for (let i = 0; i < 12; i++) {
          const fx = 90 + ((i * 113 + t * (16 + (i % 3) * 6)) % 1100);
          const fy = 280 + ((i * 47) % 170) + sin(t * 2.2 + i) * 14;
          c.globalAlpha = 0.45 + 0.45 * sin(t * 3 + i * 1.3);
          oval(fx, fy, 6, 6, '#fde04733');
          oval(fx, fy, 2.3, 2.3, '#fef08a');
        }
        c.globalAlpha = 1;
      }

      function drawTerrain(world) {
        // Vẽ từng đoạn đất liền tránh hố/suối/khe gió
        const gaps = hazards
          .filter((h) => h.type === 'water' || h.type === 'pit' || h.type === 'wind')
          .sort((a, b) => a.x - b.x);

        let curX = 0;
        const segments = [];
        for (let i = 0; i < gaps.length; i++) {
          const g = gaps[i];
          if (g.x > curX) segments.push({ x: curX, w: g.x - curX });
          curX = g.x + g.w;
        }
        if (curX < 1280) segments.push({ x: curX, w: 1280 - curX });

        // Nền đất liền & lớp cỏ rêu đêm
        segments.forEach((seg) => {
          box(seg.x, FLOOR_Y, seg.w, GROUND_H, 0, '#5a3320');
          box(seg.x, FLOOR_Y, seg.w, 12, 4, '#2f855a', '#68d391', 2);
          for (let gx = seg.x + 18; gx < seg.x + seg.w - 14; gx += 44) {
            box(gx, FLOOR_Y + 20, 20, 8, 4, '#74422a');
          }
        });

        // Vẽ từng chướng ngại
        hazards.forEach((h, hi) => {
          if (h.type === 'water') {
            // Suối sâu lấp lánh
            box(h.x, FLOOR_Y + 12, h.w, GROUND_H - 12, 0, grad(FLOOR_Y + 12, 42, '#0284c7', '#075985'));
            c.strokeStyle = '#7dd3fc';
            c.lineWidth = 2.5;
            c.beginPath();
            for (let wx = h.x + 4; wx <= h.x + h.w - 4; wx += 12) {
              const wy = FLOOR_Y + 14 + sin(t * 3.8 + wx * 0.08) * 3.5;
              if (wx === h.x + 4) c.moveTo(wx, wy);
              else c.lineTo(wx, wy);
            }
            c.stroke();
            // Bọt sóng
            for (let bx = h.x + 20; bx < h.x + h.w - 14; bx += 38) {
              oval(bx + sin(t * 2 + bx) * 5, FLOOR_Y + 28, 8, 2.5, '#bae6fd77');
            }
          } else if (h.type === 'pit') {
            // Hố cạn đá lởm chởm dưới đáy
            box(h.x, FLOOR_Y + 4, h.w, GROUND_H - 4, 0, '#1e1b2e');
            box(h.x - 4, FLOOR_Y, 8, GROUND_H, 3, '#64748b');
            box(h.x + h.w - 4, FLOOR_Y, 8, GROUND_H, 3, '#64748b');
            for (let rx = h.x + 16; rx < h.x + h.w - 14; rx += 26) {
              path(`M${rx - 10} ${FLOOR_Y + 50} L${rx} ${FLOOR_Y + 34} L${rx + 10} ${FLOOR_Y + 50} Z`, '#475569', '#94a3b8', 1.5);
            }
          } else if (h.type === 'wind') {
            // Vực gió sâu có xoáy khí bay lên & sang phải
            box(h.x, FLOOR_Y + 4, h.w, GROUND_H - 4, 0, '#091124');
            for (let k = 0; k < 5; k++) {
              const wy = FLOOR_Y - 18 - ((k * 42 + t * 52) % 195);
              const wx = h.x + 28 + ((k * 58) % max(40, h.w - 60)) + sin(t * 4 + k) * 14;
              c.globalAlpha = 0.55;
              c.strokeStyle = '#5eead4';
              c.lineWidth = 3;
              c.beginPath();
              c.moveTo(wx - 18, wy + 10);
              c.quadraticCurveTo(wx, wy - 8, wx + 28, wy - 4);
              c.stroke();
            }
            c.globalAlpha = 1;
          } else if (h.type === 'wall') {
            // Tường gỗ đá cổ 2.5D
            box(h.x + 5, FLOOR_Y - h.h + 5, h.w, h.h, 8, '#0f172a88');
            box(h.x, FLOOR_Y - h.h, h.w, h.h, 8, grad(FLOOR_Y - h.h, h.h, '#64748b', '#334155'), '#cbd5e1', 2.5);
            box(h.x - 3, FLOOR_Y - h.h, h.w + 6, 14, 5, '#475569', '#e2e8f0', 2);
            for (let ry = FLOOR_Y - h.h + 28; ry < FLOOR_Y - 14; ry += 32) {
              c.strokeStyle = '#1e293b88';
              c.lineWidth = 2;
              c.beginPath(); c.moveTo(h.x + 6, ry); c.lineTo(h.x + h.w - 6, ry); c.stroke();
            }
          } else if (h.type === 'thorn') {
            // Bụi gai cảnh báo rõ
            for (let tx = h.x + 14; tx < h.x + h.w - 8; tx += 22) {
              oval(tx, FLOOR_Y - 8, 15, 13, '#581c87', '#c084fc', 2);
              path(`M${tx - 7} ${FLOOR_Y - 14} L${tx} ${FLOOR_Y - 30} L${tx + 7} ${FLOOR_Y - 14} Z`, '#f43f5e', '#fecdd3', 1.8);
            }
          } else if (h.type === 'dark') {
            // Hang tối có dơi
            const lit = world.litMap[hi];
            const archTop = FLOOR_Y - 185;
            c.save();
            c.beginPath();
            c.moveTo(h.x, FLOOR_Y);
            c.lineTo(h.x, archTop + 55);
            c.quadraticCurveTo(h.x + h.w * 0.5, archTop - 20, h.x + h.w, archTop + 55);
            c.lineTo(h.x + h.w, FLOOR_Y);
            c.closePath();
            c.fillStyle = lit ? '#332818cc' : '#050814f2';
            c.fill();
            c.strokeStyle = lit ? '#fbbf24' : '#334155';
            c.lineWidth = 3;
            c.stroke();

            // Nhũ đá trên vòm hang
            for (let sx = h.x + 28; sx < h.x + h.w - 22; sx += 46) {
              path(`M${sx - 8} ${archTop + 34} L${sx} ${archTop + 62} L${sx + 8} ${archTop + 34} Z`, '#1e293b', '#475569', 1.5);
            }

            if (lit) {
              // Quầng sáng vàng ấm & dơi ngủ yên
              const lg = c.createRadialGradient(h.x + h.w * 0.5, FLOOR_Y - 70, 12, h.x + h.w * 0.5, FLOOR_Y - 70, h.w * 0.72);
              lg.addColorStop(0, 'rgba(253, 224, 71, 0.36)');
              lg.addColorStop(1, 'rgba(253, 224, 71, 0)');
              c.fillStyle = lg;
              c.fillRect(h.x - 20, archTop, h.w + 40, 195);
              // Dơi treo ngược ngủ yên
              const bx = h.x + h.w * 0.52, by = archTop + 58;
              oval(bx, by, 10, 13, '#334155', '#94a3b8', 1.5);
              txt('z z', bx + 20, by - 10 + sin(t * 2) * 3, 13, '#fef08a');
            } else {
              // Dơi bay lượn với mắt đỏ/vàng cảnh báo
              for (let b = 0; b < 2; b++) {
                const bx = h.x + h.w * (0.35 + b * 0.3) + sin(t * 3.2 + b * 2) * 24;
                const by = FLOOR_Y - 95 + cos(t * 4.1 + b) * 22;
                const wing = sin(t * 14 + b) * 9;
                path(`M${bx} ${by} Q${bx - 16} ${by - 12 + wing} ${bx - 22} ${by + 2} Q${bx - 10} ${by + 5} ${bx} ${by} Q${bx + 10} ${by + 5} ${bx + 22} ${by + 2} Q${bx + 16} ${by - 12 + wing} ${bx} ${by} Z`, '#1e1b4b', '#818cf8', 1.5);
                oval(bx - 3, by - 1, 2.2, 2.2, '#fde047');
                oval(bx + 3, by - 1, 2.2, 2.2, '#fde047');
              }
              txt('HANG TỐI!', h.x + h.w * 0.5, FLOOR_Y - 34, 15, '#fca5a5', '#091124');
            }
            c.restore();
          }
        });
      }

      function drawWordObject(s, world) {
        const word = s.forms[s.cur];
        const def = WORD_DEFS[word] || { kind: 'inert', color: '#94a3b8' };
        const hz = hazards[s.hazardIdx];
        const sc = 1 + s.morphAnim * 0.24;

        // Vẽ ánh sáng tỏa nếu là đèn/nến/sao
        if (def.lightRadius > 0) {
          const pulse = 1 + sin(t * 4.5 + s.id) * 0.05;
          const rg = c.createRadialGradient(s.x, FLOOR_Y - 46, 10, s.x, FLOOR_Y - 46, def.lightRadius * pulse);
          rg.addColorStop(0, 'rgba(254, 240, 138, 0.58)');
          rg.addColorStop(0.5, 'rgba(250, 204, 21, 0.22)');
          rg.addColorStop(1, 'rgba(250, 204, 21, 0)');
          c.fillStyle = rg;
          c.beginPath(); c.arc(s.x, FLOOR_Y - 46, def.lightRadius * pulse, 0, PI * 2); c.fill();
        }

        // Vẽ vật thể 2.5D tùy theo từ
        if (word === 'bè' && hz && hz.type === 'water') {
          const by = FLOOR_Y + sin(t * 3 + s.id) * 2;
          box(hz.x + 2, by, hz.w - 4, 18, 7, '#d97706', '#fef3c7', 2);
          for (let lx = hz.x + 14; lx < hz.x + hz.w - 14; lx += 24) {
            box(lx, by + 2, 16, 14, 5, '#b45309', '#fde68a', 1.5);
          }
        } else if (word === 'thuyền' && hz && hz.type === 'water') {
          const by = FLOOR_Y + sin(t * 2.6 + s.id) * 2.5;
          path(`M${hz.x + 4} ${by + 2} L${hz.x + hz.w - 4} ${by + 2} L${hz.x + hz.w - 22} ${by + 24} L${hz.x + 22} ${by + 24} Z`, '#c2410c', '#fed7aa', 2.5);
          box(hz.x + 8, by - 4, hz.w - 16, 9, 4, '#ea580c', '#ffedd5', 2);
          oval(hz.x + hz.w - 22, by - 12, 7, 7, '#fde047', '#fff', 1.5);
        } else if ((word === 'cầu' || word === 'gỗ') && hz) {
          const elev = hz.type === 'thorn' ? FLOOR_Y - 40 : FLOOR_Y;
          const x0 = hz.type === 'thorn' ? hz.x - 22 : hz.x - 4;
          const w0 = hz.type === 'thorn' ? hz.w + 44 : hz.w + 8;
          if (hz.type === 'thorn') {
            // Dốc lên xuống 2 đầu
            path(`M${x0} ${FLOOR_Y} L${x0 + 28} ${elev} L${x0 + w0 - 28} ${elev} L${x0 + w0} ${FLOOR_Y} L${x0 + w0} ${FLOOR_Y + 10} L${x0 + w0 - 28} ${elev + 12} L${x0 + 28} ${elev + 12} L${x0} ${FLOOR_Y + 10} Z`,
              word === 'cầu' ? '#0284c7' : '#b45309', '#e0f2fe', 2.5);
            // Lan can cầu
            for (let px0 = x0 + 36; px0 <= x0 + w0 - 36; px0 += 28) {
              box(px0 - 2, elev - 18, 4, 18, 2, '#fde68a');
            }
            box(x0 + 28, elev - 18, w0 - 56, 4, 2, '#fef08a');
          } else {
            box(x0, elev, w0, 15, 6, word === 'cầu' ? '#0ea5e9' : '#d97706', '#e0f2fe', 2.5);
            for (let px0 = x0 + 18; px0 < x0 + w0 - 12; px0 += 32) {
              box(px0 - 2, elev - 16, 4, 16, 2, '#bae6fd');
            }
            box(x0 + 6, elev - 16, w0 - 12, 4, 2, '#e0f2fe');
          }
        } else if ((word === 'đá' || word === 'nền') && hz && hz.type === 'pit') {
          const col = word === 'đá' ? '#94a3b8' : '#3b82f6';
          const rim = word === 'đá' ? '#e2e8f0' : '#dbeafe';
          box(hz.x, FLOOR_Y, hz.w, 46, 8, col, rim, 2.5);
          for (let rx = hz.x + 16; rx < hz.x + hz.w - 20; rx += 32) {
            box(rx, FLOOR_Y + 8, 22, 12, 4, '#ffffff33');
          }
        } else if (word === 'đá' || word === 'máy' || word === 'bánh') {
          // Chìm dưới suối hoặc nằm nặng dưới đất
          const dropY = hz && hz.type === 'water' ? FLOOR_Y + 34 : FLOOR_Y - 18;
          at(s.x, dropY, sc);
          if (word === 'bánh') {
            oval(0, 0, 19, 19, '#92400e', '#fed7aa', 3);
            oval(0, 0, 7, 7, '#fde68a');
          } else {
            box(-20, -14, 40, 28, 8, '#64748b', '#cbd5e1', 2.5);
            if (word === 'máy') oval(0, 0, 8, 8, '#94a3b8', '#f8fafc', 2);
          }
          end();
        } else if (word === 'bóng') {
          const sq = s.bounceSquash;
          at(s.x, FLOOR_Y - 22, sc);
          c.scale(1 + sq * 0.25, 1 - sq * 0.25);
          oval(0, 0, 24, 24, '#f43f5e', '#fff', 3);
          path('M-16 -14 Q0 0 -16 14 M16 -14 Q0 0 16 14', null, '#fde047', 3);
          oval(-7, -8, 5, 5, '#ffffffaa');
          end();
        } else if (word === 'bông') {
          at(s.x, FLOOR_Y - 14, sc);
          oval(-12, 2, 14, 12, '#f8fafc', '#cbd5e1', 2);
          oval(12, 2, 14, 12, '#f8fafc', '#cbd5e1', 2);
          oval(0, -5, 16, 14, '#ffffff', '#cbd5e1', 2);
          end();
        } else if (word === 'gối') {
          at(s.x, FLOOR_Y - 13, sc);
          box(-24, -12, 48, 24, 10, '#a855f7', '#f3e8ff', 2.5);
          oval(-22, -10, 4, 4, '#fde047'); oval(22, -10, 4, 4, '#fde047');
          end();
        } else if (word === 'đèn') {
          at(s.x, FLOOR_Y - 38, sc);
          box(-3, -12, 6, 50, 3, '#78350f');
          oval(0, -14, 18, 22, '#ef4444', '#fef08a', 2.5);
          oval(0, -14, 9, 13, '#fef08a');
          box(-11, -37, 22, 6, 3, '#fde047');
          box(-11, 5, 22, 6, 3, '#fde047');
          end();
        } else if (word === 'nến') {
          at(s.x, FLOOR_Y - 28, sc);
          box(-9, -6, 18, 34, 4, '#fefce8', '#cbd5e1', 2);
          const fl = sin(t * 10 + s.id) * 2;
          path(`M0 -28 Q8 -16 0 -8 Q-8 -16 0 -28 Z`, '#f97316', '#fef08a', 1.5);
          oval(fl * 0.3, -16, 3.5, 6, '#fef08a');
          end();
        } else if (word === 'sao') {
          at(s.x, FLOOR_Y - 48 + sin(t * 3) * 4, sc);
          star(0, 0, 1.35);
          end();
        } else if (word === 'dù') {
          at(s.x, FLOOR_Y - 34 + sin(t * 2.5) * 3, sc);
          path('M-28 0 A28 24 0 0 1 28 0 Z', '#14b8a6', '#ccfbf1', 2.5);
          path('M-10 0 A10 24 0 0 1 10 0 Z', '#f59e0b');
          path('M0 0 V24 Q0 30 -6 29', null, '#fef08a', 3);
          end();
        } else if (word === 'cánh') {
          at(s.x, FLOOR_Y - 34 + sin(t * 3.5) * 4, sc);
          path('M0 4 Q-26 -24 -32 -2 Q-20 12 0 10 Q20 12 32 -2 Q26 -24 0 4 Z', '#38bdf8', '#e0f2fe', 2.5);
          end();
        } else if (word === 'thang' && hz && hz.type === 'wall') {
          const topY = FLOOR_Y - hz.h - 4;
          const lx = hz.x - 20;
          box(lx, topY, 6, hz.h + 4, 3, '#d97706', '#fef3c7', 1.5);
          box(lx + 34, topY, 6, hz.h + 4, 3, '#d97706', '#fef3c7', 1.5);
          for (let ry = topY + 18; ry < FLOOR_Y - 8; ry += 24) {
            box(lx + 2, ry, 36, 6, 3, '#f59e0b', '#fef3c7', 1);
          }
        } else if (word === 'mây') {
          const my = FLOOR_Y - 98 + sin(t * 2.2) * 3;
          box(s.x - 54, my, 108, 22, 11, '#e0f2fe', '#7dd3fc', 2.5);
          oval(s.x - 24, my + 2, 24, 16, '#f0f9ff');
          oval(s.x + 8, my - 4, 28, 19, '#ffffff');
          oval(s.x + 32, my + 4, 20, 14, '#f0f9ff');
        } else {
          // Các vật thể không giải quyết được (câu, dây, túi, than, sào, cành, nến trên hố...)
          at(s.x, FLOOR_Y - 16, sc);
          if (word === 'câu') {
            path('M-18 14 Q0 -26 22 -16 L22 4', null, '#cbd5e1', 3);
            oval(22, 8, 4, 4, '#facc15');
          } else if (word === 'dây') {
            oval(0, 4, 18, 10, '#a16207', '#fde047', 2.5);
            oval(0, 4, 9, 5, '#451a03');
          } else if (word === 'túi') {
            oval(0, 2, 16, 15, '#78716c', '#d6d3d1', 2.5);
            box(-8, -14, 16, 6, 3, '#a8a29e');
          } else if (word === 'than') {
            path('M-16 12 L-10 -8 L8 -12 L18 4 L10 14 Z', '#1e293b', '#64748b', 2);
          } else if (word === 'sào' || word === 'cành') {
            box(-26, -4, 52, 8, 4, word === 'sào' ? '#84cc16' : '#854d0e', '#fef3c7', 1.8);
          } else if (word === 'nền') {
            box(-22, -6, 44, 14, 4, '#60a5fa', '#dbeafe', 2);
          } else {
            box(-18, -10, 36, 20, 6, def.color, '#fff', 2);
          }
          end();
        }
      }

      function drawWordCards() {
        const assistTargetIdx = ctx.assist
          ? spots.findIndex((s, i) => s.cur !== solveIndices[i])
          : -1;

        spots.forEach((s, idx) => {
          const word = s.forms[s.cur];
          const def = WORD_DEFS[word] || { color: '#38bdf8', accent: '#fff', sub: '' };
          const isFocus = focusSpot === idx;
          const isAssist = assistTargetIdx === idx;
          const cardW = 138;
          const cardH = 66;
          const bx = s.cardX - cardW * 0.5;
          const by = s.cardY - cardH * 0.5;

          // Dây treo rối nối thẻ lên khung sân khấu và nối xuống vật thể
          c.save();
          c.strokeStyle = '#fde68a66';
          c.lineWidth = 2;
          c.beginPath();
          c.moveTo(s.cardX, STAGE_TOP);
          c.lineTo(s.cardX, by);
          c.stroke();

          c.setLineDash([5, 6]);
          c.strokeStyle = def.accent + '88';
          c.beginPath();
          c.moveTo(s.cardX, by + cardH);
          c.lineTo(s.x, FLOOR_Y - 46);
          c.stroke();
          c.setLineDash([]);
          c.restore();

          // Thẻ từ nổi 2.5D
          const scalePulse = isAssist ? 1 + 0.05 * sin(t * 6) : 1;
          at(s.cardX, s.cardY, scalePulse * (1 + s.morphAnim * 0.14));
          box(-cardW / 2, -cardH / 2 + 5, cardW, cardH, 16, '#051026bb');
          box(-cardW / 2, -cardH / 2, cardW, cardH, 16, '#132d5e', isAssist ? '#4ef2b0' : isFocus ? gold : '#93c5fd', isAssist || isFocus ? 3.5 : 2);

          // Huy hiệu số thứ tự 1..4
          oval(-cardW / 2 + 20, -cardH / 2 + 18, 13, 13, def.color, '#fff', 1.8);
          txt(String(idx + 1), -cardW / 2 + 20, -cardH / 2 + 18, 14, '#091124');

          // Từ hiển thị lớn
          txt(word.toUpperCase(), 6, -4, 24, '#ffffff', '#091a3a');
          txt('Chạm đổi ↻', 0, 21, 12, def.accent || '#bae6fd');
          end();
        });
      }

      function drawPuppet() {
        if (invulnT > 0 && floor(t * 18) % 2 === 0) return;

        // Dây rối mảnh treo từ trên sân khấu xuống Rối Nhỏ
        c.save();
        c.strokeStyle = '#fef08a44';
        c.lineWidth = 1.4;
        c.beginPath();
        c.moveTo(px - 8, STAGE_TOP); c.lineTo(px - 8, py - 34);
        c.moveTo(px + 8, STAGE_TOP); c.lineTo(px + 8, py - 34);
        c.stroke();
        c.restore();

        // Đuôi dù / cánh khi đang lướt gió
        if (glideType === 'dù') {
          at(px, py - 52, 1);
          path('M-28 0 A28 22 0 0 1 28 0 Z', '#14b8a6', '#ffffff', 2.5);
          path('M-10 0 A10 22 0 0 1 10 0 Z', '#f59e0b');
          path('M0 0 V24', null, '#fef08a', 2.5);
          end();
        } else if (glideType === 'cánh') {
          const flap = sin(t * 14) * 8;
          path(`M${px} ${py - 28} Q${px - 28} ${py - 50 + flap} ${px - 34} ${py - 24} Q${px - 18} ${py - 16} ${px} ${py - 22} Q${px + 18} ${py - 16} ${px + 34} ${py - 24} Q${px + 28} ${py - 50 + flap} ${px} ${py - 28} Z`, '#38bdf8', '#e0f2fe', 2);
        }

        const stride = onGround && abs(vx) > 20 ? sin(t * 16) * 6 : 0;
        const bob = onGround && abs(vx) > 20 ? abs(cos(t * 16)) * 3 : sin(t * 3) * 1.5;

        at(px, py - bob, 1);
        // Bóng dưới chân nếu đang trên mặt sàn
        if (onGround) oval(0, bob, 14, 4, '#00000044');

        // Hai chân rối gỗ
        box(-8 + stride * 0.7, -14, 6, 14, 3, '#b45309', '#fde68a', 1.5);
        box(2 - stride * 0.7, -14, 6, 14, 3, '#b45309', '#fde68a', 1.5);

        // Thân áo choàng rối nhỏ
        path('M-13 -12 L-10 -32 L10 -32 L13 -12 Z', '#0ea5e9', '#e0f2fe', 2.5);
        oval(0, -23, 5, 5, gold);

        // Đầu rối gỗ & mắt chớp
        oval(0, -39, 13, 13, '#fde68a', '#78350f', 2.5);
        // Mũ nhỏ
        path('M-12 -46 L0 -58 L12 -46 Z', '#f43f5e', '#fecdd3', 2);
        oval(0, -58, 3.5, 3.5, gold);

        const blink = (t % 3.6) > 3.46;
        const ex = facing * 4;
        if (blink) {
          c.strokeStyle = '#1e293b'; c.lineWidth = 2;
          c.beginPath(); c.moveTo(ex - 4, -39); c.lineTo(ex + 4, -39); c.stroke();
        } else {
          oval(ex - 2.5, -39, 2.4, 3.2, '#0f172a');
          oval(ex + 3.5, -39, 2.4, 3.2, '#0f172a');
          oval(ex - 3, -40, 1, 1, '#fff');
          oval(ex + 3, -40, 1, 1, '#fff');
        }
        oval(ex + facing * 1, -34, 3, 1.5, '#fb7185');
        end();
      }

      function drawGoalLantern() {
        const gx = goalX, gy = goalY;
        // Cột đèn gỗ trang trí
        box(gx - 5, gy - 82, 10, 82, 4, '#78350f', '#fde68a', 2);
        box(gx - 18, gy - 8, 36, 10, 4, '#92400e', '#fde68a', 2);

        // Quầng sáng Đèn Bướm
        const pulse = 1 + sin(t * 3.5) * 0.08;
        const rg = c.createRadialGradient(gx, gy - 54, 8, gx, gy - 54, 78 * pulse);
        rg.addColorStop(0, 'rgba(254, 240, 138, 0.78)');
        rg.addColorStop(0.45, 'rgba(250, 204, 21, 0.25)');
        rg.addColorStop(1, 'rgba(250, 204, 21, 0)');
        c.fillStyle = rg;
        c.beginPath(); c.arc(gx, gy - 54, 78 * pulse, 0, PI * 2); c.fill();

        // Đèn lồng pha lê
        box(gx - 18, gy - 76, 36, 44, 12, '#fef08a99', '#fde047', 3);
        box(gx - 22, gy - 82, 44, 8, 4, '#f59e0b', '#fff', 1.8);
        box(gx - 18, gy - 33, 36, 7, 3, '#f59e0b', '#fff', 1.8);

        // Bướm ánh sáng bay bên trong
        const bFlap = 0.65 + 0.35 * sin(t * 10);
        at(gx, gy - 54 + sin(t * 3) * 3, 1);
        oval(-7 * bFlap, -3, 8 * bFlap, 6, '#fb7185', '#fff', 1.5);
        oval(7 * bFlap, -3, 8 * bFlap, 6, '#fb7185', '#fff', 1.5);
        oval(-5 * bFlap, 5, 6 * bFlap, 5, gold);
        oval(5 * bFlap, 5, 6 * bFlap, 5, gold);
        oval(0, 0, 2.5, 7, '#0f172a');
        end();
      }

      function drawCurtainsAndFrame() {
        // Rèm nhung đỏ 2 bên
        box(0, STAGE_TOP, 44, 478, 0, grad(STAGE_TOP, 478, '#7f1d1d', '#991b1b', '#450a0a'));
        box(1236, STAGE_TOP, 44, 478, 0, grad(STAGE_TOP, 478, '#7f1d1d', '#991b1b', '#450a0a'));
        // Viền tua vàng
        box(40, STAGE_TOP, 5, 478, 2, '#facc15');
        box(1235, STAGE_TOP, 5, 478, 2, '#facc15');
        // Thanh rèm trên
        box(0, STAGE_TOP, 1280, 16, 0, '#5c1414', '#facc15', 2);
      }

      function drawStageHudHearts() {
        // Hộp tim nhỏ trên góc trái sân khấu
        box(54, 112, 134, 38, 19, '#081b3acc', '#93c5fd88', 2);
        for (let i = 0; i < 3; i++) {
          const hx = 80 + i * 38;
          const hy = 131;
          const alive = i < lives;
          at(hx, hy, alive ? 0.92 : 0.78);
          path('M0 8 C-12 -1 -14 -11 -6 -12 C-2 -12 0 -8 0 -6 C0 -8 2 -12 6 -12 C14 -11 12 -1 0 8 Z',
            alive ? '#fb7185' : '#334155', alive ? '#fff1f2' : '#64748b', 2);
          end();
        }
      }

      function drawControlDock() {
        // Bệ điều khiển phía dưới sàn (y = 567..633)
        box(0, DOCK_Y, 1280, DOCK_H + 5, 0, '#071734', '#38bdf866', 2);

        // Nút di chuyển cảm ứng trái: ◀ ▶ ▲ Nhảy
        const btns = [
          { x: 54, w: 68, txt: '◀', active: keys.arrowleft || keys.a || touchHold === 'left' },
          { x: 132, w: 68, txt: '▶', active: keys.arrowright || keys.d || touchHold === 'right' },
          { x: 210, w: 106, txt: '▲ Nhảy', active: keys.arrowup || keys.w || keys[' '] }
        ];
        btns.forEach((b) => {
          box(b.x, 576, b.w, 46, 14, b.active ? '#38bdf8' : '#102a54', '#93c5fd', 2);
          txt(b.txt, b.x + b.w / 2, 599, 20, b.active ? '#071734' : '#ffffff');
        });

        // Các nút thẻ chữ ở giữa dock (tối đa 4 thẻ, vừa bấm vừa nhìn trạng thái)
        const areaX = 334;
        const areaW = 674;
        const n = spots.length;
        const gap = 10;
        const slotW = min(162, floor((areaW - gap * max(0, n - 1)) / max(1, n)));
        const startSlotX = areaX + (areaW - (slotW * n + gap * (n - 1))) * 0.5;
        spots.forEach((s, idx) => {
          const sx = startSlotX + idx * (slotW + gap);
          const word = s.forms[s.cur];
          const def = WORD_DEFS[word] || { color: '#38bdf8', accent: '#fff' };
          const isFocus = focusSpot === idx;
          box(sx, 576, slotW, 46, 13, '#112a57', isFocus ? gold : def.accent, isFocus ? 3 : 2);
          txt('[' + (idx + 1) + '] ' + word + ' ↻', sx + slotW / 2, 599, 17, '#ffffff');
        });

        // Nút ▶ Đi thử bên phải dock (tâm x=1128, y=599)
        box(1028, 576, 198, 46, 16, autoRun ? '#fb7185' : gold, '#ffffff', 2.5);
        txt(autoRun ? '■ Dừng' : '▶ Đi thử', 1127, 599, 21, '#081b3a');
      }

      function getDockSlotRect(idx) {
        const areaX = 334, areaW = 674, n = spots.length, gap = 10;
        const slotW = min(162, floor((areaW - gap * max(0, n - 1)) / max(1, n)));
        const startSlotX = areaX + (areaW - (slotW * n + gap * (n - 1))) * 0.5;
        return { x: startSlotX + idx * (slotW + gap), y: 576, w: slotW, h: 46 };
      }

      return {
        tap(x, y) {
          if (done) return;
          // 1. Bấm vào các nút trên thanh dock đáy
          if (y >= DOCK_Y && y <= STAGE_BOT) {
            if (x >= 54 && x <= 122) { touchHold = 'left'; autoRun = false; return; }
            if (x >= 132 && x <= 200) { touchHold = 'right'; autoRun = false; return; }
            if (x >= 210 && x <= 316) { autoRun = false; triggerJump(); return; }
            if (x >= 1028 && x <= 1226) {
              autoRun = !autoRun;
              playTone(autoRun ? 620 : 340, 0.1, 'triangle', 0.1);
              return;
            }
            for (let i = 0; i < spots.length; i++) {
              const r = getDockSlotRect(i);
              if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) {
                cycleSpot(i);
                return;
              }
            }
            return;
          }

          // 2. Bấm trực tiếp vào thẻ chữ hoặc vật thể biến hình trên sân khấu
          for (let i = 0; i < spots.length; i++) {
            const s = spots[i];
            if (abs(x - s.cardX) <= 74 && abs(y - s.cardY) <= 38) {
              cycleSpot(i);
              return;
            }
            if (abs(x - s.x) <= 52 && abs(y - (FLOOR_Y - 26)) <= 48) {
              cycleSpot(i);
              return;
            }
          }

          // 3. Chạm trên sân khấu gần Rối Nhỏ để nhảy hoặc bước về phía chạm
          if (y < DOCK_Y) {
            if (y < py - 50) triggerJump();
            else if (x < px - 30) { touchHold = 'left'; autoRun = false; }
            else if (x > px + 30) { touchHold = 'right'; autoRun = false; }
          }
        },
        move(x, y) {
          if (done) return;
          if (y >= DOCK_Y && y <= STAGE_BOT) {
            if (x >= 54 && x <= 122) touchHold = 'left';
            else if (x >= 132 && x <= 200) touchHold = 'right';
            else if (touchHold) touchHold = null;
          }
        },
        cancel() {
          touchHold = null;
        },
        onkeydown(e) {
          if (done) return;
          const k = (e.key || '').toLowerCase();
          if (k === '1' || k === '2' || k === '3' || k === '4') {
            const idx = Number(k) - 1;
            if (idx < spots.length) cycleSpot(idx);
            return;
          }
          if (k === 'tab' || k === 'e') {
            if (e.preventDefault) e.preventDefault();
            focusSpot = (focusSpot + 1) % max(1, spots.length);
            playTone(460, 0.06, 'sine', 0.06);
            return;
          }
          if (k === 'q') {
            focusSpot = (focusSpot - 1 + max(1, spots.length)) % max(1, spots.length);
            playTone(460, 0.06, 'sine', 0.06);
            return;
          }
          if (k === 'enter') {
            cycleSpot(focusSpot);
            return;
          }
          if (k === 'f' || k === 'g') {
            autoRun = !autoRun;
            playTone(autoRun ? 620 : 340, 0.1, 'triangle', 0.1);
            return;
          }
          if (k === 'arrowup' || k === 'w' || k === ' ') {
            autoRun = false;
            triggerJump();
          }
        },
        onkeyup() {},
        onblur() { touchHold = null; },
        onResume() { touchHold = null; },
        draw(dt) {
          t += dt;
          simAcc += min(0.05, dt || 0);
          const FIXED = 1 / 60;
          while (simAcc >= FIXED) {
            simAcc -= FIXED;
            stepPhysics(FIXED);
            if (done) break;
          }

          // Vẽ nền bầu trời đêm
          c.drawImage(ensureBgCanvas(), 0, STAGE_TOP);
          drawStarsAndFireflies();

          const world = buildWorldState(hazards, spots);
          drawTerrain(world);

          // Vẽ các vật thể chữ trên sân khấu
          for (let i = 0; i < spots.length; i++) {
            drawWordObject(spots[i], world);
          }

          // Ngọn Đèn Bướm đích đến & Nhân vật Rối Nhỏ
          drawGoalLantern();
          drawPuppet();

          // Rèm sân khấu & hộp tim
          drawCurtainsAndFrame();
          drawStageHudHearts();

          // Thẻ chữ tương tác treo dây rối
          drawWordCards();

          // Hạt sao nổ khi biến hình
          for (let i = particles.length - 1; i >= 0; i--) {
            const p = particles[i];
            p.life -= dt;
            p.x += p.vx * dt;
            p.y += p.vy * dt;
            p.vy += 260 * dt;
            if (p.life <= 0) { particles.splice(i, 1); continue; }
            c.globalAlpha = max(0, min(1, p.life / p.maxLife));
            oval(p.x, p.y, p.size, p.size, p.col);
            c.globalAlpha = 1;
          }

          // Thông báo nổi
          for (let i = popNotes.length - 1; i >= 0; i--) {
            const nt = popNotes[i];
            nt.life -= dt;
            nt.y -= dt * 14;
            if (nt.life <= 0) { popNotes.splice(i, 1); continue; }
            c.globalAlpha = max(0, min(1, nt.life * 1.4));
            txt(nt.msg, nt.x, nt.y, 18, nt.col, '#051026');
            c.globalAlpha = 1;
          }

          // Thanh điều khiển cảm ứng + thẻ chữ + ▶ Đi thử
          drawControlDock();
        },
        debugState() {
          return {
            levelNum: lv.num,
            levelCode: lv.code,
            lives,
            px: round(px),
            py: round(py),
            vx: round(vx),
            vy: round(vy),
            onGround,
            glideType,
            autoRun,
            focusSpot,
            morphCount,
            mistakes,
            done,
            spots: spots.map((s) => ({
              id: s.id,
              word: s.forms[s.cur],
              cur: s.cur,
              cardX: s.cardX,
              cardY: s.cardY
            }))
          };
        }
      };
    }
  });
})();

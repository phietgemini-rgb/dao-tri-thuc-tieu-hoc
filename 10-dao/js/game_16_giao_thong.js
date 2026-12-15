/* ============================================================================
 * ĐẢO 17 (GAME 16) — NGÃ TƯ AN TOÀN
 * An toàn giao thông, đèn tín hiệu, vạch đi bộ & nhường xe ưu tiên (50 màn)
 * Tương thích hoàn toàn với 10-dao/man.html (Canvas 1280x720, clip y: 90..635)
 * ============================================================================ */
(() => {
  'use strict';

  const STAGE_TOP = 90;
  const STAGE_BOT = 635;
  const CX = 485; // Tâm ngã tư dịch trái nhẹ để chừa bảng điều khiển bên phải
  const CY = 362;
  const ROAD_W = 148; // Mỗi chiều rộng 74px
  const HALF_R = ROAD_W / 2;
  const STOP_PAD = 56; // Khoảng cách từ tâm tới vạch dừng (qua vạch đi bộ)

  if (typeof names !== 'undefined' && Array.isArray(names)) {
    names[16] = 'Ngã tư an toàn';
  }
  if (typeof defaultHints !== 'undefined' && Array.isArray(defaultHints)) {
    defaultHints[16] = 'Chạm cột đèn hoặc phím 1 (Đông-Tây), 2 (Bắc-Nam), 3 (Đi bộ), Space (Nhường xe ưu tiên)';
  }

  window.EXTRA_CATALOG_TITLES = window.EXTRA_CATALOG_TITLES || {};
  const TITLES_16 = {
    1: 'Ngã tư ban mai',
    2: 'Đèn xanh đầu phố',
    3: 'Hai ngả gặp nhau',
    4: 'Nhịp đèn đầu tiên',
    5: 'Vạch trắng em qua',
    6: 'Chuyến buýt tới lớp',
    7: 'Đoàn xe đạp nhỏ',
    8: 'Còi vang cứu thương',
    9: 'Nhường đường khẩn cấp',
    10: 'Bài học ngã tư',
    11: 'Giờ đi học sáng',
    12: 'Phố nhỏ rộn ràng',
    13: 'Chuyến xe đến trường',
    14: 'Hàng cây xanh mát',
    15: 'Nhịp bước vạch kẻ',
    16: 'Hai xe cấp cứu',
    17: 'Ngã tư công viên',
    18: 'Sáng thứ hai vui',
    19: 'Chuyển pha nhịp nhàng',
    20: 'Đèn tín hiệu giỏi',
    21: 'Hai chiều Đông Tây',
    22: 'Hai chiều Bắc Nam',
    23: 'Phố thị bốn ngả',
    24: 'Giờ vào lớp học',
    25: 'Vòng xoay nhộn nhịp',
    26: 'Ưu tiên kịp lúc',
    27: 'Nhường lối bạn nhỏ',
    28: 'Dòng xe nối đuôi',
    29: 'Phố phường tấp nập',
    30: 'Điều phối vững tay',
    31: 'Giờ cao điểm sáng',
    32: 'Đoàn xe nối dài',
    33: 'Ba xe cứu thương',
    34: 'Ngã tư trường học',
    35: 'Vạch đi bộ đông vui',
    36: 'Nhịp vàng cẩn trọng',
    37: 'Giao lộ bình yên',
    38: 'Bàn tay điều khiển',
    39: 'Đường thoáng xe qua',
    40: 'Vượt giờ cao điểm',
    41: 'Giờ tan trường vui',
    42: 'Khẩn cấp hai hướng',
    43: 'Học sinh tan lớp',
    44: 'Dòng xe hối hả',
    45: 'Nhanh tay mở lối',
    46: 'Ngã tư mẫu mực',
    47: 'Chuyến xe an toàn',
    48: 'Bốn phía thông thoáng',
    49: 'Thử thách siêu điều phối',
    50: 'Ngã tư bình an'
  };
  window.EXTRA_CATALOG_TITLES[16] = Object.assign({}, TITLES_16);

  function playTone(freq, dur = 0.12, type = 'sine', vol = 0.09) {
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

  function playSwitchFx(state) {
    if (state === 'green') playTone(660, 0.1, 'triangle', 0.09);
    else if (state === 'yellow') playTone(494, 0.09, 'sine', 0.08);
    else playTone(330, 0.09, 'sine', 0.08);
  }
  function playPassFx(isAmb) {
    if (isAmb) {
      playTone(784, 0.09, 'triangle', 0.1);
      setTimeout(() => playTone(988, 0.12, 'triangle', 0.09), 65);
    } else {
      playTone(587, 0.08, 'sine', 0.06);
    }
  }
  function playWarnFx() {
    playTone(210, 0.14, 'sawtooth', 0.08);
    setTimeout(() => playTone(170, 0.18, 'sawtooth', 0.08), 80);
  }

  // Bảng cấu hình 50 màn tăng tiến mượt mà qua 5 chặng
  function generateLevels16() {
    const levels = [];
    for (let num = 1; num <= 50; num++) {
      const stage = Math.ceil(num / 10);
      const code = 'G16_L' + String(num).padStart(2, '0');
      const title = TITLES_16[num] || ('Ngã tư ' + num);

      // Các hướng cho phép sinh xe theo chặng
      // Stage 1: màn 1 chỉ Đông-Tây; màn 2-10 có 1 chiều mỗi trục (E & S) để bé dễ nhìn
      // Stage 2: thêm học sinh & xe buýt, có thể xuất hiện 2 chiều ở trục EW
      // Stage 3..5: 4 hướng đầy đủ (E, W, N, S)
      let allowDirs = ['E', 'S'];
      if (num === 1) allowDirs = ['E'];
      else if (num <= 6) allowDirs = ['E', 'S'];
      else if (num <= 14) allowDirs = ['E', 'S', 'W'];
      else allowDirs = ['E', 'W', 'S', 'N'];

      // Mục tiêu số xe + số học sinh cần qua
      const targetVehicles = num === 1 ? 4 : Math.min(18, 4 + Math.floor(num * 0.28));
      const targetPeds = num < 5 ? 0 : (num <= 10 ? 1 : (num <= 20 ? 2 : (num <= 35 ? 3 : 4)));
      const ambCount = num < 8 ? 0 : (num <= 15 ? 1 : (num <= 30 ? 2 : (num <= 44 ? 3 : 4)));

      // Chu kỳ sinh xe rộng rãi hơn ở chặng đầu, dồn vừa phải ở chặng cao (đảm bảo luôn kịp)
      const spawnInterval = Math.max(1.55, 3.0 - num * 0.028);
      const baseWaitMax = Math.max(11.5, 17.5 - num * 0.11);
      const ambWaitMax = Math.max(8.0, 12.5 - num * 0.08);
      const pedWaitMax = Math.max(12.5, 18.0 - num * 0.09);

      // Tạo kịch bản sinh xe & học sinh tất định theo num
      const queue = [];
      // Đặt vị trí xe cứu thương & học sinh rải đều trong danh sách mục tiêu
      const ambSlots = new Set();
      for (let a = 0; a < ambCount; a++) {
        const slot = Math.min(targetVehicles - 1, Math.max(1, Math.floor(((a + 0.65) * targetVehicles) / Math.max(1, ambCount))));
        ambSlots.add(slot);
      }
      const carPalette = ['#ef4444', '#3b82f6', '#f97316', '#a855f7', '#06b6d4', '#10b981'];
      for (let i = 0; i < targetVehicles; i++) {
        const dir = allowDirs[(i + num) % allowDirs.length];
        let kind = 'car';
        if (ambSlots.has(i)) kind = 'ambulance';
        else if (num >= 6 && i % 4 === 1) kind = 'bus';
        else if (i % 3 === 2) kind = 'bike';

        const speed = kind === 'ambulance' ? 168 : (kind === 'bus' ? 112 : (kind === 'bike' ? 96 : 132));
        const len = kind === 'bus' ? 62 : (kind === 'ambulance' ? 50 : (kind === 'bike' ? 30 : 44));
        const delay = i === 0 ? 0.45 : spawnInterval * (0.85 + ((i * 7 + num) % 4) * 0.12);
        queue.push({
          delay: +delay.toFixed(2),
          dir,
          kind,
          speed,
          len,
          color: carPalette[(i + num) % carPalette.length]
        });
      }

      const pedQueue = [];
      let totalPedsCount = 0;
      for (let p = 0; p < targetPeds; p++) {
        const count = stage >= 4 && p % 2 === 1 ? 2 : 1;
        totalPedsCount += count;
        pedQueue.push({
          delay: +(2.4 + p * Math.max(3.6, (targetVehicles * spawnInterval) / (targetPeds + 1))).toFixed(2),
          crossIdx: (p + num) % 4, // 0: trên, 1: dưới, 2: trái, 3: phải
          count
        });
      }

      let goal = `Điều phối ${targetVehicles} xe`;
      if (totalPedsCount > 0) goal += ` và ${totalPedsCount} bạn nhỏ`;
      if (ambCount > 0) goal += ` (nhường ${ambCount} xe cứu thương)`;
      goal += ' qua ngã tư an toàn';

      let hint = defaultHints[16];
      if (num === 1) hint = 'Chạm cột đèn Đông-Tây hoặc bấm phím [1] đổi sang Đèn Xanh cho xe đi';
      else if (num === 5) hint = 'Khi học sinh vẫy tay, hãy chuyển xe sang Đỏ rồi chạm nút Đi bộ [3]!';
      else if (num === 8) hint = 'Xe cứu thương nhấp nháy còi! Nhấn Space hoặc bật Xanh ngay cho hướng xe cứu thương';

      const skillTag = stage === 1 ? 'G16_S1_LIGHT_BASIC'
        : stage === 2 ? 'G16_S2_PEDESTRIAN_BUS'
        : stage === 3 ? 'G16_S3_FOUR_WAY_FLOW'
        : stage === 4 ? 'G16_S4_PRIORITY_AMBULANCE'
        : 'G16_S5_MASTER_DISPATCH';

      const skillLabel = stage === 1 ? 'Nhận biết tín hiệu Xanh-Vàng-Đỏ tại ngã tư'
        : stage === 2 ? 'Nhường vạch kẻ người đi bộ và xe buýt trường học'
        : stage === 3 ? 'Điều phối luồng xe bốn hướng không va chạm'
        : stage === 4 ? 'Ưu tiên nhường đường kịp thời cho xe cứu thương'
        : 'Điều phối giao thông giờ cao điểm an toàn tuyệt đối';

      levels.push({
        code,
        num,
        stage,
        isSafeIntro: num === 1,
        origin: 'new',
        title,
        goal,
        hint,
        skillTag,
        skillLabel,
        winRule: `Đưa đủ ${targetVehicles} xe${totalPedsCount ? ' và ' + totalPedsCount + ' bạn nhỏ' : ''} qua ngã tư trước khi hết 3 tim`,
        bonusRule: 'Đạt 3 sao khi giữ đủ 3 tim và không để xe hoặc học sinh chờ quá lâu',
        seed: 16000 + num,
        config: {
          allowDirs,
          targetVehicles,
          targetPeds: totalPedsCount,
          ambCount,
          baseWaitMax,
          ambWaitMax,
          pedWaitMax,
          queue,
          pedQueue
        }
      });
    }
    return levels;
  }

  window.LEVELS_16 = generateLevels16();

  registerGame(16, {
    slug: 'g16_giao_thong',
    name: 'Ngã tư an toàn',
    skillGroup: 'An toàn giao thông & Điều phối tín hiệu',
    levels: window.LEVELS_16,
    create(levelIdx, ctx) {
      const lv = ctx.level || window.LEVELS_16[levelIdx] || window.LEVELS_16[0];
      const cfg = lv.config;

      let t = 0;
      let lives = 3;
      let done = false;
      let simAcc = 0;

      // Trạng thái 3 đèn: 'red' | 'yellow' | 'green'
      // Trục EW: Đông-Tây; Trục NS: Bắc-Nam; PED: Vạch đi bộ
      const lights = {
        ew: lv.num === 1 ? 'red' : 'green',
        ns: 'red',
        ped: 'red'
      };
      const yellowTimers = { ew: 0, ns: 0, ped: 0 };
      const YELLOW_DUR = 0.75;
      let pendingSafeTarget = null;

      let spawnIdx = 0;
      let spawnTimer = 0.25;
      let pedSpawnIdx = 0;
      let pedElapsed = 0;

      const vehicles = [];
      const peds = [];
      const particles = [];
      const popNotes = [];

      let vehiclesPassed = 0;
      let pedsPassed = 0;
      let ambFastCount = 0;
      let collisionCount = 0;
      let timeoutCount = 0;
      let switchCount = 0;
      let crashCooldown = 0;

      const BUTTONS = {
        ew:  { x: 966, y: 184, w: 280, h: 86, label: 'Đèn Đông - Tây', key: '1' },
        ns:  { x: 966, y: 288, w: 280, h: 86, label: 'Đèn Bắc - Nam', key: '2' },
        ped: { x: 966, y: 392, w: 280, h: 86, label: 'Đèn Đi bộ', key: '3' },
        pri: { x: 966, y: 500, w: 280, h: 74, label: 'Chuyển pha an toàn', key: 'Space' }
      };

      // Tọa độ các trụ đèn ngay trên ngã tư để bé chạm trực tiếp
      const POLE_HOTSPOTS = [
        { kind: 'ew',  x: CX - HALF_R - 32, y: CY - HALF_R - 32, r: 34 },
        { kind: 'ew',  x: CX + HALF_R + 32, y: CY + HALF_R + 32, r: 34 },
        { kind: 'ns',  x: CX + HALF_R + 32, y: CY - HALF_R - 32, r: 34 },
        { kind: 'ns',  x: CX - HALF_R - 32, y: CY + HALF_R + 32, r: 34 },
        { kind: 'ped', x: CX - HALF_R - 72, y: CY + HALF_R + 28, r: 28 },
        { kind: 'ped', x: CX + HALF_R + 72, y: CY - HALF_R - 28, r: 28 }
      ];

      function addNote(msg, x, y, col = '#fef08a') {
        popNotes.push({ msg, x, y, col, life: 1.5 });
      }

      function spawnBurst(x, y, col, count = 10) {
        for (let i = 0; i < count; i++) {
          const ang = (PI * 2 * i) / count + (i % 2) * 0.2;
          const spd = 45 + (i % 4) * 28;
          particles.push({
            x, y,
            vx: cos(ang) * spd,
            vy: sin(ang) * spd,
            r: 3 + (i % 3),
            col,
            life: 0.45 + (i % 3) * 0.12,
            maxLife: 0.65
          });
        }
      }

      function updateHudLabel() {
        const pStr = cfg.targetPeds > 0 ? ` • Đi bộ: ${pedsPassed}/${cfg.targetPeds}` : '';
        ctx.setLabel(`Xe qua: ${vehiclesPassed}/${cfg.targetVehicles}${pStr} • ♥${lives}`);
      }

      function toggleLight(which) {
        if (done) return;
        pendingSafeTarget = null;
        switchCount++;
        const cur = lights[which];
        if (which === 'ped') {
          lights.ped = cur === 'green' ? 'red' : 'green';
          yellowTimers.ped = 0;
          playSwitchFx(lights.ped);
          return;
        }
        if (cur === 'red') {
          lights[which] = 'green';
          yellowTimers[which] = 0;
        } else if (cur === 'green') {
          lights[which] = 'yellow';
          yellowTimers[which] = YELLOW_DUR;
        } else {
          lights[which] = 'red';
          yellowTimers[which] = 0;
        }
        playSwitchFx(lights[which]);
      }

      // Chuyển pha thông minh an toàn (Space): ưu tiên xe cứu thương, nếu không thì xoay EW -> NS -> PED
      function smartSafeSwitch() {
        if (done) return;
        switchCount++;
        const waitingAmb = vehicles
          .filter((v) => !v.passed && v.kind === 'ambulance' && !v.passedStop)
          .sort((a, b) => a.waitRatio - b.waitRatio)[0];

        let target = null;
        if (waitingAmb) {
          target = (waitingAmb.dir === 'E' || waitingAmb.dir === 'W') ? 'ew' : 'ns';
          addNote('Ưu tiên xe cứu thương!', CX, CY - 125, '#fca5a5');
        } else {
          // Chọn pha khác pha hiện tại có đối tượng chờ lâu nhất
          const ewWait = vehicles.filter((v) => !v.passed && !v.passedStop && v.axis === 'ew').reduce((m, v) => max(m, v.waitTime / v.waitMax), 0);
          const nsWait = vehicles.filter((v) => !v.passed && !v.passedStop && v.axis === 'ns').reduce((m, v) => max(m, v.waitTime / v.waitMax), 0);
          const pedWait = peds.filter((p) => !p.passed && !p.crossing).reduce((m, p) => max(m, p.waitTime / p.waitMax), 0);
          const hasEw = cfg.allowDirs.includes('E') || cfg.allowDirs.includes('W');
          const hasNs = cfg.allowDirs.includes('S') || cfg.allowDirs.includes('N');
          const cur = lights.ew === 'green' ? 'ew' : (lights.ns === 'green' ? 'ns' : (lights.ped === 'green' ? 'ped' : 'none'));

          const candidates = [];
          if (hasEw && cur !== 'ew') candidates.push({ k: 'ew', score: ewWait + 0.05 });
          if (hasNs && cur !== 'ns') candidates.push({ k: 'ns', score: nsWait + 0.05 });
          if (cfg.targetPeds > 0 && cur !== 'ped' && pedWait > 0) candidates.push({ k: 'ped', score: pedWait + 0.12 });
          candidates.sort((a, b) => b.score - a.score);
          target = candidates.length ? candidates[0].k : (cur === 'ew' && hasNs ? 'ns' : 'ew');
        }

        // Chuyển các pha khác sang Vàng/Đỏ trước khi bật Xanh pha đích (tránh cắt mặt trong ngã tư)
        for (const ax of ['ew', 'ns']) {
          if (ax !== target) {
            if (lights[ax] === 'green') {
              lights[ax] = 'yellow';
              yellowTimers[ax] = 0.45;
            }
          }
        }
        if (target !== 'ped') lights.ped = 'red';

        const boxBusy = vehicles.some((v) => isClearingIntersection(v));
        const otherActive = (target !== 'ew' && lights.ew !== 'red') || (target !== 'ns' && lights.ns !== 'red');
        if (!boxBusy && !otherActive) {
          lights[target] = 'green';
          yellowTimers[target] = 0;
          pendingSafeTarget = null;
        } else {
          pendingSafeTarget = target;
        }
        playSwitchFx('green');
      }

      // Tạo đối tượng xe theo hướng đi đúng làn bên phải (luật giao thông VN)
      function spawnVehicle(spec) {
        const laneOffset = 34; // Làn bên phải theo chiều tiến
        let x = 0, y = 0, vx = 0, vy = 0;
        if (spec.dir === 'E') {
          // Tây -> Đông (đi sang phải, làn dưới)
          x = -45;
          y = CY + laneOffset;
          vx = 1; vy = 0;
        } else if (spec.dir === 'W') {
          // Đông -> Tây (đi sang trái, làn trên)
          x = 945;
          y = CY - laneOffset;
          vx = -1; vy = 0;
        } else if (spec.dir === 'S') {
          // Bắc -> Nam (đi xuống, làn trái)
          x = CX - laneOffset;
          y = STAGE_TOP - 42;
          vx = 0; vy = 1;
        } else {
          // Nam -> Bắc (đi lên, làn phải)
          x = CX + laneOffset;
          y = STAGE_BOT + 42;
          vx = 0; vy = -1;
        }
        vehicles.push({
          dir: spec.dir,
          axis: (spec.dir === 'E' || spec.dir === 'W') ? 'ew' : 'ns',
          kind: spec.kind,
          speed: spec.speed,
          curSpeed: spec.speed,
          len: spec.len,
          color: spec.color,
          x, y, vx, vy,
          waitTime: 0,
          waitMax: spec.kind === 'ambulance' ? cfg.ambWaitMax : cfg.baseWaitMax,
          waitRatio: 1,
          inBox: false,
          passedStop: false,
          passed: false,
          hornFlash: 0
        });
      }

      function spawnPed(spec) {
        // 4 vạch đi bộ quanh ngã tư
        const cIdx = spec.crossIdx % 4;
        for (let k = 0; k < spec.count; k++) {
          let sx, sy, tx, ty;
          const off = k * 24 - (spec.count - 1) * 12;
          if (cIdx === 0) {
            // Vạch phía Bắc: đi ngang từ trái sang phải
            sx = CX - HALF_R - 22; sy = CY - HALF_R - 26 + off * 0.4;
            tx = CX + HALF_R + 22; ty = sy;
          } else if (cIdx === 1) {
            // Vạch phía Nam: đi ngang từ phải sang trái
            sx = CX + HALF_R + 22; sy = CY + HALF_R + 26 + off * 0.4;
            tx = CX - HALF_R - 22; ty = sy;
          } else if (cIdx === 2) {
            // Vạch phía Tây: đi dọc từ trên xuống dưới
            sx = CX - HALF_R - 26 + off * 0.4; sy = CY - HALF_R - 22;
            tx = sx; ty = CY + HALF_R + 22;
          } else {
            // Vạch phía Đông: đi dọc từ dưới lên trên
            sx = CX + HALF_R + 26 + off * 0.4; sy = CY + HALF_R + 22;
            tx = sx; ty = CY - HALF_R - 22;
          }
          peds.push({
            sx, sy, tx, ty,
            x: sx, y: sy,
            crossIdx: cIdx,
            crossing: false,
            passed: false,
            waitTime: 0,
            waitMax: cfg.pedWaitMax,
            shirtCol: ['#fb7185', '#38bdf8', '#facc15', '#34d399'][(peds.length + k) % 4],
            stepPhase: k * 1.4
          });
        }
      }

      function isPointInIntersection(x, y, pad = 0) {
        return abs(x - CX) < HALF_R + pad && abs(y - CY) < HALF_R + pad;
      }

      function isClearingIntersection(v) {
        if (!v.passedStop || v.passed) return false;
        const proj = (v.x - CX) * v.vx + (v.y - CY) * v.vy;
        return proj < HALF_R + v.len * 0.5 + 8;
      }

      function distToStopLine(v) {
        const stopDist = HALF_R + STOP_PAD;
        if (v.dir === 'E') return (CX - stopDist) - (v.x + v.len * 0.5);
        if (v.dir === 'W') return (v.x - v.len * 0.5) - (CX + stopDist);
        if (v.dir === 'S') return (CY - stopDist) - (v.y + v.len * 0.5);
        return (v.y - v.len * 0.5) - (CY + stopDist);
      }

      function isPastExit(v) {
        if (v.dir === 'E') return v.x > 945;
        if (v.dir === 'W') return v.x < -55;
        if (v.dir === 'S') return v.y > STAGE_BOT + 55;
        return v.y < STAGE_TOP - 55;
      }

      function loseLife(reason, x, y) {
        if (done) return;
        lives = max(0, lives - 1);
        playWarnFx();
        spawnBurst(x, y, '#fb7185', 14);
        addNote(reason, CX, max(130, y - 35), '#fecdd3');
        updateHudLabel();
        if (lives <= 0) {
          done = true;
          ctx.finish(false, {
            summary: reason + ' Hãy chú ý điều phối đèn nhịp nhàng hơn nhé!'
          });
        }
      }

      function checkWin() {
        if (done) return;
        if (vehiclesPassed >= cfg.targetVehicles && pedsPassed >= cfg.targetPeds) {
          done = true;
          const stars = lives >= 3 && timeoutCount === 0 && collisionCount === 0 ? 3 : (lives >= 2 ? 2 : 1);
          ctx.finish(true, {
            stars,
            challengeDone: stars === 3,
            summary: `Tuyệt vời! Đã điều phối an toàn ${vehiclesPassed} xe${pedsPassed ? ' và ' + pedsPassed + ' bạn nhỏ' : ''}!`,
            skills: {
              'Điều phối đèn': { mode: 'max', val: 1 },
              'Nhường cứu thương': ambFastCount
            }
          });
        }
      }

      function stepSim(dt) {
        if (done) return;
        if (crashCooldown > 0) crashCooldown = max(0, crashCooldown - dt);

        // Cập nhật đèn vàng -> đỏ tự động
        for (const ax of ['ew', 'ns']) {
          if (lights[ax] === 'yellow') {
            yellowTimers[ax] -= dt;
            if (yellowTimers[ax] <= 0) {
              lights[ax] = 'red';
              yellowTimers[ax] = 0;
            }
          }
        }
        // Hoàn tất chuyển pha an toàn khi giao lộ đã trống & đèn khác đã đỏ
        if (pendingSafeTarget) {
          const tKey = pendingSafeTarget;
          const otherActive = (tKey !== 'ew' && lights.ew !== 'red') || (tKey !== 'ns' && lights.ns !== 'red');
          const boxBusy = vehicles.some((v) => isClearingIntersection(v));
          if (!otherActive && !boxBusy) {
            lights[tKey] = 'green';
            yellowTimers[tKey] = 0;
            pendingSafeTarget = null;
          }
        }

        // Sinh xe theo hàng đợi
        if (spawnIdx < cfg.queue.length) {
          spawnTimer -= dt;
          if (spawnTimer <= 0) {
            const spec = cfg.queue[spawnIdx];
            // Chỉ sinh khi đầu làn không bị xe khác chắn sát mép
            const dir = spec.dir;
            const blocked = vehicles.some((v) => {
              if (v.passed || v.dir !== dir) return false;
              if (dir === 'E') return v.x < 35;
              if (dir === 'W') return v.x > 870;
              if (dir === 'S') return v.y < STAGE_TOP + 38;
              return v.y > STAGE_BOT - 38;
            });
            if (!blocked) {
              spawnVehicle(spec);
              spawnIdx++;
              spawnTimer = spawnIdx < cfg.queue.length ? cfg.queue[spawnIdx].delay : 99;
            } else {
              spawnTimer = 0.35;
            }
          }
        }

        // Sinh học sinh
        pedElapsed += dt;
        while (pedSpawnIdx < cfg.pedQueue.length && pedElapsed >= cfg.pedQueue[pedSpawnIdx].delay) {
          spawnPed(cfg.pedQueue[pedSpawnIdx]);
          pedSpawnIdx++;
        }

        // Cập nhật học sinh qua đường
        for (const p of peds) {
          if (p.passed) continue;
          const canWalk = lights.ped === 'green' && lights.ew !== 'green' && lights.ns !== 'green';
          if (!p.crossing) {
            if (canWalk) {
              // Không có xe nào còn đang cắt qua hoặc chuẩn bị vào ngã tư
              const carNearBox = vehicles.some((v) => isClearingIntersection(v));
              if (!carNearBox) {
                p.crossing = true;
              }
            } else {
              p.waitTime += dt;
              if (p.waitTime >= p.waitMax) {
                timeoutCount++;
                p.waitTime = p.waitMax * 0.35;
                loseLife('Bạn nhỏ đợi qua đường quá lâu!', p.x, p.y);
                if (done) return;
              }
            }
          }
          if (p.crossing) {
            const dx = p.tx - p.x;
            const dy = p.ty - p.y;
            const dist = hypot(dx, dy);
            const walkSpeed = 108;
            p.stepPhase += dt * 11;
            if (dist <= walkSpeed * dt + 2) {
              p.x = p.tx;
              p.y = p.ty;
              p.passed = true;
              pedsPassed++;
              playPassFx(false);
              spawnBurst(p.x, p.y, '#86efac', 8);
              addNote('Qua đường an toàn! +1', p.x, p.y - 20, '#86efac');
              updateHudLabel();
              checkWin();
              if (done) return;
            } else {
              p.x += (dx / dist) * walkSpeed * dt;
              p.y += (dy / dist) * walkSpeed * dt;
            }
          }
        }

        // Cập nhật từng xe
        for (const v of vehicles) {
          if (v.passed) continue;
          const lightState = lights[v.axis];
          const dStop = distToStopLine(v);
          if (dStop < -10 && lightState === 'green' && lights.ped !== 'green') {
            v.passedStop = true;
          }
          v.inBox = isPointInIntersection(v.x, v.y, 4);

          // Kiểm tra xe phía trước cùng hướng
          let gapAhead = 999;
          for (const other of vehicles) {
            if (other === v || other.passed || other.dir !== v.dir) continue;
            const dAlong = (other.x - v.x) * v.vx + (other.y - v.y) * v.vy;
            if (dAlong > 0) {
              const clearGap = dAlong - (v.len * 0.5 + other.len * 0.5);
              if (clearGap < gapAhead) gapAhead = clearGap;
            }
          }

          let mustStop = false;
          // Dừng trước vạch nếu chưa vượt vạch lúc đèn xanh và hiện đang đỏ/vàng/đi bộ xanh
          if (!v.passedStop) {
            const redOrYellow = lightState === 'red' || lightState === 'yellow' || lights.ped === 'green';
            if (redOrYellow && dStop <= 26) {
              mustStop = true;
            }
          }
          // Dừng giữ khoảng cách với xe trước
          if (gapAhead <= 16) {
            mustStop = true;
          }

          if (mustStop) {
            v.curSpeed = max(0, v.curSpeed - 1400 * dt);
            v.waitTime += dt;
            v.waitRatio = max(0, 1 - v.waitTime / v.waitMax);
            if (v.kind === 'ambulance') v.hornFlash += dt * 8;
            if (v.waitTime >= v.waitMax) {
              timeoutCount++;
              v.waitTime = v.waitMax * 0.45;
              const msg = v.kind === 'ambulance'
                ? 'Xe cứu thương phải chờ quá lâu!'
                : 'Xe chờ đèn đỏ quá lâu bị ùn tắc!';
              loseLife(msg, v.x, v.y);
              if (done) return;
              // Nếu xe cứu thương hết kiên nhẫn, tự mở thông nhẹ để không kẹt tiếp
              if (v.kind === 'ambulance') {
                v.passedStop = true;
              }
            }
          } else {
            v.curSpeed = min(v.speed, v.curSpeed + 360 * dt);
            if (v.waitTime > 0 && v.passedStop) {
              v.waitRatio = 1;
            }
          }

          v.x += v.vx * v.curSpeed * dt;
          v.y += v.vy * v.curSpeed * dt;

          if (isPastExit(v)) {
            v.passed = true;
            vehiclesPassed++;
            if (v.kind === 'ambulance' && v.waitTime <= 3.6) {
              ambFastCount++;
              addNote('Nhường xe cứu thương chuẩn!', CX, CY - 135, '#93c5fd');
            }
            playPassFx(v.kind === 'ambulance');
            updateHudLabel();
            checkWin();
            if (done) return;
          }
        }

        // Kiểm tra va chạm giữa xe hai trục cắt nhau trong ngã tư
        if (crashCooldown <= 0) {
          for (let i = 0; i < vehicles.length; i++) {
            const a = vehicles[i];
            if (a.passed || !isPointInIntersection(a.x, a.y, -4)) continue;
            for (let j = i + 1; j < vehicles.length; j++) {
              const b = vehicles[j];
              if (b.passed || a.axis === b.axis || !isPointInIntersection(b.x, b.y, -4)) continue;
              if (hypot(a.x - b.x, a.y - b.y) < 34) {
                collisionCount++;
                crashCooldown = 1.6;
                // Dừng tạm xe trục có đèn đỏ, nếu cả hai đều xanh thì cho một bên lùi nhẹ ra ngoài vạch
                if (lights[a.axis] !== 'green') {
                  a.x -= a.vx * 36; a.y -= a.vy * 36; a.passedStop = false;
                } else {
                  b.x -= b.vx * 36; b.y -= b.vy * 36; b.passedStop = false;
                }
                lights.ew = 'red'; lights.ns = 'red';
                yellowTimers.ew = 0; yellowTimers.ns = 0;
                loseLife('Hai hướng cùng chạy gây va chạm!', (a.x + b.x) / 2, (a.y + b.y) / 2);
                if (done) return;
                break;
              }
            }
            if (crashCooldown > 0) break;
          }
        }

        // Hạt & chữ nổi
        for (let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i];
          p.life -= dt;
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          if (p.life <= 0) particles.splice(i, 1);
        }
        for (let i = popNotes.length - 1; i >= 0; i--) {
          const n = popNotes[i];
          n.life -= dt;
          n.y -= 18 * dt;
          if (n.life <= 0) popNotes.splice(i, 1);
        }
      }

      // --- VẼ ĐỒ HỌA TOP-DOWN SẮC NÉT ---
      function drawEnvironment() {
        // Nền cỏ xanh công viên 4 góc
        box(0, STAGE_TOP, 940, STAGE_BOT - STAGE_TOP, 0, '#4ade80');
        // Lối đi & gạch lát vỉa hè quanh 4 góc
        const corners = [
          [0, STAGE_TOP, CX - HALF_R, CY - HALF_R - STAGE_TOP],
          [CX + HALF_R, STAGE_TOP, 940 - (CX + HALF_R), CY - HALF_R - STAGE_TOP],
          [0, CY + HALF_R, CX - HALF_R, STAGE_BOT - (CY + HALF_R)],
          [CX + HALF_R, CY + HALF_R, 940 - (CX + HALF_R), STAGE_BOT - (CY + HALF_R)]
        ];
        corners.forEach(([x, y, w, h], idx) => {
          box(x, y, w, h, 0, '#86efac');
          box(x + 8, y + 8, w - 16, h - 16, 18, '#22c55e', '#15803d', 2);
          // Vỉa hè đá xám nhạt sát mép đường
          const curb = 16;
          if (idx === 0) {
            box(x + w - curb, y, curb, h, 0, '#cbd5e1');
            box(x, y + h - curb, w, curb, 0, '#cbd5e1');
          } else if (idx === 1) {
            box(x, y, curb, h, 0, '#cbd5e1');
            box(x, y + h - curb, w, curb, 0, '#cbd5e1');
          } else if (idx === 2) {
            box(x + w - curb, y, curb, h, 0, '#cbd5e1');
            box(x, y, w, curb, 0, '#cbd5e1');
          } else {
            box(x, y, curb, h, 0, '#cbd5e1');
            box(x, y, w, curb, 0, '#cbd5e1');
          }
        });

        // Mái trường học dễ thương ở góc trên trái & cây xanh ở 4 góc
        box(44, 114, 175, 112, 14, '#fef3c7', '#d97706', 3);
        box(54, 122, 155, 42, 8, '#ef4444', '#b91c1c', 2);
        txt('TRƯỜNG HỌC', 132, 143, 15, '#ffffff');
        box(98, 176, 68, 34, 8, '#fde68a', '#b45309', 2);
        txt('Cổng A', 132, 193, 13, '#78350f');

        // Bãi đỗ công viên ở góc dưới phải
        box(CX + HALF_R + 48, CY + HALF_R + 36, 180, 110, 22, '#bbf7d0', '#16a34a', 2.5);
        oval(CX + HALF_R + 138, CY + HALF_R + 91, 46, 30, '#38bdf8', '#0284c7', 2.5);

        // Cây xanh tán tròn ở các góc
        const trees = [
          [290, 150, 28], [340, 200, 22], [75, 250, 24],
          [660, 148, 26], [820, 190, 30], [740, 232, 22],
          [92, 540, 28], [260, 565, 25], [338, 520, 22],
          [855, 565, 26]
        ];
        trees.forEach(([tx, ty, tr]) => {
          oval(tx + 4, ty + 5, tr, tr, '#14532d44');
          oval(tx, ty, tr, tr, '#16a34a', '#14532d', 2.5);
          oval(tx - tr * 0.22, ty - tr * 0.22, tr * 0.55, tr * 0.55, '#4ade80');
        });

        // Mặt đường nhựa 2 trục
        box(0, CY - HALF_R, 940, ROAD_W, 0, '#334155');
        box(CX - HALF_R, STAGE_TOP, ROAD_W, STAGE_BOT - STAGE_TOP, 0, '#334155');
        // Tâm ngã tư
        box(CX - HALF_R, CY - HALF_R, ROAD_W, ROAD_W, 0, '#3b485c');

        // Vạch chia làn nét đứt vàng ở giữa hai chiều
        c.strokeStyle = '#facc15';
        c.lineWidth = 4;
        c.setLineDash([18, 14]);
        c.beginPath();
        c.moveTo(0, CY); c.lineTo(CX - HALF_R - 46, CY);
        c.moveTo(CX + HALF_R + 46, CY); c.lineTo(940, CY);
        c.moveTo(CX, STAGE_TOP); c.lineTo(CX, CY - HALF_R - 46);
        c.moveTo(CX, CY + HALF_R + 46); c.lineTo(CX, STAGE_BOT);
        c.stroke();
        c.setLineDash([]);

        // 4 Vạch kẻ người đi bộ (Zebra crossing)
        const pedGreen = lights.ped === 'green';
        const stripeCol = pedGreen ? '#bef264' : '#f8fafc';
        // Bắc & Nam
        for (let sx = CX - HALF_R + 10; sx <= CX + HALF_R - 22; sx += 22) {
          box(sx, CY - HALF_R - 38, 12, 32, 3, stripeCol);
          box(sx, CY + HALF_R + 6, 12, 32, 3, stripeCol);
        }
        // Tây & Đông
        for (let sy = CY - HALF_R + 10; sy <= CY + HALF_R - 22; sy += 22) {
          box(CX - HALF_R - 38, sy, 32, 12, 3, stripeCol);
          box(CX + HALF_R + 6, sy, 32, 12, 3, stripeCol);
        }

        // Vạch dừng xe màu trắng
        const stopDist = HALF_R + STOP_PAD;
        box(CX - stopDist - 4, CY + 6, 6, HALF_R - 10, 2, '#ffffffcc');
        box(CX + stopDist - 2, CY - HALF_R + 4, 6, HALF_R - 10, 2, '#ffffffcc');
        box(CX - HALF_R + 4, CY - stopDist - 4, HALF_R - 10, 6, 2, '#ffffffcc');
        box(CX + 6, CY + stopDist - 2, HALF_R - 10, 6, 2, '#ffffffcc');
      }

      function drawTrafficPole(x, y, state, labelText, assistHighlight) {
        if (assistHighlight) {
          const pulse = 32 + sin(t * 7) * 4;
          oval(x, y, pulse, pulse, '#facc1544', '#fde047', 2.5);
        }
        box(x - 15, y - 34, 30, 68, 10, '#0f172a', '#e2e8f0', 2);
        const cols = ['red', 'yellow', 'green'];
        cols.forEach((col, i) => {
          const ly = y - 19 + i * 19;
          const on = state === col;
          const hex = col === 'red' ? '#ef4444' : (col === 'yellow' ? '#facc15' : '#22c55e');
          const offHex = col === 'red' ? '#450a0a' : (col === 'yellow' ? '#422006' : '#052e16');
          oval(x, ly, 7.5, 7.5, on ? hex : offHex, on ? '#ffffff' : '#334155', 1.4);
          if (on) oval(x, ly, 12, 12, hex + '44');
        });
        box(x - 22, y + 36, 44, 18, 9, '#09385c', '#bae6fd', 1.5);
        txt(labelText, x, y + 45, 11, '#fde047');
      }

      function drawPedSignal(x, y, state, assistHighlight) {
        if (assistHighlight) {
          oval(x, y, 26 + sin(t * 7) * 3, 26 + sin(t * 7) * 3, '#4ade8044', '#86efac', 2.5);
        }
        box(x - 16, y - 16, 32, 32, 9, '#0f172a', '#e2e8f0', 2);
        const on = state === 'green';
        oval(x, y, 10, 10, on ? '#22c55e' : '#7f1d1d', '#ffffff', 1.2);
        txt(on ? 'ĐI' : 'DỪNG', x, y + 25, 11, on ? '#bbf7d0' : '#fecaca', '#0f172a');
      }

      function drawVehicle(v) {
        const ang = v.dir === 'E' ? 0 : (v.dir === 'W' ? PI : (v.dir === 'S' ? PI / 2 : -PI / 2));
        at(v.x, v.y, 1, ang);

        // Bóng đổ
        box(-v.len * 0.5 + 3, -15, v.len, 32, 8, '#00000033');

        if (v.kind === 'bike') {
          // Xe đạp nhỏ xinh + người đội mũ bảo hiểm
          box(-14, -3, 28, 6, 3, '#cbd5e1', '#334155', 1.5);
          box(5, -10, 4, 20, 2, '#94a3b8');
          oval(-2, 0, 8, 9, '#38bdf8', '#0f172a', 1.8);
          oval(1, 0, 5.5, 5.5, '#facc15', '#78350f', 1.5); // Mũ bảo hiểm vàng
        } else if (v.kind === 'bus') {
          // Xe buýt trường học màu vàng
          box(-31, -17, 62, 34, 8, '#facc15', '#854d0e', 2.5);
          box(14, -13, 12, 26, 4, '#bae6fd', '#0369a1', 1.5); // Kính lái
          box(-24, -12, 32, 24, 5, '#fef08a', '#ca8a04', 1.5); // Nóc
          box(-18, -8, 20, 16, 3, '#f59e0b');
          oval(29, -11, 3, 3, '#fef9c3');
          oval(29, 11, 3, 3, '#fef9c3');
        } else if (v.kind === 'ambulance') {
          // Xe cứu thương nhấp nháy còi ưu tiên
          box(-25, -16, 50, 32, 8, '#ffffff', '#dc2626', 2.5);
          box(11, -12, 10, 24, 3, '#7dd3fc', '#0284c7', 1.5);
          // Dải đỏ & chữ thập đỏ trên nóc
          box(-25, -4, 16, 8, 2, '#ef4444');
          box(-12, -8, 12, 16, 3, '#fee2e2');
          box(-8, -6, 4, 12, 1, '#dc2626');
          box(-12, -2, 12, 4, 1, '#dc2626');
          // Đèn còi chớp đỏ - xanh dương liên tục
          const flashRed = Math.floor(t * 9) % 2 === 0;
          oval(2, -7, 4.5, 4.5, flashRed ? '#ef4444' : '#3b82f6', '#ffffff', 1);
          oval(2, 7, 4.5, 4.5, flashRed ? '#3b82f6' : '#ef4444', '#ffffff', 1);
          oval(2, 0, 16 + sin(t * 14) * 4, 16 + sin(t * 14) * 4, flashRed ? '#ef444433' : '#3b82f633');
        } else {
          // Ô tô con nhiều màu
          box(-22, -14, 44, 28, 8, v.color, '#0f172a', 2.2);
          box(5, -11, 10, 22, 3, '#bae6fd', '#0f172a', 1.3);
          box(-13, -10, 16, 20, 4, '#ffffff44');
          oval(20, -9, 2.5, 2.5, '#fef08a');
          oval(20, 9, 2.5, 2.5, '#fef08a');
        }
        end();

        // Thanh kiên nhẫn khi xe đang phải dừng chờ
        if (v.curSpeed < 10 && !v.passedStop) {
          const bw = 38;
          const pct = max(0, min(1, 1 - v.waitTime / v.waitMax));
          const barCol = pct > 0.45 ? '#4ade80' : (pct > 0.25 ? '#facc15' : '#ef4444');
          box(v.x - bw / 2, v.y - 28, bw, 7, 3.5, '#0f172acc', '#ffffff', 1);
          if (pct > 0.04) box(v.x - bw / 2 + 1, v.y - 27, (bw - 2) * pct, 5, 2.5, barCol);
          if (v.kind === 'ambulance') {
            txt('ƯU TIÊN!', v.x, v.y - 38, 12, '#fef08a', '#b91c1c');
          }
        }
      }

      function drawPed(p) {
        if (p.passed) return;
        const bob = p.crossing ? sin(p.stepPhase) * 2.5 : abs(sin(t * 5)) * 1.5;
        at(p.x, p.y - bob);
        oval(0, 7, 10, 5, '#00000033');
        box(-7, -2, 14, 10, 4, '#f97316', '#7c2d12', 1.5); // Ba lô
        oval(0, -1, 9, 8, p.shirtCol, '#0f172a', 1.8);
        oval(0, -4, 6.5, 6.5, '#fde68a', '#78350f', 1.5); // Đầu / mũ
        oval(0, -6, 5, 3, '#3b82f6');
        end();

        if (!p.crossing) {
          const pct = max(0, min(1, 1 - p.waitTime / p.waitMax));
          box(p.x - 16, p.y - 23, 32, 6, 3, '#0f172acc', '#ffffff', 1);
          box(p.x - 15, p.y - 22, 30 * pct, 4, 2, pct > 0.35 ? '#4ade80' : '#ef4444');
          txt('Qua đường!', p.x, p.y - 33, 11, '#ffffff', '#0f172a');
        }
      }

      function drawControlPanel() {
        // Bảng điều khiển bên phải (x: 942..1268, y: 96..628)
        box(942, 96, 326, 532, 22, '#07365af2', '#7dd3fc', 2.5);
        txt('TRẠM ĐIỀU PHỐI', 1105, 126, 20, '#fde047');
        txt(`Màn ${lv.num} • Chặng ${lv.stage}`, 1105, 152, 14, '#bae6fd');

        // Nút 3 đèn + nút an toàn
        const neededAxis = (() => {
          if (!ctx.assist && !lv.isSafeIntro) return null;
          const amb = vehicles.find((v) => !v.passed && !v.passedStop && v.kind === 'ambulance');
          if (amb) return amb.axis;
          const pedWait = peds.some((p) => !p.passed && !p.crossing);
          if (pedWait && lights.ew !== 'green' && lights.ns !== 'green') return 'ped';
          const waitingVeh = vehicles.find((v) => !v.passed && !v.passedStop);
          return waitingVeh ? waitingVeh.axis : null;
        })();

        for (const [key, b] of Object.entries(BUTTONS)) {
          let bg = '#0f4c75';
          let bd = '#7dd3fc';
          let statusTxt = '';
          let dotCol = '#94a3b8';

          if (key === 'ew' || key === 'ns' || key === 'ped') {
            const st = lights[key];
            dotCol = st === 'green' ? '#22c55e' : (st === 'yellow' ? '#facc15' : '#ef4444');
            statusTxt = st === 'green' ? 'ĐANG XANH (ĐI)' : (st === 'yellow' ? 'ĐÈN VÀNG' : 'ĐANG ĐỎ (DỪNG)');
            bg = st === 'green' ? '#064e3b' : (st === 'yellow' ? '#713f12' : '#450a0a');
            bd = neededAxis === key ? '#fde047' : dotCol;
          } else {
            bg = '#0284c7';
            bd = '#bae6fd';
            statusTxt = 'Tự chuyển pha / Nhường cứu thương';
          }

          box(b.x, b.y + 4, b.w, b.h, 18, '#021c33');
          box(b.x, b.y, b.w, b.h, 18, bg, bd, neededAxis === key ? 4 : 2.5);

          if (key !== 'pri') {
            oval(b.x + 30, b.y + b.h / 2, 15, 15, dotCol, '#ffffff', 2.2);
            txt(b.label, b.x + 150, b.y + 29, 17, '#ffffff');
            txt(statusTxt, b.x + 150, b.y + 56, 13, dotCol === '#22c55e' ? '#86efac' : '#fde68a');
            box(b.x + b.w - 36, b.y + 10, 26, 22, 8, '#09385c', '#bae6fd', 1.2);
            txt(b.key, b.x + b.w - 23, b.y + 21, 12, '#fde047');
          } else {
            txt(b.label, b.x + b.w / 2, b.y + 26, 17, '#ffffff');
            txt(statusTxt, b.x + b.w / 2, b.y + 52, 12, '#e0f2fe');
          }
        }

        // Khung tim & tiến độ ở đáy bảng
        box(966, 584, 280, 34, 14, '#052742', '#38bdf866', 1.5);
        for (let i = 0; i < 3; i++) {
          txt(i < lives ? '♥' : '♡', 1004 + i * 26, 601, 20, i < lives ? '#fb7185' : '#64748b');
        }
        txt(`Xe: ${vehiclesPassed}/${cfg.targetVehicles}`, 1168, 601, 16, '#fde047');
      }

      function draw(dt) {
        simAcc += min(0.05, dt || 0);
        t += dt || 0;
        const FIXED = 1 / 60;
        while (simAcc >= FIXED) {
          simAcc -= FIXED;
          stepSim(FIXED);
          if (done) break;
        }

        drawEnvironment();

        // Xe và học sinh
        for (const p of peds) drawPed(p);
        for (const v of vehicles) if (!v.passed) drawVehicle(v);

        // Trụ đèn trực quan tại ngã tư
        const needEw = (ctx.assist || lv.isSafeIntro) && lights.ew !== 'green' && vehicles.some((v) => !v.passed && !v.passedStop && v.axis === 'ew');
        const needNs = (ctx.assist || lv.isSafeIntro) && lights.ns !== 'green' && vehicles.some((v) => !v.passed && !v.passedStop && v.axis === 'ns');
        const needPed = (ctx.assist || lv.isSafeIntro) && lights.ped !== 'green' && peds.some((p) => !p.passed && !p.crossing);

        drawTrafficPole(CX - HALF_R - 32, CY - HALF_R - 32, lights.ew, 'Đ-T [1]', needEw);
        drawTrafficPole(CX + HALF_R + 32, CY + HALF_R + 32, lights.ew, 'Đ-T [1]', needEw);
        if (cfg.allowDirs.includes('S') || cfg.allowDirs.includes('N')) {
          drawTrafficPole(CX + HALF_R + 32, CY - HALF_R - 32, lights.ns, 'B-N [2]', needNs);
          drawTrafficPole(CX - HALF_R - 32, CY + HALF_R + 32, lights.ns, 'B-N [2]', needNs);
        }
        if (cfg.targetPeds > 0) {
          drawPedSignal(CX - HALF_R - 72, CY + HALF_R + 28, lights.ped, needPed);
          drawPedSignal(CX + HALF_R + 72, CY - HALF_R - 28, lights.ped, needPed);
        }

        // Hạt & ghi chú
        for (const ptc of particles) {
          c.globalAlpha = max(0, ptc.life / ptc.maxLife);
          oval(ptc.x, ptc.y, ptc.r, ptc.r, ptc.col);
        }
        c.globalAlpha = 1;

        for (const nt of popNotes) {
          c.globalAlpha = min(1, nt.life * 1.4);
          txt(nt.msg, nt.x, nt.y, 18, nt.col, '#0f172a');
        }
        c.globalAlpha = 1;

        drawControlPanel();
      }

      function tap(x, y) {
        if (done) return;
        for (const [key, b] of Object.entries(BUTTONS)) {
          if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) {
            if (key === 'pri') smartSafeSwitch();
            else toggleLight(key);
            return;
          }
        }
        for (const h of POLE_HOTSPOTS) {
          if (hypot(x - h.x, y - h.y) <= h.r + 14) {
            toggleLight(h.kind);
            return;
          }
        }
      }

      function onkeydown(e) {
        if (done) return;
        const k = (e.key || '').toLowerCase();
        if (k === '1') toggleLight('ew');
        else if (k === '2') toggleLight('ns');
        else if (k === '3') toggleLight('ped');
        else if (k === ' ' || k === 'enter') smartSafeSwitch();
      }

      updateHudLabel();

      return {
        draw,
        tap,
        move() {},
        onkeydown,
        onkeyup() {},
        key(k) { onkeydown({ key: k }); },
        cancel() {},
        onblur() {},
        onResume() {},
        debugState() {
          return {
            levelNum: lv.num,
            levelCode: lv.code,
            lives,
            lights: { ...lights },
            vehiclesPassed,
            targetVehicles: cfg.targetVehicles,
            pedsPassed,
            targetPeds: cfg.targetPeds,
            activeVehicles: vehicles.filter((v) => !v.passed).length,
            activePeds: peds.filter((p) => !p.passed).length,
            switchCount,
            collisionCount,
            timeoutCount,
            done
          };
        }
      };
    }
  });
})();

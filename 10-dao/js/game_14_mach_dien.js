/* ============================================================================
 * ĐẢO 15 (GAME 14) — XƯỞNG ĐÈN PIN ĐIỆN
 * Lắp mạch điện kín, chất dẫn/cách điện, công tắc & cầu chì chống đoản mạch
 * Đủ 50 vòng (num: 1..50, stage: 1..5) — Tương thích 100% 10-dao/man.html
 * ============================================================================ */
(() => {
  'use strict';

  const GAME_ID = 14;
  const STAGE_TOP = 90;
  const STAGE_BOT = 635;

  // Bitmask 4 hướng kết nối: Bắc=1, Đông=2, Nam=4, Tây=8
  const DIR_N = 1;
  const DIR_E = 2;
  const DIR_S = 4;
  const DIR_W = 8;
  const DIRS = [
    { bit: DIR_N, opp: DIR_S, dx: 0, dy: -1 },
    { bit: DIR_E, opp: DIR_W, dx: 1, dy: 0 },
    { bit: DIR_S, opp: DIR_N, dx: 0, dy: 1 },
    { bit: DIR_W, opp: DIR_E, dx: -1, dy: 0 }
  ];

  // Hình dạng dây chuẩn tại rot = 0
  const SHAPE_BASE_MASK = {
    I: DIR_W | DIR_E,                  // Ngang (0: W-E, 1: N-S)
    L: DIR_N | DIR_E,                  // Góc phải trên
    T: DIR_W | DIR_N | DIR_E,          // Ngã ba hướng lên
    X: DIR_N | DIR_E | DIR_S | DIR_W   // Ngã tư
  };

  // Chất liệu cho khe lắp thanh dẫn
  const MATERIALS = ['none', 'copper', 'wood', 'plastic'];
  const MATERIAL_INFO = {
    none:    { name: 'Khe trống',  conducts: false, col: '#1e293b', border: '#64748b', tag: 'Trống' },
    copper:  { name: 'Thanh Đồng', conducts: true,  col: '#d97706', border: '#fde68a', tag: 'Đồng' },
    wood:    { name: 'Thanh Gỗ',   conducts: false, col: '#92400e', border: '#fbbf24', tag: 'Gỗ' },
    plastic: { name: 'Thanh Nhựa', conducts: false, col: '#0284c7', border: '#7dd3fc', tag: 'Nhựa' }
  };

  if (typeof names !== 'undefined' && Array.isArray(names)) {
    names[GAME_ID] = 'Xưởng đèn pin điện';
  }
  if (typeof defaultHints !== 'undefined' && Array.isArray(defaultHints)) {
    defaultHints[GAME_ID] = 'Chạm ô dây để xoay 90° • Bật công tắc • Lắp thanh Đồng dẫn điện, tránh đoản mạch!';
  }

  function rotMask(mask, rot) {
    let m = mask & 15;
    const steps = ((rot % 4) + 4) % 4;
    for (let i = 0; i < steps; i++) {
      let nm = 0;
      if (m & DIR_N) nm |= DIR_E;
      if (m & DIR_E) nm |= DIR_S;
      if (m & DIR_S) nm |= DIR_W;
      if (m & DIR_W) nm |= DIR_N;
      m = nm;
    }
    return m;
  }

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

  function sfxClick() { playTone(560, 0.07, 'triangle', 0.09); }
  function sfxSwitch(on) { playTone(on ? 680 : 380, 0.09, 'square', 0.08); }
  function sfxCopper() { playTone(740, 0.1, 'sine', 0.1); }
  function sfxInsulator() { playTone(260, 0.09, 'triangle', 0.08); }
  function sfxShort() {
    playTone(170, 0.16, 'sawtooth', 0.11);
    setTimeout(() => playTone(130, 0.2, 'sawtooth', 0.1), 85);
  }
  function sfxLit() {
    playTone(587.33, 0.1, 'sine', 0.11);
    setTimeout(() => playTone(880, 0.16, 'triangle', 0.12), 70);
  }

  // Trả về các cổng kết nối đang dẫn điện của 1 ô (trừ battery và bulb được xử lý 2 cực riêng)
  function cellWireMask(cell) {
    if (!cell || cell.type === 'empty' || cell.type === 'wall') return 0;
    if (cell.type === 'wire') {
      return rotMask(SHAPE_BASE_MASK[cell.shape] || 0, cell.rot || 0);
    }
    if (cell.type === 'switch') {
      if (!cell.closed) return 0;
      return rotMask(DIR_W | DIR_E, cell.rot || 0);
    }
    if (cell.type === 'slot') {
      if (cell.material !== 'copper') return 0;
      return rotMask(DIR_W | DIR_E, cell.rot || 0);
    }
    if (cell.type === 'fuse') {
      if (cell.blown) return 0;
      return rotMask(DIR_W | DIR_E, cell.rot || 0);
    }
    return 0;
  }

  // Phân tích mạch điện bằng BFS gộp cụm đẳng thế + Giải điện thế mạch
  function evaluateCircuit(grid, rows, cols) {
    const portNet = new Int32Array(rows * cols * 4).fill(-1);
    const netNodes = []; // Mỗi net là danh sách { r, c, dirBit }
    let batPos = null;
    const bulbs = [];

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const cell = grid[r][c];
        if (!cell) continue;
        if (cell.type === 'battery') batPos = { r, c, cell };
        else if (cell.type === 'bulb') bulbs.push({ r, c, cell });
      }
    }

    if (!batPos) {
      return {
        shortCircuit: false,
        litBulbs: [],
        allLit: false,
        portNet,
        energizedNets: new Set(),
        plusReachNets: new Set(),
        minusReachNets: new Set(),
        shortPathCells: new Set()
      };
    }

    const pDir = batPos.cell.plusDir;   // bitmask đơn: DIR_N/E/S/W
    const mDir = batPos.cell.minusDir;  // bitmask đơn

    function portIndex(r, c, bit) {
      const dIdx = bit === DIR_N ? 0 : bit === DIR_E ? 1 : bit === DIR_S ? 2 : 3;
      return (r * cols + c) * 4 + dIdx;
    }

    function cellPorts(cell) {
      if (!cell) return [];
      if (cell.type === 'battery') return [cell.plusDir, cell.minusDir];
      if (cell.type === 'bulb') {
        const m = rotMask(DIR_W | DIR_E, cell.rot || 0);
        return DIRS.filter((d) => (m & d.bit) !== 0).map((d) => d.bit);
      }
      const wm = cellWireMask(cell);
      return DIRS.filter((d) => (wm & d.bit) !== 0).map((d) => d.bit);
    }

    // BFS gộp các cổng nối thông bằng dây dẫn/công tắc đóng/thanh đồng/cầu chì còn nguyên
    let netCount = 0;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const cell = grid[r][c];
        const ports = cellPorts(cell);
        for (const pBit of ports) {
          const pIdx = portIndex(r, c, pBit);
          if (portNet[pIdx] !== -1) continue;

          const nid = netCount++;
          const members = [];
          const q = [{ r, c, bit: pBit }];
          portNet[pIdx] = nid;

          while (q.length > 0) {
            const cur = q.shift();
            members.push(cur);
            const curCell = grid[cur.r][cur.c];

            // 1. Nối nội bộ bên trong ô nếu ô là dây/công tắc đóng/đồng/cầu chì
            const wm = cellWireMask(curCell);
            if (wm & cur.bit) {
              for (const d of DIRS) {
                if (wm & d.bit) {
                  const idx2 = portIndex(cur.r, cur.c, d.bit);
                  if (portNet[idx2] === -1) {
                    portNet[idx2] = nid;
                    q.push({ r: cur.r, c: cur.c, bit: d.bit });
                  }
                }
              }
            }

            // 2. Nối sang ô hàng xóm qua cạnh tiếp xúc
            const dInfo = DIRS.find((d) => d.bit === cur.bit);
            if (dInfo) {
              const nr = cur.r + dInfo.dy;
              const nc = cur.c + dInfo.dx;
              if (nr >= 0 && nr < rows && nc >= 0 && nc < cols) {
                const nbCell = grid[nr][nc];
                const nbPorts = cellPorts(nbCell);
                if (nbPorts.includes(dInfo.opp)) {
                  const nbIdx = portIndex(nr, nc, dInfo.opp);
                  if (portNet[nbIdx] === -1) {
                    portNet[nbIdx] = nid;
                    q.push({ r: nr, c: nc, bit: dInfo.opp });
                  }
                }
              }
            }
          }
          netNodes.push(members);
        }
      }
    }

    const netPlus = portNet[portIndex(batPos.r, batPos.c, pDir)];
    const netMinus = portNet[portIndex(batPos.r, batPos.c, mDir)];
    const shortCircuit = netPlus !== -1 && netPlus === netMinus;

    const shortPathCells = new Set();
    if (shortCircuit) {
      // BFS tìm đường nối tắt ngắn nhất giữa cực + và cực - để vẽ cảnh báo đoản mạch
      const prev = new Map();
      const startD = DIRS.find((d) => d.bit === pDir);
      const endD = DIRS.find((d) => d.bit === mDir);
      const sr = batPos.r + startD.dy, sc = batPos.c + startD.dx;
      const tr = batPos.r + endD.dy, tc = batPos.c + endD.dx;
      const key = (r, c) => r + ',' + c;
      if (sr >= 0 && sr < rows && sc >= 0 && sc < cols) {
        const bfsQ = [{ r: sr, c: sc }];
        prev.set(key(sr, sc), null);
        while (bfsQ.length > 0) {
          const cur = bfsQ.shift();
          if (cur.r === tr && cur.c === tc) break;
          const wm = cellWireMask(grid[cur.r][cur.c]);
          for (const d of DIRS) {
            if (!(wm & d.bit)) continue;
            const nr = cur.r + d.dy, nc = cur.c + d.dx;
            if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) continue;
            const nWm = cellWireMask(grid[nr][nc]);
            if (!(nWm & d.opp)) continue;
            const nk = key(nr, nc);
            if (!prev.has(nk)) {
              prev.set(nk, key(cur.r, cur.c));
              bfsQ.push({ r: nr, c: nc });
            }
          }
        }
        let curK = key(tr, tc);
        if (prev.has(curK)) {
          while (curK) {
            shortPathCells.add(curK);
            curK = prev.get(curK);
          }
        } else {
          for (const m of netNodes[netPlus] || []) shortPathCells.add(key(m.r, m.c));
        }
      }
      return {
        shortCircuit: true,
        litBulbs: [],
        allLit: false,
        portNet,
        energizedNets: new Set(),
        plusReachNets: new Set([netPlus]),
        minusReachNets: new Set([netMinus]),
        shortPathCells
      };
    }

    // Tạo đồ thị giữa các cụm dây qua các Bóng Đèn
    const bulbEdges = [];
    const adj = Array.from({ length: netCount }, () => []);
    bulbs.forEach((b, idx) => {
      const m = rotMask(DIR_W | DIR_E, b.cell.rot || 0);
      const ports = DIRS.filter((d) => (m & d.bit) !== 0).map((d) => d.bit);
      if (ports.length === 2) {
        const n1 = portNet[portIndex(b.r, b.c, ports[0])];
        const n2 = portNet[portIndex(b.r, b.c, ports[1])];
        bulbEdges.push({ idx, r: b.r, c: b.c, n1, n2 });
        if (n1 !== -1 && n2 !== -1 && n1 !== n2) {
          adj[n1].push({ to: n2, bulbIdx: idx });
          adj[n2].push({ to: n1, bulbIdx: idx });
        }
      }
    });

    // Tìm các cụm nối được tới + và tới - qua đồ thị bóng đèn
    const plusReachNets = new Set();
    const minusReachNets = new Set();
    if (netPlus !== -1) {
      const q = [netPlus];
      plusReachNets.add(netPlus);
      while (q.length) {
        const u = q.shift();
        for (const e of adj[u]) {
          if (!plusReachNets.has(e.to)) { plusReachNets.add(e.to); q.push(e.to); }
        }
      }
    }
    if (netMinus !== -1) {
      const q = [netMinus];
      minusReachNets.add(netMinus);
      while (q.length) {
        const u = q.shift();
        for (const e of adj[u]) {
          if (!minusReachNets.has(e.to)) { minusReachNets.add(e.to); q.push(e.to); }
        }
      }
    }

    // Giải điện thế Nodal cho các cụm liên thông với cả + và -
    const volt = new Float64Array(netCount);
    for (let i = 0; i < netCount; i++) {
      if (i === netPlus) volt[i] = 1.0;
      else if (i === netMinus) volt[i] = 0.0;
      else if (plusReachNets.has(i) && minusReachNets.has(i)) volt[i] = 0.5;
      else if (plusReachNets.has(i)) volt[i] = 1.0;
      else volt[i] = 0.0;
    }

    for (let iter = 0; iter < 40; iter++) {
      for (let i = 0; i < netCount; i++) {
        if (i === netPlus || i === netMinus) continue;
        if (!(plusReachNets.has(i) && minusReachNets.has(i))) continue;
        let sumV = 0;
        for (const e of adj[i]) sumV += volt[e.to];
        if (adj[i].length > 0) volt[i] = sumV / adj[i].length;
      }
    }

    const litBulbs = [];
    const energizedNets = new Set();
    bulbEdges.forEach((be) => {
      if (be.n1 !== -1 && be.n2 !== -1 && be.n1 !== be.n2) {
        if (plusReachNets.has(be.n1) && minusReachNets.has(be.n1) &&
            plusReachNets.has(be.n2) && minusReachNets.has(be.n2) &&
            abs(volt[be.n1] - volt[be.n2]) > 0.04) {
          litBulbs.push(be.r + ',' + be.c);
          energizedNets.add(be.n1);
          energizedNets.add(be.n2);
        }
      }
    });

    if (litBulbs.length > 0) {
      if (netPlus !== -1) energizedNets.add(netPlus);
      if (netMinus !== -1) energizedNets.add(netMinus);
    }

    return {
      shortCircuit: false,
      litBulbs,
      allLit: bulbs.length > 0 && litBulbs.length === bulbs.length,
      portNet,
      energizedNets,
      plusReachNets,
      minusReachNets,
      shortPathCells
    };
  }

  // Tạo lưới trống
  function makeEmptyGrid(rows, cols) {
    return Array.from({ length: rows }, () =>
      Array.from({ length: cols }, () => ({ type: 'empty' }))
    );
  }

  function cloneGrid(grid) {
    return grid.map((row) => row.map((cell) => ({ ...cell })));
  }

  // Tính hình dạng & góc xoay tối thiểu từ tập bit hướng dẫn điện (2..4 cổng)
  function maskToShapeAndRot(mask) {
    const m = mask & 15;
    for (const shape of ['I', 'L', 'T', 'X']) {
      for (let rot = 0; rot < 4; rot++) {
        if (rotMask(SHAPE_BASE_MASK[shape], rot) === m) {
          return { shape, rot };
        }
      }
    }
    return null;
  }

  // Xáo trộn có kiểm soát từ nghiệm chuẩn & ghi nhận số bước tối thiểu
  function scrambleFromSolution(solGrid, rows, cols, spec, rng) {
    const startGrid = cloneGrid(solGrid);
    let flipped = 0;

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const cell = startGrid[r][c];
        if (cell.type === 'wire' && cell.rotatable) {
          // Dây 'I' có chu kỳ 2, 'L'/'T' có chu kỳ 4
          const mod = cell.shape === 'I' ? 2 : 4;
          const fixedSet = spec.fixedWires || [];
          const isFixed = fixedSet.some(([fr, fc]) => fr === r && fc === c);
          if (isFixed) {
            cell.rotatable = false;
            continue;
          }
          if (rng() < (spec.scrambleRate || 0.72)) {
            const delta = 1 + floor(rng() * (mod - 1));
            cell.rot = (cell.solRot + delta) % mod;
            flipped++;
          }
        } else if (cell.type === 'switch') {
          if (cell.solClosed) {
            cell.closed = false;
            flipped++;
          } else {
            // Công tắc bẫy đoản mạch: mở sẵn ở trạng thái ban đầu hoặc đóng sẵn tùy màn
            cell.closed = !!spec.startShortSwitchClosed;
            if (cell.closed !== cell.solClosed) flipped++;
          }
        } else if (cell.type === 'slot') {
          if (cell.solMaterial === 'copper') {
            const choices = spec.preFillWrongSlot ? ['wood', 'plastic'] : ['none', 'wood', 'plastic'];
            cell.material = choices[floor(rng() * choices.length)];
            flipped++;
          } else {
            // Khe chặn đoản mạch: đặt sẵn thanh đồng gây đoản mạch hoặc khe cần lắp nhựa
            cell.material = spec.startShortSlotCopper ? 'copper' : 'none';
            if (cell.material === 'copper') flipped++;
          }
        }
      }
    }

    // Nếu lỡ xáo ít quá hoặc vẫn đang sáng đủ thì ép xoay thêm ít nhất 1-2 dây
    let ev = evaluateCircuit(startGrid, rows, cols);
    if (ev.allLit || flipped === 0) {
      for (let r = 0; r < rows && (ev.allLit || flipped === 0); r++) {
        for (let c = 0; c < cols && (ev.allLit || flipped === 0); c++) {
          const cell = startGrid[r][c];
          if (cell.type === 'wire' && cell.rotatable) {
            const mod = cell.shape === 'I' ? 2 : 4;
            cell.rot = (cell.solRot + 1) % mod;
            flipped++;
            ev = evaluateCircuit(startGrid, rows, cols);
          }
        }
      }
    }

    // Tính số chạm tối thiểu để từ startGrid quay về trạng thái hợp lệ (hoặc solGrid)
    let parClicks = 0;
    const actions = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const cell = startGrid[r][c];
        if (cell.type === 'wire' && cell.rotatable) {
          const mod = cell.shape === 'I' ? 2 : 4;
          const clicks = (cell.solRot - cell.rot + mod) % mod;
          parClicks += clicks;
          if (clicks > 0) actions.push({ r, c, clicks, kind: 'wire' });
        } else if (cell.type === 'switch' && cell.closed !== cell.solClosed) {
          parClicks += 1;
          actions.push({ r, c, clicks: 1, kind: 'switch' });
        } else if (cell.type === 'slot' && cell.material !== cell.solMaterial) {
          // Chạm vòng từ material -> solMaterial
          const curIdx = MATERIALS.indexOf(cell.material);
          const tarIdx = MATERIALS.indexOf(cell.solMaterial);
          const clicks = (tarIdx - curIdx + MATERIALS.length) % MATERIALS.length;
          parClicks += clicks;
          actions.push({ r, c, clicks, kind: 'slot' });
        }
      }
    }

    return { startGrid, parClicks: max(1, parClicks), solutionActions: actions };
  }

  // Hệ thống sinh bản vẽ mạch điện KHÉP KÍN 100% theo công thức hình học chuẩn:
  // Mỗi màn định nghĩa 1 mạch khép kín chuẩn (hoặc mạch 2 nhánh song song có cầu nối)
  // trong đó MỌI cạnh giữa 2 ô nối khớp nhau hoàn toàn, rồi chạy evaluateCircuit kiểm chứng 100%!
  function makeProceduralCircuit(num, stage, rng) {
    // Kích thước tăng dần theo chặng
    const cols = stage === 1 ? 5 : stage === 2 ? (num <= 15 ? 5 : 6) : stage === 3 ? 6 : stage === 4 ? 7 : 8;
    const rows = stage <= 2 ? 4 : 5;

    // Sinh lưới đường nối bằng danh sách các đường đi từ cực + tới cực -
    // Tạo danh sách các đường dây an toàn 100% không bị giao lỗi, rồi chuyển bitmask -> shape+rot!
    const masks = Array.from({ length: rows }, () => new Int32Array(cols));
    const fixedType = Array.from({ length: rows }, () => Array(cols).fill(null));

    function connect(r1, c1, r2, c2) {
      if (r2 === r1 - 1 && c2 === c1) { masks[r1][c1] |= DIR_N; masks[r2][c2] |= DIR_S; }
      else if (r2 === r1 + 1 && c2 === c1) { masks[r1][c1] |= DIR_S; masks[r2][c2] |= DIR_N; }
      else if (c2 === c1 + 1 && r2 === r1) { masks[r1][c1] |= DIR_E; masks[r2][c2] |= DIR_W; }
      else if (c2 === c1 - 1 && r2 === r1) { masks[r1][c1] |= DIR_W; masks[r2][c2] |= DIR_E; }
    }

    function connectPath(pts) {
      for (let i = 0; i < pts.length - 1; i++) {
        const [r1, c1] = pts[i];
        const [r2, c2] = pts[i + 1];
        let r = r1, c = c1;
        while (r !== r2) {
          const nr = r + (r2 > r ? 1 : -1);
          connect(r, c, nr, c);
          r = nr;
        }
        while (c !== c2) {
          const nc = c + (c2 > c ? 1 : -1);
          connect(r, c, r, nc);
          c = nc;
        }
      }
    }

    // Chọn kiểu cấu trúc theo chặng & số vòng
    // Pin luôn ở (batR, batC), đi vòng qua các điểm mốc đến hết vòng khép kín
    let batR = rows - 1;
    let batC = 0;
    let plusDir = DIR_N;
    let minusDir = DIR_E;

    // Các mẫu đường đi chính (từ Pin quay về Pin)
    const variant = (num + floor(rng() * 3)) % 5;

    if (cols === 5 && rows === 4) {
      if (variant === 0) {
        batR = 2; batC = 0; plusDir = DIR_N; minusDir = DIR_S;
        connectPath([[2, 0], [0, 0], [0, 4], [3, 4], [3, 0], [2, 0]]);
      } else if (variant === 1) {
        batR = 3; batC = 1; plusDir = DIR_N; minusDir = DIR_E;
        connectPath([[3, 1], [1, 1], [1, 0], [0, 0], [0, 4], [3, 4], [3, 1]]);
      } else if (variant === 2) {
        batR = 0; batC = 0; plusDir = DIR_E; minusDir = DIR_S;
        connectPath([[0, 0], [0, 4], [2, 4], [2, 2], [3, 2], [3, 0], [0, 0]]);
      } else if (variant === 3) {
        batR = 2; batC = 2; plusDir: DIR_N; minusDir: DIR_S;
        plusDir = DIR_N; minusDir = DIR_S;
        connectPath([[2, 2], [0, 2], [0, 4], [3, 4], [3, 0], [0, 0], [0, 1]]);
        // Dùng vòng đơn giản chắc chắn nối khít:
        for (let r = 0; r < rows; r++) masks[r].fill(0);
        batR = 3; batC = 0; plusDir = DIR_N; minusDir = DIR_E;
        connectPath([[3, 0], [0, 0], [0, 2], [1, 2], [1, 4], [3, 4], [3, 0]]);
      } else {
        batR = 1; batC = 0; plusDir = DIR_N; minusDir = DIR_S;
        connectPath([[1, 0], [0, 0], [0, 4], [2, 4], [2, 2], [3, 2], [3, 0], [1, 0]]);
      }
    } else if (cols === 6 && rows === 4) {
      if (variant % 2 === 0) {
        batR = 3; batC = 0; plusDir = DIR_N; minusDir = DIR_E;
        connectPath([[3, 0], [0, 0], [0, 5], [3, 5], [3, 0]]);
        if (stage >= 2) {
          // Thêm nhánh song song ở cột 3
          connectPath([[0, 3], [3, 3]]);
        }
      } else {
        batR = 2; batC = 0; plusDir = DIR_N; minusDir = DIR_S;
        connectPath([[2, 0], [0, 0], [0, 3], [1, 3], [1, 5], [3, 5], [3, 0], [2, 0]]);
        if (stage >= 2) {
          connectPath([[0, 2], [3, 2]]);
        }
      }
    } else if (cols === 6 && rows === 5) {
      if (variant % 2 === 0) {
        batR = 2; batC = 0; plusDir = DIR_N; minusDir = DIR_S;
        connectPath([[2, 0], [0, 0], [0, 5], [4, 5], [4, 0], [2, 0]]);
        connectPath([[0, 3], [4, 3]]);
      } else {
        batR = 4; batC = 0; plusDir = DIR_N; minusDir = DIR_E;
        connectPath([[4, 0], [0, 0], [0, 5], [2, 5], [2, 2], [4, 2], [4, 0]]);
        connectPath([[2, 5], [4, 5], [4, 2]]);
      }
    } else if (cols === 7 && rows === 5) {
      if (variant % 2 === 0) {
        batR = 2; batC = 0; plusDir = DIR_N; minusDir = DIR_S;
        connectPath([[2, 0], [0, 0], [0, 6], [4, 6], [4, 0], [2, 0]]);
        connectPath([[0, 3], [4, 3]]);
        connectPath([[2, 3], [2, 6]]);
      } else {
        batR = 4; batC = 0; plusDir = DIR_N; minusDir = DIR_E;
        connectPath([[4, 0], [0, 0], [0, 4], [1, 4], [1, 6], [4, 6], [4, 0]]);
        connectPath([[0, 2], [4, 2]]);
        connectPath([[1, 4], [4, 4]]);
      }
    } else {
      // 8x5
      if (variant % 2 === 0) {
        batR = 2; batC = 0; plusDir = DIR_N; minusDir = DIR_S;
        connectPath([[2, 0], [0, 0], [0, 7], [4, 7], [4, 0], [2, 0]]);
        connectPath([[0, 3], [4, 3]]);
        connectPath([[0, 5], [4, 5]]);
      } else {
        batR = 4; batC = 0; plusDir = DIR_N; minusDir = DIR_E;
        connectPath([[4, 0], [0, 0], [0, 7], [4, 7], [4, 0]]);
        connectPath([[0, 2], [4, 2]]);
        connectPath([[2, 2], [2, 7]]);
      }
    }

    // Đặt Pin tại (batR, batC)
    fixedType[batR][batC] = { type: 'battery', plusDir, minusDir };

    // Tìm các ô dây thẳng (chỉ có đúng 2 cổng đối diện N|S hoặc W|E) để đặt Đèn, Công tắc, Khe vật liệu, Cầu chì
    const straightCells = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (r === batR && c === batC) continue;
        const m = masks[r][c];
        if (m === (DIR_W | DIR_E) || m === (DIR_N | DIR_S)) {
          const isBridge = (c > 0 && c < cols - 1 && r > 0 && r < rows - 1);
          straightCells.push({
            r, c,
            rot: m === (DIR_W | DIR_E) ? 0 : 1,
            isTop: r === 0,
            isRight: c === cols - 1,
            isBot: r === rows - 1,
            isLeft: c === 0,
            isBridge
          });
        }
      }
    }

    // Xác định các nhánh thẳng nằm trên đường bao ngoài hay cầu nối giữa
    const outerCells = straightCells.filter((s) => !s.isBridge);
    const bridgeCells = straightCells.filter((s) => s.isBridge);

    // Số bóng đèn theo chặng: Chặng 1: 1, Chặng 2: 1..2, Chặng 3: 2, Chặng 4: 2..3, Chặng 5: 3
    const targetBulbs = stage === 1 ? 1
      : stage === 2 ? (num <= 16 ? 1 : 2)
      : stage === 3 ? 2
      : stage === 4 ? (num <= 35 ? 2 : 3)
      : 3;

    const usedKeys = new Set([batR + ',' + batC]);
    const pickStraight = (list, preferFn) => {
      const cand = list.filter((s) => !usedKeys.has(s.r + ',' + s.c) && (!preferFn || preferFn(s)));
      if (!cand.length) return null;
      const chosen = cand[floor(rng() * cand.length)];
      usedKeys.add(chosen.r + ',' + chosen.c);
      return chosen;
    };

    // Đặt Bóng đèn: ưu tiên đặt ở cạnh trên / cạnh phải / nhánh tách để không bị đoản mạch bởi cầu nối!
    // Chiến lược đảm bảo không đoản mạch:
    // Nếu có cầu nối nội bộ (cột giữa nối từ hàng 0 xuống hàng đáy), nếu Pin nằm bên trái cột giữa,
    // bất kỳ cầu nối nào không có đèn (và đang đóng) sẽ tạo vòng tắt không qua đèn bên phải!
    // Do đó:
    // 1) Đặt ít nhất 1 đèn trên nhánh gần Pin (cạnh trên bên trái hoặc cạnh đáy bên trái), HOẶC biến cầu nối ở giữa thành nhánh có đèn / công tắc mở / khe nhựa!
    // Hãy kiểm soát cực thông minh: mọi cầu nối `bridgeCells` mặc định có 1 công tắc Mở (`O`) hoặc 1 khe Nhựa (`I`) nếu trên cầu đó chưa có đèn, HOẶC đặt đèn ngay trên nhánh chung gần cực `+` / `-` và trên cầu nối!
    const placedBulbs = [];
    // Thử đặt đèn ưu tiên ở hàng 0 bên phải, cột phải, hàng đáy, hoặc cầu nối
    const bulbCandidates = [
      ...outerCells.filter((s) => s.isTop && s.c >= 1),
      ...outerCells.filter((s) => s.isRight),
      ...outerCells.filter((s) => s.isBot && s.c >= 1),
      ...bridgeCells
    ];
    for (let i = 0; i < targetBulbs; i++) {
      const bSpot = pickStraight(bulbCandidates, (s) => {
        // Không đặt 2 đèn kề sát ngay nhau nếu có lựa chọn khác
        return placedBulbs.every((pb) => abs(pb.r - s.r) + abs(pb.c - s.c) >= 2);
      }) || pickStraight(outerCells) || pickStraight(straightCells);
      if (bSpot) {
        fixedType[bSpot.r][bSpot.c] = { type: 'bulb', rot: bSpot.rot };
        placedBulbs.push(bSpot);
      }
    }

    // Đặt Cầu chì ở Chặng 3..5 (gần cực + hoặc - của Pin)
    if (stage >= 3) {
      const fuseSpot = pickStraight(outerCells, (s) => abs(s.r - batR) + abs(s.c - batC) <= 2)
        || pickStraight(outerCells);
      if (fuseSpot) {
        fixedType[fuseSpot.r][fuseSpot.c] = { type: 'fuse', rot: fuseSpot.rot, blown: false };
      }
    }

    // Đặt Công tắc Đóng (S) ở màn >= 6
    if (num >= 6) {
      const swCount = stage <= 2 ? 1 : stage <= 4 ? 1 + (num % 2) : 2;
      for (let i = 0; i < swCount; i++) {
        const swSpot = pickStraight(outerCells) || pickStraight(straightCells);
        if (swSpot) {
          fixedType[swSpot.r][swSpot.c] = { type: 'switch', rot: swSpot.rot, closed: true, solClosed: true };
        }
      }
    }

    // Đặt Khe Đồng (C) ở Chặng 2..5 (từ màn 11)
    if (stage >= 2) {
      const slotCount = stage === 2 ? 1 : stage <= 4 ? (num % 2 === 0 ? 2 : 1) : 2;
      for (let i = 0; i < slotCount; i++) {
        const slSpot = pickStraight(outerCells) || pickStraight(straightCells);
        if (slSpot) {
          fixedType[slSpot.r][slSpot.c] = { type: 'slot', rot: slSpot.rot, material: 'copper', solMaterial: 'copper' };
        }
      }
    }

    // Dựng lưới nghiệm đầu tiên
    const solGrid = makeEmptyGrid(rows, cols);
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (fixedType[r][c]) {
          solGrid[r][c] = { ...fixedType[r][c] };
        } else if (masks[r][c] !== 0) {
          const sr = maskToShapeAndRot(masks[r][c]);
          if (sr) {
            solGrid[r][c] = {
              type: 'wire',
              shape: sr.shape,
              rot: sr.rot,
              solRot: sr.rot,
              rotatable: sr.shape !== 'X'
            };
          } else {
            solGrid[r][c] = { type: 'wall' };
          }
        } else {
          solGrid[r][c] = rng() < 0.48 ? { type: 'wall' } : { type: 'empty' };
        }
      }
    }

    // Bước QUAN TRỌNG: Kiểm chứng mạch nghiệm bằng evaluateCircuit!
    // Nếu có cầu nối nội bộ gây đoản mạch hoặc làm tắt bớt đèn, tự động chặn cầu nối đó bằng Công tắc Mở ('switch', solClosed: false) hoặc Khe Nhựa ('slot', solMaterial: 'plastic')!
    let ev = evaluateCircuit(solGrid, rows, cols);
    let guard = 0;
    while ((ev.shortCircuit || !ev.allLit) && guard < 12) {
      guard++;
      let fixedOne = false;
      // Ưu tiên tìm một ô dây thẳng trên cầu nối (hoặc ô trong đường đoản mạch / nhánh tắt đèn) để đổi thành công tắc Mở hoặc Khe Nhựa!
      for (const s of bridgeCells) {
        const cell = solGrid[s.r][s.c];
        if (cell.type === 'wire') {
          if (stage >= 3 && rng() < 0.5) {
            solGrid[s.r][s.c] = { type: 'slot', rot: s.rot, material: 'plastic', solMaterial: 'plastic' };
          } else {
            solGrid[s.r][s.c] = { type: 'switch', rot: s.rot, closed: false, solClosed: false };
          }
          fixedOne = true;
          break;
        }
      }
      if (!fixedOne && ev.shortCircuit) {
        // Nếu đoản mạch ở ngoài bridgeCells, tìm 1 ô trong shortPathCells mà là wire thẳng để ngắt
        for (const k of ev.shortPathCells) {
          const [rr, cc] = k.split(',').map(Number);
          const cell = solGrid[rr][cc];
          if (cell.type === 'wire' && cell.shape === 'I') {
            solGrid[rr][cc] = { type: 'switch', rot: cell.rot, closed: false, solClosed: false };
            fixedOne = true;
            break;
          }
        }
      }
      if (!fixedOne) {
        // Nếu vẫn còn đèn chưa sáng vì có dây đi tắt song song với 1 đèn, tìm dây thẳng ngoài bóng đèn không làm mất nối của đèn đang tắt
        for (let r = 0; r < rows && !fixedOne; r++) {
          for (let c = 0; c < cols && !fixedOne; c++) {
            const cell = solGrid[r][c];
            if (cell.type === 'wire' && cell.shape === 'I') {
              const saved = { ...cell };
              solGrid[r][c] = { type: 'switch', rot: cell.rot, closed: false, solClosed: false };
              const evTest = evaluateCircuit(solGrid, rows, cols);
              if (!evTest.shortCircuit && evTest.litBulbs.length >= ev.litBulbs.length) {
                fixedOne = true;
              } else {
                solGrid[r][c] = saved;
              }
            }
          }
        }
      }
      if (!fixedOne) break;
      ev = evaluateCircuit(solGrid, rows, cols);
    }

    // Nếu trường hợp hiếm vẫn chưa sáng hết 100%, chuyển về vòng đơn giản chắc chắn sáng 100%
    if (ev.shortCircuit || !ev.allLit) {
      const fbGrid = makeEmptyGrid(rows, cols);
      const fbMasks = Array.from({ length: rows }, () => new Int32Array(cols));
      const p = [[rows - 1, 0], [0, 0], [0, cols - 1], [rows - 1, cols - 1], [rows - 1, 0]];
      for (let i = 0; i < p.length - 1; i++) {
        let [r1, c1] = p[i];
        const [r2, c2] = p[i + 1];
        while (r1 !== r2) {
          const nr = r1 + (r2 > r1 ? 1 : -1);
          fbMasks[r1][c1] |= nr > r1 ? DIR_S : DIR_N;
          fbMasks[nr][c1] |= nr > r1 ? DIR_N : DIR_S;
          r1 = nr;
        }
        while (c1 !== c2) {
          const nc = c1 + (c2 > c1 ? 1 : -1);
          fbMasks[r1][c1] |= nc > c1 ? DIR_E : DIR_W;
          fbMasks[r1][nc] |= nc > c1 ? DIR_W : DIR_E;
          c1 = nc;
        }
      }
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          if (fbMasks[r][c]) {
            const sr = maskToShapeAndRot(fbMasks[r][c]);
            fbGrid[r][c] = { type: 'wire', shape: sr.shape, rot: sr.rot, solRot: sr.rot, rotatable: true };
          } else {
            fbGrid[r][c] = { type: 'wall' };
          }
        }
      }
      fbGrid[rows - 1][0] = { type: 'battery', plusDir: DIR_N, minusDir: DIR_E };
      fbGrid[0][floor(cols / 2)] = { type: 'bulb', rot: 0 };
      if (targetBulbs >= 2) fbGrid[floor(rows / 2)][cols - 1] = { type: 'bulb', rot: 1 };
      if (targetBulbs >= 3) fbGrid[rows - 1][floor(cols / 2)] = { type: 'bulb', rot: 0 };
      if (stage >= 2) fbGrid[0][1] = { type: 'slot', rot: 0, material: 'copper', solMaterial: 'copper' };
      if (num >= 6) fbGrid[rows - 1][cols - 2] = { type: 'switch', rot: 0, closed: true, solClosed: true };
      if (stage >= 3) fbGrid[rows - 2][0] = { type: 'fuse', rot: 1, blown: false };
      return { rows, cols, solGrid: fbGrid };
    }

    return { rows, cols, solGrid };
  }

  // Kiểm tra 1 ô nhiễu (nhánh phụ không nối đâu) để tăng độ thử thách ở chặng cao nhưng không làm hỏng mạch
  function addDecoyWires(solGrid, rows, cols, stage, rng) {
    if (stage < 2) return;
    const count = stage === 2 ? 1 : stage === 3 ? 2 : stage === 4 ? 3 : 4;
    let added = 0;
    for (let r = 0; r < rows && added < count; r++) {
      for (let c = 0; c < cols && added < count; c++) {
        if (solGrid[r][c].type === 'empty' && rng() < 0.45) {
          const shapes = ['I', 'L'];
          const sh = shapes[floor(rng() * shapes.length)];
          const rot = floor(rng() * (sh === 'I' ? 2 : 4));
          solGrid[r][c] = { type: 'wire', shape: sh, rot, solRot: rot, rotatable: true, decoy: true };
          added++;
        }
      }
    }
  }

  const LEVEL_TITLES = [
    // Chặng 1 (1..10): Làm quen mạch kín & xoay dây
    'Tia Sáng Đầu Tiên', 'Vòng Dây Khép Kín', 'Khúc Cua Xưởng Pin', 'Đường Dẫn Ánh Sáng', 'Mạch Điện Ngõ Hẹp',
    'Công Tắc Bật Sáng', 'Cầu Dao Góc Tường', 'Ngã Ba Dẫn Dòng', 'Rẽ Nhánh Hải Đăng', 'Tổng Kết Xưởng Pin',
    // Chặng 2 (11..20): Chất dẫn điện (Đồng) & Cách điện (Gỗ/Nhựa)
    'Thanh Đồng Dẫn Điện', 'Gỗ Khô Không Dẫn', 'Nhựa Cách Điện An Toàn', 'Chọn Đúng Thanh Đồng', 'Mạch Kép Khe Đồng',
    'Hai Bóng Nối Tiếp', 'Cặp Đèn Song Song', 'Xưởng Sửa Mạch Đôi', 'Ánh Sáng Đôi Bờ', 'Thợ Điện Tinh Anh',
    // Chặng 3 (21..30): Cầu chì chống đoản mạch & Công tắc bẫy
    'Cầu Chì Bảo Vệ', 'Tránh Nối Tắt Pin', 'Nhánh Bẫy Đoản Mạch', 'Chặn Dòng Bằng Nhựa', 'Hai Công Tắc Thông Minh',
    'Hải Đăng Bảo Toàn', 'Cắt Nhánh Nối Tắt', 'Cầu Chì An Toàn', 'Lưới Điện Hai Tầng', 'Kỹ Sư An Toàn Điện',
    // Chặng 4 (31..40): Mạng lưới 7x5 đa nhánh & 2-3 đèn
    'Bảng Mạch Bảy Cột', 'Ngã Tư Dẫn Điện', 'Ba Ngọn Hải Đăng', 'Mạch Điện Đối Xứng', 'Khe Chắn Chống Chập',
    'Dòng Chảy Đa Nhánh', 'Trạm Phát Ba Đèn', 'Mạng Dây Chằng Chịt', 'Thử Thách Ba Đèn', 'Bậc Thầy Mạng Điện',
    // Chặng 5 (41..50): Đại xưởng Hải Đăng 8x5
    'Đại Xưởng Tám Cột', 'Ba Hải Đăng Rực Sáng', 'Lưới Điện Đảo Xa', 'Cầu Dao Kép Hải Đăng', 'Khe Đồng Giữa Biển',
    'Phòng Thủ Đoản Mạch', 'Mạch Vòng Tám Nhánh', 'Đêm Hội Hải Đăng', 'Siêu Mạch Xưởng Pin', 'Vua Hải Đăng Ánh Sáng'
  ];

  const STAGE_NAMES = [
    'Làm quen mạch kín',
    'Chất dẫn & cách điện',
    'Cầu chì & chống đoản mạch',
    'Mạch đa nhánh & 3 đèn',
    'Đại xưởng Hải Đăng'
  ];

  function buildAllLevels50() {
    const list = [];
    for (let num = 1; num <= 50; num++) {
      const stage = ceil(num / 10);
      const seed = 14000 + num * 37;
      const rng = typeof makeRng === 'function' ? makeRng(seed) : (() => {
        let a = seed >>> 0;
        return () => { a = (a + 0x6D2B79F5) | 0; return ((a >>> 0) % 10000) / 10000; };
      })();

      const { rows, cols, solGrid } = makeProceduralCircuit(num, stage, rng);
      addDecoyWires(solGrid, rows, cols, stage, rng);

      const { startGrid, parClicks, solutionActions } = scrambleFromSolution(solGrid, rows, cols, {
        scrambleRate: stage === 1 ? 0.6 : stage === 2 ? 0.68 : 0.75,
        preFillWrongSlot: num >= 12,
        startShortSwitchClosed: stage >= 3 && (num % 2 === 1),
        startShortSlotCopper: stage >= 3 && (num % 3 === 0)
      }, rng);

      // Kiểm đếm tính năng có trong màn để đặt goal & hint sát thực tế
      let bulbCount = 0, switchCount = 0, slotCopperCount = 0, slotInsulCount = 0, fuseCount = 0;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const cell = solGrid[r][c];
          if (cell.type === 'bulb') bulbCount++;
          else if (cell.type === 'switch') switchCount++;
          else if (cell.type === 'slot') {
            if (cell.solMaterial === 'copper') slotCopperCount++;
            else slotInsulCount++;
          } else if (cell.type === 'fuse') fuseCount++;
        }
      }

      const title = LEVEL_TITLES[num - 1] || ('Xưởng Đèn ' + num);
      let goal = `Nối mạch kín từ Pin làm sáng ${bulbCount} bóng đèn hải đăng`;
      if (slotCopperCount > 0 && slotInsulCount > 0) {
        goal = `Lắp Thanh Đồng dẫn điện, chặn đoản mạch bằng Nhựa và thắp sáng ${bulbCount} đèn`;
      } else if (slotCopperCount > 0) {
        goal = `Lắp Thanh Đồng vào khe dẫn điện và xoay dây để sáng ${bulbCount} bóng đèn`;
      } else if (fuseCount > 0) {
        goal = `Tránh đoản mạch bảo vệ Cầu chì và nối thông mạch làm sáng ${bulbCount} đèn`;
      } else if (switchCount > 0) {
        goal = `Xoay dây dẫn và đóng đúng công tắc để thắp sáng ${bulbCount} bóng đèn`;
      }

      let hint = 'Chạm ô dây để xoay 90° nối liền từ cực (+) qua đèn về cực (-)';
      if (slotCopperCount > 0) hint = 'Chỉ Thanh Đồng dẫn điện! Gỗ và Nhựa cách điện • Chạm khe để đổi vật liệu';
      if (fuseCount > 0) hint = 'Không để cực (+) nối thẳng về (-) không qua đèn kẻo nhảy Cầu chì!';

      const code = 'G14_L' + String(num).padStart(2, '0');
      list.push({
        code,
        num,
        stage,
        isSafeIntro: num === 1 || num === 11 || num === 21 || num === 31 || num === 41,
        origin: 'new',
        title,
        goal,
        hint,
        skillTag: 'G14_S' + stage + '_' + (slotCopperCount ? 'CONDUCTOR' : fuseCount ? 'SHORT_GUARD' : 'CIRCUIT'),
        skillLabel: STAGE_NAMES[stage - 1],
        novelty: `Chặng ${stage} • Lưới ${cols}x${rows} • ${bulbCount} đèn`,
        winRule: `Thắp sáng đồng thời cả ${bulbCount} bóng đèn và không bị đoản mạch`,
        bonusRule: `Đạt 3 sao khi không gây nổ cầu chì và hoàn thành trong <= ${parClicks + 4} thao tác`,
        seed,
        config: {
          rows,
          cols,
          parClicks,
          startGrid,
          solGrid,
          solutionActions,
          bulbCount
        }
      });
    }
    return list;
  }

  window.LEVELS_14 = buildAllLevels50();

  window.EXTRA_CATALOG_TITLES = window.EXTRA_CATALOG_TITLES || {};
  window.EXTRA_CATALOG_TITLES[GAME_ID] = {};
  for (const lv of window.LEVELS_14) {
    window.EXTRA_CATALOG_TITLES[GAME_ID][String(lv.num)] = lv.title;
  }

  if (typeof registerGame === 'function') {
    registerGame(GAME_ID, {
      slug: 'g14_mach_dien',
      name: 'Xưởng đèn pin điện',
      skillGroup: 'Mạch điện kín, chất dẫn/cách điện, công tắc & an toàn điện',
      levels: window.LEVELS_14,
      create(levelIdx, ctx) {
        const lv = ctx.level;
        const cfg = lv.config;
        const rows = cfg.rows;
        const cols = cfg.cols;
        const grid = cloneGrid(cfg.startGrid);
        const assist = !!ctx.assist;

        // Tính kích thước lưới bảng mạch vừa khít bên trái vùng chơi (y: 96..628)
        const boardArea = { x: 42, y: 108, w: 880, h: 510 };
        const cellSize = floor(min((boardArea.w - 36) / cols, (boardArea.h - 36) / rows));
        const gridW = cols * cellSize;
        const gridH = rows * cellSize;
        const gridX = floor(boardArea.x + (boardArea.w - gridW) / 2);
        const gridY = floor(boardArea.y + (boardArea.h - gridH) / 2);

        // Bảng điều khiển bên phải
        const panelX = 944;
        const panelY = 108;
        const panelW = 306;
        const panelH = 510;

        let t = 0;
        let moves = 0;
        let shortEvents = 0;
        let selectedMat = null; // null = xoay vòng khi chạm khe; hoặc 'copper'/'wood'/'plastic'
        let cursorR = 0, cursorC = 0;
        let winTimer = 0;
        let done = false;
        let sparks = [];
        let popNotes = [];
        let evalState = evaluateCircuit(grid, rows, cols);
        let prevLitCount = evalState.litBulbs.length;
        let bgCanvas = null;

        // Kiểm tra màn có khe vật liệu không
        const hasSlots = grid.some((row) => row.some((cell) => cell.type === 'slot'));

        function updateHud() {
          const lit = evalState.litBulbs.length;
          const total = cfg.bulbCount;
          ctx.setLabel(`Màn ${lv.num} • Đèn sáng: ${lit}/${total} • Chạm: ${moves}`);
        }
        updateHud();

        function ensureBg() {
          if (bgCanvas) return bgCanvas;
          if (typeof document === 'undefined') return null;
          const cvBg = document.createElement('canvas');
          cvBg.width = 1280;
          cvBg.height = 545;
          const g = cvBg.getContext('2d');
          const bgGrad = g.createLinearGradient(0, 0, 0, 545);
          bgGrad.addColorStop(0, '#0b192c');
          bgGrad.addColorStop(0.5, '#102542');
          bgGrad.addColorStop(1, '#081424');
          g.fillStyle = bgGrad;
          g.fillRect(0, 0, 1280, 545);

          // Hoa văn bản vẽ kỹ thuật mờ trên nền xưởng
          g.strokeStyle = 'rgba(56, 189, 248, 0.06)';
          g.lineWidth = 1;
          for (let gx = 0; gx < 1280; gx += 40) {
            g.beginPath(); g.moveTo(gx, 0); g.lineTo(gx, 545); g.stroke();
          }
          for (let gy = 0; gy < 545; gy += 40) {
            g.beginPath(); g.moveTo(0, gy); g.lineTo(1280, gy); g.stroke();
          }
          bgCanvas = cvBg;
          return bgCanvas;
        }

        function pushNote(msg, x, y, col = '#fef08a') {
          popNotes.push({ msg, x, y, col, life: 1.5 });
        }

        function addSparks(x, y, col, count = 12) {
          for (let i = 0; i < count; i++) {
            const ang = (PI * 2 * i) / count + (i % 2) * 0.25;
            const spd = 65 + (i % 4) * 38;
            sparks.push({ x, y, vx: cos(ang) * spd, vy: sin(ang) * spd, col, life: 0.55, maxLife: 0.55, r: 3 + (i % 2) * 1.5 });
          }
        }

        function resetFusesInGrid(g) {
          for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
              if (g[r][c].type === 'fuse') g[r][c].blown = false;
            }
          }
        }

        function reEvaluate(cx, cy) {
          // Trước khi kiểm tra lại, khôi phục cầu chì nếu người chơi vừa chỉnh mạch để kiểm tra thật
          resetFusesInGrid(grid);
          evalState = evaluateCircuit(grid, rows, cols);

          if (evalState.shortCircuit) {
            // Kích hoạt ngắt cầu chì nếu có trên đường đoản mạch
            let fuseTripped = false;
            for (let r = 0; r < rows; r++) {
              for (let c = 0; c < cols; c++) {
                if (grid[r][c].type === 'fuse' && evalState.shortPathCells.has(r + ',' + c)) {
                  grid[r][c].blown = true;
                  fuseTripped = true;
                }
              }
            }
            shortEvents++;
            sfxShort();
            addSparks(cx, cy, '#fb7185', 16);
            pushNote(fuseTripped ? 'Cầu chì ngắt chống đoản mạch!' : 'Đoản mạch! Pin nối tắt (+) sang (-)', cx, cy - 26, '#fda4af');
            if (fuseTripped) {
              // Đánh giá lại sau khi cầu chì đã ngắt để thể hiện mạch đã an toàn nhưng đèn tắt
              evalState = evaluateCircuit(grid, rows, cols);
            }
          } else {
            const nowLit = evalState.litBulbs.length;
            if (nowLit > prevLitCount) {
              sfxLit();
              addSparks(cx, cy, '#fde047', 14);
              if (evalState.allLit) {
                pushNote('Thông mạch! Đèn sáng rực rồi!', gridX + gridW / 2, gridY + 24, '#fef08a');
                ctx.recordSkill('Lắp mạch điện kín', 1);
              }
            }
            prevLitCount = nowLit;
          }
          updateHud();
        }

        function interactCell(r, c) {
          if (done || evalState.allLit) return;
          if (r < 0 || r >= rows || c < 0 || c >= cols) return;
          const cell = grid[r][c];
          const cx = gridX + c * cellSize + cellSize / 2;
          const cy = gridY + r * cellSize + cellSize / 2;

          if (cell.type === 'wire' && cell.rotatable) {
            const mod = cell.shape === 'I' ? 2 : 4;
            cell.rot = (cell.rot + 1) % mod;
            moves++;
            sfxClick();
            addSparks(cx, cy, '#7dd3fc', 6);
            reEvaluate(cx, cy);
          } else if (cell.type === 'switch') {
            cell.closed = !cell.closed;
            moves++;
            sfxSwitch(cell.closed);
            addSparks(cx, cy, cell.closed ? '#fde047' : '#94a3b8', 8);
            pushNote(cell.closed ? 'Đóng công tắc' : 'Mở công tắc', cx, cy - 22, cell.closed ? '#fef08a' : '#cbd5e1');
            reEvaluate(cx, cy);
          } else if (cell.type === 'slot') {
            if (selectedMat && cell.material !== selectedMat) {
              cell.material = selectedMat;
            } else {
              const curIdx = MATERIALS.indexOf(cell.material);
              cell.material = MATERIALS[(curIdx + 1) % MATERIALS.length];
            }
            moves++;
            if (cell.material === 'copper') {
              sfxCopper();
              ctx.recordSkill('Chọn vật liệu dẫn điện (Đồng)', 1);
            } else {
              sfxInsulator();
              if (cell.material === 'wood' || cell.material === 'plastic') {
                ctx.recordSkill('Nhận biết chất cách điện', 1);
              }
            }
            const info = MATERIAL_INFO[cell.material];
            pushNote(info.name, cx, cy - 22, info.border);
            reEvaluate(cx, cy);
          } else if (cell.type === 'fuse') {
            if (cell.blown) {
              cell.blown = false;
              sfxClick();
              pushNote('Đóng lại cầu chì', cx, cy - 22, '#93c5fd');
              reEvaluate(cx, cy);
            } else {
              pushNote('Cầu chì bảo vệ đang tốt', cx, cy - 22, '#86efac');
            }
          } else if (cell.type === 'battery') {
            pushNote('Pin nguồn (+ / -)', cx, cy - 22, '#fde68a');
          } else if (cell.type === 'bulb') {
            pushNote('Bóng đèn hải đăng', cx, cy - 22, '#fef08a');
          }
        }

        function resetLevelBoard() {
          if (done) return;
          const fresh = cloneGrid(cfg.startGrid);
          for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) grid[r][c] = fresh[r][c];
          }
          moves = 0;
          winTimer = 0;
          evalState = evaluateCircuit(grid, rows, cols);
          prevLitCount = evalState.litBulbs.length;
          sfxClick();
          pushNote('Đã đặt lại bảng mạch', gridX + gridW / 2, gridY + 26, '#93c5fd');
          updateHud();
        }

        function drawCellWireSegments(cx, cy, half, mask, strokeCol, lineW, energized, pulseCol) {
          c.save();
          c.lineCap = 'round';
          c.lineJoin = 'round';

          // Vỏ bọc dây tối bên ngoài
          c.strokeStyle = '#0f172a';
          c.lineWidth = lineW + 6;
          c.beginPath();
          if (mask & DIR_N) { c.moveTo(cx, cy); c.lineTo(cx, cy - half); }
          if (mask & DIR_E) { c.moveTo(cx, cy); c.lineTo(cx + half, cy); }
          if (mask & DIR_S) { c.moveTo(cx, cy); c.lineTo(cx, cy + half); }
          if (mask & DIR_W) { c.moveTo(cx, cy); c.lineTo(cx - half, cy); }
          c.stroke();

          // Lõi dây dẫn
          c.strokeStyle = strokeCol;
          c.lineWidth = lineW;
          c.stroke();

          // Nếu có dòng điện chạy qua, vẽ tia sáng chạy dọc dây
          if (energized) {
            c.strokeStyle = pulseCol;
            c.lineWidth = max(3, lineW * 0.45);
            c.setLineDash([8, 10]);
            c.lineDashOffset = -t * 72;
            c.stroke();
            c.setLineDash([]);
          }
          c.restore();
        }

        function drawBatteryCell(cx, cy, s, cell) {
          const half = s * 0.5;
          // Vẽ 2 đầu dây ra ngoài
          drawCellWireSegments(cx, cy, half, cell.plusDir, '#f87171', 10, evalState.energizedNets.size > 0, '#fef08a');
          drawCellWireSegments(cx, cy, half, cell.minusDir, '#38bdf8', 10, evalState.energizedNets.size > 0, '#bae6fd');

          // Thân pin 2.5D nằm ngang hoặc dọc
          const bw = s * 0.68;
          const bh = s * 0.46;
          box(cx - bw / 2, cy - bh / 2 + 3, bw, bh, 9, '#0f172a88');
          box(cx - bw / 2, cy - bh / 2, bw * 0.52, bh, 8, '#dc2626', '#fecaca', 2);
          box(cx, cy - bh / 2, bw * 0.5, bh, 8, '#1e3a8a', '#93c5fd', 2);
          txt('+', cx - bw * 0.24, cy, 17, '#fef08a');
          txt('−', cx + bw * 0.24, cy, 18, '#e0f2fe');
        }

        function drawBulbCell(r, cIdx, cx, cy, s, cell) {
          const half = s * 0.5;
          const m = rotMask(DIR_W | DIR_E, cell.rot || 0);
          const lit = evalState.litBulbs.includes(r + ',' + cIdx);

          drawCellWireSegments(cx, cy, half, m, lit ? '#facc15' : '#94a3b8', 10, lit, '#ffffff');

          if (lit) {
            const pulse = 1 + sin(t * 7) * 0.08;
            const rg = c.createRadialGradient(cx, cy, 4, cx, cy, s * 0.66 * pulse);
            rg.addColorStop(0, 'rgba(254, 240, 138, 0.92)');
            rg.addColorStop(0.5, 'rgba(250, 204, 21, 0.38)');
            rg.addColorStop(1, 'rgba(250, 204, 21, 0)');
            c.fillStyle = rg;
            c.beginPath(); c.arc(cx, cy, s * 0.66 * pulse, 0, PI * 2); c.fill();
          }

          // Đế đèn
          const br = s * 0.28;
          oval(cx, cy + 2, br + 4, br + 4, '#334155', '#94a3b8', 2);
          // Bầu thủy tinh
          oval(cx, cy, br, br, lit ? '#fef08a' : '#475569', lit ? '#ffffff' : '#cbd5e1', 2.5);
          // Dây tóc đèn bên trong
          c.save();
          c.strokeStyle = lit ? '#ea580c' : '#94a3b8';
          c.lineWidth = 2.4;
          c.beginPath();
          c.moveTo(cx - br * 0.45, cy + 4);
          c.lineTo(cx - br * 0.2, cy - 5);
          c.lineTo(cx, cy + 3);
          c.lineTo(cx + br * 0.2, cy - 5);
          c.lineTo(cx + br * 0.45, cy + 4);
          c.stroke();
          c.restore();
        }

        function drawSwitchCell(cx, cy, s, cell) {
          const half = s * 0.5;
          const m = rotMask(DIR_W | DIR_E, cell.rot || 0);
          const ports = DIRS.filter((d) => (m & d.bit) !== 0);
          const p0 = ports[0], p1 = ports[1];
          const x0 = cx + p0.dx * half, y0 = cy + p0.dy * half;
          const x1 = cx + p1.dx * half, y1 = cy + p1.dy * half;
          const ix0 = cx + p0.dx * s * 0.22, iy0 = cy + p0.dy * s * 0.22;
          const ix1 = cx + p1.dx * s * 0.22, iy1 = cy + p1.dy * s * 0.22;

          // 2 đầu dây vào trụ đồng
          c.save();
          c.lineCap = 'round';
          c.strokeStyle = '#d97706';
          c.lineWidth = 10;
          c.beginPath(); c.moveTo(x0, y0); c.lineTo(ix0, iy0); c.moveTo(x1, y1); c.lineTo(ix1, iy1); c.stroke();

          // Đế công tắc
          box(cx - s * 0.26, cy - s * 0.2, s * 0.52, s * 0.4, 8, '#1e293b', cell.closed ? '#fde047' : '#94a3b8', 2);

          // Cần gạt cầu dao
          c.strokeStyle = cell.closed ? '#facc15' : '#cbd5e1';
          c.lineWidth = 6;
          c.beginPath();
          c.moveTo(ix0, iy0);
          if (cell.closed) {
            c.lineTo(ix1, iy1);
          } else {
            c.lineTo(ix0 + (ix1 - ix0) * 0.55 - p0.dy * 15, iy0 + (iy1 - iy0) * 0.55 - 16);
          }
          c.stroke();
          oval(ix0, iy0, 5, 5, '#f59e0b', '#fff', 1.5);
          oval(ix1, iy1, 5, 5, '#f59e0b', '#fff', 1.5);
          c.restore();
          txt(cell.closed ? 'ĐÓNG' : 'MỞ', cx, cy + s * 0.34, 11, cell.closed ? '#fef08a' : '#fca5a5');
        }

        function drawSlotCell(cx, cy, s, cell) {
          const half = s * 0.5;
          const m = rotMask(DIR_W | DIR_E, cell.rot || 0);
          const horiz = (m & DIR_E) !== 0;
          const info = MATERIAL_INFO[cell.material];

          // Vẽ 2 đầu kẹp dẫn vào khe
          c.save();
          c.lineCap = 'round';
          c.strokeStyle = '#94a3b8';
          c.lineWidth = 10;
          c.beginPath();
          if (horiz) {
            c.moveTo(cx - half, cy); c.lineTo(cx - s * 0.24, cy);
            c.moveTo(cx + half, cy); c.lineTo(cx + s * 0.24, cy);
          } else {
            c.moveTo(cx, cy - half); c.lineTo(cx, cy - s * 0.24);
            c.moveTo(cx, cy + half); c.lineTo(cx, cy + s * 0.24);
          }
          c.stroke();
          c.restore();

          // Khung khe lắp thanh vật liệu
          const sw = horiz ? s * 0.56 : s * 0.36;
          const sh = horiz ? s * 0.36 : s * 0.56;
          box(cx - sw / 2, cy - sh / 2, sw, sh, 7, info.col, info.border, 2.2);
          if (cell.material === 'none') {
            txt('KHE?', cx, cy, 12, '#cbd5e1');
          } else {
            if (cell.material === 'wood') {
              c.strokeStyle = '#78350f';
              c.lineWidth = 1.5;
              c.beginPath();
              c.moveTo(cx - sw * 0.3, cy - 3); c.lineTo(cx + sw * 0.3, cy - 3);
              c.moveTo(cx - sw * 0.25, cy + 4); c.lineTo(cx + sw * 0.25, cy + 4);
              c.stroke();
            }
            txt(info.tag, cx, cy, 12, '#ffffff', '#0f172a');
          }
        }

        function drawFuseCell(cx, cy, s, cell) {
          const half = s * 0.5;
          const m = rotMask(DIR_W | DIR_E, cell.rot || 0);
          drawCellWireSegments(cx, cy, half, m, cell.blown ? '#ef4444' : '#38bdf8', 9, false, '#fff');
          const fw = s * 0.56, fh = s * 0.34;
          box(cx - fw / 2, cy - fh / 2, fw, fh, 8, cell.blown ? '#450a0a' : '#0c4a6e', cell.blown ? '#fb7185' : '#bae6fd', 2);
          c.save();
          c.strokeStyle = cell.blown ? '#fb7185' : '#fef08a';
          c.lineWidth = 2.5;
          c.beginPath();
          if (!cell.blown) {
            c.moveTo(cx - fw * 0.35, cy);
            c.quadraticCurveTo(cx - fw * 0.15, cy - 6, cx, cy);
            c.quadraticCurveTo(cx + fw * 0.15, cy + 6, cx + fw * 0.35, cy);
          } else {
            c.moveTo(cx - fw * 0.35, cy); c.lineTo(cx - 5, cy - 5);
            c.moveTo(cx + 5, cy + 5); c.lineTo(cx + fw * 0.35, cy);
          }
          c.stroke();
          c.restore();
          txt(cell.blown ? 'NGẮT!' : 'Cầu chì', cx, cy + s * 0.34, 11, cell.blown ? '#fda4af' : '#bae6fd');
        }

        function drawCircuitGrid() {
          // Khung bảng mạch
          box(boardArea.x, boardArea.y, boardArea.w, boardArea.h, 24, '#092434ee', evalState.shortCircuit ? '#fb7185' : (evalState.allLit ? '#facc15' : '#38bdf888'), 3);

          // Đinh tán 4 góc bảng mạch
          for (const [dx, dy] of [[18, 18], [boardArea.w - 18, 18], [18, boardArea.h - 18], [boardArea.w - 18, boardArea.h - 18]]) {
            oval(boardArea.x + dx, boardArea.y + dy, 7, 7, '#b45309', '#fde68a', 1.5);
          }

          for (let r = 0; r < rows; r++) {
            for (let cIdx = 0; cIdx < cols; cIdx++) {
              const x = gridX + cIdx * cellSize;
              const y = gridY + r * cellSize;
              const cx = x + cellSize / 2;
              const cy = y + cellSize / 2;
              const cell = grid[r][cIdx];
              const isShort = evalState.shortPathCells.has(r + ',' + cIdx);
              const isFocus = r === cursorR && cIdx === cursorC;

              // Nền ô lưới
              const cellBg = cell.type === 'wall' ? '#1e293b'
                : cell.type === 'empty' ? '#071b27'
                : isShort ? '#450a0a'
                : '#0f3649';
              const cellBorder = isFocus ? gold
                : isShort ? '#fb7185'
                : cell.type === 'wire' && cell.rotatable ? '#38bdf855'
                : '#1e4e68';
              box(x + 3, y + 3, cellSize - 6, cellSize - 6, 12, cellBg, cellBorder, isFocus ? 3 : 1.5);

              // Gợi ý trực quan khi bật Trợ giúp (assist)
              if (assist && !done && !evalState.allLit) {
                let needFix = false;
                if (cell.type === 'wire' && cell.rotatable && !cell.decoy) {
                  const mod = cell.shape === 'I' ? 2 : 4;
                  if ((cell.rot % mod) !== (cell.solRot % mod)) needFix = true;
                } else if (cell.type === 'switch' && cell.closed !== cell.solClosed) {
                  needFix = true;
                } else if (cell.type === 'slot' && cell.material !== cell.solMaterial) {
                  needFix = true;
                }
                if (needFix && sin(t * 6) > 0) {
                  box(x + 5, y + 5, cellSize - 10, cellSize - 10, 10, null, '#4ade80', 3);
                }
              }

              if (cell.type === 'wall') {
                // Khối gỗ/nhựa cách điện
                box(x + 11, y + 11, cellSize - 22, cellSize - 22, 8, '#334155', '#64748b', 2);
                c.strokeStyle = '#475569'; c.lineWidth = 2;
                c.beginPath();
                c.moveTo(x + 18, y + 18); c.lineTo(x + cellSize - 18, y + cellSize - 18);
                c.moveTo(x + cellSize - 18, y + 18); c.lineTo(x + 18, y + cellSize - 18);
                c.stroke();
              } else if (cell.type === 'battery') {
                drawBatteryCell(cx, cy, cellSize, cell);
              } else if (cell.type === 'bulb') {
                drawBulbCell(r, cIdx, cx, cy, cellSize, cell);
              } else if (cell.type === 'switch') {
                drawSwitchCell(cx, cy, cellSize, cell);
              } else if (cell.type === 'slot') {
                drawSlotCell(cx, cy, cellSize, cell);
              } else if (cell.type === 'fuse') {
                drawFuseCell(cx, cy, cellSize, cell);
              } else if (cell.type === 'wire') {
                const wm = cellWireMask(cell);
                const dIdx = wm & DIR_N ? 0 : wm & DIR_E ? 1 : wm & DIR_S ? 2 : 3;
                const pNet = evalState.portNet[(r * cols + cIdx) * 4 + dIdx];
                const energized = evalState.energizedNets.has(pNet);
                const wireCol = isShort ? '#fb7185'
                  : energized ? '#facc15'
                  : evalState.plusReachNets.has(pNet) ? '#60a5fa'
                  : '#94a3b8';
                drawCellWireSegments(cx, cy, cellSize * 0.5, wm, wireCol, 10, energized, '#ffffff');
                // Khớp tròn giữa dây xoay được
                if (cell.rotatable) {
                  oval(cx, cy, 7, 7, energized ? '#fef08a' : '#cbd5e1', '#0f172a', 2);
                } else {
                  oval(cx, cy, 6, 6, '#f59e0b', '#0f172a', 2);
                }
              }
            }
          }
        }

        function drawSidePanel() {
          box(panelX, panelY, panelW, panelH, 24, '#082038ee', '#38bdf888', 2.5);

          // 1. Hải đăng trạng thái & Ampe kế
          const lit = evalState.litBulbs.length;
          const total = cfg.bulbCount;
          const statusCol = evalState.shortCircuit ? '#fb7185' : evalState.allLit ? '#4ade80' : '#fde047';
          const statusMsg = evalState.shortCircuit ? 'CẢNH BÁO ĐOẢN MẠCH!' : evalState.allLit ? 'MẠCH KÍN! ĐÈN SÁNG!' : `ĐÈN SÁNG: ${lit} / ${total}`;

          box(panelX + 18, panelY + 18, panelW - 36, 94, 16, '#0d2f4f', statusCol, 2);
          txt(statusMsg, panelX + panelW / 2, panelY + 46, 17, statusCol);
          txt(`Thao tác: ${moves}  (Chuẩn ≤ ${cfg.parClicks + 4})`, panelX + panelW / 2, panelY + 76, 14, '#cbd5e1');
          txt(`Đoản mạch: ${shortEvents} lần`, panelX + panelW / 2, panelY + 97, 13, shortEvents === 0 ? '#86efac' : '#fda4af');

          // 2. Bảng chọn vật liệu (nếu màn có khe vật liệu) hoặc hướng dẫn ký hiệu
          if (hasSlots) {
            box(panelX + 18, panelY + 126, panelW - 36, 224, 16, '#0d2f4f', '#93c5fd66', 2);
            txt('CHỌN THANH LẮP KHE', panelX + panelW / 2, panelY + 150, 15, gold);
            const items = [
              { id: 'copper', label: 'Thanh Đồng (Dẫn điện)', col: '#d97706', bd: '#fde68a' },
              { id: 'wood',   label: 'Thanh Gỗ (Cách điện)',  col: '#92400e', bd: '#fbbf24' },
              { id: 'plastic',label: 'Thanh Nhựa (Cách điện)',col: '#0284c7', bd: '#7dd3fc' }
            ];
            items.forEach((it, idx) => {
              const by = panelY + 170 + idx * 56;
              const active = selectedMat === it.id;
              box(panelX + 30, by, panelW - 60, 46, 12, active ? '#1e40af' : '#102a46', active ? gold : it.bd, active ? 3 : 1.8);
              box(panelX + 42, by + 13, 34, 20, 5, it.col, it.bd, 1.5);
              txt(it.label, panelX + 182, by + 23, 14, '#ffffff');
            });
          } else {
            box(panelX + 18, panelY + 126, panelW - 36, 224, 16, '#0d2f4f', '#93c5fd66', 2);
            txt('NGUYÊN LÝ MẠCH ĐIỆN', panelX + panelW / 2, panelY + 154, 15, gold);
            txt('• Nối từ cực (+) qua Đèn về (−)', panelX + panelW / 2, panelY + 194, 14, '#e2e8f0');
            txt('• Chạm ô dây để xoay 90°', panelX + panelW / 2, panelY + 226, 14, '#7dd3fc');
            txt('• Đóng công tắc để nối mạch', panelX + panelW / 2, panelY + 258, 14, '#fde047');
            txt('• Tránh nối tắt gây đoản mạch!', panelX + panelW / 2, panelY + 290, 14, '#fda4af');
          }

          // 3. Nút Đặt lại & phím tắt
          box(panelX + 18, panelY + 368, panelW - 36, 56, 16, '#1e3a5f', '#7dd3fc', 2);
          txt('↻ Đặt lại màn (R)', panelX + panelW / 2, panelY + 396, 17, '#ffffff');

          txt('Phím: Mũi tên chọn ô • Space/Enter xoay', panelX + panelW / 2, panelY + 460, 13, '#94a3b8');
          txt(lv.novelty || '', panelX + panelW / 2, panelY + 486, 13, '#bae6fd');
        }

        return {
          tap(x, y) {
            if (done || evalState.allLit) return;

            // Kiểm tra nút Đặt lại bên phải
            if (x >= panelX + 18 && x <= panelX + panelW - 18 && y >= panelY + 368 && y <= panelY + 424) {
              resetLevelBoard();
              return;
            }

            // Kiểm tra chọn vật liệu bên phải
            if (hasSlots) {
              const mats = ['copper', 'wood', 'plastic'];
              for (let i = 0; i < mats.length; i++) {
                const by = panelY + 170 + i * 56;
                if (x >= panelX + 30 && x <= panelX + panelW - 30 && y >= by && y <= by + 46) {
                  selectedMat = selectedMat === mats[i] ? null : mats[i];
                  sfxClick();
                  return;
                }
              }
            }

            // Kiểm tra chạm vào ô lưới
            if (x >= gridX && x <= gridX + gridW && y >= gridY && y <= gridY + gridH) {
              const cIdx = floor((x - gridX) / cellSize);
              const rIdx = floor((y - gridY) / cellSize);
              cursorR = rIdx;
              cursorC = cIdx;
              interactCell(rIdx, cIdx);
            }
          },
          move() {},
          cancel() {},
          onkeydown(e) {
            if (done || evalState.allLit) return;
            const k = (e.key || '').toLowerCase();
            if (k === 'arrowright' || k === 'd') { cursorC = (cursorC + 1) % cols; sfxClick(); }
            else if (k === 'arrowleft' || k === 'a') { cursorC = (cursorC - 1 + cols) % cols; sfxClick(); }
            else if (k === 'arrowdown' || k === 's') { cursorR = (cursorR + 1) % rows; sfxClick(); }
            else if (k === 'arrowup' || k === 'w') { cursorR = (cursorR - 1 + rows) % rows; sfxClick(); }
            else if (k === ' ' || k === 'enter') { interactCell(cursorR, cursorC); }
          },
          onkeyup() {},
          onblur() {},
          onResume() {},
          draw(dt) {
            t += dt || 0;
            const bg = ensureBg();
            if (bg) c.drawImage(bg, 0, STAGE_TOP);
            else box(0, STAGE_TOP, 1280, STAGE_BOT - STAGE_TOP, 0, '#0b192c');

            drawCircuitGrid();
            drawSidePanel();

            // Hạt tia điện
            for (let i = sparks.length - 1; i >= 0; i--) {
              const p = sparks[i];
              p.life -= dt;
              p.x += p.vx * dt;
              p.y += p.vy * dt;
              if (p.life <= 0) { sparks.splice(i, 1); continue; }
              c.globalAlpha = max(0, min(1, p.life / p.maxLife));
              oval(p.x, p.y, p.r, p.r, p.col);
              c.globalAlpha = 1;
            }

            // Thông báo nổi
            for (let i = popNotes.length - 1; i >= 0; i--) {
              const nt = popNotes[i];
              nt.life -= dt;
              nt.y -= dt * 16;
              if (nt.life <= 0) { popNotes.splice(i, 1); continue; }
              c.globalAlpha = max(0, min(1, nt.life * 1.3));
              txt(nt.msg, nt.x, nt.y, 17, nt.col, '#051026');
              c.globalAlpha = 1;
            }

            if (evalState.allLit && !done) {
              winTimer += dt;
              if (winTimer >= 0.85) {
                done = true;
                const stars = shortEvents === 0 && moves <= cfg.parClicks + 4 ? 3 : shortEvents <= 1 ? 2 : 1;
                ctx.finish(true, {
                  stars,
                  challengeDone: shortEvents === 0 && moves <= cfg.parClicks + 2,
                  summary: `Thắp sáng ${cfg.bulbCount}/${cfg.bulbCount} bóng đèn trong ${moves} thao tác!`,
                  skills: {
                    'Lắp mạch điện kín': 1,
                    'An toàn điện (không đoản mạch)': shortEvents === 0 ? 1 : 0
                  }
                });
              }
            }
          },
          debugState() {
            return {
              levelNum: lv.num,
              levelCode: lv.code,
              rows,
              cols,
              moves,
              parClicks: cfg.parClicks,
              shortEvents,
              litBulbs: evalState.litBulbs.length,
              totalBulbs: cfg.bulbCount,
              shortCircuit: evalState.shortCircuit,
              allLit: evalState.allLit,
              done,
              gridX, gridY, cellSize
            };
          }
        };
      }
    });
  }

  // Xuất helper kiểm chứng dùng được trong Node QA nếu cần
  window.__G14_EVAL__ = evaluateCircuit;
})();

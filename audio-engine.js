/* ============================================================================
 * DAO_TRI_THUC — Hệ Thống Quản Lý Âm Thanh Đa Thiết Bị (audio-engine.js)
 * Tương thích: Chrome Desktop, Android Tablet, iPadOS Safari, iPhone, Smart TV
 * Hỗ trợ: Web Audio API + HTMLAudioElement Fallback + Auto-Ducking + Recording
 * ============================================================================ */
(() => {
  'use strict';

  const scriptEl = document.currentScript;
  const ROOT_URL = scriptEl ? new URL('.', scriptEl.src).href : new URL('.', location.href).href;
  const AUDIO_BASE = new URL('assets/audio/', ROOT_URL).href;
  const SETTINGS_KEY = 'dao_audio_settings_v1';

  const DEFAULTS = {
    muted: false,
    bgmVol: 0.30,
    sfxVol: 0.65,
    voiceVol: 1.00
  };

  const BGM_MAP = {
    0: 'bgm/bgm_01_vinh_rai_ca.mp3',
    1: 'bgm/bgm_02_vuon_ca_rot.mp3',
    2: 'bgm/bgm_03_xuong_bong_bay.mp3',
    3: 'bgm/bgm_04_robot_san_sao.mp3',
    4: 'bgm/bgm_05_suoi_ve_vuon.mp3',
    5: 'bgm/bgm_06_hat_giong_bay.mp3',
    6: 'bgm/bgm_07_tho_nhay_may.mp3',
    7: null, // Sân khấu gấu hồng dùng nhạc đệm đồng bộ từng bài, không phát BGM chồng lên giai điệu
    8: 'bgm/bgm_09_tho_lat_san.mp3',
    9: 'bgm/bgm_10_ngan_ha_phan_so.mp3',
    10: 'bgm/bgm_07_tho_nhay_may.mp3', // Sân khấu rối bóng
    11: 'bgm/bgm_03_xuong_bong_bay.mp3', // Họa sĩ tắc kè
    12: 'bgm/bgm_09_tho_lat_san.mp3', // Cầu cân cú mèo
    13: 'bgm/bgm_10_ngan_ha_phan_so.mp3', // Tháp đồng hồ cát
    14: 'bgm/bgm_04_robot_san_sao.mp3', // Xưởng đèn pin điện
    15: 'bgm/bgm_02_vuon_ca_rot.mp3', // Bếp trưởng dinh dưỡng
    16: 'bgm/bgm_01_vinh_rai_ca.mp3', // Ngã tư an toàn
    17: 'bgm/bgm_05_suoi_ve_vuon.mp3', // Bưu điện rừng xanh
    18: 'bgm/bgm_06_hat_giong_bay.mp3', // Thuyền trưởng gió bốn phương
    19: 'bgm/bgm_02_vuon_ca_rot.mp3' // Khu vườn tái chế
  };

  const AMB_MAP = {
    0: 'ambient/amb_01_sea.mp3',
    1: 'ambient/amb_02_farm.mp3',
    4: 'ambient/amb_05_stream.mp3'
  };

  const PIANO_FREQS = [0, 2, 4, 5, 7, 9, 11, 12].map(k => 261.625565 * Math.pow(2, k / 12));

  // ---------- Lưu & đọc cài đặt âm thanh ----------
  let settings = loadSettings();
  function clamp01(v, fallback) {
    const n = Number(v);
    return Number.isFinite(n) ? Math.max(0, Math.min(1, n)) : fallback;
  }
  function loadSettings() {
    try {
      const raw = JSON.parse(localStorage.getItem(SETTINGS_KEY) || '{}') || {};
      return {
        muted: Boolean(raw.muted),
        bgmVol: clamp01(raw.bgmVol, DEFAULTS.bgmVol),
        sfxVol: clamp01(raw.sfxVol, DEFAULTS.sfxVol),
        voiceVol: clamp01(raw.voiceVol, DEFAULTS.voiceVol)
      };
    } catch (_) {
      return { ...DEFAULTS };
    }
  }
  function saveSettings() {
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    } catch (_) {}
    syncLegacyMuted();
  }
  function syncLegacyMuted() {
    try {
      if (typeof window.muted === 'boolean') window.muted = settings.muted;
    } catch (_) {}
  }

  // ---------- Trạng thái Web Audio & Telemetry ----------
  let ctx = null;
  let unlocked = false;
  let blocked = false;
  let hiddenPaused = false;
  let ducking = false;
  let duckDeep = false;

  let masterGain = null;
  let compressor = null;
  let analyser = null;
  let analyserData = null;
  let captureDest = null;

  let bgmGain = null;
  let ambGain = null;
  let sfxGain = null;
  let voiceGain = null;
  let pianoGain = null;

  const buffers = new Map();
  const loadingPromises = new Map();
  const htmlPools = new Map();
  const sfxCooldown = new Map();
  const telemetryEvents = [];

  function pushEvent(type, detail) {
    telemetryEvents.push({
      t: Date.now(),
      perf: +(performance.now().toFixed(1)),
      type,
      detail
    });
    if (telemetryEvents.length > 240) telemetryEvents.shift();
  }

  function audioUrl(relPath) {
    return new URL(relPath, AUDIO_BASE).href;
  }

  function ensureContext() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!ctx || ctx.state === 'closed') {
      try {
        ctx = new AC({ latencyHint: 'interactive' });
        setupAudioGraph();
      } catch (_) {
        try {
          ctx = new AC();
          setupAudioGraph();
        } catch (__) {
          ctx = null;
        }
      }
    }
    return ctx;
  }

  function setupAudioGraph() {
    if (!ctx) return;
    masterGain = ctx.createGain();
    bgmGain = ctx.createGain();
    ambGain = ctx.createGain();
    sfxGain = ctx.createGain();
    voiceGain = ctx.createGain();
    pianoGain = ctx.createGain();

    compressor = ctx.createDynamicsCompressor();
    compressor.threshold.value = -10;
    compressor.knee.value = 14;
    compressor.ratio.value = 3.5;
    compressor.attack.value = 0.004;
    compressor.release.value = 0.16;

    analyser = ctx.createAnalyser();
    analyser.fftSize = 1024;
    analyserData = new Float32Array(analyser.fftSize);

    bgmGain.connect(masterGain);
    ambGain.connect(masterGain);
    sfxGain.connect(masterGain);
    voiceGain.connect(masterGain);
    pianoGain.connect(masterGain);

    masterGain.connect(compressor);
    compressor.connect(analyser);
    analyser.connect(ctx.destination);

    try {
      captureDest = ctx.createMediaStreamDestination();
      compressor.connect(captureDest);
    } catch (_) {
      captureDest = null;
    }

    ctx.onstatechange = () => {
      if (!ctx) return;
      if (ctx.state === 'running') {
        unlocked = true;
        blocked = false;
      } else if (ctx.state === 'interrupted') {
        blocked = true;
      }
      applyVolumes();
      updateButtonLabel();
    };

    applyVolumes();
  }

  function applyVolumes() {
    const muted = settings.muted;
    const duckBgm = ducking ? (duckDeep ? 0.06 : 0.16) : 1.0;
    const duckSfx = ducking ? (duckDeep ? 0.55 : 0.72) : 1.0;

    const targetMaster = muted ? 0.0 : 1.0;
    const targetBgm = muted ? 0.0 : settings.bgmVol * duckBgm;
    const targetAmb = muted ? 0.0 : settings.bgmVol * 0.48 * duckBgm;
    const targetSfx = muted ? 0.0 : settings.sfxVol * duckSfx;
    const targetVoice = muted ? 0.0 : settings.voiceVol;
    const targetPiano = muted ? 0.0 : Math.min(1.0, settings.sfxVol * 1.15);

    if (ctx && masterGain && ctx.state === 'running') {
      const now = ctx.currentTime;
      masterGain.gain.setTargetAtTime(targetMaster, now, 0.02);
      bgmGain.gain.setTargetAtTime(targetBgm, now, 0.06);
      ambGain.gain.setTargetAtTime(targetAmb, now, 0.06);
      sfxGain.gain.setTargetAtTime(targetSfx, now, 0.02);
      voiceGain.gain.setTargetAtTime(targetVoice, now, 0.02);
      pianoGain.gain.setTargetAtTime(targetPiano, now, 0.02);
    }

    // Đồng bộ volume cho các kênh HTMLAudioElement đang dùng trực tiếp (khi chưa route qua Web Audio)
    if (bgmTrack.el && !bgmTrack.routed) bgmTrack.el.volume = clamp01(targetBgm, 0);
    if (ambTrack.el && !ambTrack.routed) ambTrack.el.volume = clamp01(targetAmb, 0);
    if (stageTrack.el && !stageTrack.routed) stageTrack.el.volume = clamp01(muted ? 0 : settings.bgmVol * 0.85, 0);
    if (waterTrack.elLow && !waterTrack.routedLow) waterTrack.elLow.volume = clamp01(muted ? 0 : settings.sfxVol * 0.35 * waterRatio, 0);
    if (waterTrack.elHigh && !waterTrack.routedHigh) waterTrack.elHigh.volume = clamp01(muted ? 0 : settings.sfxVol * 0.45 * waterRatio, 0);
  }

  function unlock(fromGesture = true) {
    const c = ensureContext();
    if (c && (c.state === 'suspended' || c.state === 'interrupted')) {
      try {
        const res = c.resume();
        if (res && res.then) {
          res.then(() => {
            if (c.state === 'running') {
              unlocked = true;
              blocked = false;
              playSilentWarmup(c);
              syncLoops();
              updateButtonLabel();
            }
          }).catch(() => {
            if (fromGesture) blocked = true;
            updateButtonLabel();
          });
        }
      } catch (_) {}
    } else if (c && c.state === 'running') {
      if (!unlocked) {
        unlocked = true;
        playSilentWarmup(c);
      }
      blocked = false;
    }
    if (fromGesture && c) {
      playSilentWarmup(c);
    }
    syncLoops();
    return c;
  }

  let warmedUp = false;
  function playSilentWarmup(c) {
    if (warmedUp || !c || c.state !== 'running') return;
    try {
      const b = c.createBuffer(1, 1, c.sampleRate);
      const s = c.createBufferSource();
      s.buffer = b;
      s.connect(c.destination);
      s.start(0);
      warmedUp = true;
    } catch (_) {}
  }

  // ---------- Nạp & phát buffer Web Audio + dự phòng HTMLAudioElement ----------
  function loadBuffer(relPath) {
    if (!relPath) return Promise.resolve(null);
    const key = relPath;
    if (buffers.has(key)) return Promise.resolve(buffers.get(key));
    if (loadingPromises.has(key)) return loadingPromises.get(key);

    const c = ensureContext();
    if (!c) return Promise.resolve(null);

    const p = fetch(audioUrl(relPath))
      .then(r => {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        return r.arrayBuffer();
      })
      .then(arr => new Promise((resolve, reject) => {
        const res = c.decodeAudioData(arr, resolve, reject);
        if (res && res.then) res.then(resolve, reject);
      }))
      .then(buf => {
        buffers.set(key, buf);
        loadingPromises.delete(key);
        return buf;
      })
      .catch(() => {
        loadingPromises.delete(key);
        return null;
      });
    loadingPromises.set(key, p);
    return p;
  }

  function getHtmlFallback(relPath, vol = 0.65, rate = 1.0) {
    if (typeof Audio === 'undefined') return null;
    const url = audioUrl(relPath);
    let pool = htmlPools.get(url);
    if (!pool) {
      pool = [];
      htmlPools.set(url, pool);
    }
    let a = pool.find(item => item.paused || item.ended);
    if (!a) {
      if (pool.length < 4) {
        a = new Audio(url);
        a.preload = 'auto';
        pool.push(a);
      } else {
        a = pool[0];
        a.currentTime = 0;
      }
    } else {
      try { a.currentTime = 0; } catch (_) {}
    }
    try {
      a.volume = clamp01(vol, 0.65);
      a.playbackRate = Math.max(0.5, Math.min(2.0, rate || 1.0));
      const p = a.play();
      if (p && p.catch) {
        p.catch(err => {
          if (err && err.name === 'NotAllowedError') {
            blocked = true;
            updateButtonLabel();
          }
        });
      }
      return a;
    } catch (_) {
      return null;
    }
  }

  function playFile(relPath, opts = {}) {
    if (settings.muted || !relPath) return null;
    const busName = opts.bus || 'sfx';
    const gainVal = opts.gain ?? 1.0;
    const rate = opts.rate ?? 1.0;
    const dedupeMs = opts.dedupeMs ?? 55;
    const key = busName + ':' + relPath;
    const nowMs = performance.now();
    const prevMs = sfxCooldown.get(key) || 0;
    if (dedupeMs > 0 && nowMs - prevMs < dedupeMs) return null;
    sfxCooldown.set(key, nowMs);

    pushEvent('sfx', { path: relPath, bus: busName, rate });

    const c = ensureContext();
    const buf = buffers.get(relPath);
    if (c && c.state === 'running' && buf && masterGain) {
      try {
        const src = c.createBufferSource();
        src.buffer = buf;
        src.playbackRate.value = Math.max(0.5, Math.min(2.0, rate));
        const g = c.createGain();
        const startAt = opts.when && opts.when > c.currentTime ? opts.when : c.currentTime;
        g.gain.setValueAtTime(gainVal, startAt);
        if (opts.dur && opts.dur > 0.08) {
          const stopAt = startAt + opts.dur;
          g.gain.setValueAtTime(gainVal, stopAt);
          g.gain.exponentialRampToValueAtTime(0.0008, stopAt + 0.16);
          src.stop(stopAt + 0.18);
        }
        const bus = busName === 'voice' ? voiceGain : busName === 'piano' ? pianoGain : sfxGain;
        src.connect(g);
        g.connect(bus);
        src.start(startAt);
        return src;
      } catch (_) {}
    }

    // Fallback sang HTMLAudioElement ngay lập tức + kích tải WebAudio cho lần sau
    loadBuffer(relPath);
    const busVol = busName === 'voice' ? settings.voiceVol : settings.sfxVol;
    return getHtmlFallback(relPath, busVol * gainVal, rate);
  }

  function preloadGameAudio(gameIdx) {
    const common = [
      'sfx/common/ui_click.mp3',
      'sfx/common/level_win.mp3',
      'sfx/common/level_fail.mp3',
      'sfx/common/star_unlock.mp3'
    ];
    const gameSfx = {
      0: ['sea_start', 'boat_move', 'boost', 'pickup_otter', 'rescue_dock', 'whirlpool_hit', 'pearl_shield', 'boat_full'],
      1: ['plant_seed', 'water_pour', 'crop_grow', 'pull_carrot', 'harvest_combo', 'well_fill', 'order_done', 'dry_warn'],
      2: ['pump_balloon', 'mix_color', 'balloon_pop', 'flush_color', 'swap_tray', 'release_balloon', 'order_correct', 'order_wrong'],
      3: ['cmd_add', 'cmd_remove', 'robot_turn', 'robot_step', 'run_start', 'collect_star', 'hit_obstacle', 'open_gate'],
      4: ['pipe_rotate', 'valve_toggle', 'pipe_connect', 'water_flow_low', 'water_flow_high', 'leak_fix', 'garden_bloom', 'undo_pipe', 'hint_chime'],
      5: ['angle_tick', 'charge_tone', 'launch_seed', 'seed_fly', 'wind_gust', 'pot_hit', 'bullseye', 'sprout_bloom', 'seed_miss'],
      6: ['rabbit_step', 'rabbit_jump', 'rabbit_double_jump', 'rabbit_land', 'collect_letter', 'word_complete', 'cloud_fall'],
      7: ['hit_sparkle', 'shield_up', 'stage_pass', 'stage_click', 'crowd_cheer'],
      8: ['tile_pick', 'tile_rotate', 'tile_move', 'tile_place', 'tile_snap_perfect', 'tile_wrong', 'tile_undo', 'floor_complete'],
      9: ['ball_launch', 'paddle_bounce', 'wall_bounce', 'block_hit', 'fraction_collect', 'energy_charge', 'power_activate', 'portal_warp', 'lose_life']
    };
    common.forEach(loadBuffer);
    (gameSfx[gameIdx] || []).forEach(name => loadBuffer(`sfx/g0${gameIdx}/${name}.mp3`));
    if (gameIdx === 7) {
      for (let i = 0; i < 8; i++) loadBuffer(`piano/p${i}.mp3`);
    }
  }

  // ---------- Trình phát Loop BGM & Ambient ----------
  const bgmTrack = { rel: null, el: null, srcNode: null, routed: false, playing: false, wanted: false };
  const ambTrack = { rel: null, el: null, srcNode: null, routed: false, playing: false, wanted: false };

  function ensureMediaTrack(track, relPath, targetGainNode) {
    if (!relPath) return null;
    const url = audioUrl(relPath);
    if (!track.el) {
      const a = new Audio();
      a.loop = true;
      a.preload = 'auto';
      a.crossOrigin = 'anonymous';
      a.onplaying = () => {
        track.playing = true;
        blocked = false;
        updateButtonLabel();
      };
      a.onpause = () => {
        track.playing = false;
      };
      a.onerror = () => {
        track.playing = false;
      };
      track.el = a;
    }
    if (track.rel !== relPath) {
      track.rel = relPath;
      track.el.src = url;
      try { track.el.load(); } catch (_) {}
    }
    if (!track.routed && ctx && ctx.state === 'running' && targetGainNode && location.protocol !== 'file:') {
      try {
        track.srcNode = ctx.createMediaElementSource(track.el);
        track.srcNode.connect(targetGainNode);
        track.routed = true;
        track.el.volume = 1.0;
      } catch (_) {
        track.routed = false;
      }
    }
    return track.el;
  }

  function controlTrack(track, relPath, targetGainNode, shouldPlay) {
    track.wanted = shouldPlay && Boolean(relPath);
    if (!track.wanted) {
      if (track.el && !track.el.paused) {
        try { track.el.pause(); } catch (_) {}
      }
      track.playing = false;
      return;
    }
    const el = ensureMediaTrack(track, relPath, targetGainNode);
    if (!el) return;
    applyVolumes();
    if (el.paused) {
      try {
        const p = el.play();
        if (p && p.then) {
          p.then(() => {
            track.playing = true;
            blocked = false;
            updateButtonLabel();
          }).catch(err => {
            track.playing = false;
            if (err && err.name === 'NotAllowedError') {
              blocked = true;
              updateButtonLabel();
            }
          });
        }
      } catch (_) {}
    }
  }

  // ---------- Trạng thái 10 game ----------
  let state = {
    game: -1,
    paused: false,
    result: null,
    bayMode: '',
    stageMode: 0,
    familyTalking: false
  };

  function shouldPlayBgm() {
    if (settings.muted || hiddenPaused || document.hidden) return false;
    const g = state.game;
    if (g < 0 || g > 11) return false;
    if (!BGM_MAP[g]) return false;
    if (state.paused || state.result !== null) return false;
    if (g === 0 && state.bayMode && state.bayMode !== 'play' && state.bayMode !== 'ready') return false;
    return true;
  }

  function shouldPlayAmb() {
    if (!shouldPlayBgm()) return false;
    return Boolean(AMB_MAP[state.game]);
  }

  function syncLoops() {
    const g = state.game;
    const playB = shouldPlayBgm();
    const playA = shouldPlayAmb();
    controlTrack(bgmTrack, g >= 0 ? BGM_MAP[g] : null, bgmGain, playB);
    controlTrack(ambTrack, g >= 0 ? AMB_MAP[g] : null, ambGain, playA);

    if (!playB || g !== 4) stopWaterFlow();
    if (!playB || g !== 5) stopCharge();
    if (g !== 7 || state.paused || state.result !== null || hiddenPaused || document.hidden) {
      pauseStageBacking();
    }
  }

  function syncState(next) {
    const prevGame = state.game;
    const prevResult = state.result;
    const prevPaused = state.paused;
    Object.assign(state, next || {});

    const gameChanged = prevGame !== state.game;
    if (gameChanged) {
      stopCharge();
      stopWaterFlow();
      stopEnglish();
      stopStageBacking();
      if (state.game >= 0) {
        preloadGameAudio(state.game);
        pushEvent('game_enter', { game: state.game });
      } else {
        pushEvent('game_exit', { prevGame });
      }
    }

    if (prevResult === null && state.result !== null) {
      stopCharge();
      stopWaterFlow();
      if (state.result === true) playCommon('level_win');
      else playCommon('level_fail');
    }

    if (!prevPaused && state.paused) {
      stopCharge();
      stopWaterFlow();
    }

    syncLoops();
  }

  function playCommon(name, opts = {}) {
    return playFile(`sfx/common/${name}.mp3`, { bus: 'sfx', ...opts });
  }

  const COMMON_SFX = new Set(['ui_click', 'level_win', 'level_fail', 'star_unlock']);

  function sfx(gameIdx, name, opts = {}) {
    if (gameIdx === null || gameIdx === undefined || gameIdx < 0) return playCommon(name, opts);
    if (gameIdx > 9) return playCommon(COMMON_SFX.has(name) ? name : 'ui_click', opts);
    return playFile(`sfx/g0${gameIdx}/${name}.mp3`, { bus: 'sfx', ...opts });
  }

  // ---------- Game 05: Dòng nước chảy liên tục theo trạng thái ----------
  const waterTrack = { elLow: null, elHigh: null, srcLow: null, srcHigh: null, routedLow: false, routedHigh: false, gainLow: null, gainHigh: null };
  let waterRatio = 0;

  function ensureWaterLoops() {
    if (!waterTrack.elLow) {
      waterTrack.elLow = new Audio(audioUrl('sfx/g04/water_flow_low.mp3'));
      waterTrack.elLow.loop = true;
      waterTrack.elLow.preload = 'auto';
      waterTrack.elLow.crossOrigin = 'anonymous';
    }
    if (!waterTrack.elHigh) {
      waterTrack.elHigh = new Audio(audioUrl('sfx/g04/water_flow_high.mp3'));
      waterTrack.elHigh.loop = true;
      waterTrack.elHigh.preload = 'auto';
      waterTrack.elHigh.crossOrigin = 'anonymous';
    }
    if (ctx && ctx.state === 'running' && sfxGain && location.protocol !== 'file:') {
      if (!waterTrack.routedLow) {
        try {
          waterTrack.gainLow = ctx.createGain();
          waterTrack.srcLow = ctx.createMediaElementSource(waterTrack.elLow);
          waterTrack.srcLow.connect(waterTrack.gainLow);
          waterTrack.gainLow.connect(sfxGain);
          waterTrack.routedLow = true;
          waterTrack.elLow.volume = 1.0;
        } catch (_) {}
      }
      if (!waterTrack.routedHigh) {
        try {
          waterTrack.gainHigh = ctx.createGain();
          waterTrack.srcHigh = ctx.createMediaElementSource(waterTrack.elHigh);
          waterTrack.srcHigh.connect(waterTrack.gainHigh);
          waterTrack.gainHigh.connect(sfxGain);
          waterTrack.routedHigh = true;
          waterTrack.elHigh.volume = 1.0;
        } catch (_) {}
      }
    }
  }

  function setWaterFlow(ratio) {
    const r = Math.max(0, Math.min(1, Number(ratio) || 0));
    waterRatio = r;
    if (r <= 0.02 || settings.muted || state.game !== 4 || state.paused || state.result !== null || document.hidden) {
      stopWaterFlow();
      return;
    }
    ensureWaterLoops();
    const lowW = Math.max(0.05, (1.0 - r * 0.7)) * 0.32;
    const highW = Math.max(0.0, r) * 0.45;
    if (ctx && ctx.state === 'running') {
      if (waterTrack.gainLow) waterTrack.gainLow.gain.setTargetAtTime(lowW, ctx.currentTime, 0.08);
      if (waterTrack.gainHigh) waterTrack.gainHigh.gain.setTargetAtTime(highW, ctx.currentTime, 0.08);
    } else {
      waterTrack.elLow.volume = clamp01(settings.sfxVol * lowW, 0);
      waterTrack.elHigh.volume = clamp01(settings.sfxVol * highW, 0);
    }
    if (waterTrack.elLow.paused) waterTrack.elLow.play().catch(() => {});
    if (waterTrack.elHigh.paused) waterTrack.elHigh.play().catch(() => {});
  }

  function stopWaterFlow() {
    waterRatio = 0;
    try { if (waterTrack.elLow && !waterTrack.elLow.paused) waterTrack.elLow.pause(); } catch (_) {}
    try { if (waterTrack.elHigh && !waterTrack.elHigh.paused) waterTrack.elHigh.pause(); } catch (_) {}
  }

  // ---------- Game 06: Thanh lực tích lũy liên tục đồng bộ min -> max -> min ----------
  let chargeNodes = null;
  let lastChargeNorm = 0;

  function setCharge(active, norm01 = 0) {
    const n = Math.max(0, Math.min(1, Number(norm01) || 0));
    lastChargeNorm = n;
    if (!active || settings.muted || state.game !== 5 || state.paused || state.result !== null || document.hidden) {
      stopCharge();
      return;
    }
    const c = ensureContext();
    if (!c || c.state !== 'running' || !sfxGain) return;

    const baseHz = 230 * Math.pow(2.55, n); // 230 Hz -> ~586 Hz -> 230 Hz mượt tai
    if (!chargeNodes) {
      try {
        const osc1 = c.createOscillator();
        const osc2 = c.createOscillator();
        const filter = c.createBiquadFilter();
        const g = c.createGain();

        osc1.type = 'triangle';
        osc2.type = 'sine';
        osc1.frequency.setValueAtTime(baseHz, c.currentTime);
        osc2.frequency.setValueAtTime(baseHz * 2, c.currentTime);

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(900 + n * 1600, c.currentTime);
        filter.Q.value = 1.2;

        g.gain.setValueAtTime(0.001, c.currentTime);
        g.gain.setTargetAtTime(0.14, c.currentTime, 0.03);

        osc1.connect(filter);
        osc2.connect(filter);
        filter.connect(g);
        g.connect(sfxGain);

        osc1.start();
        osc2.start();
        chargeNodes = { osc1, osc2, filter, g };
        pushEvent('charge_start', { norm: +n.toFixed(3), hz: +baseHz.toFixed(1) });
      } catch (_) {
        chargeNodes = null;
      }
    } else {
      const now = c.currentTime;
      chargeNodes.osc1.frequency.setTargetAtTime(baseHz, now, 0.018);
      chargeNodes.osc2.frequency.setTargetAtTime(baseHz * 2, now, 0.018);
      chargeNodes.filter.frequency.setTargetAtTime(900 + n * 1600, now, 0.025);
      chargeNodes.g.gain.setTargetAtTime(0.11 + 0.07 * n, now, 0.025);
    }
  }

  function stopCharge() {
    if (!chargeNodes) return;
    const nodes = chargeNodes;
    chargeNodes = null;
    pushEvent('charge_stop', { norm: +lastChargeNorm.toFixed(3) });
    try {
      if (ctx) {
        const now = ctx.currentTime;
        nodes.g.gain.cancelScheduledValues(now);
        nodes.g.gain.setTargetAtTime(0.0001, now, 0.015);
        setTimeout(() => {
          try { nodes.osc1.stop(); nodes.osc2.stop(); nodes.g.disconnect(); } catch (_) {}
        }, 60);
      } else {
        nodes.osc1.stop();
        nodes.osc2.stop();
      }
    } catch (_) {}
  }

  // ---------- Game 07: Giọng đọc AI Tiếng Anh (A-Z & Từ vựng) + Dự phòng MP3 ----------
  const enBuffers = new Map();
  let enQueue = [];
  let enReading = '';
  let enWebNode = null;
  let enHtmlEl = null;
  let enDemo = false;
  let enToken = 0;

  function setDucking(active, deep = false) {
    ducking = Boolean(active);
    duckDeep = Boolean(deep);
    applyVolumes();
  }

  function decodeRawPcmBase64(c, b64) {
    const raw = atob(b64);
    const len = Math.floor(raw.length / 2);
    const buf = c.createBuffer(1, len, 16000);
    const out = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      out[i] = ((raw.charCodeAt(2 * i) | (raw.charCodeAt(2 * i + 1) << 8)) << 16 >> 16) / 32768;
    }
    return buf;
  }

  function stopEnglish() {
    enToken += 1;
    enQueue.length = 0;
    enReading = '';
    enDemo = false;
    if (enWebNode) {
      try { enWebNode.onended = null; enWebNode.stop(); } catch (_) {}
      enWebNode = null;
    }
    if (enHtmlEl) {
      try { enHtmlEl.onended = enHtmlEl.onerror = null; enHtmlEl.pause(); enHtmlEl.currentTime = 0; } catch (_) {}
      enHtmlEl = null;
    }
    setDucking(state.familyTalking, false);
  }

  function nextEnglishClip(clipsObj, onFinished) {
    enReading = '';
    enWebNode = null;
    enHtmlEl = null;
    if (settings.muted || !enQueue.length) {
      enDemo = false;
      setDucking(state.familyTalking, false);
      if (typeof onFinished === 'function') onFinished();
      return;
    }
    const key = enQueue.shift();
    enReading = key;
    const token = enToken;
    setDucking(true, true);
    pushEvent('en_speak', { key, demo: enDemo });

    const c = ensureContext();
    const b64 = clipsObj && clipsObj[key];

    const finishClip = () => {
      if (token !== enToken) return;
      nextEnglishClip(clipsObj, onFinished);
    };

    // Ưu tiên phát PCM nhúng bằng Web Audio khi AudioContext running
    if (c && c.state === 'running' && voiceGain && b64) {
      try {
        if (!enBuffers.has(key)) enBuffers.set(key, decodeRawPcmBase64(c, b64));
        const src = c.createBufferSource();
        src.buffer = enBuffers.get(key);
        src.connect(voiceGain);
        src.onended = finishClip;
        enWebNode = src;
        src.start();
        return;
      } catch (_) {}
    }

    // Dự phòng bằng tệp MP3 assets/audio/en/<KEY>.mp3 qua HTMLAudioElement (hoạt động kể cả khi Web Audio lỗi/bị chặn)
    const fallbackKey = String(key).toUpperCase();
    const mp3Rel = `en/${fallbackKey}.mp3`;
    if (typeof Audio !== 'undefined') {
      const a = new Audio(audioUrl(mp3Rel));
      a.volume = clamp01(settings.voiceVol, 1.0);
      enHtmlEl = a;
      a.onended = finishClip;
      a.onerror = finishClip;
      try {
        const p = a.play();
        if (p && p.catch) {
          p.catch(err => {
            if (err && err.name === 'NotAllowedError') {
              blocked = true;
              updateButtonLabel();
            }
            finishClip();
          });
        }
        return;
      } catch (_) {}
    }
    finishClip();
  }

  function sayEnglish(key, clipsObj, opts = {}) {
    if (settings.muted || !key) return;
    if (!clipsObj?.[key] && !/^[A-Z]+$/i.test(key)) return;
    unlock(false);
    if (enReading && enReading.length > 1) stopEnglish();
    enQueue.push(key);
    if (!enReading) nextEnglishClip(clipsObj, opts.onFinished);
  }

  function spellEnglishWord(word, clipsObj, opts = {}) {
    if (!word) return;
    stopEnglish();
    if (opts.forceUnmute && settings.muted) {
      settings.muted = false;
      saveSettings();
    }
    unlock(true);
    enDemo = true;
    const upper = String(word).trim().toUpperCase();
    enQueue.push(...upper.split(''), upper);
    nextEnglishClip(clipsObj, opts.onFinished);
  }

  // ---------- Game 08: Concert Grand Piano 8 nốt + Nhạc đệm đồng bộ ----------
  const stageTrack = { idx: -1, slow: false, el: null, srcNode: null, routed: false, playing: false };

  function playPianoNote(noteIdx, when, dur = 0.65) {
    if (settings.muted) return null;
    const idx = Math.max(0, Math.min(7, Number(noteIdx) | 0));
    const rel = `piano/p${idx}.mp3`;
    const c = ensureContext();
    const whenSec = c && typeof when === 'number' && when > c.currentTime ? when : (c ? c.currentTime : 0);
    pushEvent('piano', { note: idx, dur: +Number(dur || 0.65).toFixed(3) });

    if (c && c.state === 'running' && buffers.has(rel) && pianoGain) {
      return playFile(rel, { bus: 'piano', when: whenSec, dur: Math.max(0.22, Math.min(2.4, dur)), gain: 1.0, dedupeMs: 0 });
    }
    loadBuffer(rel);
    // Nếu chưa kịp decode tệp piano/p{idx}.mp3, thử HTMLAudio pool nếu là nốt gõ trực tiếp; nếu được xếp lịch trước, fallback tổng hợp 5 họa âm piano ấm
    if (!when || !c || when - c.currentTime < 0.04) {
      return getHtmlFallback(rel, Math.min(1.0, settings.sfxVol * 1.15), 1.0);
    }
    if (c && c.state === 'running' && pianoGain) {
      const f = PIANO_FREQS[idx];
      const d = Math.max(0.22, Math.min(2.6, dur));
      const bus = c.createGain();
      bus.connect(pianoGain);
      [[1, 0.28, 1], [2.001, 0.12, 0.65], [3.004, 0.055, 0.42], [4.009, 0.024, 0.28]].forEach(([r, lv, fd]) => {
        const o = c.createOscillator(), g = c.createGain(), end = whenSec + d * fd;
        o.frequency.value = f * r;
        o.connect(g); g.connect(bus);
        g.gain.setValueAtTime(0.0001, whenSec);
        g.gain.linearRampToValueAtTime(lv, whenSec + 0.006);
        g.gain.exponentialRampToValueAtTime(lv * 0.35, end);
        g.gain.exponentialRampToValueAtTime(0.0001, end + 0.14);
        o.start(whenSec); o.stop(end + 0.18);
      });
      return bus;
    }
    return null;
  }

  function startStageBacking(songIdx, slow = false, offsetSec = 0) {
    if (songIdx < 0 || songIdx > 5) { pauseStageBacking(); return; }
    if (settings.muted || state.game !== 7 || state.paused || state.result !== null || document.hidden) return;
    const rel = `stage/backing_${songIdx}${slow ? '_slow' : ''}.mp3`;
    const url = audioUrl(rel);
    if (!stageTrack.el) {
      const a = new Audio();
      a.loop = false;
      a.preload = 'auto';
      a.crossOrigin = 'anonymous';
      a.onplaying = () => { stageTrack.playing = true; blocked = false; updateButtonLabel(); };
      a.onpause = () => { stageTrack.playing = false; };
      stageTrack.el = a;
    }
    const changed = stageTrack.idx !== songIdx || stageTrack.slow !== slow;
    if (changed) {
      stageTrack.idx = songIdx;
      stageTrack.slow = slow;
      stageTrack.el.src = url;
      try { stageTrack.el.load(); } catch (_) {}
    }
    if (!stageTrack.routed && ctx && ctx.state === 'running' && bgmGain && location.protocol !== 'file:') {
      try {
        stageTrack.srcNode = ctx.createMediaElementSource(stageTrack.el);
        stageTrack.srcNode.connect(bgmGain);
        stageTrack.routed = true;
        stageTrack.el.volume = 1.0;
      } catch (_) {
        stageTrack.routed = false;
      }
    }
    applyVolumes();
    try {
      if (Math.abs((stageTrack.el.currentTime || 0) - offsetSec) > 0.18) {
        stageTrack.el.currentTime = Math.max(0, offsetSec);
      }
    } catch (_) {}
    if (stageTrack.el.paused) {
      const p = stageTrack.el.play();
      if (p && p.catch) p.catch(() => {});
    }
  }

  function syncStageBacking(songIdx, slow, tSec) {
    if (songIdx < 0 || songIdx > 5) return;
    if (settings.muted || state.game !== 7 || state.paused || state.result !== null) return;
    if (!stageTrack.el || stageTrack.idx !== songIdx || stageTrack.slow !== slow) {
      startStageBacking(songIdx, slow, tSec);
      return;
    }
    if (stageTrack.el && !stageTrack.routed && ctx && ctx.state === 'running' && bgmGain && location.protocol !== 'file:') {
      try {
        stageTrack.srcNode = ctx.createMediaElementSource(stageTrack.el);
        stageTrack.srcNode.connect(bgmGain);
        stageTrack.routed = true;
        stageTrack.el.volume = 1.0;
        applyVolumes();
      } catch (_) {}
    }
    if (stageTrack.el.paused && tSec < (stageTrack.el.duration || 999) - 0.3) {
      stageTrack.el.play().catch(() => {});
    }
    if (stageTrack.playing && Math.abs(stageTrack.el.currentTime - tSec) > 0.24) {
      try { stageTrack.el.currentTime = Math.max(0, tSec); } catch (_) {}
    }
  }

  function pauseStageBacking() {
    if (stageTrack.el && !stageTrack.el.paused) {
      try { stageTrack.el.pause(); } catch (_) {}
    }
    stageTrack.playing = false;
  }

  function stopStageBacking() {
    pauseStageBacking();
    stageTrack.idx = -1;
    if (stageTrack.el) {
      try { stageTrack.el.currentTime = 0; } catch (_) {}
    }
  }

  // ---------- Điều khiển Bật/Tắt & Nghe thử ----------
  function toggleMute() {
    settings.muted = !settings.muted;
    saveSettings();
    if (settings.muted) {
      stopCharge();
      stopWaterFlow();
      stopEnglish();
      pauseStageBacking();
    } else {
      unlock(true);
      playCommon('ui_click');
    }
    applyVolumes();
    syncLoops();
    updatePanelUI();
    return settings.muted;
  }

  function playTestSample() {
    if (settings.muted) {
      settings.muted = false;
      saveSettings();
      updatePanelUI();
    }
    const c = unlock(true);
    applyVolumes();
    const t0 = c ? c.currentTime + 0.05 : null;
    playPianoNote(0, t0, 0.42);
    setTimeout(() => {
      const c1 = ensureContext();
      playPianoNote(2, c1 ? c1.currentTime + 0.05 : null, 0.42);
    }, 110);
    setTimeout(() => {
      const c2 = ensureContext();
      playPianoNote(4, c2 ? c2.currentTime + 0.05 : null, 0.45);
    }, 220);
    setTimeout(() => playCommon('star_unlock', { dedupeMs: 0 }), 340);
  }

  // ---------- Giao diện Bảng Điều Khiển Âm Thanh Thống Nhất ----------
  let uiBtn = null;
  let uiDialog = null;
  let uiMounted = false;
  let prevW = 0, prevH = 0, prevGamePos = -99, prevCvRectKey = '';

  function ensureStyles() {
    if (document.getElementById('dao-audio-style')) return;
    const st = document.createElement('style');
    st.id = 'dao-audio-style';
    st.textContent = `
      .dao-audio-btn{
        position:fixed;z-index:6;box-sizing:border-box;min-width:0;min-height:0;
        border:2px solid #fff;border-radius:24px;
        background:#ffe07c;color:#05335b;font:bold 16px/1.1 Arial,sans-serif;
        cursor:pointer;display:flex;align-items:center;justify-content:center;gap:4px;
        box-shadow:0 3px #b68228;padding:0 6px;user-select:none;
        white-space:nowrap;overflow:hidden;
        -webkit-tap-highlight-color:transparent;touch-action:manipulation;
      }
      .dao-audio-btn.blocked{background:#ff9f5a;color:#1b1100;animation:daoPulse 1.1s infinite alternate}
      .dao-audio-btn.muted{background:#cfdbe6;color:#334e68;box-shadow:0 3px #7a8fa3}
      @keyframes daoPulse{from{box-shadow:0 3px #a84800}to{box-shadow:0 0 16px #ffd166}}
      .dao-audio-dialog{
        border:3px solid #78d8ef;border-radius:26px;background:#083957;color:#ffffff;
        width:min(460px,92vw);padding:20px 22px;font:17px/1.45 Arial,sans-serif;
        box-shadow:0 18px 46px #001222cc;touch-action:pan-y;
      }
      .dao-audio-dialog::backdrop{background:#011c33cc}
      .dao-audio-dialog h2{margin:0 0 14px;font-size:23px;color:#ffdf69;text-align:center}
      .dao-audio-row{background:#0d486b;border:1px solid #3583a8;border-radius:16px;padding:10px 14px;margin-bottom:10px}
      .dao-audio-row-head{display:flex;justify-content:space-between;align-items:center;font-weight:700;margin-bottom:6px;font-size:16px}
      .dao-audio-slider-wrap{display:flex;align-items:center;gap:8px}
      .dao-audio-slider-wrap input[type=range]{flex:1;height:28px;accent-color:#ffd359;cursor:pointer}
      .dao-step-btn{
        min-width:38px;min-height:38px;border-radius:12px;border:2px solid #9ae9ff;
        background:#145d85;color:#fff;font:bold 20px/1 Arial;cursor:pointer;
      }
      .dao-step-btn:focus,.dao-audio-actions button:focus{outline:3px solid #ffae32}
      .dao-audio-actions{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:14px}
      .dao-audio-actions button{
        min-height:46px;border-radius:16px;border:2px solid #fff;font:bold 16px/1.2 Arial;
        cursor:pointer;padding:8px 12px;box-shadow:0 3px #0c2b45;
      }
      .dao-btn-mute{background:#ffd766;color:#083254}
      .dao-btn-test{background:#7be9df;color:#083254}
      .dao-btn-close{grid-column:span 2;background:#145f88;color:#fff}
    `;
    document.head.appendChild(st);
  }

  function updateButtonLabel() {
    if (!uiBtn) return;
    uiBtn.classList.toggle('blocked', blocked && !settings.muted);
    uiBtn.classList.toggle('muted', settings.muted);
    const btnW = uiBtn.getBoundingClientRect().width || parseFloat(uiBtn.style.width) || 151;
    const compact = btnW < 102;
    const iconOnly = btnW < 72;
    if (blocked && !settings.muted) {
      uiBtn.textContent = iconOnly ? '▶' : compact ? '▶ Tiếng' : '▶ Bật tiếng';
    } else if (settings.muted) {
      uiBtn.textContent = iconOnly ? '🔇' : compact ? '🔇 Tắt' : '🔇 Tắt tiếng';
    } else {
      uiBtn.textContent = iconOnly ? '🎚️' : compact ? '🎚️ Loa' : '🎚️ Âm thanh';
    }
    if (uiBtn.clientWidth > 0 && uiBtn.scrollWidth > uiBtn.clientWidth) {
      uiBtn.textContent = blocked && !settings.muted ? '▶' : settings.muted ? '🔇' : '🎚️';
    }
  }

  function updatePanelUI() {
    updateButtonLabel();
    if (!uiDialog) return;
    const mBtn = uiDialog.querySelector('[data-role="toggle-mute"]');
    if (mBtn) mBtn.textContent = settings.muted ? '🔊 Bật lại tiếng' : '🔇 Tắt toàn bộ';
    ['bgmVol', 'sfxVol', 'voiceVol'].forEach(k => {
      const inp = uiDialog.querySelector(`input[data-key="${k}"]`);
      const valEl = uiDialog.querySelector(`[data-val="${k}"]`);
      const pct = Math.round(settings[k] * 100);
      if (inp) inp.value = String(pct);
      if (valEl) valEl.textContent = pct + '%';
    });
  }

  function buildDialog() {
    if (uiDialog) return uiDialog;
    const d = document.createElement('dialog');
    d.className = 'dao-audio-dialog';
    d.setAttribute('aria-label', 'Bảng điều khiển âm thanh');

    const rows = [
      { key: 'bgmVol', label: '🎵 Nhạc nền', step: 5 },
      { key: 'sfxVol', label: '✨ Hiệu ứng', step: 5 },
      { key: 'voiceVol', label: '🗣️ Giọng đọc AI', step: 5 }
    ];

    d.innerHTML = `
      <h2>🎛️ Bảng Điều Khiển Âm Thanh</h2>
      ${rows.map(r => `
        <div class="dao-audio-row">
          <div class="dao-audio-row-head">
            <span>${r.label}</span>
            <span data-val="${r.key}">${Math.round(settings[r.key] * 100)}%</span>
          </div>
          <div class="dao-audio-slider-wrap">
            <button type="button" class="dao-step-btn" data-step="-${r.step}" data-key="${r.key}" aria-label="Giảm ${r.label}">−</button>
            <input type="range" min="0" max="100" step="1" value="${Math.round(settings[r.key] * 100)}" data-key="${r.key}" aria-label="${r.label}">
            <button type="button" class="dao-step-btn" data-step="${r.step}" data-key="${r.key}" aria-label="Tăng ${r.label}">+</button>
          </div>
        </div>
      `).join('')}
      <div class="dao-audio-actions">
        <button type="button" class="dao-btn-mute" data-role="toggle-mute"></button>
        <button type="button" class="dao-btn-test" data-role="test-sound">🔊 Nghe thử</button>
        <button type="button" class="dao-btn-close" data-role="close-dlg">Đóng</button>
      </div>
    `;

    d.querySelectorAll('input[type="range"]').forEach(inp => {
      inp.addEventListener('input', () => {
        const k = inp.dataset.key;
        settings[k] = clamp01(Number(inp.value) / 100, settings[k]);
        if (settings[k] > 0 && settings.muted) settings.muted = false;
        saveSettings();
        applyVolumes();
        syncLoops();
        updatePanelUI();
      });
    });

    d.querySelectorAll('.dao-step-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const k = btn.dataset.key;
        const delta = Number(btn.dataset.step) / 100;
        settings[k] = clamp01(settings[k] + delta, settings[k]);
        if (settings[k] > 0 && settings.muted) settings.muted = false;
        saveSettings();
        applyVolumes();
        syncLoops();
        updatePanelUI();
      });
    });

    d.querySelector('[data-role="toggle-mute"]').addEventListener('click', () => {
      toggleMute();
    });
    d.querySelector('[data-role="test-sound"]').addEventListener('click', () => {
      playTestSample();
    });
    d.querySelector('[data-role="close-dlg"]').addEventListener('click', () => {
      d.close();
    });

    d.addEventListener('keydown', e => {
      if (['ArrowUp', 'ArrowDown'].includes(e.key)) {
        const focusables = [...d.querySelectorAll('button, input')];
        const i = focusables.indexOf(document.activeElement);
        if (i >= 0) {
          e.preventDefault();
          focusables[(i + (e.key === 'ArrowUp' ? -1 : 1) + focusables.length) % focusables.length].focus();
        }
      }
      if (e.key === 'Escape') {
        e.preventDefault();
        d.close();
      }
      e.stopPropagation();
    });

    d.addEventListener('close', () => {
      try { uiBtn?.focus(); } catch (_) {}
    });

    document.body.appendChild(d);
    uiDialog = d;
    updatePanelUI();
    return d;
  }

  function openPanel() {
    unlock(true);
    const d = buildDialog();
    updatePanelUI();
    if (!d.open) {
      d.showModal();
      const first = d.querySelector('[data-role="test-sound"]');
      if (first) first.focus();
    }
  }

  function positionButton() {
    if (!uiBtn) return;
    const cv = document.querySelector('canvas');
    if (!cv) return;
    const r = cv.getBoundingClientRect();
    if (!r.width) return;
    const scale = r.width / 1280;
    const btnW = 151 * scale;
    const btnH = 53 * scale;
    Object.assign(uiBtn.style, {
      left: (r.left + (1280 - 160) * scale) + 'px',
      top: (r.top + 651 * scale) + 'px',
      width: btnW + 'px',
      height: btnH + 'px',
      fontSize: Math.max(10, Math.round(20 * scale)) + 'px',
      padding: '0 6px',
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      borderWidth: btnW < 72 ? '1px' : '2px'
    });
    updateButtonLabel();
  }

  function mountControlPanel() {
    if (uiMounted || !document.body) return;
    const cv = document.querySelector('canvas');
    if (!cv) return;
    uiMounted = true;
    ensureStyles();
    uiBtn = document.createElement('button');
    uiBtn.type = 'button';
    uiBtn.className = 'dao-audio-btn';
    uiBtn.setAttribute('aria-label', 'Mở bảng điều khiển âm thanh');
    uiBtn.onclick = e => {
      e.stopPropagation();
      if (blocked && !settings.muted) {
        unlock(true);
        playTestSample();
      } else {
        openPanel();
      }
    };
    document.body.appendChild(uiBtn);
    positionButton();

    window.addEventListener('resize', positionButton, { passive: true });
    window.addEventListener('orientationchange', positionButton, { passive: true });

    const tickPos = () => {
      const r = cv.getBoundingClientRect();
      const rectKey = `${Math.round(r.left)}:${Math.round(r.top)}:${Math.round(r.width)}:${Math.round(r.height)}`;
      if (innerWidth !== prevW || innerHeight !== prevH || prevGamePos !== state.game || rectKey !== prevCvRectKey) {
        prevW = innerWidth;
        prevH = innerHeight;
        prevGamePos = state.game;
        prevCvRectKey = rectKey;
        positionButton();
      }
      requestAnimationFrame(tickPos);
    };
    requestAnimationFrame(tickPos);
  }

  // ---------- Gắn sự kiện tương tác & vòng đời ứng dụng trên Tablet/TV/Desktop ----------
  function onGesture(e) {
    if (e.type === 'keydown' && e.repeat) return;
    unlock(true);
  }
  ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown'].forEach(ev => {
    window.addEventListener(ev, onGesture, { passive: true, capture: true });
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      hiddenPaused = true;
      stopCharge();
      stopWaterFlow();
      stopEnglish();
      pauseStageBacking();
      syncLoops();
    } else {
      hiddenPaused = false;
      unlock(false);
      syncLoops();
    }
  });

  window.addEventListener('pagehide', () => {
    hiddenPaused = true;
    stopCharge();
    stopWaterFlow();
    stopEnglish();
    pauseStageBacking();
    syncLoops();
  });

  window.addEventListener('pageshow', () => {
    hiddenPaused = false;
    unlock(false);
    syncLoops();
  });

  window.addEventListener('blur', () => {
    stopCharge();
    stopWaterFlow();
    pauseStageBacking();
    syncLoops();
  });

  window.addEventListener('focus', () => {
    hiddenPaused = false;
    unlock(false);
    syncLoops();
  });

  window.addEventListener('storage', e => {
    if (e.key === SETTINGS_KEY) {
      settings = loadSettings();
      applyVolumes();
      syncLoops();
      updatePanelUI();
    }
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountControlPanel);
  } else {
    mountControlPanel();
  }

  // ---------- Đo tín hiệu âm thanh thực tế đầu ra (RMS / Peak) cho QA ----------
  function getAudioTelemetry() {
    let rms = 0, peak = 0;
    if (analyser && analyserData && ctx && ctx.state === 'running') {
      analyser.getFloatTimeDomainData(analyserData);
      let sum = 0;
      for (let i = 0; i < analyserData.length; i++) {
        const v = analyserData[i];
        sum += v * v;
        const av = Math.abs(v);
        if (av > peak) peak = av;
      }
      rms = Math.sqrt(sum / analyserData.length);
    }
    const toDb = v => v > 1e-6 ? +(20 * Math.log10(v)).toFixed(2) : -120;
    return {
      unlocked,
      blocked,
      ctxState: ctx ? ctx.state : 'none',
      currentGame: state.game,
      paused: state.paused,
      result: state.result,
      ducking,
      duckDeep,
      bgmRel: bgmTrack.rel,
      bgmPlaying: Boolean(bgmTrack.playing && bgmTrack.el && !bgmTrack.el.paused),
      ambRel: ambTrack.rel,
      ambPlaying: Boolean(ambTrack.playing && ambTrack.el && !ambTrack.el.paused),
      stagePlaying: Boolean(stageTrack.playing && stageTrack.el && !stageTrack.el.paused),
      stageIdx: stageTrack.idx,
      stageSlow: stageTrack.slow,
      chargeActive: Boolean(chargeNodes),
      chargeNorm: +lastChargeNorm.toFixed(3),
      waterRatio: +waterRatio.toFixed(3),
      enReading,
      rmsDb: toDb(rms),
      peakDb: toDb(peak),
      settings: { ...settings },
      events: telemetryEvents.slice(-40)
    };
  }

  window.DaoSound = {
    unlock,
    syncState,
    sfx,
    playCommon,
    playFile,
    setWaterFlow,
    stopWaterFlow,
    setCharge,
    stopCharge,
    sayEnglish,
    spellEnglishWord,
    stopEnglish,
    playPianoNote,
    startStageBacking,
    syncStageBacking,
    pauseStageBacking,
    stopStageBacking,
    setDucking,
    toggleMute,
    openPanel,
    playTestSample,
    preloadGameAudio,
    getSettings: () => ({ ...settings }),
    getVoiceVol: () => settings.muted ? 0 : settings.voiceVol,
    getMuted: () => settings.muted,
    isBlocked: () => blocked,
    icon: () => settings.muted ? '×' : blocked ? '▶' : '♫',
    getCaptureStream: () => captureDest ? captureDest.stream : null,
    getAudioTelemetry,
    getContext: () => ensureContext(),
    audioUrl
  };
})();

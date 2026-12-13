(function () {
  "use strict";

  var STORAGE_KEY = "dao_tri_thuc_v1";

  function todayStr() {
    var d = new Date();
    var y = d.getFullYear();
    var m = String(d.getMonth() + 1).padStart(2, "0");
    var day = String(d.getDate()).padStart(2, "0");
    return y + "-" + m + "-" + day;
  }

  function diffDays(dateStrA, dateStrB) {
    if (!dateStrA || !dateStrB) return 999;
    var a = new Date(dateStrA + "T00:00:00");
    var b = new Date(dateStrB + "T00:00:00");
    return Math.round((b - a) / 86400000);
  }

  var VALID_VOICE_PRESETS = ["auto", "female", "male"];
  var VALID_VOICE_SPEEDS = [0.9, 1.0, 1.12];

  function normalizeVoiceSpeed(val) {
    var num = Number(val);
    if (!isFinite(num)) return 1.0;
    for (var i = 0; i < VALID_VOICE_SPEEDS.length; i++) {
      if (Math.abs(num - VALID_VOICE_SPEEDS[i]) < 0.015) {
        return VALID_VOICE_SPEEDS[i];
      }
    }
    return 1.0;
  }

  function createDefaultState() {
    return {
      childName: "",
      profileCreated: false,
      currentGrade: 1,
      stars: 0,
      totalStarsEarned: 0,
      streak: 1,
      lastActiveDate: todayStr(),
      stageStars: {},
      stageScores: {},
      completedStages: {},
      activePet: "dragon",
      petExp: { dragon: 0, fox: 0, owl: 0 },
      purchasedItems: {},
      unlockedBadges: [],
      freeExplore: false,
      autoRead: true,
      autoReadOverride: false,
      soundOn: true,
      voicePreset: "auto",
      voiceSpeed: 1.0,
      totalStudySeconds: 0
    };
  }

  var DEFAULT_STATE = createDefaultState();

  var state = loadState();
  var listeners = [];

  function normalizeState(raw) {
    var def = createDefaultState();
    if (!raw || typeof raw !== "object") return def;

    var merged = Object.assign({}, def, raw);
    merged.childName = typeof merged.childName === "string" ? merged.childName.slice(0, 40) : "";
    merged.profileCreated = Boolean(merged.profileCreated);
    var g = parseInt(merged.currentGrade, 10);
    merged.currentGrade = g >= 1 && g <= 5 ? g : 1;
    merged.stars = Math.max(0, Number(merged.stars) || 0);
    merged.totalStarsEarned = Math.max(merged.stars, Number(merged.totalStarsEarned) || 0);
    merged.streak = Math.max(1, Number(merged.streak) || 1);
    merged.lastActiveDate = typeof merged.lastActiveDate === "string" ? merged.lastActiveDate : todayStr();
    merged.stageStars = merged.stageStars && typeof merged.stageStars === "object" ? merged.stageStars : {};
    merged.stageScores = merged.stageScores && typeof merged.stageScores === "object" ? merged.stageScores : {};
    merged.completedStages = merged.completedStages && typeof merged.completedStages === "object" ? merged.completedStages : {};
    merged.activePet = ["dragon", "fox", "owl"].indexOf(merged.activePet) !== -1 ? merged.activePet : "dragon";
    merged.petExp = Object.assign({ dragon: 0, fox: 0, owl: 0 }, merged.petExp && typeof merged.petExp === "object" ? merged.petExp : {});
    merged.purchasedItems = merged.purchasedItems && typeof merged.purchasedItems === "object" ? merged.purchasedItems : {};
    merged.unlockedBadges = Array.isArray(merged.unlockedBadges) ? merged.unlockedBadges.slice() : [];
    merged.freeExplore = Boolean(merged.freeExplore);
    merged.autoRead = Boolean(merged.autoRead);
    merged.autoReadOverride = Boolean(merged.autoReadOverride);
    merged.soundOn = merged.soundOn === undefined ? true : Boolean(merged.soundOn);
    merged.voicePreset = VALID_VOICE_PRESETS.indexOf(merged.voicePreset) !== -1 ? merged.voicePreset : "auto";
    merged.voiceSpeed = normalizeVoiceSpeed(merged.voiceSpeed);
    merged.totalStudySeconds = Math.max(0, Number(merged.totalStudySeconds) || 0);
    return merged;
  }

  function loadState() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultState();
      return normalizeState(JSON.parse(raw));
    } catch (e) {
      return createDefaultState();
    }
  }

  function saveState() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Ignore storage quota / private mode errors gracefully
    }
    window.Family?.refresh();notify();
  }

  function notify() {
    for (var i = 0; i < listeners.length; i++) {
      try {
        listeners[i](state);
      } catch (e) {
        // Isolate subscriber errors
      }
    }
  }

  function subscribe(fn) {
    if (typeof fn === "function") listeners.push(fn);
    return function () {
      listeners = listeners.filter(function (item) {
        return item !== fn;
      });
    };
  }

  function updateStreak() {
    var today = todayStr();
    var delta = diffDays(state.lastActiveDate, today);
    if (delta === 1) {
      state.streak += 1;
      state.lastActiveDate = today;
      saveState();
    } else if (delta > 1 || delta < 0) {
      state.streak = 1;
      state.lastActiveDate = today;
      saveState();
    } else if (!state.lastActiveDate) {
      state.lastActiveDate = today;
      saveState();
    }
  }

  function getPetMeta(petId) {
    var pets = (window.DAO_DATA && window.DAO_DATA.meta && window.DAO_DATA.meta.pets) || [];
    for (var i = 0; i < pets.length; i++) {
      if (pets[i].id === petId) return pets[i];
    }
    return {
      id: petId,
      name: petId === "fox" ? "Cáo Nhanh Nhẹn" : petId === "owl" ? "Cú Thông Thái" : "Rồng Tri Thức",
      emoji: petId === "fox" ? "🦊" : petId === "owl" ? "🦉" : "🐉",
      color: "#0EA5E9",
      desc: "Người bạn đồng hành cùng bé trên Đảo Tri Thức.",
      levels: [
        { level: 1, name: "Cấp 1", desc: "Mới làm quen", minStars: 0 },
        { level: 2, name: "Cấp 2", desc: "Chăm chỉ", minStars: 80 },
        { level: 3, name: "Cấp 3", desc: "Dũng cảm", minStars: 220 },
        { level: 4, name: "Cấp 4", desc: "Huyền thoại", minStars: 450 }
      ]
    };
  }

  function getPetInfo(petId) {
    var id = petId || state.activePet || "dragon";
    var meta = getPetMeta(id);
    var levels = meta.levels && meta.levels.length ? meta.levels : [
      { level: 1, name: "Cấp 1", desc: "", minStars: 0 },
      { level: 2, name: "Cấp 2", desc: "", minStars: 80 },
      { level: 3, name: "Cấp 3", desc: "", minStars: 220 },
      { level: 4, name: "Cấp 4", desc: "", minStars: 450 }
    ];
    var exp = (state.totalStarsEarned || 0) + ((state.petExp && state.petExp[id]) || 0);
    var currentIdx = 0;
    for (var i = 0; i < levels.length; i++) {
      if (exp >= (levels[i].minStars || 0)) {
        currentIdx = i;
      }
    }
    var current = levels[currentIdx];
    var next = levels[currentIdx + 1] || null;
    var progressPercent = 100;
    if (next) {
      var base = current.minStars || 0;
      var span = Math.max(1, (next.minStars || 1) - base);
      progressPercent = Math.min(100, Math.max(0, Math.round(((exp - base) / span) * 100)));
    }
    return {
      pet: meta,
      level: current.level || (currentIdx + 1),
      levelInfo: current,
      nextLevelInfo: next,
      exp: exp,
      progressPercent: progressPercent
    };
  }

  function getAllCompletedSubjectStageIds() {
    var grades = (window.DAO_DATA && window.DAO_DATA.grades) || {};
    var knownIds = {};
    var count = 0;
    Object.keys(grades).forEach(function (gKey) {
      var grade = grades[gKey];
      if (!grade || !Array.isArray(grade.subjects)) return;
      grade.subjects.forEach(function (sub) {
        (sub.stages || []).forEach(function (st) {
          knownIds[st.id] = { gradeId: grade.id, subjectId: sub.id };
        });
      });
    });

    Object.keys(state.completedStages).forEach(function (sid) {
      if (sid.indexOf("kns_") === 0) return;
      if (Object.keys(knownIds).length === 0 || knownIds[sid]) {
        count += 1;
      }
    });
    return { count: count, knownIds: knownIds };
  }

  function countCompletedForSubject(subjectId) {
    var grades = (window.DAO_DATA && window.DAO_DATA.grades) || {};
    var count = 0;
    Object.keys(grades).forEach(function (gKey) {
      var grade = grades[gKey];
      if (!grade || !Array.isArray(grade.subjects)) return;
      grade.subjects.forEach(function (sub) {
        if (subjectId && sub.id !== subjectId) return;
        (sub.stages || []).forEach(function (st) {
          if (state.completedStages[st.id]) count += 1;
        });
      });
    });
    return count;
  }

  function countCompletedKns(filterTopicId) {
    var lifeSkills = (window.DAO_DATA && window.DAO_DATA.lifeSkills) || [];
    var valid = {};
    lifeSkills.forEach(function (topic) {
      if (filterTopicId && topic.id !== filterTopicId) return;
      (topic.levels || []).forEach(function (lv) {
        valid[lv.id] = true;
      });
    });
    var count = 0;
    Object.keys(state.completedStages).forEach(function (sid) {
      if (sid.indexOf("kns_") === 0 || valid[sid]) {
        if (!filterTopicId || valid[sid]) count += 1;
      }
    });
    return count;
  }

  function isGradeComplete(gradeId) {
    var grades = (window.DAO_DATA && window.DAO_DATA.grades) || {};
    var grade = grades[gradeId];
    if (!grade || !Array.isArray(grade.subjects) || grade.subjects.length === 0) return false;
    var totalStages = 0;
    for (var i = 0; i < grade.subjects.length; i++) {
      var stages = grade.subjects[i].stages || [];
      for (var j = 0; j < stages.length; j++) {
        totalStages += 1;
        if (!state.completedStages[stages[j].id]) return false;
      }
    }
    return totalStages > 0;
  }

  function getHighestPetLevel() {
    var best = 1;
    ["dragon", "fox", "owl"].forEach(function (pid) {
      var info = getPetInfo(pid);
      if (info.level > best) best = info.level;
    });
    return best;
  }

  function checkBadgeRule(rule) {
    if (!rule || !rule.type) return false;
    var target = Number(rule.target) || 1;
    switch (rule.type) {
      case "stages":
        return getAllCompletedSubjectStageIds().count >= target;
      case "stars":
        return Math.max(state.totalStarsEarned, state.stars) >= target;
      case "streak":
        return state.streak >= target;
      case "grade_complete":
        if (rule.filter) return isGradeComplete(rule.filter);
        return [1, 2, 3, 4, 5].some(isGradeComplete);
      case "subject_stages":
        return countCompletedForSubject(rule.filter) >= target;
      case "kns_levels":
        return countCompletedKns(rule.filter) >= target;
      case "pet_level":
        return getHighestPetLevel() >= target;
      default:
        return false;
    }
  }

  function evaluateBadges() {
    var badges = (window.DAO_DATA && window.DAO_DATA.meta && window.DAO_DATA.meta.badges) || [];
    var newlyUnlocked = [];
    badges.forEach(function (badge) {
      if (state.unlockedBadges.indexOf(badge.id) !== -1) return;
      if (checkBadgeRule(badge.rule)) {
        state.unlockedBadges.push(badge.id);
        newlyUnlocked.push(badge);
      }
    });
    if (newlyUnlocked.length > 0) {
      saveState();
    }
    return newlyUnlocked;
  }

  function setupProfile(name, gradeId) {
    var g = parseInt(gradeId, 10);
    g = g >= 1 && g <= 5 ? g : 1;
    state.childName = (name || "").trim().slice(0, 40) || "Nhà Thám Hiểm Nhí";
    state.profileCreated = true;
    state.currentGrade = g;
    if (!state.autoReadOverride) {
      state.autoRead = g <= 2;
    }
    state.lastActiveDate = todayStr();
    saveState();
    evaluateBadges();
  }

  function setGrade(gradeId) {
    var g = parseInt(gradeId, 10);
    if (!(g >= 1 && g <= 5)) return;
    state.currentGrade = g;
    if (!state.autoReadOverride) {
      state.autoRead = g <= 2;
    }
    saveState();
  }

  function setChildName(name) {
    var trimmed = (name || "").trim().slice(0, 40);
    if (!trimmed) return;
    state.childName = trimmed;
    saveState();
  }

  function setVoicePreset(preset) {
    if (VALID_VOICE_PRESETS.indexOf(preset) === -1) return state.voicePreset;
    state.voicePreset = preset;
    saveState();
    return state.voicePreset;
  }

  function setVoiceSpeed(speed) {
    state.voiceSpeed = normalizeVoiceSpeed(speed);
    saveState();
    return state.voiceSpeed;
  }

  function toggleSetting(key) {
    if(key==="learnBeforePlay"){state.learnBeforePlay=state.learnBeforePlay===false;saveState();return state.learnBeforePlay;}
    if (key === "freeExplore") {
      state.freeExplore = !state.freeExplore;
    } else if (key === "autoRead") {
      state.autoRead = !state.autoRead;
      state.autoReadOverride = true;
    } else if (key === "soundOn") {
      state.soundOn = !state.soundOn;
    }
    saveState();
    return state[key];
  }

  function isStageUnlocked(subject, stageIndex) {
    if (state.freeExplore) return true;
    if (stageIndex <= 0) return true;
    if (!subject || !Array.isArray(subject.stages)) return false;
    var prevStage = subject.stages[stageIndex - 1];
    return Boolean(prevStage && state.completedStages[prevStage.id]);
  }

  function completeStage(stageId, correctCount, totalCount, rewardStars) {
    updateStreak();
    var total = Math.max(1, Number(totalCount) || 1);
    var correct = Math.max(0, Math.min(total, Number(correctCount) || 0));
    var ratio = correct / total;
    var baseReward = Math.max(10, Number(rewardStars) || 30);

    var earnedNow = Math.round(baseReward * (ratio >= 0.99 ? 1 : ratio >= 0.6 ? 0.75 : 0.45));
    var prevBest = Number(state.stageStars[stageId]) || 0;
    var isFirstClear = !state.completedStages[stageId];
    var starsAdded = 0;

    if (isFirstClear) {
      starsAdded = earnedNow;
    } else if (earnedNow > prevBest) {
      starsAdded = earnedNow - prevBest;
    } else {
      // Bonus khích lệ khi bé ôn tập lại chặng đã hoàn thành
      starsAdded = 5;
    }

    state.stars += starsAdded;
    state.totalStarsEarned += starsAdded;
    state.stageStars[stageId] = Math.max(prevBest, earnedNow);

    var prevScore = state.stageScores[stageId];
    var pct = Math.round(ratio * 100);
    if (!prevScore || pct >= prevScore.percent) {
      state.stageScores[stageId] = {
        bestCorrect: correct,
        total: total,
        percent: pct
      };
    }

    state.completedStages[stageId] = {
      completedAt: new Date().toISOString(),
      correctCount: correct,
      totalCount: total,
      starsEarned: state.stageStars[stageId]
    };

    var newlyUnlockedBadges = evaluateBadges();
    saveState();

    return {
      starsAdded: starsAdded,
      stageBestStars: state.stageStars[stageId],
      isFirstClear: isFirstClear,
      percent: pct,
      newlyUnlockedBadges: newlyUnlockedBadges
    };
  }

  function selectPet(petId) {
    if (["dragon", "fox", "owl"].indexOf(petId) === -1) return;
    state.activePet = petId;
    saveState();
  }

  function buyShopItem(item) {
    if (!item || !item.id) return { ok: false, error: "Vật phẩm không hợp lệ." };
    var price = Number(item.price) || 0;
    if (state.stars < price) {
      return { ok: false, error: "Bé cần thêm " + (price - state.stars) + " Sao nữa nhé!" };
    }
    var prevLevel = getPetInfo(state.activePet).level;
    state.stars -= price;
    state.purchasedItems[item.id] = (state.purchasedItems[item.id] || 0) + 1;
    state.petExp[state.activePet] = (state.petExp[state.activePet] || 0) + (Number(item.bonusExp) || 20);
    var newInfo = getPetInfo(state.activePet);
    var newBadges = evaluateBadges();
    saveState();
    return {
      ok: true,
      leveledUp: newInfo.level > prevLevel,
      newLevel: newInfo.level,
      newBadges: newBadges
    };
  }

  function recordStudySeconds(sec) {
    var s = Number(sec) || 0;
    if (s <= 0) return;
    state.totalStudySeconds += s;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Ignore
    }
  }

  function exportProgressCode() {
    var payload = JSON.stringify(state);
    try {
      var b64 = window.btoa(unescape(encodeURIComponent(payload)));
      return "DTT1:" + b64;
    } catch (e) {
      return payload;
    }
  }

  function importProgressCode(rawStr) {
    if (!rawStr || typeof rawStr !== "string") {
      return { ok: false, error: "Vui lòng dán mã sao lưu vào ô trống." };
    }
    var cleaned = rawStr.trim();
    if (!cleaned) {
      return { ok: false, error: "Mã sao lưu đang trống." };
    }
    try {
      var jsonStr = cleaned;
      if (cleaned.indexOf("DTT1:") === 0) {
        var b64 = cleaned.slice(5).trim();
        jsonStr = decodeURIComponent(escape(window.atob(b64)));
      } else if (cleaned.charAt(0) !== "{") {
        jsonStr = decodeURIComponent(escape(window.atob(cleaned)));
      }
      var parsed = JSON.parse(jsonStr);
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
        return { ok: false, error: "Mã sao lưu không đúng định dạng Đảo Tri Thức." };
      }
      state = normalizeState(parsed);
      saveState();
      evaluateBadges();
      return { ok: true, message: "Đã khôi phục tiến độ của bé " + (state.childName || "") + " thành công!" };
    } catch (e) {
      return { ok: false, error: "Mã sao lưu bị lỗi hoặc thiếu ký tự. Phụ huynh hãy kiểm tra lại nhé." };
    }
  }

  function resetProgress() {
    state = createDefaultState();
    saveState();
  }

  window.DaoState = {
    DEFAULT_STATE: DEFAULT_STATE,
    get: function () {
      return state;
    },
    subscribe: subscribe,
    updateStreak: updateStreak,
    setupProfile: setupProfile,
    setGrade: setGrade,
    setChildName: setChildName,
    toggleSetting: toggleSetting,
    setVoicePreset: setVoicePreset,
    setVoiceSpeed: setVoiceSpeed,
    isStageUnlocked: isStageUnlocked,
    completeStage: completeStage,
    selectPet: selectPet,
    buyShopItem: buyShopItem,
    getPetInfo: getPetInfo,
    evaluateBadges: evaluateBadges,
    recordStudySeconds: recordStudySeconds,
    exportProgressCode: exportProgressCode,
    importProgressCode: importProgressCode,
    resetProgress: resetProgress
  };
})();

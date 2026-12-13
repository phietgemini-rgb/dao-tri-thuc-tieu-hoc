(function () {
  "use strict";

  var EYE_CARE_INTERVAL_SEC = 20 * 60; // 20 phút học theo quy tắc bảo vệ mắt 20-20-20

  var ui = {
    view: "welcome",      // "welcome" | "placement" | "main"
    tab: "map",           // "map" | "lifeskills" | "pets" | "badges" | "parent"
    mapView: "world",     // "world" | "grade" | "subject"
    browseGrade: 1,
    selectedSubjectId: null,
    knsGrade: 1,
    parentChartGrade: 1,
    isPlaying: false,
    placement: {
      idx: 0,
      answers: [],
      chosenIdx: null,
      finished: false
    },
    backupCodeCache: "",
    resetConfirmArmed: false,
    sessionStudySeconds: 0,
    eyeCareSnoozedAt: 0
  };

  function esc(str) {
    return window.DaoVisuals ? window.DaoVisuals.escHtml(str) : String(str == null ? "" : str);
  }

  function getData() {
    return window.DAO_DATA || { grades: {}, lifeSkills: [], meta: {} };
  }

  function showToast(msg, type) {
    var root = document.getElementById("toast-root");
    if (!root) return;
    var el = document.createElement("div");
    el.className = "toast-item " + (type ? "is-" + type : "");
    el.textContent = msg;
    root.appendChild(el);
    setTimeout(function () {
      el.classList.add("is-fading");
      setTimeout(function () {
        if (el.parentNode) el.parentNode.removeChild(el);
      }, 300);
    }, 2800);
  }

  function showModal(title, bodyHtml, actionsHtml) {
    var root = document.getElementById("modal-root");
    if (!root) return;
    root.innerHTML = '<div class="modal-backdrop" id="modal-backdrop">' +
      '<div class="modal-dialog" role="dialog" aria-modal="true">' +
      '<div class="modal-header">' +
      '<h3>' + esc(title) + '</h3>' +
      '<button type="button" class="modal-close-btn" id="modal-close-x" aria-label="Đóng">✕</button>' +
      "</div>" +
      '<div class="modal-body">' + bodyHtml + "</div>" +
      (actionsHtml ? '<div class="modal-actions">' + actionsHtml + "</div>" : "") +
      "</div>" +
      "</div>";

    var closeX = document.getElementById("modal-close-x");
    var backdrop = document.getElementById("modal-backdrop");
    if (closeX) closeX.onclick = closeModal;
    if (backdrop) {
      backdrop.onclick = function (e) {
        if (e.target === backdrop) closeModal();
      };
    }
  }

  function closeModal() {
    var root = document.getElementById("modal-root");
    if (root) root.innerHTML = "";
  }

  function showEyeCareReminder() {
    window.DaoAudio.playUnlock();
    showModal(
      "👀 Giờ nghỉ bảo vệ đôi mắt!",
      '<div class="eye-care-box">' +
      '<div class="eye-care-emoji">🌿👀✨</div>' +
      "<p>Bé đã học tập rất chăm chỉ suốt <b>20 phút</b> rồi đấy!</p>" +
      "<p>Hãy áp dụng quy tắc <b>20-20-20</b>: Nhìn ra xa khoảng 6 mét (nhìn cây xanh hoặc bầu trời) trong <b>20 giây</b> và chớp mắt thư giãn trước khi học tiếp nhé.</p>" +
      "</div>",
      '<button type="button" class="btn btn-primary" id="btn-eyecare-ok">Bé đã nghỉ mắt, học tiếp! 🌟</button>'
    );
    var okBtn = document.getElementById("btn-eyecare-ok");
    if (okBtn) {
      okBtn.onclick = function () {
        window.DaoAudio.playClick();
        ui.eyeCareSnoozedAt = ui.sessionStudySeconds;
        closeModal();
      };
    }
  }

  function startStudyTimer() {
    setInterval(function () {
      var st = window.DaoState.get();
      if (!st.profileCreated || document.hidden) return;
      ui.sessionStudySeconds += 1;
      if (ui.sessionStudySeconds % 10 === 0) {
        window.DaoState.recordStudySeconds(10);
      }
      if (ui.sessionStudySeconds - ui.eyeCareSnoozedAt >= EYE_CARE_INTERVAL_SEC) {
        ui.eyeCareSnoozedAt = ui.sessionStudySeconds;
        showEyeCareReminder();
      }
      var timerEl = document.getElementById("parent-session-timer");
      if (timerEl) {
        timerEl.textContent = formatStudyTime(ui.sessionStudySeconds);
      }
    }, 1000);
  }

  function formatStudyTime(totalSec) {
    var s = Math.max(0, Math.floor(totalSec || 0));
    var h = Math.floor(s / 3600);
    var m = Math.floor((s % 3600) / 60);
    var rem = s % 60;
    if (h > 0) return h + " giờ " + m + " phút";
    return String(m).padStart(2, "0") + ":" + String(rem).padStart(2, "0");
  }

  function getGradeProgress(gradeId) {
    var grades = getData().grades || {};
    var g = grades[gradeId];
    var st = window.DaoState.get();
    var total = 0;
    var done = 0;
    if (g && Array.isArray(g.subjects)) {
      g.subjects.forEach(function (sub) {
        (sub.stages || []).forEach(function (stage) {
          total += 1;
          if (st.completedStages[stage.id]) done += 1;
        });
      });
    }
    return {
      done: done,
      total: total,
      percent: total > 0 ? Math.round((done / total) * 100) : 0
    };
  }

  function renderTopBar() {
    var bar = document.getElementById("top-bar");
    if (!bar) return;
    var st = window.DaoState.get();
    if (ui.view !== "main" || ui.isPlaying) {
      bar.classList.add("hidden");
      return;
    }
    bar.classList.remove("hidden");
    var petInfo = window.DaoState.getPetInfo(st.activePet);

    bar.innerHTML = '<div class="topbar-inner">' +
      '<div class="topbar-profile" id="btn-topbar-profile" role="button" tabindex="0" title="Đổi hồ sơ hoặc lớp">' +
      '<div class="topbar-pet-mini">' + window.DaoVisuals.renderPetSvg(st.activePet, petInfo.level) + "</div>" +
      '<div class="topbar-user">' +
      '<div class="topbar-name">' + esc(st.childName || "Bạn nhỏ") + "</div>" +
      '<div class="topbar-grade">Lớp ' + st.currentGrade + " • Cấp " + petInfo.level + "</div>" +
      "</div>" +
      "</div>" +
      '<div class="topbar-pills">' +
      '<div class="stat-pill is-stars" title="Sao Tri Thức hiện có">⭐ <span>' + st.stars + "</span></div>" +
      '<div class="stat-pill is-streak" title="Chuỗi ngày học liên tiếp">🔥 <span>' + st.streak + " ngày</span></div>" +
      '<button type="button" class="icon-toggle-btn' + (st.autoRead ? " is-on" : "") + '" id="btn-toggle-autoread" title="Tự động đọc câu hỏi" aria-label="Bật tắt tự động đọc">' +
      (st.autoRead ? "🗣️" : "🤫") +
      "</button>" +
      '<button type="button" class="icon-toggle-btn' + (st.soundOn ? " is-on" : "") + '" id="btn-toggle-sound" title="Âm thanh" aria-label="Bật tắt âm thanh">' +
      (st.soundOn ? "🔊" : "🔇") +
      "</button>" +
      "</div>" +
      "</div>";

    var profBtn = document.getElementById("btn-topbar-profile");
    if (profBtn) {
      profBtn.onclick = function () {
        window.DaoAudio.playClick();
        ui.tab = "parent";
        render();
      };
    }
    var soundBtn = document.getElementById("btn-toggle-sound");
    if (soundBtn) {
      soundBtn.onclick = function () {
        var on = window.DaoState.toggleSetting("soundOn");
        if (on) window.DaoAudio.playClick();
        else window.DaoAudio.stopSpeech();
        showToast(on ? "Đã bật âm thanh 🔊" : "Đã tắt âm thanh 🔇");
        renderTopBar();
      };
    }
    var autoBtn = document.getElementById("btn-toggle-autoread");
    if (autoBtn) {
      autoBtn.onclick = function () {
        window.DaoAudio.playClick();
        var on = window.DaoState.toggleSetting("autoRead");
        showToast(on ? "Đã bật tự động đọc câu hỏi 🗣️" : "Đã tắt tự động đọc câu hỏi");
        renderTopBar();
      };
    }
  }

  function renderBottomNav() {
    var nav = document.getElementById("bottom-nav");
    if (!nav) return;
    if (ui.view !== "main" || ui.isPlaying) {
      nav.classList.add("hidden");
      return;
    }
    nav.classList.remove("hidden");

    var tabs = [
      { id: "map", icon: "🏝️", label: "Bản Đồ Đảo" },
      { id: "lifeskills", icon: "🛡️", label: "Kỹ Năng Sống" },
      { id: "pets", icon: "🐾", label: "Vườn Thú Cưng" },
      { id: "badges", icon: "🏅", label: "Huy Hiệu & Lộ Trình" },
      { id: "parent", icon: "👨‍👩‍👧", label: "Góc Phụ Huynh" }
    ];

    nav.innerHTML = tabs.map(function (t) {
      var active = ui.tab === t.id;
      return '<button type="button" class="nav-tab-btn' + (active ? " is-active" : "") + '" data-nav-tab="' + t.id + '">' +
        '<span class="nav-tab-icon">' + t.icon + "</span>" +
        '<span class="nav-tab-label">' + t.label + "</span>" +
        "</button>";
    }).join("");

    nav.querySelectorAll("[data-nav-tab]").forEach(function (btn) {
      btn.onclick = function () {
        window.DaoAudio.playClick();
        var nextTab = btn.getAttribute("data-nav-tab");
        ui.tab = nextTab;
        if (nextTab === "map") {
          ui.mapView = "world";
          ui.selectedSubjectId = null;
        }
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      };
    });
  }

  function renderWelcomeView(main) {
    var grades = getData().grades || {};
    var st = window.DaoState.get();
    var gradeCards = [1, 2, 3, 4, 5].map(function (gId) {
      var g = grades[gId] || { id: gId, shortName: "Lớp " + gId, mascotName: "Bạn nhỏ", themeColor: "#0EA5E9", mascot: "" };
      var fallbacks = ["🐰", "🐿️", "🦊", "🐼", "🐉"];
      return '<button type="button" class="welcome-grade-card" data-pick-grade="' + gId + '" style="--card-accent:' + esc(g.themeColor || "#0EA5E9") + '">' +
        '<div class="welcome-mascot-wrap">' +
        (g.mascot
          ? '<img src="' + esc(g.mascot) + '" alt="' + esc(g.mascotName) + '" class="welcome-mascot-img" onerror="this.style.display=\'none\';this.nextElementSibling.style.display=\'flex\';" />' +
            '<div class="welcome-mascot-fallback" style="display:none;">' + fallbacks[gId - 1] + "</div>"
          : '<div class="welcome-mascot-fallback">' + fallbacks[gId - 1] + "</div>") +
        "</div>" +
        '<div class="welcome-grade-title">' + esc(g.shortName || ("Lớp " + gId)) + "</div>" +
        '<div class="welcome-grade-sub">' + esc(g.mascotName || "") + "</div>" +
        "</button>";
    }).join("");

    main.innerHTML = '<section class="welcome-screen">' +
      '<div class="welcome-hero-card">' +
      '<div class="welcome-badge">✨ Chuẩn Thông tư 32/2018 &amp; Công dân số 02/2025</div>' +
      '<h1 class="welcome-title">Chào mừng đến với Đảo Tri Thức Tiểu Học!</h1>' +
      '<p class="welcome-subtitle">Khám phá 5 hòn đảo rực rỡ từ Lớp 1 đến Lớp 5, rèn luyện Kỹ năng sống và nuôi dưỡng Thú Cưng thông minh.</p>' +
      '<div class="welcome-name-box">' +
      '<label for="input-child-name" class="welcome-label">Tên gọi thân mật của bé:</label>' +
      '<input type="text" id="input-child-name" class="text-input" maxlength="32" placeholder="Ví dụ: Bông, Bin, Minh Anh..." value="' + esc(st.childName || "") + '" />' +
      "</div>" +
      '<div class="welcome-placement-cta">' +
      '<button type="button" class="btn btn-accent btn-large" id="btn-start-placement">🧭 Làm bài kiểm tra xếp lớp (5 câu)</button>' +
      '<div class="welcome-or">Hoặc chọn lớp học của bé để vào ngay:</div>' +
      "</div>" +
      '<div class="welcome-grade-grid">' + gradeCards + "</div>" +
      "</div>" +
      "</section>";

    var nameInput = document.getElementById("input-child-name");
    var placementBtn = document.getElementById("btn-start-placement");
    if (placementBtn) {
      placementBtn.onclick = function () {
        window.DaoAudio.playClick();
        var val = nameInput ? nameInput.value.trim() : "";
        if (val) window.DaoState.setChildName(val);
        ui.placement = { idx: 0, answers: [], chosenIdx: null, finished: false };
        ui.view = "placement";
        render();
      };
    }

    main.querySelectorAll("[data-pick-grade]").forEach(function (btn) {
      btn.onclick = function () {
        window.DaoAudio.playUnlock();
        var gId = parseInt(btn.getAttribute("data-pick-grade"), 10);
        var val = nameInput ? nameInput.value.trim() : "";
        window.DaoState.setupProfile(val, gId);
        ui.browseGrade = gId;
        ui.knsGrade = gId;
        ui.parentChartGrade = gId;
        ui.view = "main";
        ui.tab = "map";
        ui.mapView = "grade";
        render();
      };
    });
  }

  function renderPlacementView(main) {
    var quiz = (getData().meta && getData().meta.placementQuiz) || [];
    if (quiz.length === 0) {
      ui.view = "welcome";
      render();
      return;
    }

    if (ui.placement.finished) {
      var correctCount = 0;
      var highestRightGrade = 1;
      ui.placement.answers.forEach(function (ans, i) {
        if (ans && ans.correct) {
          correctCount += 1;
          var gl = Number(quiz[i].gradeLevel) || (i + 1);
          if (gl > highestRightGrade) highestRightGrade = gl;
        }
      });
      var suggestedGrade = correctCount === 0 ? 1 : Math.min(5, Math.max(1, highestRightGrade));

      main.innerHTML = '<section class="welcome-screen">' +
        '<div class="welcome-hero-card placement-result-card">' +
        '<div class="placement-icon">🎓</div>' +
        '<h2 class="welcome-title">Kết quả Xếp lớp cho bé</h2>' +
        '<p class="welcome-subtitle">Bé trả lời đúng <b>' + correctCount + "/" + quiz.length + '</b> câu thử sức!</p>' +
        '<div class="placement-suggest-box">' +
        '<div>Đảo gợi ý phù hợp nhất:</div>' +
        '<div class="placement-suggest-grade">🏝️ Lớp ' + suggestedGrade + "</div>" +
        "</div>" +
        '<div class="summary-actions">' +
        '<button type="button" class="btn btn-soft" id="btn-place-back">Chọn lớp khác</button>' +
        '<button type="button" class="btn btn-primary" id="btn-place-go">Vào học Lớp ' + suggestedGrade + " ngay 🚀</button>" +
        "</div>" +
        "</div>" +
        "</section>";

      document.getElementById("btn-place-back").onclick = function () {
        window.DaoAudio.playClick();
        ui.view = "welcome";
        render();
      };
      document.getElementById("btn-place-go").onclick = function () {
        window.DaoAudio.playUnlock();
        window.DaoState.setupProfile(window.DaoState.get().childName, suggestedGrade);
        ui.browseGrade = suggestedGrade;
        ui.knsGrade = suggestedGrade;
        ui.parentChartGrade = suggestedGrade;
        ui.view = "main";
        ui.tab = "map";
        ui.mapView = "grade";
        render();
      };
      return;
    }

    var q = quiz[ui.placement.idx];
    var chosen = ui.placement.chosenIdx;
    var answered = chosen !== null;
    var letters = ["A", "B", "C", "D"];
    var pGrade = q.gradeLevel || (ui.placement.idx + 1);
    var pArt = window.DaoOptionArt;
    var pHeroHtml = (pArt && typeof pArt.renderQuestionHeroBanner === "function")
      ? '<div class="vis-card vis-hero-banner-card">' + pArt.renderQuestionHeroBanner(q, { subjectId: "toan", gradeId: pGrade }) + "</div>"
      : "";
    var hasLongPlacementOpt = (q.options || []).some(function (opt) { return String(opt || "").trim().length > 22; });

    var optsHtml = (q.options || []).map(function (opt, i) {
      var cls = "option-btn option-visual-card";
      var optStr = String(opt == null ? "" : opt).trim();
      var isShort = optStr.length > 0 && optStr.length <= 16 && optStr.split(/\s+/).filter(Boolean).length <= 4;
      if (!isShort) cls += " is-long-opt";
      if (answered) {
        if (i === q.answer) cls += " is-right";
        else if (i === chosen) cls += " is-wrong";
      }
      var letter = letters[i] || String(i + 1);
      var badgeHtml = (pArt && typeof pArt.getLetterBadgeImg === "function")
        ? pArt.getLetterBadgeImg(letter, 42)
        : '<span class="option-badge">' + letter + "</span>";
      var artHtml = (pArt && typeof pArt.renderOptionArt === "function")
        ? pArt.renderOptionArt(optStr, {
          subjectId: "toan",
          gradeId: pGrade,
          questionType: "quiz_visual",
          prompt: q.prompt,
          optionIdx: i
        })
        : "";
      var labelHtml = (isShort && pArt && typeof pArt.renderGraphicWordImg === "function")
        ? ('<div class="option-graphic-label">' +
            pArt.renderGraphicWordImg(optStr, { maxChars: 16 }) +
            '<span class="option-sub-text">' + esc(optStr) + "</span>" +
          "</div>")
        : '<span class="option-text">' + esc(optStr) + "</span>";

      return '<button type="button" class="' + cls + '" data-pq-opt="' + i + '"' + (answered ? " disabled" : "") + ">" +
        '<div class="option-card-top">' +
        '<span class="option-letter-slot">' + badgeHtml + "</span>" +
        (artHtml ? '<div class="option-art-frame">' + artHtml + "</div>" : "") +
        "</div>" +
        '<div class="option-card-bottom">' + labelHtml + "</div>" +
        "</button>";
    }).join("");

    var feedbackHtml = "";
    if (answered) {
      var ok = chosen === q.answer;
      feedbackHtml = '<div class="feedback-banner ' + (ok ? "is-correct" : "is-wrong") + '">' +
        '<div class="feedback-head">' + (ok ? "Tuyệt vời! 🌟" : "Ghi nhớ nhé! 💡") + "</div>" +
        '<div class="feedback-explain">' + esc(q.explain || "") + "</div>" +
        '<button type="button" class="btn btn-primary" id="btn-pq-next">' +
        (ui.placement.idx >= quiz.length - 1 ? "Xem kết quả xếp lớp 🎓" : "Câu tiếp theo →") +
        "</button>" +
        "</div>";
    }

    main.innerHTML = '<section class="welcome-screen">' +
      '<div class="question-card placement-card">' +
      '<div class="play-topbar">' +
      '<button type="button" class="btn btn-soft" id="btn-pq-exit">← Quay lại</button>' +
      '<div class="play-progress-text">Bài kiểm tra xếp lớp • Câu ' + (ui.placement.idx + 1) + "/" + quiz.length + "</div>" +
      '<span class="grade-chip">Thử sức Lớp ' + pGrade + "</span>" +
      "</div>" +
      pHeroHtml +
      '<h2 class="question-prompt">' + esc(q.prompt) + "</h2>" +
      '<div class="placement-speak-row">' +
      '<button type="button" class="btn-speak btn-pq-speak' + (window.DaoAudio && window.DaoAudio.isSpeaking && window.DaoAudio.isSpeaking() ? " is-speaking" : "") + '" id="btn-pq-speak" aria-label="Đọc câu hỏi">' +
      '<span>🔊</span><span class="btn-speak-label">' + (window.DaoAudio && window.DaoAudio.isSpeaking && window.DaoAudio.isSpeaking() ? "Đang đọc..." : "Đọc câu hỏi") + "</span>" +
      "</button>" +
      "</div>" +
      '<div class="options-grid' + (hasLongPlacementOpt ? " is-long-grid" : "") + '">' + optsHtml + "</div>" +
      feedbackHtml +
      "</div>" +
      "</section>";

    var pqSpeakBtn = document.getElementById("btn-pq-speak");
    if (pqSpeakBtn) {
      pqSpeakBtn.onclick = function () {
        window.DaoAudio.playClick();
        if (window.DaoAudio.isSpeaking && window.DaoAudio.isSpeaking()) {
          window.DaoAudio.stopSpeech();
          return;
        }
        window.DaoAudio.speak(q.prompt || "", q.lang || "vi", {
          subjectId: "toan",
          gradeId: pGrade,
          role: "question",
          force: true
        });
      };
    }

    document.getElementById("btn-pq-exit").onclick = function () {
      window.DaoAudio.playClick();
      window.DaoAudio.stopSpeech();
      ui.view = "welcome";
      render();
    };

    main.querySelectorAll("[data-pq-opt]").forEach(function (btn) {
      btn.onclick = function () {
        if (ui.placement.chosenIdx !== null) return;
        var idx = parseInt(btn.getAttribute("data-pq-opt"), 10);
        ui.placement.chosenIdx = idx;
        var ok = idx === q.answer;
        if (ok) window.DaoAudio.playCorrect();
        else window.DaoAudio.playWrong();
        ui.placement.answers[ui.placement.idx] = { correct: ok, gradeLevel: q.gradeLevel };
        render();
      };
    });

    var nextBtn = document.getElementById("btn-pq-next");
    if (nextBtn) {
      nextBtn.onclick = function () {
        window.DaoAudio.playClick();
        window.DaoAudio.stopSpeech();
        if (ui.placement.idx < quiz.length - 1) {
          ui.placement.idx += 1;
          ui.placement.chosenIdx = null;
        } else {
          ui.placement.finished = true;
        }
        render();
      };
    }
  }

  function renderMapTab(main) {
    if (ui.mapView === "subject") {
      renderSubjectStagesView(main);
      return;
    }
    if (ui.mapView === "grade") {
      renderGradeSubjectsView(main);
      return;
    }

    // World Map View
    var st = window.DaoState.get();
    var grades = getData().grades || {};
    var fallbacks = ["🐰", "🐿️", "🦊", "🐼", "🐉"];

    var islandsHtml = [1, 2, 3, 4, 5].map(function (gId) {
      var g = grades[gId] || { id: gId, name: "Đảo Lớp " + gId, shortName: "Lớp " + gId, mascotName: "Linh vật", themeColor: "#0EA5E9", tagline: "Khám phá tri thức lớp " + gId };
      var prog = getGradeProgress(gId);
      var isCurrent = st.currentGrade === gId;
      return '<article class="island-card' + (isCurrent ? " is-current" : "") + '" data-open-grade="' + gId + '" style="--island-color:' + esc(g.themeColor || "#0EA5E9") + '">' +
        (isCurrent ? '<span class="island-current-tag">Lớp của bé</span>' : "") +
        '<div class="island-card-top">' +
        '<div class="island-avatar-box">' +
        (g.mascot
          ? '<img src="' + esc(g.mascot) + '" alt="' + esc(g.mascotName) + '" class="island-avatar-img" onerror="this.style.display=\'none\';this.nextElementSibling.style.display=\'flex\';" />' +
            '<div class="island-avatar-fallback" style="display:none;">' + fallbacks[gId - 1] + "</div>"
          : '<div class="island-avatar-fallback">' + fallbacks[gId - 1] + "</div>") +
        "</div>" +
        '<div class="island-info">' +
        '<div class="island-short">' + esc(g.shortName || ("Lớp " + gId)) + " • " + esc(g.mascotName || "") + "</div>" +
        '<h3 class="island-name">' + esc(g.name) + "</h3>" +
        '<p class="island-tagline">' + esc(g.tagline || "") + "</p>" +
        "</div>" +
        "</div>" +
        '<div class="island-progress-row">' +
        '<div class="progress-track"><div class="progress-fill" style="width:' + prog.percent + '%"></div></div>' +
        '<span class="progress-text">' + prog.done + "/" + prog.total + " chặng (" + prog.percent + "%)</span>" +
        "</div>" +
        '<div class="island-card-foot">' +
        '<span class="island-subj-count">' + ((g.subjects && g.subjects.length) || 0) + " môn học</span>" +
        '<span class="island-enter-pill">Khám phá đảo →</span>' +
        "</div>" +
        "</article>";
    }).join("");

    // Đảo Kỹ Năng Sống
    var knsIslandHtml = '<article class="island-card is-kns" id="btn-open-kns-island" style="--island-color:#10B981">' +
      '<div class="island-card-top">' +
      '<div class="island-avatar-box"><div class="island-avatar-fallback">🛡️</div></div>' +
      '<div class="island-info">' +
      '<div class="island-short">Kỹ năng thực tế • Thông tư 02/2025</div>' +
      '<h3 class="island-name">Đảo Kỹ Năng Sống &amp; Công Dân Số</h3>' +
      '<p class="island-tagline">6 chuyên đề sinh tồn, giao tiếp, môi trường và an toàn trên không gian mạng cho cả 5 lớp.</p>' +
      "</div>" +
      "</div>" +
      '<div class="island-card-foot">' +
      '<span class="island-subj-count">6 chuyên đề × 5 cấp độ</span>' +
      '<span class="island-enter-pill">Vào đảo ngay →</span>' +
      "</div>" +
      "</article>";

    main.innerHTML = '<section class="page-section">' +
      '<div class="world-hero-banner">' +
      '<img src="./assets/mascots/island_world_bg.jpg" alt="Bản đồ quần đảo Đảo Tri Thức" class="world-hero-bg" onerror="this.style.display=\'none\';" />' +
      '<div class="world-hero-overlay">' +
      '<div class="world-hero-content">' +
      '<span class="hero-pill">🗺️ Quần đảo Tri Thức</span>' +
      '<h1>Xin chào ' + esc(st.childName || "nhà thám hiểm") + '! Hôm nay mình học gì nào?</h1>' +
      "<p>Chọn một hòn đảo từ Lớp 1 đến Lớp 5 để bắt đầu hành trình chinh phục Sao Tri Thức.</p>" +
      '<div class="hero-actions">' +
      '<button type="button" class="btn btn-primary" id="btn-continue-my-grade">🚀 Vào ngay Lớp ' + st.currentGrade + "</button>" +
      (st.freeExplore ? '<span class="free-explore-badge">🔓 Đang bật Mở khóa Tự do</span>' : "") +
      "</div>" +
      "</div>" +
      "</div>" +
      "</div>" +
      '<div class="section-head-row">' +
      '<h2>🏝️ 5 Đảo Học Tập &amp; Đảo Kỹ Năng Sống</h2>' +
      "</div>" +
      '<div class="islands-grid">' + islandsHtml + knsIslandHtml + "</div>" +
      "</section>";

    var contBtn = document.getElementById("btn-continue-my-grade");
    if (contBtn) {
      contBtn.onclick = function () {
        window.DaoAudio.playClick();
        ui.browseGrade = st.currentGrade;
        ui.mapView = "grade";
        render();
      };
    }

    main.querySelectorAll("[data-open-grade]").forEach(function (card) {
      card.onclick = function () {
        window.DaoAudio.playClick();
        ui.browseGrade = parseInt(card.getAttribute("data-open-grade"), 10);
        ui.mapView = "grade";
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      };
    });

    var knsCard = document.getElementById("btn-open-kns-island");
    if (knsCard) {
      knsCard.onclick = function () {
        window.DaoAudio.playClick();
        ui.tab = "lifeskills";
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      };
    }
  }

  function renderGradeSubjectsView(main) {
    var grades = getData().grades || {};
    var st = window.DaoState.get();
    var g = grades[ui.browseGrade];

    if (!g) {
      main.innerHTML = '<div class="empty-card"><p>Không tìm thấy dữ liệu Lớp ' + ui.browseGrade + '.</p><button type="button" class="btn btn-primary" id="btn-back-world">Quay lại Bản Đồ Đảo</button></div>';
      document.getElementById("btn-back-world").onclick = function () { ui.mapView = "world"; render(); };
      return;
    }

    var gradeTabs = [1, 2, 3, 4, 5].map(function (num) {
      return '<button type="button" class="grade-switch-pill' + (num === ui.browseGrade ? " is-active" : "") + '" data-switch-grade="' + num + '">Lớp ' + num + "</button>";
    }).join("");

    var subjectsHtml = (g.subjects || []).map(function (sub) {
      var stages = sub.stages || [];
      var doneCount = 0;
      stages.forEach(function (sg) {
        if (st.completedStages[sg.id]) doneCount += 1;
      });
      var isMandatory = sub.mandatory !== false;
      return '<article class="subject-card" data-open-subject="' + esc(sub.id) + '" style="--sub-color:' + esc(sub.color || "#3B82F6") + '">' +
        '<div class="subject-card-head">' +
        '<div class="subject-icon-box">' + window.DaoVisuals.renderSubjectIcon(sub.icon, 52) + "</div>" +
        '<span class="mandatory-tag ' + (isMandatory ? "is-mandatory" : "is-optional") + '">' +
        (isMandatory ? "Bắt buộc" : "Tự chọn") +
        "</span>" +
        "</div>" +
        '<h3 class="subject-name">' + esc(sub.name) + "</h3>" +
        '<p class="subject-desc">' + esc(sub.description || "Khám phá 4 chặng thử thách tương tác thú vị.") + "</p>" +
        '<div class="subject-foot">' +
        '<div class="stage-dots">' +
        stages.map(function (sg) {
          var ok = Boolean(st.completedStages[sg.id]);
          return '<span class="stage-dot' + (ok ? " is-done" : "") + (sg.isBoss ? " is-boss" : "") + '" title="' + esc(sg.title) + '">' + (sg.isBoss ? "👑" : (ok ? "✓" : sg.stageNum)) + "</span>";
        }).join("") +
        "</div>" +
        '<span class="subject-prog-txt">' + doneCount + "/" + stages.length + " chặng</span>" +
        "</div>" +
        "</article>";
    }).join("");

    main.innerHTML = '<section class="page-section">' +
      '<div class="subpage-header">' +
      '<button type="button" class="btn btn-soft" id="btn-back-world">← Bản đồ 5 đảo</button>' +
      '<div class="grade-switch-bar">' + gradeTabs + "</div>" +
      "</div>" +
      '<div class="grade-banner" style="--island-color:' + esc(g.themeColor || "#0EA5E9") + ';--island-soft:' + esc(g.bgSoft || "#F0F9FF") + '">' +
      '<div class="grade-banner-mascot">' +
      (g.mascot
        ? '<img src="' + esc(g.mascot) + '" alt="' + esc(g.mascotName) + '" onerror="this.style.display=\'none\';" />'
        : "") +
      "</div>" +
      '<div class="grade-banner-info">' +
      '<h1>' + esc(g.name) + "</h1>" +
      '<p>' + esc(g.tagline || "") + " • Linh vật đồng hành: <b>" + esc(g.mascotName || "") + "</b></p>" +
      "</div>" +
      "</div>" +
      '<div class="subjects-grid">' + subjectsHtml + "</div>" +
      "</section>";

    document.getElementById("btn-back-world").onclick = function () {
      window.DaoAudio.playClick();
      ui.mapView = "world";
      render();
    };

    main.querySelectorAll("[data-switch-grade]").forEach(function (btn) {
      btn.onclick = function () {
        window.DaoAudio.playClick();
        ui.browseGrade = parseInt(btn.getAttribute("data-switch-grade"), 10);
        render();
      };
    });

    main.querySelectorAll("[data-open-subject]").forEach(function (card) {
      card.onclick = function () {
        window.DaoAudio.playClick();
        ui.selectedSubjectId = card.getAttribute("data-open-subject");
        ui.mapView = "subject";
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      };
    });
  }

  function renderSubjectStagesView(main) {
    var grades = getData().grades || {};
    var g = grades[ui.browseGrade];
    var st = window.DaoState.get();
    var sub = null;
    if (g && Array.isArray(g.subjects)) {
      for (var i = 0; i < g.subjects.length; i++) {
        if (g.subjects[i].id === ui.selectedSubjectId) {
          sub = g.subjects[i];
          break;
        }
      }
    }
    if (!sub) {
      ui.mapView = "grade";
      render();
      return;
    }

    var stages = sub.stages || [];
    var bossStageIdx = -1;
    stages.forEach(function (sg, idx) {
      if (sg.isBoss) bossStageIdx = idx;
    });

    var nodesHtml = stages.map(function (sg, idx) {
      var unlocked = window.DaoState.isStageUnlocked(sub, idx);
      var completed = st.completedStages[sg.id];
      var bestStars = st.stageStars[sg.id] || 0;
      var alignCls = idx % 2 === 0 ? "is-left" : "is-right";
      var statusCls = completed ? "is-done" : unlocked ? "is-open" : "is-locked";

      return '<div class="stage-node-row ' + alignCls + '">' +
        '<div class="stage-node-card ' + statusCls + (sg.isBoss ? " is-boss-node" : "") + '" style="--sub-color:' + esc(sub.color || "#3B82F6") + '">' +
        '<div class="stage-node-badge">' + (sg.isBoss ? "👑 BOSS" : "Chặng " + sg.stageNum) + "</div>" +
        '<div class="stage-node-meta">' + esc(sg.semester || "") + " • ⭐ +" + (sg.rewardStars || 30) + "</div>" +
        '<h3 class="stage-node-title">' + esc(sg.title) + "</h3>" +
        '<div class="stage-node-foot">' +
        (completed
          ? '<span class="stage-done-pill">✓ Đã đạt ' + bestStars + " ⭐</span>"
          : unlocked
            ? '<span class="stage-ready-pill">Sẵn sàng chinh phục</span>'
            : '<span class="stage-lock-pill">🔒 Hoàn thành chặng trước để mở</span>') +
        '<button type="button" class="btn ' + (sg.isBoss ? "btn-accent" : "btn-primary") + ' btn-play-stage" data-play-stage-idx="' + idx + '"' + (unlocked ? "" : " disabled") + ">" +
        (completed ? "Ôn tập lại 🔄" : sg.isBoss ? "Đấu Boss Tổng Kết ⚔️" : "Chơi ngay ▶") +
        "</button>" +
        "</div>" +
        "</div>" +
        "</div>";
    }).join("");

    var bossBtnHtml = "";
    if (bossStageIdx >= 0) {
      var bossUnlocked = window.DaoState.isStageUnlocked(sub, bossStageIdx);
      bossBtnHtml = '<button type="button" class="btn btn-accent" id="btn-quick-boss"' + (bossUnlocked ? "" : " disabled") + ">👑 Chơi Boss Tổng Kết</button>";
    }

    main.innerHTML = '<section class="page-section">' +
      '<div class="subpage-header">' +
      '<button type="button" class="btn btn-soft" id="btn-back-subjects">← Danh sách môn Lớp ' + ui.browseGrade + "</button>" +
      bossBtnHtml +
      "</div>" +
      '<div class="subject-hero-banner" style="--sub-color:' + esc(sub.color || "#3B82F6") + '">' +
      '<div class="subject-hero-icon">' + window.DaoVisuals.renderSubjectIcon(sub.icon, 60) + "</div>" +
      '<div>' +
      '<div class="subject-hero-tags">' +
      '<span class="grade-chip">' + esc(g.shortName || ("Lớp " + ui.browseGrade)) + "</span>" +
      '<span class="mandatory-tag ' + (sub.mandatory !== false ? "is-mandatory" : "is-optional") + '">' + (sub.mandatory !== false ? "Môn Bắt buộc" : "Môn Tự chọn") + "</span>" +
      "</div>" +
      "<h1>" + esc(sub.name) + "</h1>" +
      "<p>" + esc(sub.description || "") + "</p>" +
      "</div>" +
      "</div>" +
      '<div class="winding-map-container">' +
      window.DaoVisuals.renderStagePathSvg(stages.length) +
      '<div class="stage-nodes-list">' + nodesHtml + "</div>" +
      "</div>" +
      "</section>";

    document.getElementById("btn-back-subjects").onclick = function () {
      window.DaoAudio.playClick();
      ui.mapView = "grade";
      render();
    };

    function launchStageByIdx(idx) {
      var sg = stages[idx];
      if (!sg) return;
      window.DaoAudio.playClick();
      ui.isPlaying = true;
      renderTopBar();
      renderBottomNav();
      window.DaoGameEngine.startStage({
        container: main,
        title: sub.name + " — " + sg.title,
        subjectId: sub.id,
        subjectName: sub.name,
        gradeId: ui.browseGrade,
        mascot: (g && g.mascot) || "",
        mascotName: (g && g.mascotName) || "",
        rewardStars: sg.rewardStars || 30,
        questions: sg.questions || [],
        themeColor: sub.color || "#0EA5E9",
        onComplete: function (correct, total) {
          return window.DaoState.completeStage(sg.id, correct, total, sg.rewardStars || 30);
        },
        onExit: function () {
          ui.isPlaying = false;
          render();
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      });
    }

    main.querySelectorAll("[data-play-stage-idx]").forEach(function (btn) {
      btn.onclick = function () {
        launchStageByIdx(parseInt(btn.getAttribute("data-play-stage-idx"), 10));
      };
    });

    var quickBoss = document.getElementById("btn-quick-boss");
    if (quickBoss && bossStageIdx >= 0) {
      quickBoss.onclick = function () {
        launchStageByIdx(bossStageIdx);
      };
    }
  }

  function renderLifeSkillsTab(main) {
    var topics = getData().lifeSkills || [];
    var st = window.DaoState.get();

    var gradePills = [1, 2, 3, 4, 5].map(function (gId) {
      return '<button type="button" class="grade-switch-pill' + (gId === ui.knsGrade ? " is-active" : "") + '" data-kns-grade="' + gId + '">Lớp ' + gId + "</button>";
    }).join("");

    var cardsHtml = topics.map(function (topic) {
      var levels = topic.levels || [];
      var lv = null;
      for (var i = 0; i < levels.length; i++) {
        if (Number(levels[i].grade) === ui.knsGrade) {
          lv = levels[i];
          break;
        }
      }
      if (!lv && levels.length) lv = levels[0];
      var done = lv ? Boolean(st.completedStages[lv.id]) : false;

      return '<article class="kns-card" style="--kns-color:' + esc(topic.color || "#10B981") + '">' +
        '<div class="kns-card-head">' +
        '<div class="kns-emoji">' + esc(topic.emoji || "🛡️") + "</div>" +
        '<span class="kns-status-badge ' + (done ? "is-done" : "") + '">' + (done ? "✓ Đã hoàn thành" : "⭐ +" + ((lv && lv.rewardStars) || 40)) + "</span>" +
        "</div>" +
        '<h3 class="kns-title">' + esc(topic.name) + "</h3>" +
        '<p class="kns-desc">' + esc(topic.description || "") + "</p>" +
        (lv ? '<div class="kns-level-box"><span class="kns-level-grade">Cấp độ Lớp ' + lv.grade + ':</span> ' + esc(lv.title) + "</div>" : "") +
        '<button type="button" class="btn btn-primary btn-kns-play" data-kns-topic="' + esc(topic.id) + '"' + (lv ? "" : " disabled") + ">" +
        (done ? "Thực hành lại 🔄" : "Thực hành tình huống ▶") +
        "</button>" +
        "</article>";
    }).join("");

    main.innerHTML = '<section class="page-section">' +
      '<div class="section-banner-kns">' +
      '<div>' +
      '<span class="hero-pill">🛡️ Thông tư 02/2025/TT-BGDĐT</span>' +
      "<h1>Kỹ Năng Sống &amp; Công Dân Số</h1>" +
      "<p>6 chuyên đề rèn luyện kỹ năng an toàn, giao tiếp văn minh và tự bảo vệ bản thân qua tình huống thực tế.</p>" +
      "</div>" +
      '<div class="grade-switch-bar">' + gradePills + "</div>" +
      "</div>" +
      '<div class="kns-grid">' + (cardsHtml || '<div class="empty-card">Đang tải dữ liệu Kỹ năng sống...</div>') + "</div>" +
      "</section>";

    main.querySelectorAll("[data-kns-grade]").forEach(function (btn) {
      btn.onclick = function () {
        window.DaoAudio.playClick();
        ui.knsGrade = parseInt(btn.getAttribute("data-kns-grade"), 10);
        render();
      };
    });

    main.querySelectorAll("[data-kns-topic]").forEach(function (btn) {
      btn.onclick = function () {
        var tid = btn.getAttribute("data-kns-topic");
        var topic = topics.filter(function (t) { return t.id === tid; })[0];
        if (!topic) return;
        var lv = (topic.levels || []).filter(function (l) { return Number(l.grade) === ui.knsGrade; })[0] || (topic.levels || [])[0];
        if (!lv) return;

        window.DaoAudio.playClick();
        ui.isPlaying = true;
        renderTopBar();
        renderBottomNav();
        window.DaoGameEngine.startStage({
          container: main,
          title: topic.name + " (Lớp " + lv.grade + ")",
          subjectId: "lifeskills",
          subjectName: topic.name,
          gradeId: lv.grade,
          mascot: "./assets/mascots/mascot_robot_kns.jpg",
          mascotName: "Robot An Toàn",
          rewardStars: lv.rewardStars || 40,
          questions: lv.questions || [],
          themeColor: topic.color || "#10B981",
          onComplete: function (correct, total) {
            return window.DaoState.completeStage(lv.id, correct, total, lv.rewardStars || 40);
          },
          onExit: function () {
            ui.isPlaying = false;
            render();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }
        });
      };
    });
  }

  function renderPetsTab(main) {
    var st = window.DaoState.get();
    var meta = getData().meta || {};
    var pets = meta.pets || [
      { id: "dragon", name: "Rồng Tri Thức", emoji: "🐉", color: "#0EA5E9", desc: "" },
      { id: "fox", name: "Cáo Nhanh Nhẹn", emoji: "🦊", color: "#F97316", desc: "" },
      { id: "owl", name: "Cú Thông Thái", emoji: "🦉", color: "#8B5CF6", desc: "" }
    ];
    var shopItems = meta.shopItems || [];
    var activeInfo = window.DaoState.getPetInfo(st.activePet);

    var petSelectorHtml = pets.map(function (p) {
      var info = window.DaoState.getPetInfo(p.id);
      var isAct = st.activePet === p.id;
      return '<button type="button" class="pet-select-card' + (isAct ? " is-active" : "") + '" data-select-pet="' + esc(p.id) + '" style="--pet-color:' + esc(p.color || "#0EA5E9") + '">' +
        '<div class="pet-select-svg">' + window.DaoVisuals.renderPetSvg(p.id, info.level) + "</div>" +
        '<div class="pet-select-name">' + esc(p.name) + "</div>" +
        '<div class="pet-select-lvl">Cấp ' + info.level + "/4</div>" +
        "</button>";
    }).join("");

    var shopHtml = shopItems.map(function (item) {
      var ownedCount = (st.purchasedItems && st.purchasedItems[item.id]) || 0;
      var canAfford = st.stars >= item.price;
      return '<article class="shop-item-card">' +
        '<div class="shop-item-emoji">' + esc(item.emoji) + "</div>" +
        '<div class="shop-item-body">' +
        '<div class="shop-item-top">' +
        '<h3>' + esc(item.name) + "</h3>" +
        (ownedCount > 0 ? '<span class="owned-pill">Đã tặng ×' + ownedCount + "</span>" : "") +
        "</div>" +
        '<p class="shop-item-desc">' + esc(item.desc) + "</p>" +
        '<div class="shop-item-foot">' +
        '<span class="shop-exp-tag">+' + item.bonusExp + " EXP</span>" +
        '<button type="button" class="btn ' + (canAfford ? "btn-accent" : "btn-soft") + ' btn-buy-item" data-buy-item="' + esc(item.id) + '"' + (canAfford ? "" : " disabled") + ">" +
        "⭐ " + item.price + " • Tặng ngay" +
        "</button>" +
        "</div>" +
        "</div>" +
        "</article>";
    }).join("");

    main.innerHTML = '<section class="page-section">' +
      '<div class="pet-stage-layout">' +
      '<div class="pet-showcase-card" style="--pet-color:' + esc(activeInfo.pet.color || "#0EA5E9") + '">' +
      '<div class="pet-stage-badge">Cấp độ ' + activeInfo.level + "/4 • " + esc(activeInfo.levelInfo.name) + "</div>" +
      '<div class="pet-showcase-svg">' + window.DaoVisuals.renderPetSvg(st.activePet, activeInfo.level) + "</div>" +
      '<h1 class="pet-showcase-name">' + esc(activeInfo.pet.name) + "</h1>" +
      '<p class="pet-showcase-desc">' + esc(activeInfo.levelInfo.desc || activeInfo.pet.desc) + "</p>" +
      '<div class="pet-exp-box">' +
      '<div class="pet-exp-labels"><span>Điểm trưởng thành: <b>' + activeInfo.exp + '</b></span><span>' +
      (activeInfo.nextLevelInfo ? "Cấp " + (activeInfo.level + 1) + ": " + activeInfo.nextLevelInfo.minStars : "Đã đạt cấp tối đa! 👑") +
      "</span></div>" +
      '<div class="progress-track"><div class="progress-fill" style="width:' + activeInfo.progressPercent + '%"></div></div>' +
      "</div>" +
      "</div>" +
      '<div class="pet-right-col">' +
      '<h2 class="sub-heading">🐾 Chọn bạn đồng hành</h2>' +
      '<div class="pet-selector-grid">' + petSelectorHtml + "</div>" +
      '<h2 class="sub-heading" style="margin-top:20px;">🎁 Cửa hàng chăm sóc Thú Cưng (Sao hiện có: ⭐ ' + st.stars + ")</h2>" +
      '<div class="shop-items-grid">' + shopHtml + "</div>" +
      "</div>" +
      "</div>" +
      "</section>";

    main.querySelectorAll("[data-select-pet]").forEach(function (btn) {
      btn.onclick = function () {
        window.DaoAudio.playPop();
        window.DaoState.selectPet(btn.getAttribute("data-select-pet"));
        render();
      };
    });

    main.querySelectorAll("[data-buy-item]").forEach(function (btn) {
      btn.onclick = function () {
        var id = btn.getAttribute("data-buy-item");
        var item = shopItems.filter(function (x) { return x.id === id; })[0];
        if (!item) return;
        var res = window.DaoState.buyShopItem(item);
        if (!res.ok) {
          window.DaoAudio.playWrong();
          showToast(res.error, "warn");
          return;
        }
        if (res.leveledUp) {
          window.DaoAudio.playWin();
          window.DaoGameEngine.launchConfetti();
          showToast("🎉 Tuyệt vời! Thú cưng vừa tiến hóa lên Cấp " + res.newLevel + "!", "success");
        } else {
          window.DaoAudio.playCoin();
          showToast("Đã tặng " + item.name + " (+" + item.bonusExp + " EXP)!", "success");
        }
        render();
      };
    });
  }

  function renderBadgesRoadmapTab(main) {
    window.DaoState.evaluateBadges();
    var st = window.DaoState.get();
    var meta = getData().meta || {};
    var badges = meta.badges || [];
    var roadmap = meta.roadmap || [];
    var std = meta.curriculumStandard || {};

    var unlockedCount = 0;
    var badgesHtml = badges.map(function (b) {
      var unlocked = st.unlockedBadges.indexOf(b.id) !== -1;
      if (unlocked) unlockedCount += 1;
      return '<article class="badge-card ' + (unlocked ? "is-unlocked" : "is-locked") + '" style="--badge-color:' + esc(b.color || "#F59E0B") + '">' +
        '<div class="badge-emoji-circle">' + esc(b.emoji) + "</div>" +
        '<h3 class="badge-name">' + esc(b.name) + "</h3>" +
        '<p class="badge-desc">' + esc(b.desc) + "</p>" +
        '<span class="badge-state-tag">' + (unlocked ? "✓ Đã đạt" : "Chưa mở khóa") + "</span>" +
        "</article>";
    }).join("");

    var roadmapHtml = roadmap.map(function (rm) {
      var statusMap = {
        done: { text: "Đã hoàn thành ✓", cls: "is-done" },
        next: { text: "Sắp ra mắt 🚀", cls: "is-next" },
        future: { text: "Định hướng v2.0 ✨", cls: "is-future" }
      };
      var sInfo = statusMap[rm.status] || statusMap.future;
      return '<article class="roadmap-card ' + sInfo.cls + '">' +
        '<div class="roadmap-top">' +
        '<span class="roadmap-ver">' + esc(rm.phase) + " • " + esc(rm.version) + "</span>" +
        '<span class="roadmap-status">' + sInfo.text + "</span>" +
        "</div>" +
        '<h3>' + esc(rm.title) + "</h3>" +
        '<ul class="roadmap-list">' +
        (rm.items || []).map(function (it) { return "<li>" + esc(it) + "</li>"; }).join("") +
        "</ul>" +
        "</article>";
    }).join("");

    var legalHtml = (std.legalBasis || []).map(function (lb) {
      return '<div class="legal-card">' +
        '<div class="legal-code">' + esc(lb.code) + "</div>" +
        '<h4>' + esc(lb.title) + "</h4>" +
        "<p>" + esc(lb.summary) + "</p>" +
        "</div>";
    }).join("");

    var tableRows = (std.gradeSubjects || []).map(function (row) {
      return "<tr>" +
        "<td><b>" + esc(row.grades) + "</b></td>" +
        "<td>" + (row.mandatory || []).map(function (m) { return '<span class="tbl-tag is-mand">' + esc(m) + "</span>"; }).join(" ") + "</td>" +
        "<td>" + ((row.optional && row.optional.length) ? row.optional.map(function (o) { return '<span class="tbl-tag is-opt">' + esc(o) + "</span>"; }).join(" ") : '<span class="muted-txt">Không có</span>') + "</td>" +
        "</tr>";
    }).join("");

    var pillarsHtml = (std.digitalCompetencyPillars || []).map(function (p) {
      return "<li>" + esc(p) + "</li>";
    }).join("");

    main.innerHTML = '<section class="page-section">' +
      '<div class="section-head-row">' +
      "<h1>🏅 Bộ Sưu Tập Huy Hiệu (" + unlockedCount + "/" + badges.length + ")</h1>" +
      "</div>" +
      '<div class="badges-grid">' + badgesHtml + "</div>" +
      '<div class="section-head-row" style="margin-top:28px;">' +
      "<h2>🗺️ Lộ Trình Phát Triển Ứng Dụng (v1.0 → v2.0)</h2>" +
      "</div>" +
      '<div class="roadmap-grid">' + roadmapHtml + "</div>" +
      '<div class="section-head-row" style="margin-top:28px;">' +
      "<h2>📚 Khung Chương Trình Chuẩn TT 32/2018 &amp; TT 02/2025</h2>" +
      "</div>" +
      '<div class="legal-grid">' + legalHtml + "</div>" +
      '<div class="table-card">' +
      "<h3>Bảng phân bổ môn học Tiểu học (TT 32/2018/TT-BGDĐT)</h3>" +
      '<div class="table-scroll">' +
      '<table class="curriculum-table">' +
      "<thead><tr><th>Khối lớp</th><th>Môn học &amp; Hoạt động bắt buộc</th><th>Tự chọn</th></tr></thead>" +
      "<tbody>" + tableRows + "</tbody>" +
      "</table>" +
      "</div>" +
      "</div>" +
      (pillarsHtml ? '<div class="pillars-card"><h3>💻 5 Trụ cột Công dân số Tiểu học (TT 02/2025/TT-BGDĐT)</h3><ul>' + pillarsHtml + "</ul></div>" : "") +
      "</section>";
  }

  function renderParentTab(main) {
    var st = window.DaoState.get();
    var grades = getData().grades || {};
    var g = grades[ui.parentChartGrade] || grades[1];

    var totalCompletedStages = Object.keys(st.completedStages).length;
    var gradeSwitch = [1, 2, 3, 4, 5].map(function (n) {
      return '<button type="button" class="grade-switch-pill' + (n === ui.parentChartGrade ? " is-active" : "") + '" data-parent-grade="' + n + '">Lớp ' + n + "</button>";
    }).join("");

    var barsHtml = "";
    if (g && Array.isArray(g.subjects)) {
      barsHtml = g.subjects.map(function (sub) {
        var stages = sub.stages || [];
        var done = 0;
        var sumPct = 0;
        stages.forEach(function (sg) {
          if (st.completedStages[sg.id]) {
            done += 1;
            var sc = st.stageScores[sg.id];
            sumPct += sc ? sc.percent : 100;
          }
        });
        var completionPct = stages.length > 0 ? Math.round((done / stages.length) * 100) : 0;
        var accuracyPct = done > 0 ? Math.round(sumPct / done) : 0;

        return '<div class="chart-bar-row">' +
          '<div class="chart-bar-label">' +
          '<span class="chart-sub-name">' + esc(sub.name) + "</span>" +
          '<span class="chart-sub-val">' + done + "/" + stages.length + " chặng • Độ chính xác " + accuracyPct + "%</span>" +
          "</div>" +
          '<div class="chart-bar-track">' +
          '<div class="chart-bar-fill" style="width:' + Math.max(completionPct, done > 0 ? 8 : 0) + "%;background:" + esc(sub.color || "#0EA5E9") + '">' +
          (completionPct > 0 ? completionPct + "%" : "") +
          "</div>" +
          "</div>" +
          "</div>";
      }).join("");
    }

    main.innerHTML = '<section class="page-section">' +
      '<div class="section-head-row">' +
      "<h1>👨‍👩‍👧 Góc Phụ Huynh &amp; Theo Dõi Tiến Bộ</h1>" +
      "</div>" +
      '<div class="parent-summary-grid">' +
      '<div class="parent-kpi-card"><div class="kpi-val">' + totalCompletedStages + '</div><div class="kpi-lbl">Chặng đã hoàn thành</div></div>' +
      '<div class="parent-kpi-card"><div class="kpi-val">⭐ ' + st.totalStarsEarned + '</div><div class="kpi-lbl">Tổng Sao tích lũy</div></div>' +
      '<div class="parent-kpi-card"><div class="kpi-val">🔥 ' + st.streak + ' ngày</div><div class="kpi-lbl">Chuỗi học liên tiếp</div></div>' +
      '<div class="parent-kpi-card"><div class="kpi-val" id="parent-session-timer">' + formatStudyTime(ui.sessionStudySeconds) + '</div><div class="kpi-lbl">Phiên học hiện tại (Nhắc nghỉ mỗi 20 phút)</div></div>' +
      "</div>" +
      '<div class="parent-two-col">' +
      '<div class="parent-panel">' +
      '<div class="panel-head-wrap">' +
      "<h2>📊 Biểu đồ năng lực theo môn học</h2>" +
      '<div class="grade-switch-bar">' + gradeSwitch + "</div>" +
      "</div>" +
      '<div class="chart-bars-list">' + (barsHtml || '<p class="muted-txt">Chưa có dữ liệu môn học.</p>') + "</div>" +
      "</div>" +
      '<div class="parent-panel">' +
      "<h2>⚙️ Cài đặt học tập &amp; Bảo vệ mắt</h2>" +
      '<div class="setting-row">' +
      '<div><div class="setting-title">🔓 Chế độ Mở khóa Tự do</div><div class="setting-desc">Cho phép bé xem và chơi mọi chặng từ Lớp 1–5 mà không cần mở tuần tự.</div></div>' +
      '<button type="button" class="switch-btn' + (st.freeExplore ? " is-on" : "") + '" id="btn-set-free">' + (st.freeExplore ? "ĐANG BẬT" : "ĐANG TẮT") + "</button>" +
      "</div>" +
      '<div class="setting-row">' +
      '<div><div class="setting-title">🗣️ Tự động đọc câu hỏi</div><div class="setting-desc">Tự động đọc to đề bài khi mở câu mới (khuyên dùng cho Lớp 1–2).</div></div>' +
      '<button type="button" class="switch-btn' + (st.autoRead ? " is-on" : "") + '" id="btn-set-autoread">' + (st.autoRead ? "ĐANG BẬT" : "ĐANG TẮT") + "</button>" +
      "</div>" +
      '<div class="setting-row">' +
      '<div><div class="setting-title">🔊 Hiệu ứng âm thanh vui nhộn</div><div class="setting-desc">Âm thanh phản hồi khi chọn đáp án, mở khóa và hoàn thành chặng.</div></div>' +
      '<button type="button" class="switch-btn' + (st.soundOn ? " is-on" : "") + '" id="btn-set-sound">' + (st.soundOn ? "ĐANG BẬT" : "ĐANG TẮT") + "</button>" +
      "</div>" +
      '<div class="voice-ai-box">' +
      '<div class="voice-ai-head">' +
      '<div class="setting-title">🎙️ Giọng đọc AI Tự Nhiên (Neural AI)</div>' +
      '<div class="setting-desc">Giọng đọc truyền cảm chuẩn sư phạm, tự động phân vai giáo viên Việt/Anh và Bác Cú Thông Thái.</div>' +
      "</div>" +
      '<div class="voice-preset-grid">' +
      [
        { id: "auto", icon: "🎭", name: "Phân vai AI thông minh", desc: "Tự động chọn Cô Vivienne, Bác Cú Remy, Cô Ava & Chú Andrew theo môn học" },
        { id: "female", icon: "👩", name: "Giọng Nữ (Cô Vivienne & Cô Ava)", desc: "Giọng cô giáo truyền cảm, nhẹ nhàng xuyên suốt mọi bài học" },
        { id: "male", icon: "👨", name: "Giọng Nam (Bác Cú Remy & Chú Andrew)", desc: "Giọng thầy giáo ấm áp, rõ ràng cho mọi chặng thử thách" }
      ].map(function (vp) {
        var active = (st.voicePreset || "auto") === vp.id;
        return '<button type="button" class="voice-preset-card' + (active ? " is-active" : "") + '" data-voice-preset="' + vp.id + '">' +
          '<div class="voice-preset-top"><span class="voice-preset-icon">' + vp.icon + '</span><span class="voice-preset-name">' + vp.name + "</span></div>" +
          '<div class="voice-preset-desc">' + vp.desc + "</div>" +
          "</button>";
      }).join("") +
      "</div>" +
      '<div class="voice-speed-wrap">' +
      '<span class="voice-sub-label">⏱️ Tốc độ đọc:</span>' +
      '<div class="voice-speed-group">' +
      [
        { val: 0.9, label: "0.9x Chậm" },
        { val: 1.0, label: "1.0x Chuẩn" },
        { val: 1.12, label: "1.12x Nhanh" }
      ].map(function (sp) {
        var curSpeed = Number(st.voiceSpeed) || 1.0;
        var active = Math.abs(curSpeed - sp.val) < 0.015;
        return '<button type="button" class="voice-speed-btn' + (active ? " is-active" : "") + '" data-voice-speed="' + sp.val + '">' + sp.label + "</button>";
      }).join("") +
      "</div>" +
      "</div>" +
      '<div class="voice-demo-row">' +
      '<button type="button" class="btn btn-soft btn-voice-demo" id="btn-demo-voice-vi">🔊 Nghe thử Tiếng Việt</button>' +
      '<button type="button" class="btn btn-soft btn-voice-demo" id="btn-demo-voice-en">🔊 Nghe thử Tiếng Anh</button>' +
      "</div>" +
      "</div>" +
      '<div class="setting-row">' +
      '<div><div class="setting-title">👀 Nhắc nghỉ mắt (20-20-20)</div><div class="setting-desc">Tổng thời gian học đã lưu: <b>' + formatStudyTime(st.totalStudySeconds + ui.sessionStudySeconds) + '</b>. Tự động nhắc mỗi 20 phút.</div></div>' +
      '<button type="button" class="btn btn-soft" id="btn-test-eyecare">Xem nhắc nghỉ mắt</button>' +
      "</div>" +
      '<div class="profile-edit-box">' +
      '<label for="parent-edit-name" class="setting-title">Đổi tên bé &amp; Lớp đang học:</label>' +
      '<div class="profile-edit-row">' +
      '<input type="text" id="parent-edit-name" class="text-input" value="' + esc(st.childName) + '" maxlength="32" />' +
      '<select id="parent-edit-grade" class="select-input">' +
      [1, 2, 3, 4, 5].map(function (n) {
        return '<option value="' + n + '"' + (st.currentGrade === n ? " selected" : "") + ">Lớp " + n + "</option>";
      }).join("") +
      "</select>" +
      '<button type="button" class="btn btn-primary" id="btn-save-profile">Lưu</button>' +
      "</div>" +
      "</div>" +
      "</div>" +
      "</div>" +
      '<div class="parent-panel" style="margin-top:20px;">' +
      "<h2>💾 Sao lưu &amp; Khôi phục tiến độ 1 chạm</h2>" +
      '<p class="setting-desc">Dữ liệu học tập tự động lưu trên thiết bị này. Phụ huynh có thể sao chép mã dưới đây để chuyển sang máy tính hoặc điện thoại khác.</p>' +
      '<div class="backup-grid">' +
      '<div class="backup-col">' +
      '<div class="backup-actions-row">' +
      '<button type="button" class="btn btn-primary" id="btn-gen-backup">Tạo mã sao lưu</button>' +
      '<button type="button" class="btn btn-soft" id="btn-copy-backup">Sao chép mã 📋</button>' +
      "</div>" +
      '<textarea id="txt-export-code" class="code-textarea" rows="3" readonly placeholder="Bấm Tạo mã sao lưu để lấy mã...">' + esc(ui.backupCodeCache) + "</textarea>" +
      "</div>" +
      '<div class="backup-col">' +
      '<div class="backup-actions-row">' +
      '<button type="button" class="btn btn-accent" id="btn-import-backup">Khôi phục từ mã 📥</button>' +
      '<button type="button" class="btn ' + (ui.resetConfirmArmed ? "btn-danger" : "btn-soft") + '" id="btn-reset-progress">' +
      (ui.resetConfirmArmed ? "Bấm lần nữa để XÓA HẾT!" : "Đặt lại từ đầu 🗑️") +
      "</button>" +
      "</div>" +
      '<textarea id="txt-import-code" class="code-textarea" rows="3" placeholder="Dán mã sao lưu (DTT1:...) vào đây để khôi phục..."></textarea>' +
      "</div>" +
      "</div>" +
      "</div>" +
      "</section>";

    main.querySelectorAll("[data-parent-grade]").forEach(function (btn) {
      btn.onclick = function () {
        window.DaoAudio.playClick();
        ui.parentChartGrade = parseInt(btn.getAttribute("data-parent-grade"), 10);
        render();
      };
    });

    document.getElementById("btn-set-free").onclick = function () {
      window.DaoAudio.playClick();
      var val = window.DaoState.toggleSetting("freeExplore");
      showToast(val ? "Đã bật Mở khóa Tự do 🔓" : "Đã tắt Mở khóa Tự do 🔒");
      render();
    };
    document.getElementById("btn-set-autoread").onclick = function () {
      window.DaoAudio.playClick();
      var val = window.DaoState.toggleSetting("autoRead");
      showToast(val ? "Đã bật Tự động đọc 🗣️" : "Đã tắt Tự động đọc");
      render();
    };
    document.getElementById("btn-set-sound").onclick = function () {
      var val = window.DaoState.toggleSetting("soundOn");
      if (val) window.DaoAudio.playClick();
      else window.DaoAudio.stopSpeech();
      showToast(val ? "Đã bật âm thanh 🔊" : "Đã tắt âm thanh 🔇");
      render();
    };
    main.querySelectorAll("[data-voice-preset]").forEach(function (btn) {
      btn.onclick = function () {
        window.DaoAudio.playClick();
        var preset = btn.getAttribute("data-voice-preset");
        window.DaoState.setVoicePreset(preset);
        showToast("Đã chọn chế độ giọng AI mới 🎙️");
        render();
      };
    });
    main.querySelectorAll("[data-voice-speed]").forEach(function (btn) {
      btn.onclick = function () {
        window.DaoAudio.playClick();
        var spd = parseFloat(btn.getAttribute("data-voice-speed"));
        window.DaoState.setVoiceSpeed(spd);
        showToast("Đã chỉnh tốc độ đọc " + spd + "x ⏱️");
        render();
      };
    });
    document.getElementById("btn-demo-voice-vi").onclick = function () {
      window.DaoAudio.playClick();
      window.DaoAudio.playDemo(window.DaoState.get().voicePreset, "vi");
    };
    document.getElementById("btn-demo-voice-en").onclick = function () {
      window.DaoAudio.playClick();
      window.DaoAudio.playDemo(window.DaoState.get().voicePreset, "en");
    };
    document.getElementById("btn-test-eyecare").onclick = function () {
      showEyeCareReminder();
    };

    document.getElementById("btn-save-profile").onclick = function () {
      window.DaoAudio.playClick();
      var nm = document.getElementById("parent-edit-name").value.trim();
      var gr = parseInt(document.getElementById("parent-edit-grade").value, 10);
      if (nm) window.DaoState.setChildName(nm);
      window.DaoState.setGrade(gr);
      ui.browseGrade = gr;
      ui.knsGrade = gr;
      ui.parentChartGrade = gr;
      showToast("Đã cập nhật hồ sơ của bé! ✨", "success");
      render();
    };

    document.getElementById("btn-gen-backup").onclick = function () {
      window.DaoAudio.playClick();
      ui.backupCodeCache = window.DaoState.exportProgressCode();
      var ta = document.getElementById("txt-export-code");
      if (ta) ta.value = ui.backupCodeCache;
      showToast("Đã tạo mã sao lưu mới!", "success");
    };

    document.getElementById("btn-copy-backup").onclick = function () {
      window.DaoAudio.playClick();
      var code = window.DaoState.exportProgressCode();
      ui.backupCodeCache = code;
      var ta = document.getElementById("txt-export-code");
      if (ta) ta.value = code;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(code).then(function () {
          showToast("Đã sao chép mã sao lưu vào bộ nhớ tạm! 📋", "success");
        }).catch(function () {
          if (ta) { ta.select(); document.execCommand("copy"); }
          showToast("Đã chọn mã để sao chép!", "success");
        });
      } else if (ta) {
        ta.select();
        try { document.execCommand("copy"); } catch (e) { /* ignore */ }
        showToast("Đã sao chép mã sao lưu!", "success");
      }
    };

    document.getElementById("btn-import-backup").onclick = function () {
      var raw = document.getElementById("txt-import-code").value;
      var res = window.DaoState.importProgressCode(raw);
      if (res.ok) {
        window.DaoAudio.playUnlock();
        ui.browseGrade = window.DaoState.get().currentGrade;
        ui.knsGrade = ui.browseGrade;
        ui.parentChartGrade = ui.browseGrade;
        showToast(res.message, "success");
        render();
      } else {
        window.DaoAudio.playWrong();
        showToast(res.error, "warn");
      }
    };

    document.getElementById("btn-reset-progress").onclick = function () {
      if (!ui.resetConfirmArmed) {
        ui.resetConfirmArmed = true;
        window.DaoAudio.playWrong();
        render();
        setTimeout(function () {
          ui.resetConfirmArmed = false;
        }, 5000);
        return;
      }
      ui.resetConfirmArmed = false;
      window.DaoState.resetProgress();
      ui.view = "welcome";
      ui.tab = "map";
      ui.mapView = "world";
      showToast("Đã đặt lại toàn bộ tiến độ.");
      render();
    };
  }

  function render() {
    var main = document.getElementById("main-content");
    if (!main) return;

    renderTopBar();
    renderBottomNav();

    if (ui.view === "welcome") {
      renderWelcomeView(main);
      return;
    }
    if (ui.view === "placement") {
      renderPlacementView(main);
      return;
    }

    switch (ui.tab) {
      case "lifeskills":
        renderLifeSkillsTab(main);
        break;
      case "pets":
        renderPetsTab(main);
        break;
      case "badges":
        renderBadgesRoadmapTab(main);
        break;
      case "parent":
        renderParentTab(main);
        break;
      case "map":
      default:
        renderMapTab(main);
        break;
    }
  }

  function init() {
    window.DaoState.updateStreak();
    var st = window.DaoState.get();
    if (st.profileCreated) {
      ui.view = "main";
      ui.browseGrade = st.currentGrade;
      ui.knsGrade = st.currentGrade;
      ui.parentChartGrade = st.currentGrade;
      window.DaoState.evaluateBadges();
    } else {
      ui.view = "welcome";
    }
    render();
    startStudyTimer();
  }

  document.addEventListener("DOMContentLoaded", function () {
    if (window.DaoAudio && typeof window.DaoAudio.onSpeechStateChange === "function") {
      window.DaoAudio.onSpeechStateChange(function (speaking) {
        var pqBtn = document.getElementById("btn-pq-speak");
        if (!pqBtn) return;
        pqBtn.classList.toggle("is-speaking", Boolean(speaking));
        var lbl = pqBtn.querySelector(".btn-speak-label");
        if (lbl) {
          lbl.textContent = speaking ? "Đang đọc..." : "Đọc câu hỏi";
        }
      });
    }
    init();
  });
  window.DaoApp = { render: render };
})();

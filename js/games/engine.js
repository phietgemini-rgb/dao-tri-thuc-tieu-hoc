(function () {
  "use strict";

  var confettiRaf = null;

  function esc(str) {
    return window.DaoVisuals ? window.DaoVisuals.escHtml(str) : String(str == null ? "" : str);
  }

  function hasOptionArt() {
    return Boolean(window.DaoOptionArt);
  }

  function getSceneImgPath(subjectId) {
    if (hasOptionArt() && typeof window.DaoOptionArt.getSubjectSceneImage === "function") {
      return window.DaoOptionArt.getSubjectSceneImage(subjectId);
    }
    return "./assets/mascots/island_world_bg.jpg";
  }

  function shuffleArray(arr) {
    var copy = (arr || []).slice();
    for (var i = copy.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function normalizeMath(val) {
    var s = String(val == null ? "" : val).trim().replace(/\s+/g, "").replace(/,/g, ".");
    if (s !== "" && !isNaN(Number(s))) {
      return String(Number(s));
    }
    return s.toLowerCase();
  }

  function launchConfetti() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var canvas = document.getElementById("confetti-canvas");
    if (!canvas || !canvas.getContext) return;
    if (confettiRaf) {
      cancelAnimationFrame(confettiRaf);
      confettiRaf = null;
    }
    var ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    canvas.classList.add("is-active");

    var colors = ["#0EA5E9", "#F59E0B", "#10B981", "#FF6B8B", "#8B5CF6", "#FACC15"];
    var pieces = [];
    for (var i = 0; i < 110; i++) {
      pieces.push({
        x: Math.random() * canvas.width,
        y: -20 - Math.random() * canvas.height * 0.4,
        w: 7 + Math.random() * 7,
        h: 10 + Math.random() * 8,
        vx: (Math.random() - 0.5) * 4,
        vy: 3 + Math.random() * 4.5,
        rot: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.2,
        color: colors[i % colors.length]
      });
    }

    var startTime = Date.now();
    function tick() {
      var elapsed = Date.now() - startTime;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (var i = 0; i < pieces.length; i++) {
        var p = pieces[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.04;
        p.rot += p.vr;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      }
      if (elapsed < 3400) {
        confettiRaf = requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        canvas.classList.remove("is-active");
        confettiRaf = null;
      }
    }
    confettiRaf = requestAnimationFrame(tick);
  }

  var OWL_CHEERS_START = [
    "Bác Cú tin bé sẽ vượt qua thử thách này thật xuất sắc!",
    "Đọc thật kỹ đề bài và thử sức nhé bạn nhỏ!",
    "Mỗi câu trả lời đúng là một ngôi sao tri thức mới đó!"
  ];
  var OWL_CHEERS_GOOD = [
    "Tuyệt vời quá! Bé thông minh lắm!",
    "Chính xác rồi! Bác Cú vỗ tay khen bé nè!",
    "Quá đỉnh! Tiếp tục phát huy nhé!"
  ];
  var OWL_CHEERS_TRY = [
    "Không sao đâu, mình đọc giải thích để nhớ lâu hơn nhé!",
    "Suýt đúng rồi! Sai một chút là bài học quý giá đó bé ơi!",
    "Cố lên nhé, Bác Cú luôn cổ vũ cho bé!"
  ];

  function pickCheer(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  document.addEventListener("keydown", function (event) {
    var stage = document.querySelector(".stage-play-shell");
    if (!stage || event.defaultPrevented || event.repeat || event.isComposing ||
        event.ctrlKey || event.metaKey || event.altKey || document.querySelector("#modal-root > *") ||
        event.target.matches("input,textarea,select,[contenteditable]")) return;
    var key = event.key.toLowerCase();
    var button;
    if (key === "r") button = stage.querySelector("#btn-speak-q");
    if (key === "enter" || key === " ") button = stage.querySelector("#btn-next-q");
    if (/^[1-4a-d]$/.test(key)) {
      var i = "1234abcd".indexOf(key) % 4;
      button = stage.querySelectorAll("[data-piece-id],.dye,[data-effect],[data-rp]")[i];
    }
    if (button && !button.disabled) {
      event.preventDefault();
      button.click();
    }
  });

  // Màu hiển thị theo tên trong học liệu. Một thẻ gộp có thể chứa nhiều sắc riêng.
  var pigmentNames = [
    [/tím than/i,"#353582"],[/xanh ngọc/i,"#12c7c1"],[/xanh đậm/i,"#126449"],
    [/xanh (lá|lục)|green/i,"#20b75b"],[/vàng cam/i,"#ffac0b"],
    [/xanh (lam|dương|nước biển)|blue/i,"#1564f2"],[/hồng nhạt/i,"#ffacc5"],
    [/nâu đen/i,"#4d2c20"],[/nâu/i,"#88471f"],[/tím|purple/i,"#893ce2"],
    [/vàng|yellow/i,"#ffdb09"],[/đỏ|^red$/i,"#f02235"],[/trắng|white/i,"#ffffff"],
    [/đen|black/i,"#202a38"],[/xám/i,"#9eaab4"],[/cam/i,"#ff7612"],[/hồng/i,"#f95a9d"]
  ];
  function ink(label){
    var pair=pigmentNames.find(function(x){return x[0].test(label);});
    return pair ? pair[1] : "#e3ecf5";
  }
  function paintName(s){
    var clean=s.replace(/^màu\s+/i,"").replace(/\s*\(xanh lá\)$/i,"").replace(/[🔴🔵🟢🟡]/gu,"").trim();
    return clean.charAt(0).toUpperCase()+clean.slice(1);
  }
  function samplesFor(text){
    if(!/^(màu |gam màu |red$|blue$|yellow$|green$)/i.test(text))return "";
    var names=text.includes("(") ? text.slice(text.indexOf("(")+1,-1).split(", ") : [text];
    return '<span class="paint-dots" aria-hidden="true">'+names.map(function(n){
      return '<i style="--dye:'+ink(n)+'"></i>';
    }).join("")+'</span>';
  }
  function paintJar(label){
    return '<svg viewBox="0 0 120 110" aria-hidden="true" class="dye-jar" style="color:'+ink(label)+'">'+
      '<ellipse cx="60" cy="99" rx="46" ry="7" fill="#80460c" opacity=".16"/>'+
      '<path d="M15 30L20 87C21 104 99 104 100 87L105 30Z" fill="currentColor" stroke="#25425b" stroke-opacity=".25" stroke-width="2"/>'+
      '<path d="M17 42Q42 75 92 48L91 83Q69 102 21 86L20 89Q52 110 100 89L104 31Z" fill="#1b133f" opacity=".17"/>'+
      '<path d="M26 48L29 79M37 54L38 64" fill="none" stroke="white" stroke-width="6" opacity=".48" stroke-linecap="round"/>'+
      '<ellipse cx="60" cy="29" rx="47" ry="19" fill="#e0e6f0" stroke="#8594a9" stroke-width="2"/>'+
      '<ellipse cx="60" cy="26" rx="47" ry="18" fill="white"/><ellipse cx="60" cy="26" rx="41" ry="13" fill="currentColor" stroke="#253860" stroke-opacity=".2" stroke-width="3"/>'+
      '<path d="M50 38Q54 39 55 46V59Q60 70 65 59V44Q66 38 74 37" fill="currentColor"/>'+
      '<path d="M31 23Q36 18 53 18M60 18h4" fill="none" stroke="white" stroke-width="4" stroke-linecap="round" opacity=".75"/>'+
      '<path d="M91 51Q89 71 84 84" fill="none" stroke="white" stroke-width="3" opacity=".24" stroke-linecap="round"/></svg>';
  }
  function balloon(){
    return '<svg class="aero-ship" viewBox="0 0 184 194" aria-hidden="true" stroke="#35496c" stroke-width="3" stroke-linejoin="round">'+
      '<path fill="#ffba50" d="M67 151h50l-6 33q-19 7-38 0z"/><path fill="#de7738" d="M67 158h50v10H67z"/>'+
      '<path d="M74 162L65 119M110 162L119 119" fill="none"/>'+
      '<path data-panel="0" d="M92 6C15 6 -16 77 66 140H83Q28 48 92 6Z"/>'+
      '<path data-panel="2" d="M92 6C169 6 200 77 118 140H101Q156 48 92 6Z"/>'+
      '<path data-panel="1" d="M92 6Q28 48 83 140H101Q156 48 92 6Z"/>'+
      '<path fill="#293256" stroke="none" opacity=".14" d="M151 32Q161 112 51 126L67 140H118Q185 78 151 32"/>'+
      '<path stroke="white" opacity=".76" fill="none" stroke-width="9" stroke-linecap="round" d="M39 48q5-13 23-22M35 63v2"/>'+
      '<path fill="#f8a644" d="M65 134h54v9H65z"/><g fill="#22324d" stroke="white" stroke-width="2"><circle cx="76" cy="79" r="6"/><circle cx="108" cy="79" r="6"/></g>'+
      '<path d="M85 89q7 10 14 0" stroke="white" stroke-width="7" fill="none"/><path d="M84 88q8 11 16 0" fill="none"/></svg>';
  }
  function paints(names){
    return '<div class="pigments">'+names.map(function(n,i){
      return '<button type="button" class="dye" style="--dye:'+ink(n)+'" data-paint="'+i+'" aria-pressed="false">'+paintJar(n)+'<span>'+esc(paintName(n))+'</span></button>';
    }).join("")+'</div>';
  }
  function brushAction(label){
    return '<button type="button" class="brush-go" disabled>'+label+'</button>';
  }


  function startStage(config) {
    var container = config.container;
    if (!container) return;
    var questions = Array.isArray(config.questions) ? config.questions : [];
    if (questions.length === 0) {
      container.innerHTML = '<div class="empty-card"><p>Chặng này chưa có câu hỏi.</p><button type="button" class="btn btn-primary" id="btn-empty-back">Quay lại</button></div>';
      var backBtn = document.getElementById("btn-empty-back");
      if (backBtn) backBtn.onclick = function () { if (config.onExit) config.onExit(); };
      return;
    }

    var session = {
      idx: 0,
      correctCount: 0,
      streakCombo: 0,
      results: [],
      answered: false,
      lastCorrect: false,
      owlText: pickCheer(OWL_CHEERS_START),
      qState: null
    };

    var unsubscribeSpeech = null;

    function cleanupSpeechListener() {
      if (unsubscribeSpeech) {
        unsubscribeSpeech();
        unsubscribeSpeech = null;
      }
    }

    function getVoiceCycleLabel(preset) {
      if (preset === "female") return "👩 Giọng nữ";
      if (preset === "male") return "👨 Giọng nam";
      return "🎙️ Phân vai AI";
    }

    function syncSpeakButtonState(speaking) {
      var btn = document.getElementById("btn-speak-q");
      if (!btn) return;
      var q = questions[session.idx];
      var isOn = Boolean(speaking);
      btn.classList.toggle("is-speaking", isOn);
      btn.setAttribute("aria-label",isOn ? "Dừng đọc" : "Nghe đọc câu hỏi");
      var lbl = btn.querySelector(".btn-speak-label");
      if (lbl) {
        lbl.textContent = isOn ? "Dừng đọc" : (q && q.lang === "en" ? "Nghe EN" : "Đọc đề");
      }
    }

    if (window.DaoAudio && typeof window.DaoAudio.onSpeechStateChange === "function") {
      unsubscribeSpeech = window.DaoAudio.onSpeechStateChange(syncSpeakButtonState);
    }

    function getSpeechText(q) {
      if (q.speech) return q.speech;
      if (q.type === "story_choice" && q.story) {
        return (q.prompt || "") + ". " + q.story;
      }
      return q.prompt || "";
    }

    function autoReadIfNeeded(q) {
      var st = window.DaoState.get();
      if (st.soundOn && st.autoRead) {
        window.DaoAudio.speak(getSpeechText(q), q.lang || "vi", {
          subjectId: config.subjectId,
          gradeId: config.gradeId,
          role: "question",
          force: false
        });
      }
    }

    function initQuestionState(q) {
      session.answered = false;
      session.lastCorrect = false;
      session.owlText = pickCheer(OWL_CHEERS_START);

      if (q.type === "drag_match") {
        var pairs = Array.isArray(q.pairs) ? q.pairs : [];
        var rightItems = pairs.map(function (p, i) {
          return { origIdx: i, text: p.right };
        });
        rightItems = shuffleArray(rightItems);
        if (rightItems.length > 1 && rightItems.every(function (r, i) { return r.origIdx === i; })) {
          var swap = rightItems[0];
          rightItems[0] = rightItems[1];
          rightItems[1] = swap;
        }
        session.qState = {
          pairs: pairs,
          rightItems: rightItems,
          selected: null,
          matchedLeft: {},
          matchedRight: {},
          pairColorMap: {},
          mistakes: 0
        };
      } else if (q.type === "word_builder") {
        var tokens = Array.isArray(q.tokens) ? q.tokens : [];
        var indexed = tokens.map(function (t, i) { return { text: t, origIdx: i }; });
        var shuffled = shuffleArray(indexed);
        if (shuffled.length > 1 && shuffled.every(function (x, i) { return x.origIdx === i; })) {
          var t0 = shuffled[0];
          shuffled[0] = shuffled[1];
          shuffled[1] = t0;
        }
        session.qState = {
          shuffledTokens: shuffled,
          selectedIndices: []
        };
      } else if (q.type === "sort_baskets") {
        var items = Array.isArray(q.items) ? q.items : [];
        session.qState = {
          shuffledItems: shuffleArray(items),
          placements: {},
          selectedItemIdx: null
        };
      } else if (q.type === "quick_math_play") {
        session.qState = {
          inputVal: ""
        };
      } else {
        session.qState = {
          chosenIdx: null
        };
      }
    }

    function finishQuestion(isCorrect, explainHtml, customFeedback) {
      if (session.answered) return;
      session.answered = true;
      session.lastCorrect = Boolean(isCorrect);
      session.results[session.idx] = Boolean(isCorrect);
      if (isCorrect) {
        session.correctCount += 1;
        session.streakCombo += 1;
        session.owlText = session.streakCombo >= 2
          ? ("Tuyệt vời! Bé đang giữ chuỗi Combo x" + session.streakCombo + " siêu đỉnh!")
          : pickCheer(OWL_CHEERS_GOOD);
        window.DaoAudio.playCorrect();
      } else {
        session.streakCombo = 0;
        session.owlText = pickCheer(OWL_CHEERS_TRY);
        window.DaoAudio.playWrong();
      }
      session.qState.feedbackTitle = customFeedback || (isCorrect ? "Chính xác! 🎉" : "Cùng xem lại nhé! 💡");
      session.qState.explainHtml = explainHtml || "";
      render();
    }

    function renderLessonHeroStage(q, pct) {
      var sceneSrc = getSceneImgPath(config.subjectId);
      var mascotSrc = config.mascot || "./assets/mascots/mascot_cu_meo.jpg";
      var subjectLabel = config.subjectName || config.title || "Thử thách tri thức";
      var gradeTag = config.gradeId ? ("Lớp " + config.gradeId) : "";
      var starsRow = questions.map(function (_item, idx) {
        var cls = "hero-star-dot";
        if (idx < session.results.length && session.results[idx] !== undefined) {
          cls += session.results[idx] ? " is-hit" : " is-miss";
        } else if (idx === session.idx) {
          cls += " is-current";
        }
        return '<span class="' + cls + '" title="Câu ' + (idx + 1) + '">★</span>';
      }).join("");

      var comboBadge = session.streakCombo >= 2
        ? '<div class="stage-combo-badge is-hot">🔥 Combo x' + session.streakCombo + "</div>"
        : session.streakCombo === 1
          ? '<div class="stage-combo-badge is-warm">✨ Chuỗi x1</div>'
          : '<div class="stage-combo-badge">🌟 Sẵn sàng!</div>';

      return '<div class="lesson-hero-stage">' +
        '<img src="' + esc(sceneSrc) + '" alt="Sân khấu bài học 2.5D" class="lesson-hero-bg" onerror="this.style.display=\'none\';" />' +
        '<div class="lesson-hero-overlay">' +
        '<div class="lesson-hero-mascot">' +
        '<img src="' + esc(mascotSrc) + '" alt="' + esc(config.mascotName || "Linh vật đồng hành") + '" class="lesson-hero-mascot-img" onerror="this.style.display=\'none\';this.nextElementSibling.style.display=\'flex\';" />' +
        '<div class="lesson-hero-mascot-fallback" style="display:none;">' + window.DaoVisuals.renderOwlHelperAvatar() + "</div>" +
        "</div>" +
        '<div class="lesson-hero-info">' +
        '<div class="lesson-hero-tags">' +
        '<span class="lesson-subject-tag">' + esc(subjectLabel) + "</span>" +
        (gradeTag ? '<span class="lesson-grade-tag">' + esc(gradeTag) + "</span>" : "") +
        "</div>" +
        journeyStrip(q) +
        '<div class="lesson-star-track" aria-label="Tiến độ sao câu hỏi">' + starsRow + "</div>" +
        '<div class="lesson-hero-progress-mini">Tiến độ: <b>' + pct + "%</b></div>" +
        "</div>" +
        '<div class="lesson-hero-right">' +
        comboBadge +
        "</div>" +
        "</div>" +
        "</div>";
    }

    // Các đồ vật thao tác được dùng lại trạng thái của riêng câu hiện tại.
    function playLab(q) {
      var v = q.visual || {};
      var picked = session.qState.picked || {};
      var count = Object.keys(picked).length;
      var title, items = "", result = "", mode, total;
      function piece(i, label, face, color) {
        return '<button type="button" class="play-piece" data-piece="' + i + '" aria-label="' + esc(label) +
          '" aria-pressed="' + !!picked[i] + '" style="--paint:' + color + '">' + face + '</button>';
      }
      if (v.kind === "count" && (q.type === "quiz_visual" || v.groupB)) {
        mode = "harvest";
        total = v.count;
        var subtract = v.groupB && v.groupB.op === "-";
        if (subtract) {
          title = "Chạm cho " + v.groupB.count + " chú chim bay đi";
          result = "Còn lại " + (total - count);
        } else if (v.groupB) {
          title = "Giỏ có " + total + " củ • Chạm để thêm cà rốt";
          result = "🧺 " + (total + count);
          total = v.groupB.count;
        } else {
          title = v.emoji === "🍎" ? "Chạm từng quả táo để hái" : "Chạm từng hình để đếm";
          result = "🧺 " + count;
        }
        for (var i = 0; i < total; i++) items += piece(i, v.emoji + " " + (i + 1), v.emoji, "transparent");
      } else if (v.kind === "fraction") {
        mode = "paint";
        total = v.den;
        title = "Tô lại các phần có chấm màu";
        result = count + " / " + total;
        for (var j = 0; j < total; j++) items += piece(j, "Phần " + (j+1), j < v.num ? "●" : "", v.color);
      } else return "";
      return '<section class="play-lab ' + mode + '"><div class="lab-caption"><strong>' + title +
        '</strong><output aria-live="polite">' + result + '</output></div><div class="lab-field">' + items + '</div></section>';
    }

    function bindLab(q) {
      var lab = container.querySelector(".play-lab");
      if (!lab) return;
      lab.onclick = function (event) {
        var btn = event.target.closest("[data-piece]");
        if (!btn) return;
        var id = btn.dataset.piece;
        var note = container.querySelector(".basket-note");
        if (note) note.textContent = "";
        var picked = session.qState.picked || (session.qState.picked = {});
        if (picked[id]) delete picked[id];
        else picked[id] = true;
        var fresh = document.createElement("div");
        fresh.innerHTML = playLab(q);
        lab.querySelector("output").textContent = fresh.querySelector("output").textContent;
        btn.setAttribute("aria-pressed", String(!!picked[id]));
        if (lab.querySelector(".paint-pot")) lab.querySelector(".paint-pot").replaceWith(fresh.querySelector(".paint-pot"));
        if (picked[id] && lab.classList.contains("harvest") && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
          var start = btn.getBoundingClientRect();
          var end = lab.querySelector("output").getBoundingClientRect();
          var token = document.createElement("span");
          token.className = "flying-piece";
          token.textContent = btn.textContent;
          token.style.left = start.left + "px";
          token.style.top = start.top + "px";
          lab.appendChild(token);
          var dx = end.left - start.left, dy = end.top - start.top;
          token.animate([{transform:"translate(0,0)"},{transform:"translate("+dx/2+"px,"+(dy/2-40)+"px)"},
            {transform:"translate("+dx+"px,"+dy+"px) scale(.35)"}],{duration:420,easing:"ease-in"}).onfinish = function(){ token.remove(); };
        }
      };
    }

    function journeyStrip(q) {
      var modes = {quiz_visual:"Ghép mật mã", drag_match:"Nối đôi bạn", word_builder:"Ghép mảnh", sort_baskets:"Xếp đúng giỏ", story_choice:"Nhập vai", quick_math_play:"Giải mật mã"};
      var stops = questions.map(function(_, i) {
        var mark = session.results[i] === true ? "⭐" : session.results[i] === false ? "🌱" :
          i === session.idx ? "⛵" : i === questions.length - 1 ? "🏝️" : "•";
        return '<span class="sea-stop">' + mark + '</span>';
      }).join("");
      return '<div class="sea-route"><b>' + (session.qState.toy ? session.qState.toy.title : modes[q.type] || "Khám phá") + '</b><div aria-hidden="true">' + stops + '</div></div>';
    }


    function renderCentralVisual(q) {
      if (!session.answered) {
        var labHtml = playLab(q);
        if (labHtml) return labHtml;
      }
      if (q.visual) {
        return window.DaoVisuals.renderQuestionVisual(q.visual);
      }
      return "";
    }
    function renderOwlBar(q) {
      var st = window.DaoState.get();
      var preset = st.voicePreset || "auto";
      var speaking = Boolean(window.DaoAudio && typeof window.DaoAudio.isSpeaking === "function" && window.DaoAudio.isSpeaking());
      var voiceMeta = (window.DaoAudio && typeof window.DaoAudio.getVoiceMeta === "function")
        ? window.DaoAudio.getVoiceMeta({ subjectId: config.subjectId, gradeId: config.gradeId, lang: q.lang || "vi", role: "question" })
        : { label: "Giọng AI Tự Nhiên" };
      return '<div class="play-owl-bar">' +
        '<div class="owl-avatar-wrap owl-clickable" id="btn-owl-avatar" role="button" tabindex="0" title="Bấm để nghe Bác Cú cổ vũ" aria-label="Nghe Bác Cú cổ vũ">' +
        '<img src="./assets/mascots/mascot_cu_meo.jpg" alt="Bác Cú Thông Thái" class="owl-avatar-img" onerror="this.style.display=\'none\';this.nextElementSibling.style.display=\'block\';" />' +
        '<div class="owl-avatar-fallback" style="display:none;">' + window.DaoVisuals.renderOwlHelperAvatar() + "</div>" +
        "</div>" +
        '<div class="owl-bubble owl-clickable" id="btn-owl-bubble" role="button" tabindex="0" title="Bấm để nghe Bác Cú cổ vũ">' +
        '<div class="owl-name">Bác Cú Thông Thái • <span class="owl-voice-tag">' + esc(voiceMeta.label) + "</span></div>" +
        '<div class="owl-text">' + esc(session.owlText) + "</div>" +
        "</div>" +
        '<div class="owl-actions">' +
        '<button type="button" class="btn-voice-cycle" id="btn-voice-cycle" title="Đổi nhanh chế độ giọng đọc AI">' +
        esc(getVoiceCycleLabel(preset)) +
        "</button>" +
        '<button type="button" class="btn-speak' + (speaking ? " is-speaking" : "") + '" id="btn-speak-q" title="Nghe đọc câu hỏi hoặc bấm lại để dừng" aria-label="Nghe đọc câu hỏi">' +
        '<span>🔊</span><span class="btn-speak-label">' + (speaking ? "Dừng đọc" : (q.lang === "en" ? "Nghe EN" : "Đọc đề")) + "</span>" +
        "</button>" +
        "</div>" +
        "</div>";
    }

    function renderFeedbackBox(q) {
      if (!session.answered) return "";
      var isLast = session.idx >= questions.length - 1;
      return '<div role="status" class="feedback-banner ' + (session.lastCorrect ? "is-correct" : "is-wrong") + '">' +
        '<div class="feedback-head">' + esc(session.qState.feedbackTitle) + "</div>" +
        (session.qState.explainHtml ? '<div class="feedback-explain">' + session.qState.explainHtml + "</div>" : "") +
        '<button type="button" class="btn btn-primary btn-next-q" id="btn-next-q">' +
        (config.practice ? (config.lastPractice?"Về sân chơi":"Thử thách tiếp →") : isLast ? "Xem kết quả Chặng 🏆" : "Câu tiếp theo →") +
        "</button>" +
        "</div>";
    }

    function buildQuest(q) {
      var answer=String(q.options[q.answer]).trim();
      var words=answer.split(/\s+/);
      var single=words.length===1;
      var size=Math.max(1,Math.ceil(words.length/5));
      var pieces=[];
      if(single) pieces=Array.from(answer);
      else for(var i=0;i<words.length;i+=size) pieces.push(words.slice(i,i+size).join(" "));
      var spare=[];
      q.options.forEach(function(opt,index){
        if(index===q.answer)return;
        var parts=String(opt).trim().split(/\s+/);
        var candidate=single ? Array.from(parts[0])[0] : parts.slice(0,size).join(" ");
        if(candidate && !pieces.includes(candidate) && !spare.includes(candidate))spare.push(candidate);
      });
      if(answer==="Good morning!")spare=["night!","Thank","you!"];
      var pool=shuffleArray(pieces.concat(spare.slice(0,answer==="Good morning!"?3:2)));
      if(pool.slice(0,pieces.length).join("")===pieces.join(""))pool.push(pool.shift());
      return {answer:answer,parts:pieces,pool:pool,used:[],join:single?"":" "};
    }

    function renderQuizVisual(q) {
      var task=session.qState.quest || (session.qState.quest=buildQuest(q));
      var english=config.subjectId==="tieng_anh";
      var apple=q.visual && q.visual.emoji==="🍎" && q.visual.kind==="count";
      var greeting=task.answer==="Good morning!";
      var scene=english?"Lớp học tiếng Anh":config.subjectId==="toan"?"Giải mật mã":"Xưởng ghép ý";
      var art=q.visual && q.visual.kind!=="emoji_scene" ? renderCentralVisual(q) : "";
      if(apple && !session.answered)return art+'<button type="button" id="send-basket" class="harvest-action">🧺 Nộp giỏ táo</button><div class="basket-note" role="status"></div>';
      var faces=greeting ? soundPicture("mẹ") : "";
      var icon=greeting?"☀️":q.visual && q.visual.emojis ? esc(q.visual.emojis) : english?"🌏":"🧩";
      var sentence=task.used.map(function(i){return task.pool[i];}).join(task.join);
      var board='<div class="quest-scene '+(greeting?"morning":"")+'">'+faces+
        '<div class="quest-board"><strong>'+scene+'</strong><div class="quest-line" aria-live="polite">'+
        (session.answered?esc(task.answer):'<span class="quest-sentence"></span>')+'</div></div>'+
        '<div class="quest-symbol" aria-hidden="true">'+icon+'</div></div>';
      if(session.answered)return board+(sentence && !session.lastCorrect?'<p>Em đã ghép · '+esc(sentence)+'</p>':'');
      return art+'<section class="forge">'+board+
        '<div class="quest-help">Chạm để ghép '+(task.join?"cụm từ":"ký tự")+' theo thứ tự · <b></b></div>'+
        '<div class="quest-pool">'+task.pool.map(function(piece,i){
          return '<button type="button" data-piece-id="'+i+'">'+esc(piece)+'</button>';
        }).join("")+'</div><div class="quest-actions"><button class="btn btn-soft" id="undo-piece">↶ Gỡ</button>'+
        '<button class="btn btn-primary" id="submit-pieces">'+(greeting?"Chào cô 👋":english?"Gửi lời nhắn →":"Mở khóa 🔑")+'</button></div></section>';
    }

    function bindQuest(q){
      var task=session.qState.quest;
      if(!task || session.answered)return;
      function submit(answer){
        var ok=answer===task.answer;
        finishQuestion(ok,(ok?"":"Cùng ghép lại nhé! <b>"+esc(task.answer)+"</b> · ")+esc(q.explain||""));
      }
      var basket=container.querySelector("#send-basket");
      if(basket){
        basket.onclick=function(){
          var n=Object.keys(session.qState.picked||{}).length;
          if(n<5){container.querySelector(".basket-note").textContent="Còn táo trên cây đấy. Hái tiếp nhé!";return;}
          submit(q.options.find(function(o){return parseInt(o,10)===n;}));
        };
        return;
      }
      var undo=container.querySelector("#undo-piece"), send=container.querySelector("#submit-pieces");
      var buttons=container.querySelectorAll("[data-piece-id]");
      function draw(){
        var complete=task.used.length===task.parts.length;
        container.querySelector(".quest-sentence").textContent=task.used.map(function(i){return task.pool[i];}).join(task.join)+(complete?"":"  "+Array(task.parts.length-task.used.length).fill("＿").join(" "));
        container.querySelector(".quest-help b").textContent=task.used.length+"/"+task.parts.length;
        buttons.forEach(function(btn,i){btn.disabled=complete||task.used.includes(i);btn.classList.toggle("taken",task.used.includes(i));});
        undo.disabled=!task.used.length;send.disabled=!complete;
      }
      buttons.forEach(function(btn,i){btn.onclick=function(){task.used.push(i);draw();};});
      undo.onclick=function(){task.used.pop();draw();};
      send.onclick=function(){submit(task.used.map(function(i){return task.pool[i];}).join(task.join));};
      draw();
    }


    function soundPicture(word) {
      var art;
      if (word === "cá") {
        art = '<circle cx="81" cy="17" r="7" fill="#84e4ff"/><circle cx="94" cy="31" r="4" fill="#31b9ed"/>' +
          '<path fill="#f45a22" d="M32 47Q7 18 4 32L10 53L4 73Q6 87 32 61M38 31Q36 5 68 26M46 69Q44 96 67 73"/>' +
          '<ellipse cx="56" cy="51" rx="37" ry="28" fill="#ff9427"/><path fill="#ffc04c" d="M25 43Q52 8 88 41Q58 29 25 43"/>' +
          '<path d="M40 26Q27 53 43 77M60 24Q45 49 61 78" stroke="white" stroke-width="9"/>' +
          '<circle cx="74" cy="45" r="10" fill="white"/><circle cx="76" cy="46" r="6" fill="#102947"/><circle cx="78" cy="43" r="2" fill="white"/>' +
          '<path d="M76 62Q83 68 89 59" stroke="#8d3516" stroke-width="3"/><path fill="#ed5923" d="M57 58Q23 42 38 61Q50 72 57 58"/>';
      } else if (word === "đỏ") {
        art = '<path fill="#be082d" d="M50 4C43 21 15 45 15 63a35 33 0 0 0 70 0C85 44 60 20 50 4"/>' +
          '<path fill="#ff1d30" d="M50 4C43 21 15 45 15 63C16 98 79 101 81 57Q80 43 50 4"/>' +
          '<path d="M29 60Q29 51 41 37" stroke="#ffb5ac" stroke-width="9"/><circle cx="31" cy="72" r="4" fill="#ffcbc5"/>';
      } else {
        var grandma = word === "bà";
        art = (grandma ? '<ellipse cx="50" cy="17" rx="20" ry="16" fill="#8994b1"/><ellipse cx="48" cy="13" rx="16" ry="11" fill="#dce5f2"/>' :
          '<rect x="11" y="8" width="78" height="86" rx="35" fill="#522c37"/>') +
          '<path d="M14 99Q19 72 50 74Q81 72 86 99" fill="'+(grandma ? '#8353d6' : '#f04877')+'"/>' +
          '<path d="M36 79L50 94L64 79" fill="white"/><circle cx="50" cy="48" r="38" fill="'+(grandma ? '#a5aec7' : '#633036')+'"/>' +
          '<rect x="13" y="46" width="74" height="19" rx="9" fill="#f4a269"/><rect x="19" y="20" width="62" height="63" rx="29" fill="#ffd4a6"/>' +
          (grandma ? '<path fill="#e3e9f8" d="M13 46Q11 11 50 11Q85 11 86 45Q67 42 51 24Q33 44 13 46"/><g stroke="#48416b" stroke-width="3"><circle cx="36" cy="53" r="11"/><circle cx="64" cy="53" r="11"/><path d="M47 52H53"/></g>' :
          '<path fill="#713839" d="M14 48Q10 8 51 8Q86 8 86 49Q63 45 43 25Q36 41 14 48"/><path fill="#ffca3c" d="M74 16l4 7 9 1-6 7 1 8-8-4-8 4 1-8-6-7 9-1z"/>') +
          '<g fill="#37283e"><ellipse cx="36" cy="53" rx="3.4" ry="5"/><ellipse cx="64" cy="53" rx="3.4" ry="5"/></g>' +
          '<g fill="#ff967e"><ellipse cx="29" cy="64" rx="6" ry="3"/><ellipse cx="71" cy="64" rx="6" ry="3"/></g><path d="M43 67Q50 75 57 67" stroke="#a43238" stroke-width="3"/>';
      }
      return '<svg viewBox="0 0 100 100" aria-hidden="true" fill="none" stroke-linecap="round">' + art + '</svg>';
    }

    function soundBoard(qs) {
      var hues = ["#195ad0","#7637ba","#00796a","#bb344d"];
      var wires = "";
      var count = Object.keys(qs.matchedLeft).length;
      function card(side, i, original, word) {
        var left = side === "left";
        var done = !!qs.matchedLeft[original];
        var active = qs.selected && qs.selected.side === side && qs.selected.idx === i;
        var hue = left || done ? hues[original] : "#263e65";
        var face = left ? '<span class="sound-letter">' + esc(word) + '</span>' :
          soundPicture(word) + '<span class="sound-word"><b>' + esc(word[0]) + '</b>' + esc(word.slice(1)) + '</span>';
        if (done && !left) {
          var start = original * 100 + 50, end = i * 100 + 50;
          wires += '<path d="M0 '+start+' C50 '+start+' 50 '+end+' 100 '+end+'" stroke="'+hue+'"/>';
        }
        return '<button type="button" class="sound-tile" style="--ink:'+hue+'" data-match-side="'+side+'" data-match-idx="'+i+
          '" aria-label="'+esc(left ? qs.pairs[i].left : word)+'" aria-pressed="'+!!active+'"'+(done ? " disabled" : "")+'>'+face+
          '<i aria-hidden="true">'+(done ? "✓" : active ? "★" : "")+'</i></button>';
      }
      var left = qs.pairs.map(function(p,i){return card("left",i,i,p.left.slice(3));}).join("");
      var right = qs.rightItems.map(function(r,i){return card("right",i,r.origIdx,r.text);}).join("");
      var hint = count === 4 ? "Đủ bốn đôi rồi!" : !qs.selected ? "Chạm một chữ rồi chọn tranh." :
        qs.selected.side === "left" ? "Tìm tiếng bắt đầu bằng "+qs.pairs[qs.selected.idx].left.slice(3)+" nhé!" :
        "Chọn chữ đầu của tiếng "+qs.rightItems[qs.selected.idx].text+" nhé!";
      return '<section class="sound-game"><div class="sound-hint" role="status">'+esc(hint)+'<strong>⭐ '+count+'/4</strong></div>' +
        '<div class="sound-board"><div>'+left+'</div><svg aria-hidden="true" preserveAspectRatio="none" viewBox="0 0 100 400">'+wires+'</svg><div>'+right+'</div></div></section>';
    }


    function renderDragMatch(q) {
      if (q.pairs.map(function(p){return p.left + p.right;}).join("|") === "Âm bbà|Âm mmẹ|Âm ccá|Âm đđỏ") {
        return soundBoard(session.qState);
      }
      var qs = session.qState;
      var pairColors = ["#0EA5E9", "#10B981", "#F59E0B", "#8B5CF6", "#EC4899"];
      var visHtml = q.visual ? renderCentralVisual(q) : "";

      var leftHtml = qs.pairs.map(function (p, i) {
        var isMatched = Boolean(qs.matchedLeft[i]);
        var isSelected = qs.selected && qs.selected.side === "left" && qs.selected.idx === i;
        var style = isMatched ? ' style="border-color:' + pairColors[i % pairColors.length] + ';background:' + pairColors[i % pairColors.length] + '18"' : "";
        var thumbHtml = "";
        return '<button type="button" class="match-card match-card-25d' + (isMatched ? " is-matched" : "") + (isSelected ? " is-selected" : "") + '" data-match-side="left" data-match-idx="' + i + '"' + (isMatched ? " disabled" : "") + style + ">" +
          (thumbHtml ? '<span class="match-thumb">' + thumbHtml + "</span>" : "") +
          (/gam màu/i.test(q.prompt) ? '<span class="card-symbol" aria-hidden="true">'+["🔥","🌊","🌻","🌲"][i]+'</span>' : "") +
          '<span class="match-text">' + esc(p.left) + "</span>" +
          (isMatched ? '<span class="match-check">✓</span>' : "") +
          "</button>";
      }).join("");

      var rightHtml = qs.rightItems.map(function (r, rIdx) {
        var isMatched = Boolean(qs.matchedRight[rIdx]);
        var isSelected = qs.selected && qs.selected.side === "right" && qs.selected.idx === rIdx;
        var matchedColorIdx = qs.pairColorMap[rIdx];
        var style = isMatched ? ' style="border-color:' + pairColors[matchedColorIdx % pairColors.length] + ';background:' + pairColors[matchedColorIdx % pairColors.length] + '18"' : "";
        var thumbHtml = "";
        return '<button type="button" class="match-card match-card-25d' + (isMatched ? " is-matched" : "") + (isSelected ? " is-selected" : "") + '" data-match-side="right" data-match-idx="' + rIdx + '"' + (isMatched ? " disabled" : "") + style + ">" +
          (thumbHtml ? '<span class="match-thumb">' + thumbHtml + "</span>" : "") +
          (/màu/i.test(q.prompt) ? samplesFor(r.text) : "") +
          '<span class="match-text">' + esc(r.text) + "</span>" +
          (isMatched ? '<span class="match-check">✓</span>' : "") +
          "</button>";
      }).join("");

      return visHtml +
        '<div class="match-instruction">🌉 Bắc cầu · ' + Object.keys(qs.matchedLeft).length + '/' + qs.pairs.length + ' đôi · Chạm hai bờ để nối</div>' +
        '<div class="match-columns bridge-game"><svg class="bridge-links" aria-hidden="true"></svg>' +
        '<div class="match-col">' + leftHtml + "</div>" +
        '<div class="match-col">' + rightHtml + "</div>" +
        "</div>";
    }


    function drawBridges(board) {
      var old = drawBridges.observer;
      if (old) old.disconnect();
      if (!board) return;
      var map = session.qState.pairColorMap;
      var left = board.querySelectorAll('[data-match-side="left"]');
      var right = board.querySelectorAll('[data-match-side="right"]');
      function draw(){
        var rect = board.getBoundingClientRect();
        var links = Object.keys(map).map(function(index){
          var src = left[map[index]], dst = right[index];
          var l = src.getBoundingClientRect(), r = dst.getBoundingClientRect();
          var a = l.right - rect.left, b = r.left - rect.left;
          var y = l.top + l.height / 2 - rect.top, z = r.top + r.height / 2 - rect.top;
          var mid=(a+b)/2;
          return '<path fill="none" stroke-width="5" stroke="' + src.style.borderColor + '" d="M'+a+' '+y+' C'+mid+' '+y+' '+mid+' '+z+' '+b+' '+z+'"/>';
        });
        board.querySelector(".bridge-links").innerHTML = links.join("");
      }
      draw();
      if (window.ResizeObserver) {
        var observer = drawBridges.observer = new ResizeObserver(draw);
        board.querySelectorAll("button").forEach(function(btn){observer.observe(btn);});
      }
    }

    function renderWordBuilderChipContent(text, badgeLabel) {
      return '<span class="rail-text">'+esc(String(text))+'</span>';
    }

    function renderWordBuilder(q) {
      var qs = session.qState;
      var visHtml = q.visual ? renderCentralVisual(q) : "";
      var selectedSet = {};
      qs.selectedIndices.forEach(function (idx) { selectedSet[idx] = true; });

      var slotHtml = qs.selectedIndices.length === 0
        ? '<span class="wb-placeholder">Chạm từng toa để xếp đoàn tàu.</span>'
        : qs.selectedIndices.map(function (tokIdx, pos) {
          var tok = qs.shuffledTokens[tokIdx];
          var txt = tok ? tok.text : "";
          return '<button type="button" class="wb-chip wb-chip-graphic is-placed" data-wb-remove-pos="' + pos + '"' + (session.answered ? " disabled" : "") + ' aria-label="' + esc(txt) + '">' +
            renderWordBuilderChipContent(txt, String(pos + 1)) +
            "</button>";
        }).join("");

      var poolHtml = qs.shuffledTokens.map(function (tok, idx) {
        var used = Boolean(selectedSet[idx]);
        return '<button type="button" class="wb-chip wb-chip-graphic' + (used ? " is-used" : "") + '" data-wb-pick-idx="' + idx + '"' + (used || session.answered ? " disabled" : "") + ' aria-label="' + esc(tok.text) + '">' +
          renderWordBuilderChipContent(tok.text, String(idx + 1)) +
          "</button>";
      }).join("");

      var hintHtml = q.hint ? '<div class="wb-hint">💡 Gợi ý: ' + esc(q.hint) + "</div>" : "";
      var actionsHtml = session.answered ? "" : (
        '<div class="wb-actions">' +
        '<button type="button" class="btn btn-soft" id="btn-wb-clear"' + (qs.selectedIndices.length === 0 ? " disabled" : "") + ">Xếp lại</button>" +
        '<button type="button" class="btn btn-primary" id="btn-wb-check"' + (qs.selectedIndices.length < qs.shuffledTokens.length ? " disabled" : "") + ">Cho tàu chạy 🚂</button>" +
        "</div>"
      );

      return visHtml +
        '<div class="rail-status">🚂 Đoàn tàu · ' + qs.selectedIndices.length + '/' + qs.shuffledTokens.length + ' toa</div>' +
        hintHtml +
        '<div class="wb-tray rail-tray' + (session.answered && session.lastCorrect ? ' rail-win' : '') + '" aria-label="Khay đáp án">' + slotHtml + "</div>" +
        '<div class="wb-pool" aria-label="Các mảnh từ">' + poolHtml + "</div>" +
        actionsHtml;
    }

    function renderSortBaskets(q) {
      var qs = session.qState;
      var visHtml = q.visual ? renderCentralVisual(q) : "";
      var baskets = Array.isArray(q.baskets) ? q.baskets : [
        { id: "a", label: "Nhóm 1", color: "#0EA5E9", emoji: "🧺" },
        { id: "b", label: "Nhóm 2", color: "#10B981", emoji: "🧺" }
      ];

      var unplacedHtml = qs.shuffledItems.map(function (item, idx) {
        if (qs.placements[idx]) return "";
        var isSel = qs.selectedItemIdx === idx;
        var thumb = "";
        return '<button type="button" class="sort-item-chip sort-chip-25d' + (isSel ? " is-selected" : "") + '" draggable="true" data-sort-item="' + idx + '"' + (session.answered ? " disabled" : "") + ">" +
          (thumb ? '<span class="sort-chip-thumb">' + thumb + "</span>" : "") +
          '<span class="sort-chip-label">' + esc(item.text) + "</span>" +
          "</button>";
      }).join("");

      var placedCount = Object.keys(qs.placements).length;
      var allPlaced = placedCount === qs.shuffledItems.length;

      var basketsHtml = baskets.map(function (b) {
        var itemsInBasket = [];
        qs.shuffledItems.forEach(function (item, idx) {
          if (qs.placements[idx] === b.id) {
            var markCls = "";
            if (session.answered) {
              markCls = item.bucket === b.id ? " is-right" : " is-wrong";
            }
            var thumb = "";
            itemsInBasket.push(
              '<button type="button" class="sort-item-chip sort-chip-25d in-basket' + markCls + '" data-sort-unplace="' + idx + '"' + (session.answered ? " disabled" : "") + ">" +
              (thumb ? '<span class="sort-chip-thumb">' + thumb + "</span>" : "") +
              '<span class="sort-chip-label">' + esc(item.text) + "</span>" +
              '<span class="sort-chip-mark">' + (session.answered ? (item.bucket === b.id ? "✓" : "✕") : "×") + "</span>" +
              "</button>"
            );
          }
        });
        return '<div class="sort-basket sort-basket-25d' + (qs.selectedItemIdx !== null ? " is-target-ready" : "") + '" data-basket-id="' + esc(b.id) + '" style="--basket-color:' + esc(b.color || "#0EA5E9") + '">' +
          '<div class="basket-header" role="button" tabindex="0">' +
          '<span class="basket-emoji">' + esc(b.emoji || "🧺") + "</span>" +
          '<span class="basket-label">' + esc(b.label) + "</span>" +
          "</div>" +
          '<div class="basket-dropzone">' +
          (itemsInBasket.length ? itemsInBasket.join("") : '<span class="basket-empty">Chạm hoặc thả thẻ vào đây</span>') +
          "</div>" +
          "</div>";
      }).join("");

      var checkBtn = !session.answered ? (
        '<div class="wb-actions">' +
        '<button type="button" class="btn btn-primary" id="btn-sort-check"' + (allPlaced ? "" : " disabled") + ">Gửi hàng 🚚</button>" +
        "</div>"
      ) : "";

      return visHtml +
        '<div class="match-instruction">📦 Đã giao ' + placedCount + '/' + qs.shuffledItems.length + ' · Chạm kiện rồi chọn giỏ. Chạm lại để lấy ra.</div>' +
        '<div class="sort-pool">' + (unplacedHtml || '<span class="wb-placeholder">Đủ kiện rồi! Sẵn sàng gửi hàng.</span>') + "</div>" +
        '<div class="sort-baskets-grid">' + basketsHtml + "</div>" +
        checkBtn;
    }

    function renderStoryChoice(q) {
      var done = session.answered;
      var picked = session.qState.chosenIdx;
      var order = session.qState.scriptOrder || (session.qState.scriptOrder =
        shuffleArray(q.choices.map(function (_, i) { return i; })));
      var marks = order.map(function (_, n) {
        return '<button type="button" data-rehearse="' + n + '" aria-label="Thử cách ' + (n+1) + '">' + (n+1) + '</button>';
      }).join("");
      var image = config.mascot || "./assets/mascots/mascot_cu_meo.jpg";
      return '<section class="theatre">' +
        '<div class="theatre-scene"><img class="theatre-bg" alt="" src="' + esc(getSceneImgPath(config.subjectId)) + '">' +
        '<div class="theatre-prop" aria-hidden="true">' + esc(q.sceneEmoji || "🎭") + '</div>' +
        '<div class="theatre-script"><strong>' + esc(q.character || "Câu chuyện của em") + '</strong> ' + esc(q.story || "") + '</div></div>' +
        '<div class="theatre-player"><img src="' + esc(image) + '" alt=""><div><b>' +
        (done ? (session.lastCorrect ? "🌟 Em xử lý khéo lắm!" : "🌱 Cùng rút kinh nghiệm nhé!") : "Đến lượt em · Thử một cách xử lý") +
        '</b><div role="status" class="theatre-line">' + (done ? esc(q.choices[picked].text) : "") + '</div></div></div>' +
        (done ? "" :
          '<div class="theatre-ctrl"><button type="button" aria-label="Cách trước" data-step="-1">‹</button>' +
          marks + '<button type="button" aria-label="Cách tiếp theo" data-step="1">›</button>' +
          '<button type="button" class="btn btn-primary" data-story-idx="' + order[0] + '">🎬 Diễn ngay</button></div>') +
        '</section>';
    }

    function bindStory(q) {
      var box = container.querySelector(".theatre");
      if (!box || session.answered) return;
      var order = session.qState.scriptOrder;
      var current = 0;
      var actor = box.querySelector(".theatre-player");
      var line = box.querySelector(".theatre-line");
      var confirm = box.querySelector("[data-story-idx]");
      function rehearse(i) {
        current = (i + order.length) % order.length;
        confirm.dataset.storyIdx = order[current];
        line.textContent = q.choices[order[current]].text;
        box.querySelectorAll("[data-rehearse]").forEach(function (b,n) {
          b.setAttribute("aria-pressed",String(n===current));
        });
        if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches)
          actor.animate([{transform:"translateY(5px)",opacity:.5},{transform:"translateY(0)",opacity:1}],{duration:180});
      }
      box.querySelectorAll("[data-rehearse],[data-step]").forEach(function (btn) {
        btn.onclick = function () {
          rehearse(btn.hasAttribute("data-step") ? current + Number(btn.dataset.step) : Number(btn.dataset.rehearse));
        };
      });
      var start;
      actor.onpointerdown = function (e) { start = e.clientX; actor.setPointerCapture(e.pointerId); };
      actor.onpointerup = function (e) {
        if (Math.abs(e.clientX-start)>34) rehearse(current + (e.clientX<start ? 1 : -1));
      };
      if (!document.documentElement.hasAttribute("data-theatre-keys")) {
        document.documentElement.setAttribute("data-theatre-keys","on");
        document.addEventListener("keydown",function(e) {
          if (e.altKey || e.ctrlKey || e.metaKey || e.repeat || e.defaultPrevented || e.isComposing ||
              e.target.matches("input,textarea,select,[contenteditable]") || document.querySelector("#modal-root > *,dialog[open]")) return;
          var n = "1234abcd".indexOf(e.key.toLowerCase());
          var selector = n>=0 ? '[data-rehearse="'+(n%4)+'"]' :
            e.key==="ArrowLeft" ? '[data-step="-1"]' : e.key==="ArrowRight" ? '[data-step="1"]' : "";
          if(!selector) return;
          var button = document.querySelector(".theatre "+selector);
          if(button){e.preventDefault();button.click();}
        },true);
      }
      rehearse(0);
    }

    function renderQuickMathPlay(q) {
      var visHtml = q.visual ? renderCentralVisual(q) : "";
      var val = session.qState.inputVal || "";
      var keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", ",", "0", "⌫"];
      var padHtml = keys.map(function (k) {
        var keyArt = esc(k);
        return '<button type="button" class="qm-key qm-key-graphic" data-qm-key="' + esc(k) + '" aria-label="' + esc(k === "⌫" ? "Xóa một ký tự" : k) + '"' + (session.answered ? " disabled" : "") + ">" +
          keyArt +
          "</button>";
      }).join("");

      return visHtml +
        '<div class="qm-board-card">' +
        '<div class="qm-board-header"><span>🧮 Bảng Phấn Tính Nhanh</span></div>' +
        '<div class="qm-expression-box"><span aria-hidden="true">' + (session.answered && session.lastCorrect ? '🔓' : '🔒') + '</span> ' + esc(q.expression || "") + "</div>" +
        "</div>" +
        '<div class="qm-input-row">' +
        '<input type="text" inputmode="decimal" class="qm-input" id="qm-input" value="' + esc(val) + '" placeholder="Nhập mật mã"' + (session.answered ? " readonly" : "") + " />" +
        (q.unit ? '<span class="qm-unit">' + esc(q.unit) + "</span>" : "") +
        "</div>" +
        (session.answered ? "" : (
          '<div class="qm-keypad">' + padHtml + "</div>" +
          '<div class="wb-actions">' +
          '<button type="button" class="btn btn-soft" id="btn-qm-clear">Xóa</button>' +
          '<button type="button" class="btn btn-primary" id="btn-qm-check"' + (val.trim() === "" ? " disabled" : "") + ">Mở két 🔑</button>" +
          "</div>"
        ));
    }

    function primaryGame(q){
      var required=q.items ? q.items.filter(function(x){return x.bucket==="a";}).map(function(x){return x.text;}).join(" & ").split(" & ") : q.options[q.answer].split(", ");
      var names=shuffleArray(["Đỏ","Cam","Vàng","Xanh lam","Tím","Xanh lá"]);
      return {title:"Tô khinh khí cầu",html:
        '<section class="studio lift"><div class="sky-paper"><div class="paint-art">'+balloon()+'</div>'+
        '<div class="lift-desk"><strong>Tô khinh khí cầu</strong><div class="wells" aria-hidden="true"><i></i><i></i><i></i></div>'+
        '<span role="status">Chạm vào 3 lọ màu.</span></div></div>'+paints(names)+
        '<div class="paint-foot"><button class="btn btn-soft" data-clean>↶ Chọn lại</button>'+brushAction("Cất cánh!")+'</div></section>',
        bind:function(root,done){
          var chosen=[],jars=root.querySelectorAll(".dye"),go=root.querySelector(".brush-go");
          function draw(){
            jars.forEach(function(el,i){el.setAttribute("aria-pressed",String(chosen.includes(i)));});
            root.querySelectorAll("[data-panel]").forEach(function(el){
              var i=chosen[Number(el.dataset.panel)];
              el.setAttribute("fill",i==null?"#fffdf4":ink(names[i]));
            });
            root.querySelectorAll(".wells i").forEach(function(el,n){
              el.style.backgroundColor=chosen[n]==null?"":ink(names[chosen[n]]);
            });
            go.disabled=chosen.length!==3;
            root.querySelector("[data-clean]").disabled=!chosen.length;
            root.querySelector("[role=status]").textContent=chosen.length===3?"Đủ 3 màu rồi!":chosen.length+"/3 · Chọn thêm "+(3-chosen.length)+" màu";
          }
          jars.forEach(function(el,i){el.onclick=function(){
            if(chosen.includes(i))chosen.splice(chosen.indexOf(i),1);
            else if(chosen.length<3)chosen.push(i);
            else {root.querySelector("[role=status]").textContent="Chạm màu đã chọn để đổi.";return;}
            draw();
          };});
          root.querySelector("[data-clean]").onclick=function(){chosen=[];draw();};
          go.onclick=function(){
            var ok=required.every(function(n){return chosen.some(function(i){return ink(names[i])===ink(n);});});
            root.querySelector(".lift").classList.add(ok?"launched":"review");
            jars.forEach(function(el,i){if(required.some(function(n){return ink(n)===ink(names[i]);}))el.classList.add("right-ink");});
            root.querySelector("[role=status]").textContent=ok?"Bay lên nào!":"Ba lọ có dấu ✓ là màu cơ bản.";
            done(ok,q.explain);
          };
          draw();
        }};
    }

    function temperatureGame(q){
      var list=[];
      q.items.forEach(function(item){
        item.text.split(/,\s*/).forEach(function(n){list.push({name:paintName(n),bucket:item.bucket});});
      });
      list=shuffleArray(list);
      return {title:"Hai miền sắc màu",html:'<section class="studio thermal"><div class="thermo-targets">'+q.baskets.map(function(b,i){
          return '<button class="climate" data-climate="'+i+'"><b>'+(i?"❄️ Miền lạnh":"☀️ Miền nóng")+'</b><span></span></button>';
        }).join("")+'</div><div class="thermal-note" role="status"></div>'+paints(list.map(function(x){return x.name;}))+brushAction("Xem tranh")+'</section>',
        bind:function(root,done){
          var jars=root.querySelectorAll(".dye"),targets=root.querySelectorAll(".climate"),active=-1,go=root.querySelector(".brush-go");
          function refresh(){
            var filled=list.filter(function(x){return x.zone!=null;}).length;
            go.disabled=filled!==list.length;
            root.querySelector(".thermal-note").textContent=filled+"/"+list.length+" · "+(active>=0?"Đưa "+list[active].name.toLowerCase()+" về một miền.":go.disabled?"Chọn màu rồi chạm vào miền phù hợp.":"Chạm lại lọ màu nếu muốn đổi miền.");
            targets.forEach(function(el,k){
              el.querySelector("span").innerHTML=list.map(function(x){return x.zone===k?'<i style="--dye:'+ink(x.name)+'"></i>':"";}).join("");
            });
            jars.forEach(function(el,i){
              el.setAttribute("aria-pressed",String(active===i));
              el.dataset.placed=list[i].zone==null?"":list[i].zone?"❄️":"☀️";
            });
          }
          jars.forEach(function(el,i){el.onclick=function(){active=active===i?-1:i;refresh();};});
          targets.forEach(function(el,i){el.onclick=function(){if(active<0)return;list[active].zone=i;active=-1;refresh();};});
          go.onclick=function(){
            var ok=true;
            list.forEach(function(x,i){
              if(q.baskets[x.zone].id!==x.bucket){ok=false;jars[i].classList.add("miss-ink");}
              x.zone=q.baskets.findIndex(function(b){return b.id===x.bucket;});
            });
            active=-1;refresh();
            root.querySelector(".thermal-note").textContent=ok?"Hai miền đã đủ màu!":"Đã chuyển các lọ viền đỏ về đúng miền.";
            done(ok,q.explain);
          };
          refresh();
        }};
    }

    function mixGame(q) {
      var v=q.visual, labels=[v.label1,v.label2];
      return {title:"Phòng pha màu",html:'<section class="studio alchemy"><div class="mix-bench">'+
        labels.map(function(n,i){return '<button class="ingredient" data-add="'+i+'" aria-pressed="false">'+paintJar(n)+esc(n)+'</button>';}).join('<b>+</b>')+
        '<b>→</b><div class="mix-dish" role="img" aria-label="Khay pha màu"><i>?</i></div></div>'+
        '<div class="mix-note" role="status">Chạm hai lọ phía trên để rót màu.</div>'+paints(q.options)+brushAction("In dấu màu")+'</section>',
        bind:function(root,done){
          var jars=root.querySelectorAll(".dye"),go=root.querySelector(".brush-go"),picked=-1,added=[],
            dish=root.querySelector(".mix-dish"),note=root.querySelector(".mix-note");
          jars.forEach(function(el,i){el.disabled=true;el.onclick=function(){
            picked=i;go.disabled=false;jars.forEach(function(j,k){j.setAttribute("aria-pressed",String(k===i));});
            note.textContent="Em chọn "+q.options[i].toLowerCase()+". Có thể đổi trước khi in.";
          };});
          root.querySelectorAll(".ingredient").forEach(function(el,i){el.onclick=function(){
            if(added.includes(i))return;
            added.push(i);el.setAttribute("aria-pressed","true");el.disabled=true;
            dish.querySelector("i").textContent="";
            dish.style.setProperty("--dye",ink(added.length===2?q.options[q.answer]:labels[i]));
            if(added.length===2){
              dish.classList.add("stirred");
              jars.forEach(function(j){j.disabled=false;});
              note.textContent="Tìm lọ cùng màu với khay vừa pha.";
            }else note.textContent="Rót thêm màu "+labels[1-i].toLowerCase()+" nhé!";
          };});
          go.onclick=function(){
            if(picked!==q.answer){jars[picked].setAttribute("aria-pressed","false");jars[picked].classList.add("miss-ink");}
            jars[q.answer].classList.add("right-ink");
            note.textContent=labels.join(" + ")+" → "+paintName(q.options[q.answer]);
            done(picked===q.answer,q.explain);
          };
        }};
    }

    function solarGame(q) {
      return {title:"Mặt trời nhỏ",html:'<section class="studio solar"><div class="sunrise"><div class="sun-face">◡</div>'+
        '<div class="sun-caption">The sun is <b>…</b></div></div><div class="mix-note">Chạm một lọ để tô mặt trời và đọc tên màu.</div>'+paints(q.options)+brushAction("Gọi nắng")+'</section>',
        bind:function(root,done){
          var selected=-1,go=root.querySelector(".brush-go"),jars=root.querySelectorAll(".dye");
          jars.forEach(function(el,i){el.onclick=function(){
            selected=i;jars.forEach(function(j,k){j.setAttribute("aria-pressed",String(i===k));});
            root.querySelector(".sun-face").style.setProperty("--dye",ink(q.options[i]));
            root.querySelector(".sun-caption b").textContent=q.options[i].toLowerCase()+"!";
            go.disabled=false;
          };});
          go.onclick=function(){
            if(selected!==q.answer){jars[selected].setAttribute("aria-pressed","false");jars[selected].classList.add("miss-ink");}
            root.querySelector(".sun-face").style.setProperty("--dye",ink(q.options[q.answer]));
            root.querySelector(".sun-caption b").textContent=q.options[q.answer].toLowerCase()+"!";
            jars[q.answer].classList.add("right-ink");done(selected===q.answer,q.explain);
          };
        }};
    }

    function contrastGame(q) {
      return {title:"Cánh bướm đổi màu",html:'<section class="studio butterfly"><div class="butterfly-scene"><svg viewBox="0 0 260 142" aria-hidden="true">'+
        '<path d="M130 80Q-34 -72 29 62L66 83Q24 122 72 136Q110 142 130 80M130 80Q294 -72 231 62L194 83Q236 122 188 136Q150 142 130 80" fill="var(--wing)" stroke="#172e48" stroke-width="4"/>'+
        '<g fill="var(--spot)"><circle cx="61" cy="49" r="21"/><circle cx="199" cy="49" r="21"/><circle cx="83" cy="111" r="14"/><circle cx="177" cy="111" r="14"/></g>'+
        '<ellipse cx="130" cy="82" rx="10" ry="43" fill="#102847"/><path d="M130 55Q108 10 104 21M130 55Q152 10 156 21" fill="none" stroke="#102847" stroke-width="4"/></svg>'+
        '<button class="btn btn-soft" data-swap>Đổi cặp màu</button></div><p>Đổi cánh bướm rồi tìm hiệu ứng em quan sát được.</p>'+
        '<div class="wing-labels">'+q.options.map(function(o,i){return '<button class="btn btn-soft" data-effect="'+i+'">'+esc(o)+'</button>';}).join("")+'</div></section>',
        bind:function(root,done){
          var flip=false;
          root.querySelector("[data-swap]").onclick=function(){flip=!flip;root.querySelector(".butterfly-scene").classList.toggle("flipped",flip);};
          root.querySelectorAll("[data-effect]").forEach(function(b,i){
            b.onclick=function(){root.querySelector('[data-effect="'+q.answer+'"]').classList.add("right-ink");done(i===q.answer,q.explain);};
          });
        }};
    }

    function paintGame(q){
      if(q.type==="sort_baskets" && /màu/i.test(q.prompt) && /màu cơ bản/i.test(q.baskets[0].label))return primaryGame(q);
      if(q.type==="sort_baskets" && /màu nóng/i.test(q.baskets[0].label))return temperatureGame(q);
      if(q.type!=="quiz_visual")return null;
      if(/ba màu cơ bản/i.test(q.prompt))return primaryGame(q);
      if(q.visual && q.visual.kind==="color_mix")return /đặt màu/i.test(q.prompt)?contrastGame(q):mixGame(q);
      if(q.lang==="en" && q.options.includes("Yellow") && q.options.includes("Purple"))return solarGame(q);
      return null;
    }


    // Bàn toán dùng các vật thể đúng với dữ kiện trên thẻ bài học.
    function mathGame(q) {
      if (config.subjectId !== "toan" || q.type !== "quiz_visual") return null;
      var v = q.visual || {}, text = q.prompt, answer = String(q.options[q.answer]);
      function svg(body, box) {
        return '<svg aria-hidden="true" viewBox="' + (box || '0 0 240 158') + '">' + body + '</svg>';
      }
      function lab(title, art, controls, bind) {
        return {
          html: '<section class="mx-lab"><div class="mx-art">' + art +
            '</div><div class="mx-tools"><strong>' + title + '</strong>' + controls +
            '<button type="button" class="btn btn-primary" data-mx-check disabled>Kiểm tra ✨</button></div></section>',
          bind: function (root, done) {
            var check = root.querySelector('[data-mx-check]');
            bind(root, check, function(ok) {
              check.disabled = true;
              done(ok, answer);
            });
          }
        };
      }
      function wheel(name, title) {
        return '<div class="mx-wheel"><button type="button" aria-label="Giảm ' + title + '" data-wheel="' + name +
          '" data-step-mx="-1">−</button><output data-val="' + name + '" aria-live="polite">?</output><span>' + title +
          '</span><button type="button" aria-label="Tăng ' + title + '" data-wheel="' + name + '" data-step-mx="1">+</button></div>';
      }
      function dial(title, art, keys, steps, minima, maxima, target, update) {
        return lab(title, art, wheel(0, keys[0]) + wheel(1, keys[1]), function(root, check, finish) {
          var numbers = [null, null];
          root.querySelectorAll('[data-wheel]').forEach(function(b) {
            b.onclick = function() {
              var k = +b.dataset.wheel, sign = +b.dataset.stepMx;
              if (numbers[k] === null) numbers[k] = sign > 0 ? minima[k] : maxima[k];
              else numbers[k] += sign * steps[k];
              if (numbers[k] > maxima[k]) numbers[k] = minima[k];
              if (numbers[k] < minima[k]) numbers[k] = maxima[k];
              root.querySelector('[data-val="' + k + '"]').textContent = numbers[k];
              check.disabled = numbers.includes(null);
              if (update) update(root, numbers);
            };
          });
          check.onclick = function(){ finish(numbers[0] === target[0] && numbers[1] === target[1]); };
        });
      }

      if (v.kind === 'clock') {
        var face = '<circle cx="100" cy="104" r="94" fill="#126584"/><circle cx="100" cy="99" r="90" stroke="#16aaca" stroke-width="8" fill="#fffef1"/>';
        for (var n = 0; n < 60; n++) {
          var angle = n * Math.PI / 30;
          if (n % 5 === 0) {
            face += '<text x="' + (100 + 67 * Math.sin(angle)) + '" y="' + (105 - 67 * Math.cos(angle)) + '">' + (n / 5 || 12) + '</text>';
          }
          face += '<path d="M100 18v' + (n%5 ? 3 : 6) + '" transform="rotate(' + 6*n + ' 100 99)" stroke="#6c8ba8" stroke-width="2"/>';
        }
        face += '<path d="M100 99V54" stroke="#c62e59" stroke-width="9" transform="rotate(' + (30*v.hour+v.minute/2) +
          ' 100 99)"/><path d="M100 99V39" stroke="#1850ae" stroke-width="5" transform="rotate(' + 6*v.minute +
          ' 100 99)"/><circle cx="100" cy="99" r="6" fill="#f7c54f" stroke="#165179" stroke-width="3"/>';
        return dial("Đặt giờ cho đồng hồ số", svg(face, "0 0 200 200"), ["giờ", "phút"], [1,5], [1,0], [12,55], [v.hour,v.minute]);
      }
      if (v.shape === 'triangle' && /3 cạnh/.test(text)) {
        var shapes = [
          '<circle cx="60" cy="60" r="44" fill="#7d62ea"/>',
          '<path d="M60 8L113 104H7Z" fill="#ffad27"/>',
          '<rect x="15" y="15" width="90" height="90" fill="#00b393"/>',
          '<rect x="6" y="26" width="108" height="68" fill="#f45d91"/>'
        ];
        var tiles = shuffleArray([0,1,2,3]).map(function(i) {
          return '<button type="button" data-shape-mx="' + i + '" aria-label="' + esc(q.options[i]) + '">' +
            svg(shapes[i], '0 0 120 120') + '</button>';
        }).join("");
        return lab("Chạm một hình rồi đếm cạnh", '<div class="mx-shapes">' + tiles + '</div>',
          '<output class="mx-read" aria-live="polite">?</output><button type="button" class="btn btn-soft" data-count-edge>Đếm cạnh</button>',
          function(root, check, finish) {
            var selected = null, edge = root.querySelector("[data-count-edge]"), result=root.querySelector(".mx-read");
            edge.disabled=true;
            root.querySelectorAll("[data-shape-mx]").forEach(function(b) {
              b.onclick = function() {
                if (selected) selected.setAttribute("aria-pressed","false");
                selected=b; b.setAttribute("aria-pressed","true");
                result.textContent=selected.getAttribute("aria-label");
                check.disabled=edge.disabled=false;
              };
            });
            edge.onclick=function(){
              var idx=+selected.dataset.shapeMx;
              var shape=selected.querySelector("svg > *");
              shape.setAttribute("stroke","#163a71"); shape.setAttribute("stroke-width","5");
              result.textContent=idx ? (idx===1?3:4)+" cạnh thẳng" : "Một đường cong kín";
            };
            check.onclick=function(){finish(+selected.dataset.shapeMx===q.answer);};
          });
      }
      if (/45 820 319/.test(text)) {
        var blocks=["45","820","319"].map(function(group,i){
          return '<div class="mx-digits">'+Array.from(group).map(function(x){
            return x==="8"?"<b>8</b>":"<span>"+x+"</span>";
          }).join("")+"</div>";
        }).join("");
        var names = [["trăm","chục","đơn vị"],["triệu","nghìn","đơn vị"]];
        var columns = names.map(function(group,i){
          return '<div class="mx-groups">'+group.map(function(t,j){
            return '<button type="button" data-place="'+i+'" data-value="'+j+'">'+(i?"Lớp ":"Vị trí ")+t+'</button>';
          }).join("")+'</div>';
        }).join("");
        return lab("Chọn vị trí trong nhóm rồi chọn lớp",'<div class="mx-blocks">'+blocks+'</div>',columns,function(root,check,finish){
          var values=[null,null];
          root.querySelectorAll("[data-place]").forEach(function(btn){
            btn.onclick=function(){
              var i=+btn.dataset.place;
              values[i]=+btn.dataset.value;
              btn.parentNode.querySelectorAll("button").forEach(function(b){b.setAttribute("aria-pressed",String(b===btn));});
              check.disabled=values.includes(null);
            };
          });
          check.onclick=function(){finish(values[0]===0&&values[1]===1);};
        });
      }
      if (v.kind==="fraction" && v.den && !/%$/.test(answer)) {
        function ribbon(den, num, color) {
          var pieces="";
          for(var k=0;k<den;k++) pieces+='<span style="background:'+(k<num?color:"#fff")+'"></span>';
          return '<div class="mx-strip">'+pieces+'</div>';
        }
        var bar=v.den===5 ? ribbon(5,2,"#0783c7")+" + "+ribbon(5,1,"#0ba77a") : ribbon(v.den,v.num,"#845ee9");
        return dial("Chia dải giấy dưới rồi tô màu",'<div class="mx-ribbons">'+bar+'<div class="mx-new">Dải của em</div></div>',
          ["mẫu số","tử số"],[1,1],[1,0],[10,10],[v.den,v.num],function(root,nums){
            var board=root.querySelector(".mx-new");
            if(!nums[0])return;
            board.innerHTML=ribbon(nums[0],nums[1],"#ff9e29")+(nums[1]>nums[0]?"Tử số lớn hơn mẫu số":"");
          });
      }

      var art="", caption="", unit="", unique=false, bonus="";
      if (/bốn chữ số khác nhau/.test(text)) {
        unique=true;
        caption="Dựng tháp số từ trái sang phải";
        art='<div class="mx-tower">'+["Nghìn","Trăm","Chục","Đơn vị"].map(function(t,i){
          return '<div style="height:'+(140-i*18)+'px"><b>?</b>'+t+'</div>';
        }).join("")+'</div>';
      } else if (/biểu đồ cột/.test(text)) {
        caption="Gom cây của cả ba tổ";unit="cây";
        art=svg([18,24,21].map(function(n,i){
          return '<g transform="translate('+(i*72+28)+' 0)"><rect x="0" y="'+(123-n*4)+'" width="42" height="'+n*4+'" rx="5" fill="'+
            ["#06a780","#ff942a","#3d92db"][i]+'"/><text x="21" y="'+(116-n*4)+'">'+n+'</text><text x="21" y="146">Tổ '+(i+1)+'</text></g>';
        }).join("")+'<path d="M12 123H230" stroke-width="3" stroke="#275784"/>');
        bonus="18 + 24 + 21";
      } else if (v.kind==="fraction" && /%$/.test(answer)) {
        caption="Đổi phần đạt giải thành phần trăm";unit="%";
        art='<div class="mx-awards">'+Array.from({length:40},function(_,i){return i<10?"<b>★</b>":"<span></span>";}).join("")+"</div>";
        bonus="10 : 40 × 100";
      } else if (v.shape==="triangle" && /12 m/.test(text)) {
        caption="Đo diện tích mảnh vườn";unit="m²";bonus="12 × 8 : 2";
        art=svg('<path d="M32 123H212L32 3Z" fill="#79d7a5" stroke="#10735d" stroke-width="3"/><path d="M33 110H46V122" fill="none" stroke="#087961" stroke-width="3"/><text x="120" y="147">12 m</text><text x="74" y="88">8 m</text>');
      } else if (v.shape==="circle") {
        var pizza=/pizza/.test(text);
        caption=pizza?"Đo mặt bánh":"Đo đường kính";unit=pizza?"cm²":"cm";
        bonus=pizza?"10 × 10 × 3,14":"6 + 6";
        var toppings="";
        for(var j=0;j<8;j++) toppings+='<g transform="rotate('+j*45+' 120 79)"><path d="M120 79V17" stroke="#f6983b" stroke-width="2"/><circle cx="101" cy="38" r="9" fill="#e35835"/></g>';
        art=svg('<circle cx="120" cy="79" r="68" fill="'+(pizza?"#ffdb79":"#b8e8ff")+'" stroke="'+(pizza?"#c86c2f":"#0795bc")+'" stroke-width="8"/>'+
          (pizza?toppings:'<path d="M52 79H120" stroke="#156398" stroke-dasharray="5 5" stroke-width="4"/>')+
          '<path d="M120 79H188" stroke="#184974" stroke-width="4"/><circle cx="120" cy="79" r="5" fill="#12284d"/><rect x="127" y="49" width="67" height="25" rx="9" fill="#ffffff"/><text x="160" y="68">'+(pizza?10:6)+' cm</text>');
      } else if (v.shape==="cube") {
        caption="Tìm thể tích khối màu";unit="cm³";bonus="5 × 5 × 5";
        var faces="";
        ["1 .39 0 1 42 38","1 -.39 0 1 120 68.42","1 .39 -1 .39 120 7.58"].forEach(function(transform,i){
          faces+='<g transform="matrix('+transform+')" stroke="#163350" stroke-width="3" fill="'+["#ff775b","#56bfde","#ffdb53"][i]+'">';
          for(var j=0;j<9;j++)faces+='<rect x="'+26*(j%3)+'" y="'+26*Math.floor(j/3)+'" width="26" height="26" rx="3"/>';
          faces+='</g>';
        });
        art=svg(faces+'<text x="47" y="145">5 cm</text>');
      } else return null;
      var pad=Array.from("1234567890").map(function(c){return '<button type="button" data-num-mx="'+c+'">'+c+'</button>';}).join("");
      return lab(caption,'<div class="mx-object">'+art+(bonus?'<button type="button" class="mx-hint">💡 Gợi ý</button>':'')+'</div>',
        '<div class="mx-entry"><output aria-live="polite">?</output> '+unit+'<button type="button" data-rub aria-label="Xóa số cuối">⌫</button></div><div class="mx-pad">'+pad+'</div>',
        function(root,check,finish){
          var code="", hint=root.querySelector(".mx-hint");
          if(hint)hint.onclick=function(){hint.textContent=bonus;};
          function sync(){
            root.querySelector(".mx-entry output").textContent=code||"?";
            check.disabled=unique?code.length!==4:!code;
            root.querySelectorAll("[data-num-mx]").forEach(function(b){
              b.disabled=unique&&(code.includes(b.dataset.numMx)||code.length===4);
            });
            root.querySelectorAll(".mx-tower b").forEach(function(b,i){b.textContent=code[i]||"?";});
          }
          root.querySelectorAll("[data-num-mx]").forEach(function(b){b.onclick=function(){
            if(code.length<5)code+=b.dataset.numMx;sync();
          };});
          root.querySelector("[data-rub]").onclick=function(){code=code.slice(0,-1);sync();};
          check.onclick=function(){finish(Number(code)===parseInt(answer.replace(/ /g,""),10));};
        });
    }

    function musicGame(q) {
      if (config.subjectId !== "nghe_thuat") return null;
      var text = q.prompt || "", mode, instruction, labels, targets, answer, model;
      var notes = ["Đô", "Rê", "Mi", "Pha", "Son", "La", "Si", "Đố"];
      var freq = [261.63,293.66,329.63,349.23,392,440,493.88,523.25];
      var staff = [], chosen = [], gap = 0;
      var motif = ["✿","◆","▲","❖"];

      if (/nhịp 3\/4/i.test(text) && q.type === "quiz_visual") {
        mode = "beat"; labels = ["Mạnh","Nhẹ","Nghỉ"];
        instruction = "Gõ một ô nhịp Valse rồi bấm Kết nhịp.";
        targets = [0,1,1]; answer = q.options[q.answer];
      } else if (/dấu lặng đen/i.test(text)) {
        mode = "beat"; labels = ["Gõ","Nghỉ"];
        instruction = "Gõ theo hàng nốt. Gặp dấu lặng, chọn Nghỉ.";
        targets = [0,1,0,0]; answer = q.options[q.answer];
      } else if (/hát dân ca kết hợp gõ/i.test(text)) {
        mode = "beat"; labels = ["Mạnh","Nhẹ","Nghỉ"];
        instruction = "Đệm đều từng tiếng theo mẫu mạnh – nhẹ.";
        targets = [0,1,0,1]; answer = q.options[q.answer];
      } else if (/trường độ/i.test(text) && q.pairs) {
        mode = "duration"; instruction = "Chạm số phách cho từng nốt, từ trái sang phải.";
        var cards = shuffleArray(q.pairs);
        labels = q.pairs.map(function(p){return p.right;});
        targets = cards.map(function(p){return labels.indexOf(p.right);});
        answer = q.pairs.map(function(p){return p.left + " · " + p.right;}).join(" / ");
      } else if (q.visual && q.visual.kind === "music_notes" || /nốt nhạc theo thứ tự cao độ/.test(text)) {
        mode = "keys"; labels = notes.slice(0,7);
        instruction = "Bấm phím đàn để chơi các nốt được đánh dấu.";
        answer = q.options ? q.options[q.answer] : q.answerOrder.join(" – ");
        if (/nốt thứ 4/i.test(text)) { staff=[0,1,2,3,4]; gap=3; targets=[3,4]; }
        else if (/thứ ba/i.test(text)) {staff=[0,1,2,3,4]; gap=2; targets=[2];}
        else if (/cao nhất/i.test(text)) {staff=[0,2,4,5,7]; labels.push("Đố"); targets=[7]; instruction="Chạm phím ứng với nốt cao nhất.";}
        else {
          targets = /7 nốt/.test(text) ? [0,1,2,3,4,5,6] : q.answerOrder ? [0,1,2,3,4] : [0,1,2];
          staff = targets.slice();
        }
        if (/Fa/.test(answer)) labels[3]="Fa";
        if (/Đồ/.test(answer)) labels[0]="Đồ";
      } else if (/đường diềm|họa tiết thổ cẩm/i.test(text)) {
        mode = "loom"; labels=["Hoa","Thoi","Tam giác","Gấm"];
        instruction = "Đóng dấu để hoàn thành dải họa tiết.";
        if (/thổ cẩm/.test(text)) { model=[2,1,3]; targets=[3,1,2]; instruction="Dệt nửa bên phải đối xứng với nửa bên trái."; }
        else if (/hài hòa/.test(text)) {model=[0,1,1,0];targets=[1,1,0];}
        else {model=[0,1,0];targets=[1,0,1];}
        answer=q.options[q.answer];
      } else if (/tranh tĩnh vật/i.test(text)) {
        mode="still"; labels=["Bóng đá","Bình hoa","Máy bay","Quả táo","Ấm trà"];
        motif=["⚽","🏺","✈️","🍎","🫖"];targets=[1,3,4];answer=q.options[q.answer];
        instruction="Chọn ba mẫu vật đặt yên trên bàn vẽ.";
      } else if (/phần mái nhà/i.test(text)) {
        mode="roof"; labels=["Tròn","Tam giác","Sao","Hình thang"];
        targets=[1,3]; answer=q.options[q.answer]; instruction="Lợp hai mái ngói bằng hai hình khác nhau.";
      } else if (/con đường chạy về phía chân trời/i.test(text)) {
        mode="depth"; labels=["Cây to","Cây nhỏ"];targets=[1,0];answer=q.options[q.answer];
        instruction="Đặt hai cây cùng loài, trước ở xa rồi đến gần.";
      } else return null;

      // Phát từng nốt ngắn sau thao tác chạm. Chế độ tắt âm vẫn chơi được.
      function tone(n, seconds, drum) {
        if (!window.DaoState.get().soundOn || !window.AudioContext || !n) return;
        try {
          var ctx = window.DaoGameEngine.atelierSound;
          if (!ctx || ctx.state === "closed") ctx = window.DaoGameEngine.atelierSound = new AudioContext();
          if (ctx.state === "suspended") ctx.resume().catch(function(){});
          var osc=ctx.createOscillator(), gain=ctx.createGain(), t=ctx.currentTime;
          osc.type=drum?"sine":"triangle";
          osc.frequency.setValueAtTime(n,t);
          if(drum) osc.frequency.exponentialRampToValueAtTime(64,t+.14);
          gain.gain.setValueAtTime(.001,t);
          gain.gain.exponentialRampToValueAtTime(.13,t+.012);
          gain.gain.exponentialRampToValueAtTime(.001,t+seconds);
          osc.connect(gain);gain.connect(ctx.destination);osc.start(t);osc.stop(t+seconds);
          osc.onended=function(){ gain.disconnect();osc.disconnect(); };
        } catch(e) { /* Có thể chơi bằng mắt khi thiết bị không phát âm thanh. */ }
      }
      function svg(w,h,inside) {
        return '<svg aria-hidden="true" viewBox="0 0 '+w+' '+h+'">'+inside+'</svg>';
      }
      function note(x,y,color,style) {
        return '<g transform="translate('+x+' '+y+')" stroke="'+color+'" stroke-width="2.6"><ellipse rx="7" ry="4.7" transform="rotate(-19)" fill="'+(style<2?"white":color)+'"/>'+
          (style===0 ? "" : '<path d="M6 -1V-29'+(style===3 ? 'q15 8 8 17' : '')+'" fill="none"/>')+'</g>';
      }
      function roof(i) {
        var forms=['<circle cx="34" cy="20" r="17"/>','<path d="M1 38L34 2L67 38Z"/>','<path d="M34 1L41 14L54 15L44 25L47 39L34 32L21 39L24 25L14 15L27 14Z"/>','<path d="M1 38L18 4H50L67 38Z"/>'];
        return svg(68,40,'<g fill="#f25b40" stroke="#c63426" stroke-linejoin="round" stroke-width="2">'+forms[i]+'</g>');
      }
      function stamp(i) {return '<span class="ar-stamp ar-s'+i+'">'+motif[i]+'</span>';}
      function stage() {
        if (mode==="keys") {
          var bars=[0,1,2,3,4].map(function(i){return '<path stroke="#6a8daa" stroke-width="1.4" d="M10 '+(14+i*12)+'H350"/>';}).join("");
          return svg(360,103,bars+staff.map(function(n,i){
            var x=18+(i+.5)*324/staff.length, y=74-n*6;
            var k=i-gap, focus=k>=0 && k<targets.length && !/cao nhất/i.test(text);
            var ink=focus?"#9744bb":"#154873";
            return (focus ? '<rect x="'+(x-18)+'" y="2" width="36" height="97" rx="10" fill="#8b5cf622"/>' : '')+
              (n===0?'<path d="M'+(x-13)+' 74h26" stroke="#154873" stroke-width="1.6"/>':'')+
              note(x,y,ink,2)+'<text font-size="14" font-weight="800" text-anchor="middle" x="'+x+'" y="96" fill="'+ink+'">'+
              (focus ? (chosen[k]!==undefined?labels[chosen[k]]:"?") : /cao nhất/i.test(text)?"":labels[n])+'</text>';
          }).join(""))+(/cao nhất/i.test(text)? '<b>'+ (chosen.length?labels[chosen[0]]:"?")+'</b>':"");
        }
        if (mode==="duration" || mode==="beat") {
          var count=mode==="duration"?cards.length:mode==="beat"&&targets.length===3?4:targets.length;
          return Array.from({length:count},function(_,i){
            var symbol=mode==="duration" ? svg(48,53,note(21,39,"#123e6b",["nốt tròn","nốt trắng","nốt đen","nốt móc đơn"].indexOf(cards[i].left.toLowerCase())))+
              '<small>'+esc(cards[i].left)+'</small>' : labels[0]==="Gõ" ? (targets[i]===0?svg(48,53,note(21,39,"#123e6b",2)):svg(48,53,'<path d="M17 5L31 21L22 29L30 37Q15 32 23 48Q9 32 22 34L15 27L23 17Z" fill="#123e6b"/>')) : '<span>'+(i+1)+'</span>';
            return '<div class="ar-measure">'+symbol+'<b>'+(chosen[i]===undefined?"·":esc(labels[chosen[i]]))+'</b></div>';
          }).join("");
        }
        if(mode==="loom")return model.map(stamp).join("")+targets.map(function(_,i){return chosen[i]===undefined?'<span class="ar-empty">?</span>':stamp(chosen[i]);}).join("");
        if(mode==="roof")return targets.map(function(_,i){return '<div class="ar-house">'+(chosen[i]===undefined?'<b>?</b>':roof(chosen[i]))+'<div>🪟 🚪</div></div>';}).join("");
        if(mode==="depth")return '<div class="ar-road"></div>'+targets.map(function(_,i){return '<span class="ar-tree tree-'+i+' size-'+chosen[i]+'">'+(chosen[i]===undefined?"?":"🌳")+'</span>';}).join("");
        return targets.map(function(_,i){return chosen[i]===undefined?'<span class="ar-empty">?</span>':stamp(chosen[i]);}).join("");
      }

      function control(label,i){
        var visual="";
        if(mode==="loom"||mode==="still") visual=stamp(i);
        if(mode==="roof") visual=roof(i);
        if(mode==="depth") visual='<span class="size-'+i+'">🌳</span>';
        if(mode==="beat") visual=label==="Nghỉ"?"🤫":svg(70,52,'<rect x="6" y="15" rx="10" width="58" height="33" fill="'+(i?"#2684bd":"#e64b5c")+'"/><path d="M9 24l9 16 9-16 9 16 9-16 9 16 8-16" fill="none" stroke="#ffd357" stroke-width="3"/><ellipse cx="35" cy="15" rx="30" ry="11" fill="#fff3cd" stroke="#ca832c" stroke-width="4"/>');
        return '<button type="button" data-atelier="'+i+'">'+visual+esc(label)+'</button>';
      }
      var flexible = mode==="beat" && targets.length===3;
      var limit=flexible?4:targets.length;
      return {
        html:'<section class="atelier ar-'+mode+'"><strong>'+esc(instruction)+'</strong><div class="ar-preview">'+stage()+'</div><div class="ar-pads">'+labels.map(control).join("")+'</div>'+
          '<div class="ar-actions"><button type="button" class="btn btn-soft" data-ar-undo disabled>↶ Gỡ</button><button type="button" class="btn btn-primary" data-ar-check disabled>'+(mode==="beat"?"Kết nhịp":mode==="keys"?"Kiểm tra nốt":"Hoàn thành")+'</button></div></section>',
        bind:function(root,done){
          var board=root.querySelector(".atelier");
          var undo=board.querySelector("[data-ar-undo]"), check=board.querySelector("[data-ar-check]");
          var buttons=board.querySelectorAll("[data-atelier]");
          function draw(){
            board.querySelector(".ar-preview").innerHTML=stage();
            undo.disabled=!chosen.length;
            check.disabled=flexible?!chosen.length:chosen.length!==limit;
            buttons.forEach(function(b,i){
              b.disabled=chosen.length>=limit || (["still","depth","roof","duration"].includes(mode) && chosen.includes(i));
            });
          }
          buttons.forEach(function(btn,i){
            btn.onclick=function(){
              if(mode==="keys") tone(freq[i],.56,false);
              if(mode==="duration") tone(392,labels[i].includes("/") ? .2 : parseInt(labels[i],10)*.4,false);
              if(mode==="beat"&&labels[i]!=="Nghỉ") tone(i?190:325,.25,true);
              chosen.push(i);draw();
            };
          });
          undo.onclick=function(){chosen.pop();draw();};
          check.onclick=function(){
            var played=chosen.slice();
            if(mode==="still"||mode==="roof") played.sort();
            done(played.join()===targets.join(),answer);
          };
        }
      };
    }




    // Góc giao thông: lắp đèn, điều khiển nhân vật, dựng và phân loại biển.
    function roadGame(q) {
      var text = q.prompt || "";
      var signal = /đèn.*người đi bộ|người đi bộ.*đèn/.test(text);
      var stop = /^Khi đèn giao thông chuyển màu đỏ/.test(text);
      var sort = /^Phân loại nhóm biển báo/.test(text);
      var blue = /^Biển báo hình tròn nền xanh lam/.test(text);
      var feelings = /Đèn giao thông cảm xúc/.test(text);
      if (!(signal || stop || sort || blue || feelings)) return null;

      function sign(name) {
        var body;
        var walker = '<circle cx="52" cy="24" r="7"/><path d="M51 37L47 54 33 78M47 54L59 63 66 80M29 50L41 38 51 35 60 45 71 48" stroke="currentColor" stroke-width="8" fill="none" stroke-linecap="round"/>';
        if (name === "blue") {
          body = '<circle cx="50" cy="50" r="46" fill="#135dd6" stroke="white" stroke-width="3"/><g color="white" fill="white">'+walker+'</g>';
        } else if (/ngược/.test(name)) {
          body = '<circle cx="50" cy="50" r="45" fill="#e72832"/><path fill="white" d="M19 41H81V59H19Z"/>';
        } else if (/rẽ trái/.test(name)) {
          body = '<circle cx="50" cy="50" r="41" stroke="#e32331" stroke-width="10" fill="white"/><path d="M68 74H57V46H41V56L21 40 41 24V35H68Z"/><path d="M20 20L80 80" stroke="#e32331" stroke-width="9"/>';
        } else {
          body = '<path fill="#ffdb22" stroke="#e32331" stroke-width="8" stroke-linejoin="round" d="M50 9L96 89H4Z"/>';
          body += /trẻ/.test(name) ? '<g color="#111" fill="#111"><g transform="translate(7 23) scale(.69)">'+walker+'</g><g transform="translate(37 35) scale(.52)">'+walker+'</g></g>' : '<path d="M45 35H55V51H71V61H55V78H45V61H29V51H45Z"/>';
        }
        return '<svg class="rp-sign" viewBox="0 0 100 100" aria-hidden="true">'+body+'</svg>';
      }
      function lamp(label) {
        var color = /đỏ/i.test(label) ? "red" : /xanh/i.test(label) ? "green" : /vàng/i.test(label) ? "gold" : "off";
        return '<span aria-hidden="true" class="rp-lamp rp-'+color+'"></span>';
      }
      function play(html,bind){
        return {html:'<section class="rp-game">'+html+'</section>',bind:bind};
      }
      function button(i,inner){
        return '<button type="button" data-rp="'+i+'">'+inner+'</button>';
      }
      if (sort) {
        var pile=shuffleArray(q.items);
        var mounts=q.baskets.map(function(b,i){return button(i,(i?"🔺 ":"🔴 ")+esc(b.label));}).join("");
        return play('<div class="rp-tray" aria-live="polite"></div><div class="rp-targets">'+mounts+'</div><div class="rp-status" role="status"></div>',function(root,done){
          var tray=root.querySelector(".rp-tray"), status=root.querySelector(".rp-status");
          var index=0, clean=true;
          function draw(){
            var item=pile[index];
            tray.innerHTML=sign(item.text)+'<div><small>Gắn biển vào đúng nhóm · '+(index+1)+'/'+pile.length+'</small><br>'+esc(item.text)+'</div>';
          }
          root.querySelectorAll("[data-rp]").forEach(function(btn){
            btn.onclick=function(){
              if(q.baskets[Number(btn.dataset.rp)].id!==pile[index].bucket){
                clean=false;status.textContent="Quan sát lại hình dáng và màu viền nhé!";return;
              }
              if(++index===pile.length){done(clean,q.explain);return;}
              status.textContent="✓ Đã gắn đúng biển!";draw();
            };
          });
          draw();
        });
      }
      if(feelings) {
        return play('<h3>Lắp đèn theo thứ tự em sẽ làm</h3><div class="rp-lights"></div><div class="rp-tokens">'+shuffleArray(q.tokens).map(function(t,i){return button(i,lamp(t)+'<span>'+esc(t)+'</span>');}).join("")+'</div><div class="wb-actions"><button type="button" class="btn btn-soft rp-clear">↶ Xếp lại</button><button type="button" class="btn btn-primary rp-go" disabled>Thử đèn</button></div>',function(root,done){
          var sequence=[], lights=root.querySelector(".rp-lights"), submit=root.querySelector(".rp-go");
          var buttons=root.querySelectorAll("[data-rp]");
          function update(){
            lights.innerHTML=[0,1,2].map(function(i){return lamp(sequence[i]||"");}).join("");
            submit.disabled=sequence.length!==3;
          }
          buttons.forEach(function(btn){btn.onclick=function(){sequence.push(btn.textContent);btn.disabled=true;update();};});
          root.querySelector(".rp-clear").onclick=function(){sequence=[];buttons.forEach(function(b){b.disabled=false;});update();};
          submit.onclick=function(){done(sequence.every(function(t,i){return t===q.answerOrder[i];}),q.answerOrder.join(" → "));};
          update();
        });
      }
      var stage = blue ? '<div class="rp-tray"><div class="rp-mast">'+sign("blue")+'</div><div>Chọn đúng nhãn rồi gắn lên biển.</div></div>' :
        '<div class="rp-cross" aria-hidden="true"><div class="rp-sun">☀️</div><span class="rp-town">🌳 🏫 🌲 🏠</span><div class="rp-lane"><b></b></div><div class="rp-child">🧒</div><div class="rp-post">'+lamp(stop?"đỏ":"")+'</div></div>';
      var options=shuffleArray(q.options.map(function(_,i){return i;}));
      return play(stage+'<div class="rp-caption" aria-live="polite">'+(signal?"Chạm màu để bật thử đèn":stop?"Chọn hành động cho bạn nhỏ":"Tên nhóm biển")+'</div>'+
        '<div class="rp-controls '+(signal?"rp-bulbs":"")+'">'+options.map(function(i){return button(i,(signal?lamp(q.options[i]):"")+esc(q.options[i]));}).join("")+'</div>'+
        '<div class="wb-actions"><button type="button" class="btn btn-primary rp-go" disabled>'+(blue?"Gắn nhãn":stop?"Thực hiện":"Kiểm tra đèn")+'</button></div>',function(root,done){
          var selected=null,submit=root.querySelector(".rp-go"),buttons=root.querySelectorAll("[data-rp]");
          buttons.forEach(function(btn){
            btn.onclick=function(){
              selected=Number(btn.dataset.rp);
              buttons.forEach(function(b){b.setAttribute("aria-pressed",String(b===btn));});
              root.querySelector(".rp-caption").textContent=q.options[selected];
              if(signal)root.querySelector(".rp-post").innerHTML=lamp(q.options[selected]);
              submit.disabled=false;
            };
          });
          submit.onclick=function(){done(selected===q.answer,q.options[q.answer]);};
        });
    }


    function decorateCards(q,root) {
      if(!root || !root.querySelector(".sort-pool,.bridge-game"))return;
      var art=decorateCards.art || (decorateCards.art={
        "lá": "🍃",
        "cò": "🐦",
        "cá": "🐟",
        "bà": "👵",
        "...ẻ vở (kẻ / kẻ)": "📓",
        "...à trống (gà / ghà)": "🐓",
        "...ế gỗ (ghế / gế)": "🪑",
        "...ô đồng (ngô / nghô)": "🌽",
        "bàn": "🪑",
        "hoa": "🌼",
        "vườn": "🌳",
        "Gấu bông, sách truyện": "🧸📖",
        "Dao sắc, kéo nhọn": "✂️",
        "Bàn chải đánh răng": "🪥",
        "Ổ cắm điện, bật lửa": "🔌",
        "Quét nhà sạch sẽ": "🧹",
        "Xếp gọn đồ chơi": "🧸",
        "Lấy nước mời ông bà": "🥛",
        "Chơi ngoan với em nhỏ": "🧒",
        "Thư viện": "📚",
        "Phòng y tế": "🏥",
        "Sân trường": "🏫",
        "Lớp học": "🧑‍🏫",
        "Rễ cây": "🌱",
        "Thân cây": "🌳",
        "Lá cây": "🍃",
        "Hoa và quả": "🌸🍎",
        "Chó, mèo": "🐶🐱",
        "Hổ, voi": "🐯🐘",
        "Gà, vịt": "🐓🦆",
        "Khỉ, hươu cao cổ": "🐒🦒",
        "Mắt (Thị giác)": "👁️",
        "Tai (Thính giác)": "👂",
        "Mũi (Khứu giác)": "👃",
        "Lưỡi (Vị giác)": "👅",
        "Tự mặc quần áo, buộc dây giày": "👕",
        "Nấu ăn bằng bếp ga đang bật": "🔥",
        "Gấp chăn gối sau khi ngủ dậy": "🛏️",
        "Cắm phích điện quạt máy": "🔌",
        "Khi nhận đồ giúp đỡ": "🎁",
        "Khi lỡ làm đau bạn": "🩹",
        "Khi muốn mượn bút": "✏️",
        "Khi gặp người lớn": "🙋",
        "Nhận lỗi khi lỡ làm vỡ chậu cây": "🪴",
        "Nói dối mẹ để được xem tivi lâu hơn": "📺",
        "Tự làm bài tập không nhìn bài bạn": "📖",
        "Giấu điểm kém đi không báo bố mẹ": "📝",
        "Đèn đỏ bật sáng": "🔴",
        "Ngồi trên xe máy": "🛵",
        "Người lạ cho kẹo rủ đi": "🍬",
        "Chơi gần ao hồ sâu": "🌊",
        "Nghiêm!": "🧍",
        "Nghỉ!": "🧍‍♂️",
        "Bên phải quay!": "↪️",
        "Xếp hàng dọc!": "🧍🧍",
        "Ngồi học lưng thẳng, mắt cách vở 25-30 cm": "📖",
        "Nằm bò dài ra mặt bàn để viết": "✍️",
        "Đeo cặp sách đều bằng hai quai trên vai": "🎒",
        "Cúi gằm mặt sát vào trang sách": "📄",
        "Động tác vươn thở": "🫁",
        "Động tác tay": "💪",
        "Động tác chân": "🦵",
        "Động tác điều hòa": "🧘",
        "Giày thể thao buộc dây gọn": "👟",
        "Dép lê trơn hoặc guốc cao": "🩴",
        "Quần áo thể thao thấm mồ hôi": "👕",
        "Váy dài vướng víu hoặc áo quá chật": "👗",
        "Rau xanh, hoa quả tươi, sữa": "🥬🍎",
        "Nước ngọt có ga, kẹo dẻo": "🥤🍬",
        "Cá, trứng, thịt nạc": "🐟🥚",
        "Đồ chiên rán nhiều dầu mỡ": "🍟",
        "Thích vẽ tranh": "🎨",
        "Thích hát múa": "🎤",
        "Thích đá bóng": "⚽",
        "Thích trồng cây": "🌿",
        "Sách giáo khoa, vở ô li theo thời khóa biểu": "📚",
        "Xe ô tô đồ chơi, robot lắp ghép": "🚗🤖",
        "Hộp bút chì, tẩy, thước kẻ": "✏️📏",
        "Gối ôm, truyện tranh giải trí": "🛏️📗",
        "Chai nhựa, vỏ lon sạch": "🧴🥫",
        "Vỏ chuối, lá cây rụng": "🍌🍂",
        "Giấy báo cũ, bìa các-tông": "📰📦",
        "Cơm thừa, vỏ cam": "🍚🍊",
        "Tắt đèn khi ra khỏi phòng": "💡",
        "Vặn chặt vòi nước sau khi rửa": "🚰",
        "Viết hết mặt giấy không xé bừa": "📄",
        "Dùng bình nước cá nhân": "🥤",
        "Mom (Mẹ)": "👩",
        "Pencil (Bút chì)": "✏️",
        "Dad (Bố)": "👨",
        "Eraser (Cục tẩy)": "🧽",
        "quyển sách, chú sóc": "📖🐿️",
        "chạy nhảy, đọc bài": "🏃📖",
        "bàn học, bông hoa": "🪑🌸",
        "tưới cây, viết chữ": "🌱✍️",
        "Bầu trời mùa thu": "🌤️",
        "Quả chanh tươi": "🍋",
        "Chú thỏ bông": "🐇",
        "Cây phượng già": "🌳",
        "yêu quý, chăm sóc": "💗",
        "compa, thước kẻ": "📐",
        "hiếu thảo, kính trọng": "🤗",
        "bút mực, phấn bảng": "🖋️",
        "Dấu chấm (.)": ".",
        "Dấu chấm hỏi (?)": "?",
        "Dấu phẩy (,)": ",",
        "Dấu chấm than (!)": "!",
        "Gia đình 2 thế hệ": "👪",
        "Gia đình 3 thế hệ": "👵👪",
        "Ngày Tết sum vầy": "🧧",
        "Chia sẻ việc nhà": "🧹",
        "Sữa tươi còn hạn sử dụng": "🥛",
        "Nước tẩy rửa đựng trong chai nước ngọt": "🧴",
        "Rau quả rửa sạch nấu chín": "🥕",
        "Thuốc tây không rõ nguồn gốc, thức ăn ôi thiu": "💊",
        "Bác sĩ": "🩺",
        "Chú công nhân vệ sinh": "🧹",
        "Kỹ sư xây dựng": "👷",
        "Bác nông dân": "👩‍🌾",
        "Xe buýt, xe đạp": "🚌🚲",
        "Tàu thủy, thuyền buồm": "🚢⛵",
        "Xe máy, ô tô tải": "🛵🚚",
        "Ca nô, phà qua sông": "🚤",
        "Cây phượng, con hươu": "🌳🦌",
        "Cá chép, cây hoa súng": "🐟🪷",
        "Cây thông, chim sẻ": "🌲🐦",
        "Bạch tuộc, rùa biển": "🐙🐢",
        "Cá vàng": "🐠",
        "Chim đại bàng": "🦅",
        "Thỏ rừng": "🐇",
        "Rắn lục": "🐍",
        "Cơ quan vận động (xương, cơ)": "🦴",
        "Cơ quan hô hấp (mũi, phổi)": "🫁",
        "Cơ quan tiêu hóa (dạ dày, ruột)": "🍽️",
        "Tim": "🫀",
        "Lập thời gian biểu mỗi ngày": "📆",
        "La cà chơi game quên giờ ăn cơm": "🎮",
        "Chuẩn bị sẵn đồ trước khi đi học": "🎒",
        "Ngồi ngẩn ngơ kéo dài việc nhỏ hàng tiếng": "🕒",
        "Đỡ bạn khi bạn bị ngã": "🫱",
        "Chúc mừng bạn đạt điểm cao": "🎉",
        "Lắng nghe khi bạn tâm sự": "👂",
        "Giảng lại bài cho bạn chưa hiểu": "📖",
        "Bọc bìa sách giáo khoa cẩn thận": "📘",
        "Vẽ bậy, xé trang giấy vở làm máy bay": "✈️",
        "Đóng nhẹ cửa tủ, tắt tivi bằng điều khiển": "📺",
        "Nhảy dẫm lên bàn ghế lớp học": "🪑",
        "Khi vui mừng": "😄",
        "Khi buồn bã": "😢",
        "Khi lo lắng": "😟",
        "Khi tức giận": "😡",
        "Đằng sau quay!": "🔄",
        "Nhìn phải, thẳng!": "➡️",
        "Thôi!": "🧍",
        "Đi đều, bước!": "🚶",
        "Tập thể dục buổi sáng 15 phút": "🏃",
        "Ngồi lì xem điện thoại suốt 3 tiếng": "📱",
        "Chơi đá cầu, nhảy dây cùng bạn": "🏸",
        "Bỏ bữa sáng trước giờ thể dục": "🥣",
        "Ném bóng bằng một tay": "🥎",
        "Chuyền bóng hai tay": "🏐",
        "Bắt bóng": "🤲",
        "Bật xa": "🏃",
        "Kiểm tra không có ai đứng sau đích trước khi ném": "🎯",
        "Ném bóng thật mạnh vào đầu hoặc lưng bạn": "🏐",
        "Dùng bóng nhựa mềm vừa tay": "🏀",
        "Ném đá sỏi thay cho bóng tập": "🪨",
        "Báo ngay cho thầy cô và vào phòng y tế rửa vết thương": "🩹",
        "Bôi đất cát lên vết xước cho cầm máu": "🪨",
        "Ngồi nghỉ ngơi chỗ râm mát": "🌳",
        "Tiếp tục chạy nhảy mạnh khi chân đang đau": "🏃",
        "Viết chữ đẹp, sạch sẽ": "✍️",
        "Khéo tay cắt dán": "✂️",
        "Giọng đọc to, truyền cảm": "🎤",
        "Chăm chỉ tưới cây": "🪴",
        "Nhận phần việc vừa sức và hoàn thành đúng hẹn": "📋",
        "Chỉ ngồi chơi đẩy hết việc cho bạn": "🎮",
        "Khen ngợi ý tưởng hay của bạn": "💡",
        "Ngắt lời khi bạn đang trình bày": "💬",
        "Làng gốm Bát Tràng": "🏺",
        "Làng lụa Vạn Phúc": "🧵",
        "Làng tranh Đông Hồ": "🖼️",
        "Vùng đồng bằng sông Cửu Long": "🌾",
        "Học bơi có thầy cô hướng dẫn, đọc sách": "🏊",
        "Tự ý rủ bạn ra sông hồ sâu tắm không có người lớn": "🌊",
        "Tham gia trại hè kỹ năng, về thăm ông bà": "⛺",
        "Chơi thả diều gần đường dây điện cao thế": "🪁",
        "Bread (Bánh mì)": "🥖",
        "Milk (Sữa tươi)": "🥛",
        "Banana (Quả chuối)": "🍌",
        "Water (Nước lọc)": "💧",
        "Sunny (Trời nắng)": "☀️",
        "Rainy (Trời mưa)": "🌧️",
        "Cold (Trời lạnh)": "🥶",
        "Windy (Trời nhiều gió)": "🌬️",
        "tưới cây": "🌱",
        "đọc sách": "📖",
        "rực rỡ": "✨",
        "dịu dàng": "🌷",
        "Tiếng suối chảy": "🏞️",
        "Những giọt sương mai": "💧",
        "Thân cây bàng cổ thụ": "🌳",
        "Hôm nay lớp em đi tham quan bảo tàng.": "🏛️",
        "Cậu đã làm xong bài tập chưa?": "📖",
        "Ôi, bông hoa hướng dương đẹp quá!": "🌻",
        "Hãy giữ trật tự trong thư viện nhé!": "📚",
        "Chà, cầu vồng sau mưa rực rỡ thật!": "🌈",
        "Trời ơi, chú mèo con đáng yêu quá!": "🐈",
        "Em nhớ tắt đèn khi ra khỏi phòng nhé!": "💡",
        "Các bạn hãy xếp hàng ngay ngắn!": "🧍",
        "mother": "👩",
        "cousin": "👦",
        "teacher": "🧑‍🏫",
        "doctor": "🩺",
        "Chú (em trai của bố)": "👨",
        "Cô (em gái của bố)": "👩",
        "Cậu (em trai của mẹ)": "👨",
        "Dì (em gái của mẹ)": "👩",
        "Trồng lúa, nuôi cá tra": "🌾🐟",
        "Sản xuất ô tô, dệt vải": "🚘🧵",
        "Bán hàng siêu thị, khám bệnh": "🛒🏥",
        "Mua đồ dùng học tập thật sự cần thiết": "🎒",
        "Bỏ ống tiết kiệm tiền mừng tuổi": "🐷",
        "Mua đồ chơi đắt tiền dù ở nhà đã có": "🧸",
        "Ăn quà vặt hết toàn bộ tiền tiêu vặt": "🍭",
        "Cơ quan tiêu hóa": "🍴",
        "Cơ quan tuần hoàn": "🫀",
        "Cơ quan thần kinh": "🧠",
        "Màn hình": "🖥️",
        "Thân máy": "🖥️",
        "Bàn phím": "⌨️",
        "Chuột máy tính": "🖱️",
        "Tiếng trống trường báo giờ ra chơi": "🥁",
        "Tiếng còi xe cứu hỏa": "🚒",
        "Đèn tín hiệu giao thông màu đỏ": "🔴",
        "Biển báo cấm đi ngược chiều": "⛔",
        "Đèn học để bàn": "💡",
        "Quạt điện": "🌀",
        "Ánh nắng mặt trời": "☀️",
        "Dòng suối tự nhiên": "🏞️",
        "Tìm hiểu lịch sử và danh lam thắng cảnh Việt Nam": "🏛️",
        "Giữ gìn vệ sinh môi trường nơi mình sống": "🧹",
        "Xả rác xuống sông, hồ quê hương": "🗑️",
        "Chê bai trang phục truyền thống dân tộc": "👘",
        "Tự hào điểm mạnh nhưng không kiêu ngạo": "🌟",
        "Lập kế hoạch sửa dần thói quen hay quên": "📋",
        "Tự ti nghĩ mình chẳng làm được gì": "💭",
        "Chê cười điểm yếu của bạn khác": "💬",
        "Bệnh viện": "🏥",
        "Rạp chiếu phim": "🎬",
        "Điểm chờ xe buýt": "🚏",
        "Công viên": "🌳",
        "Đứng thẳng hai vai cân bằng khi đi bộ": "🚶",
        "Giữ mắt nhìn về phía trước khi chạy": "🏃",
        "Cúi gằm mặt và gù lưng khi chạy": "🏃",
        "Tiếp đất bằng gót chân cứng đờ khi nhảy dây": "👟",
        "Nhảy dây": "🪢",
        "Đá cầu": "🦵",
        "Chạy bền cự ly ngắn": "🏃",
        "Đi bộ thả lỏng và lau khô mồ hôi bằng khăn sạch": "🚶",
        "Uống từng ngụm nhỏ nước lọc hoặc nước ấm": "💧",
        "Uống ngay cốc nước đá lạnh thật đầy": "🧊",
        "Ngồi ngay trước quạt mạnh hoặc đi tắm nước lạnh liền": "🚿",
        "Tự soạn sách vở theo thời khóa biểu buổi tối": "📚",
        "Gấp chăn màn gọn gàng sau khi thức dậy": "🛏️",
        "Sáng sát giờ đi học mới nhờ mẹ tìm cặp giúp": "🎒",
        "Để đồ chơi vương vãi khắp mặt bàn học": "🧸",
        "Vỏ lon nước, chai nhựa sạch": "🥫🧴",
        "Giấy báo cũ, bìa carton": "📰📦",
        "Vỏ hoa quả, cuống rau thừa": "🍊🥬",
        "Lá cây khô rụng ở sân": "🍂",
        "Nhặt rau, dọn bát đũa": "🥬",
        "Chơi và đọc truyện cho em nhỏ": "📖",
        "Rót nước mời ông bà khi mệt": "🥤",
        "dòng sông": "🏞️",
        "cuộn chảy": "🌊",
        "mênh mông": "🌅",
        "ngọn núi": "⛰️",
        "nhà thơ": "🖋️",
        "Hà Nội": "🏙️",
        "Dấu gạch ngang (-)": "—",
        "Dấu ngoặc kép (\"...\")": "“”",
        "Dấu hai chấm (:)": ":",
        "Viet Nam": "🗺️",
        "Japan": "🗾",
        "England": "🗺️",
        "Australia": "🗺️",
        "Monday": "📅",
        "Wednesday": "📅",
        "Science": "🧪",
        "Vietnamese": "📖",
        "nước cam": "🍊",
        "bánh mì": "🥖",
        "thịt gà": "🍗",
        "sữa": "🥛",
        "Thể lỏng": "💧",
        "Thể rắn": "🧊",
        "Thể khí": "💨",
        "Mặt Trời": "☀️",
        "Ngọn nến đang cháy": "🕯️",
        "Mặt Trăng": "🌙",
        "Quyển sách trên bàn": "📖",
        "Nhôm (làm đáy nồi)": "🍳",
        "Đồng, thép": "🔩",
        "Nhựa cứng (làm quai nồi)": "🍳",
        "Gỗ khô, len bông": "🪵🧶",
        "Chất bột đường": "🍚",
        "Chất đạm": "🍳",
        "Chất béo": "🥑",
        "Vi-ta-min và chất khoáng": "🥦",
        "Ruộng bậc thang Sapa": "🌾",
        "Thủ đô Hà Nội & Văn Miếu": "🏛️",
        "Cồng chiêng & Lễ hội Lồng Tồng": "🥁",
        "Cố đô Huế & Phố cổ Hội An": "🏯",
        "Nhà Rông & Buôn Ma Thuột": "🛖",
        "Chợ nổi Cái Răng (Cần Thơ)": "🛶",
        "Bến Nhà Rồng (TP. Hồ Chí Minh)": "⚓",
        "Bàn phím và chuột": "⌨️🖱️",
        "Loa và máy in": "🔊🖨️",
        "Phần mềm soạn thảo văn bản": "📝",
        "Trình duyệt web": "🌐",
        "Ctrl + B": "B",
        "Ctrl + I": "I",
        "Ctrl + U": "U",
        "Ctrl + S": "💾",
        "Chuyển động (Motion)": "🏃",
        "Hiển thị (Looks)": "💬",
        "Sự kiện (Events)": "🚩",
        "Điều khiển (Control)": "🔁",
        "Hỏi mượn trước khi dùng bút của bạn": "🖊️",
        "Nhặt được đồ đánh rơi trả lại người mất": "🎒",
        "Tự ý lục cặp sách của bạn khi bạn vắng mặt": "🎒",
        "Làm hỏng đồ mượn rồi giấu đi không trả": "🧸",
        "Được học tập, vui chơi và chăm sóc sức khỏe": "📖",
        "Được bảo vệ khỏi bạo lực và xâm hại": "🛡️",
        "Kính trọng ông bà, cha mẹ, thầy cô": "👪",
        "Chăm chỉ học tập và rèn luyện thân thể": "🏃",
        "Xuất phát": "🚦",
        "Chạy lao và chạy giữa quãng": "🏃",
        "Về đích": "🏁",
        "Chạy tốc độ 30m – 60m": "🏃",
        "Bật cóc, bật nhảy qua vạch": "🐸",
        "Đi trên vạch kẻ thẳng giữ thăng bằng": "🚶",
        "Tung và bắt bóng bằng hai tay xoay người": "🏐",
        "Vận động thể thao ít nhất 60 phút mỗi ngày": "🏃",
        "Ngủ đủ giấc và ăn sáng đầy đủ trước khi đi học": "🛌",
        "Ngồi xem điện thoại 5 tiếng liền không đứng dậy": "📱",
        "Vừa ăn no xong đã chạy nhảy mạnh ngay lập tức": "🏃",
        "Tâm sự với bố mẹ, thầy cô hoặc bạn thân": "💬",
        "Vẽ tranh, nghe nhạc nhẹ hoặc chạy bộ": "🎨",
        "Nhốt mình trong phòng bỏ ăn cả ngày": "🚪",
        "Cáu gắt vô cớ với mọi người xung quanh": "💬",
        "Nuôi heo đất 'Vì bạn nghèo'": "🐷",
        "Làm sạch công viên khu phố": "🌳",
        "Thăm hỏi gia đình thương binh, liệt sĩ": "💐",
        "Vở viết và bút mực khi sắp hết": "🖋️",
        "Áo ấm mùa đông khi trời trở rét": "🧥",
        "Mô hình đồ chơi siêu nhân phiên bản mới": "🦸",
        "Trà sữa và bánh kẹo đắt tiền mỗi ngày": "🧋🍬",
        "Xanh biếc": "🟦",
        "Tổ quốc": "🇻🇳",
        "Chân bàn": "🪑",
        "Chân bé chạy": "🏃",
        "Mặt trời tỏa nắng ấm áp.": "☀️",
        "Gió thổi mạnh và mây đen kéo về.": "🌬️",
        "Em đọc sách ở thư viện.": "📚",
        "Hễ trống trường vang lên thì học sinh vào lớp.": "🥁",
        "Chú dế mèn gảy đàn dưới trăng.": "🦗",
        "Nghe đi, nghe mãi, nghe say sưa.": "👂",
        "Dòng sông như dải lụa đào.": "🏞️",
        "Lan học giỏi. Bạn ấy rất khiêm tốn.": "🧒",
        "Pilot": "🧑‍✈️",
        "Architect": "📐",
        "Firefighter": "🧑‍🚒",
        "Scientist": "🧑‍🔬",
        "Turn left": "⬅️",
        "Turn right": "➡️",
        "Go straight ahead": "⬆️",
        "Opposite the park": "🌳",
        "Nước đá tan thành nước lỏng": "🧊",
        "Đốt cháy tờ giấy thành tro và khói": "🔥",
        "Hòa tan muối vào nước": "🧂",
        "Đinh sắt để lâu ngoài trời bị gỉ sét": "🔩",
        "Chất rắn có hình dạng xác định": "🧱",
        "Chất lỏng chảy lan, theo hình vật chứa": "💧",
        "Chất khí lan tỏa mọi phía, nén được": "🎈",
        "Dung dịch đồng nhất": "🥛",
        "Năng lượng Mặt Trời": "☀️",
        "Than đá": "🪨",
        "Năng lượng gió": "🌬️",
        "Dầu mỏ": "🛢️",
        "Đồng, nhôm": "🔩",
        "Nhựa bọc dây điện": "🔌",
        "Cao su khô, thủy tinh": "🥛",
        "Sắt, thép": "🔩",
        "Chim bồ câu, rùa biển": "🕊️🐢",
        "Bò sữa, cá heo": "🐄🐬",
        "Ếch đồng, bướm": "🐸🦋",
        "Mèo con, hổ": "🐱🐅",
        "Khói bụi từ xe cộ": "🚗",
        "Rác thải nhựa khó phân hủy": "🧴",
        "Nước thải sinh hoạt bừa bãi": "💧",
        "Chặt phá rừng đầu nguồn": "🪵",
        "Phần đất liền nước ta": "🗺️",
        "Địa hình phần đất liền": "⛰️",
        "Đồng bằng lớn nhất phía Nam": "🌾",
        "Khí hậu đặc trưng": "🌧️",
        "Đỉnh Phan-xi-păng": "🏔️",
        "Đồng bằng sông Cửu Long": "🌾",
        "Cố đô Huế": "🏯",
        "Đảo Phú Quốc": "🏝️",
        "Châu Nam Cực": "🧊",
        "Châu Phi": "🏜️",
        "Thái Bình Dương": "🌊",
        "Châu Âu": "🌍",
        "Châu Mỹ": "🌎",
        "Ấn Độ Dương": "🌐",
        "Châu Đại Dương": "🌏",
        "Đại Tây Dương": "🌐",
        "Trang web chính thức của trường học, thư viện": "🏫",
        "Tin giật gân không rõ tác giả, hứa tặng quà miễn phí": "🎁",
        "Từ điển bách khoa học đường uy tín": "📚",
        "Đường link lạ yêu cầu nhập mật khẩu nhận thưởng": "🔗",
        "Tạo thư mục lưu bài trình chiếu": "📂",
        "Lắp mô hình xe chạy bằng pin": "🚗",
        "Chèn hình ảnh vào văn bản": "🖼️",
        "Kiểm tra an toàn khi dùng bếp điện": "🍳",
        "Thăm hỏi, giúp đỡ gia đình thương binh liệt sĩ": "💐",
        "Nô đùa, xả rác tại khu di tích lịch sử": "🏛️",
        "Chăm sóc nghĩa trang liệt sĩ cùng nhà trường": "🧹",
        "Thờ ơ khi nghe kể về truyền thống quê hương": "📖",
        "Gặp bài toán khó chưa giải được": "🧮",
        "Gia đình bận rộn việc nhà": "🏠",
        "Chưa đạt giải trong cuộc thi vẽ": "🎨",
        "Nói lắp khi thuyết trình": "🎤",
        "Mua sách vở cần thiết và bỏ ống heo tiết kiệm": "🐷",
        "Mua thật nhiều đồ chơi trùng lặp rồi bỏ xó": "🧸",
        "Góp quỹ ủng hộ bạn vùng khó khăn": "🤝",
        "Mua quà vặt không rõ nguồn gốc mỗi ngày": "🍬",
        "Trung thực": "📝",
        "Nhân ái": "💞",
        "Trách nhiệm": "🧹",
        "Chăm chỉ": "📖",
        "Bên phải... Quay!": "↪️",
        "Bên trái... Quay!": "↩️",
        "Đằng sau... Quay!": "🔄",
        "Giải tán!": "🚶",
        "Chạy cự li ngắn 30m tốc độ cao": "🏃",
        "Chạy bền nhịp nhàng kết hợp hít thở đều": "👟",
        "Nhảy dây bật nhanh liên tiếp": "🪢",
        "Các bài tập kéo giãn cơ thể nhẹ nhàng": "🧘",
        "Cầu lông": "🏸",
        "Bóng đá": "⚽",
        "Bóng rổ": "🏀",
        "Bơi lội": "🏊",
        "Bắt tay chúc mừng đội thắng": "🤝",
        "Cố tình đẩy ngã đối thủ khi trọng tài không thấy": "🏃",
        "Động viên bạn khi bạn chuyền hỏng": "⚽",
        "Cãi cọ, đổ lỗi cho đồng đội": "💬",
        "Thích vẽ tranh và phối màu": "🎨",
        "Nói năng lưu loát, tự tin": "🎙️",
        "Thích lắp ghép và viết kịch bản game": "🤖",
        "Yêu cây xanh và chăm sóc động vật": "🐾",
        "Lập thời gian biểu học và nghỉ ngơi rõ ràng": "📅",
        "Để dồn bài tập cuối tuần mới làm một lượt": "📚",
        "Tự soạn sách vở từ tối hôm trước": "🎒",
        "Vừa học vừa xem ti vi hoặc chơi game": "📺",
        "Cô chú công nhân vệ sinh": "🧹",
        "Bác sĩ và y tá": "🩺",
        "Kỹ sư nông nghiệp": "🌾",
        "Lập trình viên": "💻",
        "Chăm sóc bồn hoa trước ngõ cùng hàng xóm": "🌸",
        "Vẽ bậy lên tường nhà văn hóa": "🖌️",
        "Giữ trật tự không mở nhạc quá to vào giờ nghỉ trưa": "🎵",
        "Thả rông vật nuôi làm mất vệ sinh đường chung": "🐕",
        "Gấu bông, sách tranh": "🧸📚",
        "Ổ cắm điện, dao kéo sắc": "🔌✂️",
        "Bút sáp màu học tập": "🖍️",
        "Bật lửa, bình nước sôi": "🔥",
        "114 - Gọi khi có cháy nổ, mắc kẹt": "🚒",
        "115 - Gọi xe cứu thương y tế": "🚑",
        "113 - Gọi Công an khi mất an ninh": "🚓",
        "111 - Tổng đài quốc gia bảo vệ trẻ em": "👧",
        "Nghe dự báo thời tiết và ở trong nhà kiên cố": "📻",
        "Lội qua dòng nước chảy xiết hoặc gần cột điện đổ": "🌊",
        "Chuẩn bị đèn pin, nước uống sạch và bộ sơ cứu": "🔦",
        "Ra bờ sông vớt củi khi nước lũ đang lên": "🌧️",
        "Sữa tươi, trái cây chín, rau xanh": "🥛🍓",
        "Kẹo dẻo, nước ngọt có ga trước giờ ngủ": "🍬🥤",
        "Nước lọc sạch, cơm, cá, thịt": "🍚🐟",
        "Snack bim bim quá mặn": "🍟",
        "Đeo cặp sách đều bằng cả hai quai trên hai vai": "🎒",
        "Nằm nghiêng đọc truyện trong bóng tối": "📖",
        "Học ở nơi đủ ánh sáng tự nhiên hoặc đèn bàn chuẩn": "💡",
        "Gục mặt sát xuống vở khi viết": "📝",
        "Cơm, bánh mì, trứng, thịt cá": "🍚🥚",
        "Rau cải xanh, cà rốt, cam": "🥬🥕",
        "Khoai lang, đậu phụ, sữa": "🍠🥛",
        "Bí đỏ, bưởi, chuối": "🎃🍌",
        "Tắm rửa sạch sẽ hằng ngày, thay quần áo thoáng mát": "🚿",
        "Thử thuốc lá điện tử theo lời rủ rê của người xấu": "🚭",
        "Chia sẻ thắc mắc tuổi lớn với bố mẹ hoặc thầy cô": "💬",
        "Thức khuya chơi điện thoại liên tục": "📱",
        "Con cảm ơn bà đã mua quà cho con ạ!": "🎁",
        "Đưa cái bút đây mau lên!": "🖊️",
        "Cho tớ mượn cục tẩy một lát được không?": "📝",
        "Kệ bạn, tớ không quan tâm!": "💬",
        "Hít thở sâu và tâm sự với mẹ khi thấy buồn": "🫁",
        "Đập phá đồ dùng học tập khi làm sai bài": "📚",
        "Vẽ tranh hoặc nghe nhạc nhẹ để bình tĩnh lại": "🎨",
        "Nói lời thô lỗ với bạn khi đang bực": "💬",
        "Kể chuyện cười vui vẻ cả nhóm cùng bật cười": "😂",
        "Đặt biệt danh xấu trêu chọc ngoại hình bạn nhiều ngày": "💬",
        "Chơi trò chơi đuổi bắt đồng thuận công bằng": "🏃",
        "Cô lập, không cho ai nói chuyện với một bạn trong lớp": "👥",
        "Tưới nước nhẹ vào gốc cây buổi sáng": "💦",
        "Bẻ cành, vặt lá non để nghịch": "🌿",
        "Nhặt lá rụng và rác quanh bồn cây": "🍂",
        "Khắc tên lên thân cây": "🪵",
        "Chai nhựa sạch, lon nhôm": "🧴🥫",
        "Cơm thừa, bã trà": "🍚🍵",
        "Bìa các-tông, sách báo cũ": "📦📚",
        "Dùng mặt sau của giấy in một mặt làm giấy nháp": "📄",
        "Cắt chai nhựa thành chậu trồng hoa treo tường": "🪴",
        "Quyên góp quần áo cũ còn sạch đẹp cho em nhỏ": "👕",
        "Gom giấy vụn đưa nhà máy nghiền làm giấy mới": "📰",
        "Học đánh vần trên ứng dụng học tập của bé": "📱",
        "Bấm vào quảng cáo nhấp nháy lạ hiện ra đột ngột": "🔔",
        "Gọi video nói chuyện với ông bà cùng mẹ": "📹",
        "Tự tải trò chơi lạ không hỏi người lớn": "🎮",
        "Sở thích vẽ tranh hoặc màu sắc yêu thích": "🎨",
        "Địa chỉ nhà riêng, số điện thoại bố mẹ": "🏡",
        "Tên nhân vật hoạt hình em quý mến": "🧸",
        "Mật khẩu tài khoản học tập và ảnh thẻ học sinh": "🔑",
        "Đăng xuất tài khoản sau khi dùng máy tính ở phòng tin học": "🖥️",
        "Chia sẻ mật khẩu cho bạn thân dùng chung": "💬",
        "Dùng mật khẩu khác nhau cho các tài khoản quan trọng": "🔑",
        "Đặt mật khẩu là số điện thoại của mình": "📱",
        "Cổng thông tin chính thức của Bộ GD&ĐT hoặc nhà trường": "🌐",
        "Đường link lạ viết sai chính tả tên thương hiệu quen thuộc": "🔗",
        "Tài liệu học tập có tên tác giả, nhà xuất bản rõ ràng": "📚",
        "Tin nhắn thúc ép 'Làm ngay trong 5 phút kẻo mất quà'": "⏱️",
        "Desk": "📝",
        "Chair": "🪑",
        "Board": "📋",
        "Notebook": "📒",
        "Run": "🏃",
        "Jump": "🦘",
        "Sing": "🎤",
        "Read": "📖",
        "pencil case": "✏️",
        "notebook": "📒",
        "ruler": "📏",
        "school bag": "🎒",
        "A bird": "🐦",
        "A fish": "🐟",
        "A rabbit": "🐇"
      });
      root.querySelectorAll(".sort-chip-label,.match-text").forEach(function(label){
        var image=art[label.textContent];
        if (typeof image!=="string" || label.parentElement.querySelector(".card-symbol")) return;
        var icon=document.createElement("span");
        icon.className="card-symbol";
        icon.setAttribute("aria-hidden","true");
        icon.textContent=image;
        label.parentElement.insertBefore(icon,label);
      });
      var pool=root.querySelector(".sort-pool");
      if (!pool || !q.items || !q.baskets) return;
      var hint=root.querySelector(".match-instruction");
      var labels=q.baskets.map(function(b){return b.label;}).join(" ");
      var themes=[
        [/Rác tái chế|Rác hữu cơ/i,"♻️ Trạm xanh","thùng","Kiểm tra thùng","eco"],
        [/Sống trên cạn|Vật nuôi ở nhà|động vật đẻ/i,"🐾 Nhà của muôn loài","nhóm","Kiểm tra nhóm","forest"],
        [/đường bộ/i,"🚦 Bến xe và bến tàu","bến","Kiểm tra bến","sea"],
        [/Thực phẩm|Drinks|Tinh bột|Tốt cho sức khỏe/i,"🍽️ Bếp nhỏ","khay","Kiểm tra khay","table"],
        [/Mặc khi tập|Cho vào cặp/i,"🎒 Soạn đồ","ngăn","Kiểm tra đồ","table"],
        [/Danh từ|Từ chỉ|dấu sắc|câu cảm|Câu đơn|Đồng nghĩa|Dùng k|Family|Past|Days of the week/i,"📖 Sổ tay ngôn ngữ","nhóm","Kiểm tra từ và câu","book"],
        [/phần cứng|Phần mềm|bảo mật|tin cậy|Thông tin/i,"🖥️ Góc công nghệ","nhóm","Kiểm tra nhóm","book"],
        [/môi trường|Tái sử dụng|cây lớn/i,"🌳 Vườn xanh","nhóm","Kiểm tra nhóm","forest"],
        [/Châu lục|Bắc Bộ|Miền Trung/i,"🌍 Nhà thám hiểm","vùng","Kiểm tra vùng","sea"],
        [/chi tiêu|hợp lí|ưu tiên trước/i,"🪙 Heo đất","nhóm","Kiểm tra lựa chọn","table"],
        [/Tư thế|phát triển sức|An toàn trên sân|Fair-Play/i,"🏅 Sân thể thao","nhóm","Kiểm tra nhóm","forest"]
      ];
      var theme=themes.find(function(row){return row[0].test(labels);}) || [null,"🧩 Tìm đúng nhóm","nhóm","Kiểm tra","book"];
      root.dataset.themeBoard=theme[4];
      var placed=root.querySelectorAll("[data-sort-unplace]").length;
      hint.textContent=theme[1]+" · "+placed+"/"+q.items.length+" · Chọn thẻ rồi chạm vào "+theme[2]+".";
      var action=root.querySelector("#btn-sort-check");
      if(action) action.textContent=theme[3]+" ✓";
      var ready=pool.querySelector(".wb-placeholder");
      if(ready)ready.textContent="Đủ rồi! Chạm thẻ để lấy ra hoặc kiểm tra ngay.";
      var badge=root.closest(".stage-play-shell");
      var route=badge&&badge.querySelector(".sea-route b");
      if(route)route.textContent=theme[1].slice(theme[1].indexOf(" ")+1);
      root.querySelectorAll(".basket-header").forEach(function(title) {
        title.setAttribute("aria-label",title.textContent);
      });
    }

    // Một lượt chỉ có một trò. Lưu hình cuối để bé xem lại cùng lời giải.
    // Khi câu trả lời là một hành động dài, đánh giá trọn ý thay vì cắt câu thành từ rời.
    function detectiveGame(q){
      if(q.type!=="quiz_visual" || config.subjectId==="tieng_anh" || config.subjectId==="toan")return null;
      if(q.options[q.answer].length<32 && !/mật khẩu nào/i.test(q.prompt))return null;
      var order=shuffleArray(q.options.map(function(_,i){return i;})), decisions=[];
      var icon=q.visual && q.visual.kind==="emoji_scene"?q.visual.emojis:"🔍";
      return {title:"Thám tử nhí",html:'<section class="sleuth"><div class="clue-meter"></div>'+
        '<div class="clue-card"><div aria-hidden="true">'+esc(icon)+'</div><p aria-live="polite"></p></div>'+
        '<div class="clue-shelf" role="status"></div><div class="clue-controls">'+
        '<button class="btn btn-soft" data-clue="drop">↙ Loại</button><button class="btn btn-soft" data-clue="undo">↶ Gỡ</button>'+
        '<button class="btn btn-primary" data-clue="keep">Giữ ↘</button>'+
        '<button class="btn btn-primary" data-clue="send">Chốt lời giải</button></div></section>',
        bind:function(root,done){
          var card=root.querySelector(".clue-card"),meter=root.querySelector(".clue-meter"),shelf=root.querySelector(".clue-shelf");
          var drop=root.querySelector('[data-clue="drop"]'),keep=root.querySelector('[data-clue="keep"]'),
              undo=root.querySelector('[data-clue="undo"]'),send=root.querySelector('[data-clue="send"]');
          function draw(){
            var pos=decisions.length,found=decisions.indexOf(true),finished=pos===order.length;
            meter.innerHTML=order.map(function(_,i){return '<i class="'+(i===pos?"active":i<pos?"seen":"")+'">'+(i<pos?(decisions[i]?"★":"×"):i+1)+'</i>';}).join("");
            card.querySelector("p").textContent=q.options[order[finished?found:pos]];
            shelf.textContent=finished?"Đây là lời giải em giữ lại.":found<0?"Giữ một thẻ phù hợp với đề bài.":"Đã giữ thẻ "+(found+1)+". Kiểm tra những thẻ còn lại.";
            drop.hidden=keep.hidden=finished;send.hidden=!finished;
            drop.disabled=pos===order.length-1 && found<0;
            keep.disabled=found>=0;undo.disabled=!pos;
          }
          function file(yes){
            if((yes?keep:drop).disabled || decisions.length===order.length)return;
            decisions.push(yes);draw();
            if(!matchMedia("(prefers-reduced-motion: reduce)").matches)card.animate([{opacity:.4,transform:"scale(.96)"},{opacity:1,transform:"scale(1)"}],{duration:160});
          }
          var x;
          card.onpointerdown=function(e){x=e.clientX;card.setPointerCapture(e.pointerId);};
          card.onpointerup=function(e){if(Math.abs(e.clientX-x)>40)file(e.clientX>x);};
          drop.onclick=function(){file(false);};keep.onclick=function(){file(true);};
          undo.onclick=function(){decisions.pop();draw();};
          send.onclick=function(){
            var ok=order[decisions.indexOf(true)]===q.answer;
            shelf.textContent=ok?"Em đã tìm ra lời giải!":"Thẻ em giữ chưa phù hợp.";
            if(!ok)card.querySelector("p").textContent=q.options[q.answer];
            if(!ok)shelf.textContent="Đây là lời giải phù hợp. Em đọc lại nhé!";
            done(ok,q.explain);
          };
          draw();
        }};
    }

    function decorateLearning(q,body){
      if(q.type==="drag_match" && /màu/i.test(q.prompt)){
        body.querySelectorAll('[data-match-side="right"] .match-text').forEach(function(label){
          label.textContent=label.textContent.replace(/[🔴🟡🔵🟢]/gu,"").trim();
        });
        var hint=body.querySelector(".match-instruction");
        if(hint)hint.textContent="🎨 "+Object.keys(session.qState.matchedLeft).length+"/"+q.pairs.length+" · Nối thẻ với màu phù hợp.";
      }
      if(q.type==="sort_baskets" && /số đo góc/.test(q.prompt)){
        body.querySelectorAll(".sort-chip-label").forEach(function(label){
          var n=Number(label.textContent.match(/\d+/)[0]),angle=n*Math.PI/180;
          var tip=(48+40*Math.cos(angle))+" "+(50-40*Math.sin(angle));
          var arc=(48+18*Math.cos(angle))+" "+(50-18*Math.sin(angle));
          label.insertAdjacentHTML("beforebegin",'<svg viewBox="0 0 100 60" class="turn-angle" aria-hidden="true"><path fill="#ffd048" d="M48 50h18A18 18 0 0 0 '+arc+'Z"/><path fill="none" stroke="#134e88" stroke-width="4" stroke-linecap="round" d="M90 50H48L'+tip+'"/></svg>');
        });
      }
      body.querySelectorAll("[data-piece-id],.rail-text,.match-text").forEach(function(el){
        var word=el.textContent.trim().toLowerCase();
        if(/^(vàng|vàng rực|trắng muốt, mềm mại|trong xanh|xanh biếc|xanh|tấm thảm vàng|đồng nghĩa với xanh thẳm|khi bấm vào lá cờ xanh)$/.test(word)){
          var color=word.includes("vàng")?"#ffda12":word.includes("trắng")?"#fff":word.includes("cờ")?"#29b351":"#2083d3";
          el.style.setProperty("--word-dye",color);el.classList.add("ink-word");
        }
      });
    }


    function decorateSigns(q,body){
      if(!body) return;
      var prompt=q.prompt||"", shell=body.closest(".stage-play-shell");
      var math=(shell&&shell.dataset.topic==="toan") || q.type==="quick_math_play";
      var tones=/dấu thanh|dấu sắc|dấu huyền/i.test(prompt);
      var marks=/dấu câu|dấu phẩy|dấu hai chấm|kiểu câu|câu cảm|đặt dấu/i.test(prompt);
      if(!math&&!tones&&!marks)return;
      var ink=["#006765","#B12849","#174FB5","#7634AA","#9C4600","#006D3B"];
      var wash=["#D2F9F3","#FFE2EA","#DFEEFF","#F1E4FF","#FFF1C8","#DDF9D9"];
      // Nhãn gốc vẫn là văn bản duy nhất. Hình vẽ không tham gia việc chấm và đọc.
      var art={
        ">":[1,"M9 6L25 16L9 26"],"<":[2,"M23 6L7 16L23 26"],"=":[0,"M5 11H27M5 21H27"],
        "≥":[1,"M8 4L24 12L8 20M8 27H24"],"≤":[2,"M24 4L8 12L24 20M8 27H24"],
        "+":[5,"M5 16H27M16 5V27"],"−":[1,"M5 16H27"],"×":[3,"M7 7L25 25M25 7L7 25"],
        "÷":[2,"M5 16H27M16 6v.1M16 26v.1"],"%":[4,"M7 26L25 6M8 8v.2M24 24v.2"],
        ".":[2,"M16 21v.15",10],",":[1,"M18 16v.1M19 16Q20 22 12 27",6],
        "?":[3,"M7 11C7 1 25 1 25 11C25 17 16 16 16 21M16 28v.1"],
        "!":[4,"M16 5V19M16 27v.1",6],":":[0,"M16 9v.1M16 23v.1",7],
        "-":[2,"M4 16H28"],'"..."':[1,"M8 8Q2 13 5 18M15 8Q9 13 12 18M21 8Q24 12 19 18M28 8Q31 12 26 18",3.5],
        "sắc":[1,"M8 24L24 7",6],"huyền":[2,"M8 7L24 24",6],
        "hỏi":[3,"M8 10C12 1 29 9 18 17L15 24"],"ngã":[0,"M4 19Q9 9 16 16T28 13"],
        "nặng":[4,"M16 21v.1",9]
      };
      function badge(key,raw){
        var row=art[key], el=document.createElement("span");
        el.className="sg-sign";el.style.setProperty("--sg-ink",ink[row[0]]);el.style.setProperty("--sg-wash",wash[row[0]]);
        if(raw)el.appendChild(document.createTextNode(raw));else el.setAttribute("aria-hidden","true");
        el.insertAdjacentHTML("beforeend",'<svg aria-hidden="true" viewBox="0 0 32 32" focusable="false"><path d="'+row[1]+'" stroke="currentColor" fill="none" stroke-width="'+(row[2]||4.8)+'" stroke-linecap="round" stroke-linejoin="round"/></svg>');
        return el;
      }
      function each(sel,fn){body.querySelectorAll(sel).forEach(function(el){fn(el,el.textContent.trim());});}
      function lead(el,key){
        var row=el.parentElement;
        if(row.querySelector(".sg-sign"))return;
        row.classList.add("sg-row");
        row.insertBefore(badge(key),el);
        var tail=el.textContent.match(/\s*\([^)]+\)$/);
        if(tail&&el.firstChild&&el.firstChild.nodeType===3){
          var extra=document.createElement("span");
          extra.hidden=true;extra.appendChild(el.firstChild.splitText(tail.index));el.appendChild(extra);
        }
      }
      function inline(el,re,kind){
        if(!el)return;
        Array.from(el.childNodes).forEach(function(node){
          if(node.nodeType!==3||!node.nodeValue)return;
          var parts=node.nodeValue.split(re);
          if(parts.length<2)return;
          var frag=document.createDocumentFragment();
          parts.forEach(function(part,i){
            if(!part)return;
            if(!(i%2)){frag.appendChild(document.createTextNode(part));return;}
            var key=kind==="math"?({"x":"×","-":"−",":":"÷"}[part]||part):part;
            var symbol=badge(key,part);
            symbol.classList.add(kind==="math"?"sg-calc":"sg-punct");
            frag.appendChild(symbol);
          });
          node.parentNode.replaceChild(frag,node);
        });
      }
      var heading=body.previousElementSibling;
      if(!heading||!heading.matches(".question-prompt"))heading=null;
      if(math){
        if(shell){
          shell.querySelectorAll(".feedback-explain,.feedback-explain b").forEach(function(el){
            Array.from(el.childNodes).forEach(function(node){
              if(node.nodeType!==3||!/\d\s*(?:[+=×÷−<>]|[-:x]\s*\d)/.test(node.nodeValue))return;
              var frag=document.createDocumentFragment(), raw=node.nodeValue;
              var rx=/[+=×÷−<>]|[-:x]/g,last=0,hit;
              while((hit=rx.exec(raw))){
                var token=hit[0],j=hit.index;
                if(!/[\d)²³]\s*$/.test(raw.slice(0,j)))continue;
                if(/[-:x]/.test(token)&&!/^\s*[\d(]/.test(raw.slice(j+1)))continue;
                frag.appendChild(document.createTextNode(raw.slice(last,j)));
                var sym=badge(({"x":"×","-":"−",":":"÷"})[token]||token,token);
                sym.classList.add("sg-calc");frag.appendChild(sym);last=j+1;
              }
              if(last){frag.appendChild(document.createTextNode(raw.slice(last)));node.parentNode.replaceChild(frag,node);}
            });
          });
        }
        each(".basket-label",function(el,s){
          var m=s.match(/^(?:số )?(bé hơn|nhỏ hơn|lớn hơn|bằng|từ)(?:\s|$)/i);
          if(m)lead(el,/^từ/i.test(s)&&/trở lên/i.test(s)?"≥":/bằng/i.test(s)?"=":/lớn/i.test(s)?">":"<");
        });
        each(".qm-expression-box,.match-text,.sort-chip-label,.rail-text,[data-piece-id]",function(el,s){
          if(el.classList.contains("qm-expression-box")||/^[\d.,\s()²³mcdkaAbB?%:=<>≥≤x×÷+−-]+$/.test(s))
            inline(el,/([+:x×÷−=<>≥≤%?-])/g,"math");
        });
        if(/[\d²³]\s*[=×÷+−<>-]/.test(prompt))inline(heading,/([=×÷+−<>-])/g,"math");
      }
      if(tones){
        each(".basket-label",function(el,s){
          var m=s.match(/dấu (sắc|huyền|hỏi|ngã|nặng)/i);if(m)lead(el,m[1].toLowerCase());
        });
        each(".sort-chip-label",function(el,s){
          var mark=s.normalize("NFD").match(/[\u0301\u0300\u0309\u0303\u0323]/);
          if(!mark)return;
          var name=["sắc","huyền","hỏi","ngã","nặng"]["\u0301\u0300\u0309\u0303\u0323".indexOf(mark[0])];
          el.classList.add("sg-syllable");el.style.setProperty("--sg-tone",ink[art[name][0]]);
          if(!el.querySelector(".sg-sign"))el.appendChild(badge(name));
        });
      }
      if(!marks)return;
      each(".match-text,.sort-chip-label",function(el,s){
        var m=s.match(/^Dấu .+ \(([^)]+)\)$/);
        if(m&&art[m[1]])lead(el,m[1]);else inline(el,/([.?!,])/g,"punct");
      });
      if(/dấu hai chấm/i.test(prompt))inline(heading,/(:)(?=\s*[^\s\x27\x22][^\x27\x22]*[\x27\x22])/g,"punct");
      function watch(el,re){
        if(!el)return;
        function style(){inline(el,re,"punct");}
        style();
        if(typeof MutationObserver!=="undefined")new MutationObserver(style).observe(el,{childList:true});
      }
      if(/dấu phẩy/i.test(prompt))watch(body.querySelector(".clue-card p"),/([,])/g);
      var symbols=(q.options||[]).map(function(text){var m=text.match(/^Dấu .+ \(([^)]+)\)$/);return m&&m[1];});
      if(!symbols.length||!symbols.every(function(k){return !!art[k];}))return;
      each("[data-piece-id]",function(el,s){
        var m=s.match(/^\(([^)]+)\)$/);
        if(m&&art[m[1]]){el.classList.add("sg-piece");el.appendChild(badge(m[1]));}
      });
      var scene=body.querySelector(".quest-symbol");
      if(scene){
        scene.classList.add("sg-tray");
        var old=document.createElement("span");old.hidden=true;
        while(scene.firstChild)old.appendChild(scene.firstChild);scene.appendChild(old);
        symbols.forEach(function(k){scene.appendChild(badge(k));});
      }
      var sentence=body.querySelector(".quest-sentence");
      var re=/([.?!,:-])/g;
      if(sentence)watch(sentence,re);else inline(body.querySelector(".quest-line"),re,"punct");
    }

    function selectToy(q) {
      var toy=paintGame(q) || musicGame(q) || mathGame(q) || roadGame(q) || detectiveGame(q);
      if(toy && !toy.title) {
        toy.title=toy.html.includes("ar-keys")?"Phím đàn vui":toy.html.includes("ar-beat")?"Nhịp điệu":
          toy.html.includes("atelier")?"Xưởng nghệ thuật":toy.html.includes("mx-lab")?"Bàn toán học":
          /cảm xúc/.test(q.prompt)?"Đèn cảm xúc":"Phố nhỏ";
      }
      return toy;
    }

    function mountToy(q,root,toy){
      var state=session.qState;
      toy.bind(root,function(ok,solution){
        if(session.qState!==state || session.answered || !root.isConnected)return;
        state.preview=root.innerHTML;
        var explanation=q.explain||"";
        if(q.visual && q.visual.shape==="triangle" && /3 cạnh/.test(q.prompt)){
          explanation="Hình tam giác trong trò chơi có ba cạnh và cả ba góc đều nhọn.";
        }
        var answer=solution && solution!==q.explain && !ok ? "<b>"+esc(String(solution))+"</b> · " : "";
        finishQuestion(ok,answer+esc(explanation));
      });
    }

    function renderQuestionBody(q) {
      if(session.qState.preview)return '<div class="toy-finished" inert>'+session.qState.preview+'</div>';
      if(session.qState.toy)return session.qState.toy.html;
      switch (q.type) {
        case "drag_match": return renderDragMatch(q);
        case "word_builder": return renderWordBuilder(q);
        case "sort_baskets": return renderSortBaskets(q);
        case "story_choice": return renderStoryChoice(q);
        case "quick_math_play": return renderQuickMathPlay(q);
        case "quiz_visual":
        default:
          return renderQuizVisual(q);
      }
    }

    function render() {
      var q = questions[session.idx];
      if(!("toy" in session.qState))session.qState.toy=selectToy(q);
      var toy=session.qState.toy;
      var current = config.practice ? config.practiceIndex : session.idx, count = config.practice ? config.practiceCount : questions.length;
      var pct = Math.round(((current + (session.answered ? 1 : 0)) / count) * 100);

      var html = '<div class="stage-play-shell" data-topic="' + esc(config.subjectId || "") + '" style="--stage-accent:' + esc(config.themeColor || "#0EA5E9") + '">' +
        '<div class="play-topbar">' +
        '<button type="button" class="btn btn-soft btn-exit-play" id="btn-exit-play">← Thoát</button>' +
        '<div class="play-title-wrap">' +
        '<div class="play-title">' + esc(config.title || "Thử thách") + "</div>" +
        '<div class="play-progress-row">' +
        '<div class="play-progress-track"><div class="play-progress-fill" style="width:' + pct + '%"></div></div>' +
        '<span class="play-progress-text">Câu ' + (current + 1) + "/" + count + "</span>" +
        "</div>" +
        "</div>" +
        '<div class="play-reward-pill">' + (config.practice ? "🎮 Chơi thử" : "⭐ +" + (config.rewardStars || 30)) + "</div>" +
        "</div>" +
        renderLessonHeroStage(q, pct) +
        renderOwlBar(q) +
        '<div class="question-card">' +
        '<h2 class="question-prompt">' + esc(q.prompt || "") + "</h2>" +
        '<div class="question-body">' + renderQuestionBody(q) + "</div>" +
        "</div>" +
        renderFeedbackBox(q) +

        "</div>";

      container.innerHTML = html;
      bindEvents(q);
      var body=container.querySelector(".question-body");
      if(toy){
        if(!session.answered){
          mountToy(q,body,toy);
          body.addEventListener("click",function(event){
            var jar=event.target.closest(".dye,.ingredient");
            if(jar && !jar.disabled && jar.getAttribute("aria-pressed")!=="false")
              window.DaoAudio.sayPiece(paintName(jar.textContent.trim()),config.subjectId);
          });
        }
        decorateSigns(q,body);
      }else{
        decorateCards(q,body);
        decorateLearning(q,body);
        decorateSigns(q,body);
        drawBridges(body.querySelector(".bridge-game"));
        bindLab(q);
        bindQuest(q);
        bindStory(q);
      }
      if (session.answered) {
        var next = container.querySelector("#btn-next-q");
        next.focus({ preventScroll: true });
        next.scrollIntoView({ block: "nearest" });
      } else if (container.getBoundingClientRect().top < 0) {
        window.scrollTo(0, 0);
      }
    }

    function bindEvents(q) {
      var exitBtn = document.getElementById("btn-exit-play");
      if (exitBtn) {
        exitBtn.onclick = function () {
          window.DaoAudio.playClick();
          window.DaoAudio.stopSpeech();
          cleanupSpeechListener();
          if (config.onExit) config.onExit();
        };
      }

      var speakBtn = document.getElementById("btn-speak-q");
      if (speakBtn) {
        speakBtn.onclick = function () {
          window.DaoAudio.playClick();
          if (window.DaoAudio.isSpeaking && window.DaoAudio.isSpeaking()) {
            window.DaoAudio.stopSpeech();
            return;
          }
          window.DaoAudio.speak(getSpeechText(q), q.lang || "vi", {
            subjectId: config.subjectId,
            gradeId: config.gradeId,
            role: "question",
            force: true
          });
        };
      }

      var voiceCycleBtn = document.getElementById("btn-voice-cycle");
      if (voiceCycleBtn) {
        voiceCycleBtn.onclick = function () {
          window.DaoAudio.playClick();
          var order = ["auto", "female", "male"];
          var cur = (window.DaoState.get().voicePreset || "auto");
          var next = order[(order.indexOf(cur) + 1) % order.length];
          var repeat = window.DaoAudio.isSpeaking();
          window.DaoState.setVoicePreset(next);
          voiceCycleBtn.textContent = getVoiceCycleLabel(next);
          if (repeat) window.DaoAudio.speak(getSpeechText(q), q.lang || "vi", {
            subjectId: config.subjectId, gradeId: config.gradeId, role: "question", force: true
          });
          var voiceTag = container.querySelector(".owl-voice-tag");
          if (voiceTag && window.DaoAudio && typeof window.DaoAudio.getVoiceMeta === "function") {
            voiceTag.textContent = window.DaoAudio.getVoiceMeta({
              subjectId: config.subjectId,
              gradeId: config.gradeId,
              lang: q.lang || "vi",
              role: "question"
            }).label;
          }
        };
      }

      function speakOwlCheer() {
        window.DaoAudio.playPop();
        window.DaoAudio.speak(session.owlText, "vi", {
          subjectId: config.subjectId,
          gradeId: config.gradeId,
          role: "owl",
          force: true
        });
      }

      [document.getElementById("btn-owl-avatar"), document.getElementById("btn-owl-bubble")].forEach(function (el) {
        if (!el) return;
        el.onclick = speakOwlCheer;
        el.onkeydown = function (e) {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            speakOwlCheer();
          }
        };
      });

      var nextBtn = document.getElementById("btn-next-q");
      if (nextBtn) {
        nextBtn.onclick = function () {
          window.DaoAudio.playClick();
          window.DaoAudio.stopSpeech();
          if (session.idx < questions.length - 1) {
            session.idx += 1;
            initQuestionState(questions[session.idx]);
            render();
            autoReadIfNeeded(questions[session.idx]);
          } else {
              if(config.practice){cleanupSpeechListener();config.onAdvance();}
              else showCompleteSummary();
          }
        };
      }


      // 2. drag_match
      container.querySelectorAll("[data-match-side]").forEach(function (btn) {
        btn.onclick = function () {
          if (session.answered) return;
          var side = btn.getAttribute("data-match-side");
          var idx = parseInt(btn.getAttribute("data-match-idx"), 10);
          var qs = session.qState;
          if (qs.pairs[0] && /^Âm /.test(qs.pairs[0].left)) {
            window.DaoAudio.sayPiece(side === "left" ? qs.pairs[idx].left : qs.rightItems[idx].text, config.subjectId);
          }

          if (!qs.selected) {
            window.DaoAudio.playPop();
            qs.selected = { side: side, idx: idx };
            render();
            return;
          }

          if (qs.selected.side === side) {
            if (qs.selected.idx === idx) {
              qs.selected = null;
            } else {
              window.DaoAudio.playPop();
              qs.selected = { side: side, idx: idx };
            }
            render();
            return;
          }

          var leftIdx = side === "left" ? idx : qs.selected.idx;
          var rightRenderIdx = side === "right" ? idx : qs.selected.idx;
          var rightOrigIdx = qs.rightItems[rightRenderIdx].origIdx;

          if (leftIdx === rightOrigIdx || qs.pairs[leftIdx].right === qs.rightItems[rightRenderIdx].text || qs.pairs[leftIdx].left === qs.pairs[rightOrigIdx].left) {
            qs.matchedLeft[leftIdx] = true;
            qs.matchedRight[rightRenderIdx] = true;
            qs.pairColorMap[rightRenderIdx] = leftIdx;
            qs.selected = null;
            window.DaoAudio.playCoin();

            var totalPairs = qs.pairs.length;
            if (Object.keys(qs.matchedLeft).length === totalPairs) {
              var cleanWin = qs.mistakes <= 1;
              finishQuestion(
                cleanWin,
                esc(q.explain || "Bé đã ghép chính xác tất cả các cặp!"),
                cleanWin ? "Ghép cặp hoàn hảo! 🌟" : "Bé đã hoàn thành ghép cặp! 💡"
              );
            } else {
              render();
            }
          } else {
            qs.mistakes += 1;
            qs.selected = null;
            window.DaoAudio.playWrong();
            session.owlText = "Chưa khớp rồi, bé thử ghép lại cặp khác nhé!";
            render();
          }
        };
      });

      // 3. word_builder
      container.querySelectorAll("[data-wb-pick-idx]").forEach(function (btn) {
        btn.onclick = function () {
          if (session.answered) return;
          var idx = parseInt(btn.getAttribute("data-wb-pick-idx"), 10);
          if (session.qState.selectedIndices.indexOf(idx) === -1) {
            window.DaoAudio.playPop();
            session.qState.selectedIndices.push(idx);
            render();
          }
        };
      });

      container.querySelectorAll("[data-wb-remove-pos]").forEach(function (btn) {
        btn.onclick = function () {
          if (session.answered) return;
          var pos = parseInt(btn.getAttribute("data-wb-remove-pos"), 10);
          window.DaoAudio.playClick();
          session.qState.selectedIndices.splice(pos, 1);
          render();
        };
      });

      var wbClear = document.getElementById("btn-wb-clear");
      if (wbClear) {
        wbClear.onclick = function () {
          window.DaoAudio.playClick();
          session.qState.selectedIndices = [];
          render();
        };
      }

      var wbCheck = document.getElementById("btn-wb-check");
      if (wbCheck) {
        wbCheck.onclick = function () {
          var qs = session.qState;
          var joiner = q.joinWith !== undefined ? q.joinWith : " ";
          var userTokens = qs.selectedIndices.map(function (i) { return qs.shuffledTokens[i].text; });
          var ansTokens = Array.isArray(q.answerOrder) ? q.answerOrder : [];
          var userStr = userTokens.join(joiner).trim();
          var ansStr = ansTokens.join(joiner).trim();
          var ok = userStr === ansStr || (userTokens.length === ansTokens.length && userTokens.every(function (t, i) { return t === ansTokens[i]; }));
          var explain = ok ? esc(q.explain || "") : ("Đáp án đúng là: <b>" + esc(ansStr) + "</b>. " + esc(q.explain || ""));
          finishQuestion(ok, explain);
        };
      }

      // 4. sort_baskets
      container.querySelectorAll("[data-sort-item]").forEach(function (btn) {
        btn.onclick = function () {
          if (session.answered) return;
          var idx = parseInt(btn.getAttribute("data-sort-item"), 10);
          window.DaoAudio.playPop();
          if (session.qState.selectedItemIdx !== idx && /dấu thanh/i.test(q.prompt)) {
            window.DaoAudio.sayPiece(session.qState.shuffledItems[idx].text, config.subjectId);
          }
          session.qState.selectedItemIdx = session.qState.selectedItemIdx === idx ? null : idx;
          render();
        };
        btn.ondragstart = function (e) {
          if (session.answered) return;
          var idx = btn.getAttribute("data-sort-item");
          session.qState.selectedItemIdx = parseInt(idx, 10);
          if (e.dataTransfer) {
            e.dataTransfer.setData("text/plain", idx);
          }
        };
      });

      container.querySelectorAll("[data-sort-unplace]").forEach(function (btn) {
        btn.onclick = function (e) {
          e.stopPropagation();
          if (session.answered) return;
          var idx = parseInt(btn.getAttribute("data-sort-unplace"), 10);
          delete session.qState.placements[idx];
          window.DaoAudio.playClick();
          render();
        };
      });

      container.querySelectorAll("[data-basket-id]").forEach(function (basketEl) {
        var bId = basketEl.getAttribute("data-basket-id");
        basketEl.querySelector(".basket-header").onkeydown = function (event) {
          if (event.key === " " || event.key === "Enter") {
            event.preventDefault();
            basketEl.click();
          }
        };
        basketEl.onclick = function () {
          if (session.answered) return;
          var bin = q.baskets.find(function (b) { return b.id === bId; });
          if (bin) window.DaoAudio.sayPiece(bin.label, config.subjectId);
          if (session.qState.selectedItemIdx !== null) {
            session.qState.placements[session.qState.selectedItemIdx] = bId;
            session.qState.selectedItemIdx = null;
            window.DaoAudio.playPop();
            render();
          }
        };
        basketEl.ondragover = function (e) {
          e.preventDefault();
          basketEl.classList.add("is-drag-over");
        };
        basketEl.ondragleave = function () {
          basketEl.classList.remove("is-drag-over");
        };
        basketEl.ondrop = function (e) {
          e.preventDefault();
          basketEl.classList.remove("is-drag-over");
          if (session.answered) return;
          var rawIdx = e.dataTransfer ? e.dataTransfer.getData("text/plain") : "";
          var idx = rawIdx !== "" ? parseInt(rawIdx, 10) : session.qState.selectedItemIdx;
          if (idx !== null && !isNaN(idx)) {
            session.qState.placements[idx] = bId;
            session.qState.selectedItemIdx = null;
            window.DaoAudio.playPop();
            render();
          }
        };
      });

      var sortCheck = document.getElementById("btn-sort-check");
      if (sortCheck) {
        sortCheck.onclick = function () {
          var qs = session.qState;
          var wrongCount = 0;
          qs.shuffledItems.forEach(function (item, idx) {
            if (qs.placements[idx] !== item.bucket) wrongCount += 1;
          });
          var ok = wrongCount === 0;
          var explain = ok ? esc(q.explain || "") : ("Có " + wrongCount + " thẻ chưa đúng giỏ (đánh dấu ✕). " + esc(q.explain || ""));
          finishQuestion(ok, explain);
        };
      }

      // 5. story_choice
      container.querySelectorAll("[data-story-idx]").forEach(function (btn) {
        btn.onclick = function () {
          if (session.answered) return;
          var idx = parseInt(btn.getAttribute("data-story-idx"), 10);
          session.qState.chosenIdx = idx;
          var choice = q.choices[idx];
          var ok = Boolean(choice && choice.correct);
          var rightChoice = (q.choices || []).filter(function (c) { return c.correct; })[0];
          var outcomeHtml = "<div><b>Kết quả tình huống:</b> " + esc((choice && choice.outcome) || "") + "</div>";
          if (!ok && rightChoice) {
            outcomeHtml += '<div style="margin-top:6px;"><b>Cách xử lý đúng:</b> ' + esc(rightChoice.text) + "</div>";
          }
          if (q.explain) {
            outcomeHtml += '<div style="margin-top:6px;">' + esc(q.explain) + "</div>";
          }
          finishQuestion(ok, outcomeHtml, ok ? "Xử lý thật tuyệt vời! 🌟" : "Mình rút kinh nghiệm nhé! 💡");
        };
      });

      // 6. quick_math_play
      var qmInput = document.getElementById("qm-input");
      if (qmInput) {
        qmInput.oninput = function () {
          session.qState.inputVal = qmInput.value;
          var chk = document.getElementById("btn-qm-check");
          if (chk) chk.disabled = qmInput.value.trim() === "";
        };
        qmInput.onkeydown = function (e) {
          if (e.key === "Enter" && qmInput.value.trim() !== "") {
            var chk = document.getElementById("btn-qm-check");
            if (chk) chk.click();
          }
        };
      }

      container.querySelectorAll("[data-qm-key]").forEach(function (btn) {
        btn.onclick = function () {
          if (session.answered) return;
          var key = btn.getAttribute("data-qm-key");
          window.DaoAudio.playClick();
          var cur = session.qState.inputVal || "";
          if (key === "⌫") {
            session.qState.inputVal = cur.slice(0, -1);
          } else {
            if (cur.length < 14) session.qState.inputVal = cur + key;
          }
          render();
        };
      });

      var qmClear = document.getElementById("btn-qm-clear");
      if (qmClear) {
        qmClear.onclick = function () {
          window.DaoAudio.playClick();
          session.qState.inputVal = "";
          render();
        };
      }

      var qmCheck = document.getElementById("btn-qm-check");
      if (qmCheck) {
        qmCheck.onclick = function () {
          var userNorm = normalizeMath(session.qState.inputVal);
          var ansNorm = normalizeMath(q.answer);
          var ok = userNorm !== "" && userNorm === ansNorm;
          var fullAns = String(q.answer) + (q.unit ? " " + q.unit : "");
          var explain = ok ? esc(q.explain || "") : ("Đáp án đúng là: <b>" + esc(fullAns) + "</b>. " + esc(q.explain || ""));
          finishQuestion(ok, explain);
        };
      }
    }

    function showCompleteSummary() {
      window.DaoAudio.playWin();
      launchConfetti();
      var result = config.onComplete ? config.onComplete(session.correctCount, questions.length, session.results.slice()) : {
        starsAdded: config.rewardStars || 30,
        percent: Math.round((session.correctCount / questions.length) * 100),
        newlyUnlockedBadges: []
      };

      var starsCount = session.correctCount === questions.length ? 3 : session.correctCount >= Math.ceil(questions.length * 0.5) ? 2 : 1;
      var starIcons = "";
      for (var i = 0; i < 3; i++) {
        starIcons += '<span class="summary-star' + (i < starsCount ? " is-lit" : "") + '">⭐</span>';
      }

      var badgesHtml = "";
      if (result.newlyUnlockedBadges && result.newlyUnlockedBadges.length > 0) {
        badgesHtml = '<div class="summary-badges">' +
          '<div class="summary-badges-title">🏅 Huy hiệu mới mở khóa!</div>' +
          result.newlyUnlockedBadges.map(function (b) {
            return '<div class="summary-badge-pill">' + esc(b.emoji) + " " + esc(b.name) + "</div>";
          }).join("") +
          "</div>";
      }

      container.innerHTML = '<div class="stage-summary-card">' +
        '<div class="victory-hero-banner">' +
        '<img src="./assets/scenes/scene_victory.jpg" alt="Chiến thắng chặng học" class="victory-banner-img" onerror="this.style.display=\'none\';" />' +
        '<div class="victory-hero-overlay">' +
        '<div class="victory-owl-badge">' +
        '<img src="./assets/mascots/mascot_cu_meo.jpg" alt="Bác Cú chúc mừng" class="victory-owl-img" onerror="this.style.display=\'none\';this.nextElementSibling.style.display=\'flex\';" />' +
        '<div class="victory-owl-fallback" style="display:none;">' + window.DaoVisuals.renderOwlHelperAvatar() + "</div>" +
        "</div>" +
        '<div class="victory-banner-pill">🏆 HOÀN THÀNH CHẶNG HỌC</div>' +
        "</div>" +
        "</div>" +
        '<div class="chest" aria-hidden="true"><i></i>⭐</div><div class="summary-stars">' + starIcons + "</div>" +
        '<h2 class="summary-title">' + (starsCount === 3 ? "Xuất sắc tuyệt đối! 🎉" : "Hoàn thành chặng học! 🌟") + "</h2>" +
        '<p class="summary-subtitle">' + esc(config.title || "") + "</p>" +
        '<div class="summary-stats">' +
        '<div class="summary-stat"><span class="stat-val">' + session.correctCount + "/" + questions.length + '</span><span class="stat-lbl">Câu trả lời đúng</span></div>' +
        '<div class="summary-stat"><span class="stat-val">+' + (result.starsAdded || 0) + ' ⭐</span><span class="stat-lbl">Sao Tri Thức</span></div>' +
        "</div>" +
        (result.trail || "") +
        badgesHtml +
        '<div class="summary-actions">' +
        '<button type="button" class="btn btn-soft" id="btn-replay-stage">Chơi lại để ôn tập 🔄</button>' +
        '<button type="button" class="btn btn-primary" id="btn-finish-stage">Tiếp tục hành trình →</button>' +
        "</div>" +
        "</div>";

      var replayBtn = document.getElementById("btn-replay-stage");
      if (result.trail) {
        replayBtn.hidden = true;
        replayBtn.style.display = "none";
        document.getElementById("btn-finish-stage").textContent = "Xem lộ trình Cá nhân →";
      } else if (replayBtn) {
        replayBtn.onclick = function () {
          window.DaoAudio.playClick();
          cleanupSpeechListener();
          startStage(config);
        };
      }
      var finishBtn = document.getElementById("btn-finish-stage");
      if (finishBtn) {
        finishBtn.onclick = function () {
          window.DaoAudio.playClick();
          cleanupSpeechListener();
          if (config.onExit) config.onExit();
        };
      }
    }

    initQuestionState(questions[0]);
    render();
    autoReadIfNeeded(questions[0]);
  }

  window.DaoGameEngine = {
    startStage: startStage,
    paintJar: paintJar,
    paintInk: ink,
    balloon: balloon,
    samplesFor: samplesFor,
    launchConfetti: launchConfetti
  };
})();

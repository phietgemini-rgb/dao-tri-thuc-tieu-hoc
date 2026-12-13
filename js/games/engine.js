(function () {
  "use strict";

  var confettiRaf = null;

  function esc(str) {
    return window.DaoVisuals ? window.DaoVisuals.escHtml(str) : String(str == null ? "" : str);
  }

  function hasOptionArt() {
    return Boolean(window.DaoOptionArt);
  }

  function getLetterBadgeHtml(ch, size, fallbackCls) {
    if (hasOptionArt() && typeof window.DaoOptionArt.getLetterBadgeImg === "function") {
      return window.DaoOptionArt.getLetterBadgeImg(ch, size || 42);
    }
    return '<span class="' + (fallbackCls || "option-badge") + '">' + esc(ch) + "</span>";
  }

  function getOptionArtHtml(text, ctx) {
    if (hasOptionArt() && typeof window.DaoOptionArt.renderOptionArt === "function") {
      return window.DaoOptionArt.renderOptionArt(text, ctx || {});
    }
    return "";
  }

  function getGraphicWordHtml(text, opts) {
    if (hasOptionArt() && typeof window.DaoOptionArt.renderGraphicWordImg === "function") {
      return window.DaoOptionArt.renderGraphicWordImg(text, opts || {});
    }
    return '<span class="wb-fallback-text">' + esc(text) + "</span>";
  }

  function getHeroBannerHtml(q, ctx) {
    if (hasOptionArt() && typeof window.DaoOptionArt.renderQuestionHeroBanner === "function") {
      return window.DaoOptionArt.renderQuestionHeroBanner(q, ctx || {});
    }
    return "";
  }

  function getSceneImgPath(subjectId) {
    if (hasOptionArt() && typeof window.DaoOptionArt.getSubjectSceneImage === "function") {
      return window.DaoOptionArt.getSubjectSceneImage(subjectId);
    }
    return "./assets/mascots/island_world_bg.jpg";
  }

  function isShortGraphicOption(opt) {
    var s = String(opt == null ? "" : opt).trim();
    if (!s || s.length > 16) return false;
    var words = s.split(/\s+/).filter(Boolean);
    return words.length <= 4;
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
      button = stage.querySelectorAll("[data-piece-id]")[i];
    }
    if (button && !button.disabled) {
      event.preventDefault();
      button.click();
    }
  });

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
      if (preset === "female") return "👩 Cô Hoài My";
      if (preset === "male") return "👨 Bác Cú Nam Minh";
      return "🎙️ Phân vai AI";
    }

    function syncSpeakButtonState(speaking) {
      var btn = document.getElementById("btn-speak-q");
      if (!btn) return;
      var q = questions[session.idx];
      var isOn = Boolean(speaking);
      btn.classList.toggle("is-speaking", isOn);
      var lbl = btn.querySelector(".btn-speak-label");
      if (lbl) {
        lbl.textContent = isOn ? "Đang đọc..." : (q && q.lang === "en" ? "Nghe EN" : "Đọc đề");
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
      } else if (v.kind === "color_mix" && /pha|kết hợp/i.test(q.prompt)) {
        mode = "mix";
        title = "Chạm hai màu để pha thử";
        var colors = [v.c1,v.c2];
        var tone = colors.includes("#FFFFFF") ? "#ffacbf" : colors.includes("#FACC15") ?
          (colors.includes("#EF4444") ? "#ff8119" : "#49b740") : "#8b42cd";
        var shade = count === 2 ? tone : picked[0] ? v.c1 : picked[1] ? v.c2 : "#fff";
        items = piece(0,v.label1,esc(v.label1),v.c1) + " + " + piece(1,v.label2,esc(v.label2),v.c2) +
          ' → <span class="paint-pot" style="--paint:' + shade + '">' + (count ? "" : "?") + '</span>';
        result = count + " / 2";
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
      return '<div class="sea-route"><b>' + (modes[q.type] || "Khám phá") + '</b><div aria-hidden="true">' + stops + '</div></div>';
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
        '<span>🔊</span><span class="btn-speak-label">' + (speaking ? "Đang đọc..." : (q.lang === "en" ? "Nghe EN" : "Đọc đề")) + "</span>" +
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
        (isLast ? "Xem kết quả Chặng 🏆" : "Câu tiếp theo →") +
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

    function renderQuestionBody(q) {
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
      var pct = Math.round(((session.idx + (session.answered ? 1 : 0)) / questions.length) * 100);

      var html = '<div class="stage-play-shell" style="--stage-accent:' + esc(config.themeColor || "#0EA5E9") + '">' +
        '<div class="play-topbar">' +
        '<button type="button" class="btn btn-soft btn-exit-play" id="btn-exit-play">← Thoát</button>' +
        '<div class="play-title-wrap">' +
        '<div class="play-title">' + esc(config.title || "Thử thách") + "</div>" +
        '<div class="play-progress-row">' +
        '<div class="play-progress-track"><div class="play-progress-fill" style="width:' + pct + '%"></div></div>' +
        '<span class="play-progress-text">Câu ' + (session.idx + 1) + "/" + questions.length + "</span>" +
        "</div>" +
        "</div>" +
        '<div class="play-reward-pill">⭐ +' + (config.rewardStars || 30) + "</div>" +
        "</div>" +
        renderLessonHeroStage(q, pct) +
        renderOwlBar(q) +
        '<div class="question-card">' +
        '<h2 class="question-prompt">' + esc(q.prompt || "") + "</h2>" +
        '<div class="question-body">' + renderQuestionBody(q) + "</div>" +
        "</div>" +
        renderFeedbackBox(q) +
        '<small class="keys">1–4 hoặc A–D · Chọn đáp án　 R · Nghe đề　 Enter hoặc phím cách · Tiếp theo</small>' +
        "</div>";

      container.innerHTML = html;
      bindEvents(q);
      drawBridges(container.querySelector(".bridge-game"));
      bindLab(q);
      bindQuest(q);
      bindStory(q);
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
          window.DaoState.setVoicePreset(next);
          voiceCycleBtn.textContent = getVoiceCycleLabel(next);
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
            showCompleteSummary();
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

          if (leftIdx === rightOrigIdx) {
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
    launchConfetti: launchConfetti
  };
})();

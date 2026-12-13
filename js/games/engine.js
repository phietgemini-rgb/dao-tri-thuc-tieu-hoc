(function () {
  "use strict";

  var confettiRaf = null;

  function esc(str) {
    return window.DaoVisuals ? window.DaoVisuals.escHtml(str) : String(str == null ? "" : str);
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
      answered: false,
      lastCorrect: false,
      owlText: pickCheer(OWL_CHEERS_START),
      qState: null
    };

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
        window.DaoAudio.speak(getSpeechText(q), q.lang || "vi", { force: false });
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
      if (isCorrect) {
        session.correctCount += 1;
        session.owlText = pickCheer(OWL_CHEERS_GOOD);
        window.DaoAudio.playCorrect();
      } else {
        session.owlText = pickCheer(OWL_CHEERS_TRY);
        window.DaoAudio.playWrong();
      }
      session.qState.feedbackTitle = customFeedback || (isCorrect ? "Chính xác! 🎉" : "Chưa chính xác mất rồi 💡");
      session.qState.explainHtml = explainHtml || "";
      render();
    }

    function renderOwlBar(q) {
      var speechText = getSpeechText(q);
      return '<div class="play-owl-bar">' +
        '<div class="owl-avatar-wrap">' +
        '<img src="./assets/mascots/mascot_cu_meo.jpg" alt="Bác Cú Thông Thái" class="owl-avatar-img" onerror="this.style.display=\'none\';this.nextElementSibling.style.display=\'block\';" />' +
        '<div class="owl-avatar-fallback" style="display:none;">' + window.DaoVisuals.renderOwlHelperAvatar() + "</div>" +
        "</div>" +
        '<div class="owl-bubble">' +
        '<div class="owl-name">Bác Cú Thông Thái</div>' +
        '<div class="owl-text">' + esc(session.owlText) + "</div>" +
        "</div>" +
        '<button type="button" class="btn-speak" id="btn-speak-q" title="Nghe đọc câu hỏi" aria-label="Nghe đọc câu hỏi">' +
        '<span>🔊</span><span class="btn-speak-label">' + (q.lang === "en" ? "Nghe EN" : "Đọc đề") + "</span>" +
        "</button>" +
        "</div>";
    }

    function renderFeedbackBox(q) {
      if (!session.answered) return "";
      var isLast = session.idx >= questions.length - 1;
      return '<div class="feedback-banner ' + (session.lastCorrect ? "is-correct" : "is-wrong") + '">' +
        '<div class="feedback-head">' + esc(session.qState.feedbackTitle) + "</div>" +
        (session.qState.explainHtml ? '<div class="feedback-explain">' + session.qState.explainHtml + "</div>" : "") +
        '<button type="button" class="btn btn-primary btn-next-q" id="btn-next-q">' +
        (isLast ? "Xem kết quả Chặng 🏆" : "Câu tiếp theo →") +
        "</button>" +
        "</div>";
    }

    function renderQuizVisual(q) {
      var opts = Array.isArray(q.options) ? q.options : [];
      var letters = ["A", "B", "C", "D"];
      var visHtml = q.visual ? window.DaoVisuals.renderQuestionVisual(q.visual) : "";
      var optsHtml = opts.map(function (opt, i) {
        var cls = "option-btn";
        if (session.answered) {
          if (i === q.answer) cls += " is-right";
          else if (i === session.qState.chosenIdx) cls += " is-wrong";
        }
        return '<button type="button" class="' + cls + '" data-opt-idx="' + i + '"' + (session.answered ? " disabled" : "") + ">" +
          '<span class="option-badge">' + (letters[i] || (i + 1)) + "</span>" +
          '<span class="option-text">' + esc(opt) + "</span>" +
          "</button>";
      }).join("");

      return visHtml + '<div class="options-grid">' + optsHtml + "</div>";
    }

    function renderDragMatch(q) {
      var qs = session.qState;
      var pairColors = ["#0EA5E9", "#10B981", "#F59E0B", "#8B5CF6", "#EC4899"];
      var leftHtml = qs.pairs.map(function (p, i) {
        var isMatched = Boolean(qs.matchedLeft[i]);
        var isSelected = qs.selected && qs.selected.side === "left" && qs.selected.idx === i;
        var style = isMatched ? ' style="border-color:' + pairColors[i % pairColors.length] + ';background:' + pairColors[i % pairColors.length] + '18"' : "";
        return '<button type="button" class="match-card' + (isMatched ? " is-matched" : "") + (isSelected ? " is-selected" : "") + '" data-match-side="left" data-match-idx="' + i + '"' + (isMatched ? " disabled" : "") + style + ">" +
          '<span class="match-text">' + esc(p.left) + "</span>" +
          (isMatched ? '<span class="match-check">✓</span>' : "") +
          "</button>";
      }).join("");

      var rightHtml = qs.rightItems.map(function (r, rIdx) {
        var isMatched = Boolean(qs.matchedRight[rIdx]);
        var isSelected = qs.selected && qs.selected.side === "right" && qs.selected.idx === rIdx;
        var matchedColorIdx = qs.pairColorMap[rIdx];
        var style = isMatched ? ' style="border-color:' + pairColors[matchedColorIdx % pairColors.length] + ';background:' + pairColors[matchedColorIdx % pairColors.length] + '18"' : "";
        return '<button type="button" class="match-card' + (isMatched ? " is-matched" : "") + (isSelected ? " is-selected" : "") + '" data-match-side="right" data-match-idx="' + rIdx + '"' + (isMatched ? " disabled" : "") + style + ">" +
          '<span class="match-text">' + esc(r.text) + "</span>" +
          (isMatched ? '<span class="match-check">✓</span>' : "") +
          "</button>";
      }).join("");

      return '<div class="match-instruction">Chạm chọn 1 thẻ bên trái rồi chạm thẻ tương ứng bên phải để ghép đôi:</div>' +
        '<div class="match-columns">' +
        '<div class="match-col">' + leftHtml + "</div>" +
        '<div class="match-col">' + rightHtml + "</div>" +
        "</div>";
    }

    function renderWordBuilder(q) {
      var qs = session.qState;
      var selectedSet = {};
      qs.selectedIndices.forEach(function (idx) { selectedSet[idx] = true; });

      var slotHtml = qs.selectedIndices.length === 0
        ? '<span class="wb-placeholder">Chạm vào các thẻ bên dưới để ghép theo đúng thứ tự...</span>'
        : qs.selectedIndices.map(function (tokIdx, pos) {
          var tok = qs.shuffledTokens[tokIdx];
          return '<button type="button" class="wb-chip is-placed" data-wb-remove-pos="' + pos + '"' + (session.answered ? " disabled" : "") + ">" +
            esc(tok ? tok.text : "") +
            "</button>";
        }).join("");

      var poolHtml = qs.shuffledTokens.map(function (tok, idx) {
        var used = Boolean(selectedSet[idx]);
        return '<button type="button" class="wb-chip' + (used ? " is-used" : "") + '" data-wb-pick-idx="' + idx + '"' + (used || session.answered ? " disabled" : "") + ">" +
          esc(tok.text) +
          "</button>";
      }).join("");

      var hintHtml = q.hint ? '<div class="wb-hint">💡 Gợi ý: ' + esc(q.hint) + "</div>" : "";
      var actionsHtml = session.answered ? "" : (
        '<div class="wb-actions">' +
        '<button type="button" class="btn btn-soft" id="btn-wb-clear"' + (qs.selectedIndices.length === 0 ? " disabled" : "") + ">Xóa hết</button>" +
        '<button type="button" class="btn btn-primary" id="btn-wb-check"' + (qs.selectedIndices.length < qs.shuffledTokens.length ? " disabled" : "") + ">Kiểm tra đáp án ✓</button>" +
        "</div>"
      );

      return hintHtml +
        '<div class="wb-tray" aria-label="Khay đáp án">' + slotHtml + "</div>" +
        '<div class="wb-pool" aria-label="Các mảnh từ">' + poolHtml + "</div>" +
        actionsHtml;
    }

    function renderSortBaskets(q) {
      var qs = session.qState;
      var baskets = Array.isArray(q.baskets) ? q.baskets : [
        { id: "a", label: "Nhóm 1", color: "#0EA5E9", emoji: "🧺" },
        { id: "b", label: "Nhóm 2", color: "#10B981", emoji: "🧺" }
      ];

      var unplacedHtml = qs.shuffledItems.map(function (item, idx) {
        if (qs.placements[idx]) return "";
        var isSel = qs.selectedItemIdx === idx;
        return '<button type="button" class="sort-item-chip' + (isSel ? " is-selected" : "") + '" draggable="true" data-sort-item="' + idx + '"' + (session.answered ? " disabled" : "") + ">" +
          esc(item.text) +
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
            itemsInBasket.push(
              '<button type="button" class="sort-item-chip in-basket' + markCls + '" data-sort-unplace="' + idx + '"' + (session.answered ? " disabled" : "") + ">" +
              esc(item.text) +
              (session.answered ? (item.bucket === b.id ? " ✓" : " ✕") : " ×") +
              "</button>"
            );
          }
        });
        return '<div class="sort-basket' + (qs.selectedItemIdx !== null ? " is-target-ready" : "") + '" data-basket-id="' + esc(b.id) + '" style="--basket-color:' + esc(b.color || "#0EA5E9") + '">' +
          '<div class="basket-header">' +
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
        '<button type="button" class="btn btn-primary" id="btn-sort-check"' + (allPlaced ? "" : " disabled") + ">Kiểm tra phân loại ✓</button>" +
        "</div>"
      ) : "";

      return '<div class="match-instruction">Chạm chọn 1 thẻ rồi chạm vào giỏ (hoặc kéo thẻ vào giỏ). Bấm thẻ trong giỏ để lấy ra:</div>' +
        '<div class="sort-pool">' + (unplacedHtml || '<span class="wb-placeholder">Tất cả thẻ đã vào giỏ! Hãy bấm kiểm tra bên dưới.</span>') + "</div>" +
        '<div class="sort-baskets-grid">' + basketsHtml + "</div>" +
        checkBtn;
    }

    function renderStoryChoice(q) {
      var choices = Array.isArray(q.choices) ? q.choices : [];
      var chosen = session.qState.chosenIdx;
      var choicesHtml = choices.map(function (c, i) {
        var cls = "story-choice-btn";
        if (session.answered) {
          if (c.correct) cls += " is-right";
          else if (i === chosen) cls += " is-wrong";
        }
        return '<button type="button" class="' + cls + '" data-story-idx="' + i + '"' + (session.answered ? " disabled" : "") + ">" +
          '<span class="story-choice-num">' + (i + 1) + "</span>" +
          '<span class="story-choice-text">' + esc(c.text) + "</span>" +
          "</button>";
      }).join("");

      return '<div class="story-box">' +
        '<div class="story-scene-badge">' + esc(q.sceneEmoji || "📖") + "</div>" +
        '<div class="story-body">' +
        '<div class="story-character">' + esc(q.character || "Tình huống") + "</div>" +
        '<p class="story-text">' + esc(q.story || "") + "</p>" +
        "</div>" +
        "</div>" +
        '<div class="story-choices">' + choicesHtml + "</div>";
    }

    function renderQuickMathPlay(q) {
      var visHtml = q.visual ? window.DaoVisuals.renderQuestionVisual(q.visual) : "";
      var val = session.qState.inputVal || "";
      var keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", ",", "0", "⌫"];
      var padHtml = keys.map(function (k) {
        return '<button type="button" class="qm-key" data-qm-key="' + esc(k) + '"' + (session.answered ? " disabled" : "") + ">" + esc(k) + "</button>";
      }).join("");

      return visHtml +
        '<div class="qm-expression-box">' + esc(q.expression || "") + "</div>" +
        '<div class="qm-input-row">' +
        '<input type="text" inputmode="decimal" class="qm-input" id="qm-input" value="' + esc(val) + '" placeholder="Nhập đáp án..."' + (session.answered ? " readonly" : "") + " />" +
        (q.unit ? '<span class="qm-unit">' + esc(q.unit) + "</span>" : "") +
        "</div>" +
        (session.answered ? "" : (
          '<div class="qm-keypad">' + padHtml + "</div>" +
          '<div class="wb-actions">' +
          '<button type="button" class="btn btn-soft" id="btn-qm-clear">Xóa</button>' +
          '<button type="button" class="btn btn-primary" id="btn-qm-check"' + (val.trim() === "" ? " disabled" : "") + ">Kiểm tra ✓</button>" +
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
        renderOwlBar(q) +
        '<div class="question-card">' +
        '<h2 class="question-prompt">' + esc(q.prompt || "") + "</h2>" +
        '<div class="question-body">' + renderQuestionBody(q) + "</div>" +
        renderFeedbackBox(q) +
        "</div>" +
        "</div>";

      container.innerHTML = html;
      bindEvents(q);
    }

    function bindEvents(q) {
      var exitBtn = document.getElementById("btn-exit-play");
      if (exitBtn) {
        exitBtn.onclick = function () {
          window.DaoAudio.playClick();
          window.DaoAudio.stopSpeech();
          if (config.onExit) config.onExit();
        };
      }

      var speakBtn = document.getElementById("btn-speak-q");
      if (speakBtn) {
        speakBtn.onclick = function () {
          window.DaoAudio.playClick();
          window.DaoAudio.speak(getSpeechText(q), q.lang || "vi", { force: true });
        };
      }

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

      // 1. quiz_visual
      container.querySelectorAll("[data-opt-idx]").forEach(function (btn) {
        btn.onclick = function () {
          if (session.answered) return;
          var idx = parseInt(btn.getAttribute("data-opt-idx"), 10);
          session.qState.chosenIdx = idx;
          var ok = idx === q.answer;
          var rightText = (q.options && q.options[q.answer]) || "";
          var explain = ok ? (q.explain || "") : ("Đáp án đúng là: <b>" + esc(rightText) + "</b>. " + esc(q.explain || ""));
          finishQuestion(ok, explain);
        };
      });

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
      var result = config.onComplete ? config.onComplete(session.correctCount, questions.length) : {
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
        '<div class="summary-stars">' + starIcons + "</div>" +
        '<h2 class="summary-title">' + (starsCount === 3 ? "Xuất sắc tuyệt đối! 🎉" : "Hoàn thành chặng học! 🌟") + "</h2>" +
        '<p class="summary-subtitle">' + esc(config.title || "") + "</p>" +
        '<div class="summary-stats">' +
        '<div class="summary-stat"><span class="stat-val">' + session.correctCount + "/" + questions.length + '</span><span class="stat-lbl">Câu trả lời đúng</span></div>' +
        '<div class="summary-stat"><span class="stat-val">+' + (result.starsAdded || 0) + ' ⭐</span><span class="stat-lbl">Sao Tri Thức</span></div>' +
        "</div>" +
        badgesHtml +
        '<div class="summary-actions">' +
        '<button type="button" class="btn btn-soft" id="btn-replay-stage">Chơi lại để ôn tập 🔄</button>' +
        '<button type="button" class="btn btn-primary" id="btn-finish-stage">Tiếp tục hành trình →</button>' +
        "</div>" +
        "</div>";

      var replayBtn = document.getElementById("btn-replay-stage");
      if (replayBtn) {
        replayBtn.onclick = function () {
          window.DaoAudio.playClick();
          startStage(config);
        };
      }
      var finishBtn = document.getElementById("btn-finish-stage");
      if (finishBtn) {
        finishBtn.onclick = function () {
          window.DaoAudio.playClick();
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

(function () {
  "use strict";

  var audioCtx = null;
  var currentAudio = null;
  var speechToken = 0;
  var speakingState = false;
  var speechListeners = [];
  var emojiUnicodeRegex = null;

  try {
    emojiUnicodeRegex = new RegExp("[\\u{1F300}-\\u{1FAFF}\\u{2600}-\\u{27BF}]", "gu");
  } catch (e) {
    emojiUnicodeRegex = null;
  }

  var MALE_AUTO_SUBJECTS = [
    "toan",
    "khoa_hoc",
    "lich_su_dia_li",
    "tin_hoc_cong_nghe",
    "lifeskills",
    "the_chat"
  ];

  function getContext() {
    var Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    if (!audioCtx) {
      try {
        audioCtx = new Ctx();
      } catch (e) {
        return null;
      }
    }
    if (audioCtx && audioCtx.state === "suspended") {
      try {
        audioCtx.resume();
      } catch (e) {
        // Ignore resume failure
      }
    }
    return audioCtx;
  }

  function isSoundEnabled() {
    return !(window.DaoState && window.DaoState.get().soundOn === false);
  }

  function playTone(freqStart, freqEnd, duration, type, gainVal, delay) {
    if (!isSoundEnabled()) return;
    var ctx = getContext();
    if (!ctx) return;

    var startAt = ctx.currentTime + (delay || 0);
    var osc = ctx.createOscillator();
    var gain = ctx.createGain();
    osc.type = type || "sine";
    osc.frequency.setValueAtTime(freqStart, startAt);
    if (freqEnd && freqEnd !== freqStart) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), startAt + duration);
    }

    gain.gain.setValueAtTime(0.0001, startAt);
    gain.gain.exponentialRampToValueAtTime(gainVal || 0.14, startAt + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, startAt + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(startAt);
    osc.stop(startAt + duration + 0.02);
  }

  function playClick() {
    playTone(540, 720, 0.065, "sine", 0.09, 0);
  }

  function playPop() {
    playTone(420, 660, 0.08, "triangle", 0.1, 0);
  }

  function playCorrect() {
    playTone(523.25, 523.25, 0.11, "triangle", 0.14, 0);
    playTone(659.25, 659.25, 0.12, "triangle", 0.14, 0.09);
    playTone(783.99, 783.99, 0.2, "triangle", 0.16, 0.18);
  }

  function playWrong() {
    playTone(330, 290, 0.14, "sine", 0.11, 0);
    playTone(277, 240, 0.18, "sine", 0.1, 0.12);
  }

  function playUnlock() {
    playTone(587.33, 587.33, 0.1, "sine", 0.13, 0);
    playTone(739.99, 739.99, 0.1, "sine", 0.13, 0.08);
    playTone(880.0, 880.0, 0.14, "sine", 0.15, 0.16);
    playTone(1174.66, 1174.66, 0.25, "triangle", 0.14, 0.24);
  }

  function playCoin() {
    playTone(987.77, 987.77, 0.08, "sine", 0.12, 0);
    playTone(1318.51, 1318.51, 0.22, "sine", 0.13, 0.07);
  }

  function playWin() {
    var notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
    var times = [0, 0.1, 0.2, 0.3, 0.44, 0.56];
    var durs = [0.1, 0.1, 0.1, 0.14, 0.12, 0.36];
    for (var i = 0; i < notes.length; i++) {
      playTone(notes[i], notes[i], durs[i], "triangle", 0.15, times[i]);
    }
  }

  function cleanSpeechText(text) {
    if (!text) return "";
    var str = String(text);
    if (emojiUnicodeRegex) {
      str = str.replace(emojiUnicodeRegex, " ");
    } else {
      str = str
        .replace(/[\uD83C-\uDBFF][\uDC00-\uDFFF]/g, " ")
        .replace(/[\u2600-\u27BF]/g, " ");
    }
    return str.replace(/\s+/g, " ").trim();
  }

  function encodeUtf8Bytes(str) {
    if (typeof TextEncoder !== "undefined") {
      return new TextEncoder().encode(str);
    }
    var bytes = [];
    for (var i = 0; i < str.length; i++) {
      var cp = str.charCodeAt(i);
      if (cp < 0x80) {
        bytes.push(cp);
      } else if (cp < 0x800) {
        bytes.push(0xc0 | (cp >> 6), 0x80 | (cp & 0x3f));
      } else if (cp >= 0xd800 && cp <= 0xdbff && i + 1 < str.length) {
        var next = str.charCodeAt(i + 1);
        if (next >= 0xdc00 && next <= 0xdfff) {
          var full = ((cp - 0xd800) << 10) + (next - 0xdc00) + 0x10000;
          bytes.push(
            0xf0 | (full >> 18),
            0x80 | ((full >> 12) & 0x3f),
            0x80 | ((full >> 6) & 0x3f),
            0x80 | (full & 0x3f)
          );
          i += 1;
        } else {
          bytes.push(0xef, 0xbf, 0xbd);
        }
      } else {
        bytes.push(0xe0 | (cp >> 12), 0x80 | ((cp >> 6) & 0x3f), 0x80 | (cp & 0x3f));
      }
    }
    return bytes;
  }

  function fnv1aHex(str) {
    var bytes = encodeUtf8Bytes(cleanSpeechText(str));
    var h = 0x811c9dc5;
    for (var i = 0; i < bytes.length; i++) {
      h ^= bytes[i];
      h = Math.imul(h, 0x01000193);
    }
    return (h >>> 0).toString(16).padStart(8, "0");
  }

  function getVoiceState() {
    return (window.DaoState && window.DaoState.get()) || {};
  }

  function resolveVoicePack(options) {
    var opts = options || {};
    var st = getVoiceState();
    var preset = st.voicePreset || "auto";
    if (preset === "female") return "female";
    if (preset === "male") return "male";

    var gradeId = Number(opts.gradeId) || 0;
    var subjectId = opts.subjectId || "";
    if (
      opts.role === "owl" ||
      MALE_AUTO_SUBJECTS.indexOf(subjectId) !== -1 ||
      (gradeId >= 4 && subjectId !== "tieng_anh" && subjectId !== "tieng_viet")
    ) {
      return "male";
    }
    return "female";
  }

  function resolvePackWithManifest(hash, options) {
    var preferred = resolveVoicePack(options);
    var manifest = window.DAO_VOICE_MANIFEST;
    if (!manifest || typeof manifest !== "object") {
      return preferred;
    }
    if (manifest[preferred] && manifest[preferred][hash]) {
      return preferred;
    }
    var fallback = preferred === "male" ? "female" : "male";
    if (manifest[fallback] && manifest[fallback][hash]) {
      return fallback;
    }
    return preferred;
  }

  function notifySpeechListeners(next) {
    for (var i = 0; i < speechListeners.length; i++) {
      try {
        speechListeners[i](next);
      } catch (e) {
        // Isolate listener error
      }
    }
  }

  function setSpeaking(next) {
    var val = Boolean(next);
    if (speakingState === val) return;
    speakingState = val;
    notifySpeechListeners(val);
  }

  function isSpeaking() {
    return Boolean(speakingState && currentAudio);
  }

  function onSpeechStateChange(cb) {
    if (typeof cb === "function") {
      speechListeners.push(cb);
    }
    return function () {
      speechListeners = speechListeners.filter(function (fn) {
        return fn !== cb;
      });
    };
  }

  function stopSpeech() {
    speechToken += 1;
    if (currentAudio) {
      try {
        currentAudio.onended = null;
        currentAudio.onerror = null;
        currentAudio.pause();
        currentAudio.currentTime = 0;
      } catch (e) {
        // Ignore stop failure
      }
      currentAudio = null;
    }
    setSpeaking(false);
  }

  function playVoiceFile(url, playbackRate) {
    if (typeof Audio === "undefined") {
      setSpeaking(false);
      return false;
    }

    var token = ++speechToken;
    var rate = Number(playbackRate) || 1.0;
    var audio = new Audio(url);
    currentAudio = audio;
    audio.playbackRate = rate;

    function finishIfCurrent() {
      if (token !== speechToken) return;
      if (currentAudio === audio) {
        currentAudio = null;
      }
      setSpeaking(false);
    }

    audio.onended = finishIfCurrent;
    audio.onerror = finishIfCurrent;
    audio.onloadedmetadata = function () {
      if (token === speechToken) {
        try {
          audio.playbackRate = rate;
        } catch (e) {
          // Ignore playbackRate assignment error
        }
      }
    };

    setSpeaking(true);
    try {
      var playPromise = audio.play();
      if (playPromise && typeof playPromise.then === "function") {
        playPromise.then(function () {
          if (token === speechToken) {
            try {
              audio.playbackRate = rate;
            } catch (e) {
              // Ignore
            }
          }
        }).catch(function (err) {
          if (err && err.name === "NotAllowedError") {
            finishIfCurrent();
            return;
          }
          finishIfCurrent();
        });
      }
      return true;
    } catch (e) {
      finishIfCurrent();
      return false;
    }
  }

  function speak(text, lang, options) {
    var opts = options || {};
    if (!opts.force && !isSoundEnabled()) return false;
    var cleaned = cleanSpeechText(text);
    if (!cleaned) return false;

    stopSpeech();

    var hash = fnv1aHex(cleaned);
    var pack = resolvePackWithManifest(hash, opts);
    var st = getVoiceState();
    var speed = Number(st.voiceSpeed) || 1.0;
    var url = "./assets/voices/" + pack + "/" + hash + ".mp3";
    return playVoiceFile(url, speed);
  }

  function playDemo(preset, lang) {
    var st = getVoiceState();
    var chosen = preset || st.voicePreset || "auto";
    var pack = chosen === "male" ? "male" : "female";
    var targetLang = lang === "en" ? "en" : "vi";
    var demoKey = "demo_" + targetLang;
    var manifest = window.DAO_VOICE_MANIFEST;
    if (manifest && (!manifest[pack] || !manifest[pack][demoKey])) {
      var alt = pack === "male" ? "female" : "male";
      if (manifest[alt] && manifest[alt][demoKey]) {
        pack = alt;
      }
    }
    var speed = Number(st.voiceSpeed) || 1.0;

    stopSpeech();
    var url = "./assets/voices/" + pack + "/" + demoKey + ".mp3";
    return playVoiceFile(url, speed);
  }

  function getVoiceMeta(options) {
    var opts = options || {};
    var st = getVoiceState();
    var preset = st.voicePreset || "auto";
    var actualPack = resolveVoicePack(opts);
    var isEn = opts.lang === "en";
    var label = "";

    if (actualPack === "male") {
      label = isEn ? "Chú Andrew (AI)" : "Bác Cú Nam Minh (AI)";
    } else {
      label = isEn ? "Cô Ava (AI)" : "Cô Hoài My (AI)";
    }

    return {
      preset: preset,
      actualPack: actualPack,
      label: label
    };
  }

  window.DaoAudio = {
    playClick: playClick,
    playPop: playPop,
    playCorrect: playCorrect,
    playWrong: playWrong,
    playUnlock: playUnlock,
    playCoin: playCoin,
    playWin: playWin,
    cleanSpeechText: cleanSpeechText,
    fnv1aHex: fnv1aHex,
    resolveVoicePack: resolveVoicePack,
    getVoiceMeta: getVoiceMeta,
    isSpeaking: isSpeaking,
    onSpeechStateChange: onSpeechStateChange,
    playDemo: playDemo,
    speak: speak,
    stopSpeech: stopSpeech
  };
})();

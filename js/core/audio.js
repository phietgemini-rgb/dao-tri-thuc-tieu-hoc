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

  function getSharedAudioPrefs() {
    try {
      var raw = JSON.parse(localStorage.getItem("dao_audio_settings_v1") || "{}");
      return raw && typeof raw === "object" ? raw : {};
    } catch (e) {
      return {};
    }
  }

  function isSoundEnabled() {
    var prefs = getSharedAudioPrefs();
    if (prefs.muted === true) return false;
    return !(window.DaoState && window.DaoState.get().soundOn === false);
  }

  function playTone(freqStart, freqEnd, duration, type, gainVal, delay) {
    if (!isSoundEnabled()) return;
    var ctx = getContext();
    if (!ctx) return;

    var startAt = ctx.currentTime + (delay || 0);
    var osc = ctx.createOscillator();
    var gain = ctx.createGain();
    var prefs = getSharedAudioPrefs();
    var sfxScale = typeof prefs.sfxVol === "number" ? Math.max(0, Math.min(1, prefs.sfxVol)) / 0.65 : 1;
    var baseGain = (gainVal || 0.14) * sfxScale;
    if (speakingState) baseGain = baseGain * 0.32;
    osc.type = type || "sine";
    osc.frequency.setValueAtTime(freqStart, startAt);
    if (freqEnd && freqEnd !== freqStart) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), startAt + duration);
    }

    gain.gain.setValueAtTime(0.0001, startAt);
    gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, baseGain), startAt + 0.012);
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

  // Chỉ tìm đúng lời đọc của đề hiện tại. Tệp dự phòng phải cùng nội dung.
  function voiceSources(key, preferred) {
    var manifest = window.DAO_VOICE_MANIFEST;
    var packs = [preferred, preferred === "male" ? "female" : "male"];
    var urls = [];
    packs.forEach(function (pack) {
      var entry = manifest ? (manifest[pack] || {})[key] : 1;
      if (!entry) return;
      var file = typeof entry === "string" ? entry : key;
      urls.push("./assets/voices/" + pack + "/" + file + ".mp3");
    });
    return urls;
  }

  function playVoice(key, preferred, manual) {
    stopSpeech();
    var urls = voiceSources(key, preferred);
    var token = speechToken;
    var speed = Number(getVoiceState().voiceSpeed) || 1;
    function fail() {
      if (token !== speechToken) return false;
      currentAudio = null;
      setSpeaking(false);
      if (manual) window.dispatchEvent(new Event("dao-voice-error"));
      return false;
    }
    function next() {
      if (token !== speechToken) return false;
      if (!urls.length || typeof Audio === "undefined") return fail();
      var audio = new Audio(urls.shift());
      var prefs = getSharedAudioPrefs();
      if (typeof prefs.voiceVol === "number") {
        audio.volume = Math.max(0, Math.min(1, prefs.voiceVol));
      }
      currentAudio = audio;
      function active() {
        return token === speechToken && currentAudio === audio;
      }
      function retry(error) {
        if (!active()) return;
        audio.onended = audio.onerror = audio.onloadedmetadata = null;
        currentAudio = null;
        if (error && (error.name === "NotAllowedError" || error.name === "AbortError")) fail();
        else next();
      }
      audio.onended = function () {
        if (!active()) return;
        currentAudio = null;
        setSpeaking(false);
      };
      audio.onerror = retry;
      audio.onloadedmetadata = function () { if (active()) audio.playbackRate = speed; };
      audio.playbackRate = speed;
      setSpeaking(true);
      try {
        var playing = audio.play();
        if (playing && playing.catch) playing.catch(retry);
      } catch (err) { retry(err); }
      return true;
    }
    return next();
  }

  function speak(text, lang, options) {
    var opts = options || {};
    if (!opts.force && !isSoundEnabled()) return false;
    var cleaned = cleanSpeechText(text);
    if (!cleaned) return false;
    var key = fnv1aHex(cleaned);
    var manifest = window.DAO_VOICE_MANIFEST;
    if (manifest) {
      var hasFemale = Boolean(manifest.female && manifest.female[key]);
      var hasMale = Boolean(manifest.male && manifest.male[key]);
      if (!hasFemale && !hasMale) {
        stopSpeech();
        return false;
      }
    }
    return playVoice(key, resolveVoicePack(opts), opts.force);
  }

  function playDemo(preset, lang) {
    var chosen = preset || getVoiceState().voicePreset || "auto";
    return playVoice(lang === "en" ? "demo_en" : "demo_vi", chosen === "male" ? "male" : "female", true);
  }


  function sayPiece(label, subjectId) {
    var manifest = window.DAO_VOICE_MANIFEST;
    var key = manifest && manifest.cues && manifest.cues[label];
    if (typeof key !== "string" || !isSoundEnabled()) return false;
    return playVoice(key, resolveVoicePack({ subjectId: subjectId }), false);
  }

  function getVoiceMeta(options) {
    var opts = options || {};
    var st = getVoiceState();
    var preset = st.voicePreset || "auto";
    var actualPack = resolveVoicePack(opts);
    var isEn = opts.lang === "en";
    var label = "";

    if (actualPack === "male") {
      label = isEn ? "Chú Andrew (AI)" : "Điềm Đạm (AI)";
    } else {
      label = isEn ? "Cô Ava (AI)" : "Cô giáo (AI)";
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
    sayPiece: sayPiece,
    speak: speak,
    stopSpeech: stopSpeech
  };
})();

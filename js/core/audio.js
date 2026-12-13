(function () {
  "use strict";

  var audioCtx = null;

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
    return String(text)
      .replace(/[\u{1F300}-\u{1FAFF}]/gu, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function findBestVoice(langCode) {
    try {
      if (!window.speechSynthesis || typeof window.speechSynthesis.getVoices !== "function") {
        return null;
      }
      var voices = window.speechSynthesis.getVoices() || [];
      var target = langCode.toLowerCase();
      var prefix = target.split("-")[0];
      var exact = null;
      var partial = null;
      for (var i = 0; i < voices.length; i++) {
        var vLang = (voices[i].lang || "").toLowerCase();
        if (vLang === target) {
          exact = voices[i];
          break;
        }
        if (!partial && vLang.indexOf(prefix) === 0) {
          partial = voices[i];
        }
      }
      return exact || partial;
    } catch (e) {
      return null;
    }
  }

  function stopSpeech() {
    try {
      if ("speechSynthesis" in window && window.speechSynthesis && typeof window.speechSynthesis.cancel === "function") {
        window.speechSynthesis.cancel();
      }
    } catch (e) {
      // Ignore speech errors
    }
  }

  function speak(text, lang, options) {
    var opts = options || {};
    if (!opts.force && !isSoundEnabled()) return false;
    var cleaned = cleanSpeechText(text);
    if (!cleaned) return false;

    try {
      if (!("speechSynthesis" in window) || typeof window.SpeechSynthesisUtterance !== "function") {
        return false;
      }
      window.speechSynthesis.cancel();
      var utt = new window.SpeechSynthesisUtterance(cleaned);
      var targetLang = lang === "en" ? "en-US" : "vi-VN";
      utt.lang = targetLang;
      utt.rate = lang === "en" ? 0.86 : 0.94;
      utt.pitch = 1.05;
      var voice = findBestVoice(targetLang);
      if (voice) utt.voice = voice;
      window.speechSynthesis.speak(utt);
      return true;
    } catch (e) {
      return false;
    }
  }

  window.DaoAudio = {
    playClick: playClick,
    playPop: playPop,
    playCorrect: playCorrect,
    playWrong: playWrong,
    playUnlock: playUnlock,
    playCoin: playCoin,
    playWin: playWin,
    speak: speak,
    stopSpeech: stopSpeech
  };
})();

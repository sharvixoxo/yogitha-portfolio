/**
 * Lightweight 100% original Web Audio API 16-bit style SFX synthesizer.
 * Zero external files, zero copyrighted sounds.
 */
(function () {
  let ctx = null;
  let muted = localStorage.getItem("yogitha_sfx_muted") === "1";

  function ensureCtx() {
    if (muted) return null;
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      ctx = new AudioCtx();
    }
    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function tone(freqStart, freqEnd, duration, type = "square", volume = 0.06, delay = 0) {
    const audio = ensureCtx();
    if (!audio) return;
    const now = audio.currentTime + delay;
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, now);
    if (freqEnd !== freqStart) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), now + duration);
    }
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(audio.destination);
    osc.start(now);
    osc.stop(now + duration + 0.01);
  }

  window.RetroSFX = {
    isMuted() {
      return muted;
    },
    toggleMute() {
      muted = !muted;
      localStorage.setItem("yogitha_sfx_muted", muted ? "1" : "0");
      if (!muted) tone(520, 680, 0.07, "square", 0.05);
      return muted;
    },
    click() {
      tone(520, 390, 0.06, "square", 0.045);
    },
    start() {
      tone(392, 392, 0.08, "square", 0.055, 0);
      tone(523, 523, 0.08, "square", 0.055, 0.07);
      tone(659, 784, 0.14, "square", 0.06, 0.14);
    },
    select() {
      tone(587, 784, 0.09, "triangle", 0.08, 0);
      tone(880, 1046, 0.12, "triangle", 0.07, 0.07);
    },
    jump() {
      tone(240, 560, 0.11, "square", 0.045);
    },
    block() {
      tone(660, 660, 0.07, "triangle", 0.08, 0);
      tone(990, 1180, 0.14, "triangle", 0.075, 0.06);
    }
  };
})();

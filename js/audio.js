/* ==========================================================================
   NAVYA WEB AUDIO + BACKGROUND MUSIC ENGINE
   Background music + existing interactive SFX
   ========================================================================== */

class NavyaAudioEngine {
  constructor() {
    this.ctx = null;

    // ================================================================
    // AUDIO STARTS ENABLED
    // ================================================================
    this.isMuted = false;

    // Existing SFX
    this.sfxGain = null;

    // Existing ambient synthesizer
    this.ambientGain = null;
    this.ambientOscillators = [];
    this.isAmbientPlaying = false;

    // Background music
    this.music = null;
    this.musicStarted = false;
  }

  /* ==================================================================
     INITIALIZE AUDIO ENGINE
     ================================================================== */

  init() {
    if (this.ctx || this.music) return;

    const AudioContext =
      window.AudioContext || window.webkitAudioContext;

    // Create Web Audio context
    if (AudioContext) {
      this.ctx = new AudioContext();
    }

    /* ================================================================
       BACKGROUND MUSIC
       ================================================================ */

    // calmmusic.mp3 is inside the js folder
    this.music = new Audio("js/calmmusic.mp3");

    this.music.loop = true;
    this.music.preload = "auto";
    this.music.volume = 0.15;

    /* ================================================================
       EXISTING WEB AUDIO SYSTEM
       ================================================================ */

    if (this.ctx) {

      this.ambientGain =
        this.ctx.createGain();

      this.ambientGain.gain.setValueAtTime(
        0.001,
        this.ctx.currentTime
      );

      this.ambientGain.connect(
        this.ctx.destination
      );

      this.sfxGain =
        this.ctx.createGain();

      this.sfxGain.gain.setValueAtTime(
        0.3,
        this.ctx.currentTime
      );

      this.sfxGain.connect(
        this.ctx.destination
      );
    }
  }

  /* ==================================================================
     START BACKGROUND MUSIC
     ================================================================== */

  async startMusic() {

    this.init();

    if (
      !this.music ||
      this.isMuted
    ) {
      return;
    }

    try {

      this.music.volume = 0.15;

      const playPromise =
        this.music.play();

      if (playPromise !== undefined) {
        await playPromise;
      }

      this.musicStarted = true;

      console.log(
        "🎵 NAVYA background music started."
      );

    } catch (error) {

      console.log(
        "Autoplay was blocked by the browser."
      );

      console.log(
        "Waiting for first user interaction..."
      );

      this.musicStarted = false;

      this.enableInteractionFallback();
    }
  }

  /* ==================================================================
     AUTOPLAY FALLBACK
     ================================================================== */

  enableInteractionFallback() {

    const startAfterInteraction =
      async () => {

        if (
          this.musicStarted ||
          this.isMuted ||
          !this.music
        ) {
          return;
        }

        try {

          await this.music.play();

          this.musicStarted = true;

          console.log(
            "🎵 NAVYA music started after interaction."
          );

          document.removeEventListener(
            "click",
            startAfterInteraction
          );

          document.removeEventListener(
            "touchstart",
            startAfterInteraction
          );

          document.removeEventListener(
            "keydown",
            startAfterInteraction
          );

        } catch (error) {

          console.warn(
            "Background music could not start:",
            error
          );
        }
      };

    document.addEventListener(
      "click",
      startAfterInteraction,
      { once: true }
    );

    document.addEventListener(
      "touchstart",
      startAfterInteraction,
      { once: true }
    );

    document.addEventListener(
      "keydown",
      startAfterInteraction,
      { once: true }
    );
  }

  /* ==================================================================
     TOGGLE SOUND
     ================================================================== */

  async toggleSound() {

    this.init();

    /* ================================================================
       RESUME WEB AUDIO
       ================================================================ */

    if (this.ctx) {

      try {

        if (
          this.ctx.state === "suspended"
        ) {

          await this.ctx.resume();

        }

      } catch (error) {

        console.warn(
          "AudioContext could not resume:",
          error
        );
      }
    }

    /* ================================================================
       SWITCH MUTED STATE
       ================================================================ */

    this.isMuted =
      !this.isMuted;

    const now =
      this.ctx
        ? this.ctx.currentTime
        : 0;

    /* ================================================================
       SOUND ON
       ================================================================ */

    if (!this.isMuted) {

      /* --------------------------------------------------------------
         Start ambient synthesizer
         -------------------------------------------------------------- */

      if (this.ctx) {

        this.startAmbient();

        this.ambientGain.gain.cancelScheduledValues(
          now
        );

        this.ambientGain.gain.setValueAtTime(
          this.ambientGain.gain.value,
          now
        );

        this.ambientGain.gain.linearRampToValueAtTime(
          0.12,
          now + 1.5
        );
      }

      /* --------------------------------------------------------------
         Start background music
         -------------------------------------------------------------- */

      if (this.music) {

        this.music.volume = 0;

        const playPromise =
          this.music.play();

        if (
          playPromise !== undefined
        ) {

          playPromise.catch(
            error => {

              console.warn(
                "Background music could not start:",
                error
              );

            }
          );
        }

        this.musicStarted = true;

        this.fadeMusic(
          0.15,
          1800
        );
      }

    }

    /* ================================================================
       SOUND OFF
       ================================================================ */

    else {

      if (this.ctx) {

        this.ambientGain.gain.cancelScheduledValues(
          now
        );

        this.ambientGain.gain.linearRampToValueAtTime(
          0.0001,
          now + 1
        );
      }

      this.fadeMusic(
        0,
        1000
      );
    }

    return !this.isMuted;
  }

  /* ==================================================================
     BACKGROUND MUSIC FADE
     ================================================================== */

  fadeMusic(
    targetVolume,
    duration
  ) {

    if (!this.music) {
      return;
    }

    const startVolume =
      this.music.volume;

    const startTime =
      performance.now();

    const animate =
      currentTime => {

        const elapsed =
          currentTime -
          startTime;

        const progress =
          Math.min(
            elapsed / duration,
            1
          );

        /* ------------------------------------------------------------
           Smooth easing
           ------------------------------------------------------------ */

        const eased =
          progress < 0.5
            ? 2 * progress * progress
            : 1 -
              Math.pow(
                -2 * progress + 2,
                2
              ) / 2;

        this.music.volume =
          startVolume +
          (
            targetVolume -
            startVolume
          ) * eased;

        if (
          progress < 1
        ) {

          requestAnimationFrame(
            animate
          );

        } else if (
          targetVolume === 0
        ) {

          this.music.pause();

          this.musicStarted = false;
        }
      };

    requestAnimationFrame(
      animate
    );
  }

  /* ==================================================================
     EXISTING AMBIENT SYNTHESIZER
     ================================================================== */

  startAmbient() {

    if (
      this.isAmbientPlaying ||
      !this.ctx
    ) {
      return;
    }

    this.isAmbientPlaying = true;

    const baseFreqs = [
      146.83,
      220.00,
      293.66,
      370.00
    ];

    baseFreqs.forEach(
      (freq, index) => {

        const osc =
          this.ctx.createOscillator();

        const gain =
          this.ctx.createGain();

        const filter =
          this.ctx.createBiquadFilter();

        osc.type =
          index % 2 === 0
            ? "sine"
            : "triangle";

        osc.frequency.setValueAtTime(
          freq,
          this.ctx.currentTime
        );

        filter.type =
          "lowpass";

        filter.frequency.setValueAtTime(
          600,
          this.ctx.currentTime
        );

        gain.gain.setValueAtTime(
          0.08 / (index + 1),
          this.ctx.currentTime
        );

        osc.connect(filter);

        filter.connect(gain);

        gain.connect(
          this.ambientGain
        );

        osc.start();

        this.ambientOscillators.push({
          osc,
          gain
        });
      }
    );
  }

  /* ==================================================================
     SFX — CLICK
     ================================================================== */

  playClick() {

    if (
      this.isMuted ||
      !this.ctx
    ) {
      return;
    }

    try {

      const osc =
        this.ctx.createOscillator();

      const gain =
        this.ctx.createGain();

      osc.type =
        "sine";

      osc.frequency.setValueAtTime(
        800,
        this.ctx.currentTime
      );

      osc.frequency.exponentialRampToValueAtTime(
        300,
        this.ctx.currentTime + 0.05
      );

      gain.gain.setValueAtTime(
        0.15,
        this.ctx.currentTime
      );

      gain.gain.exponentialRampToValueAtTime(
        0.001,
        this.ctx.currentTime + 0.05
      );

      osc.connect(gain);

      gain.connect(
        this.sfxGain
      );

      osc.start();

      osc.stop(
        this.ctx.currentTime + 0.06
      );

    } catch (e) {}
  }

  /* ==================================================================
     SFX — QUIZ CORRECT
     ================================================================== */

  playCorrect() {

    if (
      this.isMuted ||
      !this.ctx
    ) {
      return;
    }

    try {

      const notes = [
        523.25,
        659.25,
        783.99,
        1046.50
      ];

      notes.forEach(
        (freq, i) => {

          const start =
            this.ctx.currentTime +
            i * 0.08;

          const osc =
            this.ctx.createOscillator();

          const gain =
            this.ctx.createGain();

          osc.type =
            "triangle";

          osc.frequency.setValueAtTime(
            freq,
            start
          );

          gain.gain.setValueAtTime(
            0,
            start
          );

          gain.gain.linearRampToValueAtTime(
            0.2,
            start + 0.02
          );

          gain.gain.exponentialRampToValueAtTime(
            0.001,
            start + 0.4
          );

          osc.connect(gain);

          gain.connect(
            this.sfxGain
          );

          osc.start(start);

          osc.stop(
            start + 0.45
          );
        }
      );

    } catch (e) {}
  }

  /* ==================================================================
     SFX — QUIZ WRONG
     ================================================================== */

  playWrong() {

    if (
      this.isMuted ||
      !this.ctx
    ) {
      return;
    }

    try {

      const osc =
        this.ctx.createOscillator();

      const gain =
        this.ctx.createGain();

      osc.type =
        "sawtooth";

      osc.frequency.setValueAtTime(
        160,
        this.ctx.currentTime
      );

      osc.frequency.exponentialRampToValueAtTime(
        70,
        this.ctx.currentTime + 0.3
      );

      gain.gain.setValueAtTime(
        0.2,
        this.ctx.currentTime
      );

      gain.gain.exponentialRampToValueAtTime(
        0.001,
        this.ctx.currentTime + 0.35
      );

      osc.connect(gain);

      gain.connect(
        this.sfxGain
      );

      osc.start();

      osc.stop(
        this.ctx.currentTime + 0.36
      );

    } catch (e) {}
  }

  /* ==================================================================
     SFX — GAME JUMP
     ================================================================== */

  playJump() {

    if (
      this.isMuted ||
      !this.ctx
    ) {
      return;
    }

    try {

      const osc =
        this.ctx.createOscillator();

      const gain =
        this.ctx.createGain();

      osc.type =
        "sine";

      osc.frequency.setValueAtTime(
        240,
        this.ctx.currentTime
      );

      osc.frequency.exponentialRampToValueAtTime(
        620,
        this.ctx.currentTime + 0.15
      );

      gain.gain.setValueAtTime(
        0.2,
        this.ctx.currentTime
      );

      gain.gain.exponentialRampToValueAtTime(
        0.001,
        this.ctx.currentTime + 0.15
      );

      osc.connect(gain);

      gain.connect(
        this.sfxGain
      );

      osc.start();

      osc.stop(
        this.ctx.currentTime + 0.16
      );

    } catch (e) {}
  }

  /* ==================================================================
     SFX — GAME COLLECT
     ================================================================== */

  playCollect() {

    if (
      this.isMuted ||
      !this.ctx
    ) {
      return;
    }

    try {

      const osc =
        this.ctx.createOscillator();

      const gain =
        this.ctx.createGain();

      osc.type =
        "sine";

      osc.frequency.setValueAtTime(
        987.77,
        this.ctx.currentTime
      );

      osc.frequency.setValueAtTime(
        1318.51,
        this.ctx.currentTime + 0.06
      );

      gain.gain.setValueAtTime(
        0.18,
        this.ctx.currentTime
      );

      gain.gain.exponentialRampToValueAtTime(
        0.001,
        this.ctx.currentTime + 0.2
      );

      osc.connect(gain);

      gain.connect(
        this.sfxGain
      );

      osc.start();

      osc.stop(
        this.ctx.currentTime + 0.21
      );

    } catch (e) {}
  }

  /* ==================================================================
     SFX — GAME OVER
     ================================================================== */

  playGameOver() {

    if (
      this.isMuted ||
      !this.ctx
    ) {
      return;
    }

    try {

      const freqs = [
        350,
        280,
        220,
        150
      ];

      freqs.forEach(
        (freq, idx) => {

          const start =
            this.ctx.currentTime +
            idx * 0.1;

          const osc =
            this.ctx.createOscillator();

          const gain =
            this.ctx.createGain();

          osc.type =
            "sawtooth";

          osc.frequency.setValueAtTime(
            freq,
            start
          );

          gain.gain.setValueAtTime(
            0.2,
            start
          );

          gain.gain.exponentialRampToValueAtTime(
            0.001,
            start + 0.2
          );

          osc.connect(gain);

          gain.connect(
            this.sfxGain
          );

          osc.start(start);

          osc.stop(
            start + 0.22
          );
        }
      );

    } catch (e) {}
  }
}


/* ==========================================================================
   GLOBAL NAVYA AUDIO ENGINE
   ========================================================================== */

window.navyaAudio =
  new NavyaAudioEngine();


/* ==========================================================================
   AUTOMATIC AUDIO STARTUP
   ========================================================================== */

window.addEventListener(
  "DOMContentLoaded",
  async () => {

    console.log(
      "🎧 NAVYA Audio Engine initializing..."
    );

    /* ================================================================
       INITIALIZE EVERYTHING
       ================================================================ */

    window.navyaAudio.init();

    /* ================================================================
       START AMBIENT SYNTHESIZER
       ================================================================ */

    if (
      window.navyaAudio.ctx &&
      !window.navyaAudio.isMuted
    ) {

      try {

        window.navyaAudio.startAmbient();

      } catch (error) {

        console.warn(
          "Ambient audio could not start:",
          error
        );
      }
    }

    /* ================================================================
       START BACKGROUND MUSIC
       ================================================================ */

    try {

      await window.navyaAudio.startMusic();

    } catch (error) {

      console.warn(
        "Automatic music start failed:",
        error
      );
    }

    /* ================================================================
       UNLOCK WEB AUDIO ON FIRST INTERACTION
       ================================================================ */

    const resumeAudio =
      async () => {

        if (
          !window.navyaAudio.ctx
        ) {
          return;
        }

        try {

          if (
            window.navyaAudio.ctx.state ===
            "suspended"
          ) {

            await window.navyaAudio.ctx.resume();

            console.log(
              "🔊 NAVYA Web Audio unlocked."
            );
          }

          /* ----------------------------------------------------------
             If browser blocked music earlier, try again
             ---------------------------------------------------------- */

          if (
            !window.navyaAudio.isMuted &&
            window.navyaAudio.music &&
            !window.navyaAudio.musicStarted
          ) {

            try {

              await window.navyaAudio.music.play();

              window.navyaAudio.musicStarted =
                true;

              console.log(
                "🎵 NAVYA music started after interaction."
              );

            } catch (error) {

              console.warn(
                "Music still blocked:",
                error
              );
            }
          }

        } catch (error) {

          console.warn(
            "Could not resume audio:",
            error
          );
        }
      };

    document.addEventListener(
      "click",
      resumeAudio,
      { passive: true }
    );

    document.addEventListener(
      "touchstart",
      resumeAudio,
      { passive: true }
    );

    document.addEventListener(
      "keydown",
      resumeAudio,
      { passive: true }
    );

  }
);
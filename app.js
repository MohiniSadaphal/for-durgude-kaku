/**
 * ============================================================================
 *  EASY-EDIT STORY CONFIG (Mona: edit any names or captions right here!)
 * ============================================================================
 */
const STORY_CONFIG = {
  signOffName: "Mona",
  openingPrompt: "Durgude Kaku… close your eyes for a second. This is for you.",
  openingTapHint: "Tap the seal to begin",

  steps: [
    {
      kind: "photo",
      id: "once-upon-a-time",
      vineProgress: 0.16,
      vineLabel: "A tiny sprout",
      transition: "tx-curtain",
      layout: "stack",
      heading: "Once upon a time",
      lines: [
        "Look at this little girl.",
        "Big eyes, a little shy,",
        "and a heart already bigger than her age."
      ],
      photos: [
        { src: "assets/photos/stage-1-baby.jpg", label: "Tiny footsteps", focal: "50% 24%" },
        { src: "assets/photos/stage-2-child.jpg", label: "Big bright eyes", focal: "50% 34%" }
      ]
    },
    {
      kind: "photo",
      id: "growing-up-fast",
      vineProgress: 0.32,
      vineLabel: "First leaves",
      transition: "tx-twine",
      layout: "twine",
      heading: "Growing up fast",
      lines: [
        "Somewhere along the way, you learned",
        "to be brave before you were ready.",
        "And you made it look easy."
      ],
      photos: [
        { src: "assets/photos/stage-3-teen.jpg", label: "Quiet courage", focal: "48% 28%" }
      ]
    },
    {
      kind: "breath",
      id: "tension-1",
      vineProgress: 0.42,
      vineLabel: "Reaching upward",
      quote: "Wait… one more thing."
    },
    {
      kind: "photo",
      id: "everyone-leans-on",
      vineProgress: 0.54,
      vineLabel: "Growing strong",
      transition: "tx-album",
      layout: "single",
      heading: "The one everyone leans on",
      lines: [
        "Some people are the roof of a home",
        "without ever being thanked.",
        "You held everything together with a smile and a warm meal."
      ],
      photos: [
        { src: "assets/photos/stage-4-adult.jpg", label: "Warmth & grace", focal: "48% 25%" }
      ]
    },
    {
      kind: "photo",
      id: "love-you-gave",
      vineProgress: 0.68,
      vineLabel: "Full vine",
      transition: "tx-filmstrip",
      layout: "filmstrip",
      heading: "The love you gave",
      lines: [
        "The love you gave quietly became",
        "the reason others stand tall today.",
        "That is a kind of greatness no one can measure."
      ],
      photos: [
        { src: "assets/photos/stage-1-baby.jpg", label: "Then", focal: "50% 24%" },
        { src: "assets/photos/stage-3-teen.jpg", label: "Growing", focal: "48% 28%" },
        { src: "assets/photos/stage-4-adult.jpg", label: "Today", focal: "48% 25%" }
      ]
    },
    {
      kind: "photo",
      id: "our-lane",
      vineProgress: 0.78,
      vineLabel: "A bud forms",
      transition: "tx-scrapbook",
      layout: "scrapbook",
      badge: "Over the gate · Chai & smiles",
      heading: "Our lane",
      lines: [
        "Thank you for every smile over the gate,",
        "every cup of chai, every “Jevlis ka?”",
        "Small things that never felt small."
      ],
      photos: [
        { src: "assets/photos/stage-4-adult.jpg", label: "Always warm", focal: "48% 25%" }
      ]
    },
    {
      kind: "breath",
      id: "tension-2",
      vineProgress: 0.85,
      vineLabel: "Almost ready",
      quote: "Look how far you came…"
    },
    {
      kind: "photo",
      id: "then-vs-now",
      vineProgress: 0.92,
      vineLabel: "Glowing bud",
      transition: "tx-compare",
      layout: "compare",
      heading: "Then vs now",
      lines: [
        "Same gentle eyes.",
        "A whole lifetime of love held inside them."
      ],
      photos: [
        { src: "assets/photos/stage-1-baby.jpg", label: "Then", focal: "50% 24%" },
        { src: "assets/photos/stage-4-adult.jpg", label: "Now", focal: "48% 25%" }
      ]
    },
    {
      kind: "photo",
      id: "heart-crescendo",
      vineProgress: 1.0,
      vineLabel: "Ready to bloom",
      transition: "tx-heart",
      layout: "heart",
      heading: "Every chapter lives here",
      lines: [
        "And now, one little bud is waiting",
        "just for you."
      ],
      photos: [
        { src: "assets/photos/stage-1-baby.jpg", label: "Childhood", focal: "50% 24%" },
        { src: "assets/photos/stage-2-child.jpg", label: "Bright eyes", focal: "50% 34%" },
        { src: "assets/photos/stage-3-teen.jpg", label: "Young years", focal: "48% 28%" },
        { src: "assets/photos/stage-4-adult.jpg", label: "Priya Kaku", focal: "48% 25%" },
        { src: "assets/photos/stage-4-adult.jpg", label: "Heart of home", focal: "48% 25%" }
      ]
    }
  ],

  finale: {
    wishLines: [
      "Today the whole day is yours, Priya Kaku.",
      "Wishing you the happiest birthday.",
      "May the next chapter be as soft, warm and beautiful as your heart."
    ],
    signOffPrefix: "With all my love,"
  },

  galleryPhotos: [
    { src: "assets/photos/stage-1-baby.jpg", caption: "Tiny footsteps — big eyes, soft heart", focal: "50% 24%" },
    { src: "assets/photos/stage-2-child.jpg", caption: "Childhood — gentle gaze", focal: "50% 34%" },
    { src: "assets/photos/stage-3-teen.jpg", caption: "Young years — quiet courage", focal: "48% 28%" },
    { src: "assets/photos/stage-4-adult.jpg", caption: "Priya Kaku — warmth of our lane", focal: "48% 25%" }
  ]
};

// Songs are embedded via YouTube from official uploads; no audio files are stored in this project.
const SONGS_CONFIG = [
  {
    title: "Aaj Phir Jeene Ki Tamanna Hai",
    singer: "Lata Mangeshkar",
    film: "Guide",
    year: 1965,
    videoId: "sACLGUkLo3Q",
    startSec: 15,
    endSec: 70,
    accent: "#f4b6c2"
  },
  {
    title: "Pyar Hua Ikrar Hua",
    singer: "Lata Mangeshkar",
    film: "Shree 420",
    year: 1955,
    videoId: "X3Twhs6Tnws",
    startSec: 11,
    endSec: 65,
    accent: "#f4b6c2"
  },
  {
    title: "Chura Liya Hai Tumne Jo Dil Ko",
    singer: "Asha Bhosle",
    film: "Yaadon Ki Baaraat",
    year: 1973,
    videoId: "Gqv7n-lNfT0",
    startSec: 59,
    endSec: 112,
    accent: "#f0a372"
  },
  {
    title: "Piya Tu Ab To Aaja",
    singer: "Asha Bhosle",
    film: "Caravan",
    year: 1971,
    videoId: "wHeS5s8zQLU",
    startSec: 22,
    endSec: 68,
    accent: "#f0a372"
  },
  {
    title: "Ek Ladki Ko Dekha To Aisa Laga",
    singer: "Kumar Sanu",
    film: "1942: A Love Story",
    year: 1994,
    videoId: "aPQ0AMgOvqo",
    startSec: 17,
    endSec: 70,
    accent: "#8bc6d6"
  },
  {
    title: "Tujhe Dekha To Yeh Jaana Sanam",
    singer: "Kumar Sanu & Lata Mangeshkar",
    film: "Dilwale Dulhania Le Jayenge",
    year: 1995,
    videoId: "cNV5hLSa9H8",
    startSec: 7,
    endSec: 60,
    accent: "#8bc6d6"
  },
  {
    title: "Barso Re",
    singer: "Shreya Ghoshal",
    film: "Guru",
    year: 2007,
    videoId: "pHkCDCrvOjo",
    startSec: 28,
    endSec: 82,
    accent: "#c9a8eb"
  },
  {
    title: "Teri Ore",
    singer: "Shreya Ghoshal",
    film: "Singh Is Kinng",
    year: 2008,
    videoId: "GLEx6bhPu7s",
    startSec: 38,
    endSec: 90,
    accent: "#c9a8eb"
  }
];

/* ============================================================================
 *  STATE & DOM
 * ============================================================================ */
const TOTAL_2D_SLIDES = 1 + STORY_CONFIG.steps.length; // 0 = Seal, 1..9 = Steps
const FINALE_SLIDE = TOTAL_2D_SLIDES; // 10 = Hold-to-Bloom + 3D Diorama
const REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const state = {
  slideIndex: 0,
  sealBroken: false,
  selectedSongIndex: 0, // Default: Aaj Phir Jeene Ki Tamanna Hai
  userPickedSong: false,
  isMuted: false,
  usingFallbackSynth: false,
  isFinale: false,
  bouquet3d: null
};

const dom = {
  storyStage: document.getElementById("story-stage"),
  finaleStage: document.getElementById("finale-stage"),
  webglMount: document.getElementById("webgl-mount"),
  webglFallback: document.getElementById("webgl-fallback"),
  holdHud: document.getElementById("hold-bloom-hud"),
  holdBtn: document.getElementById("hold-bloom-btn"),
  holdRingFg: document.getElementById("hold-ring-fg"),
  holdSubtext: document.getElementById("hold-subtext"),
  finaleOverlay: document.getElementById("finale-overlay"),
  finaleWish: document.getElementById("finale-wish"),
  finaleSignoff: document.getElementById("finale-signoff"),
  vineProgress: document.getElementById("vine-progress"),
  vineStem: document.getElementById("vine-stem"),
  vineStageText: document.getElementById("vine-stage-text"),
  vineLeaves: [
    document.getElementById("vine-leaf-1"),
    document.getElementById("vine-leaf-2"),
    document.getElementById("vine-leaf-3"),
    document.getElementById("vine-leaf-4")
  ],
  vineBud: document.getElementById("vine-bud"),
  navZones: document.getElementById("nav-zones"),
  btnPrev: document.getElementById("btn-prev"),
  btnNext: document.getElementById("btn-next"),
  musicPill: document.getElementById("music-pill"),
  musicPillTitle: document.getElementById("music-pill-title"),
  songSheetBackdrop: document.getElementById("song-sheet-backdrop"),
  closeSongSheet: document.getElementById("close-song-sheet"),
  btnSurprise: document.getElementById("btn-surprise-song"),
  btnMute: document.getElementById("btn-mute-music"),
  songList: document.getElementById("song-list"),
  galleryBackdrop: document.getElementById("gallery-backdrop"),
  closeGallery: document.getElementById("close-gallery"),
  galleryGrid: document.getElementById("gallery-grid"),
  lightbox: document.getElementById("lightbox"),
  closeLightbox: document.getElementById("close-lightbox"),
  lightboxImg: document.getElementById("lightbox-img"),
  lightboxCaption: document.getElementById("lightbox-caption"),
  toast: document.getElementById("toast"),
  canvas: document.getElementById("ambient-canvas")
};

let toastTimer = null;
function showToast(msg, duration = 3200) {
  dom.toast.textContent = msg;
  dom.toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => dom.toast.classList.remove("is-visible"), duration);
}

/* ============================================================================
 *  WEB AUDIO RAGA YAMAN FALLBACK SYNTH (70 BPM, TANPURA + ARPEGGIOS + REVERB)
 * ============================================================================ */
class RagaYamanSynth {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.droneOscs = null;
    this.isPlaying = false;
    this.noteTimer = null;
    this.step = 0;
    this.baseVol = 0.28;
    // Raag Yaman scale (D4 base)
    this.scale = [293.66, 329.63, 369.99, 415.3, 440.0, 493.88, 554.37, 587.33];
    this.motif = [0, 2, 4, 6, 7, 6, 4, 3, 2, 4, 5, 4, 2, 1, 0];
  }

  ensureContext() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0;

      const delay = this.ctx.createDelay(1.0);
      delay.delayTime.value = 0.42;
      const fb = this.ctx.createGain();
      fb.gain.value = 0.34;
      const lp = this.ctx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.value = 1750;

      this.master.connect(this.ctx.destination);
      this.master.connect(delay);
      delay.connect(lp);
      lp.connect(fb);
      fb.connect(delay);
      lp.connect(this.ctx.destination);
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return true;
  }

  playSealChime() {
    if (!this.ensureContext()) return;
    const now = this.ctx.currentTime;
    [587.33, 880.0, 1174.66].forEach((f, idx) => {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(f, now + idx * 0.055);
      g.gain.setValueAtTime(0.0001, now + idx * 0.055);
      g.gain.exponentialRampToValueAtTime(0.075, now + idx * 0.055 + 0.03);
      g.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.055 + 1.3);
      osc.connect(g);
      g.connect(this.ctx.destination);
      osc.start(now + idx * 0.055);
      osc.stop(now + idx * 0.055 + 1.4);
    });
  }

  start(volume = 0.28, fadeSec = 1.4) {
    if (!this.ensureContext()) return;
    this.stopImmediate();
    this.isPlaying = true;
    this.baseVol = volume;

    const now = this.ctx.currentTime;
    this.master.gain.cancelScheduledValues(now);
    this.master.gain.setValueAtTime(0.0001, now);
    this.master.gain.linearRampToValueAtTime(volume, now + fadeSec);

    const droneGain = this.ctx.createGain();
    droneGain.gain.value = 0.16;
    const lp = this.ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 420;
    droneGain.connect(lp);
    lp.connect(this.master);

    this.droneOscs = [146.83, 220.0, 293.66].map((freq, idx) => {
      const osc = this.ctx.createOscillator();
      osc.type = idx === 0 ? "triangle" : "sine";
      osc.frequency.value = freq;
      osc.detune.value = (idx - 1) * 3;
      osc.connect(droneGain);
      osc.start(now);
      return osc;
    });

    // ~70 BPM gentle arpeggiated melody (857ms beat)
    const tickNote = () => {
      if (!this.isPlaying) return;
      const t = this.ctx.currentTime;
      const freq = this.scale[this.motif[this.step % this.motif.length]];
      this.step++;

      const osc = this.ctx.createOscillator();
      const ng = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, t);
      ng.gain.setValueAtTime(0.0001, t);
      ng.gain.linearRampToValueAtTime(0.24, t + 0.04);
      ng.gain.exponentialRampToValueAtTime(0.0001, t + 2.3);
      osc.connect(ng);
      ng.connect(this.master);
      osc.start(t);
      osc.stop(t + 2.4);

      this.noteTimer = setTimeout(tickNote, this.step % 4 === 0 ? 1280 : 857);
    };
    tickNote();
  }

  setVolume(target, fadeSec = 0.8) {
    if (!this.ctx || !this.master) return;
    this.baseVol = target;
    const now = this.ctx.currentTime;
    this.master.gain.cancelScheduledValues(now);
    this.master.gain.setValueAtTime(Math.max(0.0001, this.master.gain.value), now);
    this.master.gain.linearRampToValueAtTime(Math.max(0.0001, target), now + fadeSec);
  }

  pause() {
    if (!this.isPlaying) return;
    this.setVolume(0.0001, 0.35);
    clearTimeout(this.noteTimer);
  }

  resume() {
    if (!this.isPlaying) return;
    this.start(this.baseVol, 0.7);
  }

  stop(fadeSec = 0.7) {
    this.isPlaying = false;
    clearTimeout(this.noteTimer);
    if (this.ctx && this.master) {
      const now = this.ctx.currentTime;
      this.master.gain.cancelScheduledValues(now);
      this.master.gain.setValueAtTime(Math.max(0.0001, this.master.gain.value), now);
      this.master.gain.linearRampToValueAtTime(0.0001, now + fadeSec);
      setTimeout(() => this.stopImmediate(), fadeSec * 1000 + 60);
    }
  }

  stopImmediate() {
    clearTimeout(this.noteTimer);
    if (this.droneOscs) {
      this.droneOscs.forEach((o) => {
        try { o.stop(); } catch (_) {}
      });
      this.droneOscs = null;
    }
  }
}

/* ============================================================================
 *  MOBILE-FIRST YOUTUBE MUSIC ENGINE (PRE-CUE + GESTURE PLAY + CROSSFADE)
 * ============================================================================ */
const synth = new RagaYamanSynth();

const music = {
  player: null,
  ytReady: false,
  ytFailed: false,
  pendingPlayOnReady: false,
  targetVol: 75,
  currentVol: 65,
  fadeRaf: 0,
  loopTimer: 0,
  stallTimer: 0,
  errorSkips: 0,
  pausedByTab: false,

  initOnLoad() {
    if (window.YT && window.YT.Player) {
      this.mountPlayer();
      return;
    }
    window.onYouTubeIframeAPIReady = () => this.mountPlayer();
    const s = document.createElement("script");
    s.src = "https://www.youtube.com/iframe_api";
    s.async = true;
    s.onerror = () => {
      this.ytFailed = true;
    };
    document.head.appendChild(s);
  },

  mountPlayer() {
    if (this.player || !window.YT || !window.YT.Player) return;
    const defaultSong = SONGS_CONFIG[0];
    try {
      this.player = new window.YT.Player("yt-player", {
        width: "220",
        height: "220",
        videoId: defaultSong.videoId,
        playerVars: {
          autoplay: 0,
          controls: 0,
          disablekb: 1,
          fs: 0,
          modestbranding: 1,
          playsinline: 1,
          rel: 0,
          enablejsapi: 1,
          origin: window.location.origin === "null" ? undefined : window.location.origin
        },
        events: {
          onReady: () => {
            this.ytReady = true;
            const activeSong = SONGS_CONFIG[state.selectedSongIndex] || defaultSong;
            if (this.pendingPlayOnReady && !state.isMuted) {
              this.pendingPlayOnReady = false;
              try {
                this.player.unMute();
                try { this.player.setVolume(65); } catch (_) {}
                this.currentVol = 65;
                this.player.loadVideoById({
                  videoId: activeSong.videoId,
                  startSeconds: activeSong.startSec
                });
                this.player.playVideo();
                this.startHookMonitor();
                this.scheduleStallCheck();
              } catch (_) {}
              return;
            }
            // Pre-cue default song so seal tap can play synchronously!
            try {
              this.player.cueVideoById({
                videoId: defaultSong.videoId,
                startSeconds: defaultSong.startSec
              });
            } catch (_) {}
          },
          onStateChange: (e) => {
            if (e.data === window.YT.PlayerState.PLAYING) {
              clearTimeout(this.stallTimer);
              this.errorSkips = 0;
              if (state.usingFallbackSynth) {
                synth.stop(0.6);
                state.usingFallbackSynth = false;
              }
              try {
                this.player.unMute();
                this.rampVolume(this.targetVol, 1200);
              } catch (_) {}
              updateMusicPill();
            } else if (e.data === window.YT.PlayerState.ENDED && !state.isMuted) {
              const s = SONGS_CONFIG[state.selectedSongIndex];
              if (s) {
                try {
                  this.player.seekTo(s.startSec, true);
                  this.player.playVideo();
                } catch (_) {}
              }
            }
          },
          onError: (e) => {
            clearTimeout(this.stallTimer);
            console.warn("YouTube player error:", e?.data);
            if (state.isMuted) return;
            this.errorSkips++;
            if (this.errorSkips <= 3) {
              const nextIdx = (state.selectedSongIndex + 1) % SONGS_CONFIG.length;
              this.selectSong(nextIdx, false);
            } else {
              this.activateFallback("Playing a soft original melody for you");
            }
          }
        }
      });
    } catch (_) {
      this.ytFailed = true;
    }
  },

  scheduleStallCheck(allowBufferExtend = true) {
    clearTimeout(this.stallTimer);
    this.stallTimer = setTimeout(() => {
      if (state.isMuted || !state.sealBroken) return;
      const pState = this.ytReady && typeof this.player?.getPlayerState === "function"
        ? this.player.getPlayerState()
        : -1;
      if (pState === 1) return; // Already playing!
      if (pState === 3 && allowBufferExtend) {
        // Still buffering on mobile 4G: give it one more grace window
        this.scheduleStallCheck(false);
        return;
      }
      this.activateFallback("Playing a soft original melody for you");
    }, 6000);
  },

  // Called synchronously inside seal tap!
  startDefaultOnSealTap() {
    synth.ensureContext();
    state.selectedSongIndex = 0;
    state.isMuted = false;

    if (this.ytFailed || !navigator.onLine) {
      this.activateFallback("Playing a soft original melody for you");
      return;
    }

    if (this.ytReady && this.player) {
      try {
        this.player.unMute();
        try { this.player.setVolume(65); } catch (_) {}
        this.currentVol = 65;
        this.player.playVideo(); // Synchronous gesture play on pre-cued video!
        this.startHookMonitor();
        this.scheduleStallCheck();
      } catch (_) {
        this.activateFallback("Playing a soft original melody for you");
      }
    } else {
      this.pendingPlayOnReady = true;
      this.scheduleStallCheck();
    }

    updateSongListUI();
    updateMusicPill();
  },

  selectSong(index, userChosen = true) {
    const song = SONGS_CONFIG[index];
    if (!song) return;
    if (userChosen) {
      state.userPickedSong = true;
      this.errorSkips = 0;
    }
    state.selectedSongIndex = index;
    state.isMuted = false;
    synth.ensureContext();
    clearTimeout(this.stallTimer);

    if (this.ytFailed || !navigator.onLine) {
      this.activateFallback("Playing a soft original melody for you");
      updateSongListUI();
      updateMusicPill();
      return;
    }

    if (this.ytReady && this.player) {
      try {
        state.usingFallbackSynth = false;
        synth.stop(0.4);
        this.player.unMute();
        try { this.player.setVolume(65); } catch (_) {}
        this.currentVol = 65;
        this.player.loadVideoById({
          videoId: song.videoId,
          startSeconds: song.startSec
        });
        this.player.playVideo();
        this.startHookMonitor();
        this.scheduleStallCheck();
      } catch (_) {
        this.activateFallback("Playing a soft original melody for you");
      }
    } else {
      this.pendingPlayOnReady = true;
      this.scheduleStallCheck();
    }

    updateSongListUI();
    updateMusicPill();
  },

  rampVolume(toVol, durationMs) {
    cancelAnimationFrame(this.fadeRaf);
    const fromVol = this.currentVol;
    const start = performance.now();
    const step = (now) => {
      const t = Math.min(1, (now - start) / durationMs);
      this.currentVol = fromVol + (toVol - fromVol) * (t * (2 - t));
      try {
        this.player?.setVolume?.(Math.round(this.currentVol));
      } catch (_) {}
      if (t < 1) this.fadeRaf = requestAnimationFrame(step);
    };
    this.fadeRaf = requestAnimationFrame(step);
  },

  startHookMonitor() {
    clearInterval(this.loopTimer);
    let crossfading = false;
    this.loopTimer = setInterval(() => {
      if (!this.player || state.isMuted || state.usingFallbackSynth) return;
      const song = SONGS_CONFIG[state.selectedSongIndex];
      if (!song || typeof this.player.getCurrentTime !== "function") return;
      const cur = this.player.getCurrentTime();
      if (!cur || crossfading) return;

      if (cur >= song.endSec - 1.5) {
        crossfading = true;
        this.rampVolume(0, 1400);
        setTimeout(() => {
          if (state.isMuted) {
            crossfading = false;
            return;
          }
          try {
            this.player.seekTo(song.startSec, true);
            this.rampVolume(this.targetVol, 1400);
          } catch (_) {}
          setTimeout(() => { crossfading = false; }, 1500);
        }, 1420);
      }
    }, 300);
  },

  activateFallback(msg) {
    if (state.isMuted) return;
    clearInterval(this.loopTimer);
    try { this.player?.pauseVideo?.(); } catch (_) {}
    state.usingFallbackSynth = true;
    synth.start(state.isFinale ? 0.36 : 0.28, 1.4);
    if (msg) showToast(msg);
    updateMusicPill();
  },

  mute() {
    state.isMuted = true;
    state.usingFallbackSynth = false;
    clearInterval(this.loopTimer);
    clearTimeout(this.stallTimer);
    cancelAnimationFrame(this.fadeRaf);
    try { this.player?.pauseVideo?.(); } catch (_) {}
    synth.stop(0.5);
    updateSongListUI();
    updateMusicPill();
  },

  dipForAnticipation(active) {
    if (state.isMuted) return;
    const vol = active ? 42 : this.targetVol;
    if (state.usingFallbackSynth) {
      synth.setVolume(active ? 0.16 : 0.3, 0.5);
    } else if (this.ytReady) {
      this.rampVolume(vol, 500);
    }
  },

  onBloomMoment() {
    if (state.isMuted) return;
    this.targetVol = 86;
    if (!state.userPickedSong && state.selectedSongIndex !== 0) {
      // Soft crossfade to the finale song ("Aaj Phir Jeene Ki Tamanna Hai")
      this.selectSong(0, false);
    } else if (state.usingFallbackSynth) {
      synth.setVolume(0.36, 1.2);
    } else if (this.ytReady) {
      this.rampVolume(86, 1200);
    }
  },

  handleVisibility(hidden) {
    if (!state.sealBroken || state.isMuted) return;
    if (hidden) {
      this.pausedByTab = true;
      if (state.usingFallbackSynth) synth.pause();
      else try { this.player?.pauseVideo?.(); } catch (_) {}
    } else if (this.pausedByTab) {
      this.pausedByTab = false;
      if (state.usingFallbackSynth) synth.resume();
      else {
        try {
          this.player?.playVideo?.();
          this.rampVolume(this.targetVol, 800);
        } catch (_) {}
      }
    }
  }
};

/* ============================================================================
 *  STORY BUILDER & TRANSITIONS
 * ============================================================================ */
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function buildStoryDom() {
  const frag = document.createDocumentFragment();

  // Slide 0: Wax Seal
  const sealSec = document.createElement("section");
  sealSec.className = "chapter seal-chapter is-active";
  sealSec.dataset.index = "0";
  sealSec.innerHTML = `
    <p class="seal-kicker">${escapeHtml(STORY_CONFIG.openingPrompt)}</p>
    <button id="wax-seal-btn" class="wax-seal-btn" type="button" aria-label="Tap to break the wax seal">
      <span class="seal-halo" aria-hidden="true"></span>
      <span class="seal-disc">
        <span class="seal-inner-ring">
          <span class="seal-monogram">P</span>
        </span>
      </span>
    </button>
    <p class="seal-cta">${escapeHtml(STORY_CONFIG.openingTapHint)}</p>
  `;
  frag.appendChild(sealSec);

  // Slides 1..9
  STORY_CONFIG.steps.forEach((step, idx) => {
    const slideIdx = idx + 1;
    const sec = document.createElement("section");
    sec.dataset.index = String(slideIdx);

    if (step.kind === "breath") {
      sec.className = "chapter chapter-breath";
      sec.innerHTML = `<p class="breath-quote">${escapeHtml(step.quote)}</p>`;
      frag.appendChild(sec);
      return;
    }

    sec.className = `chapter ${step.transition}`;
    const linesHtml = step.lines.map((l) => `<span class="caption-line">${escapeHtml(l)}</span>`).join("");

    let visualHtml = "";
    if (step.layout === "stack") {
      const cards = step.photos
        .map(
          (p, pi) => `
          <div class="polaroid-card stack-card" data-pos="${pi}">
            <div class="polaroid-frame">
              <img src="${p.src}" alt="${escapeHtml(p.label)}" loading="lazy" style="--focal:${p.focal}" />
            </div>
            <p class="polaroid-label">${escapeHtml(p.label)}</p>
          </div>`
        )
        .join("");
      visualHtml = `<div class="stack-wrap" id="stack-wrap">${cards}<span class="stack-hint">Swipe or tap card</span></div>`;
    } else if (step.layout === "twine") {
      const p = step.photos[0];
      visualHtml = `
        <div class="twine-stage">
          <div class="twine-rope"></div>
          <div class="clothespin"></div>
          <div class="polaroid-card polaroid-card--single">
            <div class="polaroid-frame">
              <img src="${p.src}" alt="${escapeHtml(p.label)}" loading="lazy" style="--focal:${p.focal}" />
            </div>
            <p class="polaroid-label">${escapeHtml(p.label)}</p>
          </div>
        </div>`;
    } else if (step.layout === "filmstrip") {
      const frames = step.photos
        .map(
          (p) => `
          <div class="filmstrip-frame">
            <img src="${p.src}" alt="${escapeHtml(p.label)}" loading="lazy" style="--focal:${p.focal}" />
          </div>`
        )
        .join("");
      visualHtml = `<div class="filmstrip-wrap"><div class="filmstrip-track">${frames}</div></div>`;
    } else if (step.layout === "scrapbook") {
      const p = step.photos[0];
      visualHtml = `
        <div class="scrapbook-pan">
          <div class="lane-pill">${escapeHtml(step.badge || "")}</div>
          <div class="polaroid-card polaroid-card--single">
            <div class="polaroid-frame">
              <img src="${p.src}" alt="${escapeHtml(p.label)}" loading="lazy" style="--focal:${p.focal}" />
            </div>
            <p class="polaroid-label">${escapeHtml(p.label)}</p>
          </div>
        </div>`;
    } else if (step.layout === "compare") {
      const [before, after] = step.photos;
      visualHtml = `
        <div class="compare-box" id="compare-box" style="--split:50%;">
          <div class="compare-viewport">
            <img src="${before.src}" alt="${escapeHtml(before.label)}" loading="lazy" style="object-position:${before.focal};" />
            <div class="compare-after-wrap">
              <img src="${after.src}" alt="${escapeHtml(after.label)}" loading="lazy" style="object-position:${after.focal};" />
            </div>
            <div class="compare-divider"><div class="compare-knob">↔</div></div>
            <input class="compare-range" id="compare-range" type="range" min="10" max="90" value="50" aria-label="Slide between then and now" />
          </div>
          <p class="polaroid-label">Then → Now</p>
        </div>`;
    } else if (step.layout === "heart") {
      const tiles = step.photos
        .map(
          (p) => `
          <div class="heart-tile">
            <img src="${p.src}" alt="${escapeHtml(p.label)}" loading="lazy" style="--focal:${p.focal}" />
          </div>`
        )
        .join("");
      visualHtml = `<div class="heart-collage">${tiles}</div>`;
    } else {
      const p = step.photos[0];
      visualHtml = `
        <div class="polaroid-card polaroid-card--single">
          <div class="polaroid-frame">
            <img src="${p.src}" alt="${escapeHtml(p.label)}" loading="lazy" style="--focal:${p.focal}" />
          </div>
          <p class="polaroid-label">${escapeHtml(p.label)}</p>
        </div>`;
    }

    sec.innerHTML = `
      <div class="caption-block">
        <h2 class="chapter-heading">${escapeHtml(step.heading)}</h2>
      </div>
      <div class="photo-stage">${visualHtml}</div>
      <div class="caption-block">
        <p class="chapter-caption">${linesHtml}</p>
      </div>
    `;
    frag.appendChild(sec);
  });

  dom.storyStage.appendChild(frag);

  // Finale text
  dom.finaleWish.innerHTML = STORY_CONFIG.finale.wishLines
    .map((l) => `<span class="caption-line">${escapeHtml(l)}</span>`)
    .join("");
  dom.finaleSignoff.textContent = `${STORY_CONFIG.finale.signOffPrefix} ${STORY_CONFIG.signOffName}`;
}

function buildSongList() {
  const frag = document.createDocumentFragment();
  SONGS_CONFIG.forEach((song, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "song-card";
    btn.dataset.songIdx = String(idx);
    btn.innerHTML = `
      <span class="song-accent" style="--singer-color:${song.accent}"></span>
      <span class="song-meta">
        <p class="song-title">${escapeHtml(song.title)}</p>
        <p class="song-sub">${escapeHtml(song.singer)} · ${escapeHtml(song.film)} (${song.year})</p>
      </span>
    `;
    btn.addEventListener("click", () => {
      music.selectSong(idx, true);
      closeSongSheet();
    });
    frag.appendChild(btn);
  });
  dom.songList.appendChild(frag);
}

function buildGallery() {
  const frag = document.createDocumentFragment();
  STORY_CONFIG.galleryPhotos.forEach((item) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "gallery-item";
    btn.innerHTML = `
      <img src="${item.src}" alt="${escapeHtml(item.caption)}" loading="lazy" style="--focal:${item.focal};" />
      <span>${escapeHtml(item.caption.split("—")[0].trim())}</span>
    `;
    btn.addEventListener("click", () => openLightbox(item));
    frag.appendChild(btn);
  });
  dom.galleryGrid.appendChild(frag);
}

function updateSongListUI() {
  dom.songList.querySelectorAll(".song-card").forEach((card) => {
    const idx = Number(card.dataset.songIdx);
    card.classList.toggle("is-selected", idx === state.selectedSongIndex && !state.isMuted);
  });
}

function updateMusicPill() {
  if (!state.sealBroken) {
    dom.musicPill.classList.add("is-hidden");
    return;
  }
  dom.musicPill.classList.remove("is-hidden");
  if (state.isMuted) {
    dom.musicPill.classList.add("is-paused");
    dom.musicPillTitle.textContent = "Muted";
  } else if (state.usingFallbackSynth) {
    dom.musicPill.classList.remove("is-paused");
    dom.musicPillTitle.textContent = "Soft Raga";
  } else {
    dom.musicPill.classList.remove("is-paused");
    dom.musicPillTitle.textContent = SONGS_CONFIG[state.selectedSongIndex]?.title || "Music";
  }
}

/* ============================================================================
 *  NAVIGATION, VINE GROWTH, POLAROID DEVELOPING & HOLD-TO-BLOOM
 * ============================================================================ */
let developTimer = 0;
let breathAutoTimer = 0;
const preloaded = new Set();

function preloadNext(idx) {
  const step = STORY_CONFIG.steps[idx];
  if (step?.photos) {
    step.photos.forEach((p) => {
      if (!preloaded.has(p.src)) {
        preloaded.add(p.src);
        const im = new Image();
        im.src = p.src;
      }
    });
  }
}

function updateVine(progress, label) {
  const offset = Math.round(210 * (1 - progress));
  dom.vineStem.style.setProperty("--stem-offset", String(offset));
  dom.vineStageText.textContent = label || "";
  dom.vineLeaves[0]?.classList.toggle("is-grown", progress >= 0.25);
  dom.vineLeaves[1]?.classList.toggle("is-grown", progress >= 0.45);
  dom.vineLeaves[2]?.classList.toggle("is-grown", progress >= 0.65);
  dom.vineLeaves[3]?.classList.toggle("is-grown", progress >= 0.8);
  dom.vineBud?.classList.toggle("is-grown", progress >= 0.85);
}

function goToSlide(targetIdx) {
  if (targetIdx < 0 || targetIdx > FINALE_SLIDE || targetIdx === state.slideIndex) return;
  clearTimeout(developTimer);
  clearTimeout(breathAutoTimer);

  const sections = dom.storyStage.querySelectorAll(".chapter");
  const prevEl = sections[state.slideIndex];
  if (prevEl) {
    prevEl.classList.remove("is-active", "is-developed");
    prevEl.classList.add("is-leaving");
    setTimeout(() => prevEl.classList.remove("is-leaving"), 850);
  }

  state.slideIndex = targetIdx;

  // Preload 3D module silently right on Chapter 1 so it's warm well before Finale
  if (targetIdx === 1) {
    import("./bouquet3d.js").catch(() => {});
  }

  // Entering 3D Finale (Hold-to-Bloom + Golden-Hour Diorama)
  if (targetIdx === FINALE_SLIDE) {
    state.isFinale = true;
    dom.storyStage.classList.add("is-hidden");
    dom.navZones.classList.add("is-hidden");
    dom.vineProgress.classList.add("is-hidden");
    dom.finaleStage.classList.remove("is-hidden");
    dom.holdHud.classList.remove("is-hidden");
    dom.finaleOverlay.classList.add("is-hidden");
    enterFinale3D();
    return;
  }

  // Returning from Finale to 2D Story
  if (state.isFinale) {
    state.isFinale = false;
    dom.storyStage.classList.remove("is-hidden");
    dom.finaleStage.classList.add("is-hidden");
    state.bouquet3d?.setPaused(true);
  }

  const nextEl = sections[targetIdx];
  if (nextEl) {
    if (targetIdx === 1) {
      nextEl.querySelectorAll(".stack-card").forEach((c, idx) => {
        c.classList.remove("is-tossed");
        c.dataset.pos = String(idx);
      });
    }
    nextEl.classList.add("is-active");
  }

  dom.vineProgress.classList.toggle("is-hidden", targetIdx === 0);
  dom.navZones.classList.toggle("is-hidden", targetIdx === 0);

  if (targetIdx >= 1) {
    const step = STORY_CONFIG.steps[targetIdx - 1];
    updateVine(step.vineProgress, step.vineLabel);
    preloadNext(targetIdx); // Preload upcoming step

    if (step.kind === "breath") {
      // Hold tension darkness beat ~1.9s, then gently advance
      breathAutoTimer = setTimeout(() => {
        if (state.slideIndex === targetIdx) goToSlide(targetIdx + 1);
      }, 2100);
    } else {
      // Darkness first (~0.95s breath), then Polaroid develops!
      developTimer = setTimeout(() => {
        if (state.slideIndex === targetIdx) nextEl?.classList.add("is-developed");
      }, 950);
    }
  }
}

async function enterFinale3D() {
  if (!state.bouquet3d) {
    try {
      const { GoldenHourBouquet3D } = await import("./bouquet3d.js");
      state.bouquet3d = new GoldenHourBouquet3D(dom.webglMount, {
        onWebGLUnavailable: () => {
          dom.webglFallback.classList.remove("is-hidden");
          dom.holdHud.classList.add("is-hidden");
          dom.finaleOverlay.classList.remove("is-hidden");
        },
        onRevealSettled: () => {
          dom.finaleOverlay.classList.remove("is-hidden");
        }
      });
      const ok = state.bouquet3d.init();
      if (!ok) return;
    } catch (err) {
      console.warn("3D scene fallback:", err);
      dom.webglFallback.classList.remove("is-hidden");
      dom.holdHud.classList.add("is-hidden");
      dom.finaleOverlay.classList.remove("is-hidden");
    }
  } else {
    state.bouquet3d.setPaused(false);
    state.bouquet3d.resetToBud();
  }
}

function setupHoldToBloom() {
  let holding = false;
  let holdProg = 0;
  let holdRaf = 0;
  let lastTs = 0;
  const CIRC = 326.7;

  function triggerBloom() {
    holding = false;
    cancelAnimationFrame(holdRaf);
    dom.holdHud.classList.add("is-hidden");
    try { navigator.vibrate?.([25, 45, 35]); } catch (_) {}
    music.dipForAnticipation(false);
    music.onBloomMoment();
    state.bouquet3d?.triggerBloomReveal();
  }

  function stepHold(ts) {
    if (!holding) return;
    const dt = Math.min(0.05, (ts - (lastTs || ts)) / 1000);
    lastTs = ts;
    holdProg = Math.min(1, holdProg + dt / 1.75);
    dom.holdRingFg.style.strokeDashoffset = String(CIRC * (1 - holdProg));
    state.bouquet3d?.setHoldProgress(holdProg);
    if (holdProg >= 1) {
      triggerBloom();
      return;
    }
    holdRaf = requestAnimationFrame(stepHold);
  }

  dom.holdBtn.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    holding = true;
    lastTs = performance.now();
    try { navigator.vibrate?.(15); } catch (_) {}
    music.dipForAnticipation(true);
    dom.holdSubtext.textContent = "Keep holding…";
    holdRaf = requestAnimationFrame(stepHold);
  });

  const releaseHold = () => {
    if (!holding) return;
    holding = false;
    cancelAnimationFrame(holdRaf);
    if (holdProg >= 0.72) {
      triggerBloom();
      return;
    }
    holdProg = 0;
    dom.holdRingFg.style.strokeDashoffset = String(CIRC);
    dom.holdSubtext.textContent = "Press & hold for 2 seconds";
    state.bouquet3d?.setHoldProgress(0);
    music.dipForAnticipation(false);
  };

  window.addEventListener("pointerup", releaseHold);
  window.addEventListener("pointercancel", releaseHold);
}

/* ============================================================================
 *  2D AMBIENT PARTICLES (HEARTS, SOFT PETALS & SPARKLES ON CHAPTERS 0-9)
 * ============================================================================ */
const ambient2d = {
  ctx: null,
  w: 0,
  h: 0,
  items: [],

  init() {
    this.ctx = dom.canvas.getContext("2d");
    this.resize();
    window.addEventListener("resize", () => this.resize());
    const count = REDUCED_MOTION ? 6 : 18;
    for (let i = 0; i < count; i++) {
      this.items.push({
        x: Math.random() * this.w,
        y: Math.random() * this.h,
        r: 2.5 + Math.random() * 5,
        vy: -0.25 - Math.random() * 0.35,
        phase: Math.random() * 6.28,
        kind: i % 5 === 0 ? "heart" : i % 3 === 0 ? "petal" : "sparkle",
        alpha: 0.14 + Math.random() * 0.25
      });
    }
    if (!REDUCED_MOTION) requestAnimationFrame(() => this.tick());
  },

  resize() {
    const rect = dom.canvas.parentElement.getBoundingClientRect();
    this.w = rect.width || window.innerWidth;
    this.h = rect.height || window.innerHeight;
    dom.canvas.width = this.w;
    dom.canvas.height = this.h;
  },

  tick() {
    requestAnimationFrame(() => this.tick());
    if (state.isFinale) return;
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.w, this.h);
    for (const it of this.items) {
      it.y += it.vy;
      it.phase += 0.02;
      it.x += Math.sin(it.phase) * 0.25;
      if (it.y < -20) {
        it.y = this.h + 20;
        it.x = Math.random() * this.w;
      }
      ctx.save();
      ctx.globalAlpha = it.alpha;
      if (it.kind === "heart") {
        ctx.fillStyle = "#f3c1cd";
        ctx.font = `${Math.round(it.r * 2.4)}px serif`;
        ctx.fillText("♥", it.x, it.y);
      } else if (it.kind === "petal") {
        ctx.fillStyle = "#d95b72";
        ctx.translate(it.x, it.y);
        ctx.rotate(it.phase);
        ctx.beginPath();
        ctx.ellipse(0, 0, it.r * 1.4, it.r * 0.85, 0, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillStyle = "#f6dca5";
        ctx.beginPath();
        ctx.arc(it.x, it.y, it.r * 0.55, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }
};

/* ============================================================================
 *  MODALS & INTERACTIVE WIRING
 * ============================================================================ */
function openSongSheet() {
  dom.songSheetBackdrop.classList.add("is-open");
  dom.songSheetBackdrop.setAttribute("aria-hidden", "false");
}
function closeSongSheet() {
  dom.songSheetBackdrop.classList.remove("is-open");
  dom.songSheetBackdrop.setAttribute("aria-hidden", "true");
}
function openGallery() {
  dom.galleryBackdrop.classList.add("is-open");
  dom.galleryBackdrop.setAttribute("aria-hidden", "false");
}
function closeGallery() {
  dom.galleryBackdrop.classList.remove("is-open");
  dom.galleryBackdrop.setAttribute("aria-hidden", "true");
}
function openLightbox(item) {
  dom.lightboxImg.src = item.src;
  dom.lightboxImg.alt = item.caption;
  dom.lightboxCaption.textContent = item.caption;
  dom.lightbox.classList.add("is-open");
  dom.lightbox.setAttribute("aria-hidden", "false");
}
function closeLightbox() {
  dom.lightbox.classList.remove("is-open");
  dom.lightbox.setAttribute("aria-hidden", "true");
}

function setupEvents() {
  // Seal tap: unlocks & starts default song synchronously, advances directly to Chapter 2!
  const sealBtn = document.getElementById("wax-seal-btn");
  sealBtn.addEventListener("click", () => {
    if (state.sealBroken) return;
    state.sealBroken = true;
    sealBtn.classList.add("is-breaking");
    synth.playSealChime();
    music.startDefaultOnSealTap();

    setTimeout(() => {
      preloadNext(0);
      goToSlide(1);
    }, 360);
  });

  // Song chooser sheet
  dom.musicPill.addEventListener("click", openSongSheet);
  dom.closeSongSheet.addEventListener("click", closeSongSheet);
  dom.songSheetBackdrop.addEventListener("click", (e) => {
    if (e.target === dom.songSheetBackdrop) closeSongSheet();
  });
  dom.btnSurprise.addEventListener("click", () => {
    const rand = Math.floor(Math.random() * SONGS_CONFIG.length);
    music.selectSong(rand, true);
    closeSongSheet();
  });
  dom.btnMute.addEventListener("click", () => {
    music.mute();
    closeSongSheet();
  });

  // Chapter tap & swipe navigation
  dom.btnPrev.addEventListener("click", () => {
    if (state.slideIndex > 1) goToSlide(state.slideIndex - 1);
  });
  dom.btnNext.addEventListener("click", () => {
    // If photo still developing, tap reveals immediately; otherwise advances
    const active = dom.storyStage.querySelector(".chapter.is-active");
    if (active && !active.classList.contains("chapter-breath") && !active.classList.contains("is-developed")) {
      clearTimeout(developTimer);
      active.classList.add("is-developed");
      return;
    }
    if (state.slideIndex < FINALE_SLIDE) goToSlide(state.slideIndex + 1);
  });

  // Swipeable stack card in Chapter 2 + Tap photo for floating heart
  dom.storyStage.addEventListener("click", (e) => {
    const card = e.target.closest(".polaroid-card");
    if (!card) return;
    // Spawn floating heart
    const h = document.createElement("span");
    h.className = "tap-heart";
    h.textContent = "♥";
    h.style.left = `${e.clientX}px`;
    h.style.top = `${e.clientY}px`;
    document.body.appendChild(h);
    setTimeout(() => h.remove(), 1200);

    // If it's the top card in the stack, toss it to reveal the second photo!
    if (card.classList.contains("stack-card") && card.dataset.pos === "0") {
      card.classList.add("is-tossed");
      const nextCard = card.parentElement.querySelector('.stack-card[data-pos="1"]');
      if (nextCard) nextCard.dataset.pos = "0";
    }
  });

  // Then vs Now slider
  const compareRange = document.getElementById("compare-range");
  const compareBox = document.getElementById("compare-box");
  compareRange?.addEventListener("input", () => {
    compareBox?.style.setProperty("--split", `${compareRange.value}%`);
  });

  // Horizontal touch swipe across 2D story stage
  let tx = 0, ty = 0;
  dom.storyStage.addEventListener("touchstart", (e) => {
    if (e.touches.length === 1) {
      tx = e.touches[0].clientX;
      ty = e.touches[0].clientY;
    }
  }, { passive: true });
  dom.storyStage.addEventListener("touchend", (e) => {
    if (!state.sealBroken || state.isFinale || e.changedTouches.length !== 1) return;
    const dx = e.changedTouches[0].clientX - tx;
    const dy = e.changedTouches[0].clientY - ty;
    if (Math.abs(dx) > 46 && Math.abs(dx) > Math.abs(dy) * 1.3) {
      if (dx < 0 && state.slideIndex < FINALE_SLIDE) goToSlide(state.slideIndex + 1);
      else if (dx > 0 && state.slideIndex > 1) goToSlide(state.slideIndex - 1);
    }
  }, { passive: true });

  // Finale action buttons
  document.getElementById("btn-see-again").addEventListener("click", () => goToSlide(1));
  document.getElementById("btn-open-gallery").addEventListener("click", openGallery);
  dom.closeGallery.addEventListener("click", closeGallery);
  dom.closeLightbox.addEventListener("click", closeLightbox);
  dom.lightbox.addEventListener("click", (e) => {
    if (e.target === dom.lightbox) closeLightbox();
  });

  // Visibility pause/resume for both music & 3D WebGL
  document.addEventListener("visibilitychange", () => {
    music.handleVisibility(document.hidden);
    if (state.isFinale) state.bouquet3d?.setPaused(document.hidden);
  });
  window.addEventListener("pagehide", () => music.handleVisibility(true));
}

function init() {
  buildStoryDom();
  buildSongList();
  buildGallery();
  setupHoldToBloom();
  setupEvents();
  ambient2d.init();
  music.initOnLoad();
  preloadNext(0);

  window.__APP_DEBUG__ = () => ({
    slideIndex: state.slideIndex,
    isFinale: state.isFinale,
    selectedSong: SONGS_CONFIG[state.selectedSongIndex]?.title,
    usingFallbackSynth: state.usingFallbackSynth,
    isMuted: state.isMuted,
    ytReady: music.ytReady,
    ytState: music.player?.getPlayerState?.(),
    ytTime: music.player?.getCurrentTime?.(),
    ytVol: music.player?.getVolume?.(),
    bouquetMetrics: state.bouquet3d ? state.bouquet3d.getMetrics() : null
  });
}

init();

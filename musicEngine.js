/**
 * HTML5 Audio Player for Priya Kaku's Birthday Experience
 * Plays ONLY the 3 curated MP3 songs (with starting spoken ads removed),
 * unlocked synchronously inside user tap gestures for mobile iOS/Android.
 */

export const SONGS_CONFIG = [
  {
    id: "chura-liya-hai",
    title: "Chura Liya Hai Tumne Jo Dil Ko",
    singer: "Asha Bhosle & Mohammed Rafi",
    film: "Yaadon Ki Baaraat",
    year: "1973",
    src: "assets/audio/chura-liya-hai.mp3",
    accent: "#b8293d"
  },
  {
    id: "lag-ja-gale",
    title: "Lag Ja Gale",
    singer: "Lata Mangeshkar",
    film: "Woh Kaun Thi?",
    year: "1964",
    src: "assets/audio/lag-ja-gale.mp3",
    accent: "#c88a2e"
  },
  {
    id: "ude-jab-jab-zulfein",
    title: "Ude Jab Jab Zulfein Teri",
    singer: "Mohammed Rafi & Asha Bhosle",
    film: "Naya Daur",
    year: "1957",
    src: "assets/audio/ude-jab-jab-zulfein.mp3",
    accent: "#2d6a4f"
  }
];

export class StudioMusicEngine {
  constructor() {
    this.audio = new Audio();
    this.audio.loop = true;
    this.audio.preload = "auto";
    this.audio.setAttribute("playsinline", "");
    this.currentIndex = -1;
    this.isPlaying = false;
    this.isMuted = false;
    this.targetVolume = 0.72;
    this._fadeRaf = null;
    this._logicalVolume = 0.72;
    this._playToken = 0;

    this.audio.addEventListener("playing", () => {
      if (!this.isMuted) this.isPlaying = true;
    });
    this.audio.addEventListener("pause", () => {
      this.isPlaying = false;
    });
    this.audio.addEventListener("ended", () => {
      // Loop attribute handles restart, fallback just in case
      if (!this.isMuted && this.currentIndex >= 0) {
        this.audio.currentTime = 0;
        this.audio.play().catch(() => {});
      }
    });
  }

  get audioState() {
    if (this.currentIndex < 0) return "uninitialized";
    if (this.isMuted) return "muted";
    return this.audio.paused ? "paused" : "running";
  }

  get ctx() {
    return { state: this.audioState };
  }

  _cancelFade() {
    if (this._fadeRaf) {
      cancelAnimationFrame(this._fadeRaf);
      this._fadeRaf = null;
    }
  }

  _setSafeVolume(v) {
    const clamped = Math.max(0, Math.min(1, v));
    this._logicalVolume = clamped;
    try {
      this.audio.volume = clamped;
    } catch (_) {
      // iOS Safari treats audio.volume as read-only
    }
  }

  _rampVolume(targetVol, durationSec = 0.7, onDone = null) {
    this._cancelFade();
    const startVol = this._logicalVolume;
    const endVol = Math.max(0, Math.min(1, targetVol));
    const durMs = Math.max(16, durationSec * 1000);
    const t0 = performance.now();

    const step = (now) => {
      const p = Math.min(1, (now - t0) / durMs);
      const ease = p * (2 - p);
      this._setSafeVolume(startVol + (endVol - startVol) * ease);
      if (p < 1) {
        this._fadeRaf = requestAnimationFrame(step);
      } else {
        this._fadeRaf = null;
        if (onDone) onDone();
      }
    };
    this._fadeRaf = requestAnimationFrame(step);
  }

  playSealChime() {
    // Keep gesture completely dedicated to unlocking HTML5 <audio> cleanly
  }

  startSong(index, volume = 0.72) {
    const song = SONGS_CONFIG[index];
    if (!song) return;

    this._cancelFade();
    const token = ++this._playToken;
    this.isMuted = false;
    this.targetVolume = Math.max(0.05, Math.min(1, volume));

    const sameTrack = this.currentIndex === index && this.audio.getAttribute("data-song-id") === song.id;
    this.currentIndex = index;

    if (!sameTrack) {
      this.audio.pause();
      this.audio.src = song.src;
      this.audio.setAttribute("data-song-id", song.id);
      this.audio.currentTime = 0;
    }

    this.audio.muted = false;
    this._setSafeVolume(0.08);

    // Call play() synchronously inside the tap handler so mobile Safari/Chrome unlocks audio
    const playPromise = this.audio.play();
    this.isPlaying = true;
    this._rampVolume(this.targetVolume, 0.85);

    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch((err) => {
        if (token === this._playToken) {
          console.warn("Audio playback deferred or blocked:", err?.message || err);
          this.isPlaying = false;
        }
      });
    }
  }

  setVolume(vol, fadeSec = 0.5) {
    if (this.isMuted || this.currentIndex < 0) return;
    this.targetVolume = Math.max(0.02, Math.min(1, vol));
    this._rampVolume(this.targetVolume, fadeSec);
  }

  mute() {
    this.isMuted = true;
    this.isPlaying = false;
    const token = ++this._playToken;
    this._rampVolume(0, 0.28, () => {
      if (token === this._playToken && this.isMuted) {
        this.audio.pause();
        this.audio.muted = true;
      }
    });
  }

  pauseForTab() {
    this._cancelFade();
    if (!this.audio.paused) {
      this.audio.pause();
    }
    this.isPlaying = false;
  }

  resumeForTab() {
    if (this.isMuted || this.currentIndex < 0) return;
    this.audio.muted = false;
    this._setSafeVolume(0.1);
    const p = this.audio.play();
    this.isPlaying = true;
    this._rampVolume(this.targetVolume, 0.6);
    if (p && typeof p.catch === "function") {
      p.catch(() => {
        this.isPlaying = false;
      });
    }
  }
}

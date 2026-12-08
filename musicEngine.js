/**
 * ============================================================================
 *  AD-FREE STUDIO WEB AUDIO SCORE ENGINE
 *  Original copyright-free Indian-inspired melodies (Bansuri, Santoor, Pad, Tanpura)
 *  with stereo hall reverb. Zero ads, zero network lag, instant mobile playback.
 * ============================================================================
 */
export const SONGS_CONFIG = [
  {
    id: "morning-sun",
    title: "Morning Sun",
    singer: "Bansuri & Santoor",
    film: "Raag Bilawal",
    year: "Joyful",
    accent: "#f4b6c2",
    bpm: 78,
    instrument: "flute-harp",
    rootHz: 261.63, // C4
    scaleSemis: [0, 2, 4, 5, 7, 9, 11, 12, 14, 16],
    melody: [
      [0, 1], [2, 1], [4, 1.5], [5, 0.5], [4, 1], [2, 1],
      [4, 1], [7, 1.5], [5, 0.5], [4, 2],
      [7, 1], [9, 1], [8, 1], [7, 1], [5, 1], [4, 1],
      [2, 1], [4, 1], [2, 1.5], [0, 2.5]
    ],
    arpPattern: [0, 4, 7, 4]
  },
  {
    id: "golden-hour",
    title: "Golden Hour",
    singer: "Warm Harp & Pad",
    film: "Raag Bhupali",
    year: "Warm",
    accent: "#f6dca5",
    bpm: 74,
    instrument: "santoor",
    rootHz: 293.66, // D4
    scaleSemis: [0, 2, 4, 7, 9, 12, 14, 16],
    melody: [
      [0, 1], [2, 1], [3, 1.5], [4, 0.5], [5, 2],
      [4, 1], [3, 1], [2, 1], [0, 1], [2, 2],
      [3, 1], [5, 1], [6, 1], [5, 1], [4, 1], [3, 1],
      [2, 1], [3, 1], [2, 1], [0, 2.5]
    ],
    arpPattern: [0, 2, 3, 5]
  },
  {
    id: "evening-glow",
    title: "Evening Glow",
    singer: "Bansuri Flute",
    film: "Raag Yaman",
    year: "Serene",
    accent: "#e5ba73",
    bpm: 70,
    instrument: "flute-harp",
    rootHz: 293.66, // D4 (Kalyan with sharp 4th)
    scaleSemis: [0, 2, 4, 6, 7, 9, 11, 12, 14],
    melody: [
      [6 - 7, 1], [0, 1], [2, 1.5], [3, 0.5], [4, 2],
      [4, 1], [5, 1], [6, 1.5], [7, 0.5], [6, 1], [4, 1],
      [5, 1], [4, 1], [3, 1], [2, 1], [1, 1], [2, 1],
      [0, 3]
    ],
    arpPattern: [0, 2, 4, 7]
  },
  {
    id: "monsoon-joy",
    title: "Monsoon Joy",
    singer: "Santoor & Chimes",
    film: "Raag Desh",
    year: "Playful",
    accent: "#8bc6d6",
    bpm: 84,
    instrument: "santoor",
    rootHz: 349.23, // F4
    scaleSemis: [0, 2, 4, 5, 7, 9, 10, 12, 14],
    melody: [
      [1, 0.5], [2, 0.5], [4, 1], [4, 1], [5, 1], [4, 1],
      [7, 1], [6, 1], [4, 1], [2, 1],
      [1, 0.5], [2, 0.5], [4, 1], [5, 1], [7, 1.5], [4, 0.5],
      [2, 1], [1, 1], [0, 2]
    ],
    arpPattern: [0, 4, 7, 4]
  },
  {
    id: "gentle-breeze",
    title: "Gentle Breeze",
    singer: "Mountain Flute",
    film: "Raag Pahadi",
    year: "Nostalgic",
    accent: "#f0a372",
    bpm: 72,
    instrument: "flute-harp",
    rootHz: 311.13, // Eb4
    scaleSemis: [0, 2, 4, 7, 9, 12, 14, 16],
    melody: [
      [2, 1], [3, 1], [4, 1.5], [5, 0.5], [4, 1], [3, 1],
      [2, 1.5], [0, 0.5], [2, 2],
      [4, 1], [5, 1], [6, 1], [5, 1], [4, 1], [3, 1],
      [2, 1], [1, 1], [0, 2.5]
    ],
    arpPattern: [0, 3, 4, 5]
  },
  {
    id: "festive-lanterns",
    title: "Festive Lanterns",
    singer: "Plucked Santoor",
    film: "Raag Khamaj",
    year: "Celebratory",
    accent: "#f4b6c2",
    bpm: 82,
    instrument: "santoor",
    rootHz: 220.0, // A3
    scaleSemis: [0, 2, 4, 5, 7, 9, 10, 11, 12, 14],
    melody: [
      [2, 1], [4, 1], [5, 1], [8, 1.5], [7, 0.5], [5, 1],
      [4, 1], [5, 1], [4, 1], [2, 1],
      [4, 1], [8, 1], [9, 1], [8, 1], [5, 1], [4, 1],
      [2, 1], [1, 1], [0, 2]
    ],
    arpPattern: [0, 2, 4, 8]
  },
  {
    id: "sweet-courtyard",
    title: "Sweet Courtyard",
    singer: "Harp & Bells",
    film: "Raag Hansadhwani",
    year: "Uplifting",
    accent: "#c9a8eb",
    bpm: 80,
    instrument: "santoor",
    rootHz: 329.63, // E4
    scaleSemis: [0, 2, 4, 7, 11, 12, 14, 16],
    melody: [
      [0, 1], [1, 0.5], [2, 0.5], [3, 1], [4, 1], [5, 2],
      [4, 1], [3, 1], [2, 1], [1, 1],
      [2, 1], [3, 1], [5, 1.5], [4, 0.5], [3, 1], [2, 1],
      [1, 1], [2, 1], [0, 2.5]
    ],
    arpPattern: [0, 2, 3, 5]
  },
  {
    id: "twilight-chai",
    title: "Twilight Chai",
    singer: "Acoustic Strings",
    film: "Raag Tilak Kamod",
    year: "Cozy",
    accent: "#e7bc74",
    bpm: 74,
    instrument: "flute-harp",
    rootHz: 261.63, // C4
    scaleSemis: [0, 2, 4, 5, 7, 9, 11, 12, 14],
    melody: [
      [0, 1], [1, 1], [2, 1], [4, 1.5], [2, 0.5], [1, 1],
      [4, 1], [5, 1], [7, 1.5], [5, 0.5], [4, 2],
      [6, 1], [7, 1], [5, 1], [4, 1], [2, 1], [1, 1],
      [2, 1], [0, 2.5]
    ],
    arpPattern: [0, 2, 4, 7]
  }
];

function semiToFreq(rootHz, semis) {
  return rootHz * Math.pow(2, semis / 12);
}

export class StudioMusicEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.dryGain = null;
    this.wetGain = null;
    this.reverb = null;
    this.droneNodes = [];
    this.isPlaying = false;
    this.isMuted = false;
    this.currentSongIndex = 0;
    this.targetVolume = 0.42;
    this.stepTimer = 0;
    this.arpTimer = 0;
    this.melodyStep = 0;
    this.arpStep = 0;
    this.prevNoteFreq = null;
  }

  ensureContext() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      this.ctx = new AC();

      // Master dynamics compressor + warm speaker-friendly lowpass
      const comp = this.ctx.createDynamicsCompressor();
      comp.threshold.value = -16;
      comp.ratio.value = 3;

      const warmShelf = this.ctx.createBiquadFilter();
      warmShelf.type = "lowpass";
      warmShelf.frequency.value = 5200;

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.0001;

      this.dryGain = this.ctx.createGain();
      this.dryGain.gain.value = 0.72;

      this.wetGain = this.ctx.createGain();
      this.wetGain.gain.value = 0.34;

      this.reverb = this.ctx.createConvolver();
      this.reverb.buffer = this.buildHallImpulse(2.3);

      this.dryGain.connect(this.masterGain);
      this.wetGain.connect(this.reverb);
      this.reverb.connect(this.masterGain);

      this.masterGain.connect(warmShelf);
      warmShelf.connect(comp);
      comp.connect(this.ctx.destination);
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return true;
  }

  buildHallImpulse(seconds) {
    const rate = this.ctx.sampleRate;
    const len = Math.floor(rate * seconds);
    const buf = this.ctx.createBuffer(2, len, rate);
    for (let ch = 0; ch < 2; ch++) {
      const data = buf.getChannelData(ch);
      let lp = 0;
      for (let i = 0; i < len; i++) {
        const t = i / len;
        const env = Math.pow(1 - t, 2.6) * (i < rate * 0.025 ? i / (rate * 0.025) : 1);
        const white = Math.random() * 2 - 1;
        lp = lp * 0.65 + white * 0.35; // Smooth warm concert-hall tail
        data[i] = lp * env;
      }
    }
    return buf;
  }

  playSealChime() {
    if (!this.ensureContext()) return;
    const now = this.ctx.currentTime;
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + i * 0.065);
      g.gain.setValueAtTime(0.0001, now + i * 0.065);
      g.gain.linearRampToValueAtTime(0.09, now + i * 0.065 + 0.03);
      g.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.065 + 1.6);
      osc.connect(g);
      g.connect(this.dryGain);
      g.connect(this.wetGain);
      osc.start(now + i * 0.065);
      osc.stop(now + i * 0.065 + 1.7);
    });
  }

  startSong(index = 0, volume = 0.42) {
    if (!this.ensureContext()) return;
    this.isMuted = false;
    this.currentSongIndex = index;
    this.targetVolume = volume;
    this.stopLoops();
    this.stopDrone();

    const song = SONGS_CONFIG[index] || SONGS_CONFIG[0];
    this.isPlaying = true;
    this.melodyStep = 0;
    this.arpStep = 0;
    this.prevNoteFreq = null;

    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
    this.masterGain.gain.linearRampToValueAtTime(volume, now + 1.1);

    this.startTanpuraPad(song.rootHz);
    this.scheduleMelodyStep(song);
    this.scheduleArpStep(song);
  }

  startTanpuraPad(rootHz) {
    const now = this.ctx.currentTime;
    const padGain = this.ctx.createGain();
    padGain.gain.value = 0.14;

    const padFilter = this.ctx.createBiquadFilter();
    padFilter.type = "lowpass";
    padFilter.frequency.value = 390;

    // Slow breathing filter modulation
    const lfo = this.ctx.createOscillator();
    const lfoGain = this.ctx.createGain();
    lfo.frequency.value = 0.16;
    lfoGain.gain.value = 95;
    lfo.connect(lfoGain);
    lfoGain.connect(padFilter.frequency);
    lfo.start(now);

    padGain.connect(padFilter);
    padFilter.connect(this.dryGain);
    padFilter.connect(this.wetGain);

    const freqs = [rootHz * 0.5, rootHz * 0.75, rootHz, rootHz * 1.5];
    this.droneNodes = [lfo];
    freqs.forEach((f, idx) => {
      const osc = this.ctx.createOscillator();
      osc.type = idx % 2 === 0 ? "triangle" : "sine";
      osc.frequency.value = f;
      osc.detune.value = (idx - 1.5) * 3.5;
      osc.connect(padGain);
      osc.start(now);
      this.droneNodes.push(osc);
    });
  }

  scheduleMelodyStep(song) {
    if (!this.isPlaying || this.isMuted) return;
    const [scaleIdx, beats] = song.melody[this.melodyStep % song.melody.length];
    this.melodyStep++;

    const beatSec = 60 / song.bpm;
    const durSec = beats * beatSec;

    // Allow negative scaleIdx for lower Ni/Dha pickup notes
    let semis = 0;
    if (scaleIdx < 0) {
      semis = song.scaleSemis[song.scaleSemis.length - 1] - 12 - (Math.abs(scaleIdx) - 1) * 2;
    } else {
      semis = song.scaleSemis[Math.min(song.scaleSemis.length - 1, scaleIdx)];
    }
    const freq = semiToFreq(song.rootHz, semis);

    if (song.instrument === "flute-harp") {
      this.playBansuriNote(freq, durSec);
    } else {
      this.playSantoorNote(freq, durSec * 1.25, 0.24);
    }
    this.prevNoteFreq = freq;

    this.stepTimer = setTimeout(() => this.scheduleMelodyStep(song), durSec * 1000);
  }

  scheduleArpStep(song) {
    if (!this.isPlaying || this.isMuted) return;
    const idx = song.arpPattern[this.arpStep % song.arpPattern.length];
    const semis = song.scaleSemis[idx % song.scaleSemis.length];
    const freq = semiToFreq(song.rootHz, semis);
    const beatMs = (60 / song.bpm) * 500; // eighth-note gentle pulse

    // Play soft santoor/harp accompaniment
    this.playSantoorNote(freq * (this.arpStep % 4 === 3 ? 2 : 1), 1.4, 0.085);
    if (this.arpStep % 8 === 0) {
      this.playBellSparkle(semiToFreq(song.rootHz, 12) * 2);
    }
    this.arpStep++;
    this.arpTimer = setTimeout(() => this.scheduleArpStep(song), beatMs);
  }

  playBansuriNote(freq, durSec) {
    const now = this.ctx.currentTime;
    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    osc1.type = "triangle";
    osc2.type = "sine";

    // Subtle meend (portamento slide) from previous melody note
    const startFreq = this.prevNoteFreq ? this.prevNoteFreq : freq * 0.96;
    osc1.frequency.setValueAtTime(startFreq, now);
    osc1.frequency.exponentialRampToValueAtTime(freq, now + 0.09);
    osc2.frequency.setValueAtTime(startFreq * 2, now);
    osc2.frequency.exponentialRampToValueAtTime(freq * 2, now + 0.09);

    // Expressive vibrato LFO
    const vib = this.ctx.createOscillator();
    const vibGain = this.ctx.createGain();
    vib.frequency.value = 5.1;
    vibGain.gain.setValueAtTime(0, now);
    vibGain.gain.linearRampToValueAtTime(freq * 0.011, now + Math.min(0.35, durSec * 0.45));
    vib.connect(vibGain);
    vibGain.connect(osc1.frequency);

    const osc2Gain = this.ctx.createGain();
    osc2Gain.gain.value = 0.08;

    const filter = this.ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 1700;

    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.24, now + 0.12);
    env.gain.setValueAtTime(0.2, now + Math.max(0.14, durSec * 0.72));
    env.gain.exponentialRampToValueAtTime(0.0001, now + durSec + 0.18);

    osc1.connect(filter);
    osc2.connect(osc2Gain);
    osc2Gain.connect(filter);
    filter.connect(env);
    env.connect(this.dryGain);
    env.connect(this.wetGain);

    osc1.start(now);
    osc2.start(now);
    vib.start(now);
    const stopAt = now + durSec + 0.22;
    osc1.stop(stopAt);
    osc2.stop(stopAt);
    vib.stop(stopAt);
  }

  playSantoorNote(freq, durSec, peak = 0.22) {
    const now = this.ctx.currentTime;
    const o1 = this.ctx.createOscillator();
    const o2 = this.ctx.createOscillator();
    o1.type = "triangle";
    o2.type = "sine";
    o1.frequency.setValueAtTime(freq, now);
    o2.frequency.setValueAtTime(freq * 2, now);
    o2.detune.value = 4.5;

    const o2g = this.ctx.createGain();
    o2g.gain.value = 0.26;

    const lp = this.ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.setValueAtTime(2800, now);
    lp.frequency.exponentialRampToValueAtTime(480, now + Math.min(1.1, durSec));

    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(peak, now + 0.018);
    env.gain.exponentialRampToValueAtTime(0.0001, now + durSec + 0.35);

    o1.connect(lp);
    o2.connect(o2g);
    o2g.connect(lp);
    lp.connect(env);
    env.connect(this.dryGain);
    env.connect(this.wetGain);

    o1.start(now);
    o2.start(now);
    const stopAt = now + durSec + 0.4;
    o1.stop(stopAt);
    o2.stop(stopAt);
  }

  playBellSparkle(freq) {
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.032, now + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 1.2);
    osc.connect(g);
    g.connect(this.wetGain);
    osc.start(now);
    osc.stop(now + 1.25);
  }

  setVolume(vol, fadeSec = 0.7) {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
    this.masterGain.gain.linearRampToValueAtTime(Math.max(0.0001, vol), now + fadeSec);
  }

  mute() {
    this.isMuted = true;
    this.isPlaying = false;
    this.stopLoops();
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
      this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.5);
      setTimeout(() => {
        if (this.isMuted) this.stopDrone();
      }, 550);
    }
  }

  pauseForTab() {
    if (!this.isPlaying || this.isMuted) return;
    this.stopLoops();
    this.setVolume(0.0001, 0.25);
  }

  resumeForTab() {
    if (this.isMuted || !this.isPlaying) return;
    this.startSong(this.currentSongIndex, this.targetVolume);
  }

  stopLoops() {
    clearTimeout(this.stepTimer);
    clearTimeout(this.arpTimer);
  }

  stopDrone() {
    this.droneNodes.forEach((n) => {
      try { n.stop(); } catch (_) {}
    });
    this.droneNodes = [];
  }
}

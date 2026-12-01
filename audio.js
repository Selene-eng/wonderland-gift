/**
 * Wonderland Gift — Web Audio Synthesizer, Foley FX, Voice Recorder & Mic Blow Detector
 * Zero external audio dependencies; supports custom user-recorded/uploaded audio seamlessly.
 */
class WonderlandAudio {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.musicPlaying = false;
    this.musicTimer = null;
    this.musicElapsed = 0;
    this.musicDuration = 32; // 32-second dreamy music box loop
    this.stepIndex = 0;
    this.melodyKey = "waltz";
    this.customBgmAudio = null;
    this.onProgressCallback = null;

    // Mic blow detection state
    this.micStream = null;
    this.micSource = null;
    this.micAnalyser = null;
    this.micSilentGain = null;
    this.micRaf = null;
    this.isMicListening = false;

    // MediaRecorder for custom voice messages
    this.mediaRecorder = null;
    this.recordChunks = [];
    this.isRecording = false;
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state !== "running") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  setMuted(m) {
    this.muted = m;
    if (this.customBgmAudio) {
      this.customBgmAudio.muted = m;
    }
  }

  // --- Tactile Foley Sound Effects ---
  playTearTick(progress = 0.5) {
    const ctx = this.ensureContext();
    if (!ctx || this.muted) return;
    const now = ctx.currentTime;
    const bufferSize = Math.floor(ctx.sampleRate * 0.035);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.35));
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = 1400 + progress * 900;
    filter.Q.value = 2.2;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.035);

    noise.connect(filter).connect(gain).connect(ctx.destination);
    noise.start(now);
  }

  playTicketComplete() {
    const ctx = this.ensureContext();
    if (!ctx || this.muted) return;
    // Crisp paper rip + twinkling chime
    this.playTearTick(1);
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, idx) => {
      setTimeout(() => this.playBellNote(freq, 0.75, 0.11), 90 + idx * 85);
    });
  }

  playWindUpRatchet() {
    const ctx = this.ensureContext();
    if (!ctx || this.muted) return;
    [0, 75, 155, 245, 340].forEach((ms, idx) => {
      setTimeout(() => {
        if (!this.ctx) return;
        const t = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(680 + idx * 70, t);
        osc.frequency.exponentialRampToValueAtTime(280, t + 0.035);
        g.gain.setValueAtTime(0.16, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.038);
        osc.connect(g).connect(this.ctx.destination);
        osc.start(t);
        osc.stop(t + 0.04);
      }, ms);
    });
  }

  playGashaponCrank() {
    const ctx = this.ensureContext();
    if (!ctx || this.muted) return;
    [0, 90, 180, 280, 390].forEach((ms, i) => {
      setTimeout(() => {
        const t = ctx.currentTime;
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(320 + (i % 2) * 90, t);
        g.gain.setValueAtTime(0.12, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.045);
        osc.connect(g).connect(ctx.destination);
        osc.start(t);
        osc.stop(t + 0.05);
      }, ms);
    });
    // Capsule pop + sparkle chime
    setTimeout(() => {
      this.playBellNote(587.33, 0.45, 0.14);
      setTimeout(() => this.playBellNote(880, 0.65, 0.14), 110);
      setTimeout(() => this.playBellNote(1174.66, 0.8, 0.12), 220);
    }, 560);
  }

  playShutterSound() {
    const ctx = this.ensureContext();
    if (!ctx || this.muted) return;
    const now = ctx.currentTime;
    // Crisp shutter click
    const bufLen = Math.floor(ctx.sampleRate * 0.05);
    const buf = ctx.createBuffer(1, bufLen, ctx.sampleRate);
    const ch = buf.getChannelData(0);
    for (let i = 0; i < bufLen; i++) {
      ch[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufLen * 0.2));
    }
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const g = ctx.createGain();
    g.gain.value = 0.26;
    src.connect(g).connect(ctx.destination);
    src.start(now);

    // Soft Polaroid motor whirr as photo ejects
    const osc = ctx.createOscillator();
    const wg = ctx.createGain();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(155, now + 0.08);
    osc.frequency.linearRampToValueAtTime(175, now + 0.68);
    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 460;
    wg.gain.setValueAtTime(0.001, now + 0.07);
    wg.gain.linearRampToValueAtTime(0.05, now + 0.14);
    wg.gain.linearRampToValueAtTime(0.001, now + 0.72);
    osc.connect(lp).connect(wg).connect(ctx.destination);
    osc.start(now + 0.07);
    osc.stop(now + 0.75);
  }

  playCelebrationChime() {
    const ctx = this.ensureContext();
    if (!ctx || this.muted) return;
    // Happy Birthday opening music-box phrase + sparkling arpeggio
    const phrase = [
      [392.0, 0], [392.0, 210], [440.0, 420], [392.0, 720],
      [523.25, 1020], [493.88, 1340], [659.25, 1750], [783.99, 1920], [1046.5, 2100]
    ];
    phrase.forEach(([freq, delay]) => {
      setTimeout(() => this.playBellNote(freq, 1.15, 0.13), delay);
    });
  }

  // Tactile Metallic Coin-Scratch Foley for Scene 05 Lucky Scratch Cards!
  playScratchTick() {
    const ctx = this.ensureContext();
    if (!ctx || this.muted) return;
    const now = ctx.currentTime;
    if (this._lastScratchTime && now - this._lastScratchTime < 0.055) return;
    this._lastScratchTime = now;

    const len = Math.floor(ctx.sampleRate * 0.032);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.5));
    }
    const src = ctx.createBufferSource();
    src.buffer = buf;

    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.value = 2600 + Math.random() * 700;
    bp.Q.value = 1.8;

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.065, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.032);
    src.connect(bp).connect(g).connect(ctx.destination);
    src.start(now);
  }

  // Soft rising whistle + warm sky bloom & sparkle crackle for Scene 06 Night Fireworks!
  playFireworkLaunch() {
    const ctx = this.ensureContext();
    if (!ctx || this.muted) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(340, now);
    osc.frequency.exponentialRampToValueAtTime(980, now + 0.42);
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.055, now + 0.06);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.44);
    osc.connect(g).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.46);
  }

  playFireworkBurst(isSpecial = false) {
    const ctx = this.ensureContext();
    if (!ctx || this.muted) return;
    const now = ctx.currentTime;

    // Warm distant thump + sparkle noise tail
    const len = Math.floor(ctx.sampleRate * 0.55);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      const env = Math.exp(-i / (len * 0.24));
      const crackle = Math.random() > 0.96 ? (Math.random() * 2 - 1) * 1.6 : (Math.random() * 2 - 1) * 0.45;
      data[i] = crackle * env;
    }
    const src = ctx.createBufferSource();
    src.buffer = buf;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = isSpecial ? 1100 : 820;
    filter.Q.value = 0.85;

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.18, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.54);
    src.connect(filter).connect(g).connect(ctx.destination);
    src.start(now);

    // Shimmering celesta star-chords on burst
    const chords = isSpecial
      ? [523.25, 659.25, 783.99, 1046.5, 1318.5]
      : [659.25, 880.0, 1046.5];
    chords.forEach((f, idx) => {
      setTimeout(() => this.playBellNote(f, 0.95, 0.065), idx * 55);
    });
  }

  playBellNote(freq, duration = 1.3, volume = 0.11) {
    const ctx = this.ensureContext();
    if (!ctx || this.muted || !freq) return;
    const now = ctx.currentTime;

    // Fundamental + delicate celesta overtone (3x harmonic)
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain1 = ctx.createGain();
    const gain2 = ctx.createGain();

    osc1.type = "sine";
    osc1.frequency.setValueAtTime(freq, now);

    osc2.type = "sine";
    osc2.frequency.setValueAtTime(freq * 3, now);

    gain1.gain.setValueAtTime(0.0001, now);
    gain1.gain.linearRampToValueAtTime(volume, now + 0.012);
    gain1.gain.exponentialRampToValueAtTime(0.0008, now + duration);

    gain2.gain.setValueAtTime(0.0001, now);
    gain2.gain.linearRampToValueAtTime(volume * 0.18, now + 0.008);
    gain2.gain.exponentialRampToValueAtTime(0.0001, now + duration * 0.35);

    osc1.connect(gain1).connect(ctx.destination);
    osc2.connect(gain2).connect(ctx.destination);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + duration + 0.05);
    osc2.stop(now + duration * 0.4);
  }

  setMelody(melodyKey) {
    const wasPlaying = this.musicPlaying;
    if (wasPlaying) this.pauseMusicBox();
    this.melodyKey = melodyKey || "waltz";
    this.stepIndex = 0;
    this.musicElapsed = 0;
    if (wasPlaying) this.startMusicBox();
  }

  // --- Dreamy Carousel Music Box Multi-Melody Arrangement (4 Built-in Classics!) ---
  startMusicBox() {
    this.ensureContext();
    if (this.customBgmAudio) {
      this.customBgmAudio.muted = this.muted;
      this.customBgmAudio.play().catch(() => {});
      this.musicPlaying = true;
      this._startProgressTicker();
      return;
    }
    if (this.musicPlaying) return;
    this.musicPlaying = true;

    const MELODIES = {
      // 1. Dreamy Wonderland Waltz (F Major)
      waltz: [
        [698.46, 261.63], [0], [880.00], [783.99, 349.23], [698.46], [587.33],
        [523.25, 220.00], [0], [587.33], [698.46, 349.23], [0], [523.25],
        [466.16, 233.08], [523.25], [587.33], [698.46, 293.66], [0], [587.33],
        [523.25, 261.63], [0], [392.00], [523.25, 329.63], [0], [0]
      ],
      // 2. Happy Birthday Celesta Music Box (G Major)
      birthday: [
        [392.00], [392.00], [440.00, 196.00], [0], [392.00], [0], [523.25, 261.63], [0], [493.88, 246.94], [0], [0],
        [392.00], [392.00], [440.00, 293.66], [0], [392.00], [0], [587.33, 293.66], [0], [523.25, 196.00], [0], [0],
        [392.00], [392.00], [783.99, 196.00], [0], [659.25], [0], [523.25, 261.63], [0], [493.88], [440.00], [0],
        [698.46], [698.46], [659.25, 261.63], [0], [523.25], [0], [587.33, 293.66], [0], [523.25, 261.63], [0], [0]
      ],
      // 3. Canon in D Romantic Music Box
      canon: [
        [739.99, 293.66], [587.33], [659.25, 220.00], [493.88], [587.33, 246.94], [440.00], [587.33, 185.00], [659.25],
        [739.99, 196.00], [587.33], [587.33, 293.66], [440.00], [493.88, 196.00], [587.33], [659.25, 220.00], [739.99],
        [880.00, 293.66], [739.99], [987.77, 220.00], [880.00], [739.99, 246.94], [659.25], [739.99, 185.00], [880.00]
      ],
      // 4. Summer Breeze Lullaby (C Major)
      breeze: [
        [659.25, 261.63], [783.99], [1046.50], [987.77, 246.94], [783.99], [659.25],
        [698.46, 220.00], [880.00], [783.99, 196.00], [659.25], [587.33], [0],
        [523.25, 174.61], [659.25], [783.99], [880.00, 220.00], [783.99], [659.25],
        [587.33, 196.00], [659.25], [523.25, 261.63], [0], [0], [0]
      ]
    };

    const score = MELODIES[this.melodyKey] || MELODIES.waltz;
    const stepMs = this.melodyKey === "birthday" ? 290 : 330;
    this.musicDuration = Math.max(16, Math.round((score.length * stepMs) / 1000) * 2);

    const tick = () => {
      if (!this.musicPlaying) return;
      const chord = score[this.stepIndex % score.length];
      if (chord && chord[0] > 0) {
        this.playBellNote(chord[0], 1.45, 0.11);
        if (chord[1]) {
          this.playBellNote(chord[1], 1.7, 0.065);
        }
      }
      this.stepIndex++;
      this.musicElapsed = (this.musicElapsed + stepMs / 1000) % this.musicDuration;
      if (this.onProgressCallback) {
        this.onProgressCallback(this.musicElapsed, this.musicDuration);
      }
    };

    tick();
    this.musicTimer = setInterval(tick, stepMs);
  }

  pauseMusicBox() {
    this.musicPlaying = false;
    if (this.musicTimer) {
      clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
    if (this.customBgmAudio) {
      this.customBgmAudio.pause();
    }
  }

  seekMusic(percent) {
    if (this.customBgmAudio && this.customBgmAudio.duration) {
      this.customBgmAudio.currentTime = (percent / 100) * this.customBgmAudio.duration;
      return;
    }
    this.musicElapsed = (percent / 100) * this.musicDuration;
    this.stepIndex = Math.floor((percent / 100) * 96);
    if (this.onProgressCallback) {
      this.onProgressCallback(this.musicElapsed, this.musicDuration);
    }
  }

  setCustomBgm(dataUrl) {
    this.pauseMusicBox();
    if (!dataUrl) {
      this.customBgmAudio = null;
      return;
    }
    this.customBgmAudio = new Audio(dataUrl);
    this.customBgmAudio.loop = true;
    this.customBgmAudio.addEventListener("timeupdate", () => {
      if (this.onProgressCallback && this.customBgmAudio.duration) {
        this.onProgressCallback(this.customBgmAudio.currentTime, this.customBgmAudio.duration);
      }
    });
  }

  _startProgressTicker() {
    if (this.musicTimer) clearInterval(this.musicTimer);
  }

  // --- Browser Voice Recording for Personalized Carousel Voice Bubbles ---
  async startVoiceRecording() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      throw new Error("当前浏览器环境不支持录音，请直接使用“上传录音”功能。");
    }
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    this.recordChunks = [];
    this.mediaRecorder = new MediaRecorder(stream);
    this.mediaRecorder.ondataavailable = (e) => {
      if (e.data && e.data.size > 0) this.recordChunks.push(e.data);
    };
    this.mediaRecorder.start();
    this.isRecording = true;
  }

  stopVoiceRecording() {
    return new Promise((resolve) => {
      if (!this.mediaRecorder || !this.isRecording) {
        resolve(null);
        return;
      }
      this.mediaRecorder.onstop = () => {
        const blob = new Blob(this.recordChunks, { type: this.mediaRecorder.mimeType || "audio/webm" });
        const tracks = this.mediaRecorder.stream.getTracks();
        tracks.forEach((t) => t.stop());
        this.isRecording = false;
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result);
        reader.readAsDataURL(blob);
      };
      this.mediaRecorder.stop();
    });
  }

  playBlowOutWhoosh() {
    const ctx = this.ensureContext();
    if (!ctx || this.muted) return;
    const now = ctx.currentTime;
    const len = Math.floor(ctx.sampleRate * 0.28);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      const t = i / len;
      d[i] = (Math.random() * 2 - 1) * Math.sin(Math.PI * t) * (1 - t * 0.5);
    }
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.setValueAtTime(1400, now);
    lp.frequency.exponentialRampToValueAtTime(320, now + 0.26);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.09, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.27);
    src.connect(lp).connect(g).connect(ctx.destination);
    src.start(now);
  }

  // --- High-Sensitivity Dual-Domain (Time RMS + Full-Spectrum Air Hiss) Blow Detector ---
  async startBlowDetection(onLevel, onBlowTrigger) {
    if (this.isMicListening) return true;
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      return false;
    }
    try {
      const ctx = this.ensureContext();
      if (!ctx) return false;

      // Request mic with autoGainControl enabled so soft phone-distance breaths are amplified clearly;
      // fall back to plain { audio: true } if any mobile WebView rejects specific constraints.
      try {
        this.micStream = await navigator.mediaDevices.getUserMedia({
          audio: {
            echoCancellation: false,
            noiseSuppression: false,
            autoGainControl: true
          }
        });
      } catch {
        this.micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
      }

      // CRITICAL on iOS Safari / WeChat / Chrome: getUserMedia often suspends/interrupts AudioContext!
      if (ctx.state !== "running") {
        await ctx.resume().catch(() => {});
      }

      this.micSource = ctx.createMediaStreamSource(this.micStream);
      this.micAnalyser = ctx.createAnalyser();
      this.micAnalyser.fftSize = 1024;
      this.micAnalyser.minDecibels = -95;
      this.micAnalyser.maxDecibels = -25;
      this.micAnalyser.smoothingTimeConstant = 0.35;

      // CRITICAL WebKit/Chromium pull fix: connect Analyser through a 0-gain node to destination
      // so the audio thread always pulls live microphone samples into the AnalyserNode!
      this.micSilentGain = ctx.createGain();
      this.micSilentGain.gain.value = 0;
      this.micSource.connect(this.micAnalyser);
      this.micAnalyser.connect(this.micSilentGain);
      this.micSilentGain.connect(ctx.destination);

      const freqData = new Uint8Array(this.micAnalyser.frequencyBinCount);
      const timeData = new Uint8Array(this.micAnalyser.fftSize);
      this.isMicListening = true;

      let baseline = -1;
      let frameCount = 0;
      let blowCharge = 0;
      let lastTriggerAt = 0;

      const sample = () => {
        if (!this.isMicListening || !this.micAnalyser) return;
        if (ctx.state !== "running") {
          ctx.resume().catch(() => {});
        }

        this.micAnalyser.getByteTimeDomainData(timeData);
        this.micAnalyser.getByteFrequencyData(freqData);

        // 1. Time-domain RMS & peak (catches direct airflow pressure & waveform bursts)
        let sumSq = 0;
        let peak = 0;
        for (let i = 0; i < timeData.length; i++) {
          const v = (timeData[i] - 128) / 128;
          const av = Math.abs(v);
          sumSq += v * v;
          if (av > peak) peak = av;
        }
        const rms = Math.sqrt(sumSq / timeData.length);
        const timeScore = Math.min(100, rms * 720 + peak * 90);

        // 2. Frequency-domain low wind rumble (bins 1..20) + high breath air-hiss (bins 24..110, survives mobile OS noise suppression!)
        let lowSum = 0;
        for (let i = 1; i <= 20; i++) lowSum += freqData[i];
        let hissSum = 0;
        for (let j = 24; j <= 110; j++) hissSum += freqData[j];

        const lowAvg = lowSum / 20;
        const hissAvg = hissSum / 87;
        const freqScore = lowAvg * 0.46 + hissAvg * 0.64;

        const rawSignal = Math.max(timeScore, freqScore);
        frameCount++;

        // Auto-calibrate quiet room noise floor without locking onto an immediate blow
        if (baseline < 0) {
          baseline = Math.min(24, rawSignal);
        } else if (frameCount <= 10) {
          baseline = baseline * 0.7 + Math.min(26, rawSignal) * 0.3;
        } else if (rawSignal < baseline) {
          baseline = baseline * 0.85 + rawSignal * 0.15;
        } else if (rawSignal < baseline + 5) {
          baseline = Math.min(30, baseline + 0.02);
        }

        const delta = Math.max(0, rawSignal - baseline - 4.0);
        const normalized = Math.min(1, delta / 24);
        onLevel(normalized);

        const nowMs = performance.now();
        if (normalized >= 0.22) {
          blowCharge += 0.10 + normalized * 0.18;
          if (blowCharge >= 1.0 && nowMs - lastTriggerAt > 260) {
            blowCharge = 0;
            lastTriggerAt = nowMs;
            this.playBlowOutWhoosh();
            onBlowTrigger(Math.max(normalized, 0.8));
          }
        } else {
          blowCharge = Math.max(0, blowCharge - 0.06);
        }

        this.micRaf = requestAnimationFrame(sample);
      };

      this.micRaf = requestAnimationFrame(sample);
      return true;
    } catch (err) {
      this.stopBlowDetection();
      return false;
    }
  }

  stopBlowDetection() {
    this.isMicListening = false;
    if (this.micRaf) {
      cancelAnimationFrame(this.micRaf);
      this.micRaf = null;
    }
    try {
      if (this.micSource) this.micSource.disconnect();
      if (this.micAnalyser) this.micAnalyser.disconnect();
      if (this.micSilentGain) this.micSilentGain.disconnect();
    } catch {}
    this.micSource = null;
    this.micAnalyser = null;
    this.micSilentGain = null;
    if (this.micStream) {
      this.micStream.getTracks().forEach((t) => t.stop());
      this.micStream = null;
    }
  }
}

window.wonderlandAudio = new WonderlandAudio();

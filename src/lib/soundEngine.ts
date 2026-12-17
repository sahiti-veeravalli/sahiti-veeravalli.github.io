// Web Audio API Studio Sound Engine inspired by dkton.at
// Zero external audio files required — all sounds synthesized in real time with warm filters & ADSR envelopes.

class StudioSoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private analyser: AnalyserNode | null = null;
  private freqData: Uint8Array<ArrayBuffer> | null = null;

  private enabled = true;
  private unlocked = false;
  private lastHoverAt = 0;

  // Continuous cursor synth nodes (for footer/stage instrument)
  private synthOscA: OscillatorNode | null = null;
  private synthOscB: OscillatorNode | null = null;
  private synthFilter: BiquadFilterNode | null = null;
  private synthGain: GainNode | null = null;
  private synthNoiseGain: GainNode | null = null;
  private synthActive = false;

  public isEnabled() {
    return this.enabled;
  }

  public isUnlocked() {
    return this.unlocked && this.ctx?.state === "running";
  }

  public setEnabled(next: boolean) {
    this.enabled = next;
    if (!next) {
      this.stopCursorSynth();
    }
    if (this.masterGain && this.ctx) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(next ? 0.65 : 0, now, 0.04);
    }
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;

      const ctx = new AudioCtx();
      const compressor = ctx.createDynamicsCompressor();
      compressor.threshold.value = -16;
      compressor.ratio.value = 4;

      const master = ctx.createGain();
      master.gain.value = this.enabled ? 0.65 : 0;

      const analyser = ctx.createAnalyser();
      analyser.fftSize = 64;
      analyser.smoothingTimeConstant = 0.78;

      master.connect(compressor);
      compressor.connect(analyser);
      analyser.connect(ctx.destination);

      this.ctx = ctx;
      this.masterGain = master;
      this.analyser = analyser;
      this.freqData = new Uint8Array(new ArrayBuffer(analyser.frequencyBinCount));
    }
    return this.ctx;
  }

  public async unlock(playWelcome = false): Promise<boolean> {
    const ctx = this.ensureContext();
    if (!ctx) return false;
    try {
      if (ctx.state === "suspended") {
        await ctx.resume();
      }
      const wasUnlocked = this.unlocked;
      this.unlocked = ctx.state === "running";
      if (this.unlocked && playWelcome && !wasUnlocked && this.enabled) {
        this.playIntroChord();
      }
      return this.unlocked;
    } catch {
      return false;
    }
  }

  /** Returns normalized frequency levels (0..1) for visualizers */
  public getSpectrumLevels(bars = 7): number[] {
    if (!this.analyser || !this.freqData || !this.enabled || !this.unlocked) {
      return Array(bars).fill(0);
    }
    this.analyser.getByteFrequencyData(this.freqData);
    const out: number[] = [];
    const step = Math.max(1, Math.floor(this.freqData.length / bars));
    for (let i = 0; i < bars; i++) {
      let sum = 0;
      for (let j = 0; j < step; j++) {
        sum += this.freqData[Math.min(this.freqData.length - 1, i * step + j)] || 0;
      }
      out.push(Math.min(1, sum / (step * 210)));
    }
    return out;
  }

  private playTone(
    type: OscillatorType,
    freq: number,
    startTime: number,
    duration: number,
    peakGain: number,
    filterHz?: number
  ) {
    if (!this.ctx || !this.masterGain) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);

    if (filterHz) {
      const filter = this.ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(filterHz, startTime);
      osc.connect(filter);
      filter.connect(gain);
    } else {
      osc.connect(gain);
    }

    gain.connect(this.masterGain);
    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.exponentialRampToValueAtTime(
      Math.max(0.0005, peakGain),
      startTime + Math.min(0.018, duration * 0.25)
    );
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.start(startTime);
    osc.stop(startTime + duration + 0.03);
  }

  public playIntroChord() {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx || ctx.state !== "running") return;
    const now = ctx.currentTime;
    // Warm D-minor 9 / Amber cinematic chord
    const notes = [146.83, 220.0, 293.66, 329.63, 440.0, 587.33];
    notes.forEach((hz, idx) => {
      this.playTone("triangle", hz, now + idx * 0.045, 0.55 - idx * 0.04, 0.055, 3200);
    });
    this.playTone("sine", 73.42, now, 0.6, 0.12);
  }

  // dkton.at 63439.js button-lock dual chime + sub body
  public playButtonHover(index = 0) {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx || ctx.state !== "running") return;

    const nowMs = performance.now();
    const damp = nowMs - this.lastHoverAt < 260 ? 0.5 : 1;
    this.lastHoverAt = nowMs;

    const now = ctx.currentTime;
    const ratio = Math.pow(2, (index % 5) / 12);
    [1174.66, 1567.98].forEach((hz, idx) => {
      this.playTone("square", hz * ratio, now + idx * 0.055, 0.048, 0.035 * damp, 4800);
    });
    this.playTone("sine", 78 * ratio, now, 0.09, 0.05 * damp);
  }

  public playButtonPress(index = 0) {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx || ctx.state !== "running") return;

    const now = ctx.currentTime;
    const ratio = Math.pow(2, (index % 5) / 12);
    [1174.66, 1567.98, 2093].forEach((hz, idx) => {
      this.playTone("square", hz * ratio, now + idx * 0.045, 0.055, 0.05, 5200);
    });
    this.playTone("sine", 78 * ratio, now, 0.11, 0.095);
  }

  public playNavTick(index = 0) {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx || ctx.state !== "running") return;
    const now = ctx.currentTime;
    const pentatonic = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66, 1318.5];
    const hz = pentatonic[index % pentatonic.length];
    this.playTone("triangle", hz, now, 0.07, 0.038, 3600);
    this.playTone("sine", 95, now, 0.05, 0.04);
  }

  public playProjectWipe(index = 0) {
    if (!this.enabled || !this.masterGain) return;
    const ctx = this.ensureContext();
    if (!ctx || ctx.state !== "running") return;

    const now = ctx.currentTime;
    const root = 196 * Math.pow(2, ((index % 4) * 2) / 12);
    // Warm filtered sweep + chime
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(root, now);
    osc.frequency.exponentialRampToValueAtTime(root * 1.5, now + 0.16);

    filter.type = "bandpass";
    filter.frequency.setValueAtTime(420, now);
    filter.frequency.exponentialRampToValueAtTime(2200, now + 0.16);
    filter.Q.value = 2.4;

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.055, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.24);

    this.playTone("sine", root * 4, now + 0.04, 0.14, 0.035);
  }

  // dkton.at 64104.js fader accordion snap
  public playAccordion(open: boolean) {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx || ctx.state !== "running") return;
    const now = ctx.currentTime;
    const freqs = open ? [880, 1318.5, 1760] : [1318.5, 880];
    freqs.forEach((hz, idx) => {
      this.playTone("square", hz, now + idx * 0.048, 0.05, open ? 0.04 : 0.03, 4600);
    });
    this.playTone("sine", open ? 86 : 64, now, 0.095, open ? 0.075 : 0.055);
  }

  // dkton.at 63634.js floating wave card harp chord
  public playCardNote(index = 0) {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx || ctx.state !== "running") return;
    const now = ctx.currentTime;
    const semitones = [0, 2, 4, 7, 9, 12, 14, 16];
    const semi = semitones[index % semitones.length];
    const hz = 293.66 * Math.pow(2, semi / 12);
    this.playTone("triangle", hz, now, 0.26, 0.055, 3800);
    this.playTone("sine", hz * 2, now + 0.02, 0.2, 0.025);
  }

  public playWordLit(index = 0, isAccent = false) {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx || ctx.state !== "running") return;
    const now = ctx.currentTime;
    const scale = [392, 440, 493.88, 587.33, 659.25, 783.99, 880, 987.77];
    const hz = scale[index % scale.length] * (isAccent ? 1.5 : 1);
    this.playTone("sine", hz, now, isAccent ? 0.18 : 0.1, isAccent ? 0.032 : 0.018);
  }

  // dkton.at 63631.js interactive ambient cursor synthesizer (Footer stage)
  public updateCursorSynth(normX: number, speed: number) {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx || ctx.state !== "running" || !this.masterGain) return;

    if (!this.synthActive) {
      const oscA = ctx.createOscillator();
      const oscB = ctx.createOscillator();
      oscA.type = "sawtooth";
      oscB.type = "sine";

      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 320;
      filter.Q.value = 3.5;

      const gain = ctx.createGain();
      gain.gain.value = 0.0001;

      // Soft stereo breath noise
      const noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
      const data = noiseBuf.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
      const noise = ctx.createBufferSource();
      noise.buffer = noiseBuf;
      noise.loop = true;

      const noiseFilter = ctx.createBiquadFilter();
      noiseFilter.type = "bandpass";
      noiseFilter.frequency.value = 1600;
      noiseFilter.Q.value = 0.9;

      const noiseGain = ctx.createGain();
      noiseGain.gain.value = 0.0001;

      oscA.connect(filter);
      oscB.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);

      noise.connect(noiseFilter);
      noiseFilter.connect(noiseGain);
      noiseGain.connect(this.masterGain);

      oscA.start();
      oscB.start();
      noise.start();

      this.synthOscA = oscA;
      this.synthOscB = oscB;
      this.synthFilter = filter;
      this.synthGain = gain;
      this.synthNoiseGain = noiseGain;
      this.synthActive = true;
    }

    const now = ctx.currentTime;
    const clampedX = Math.max(0, Math.min(1, normX));
    const pentatonic = [110, 130.81, 146.83, 164.81, 196, 220, 261.63, 293.66];
    const noteIdx = Math.min(pentatonic.length - 1, Math.floor(clampedX * pentatonic.length));
    const targetHz = pentatonic[noteIdx];

    const intensity = Math.min(1, speed / 38);
    const cutoff = 260 + intensity * 2400;
    const targetGain = 0.015 + intensity * 0.065;

    this.synthOscA?.frequency.setTargetAtTime(targetHz, now, 0.06);
    this.synthOscB?.frequency.setTargetAtTime(targetHz * 2, now, 0.06);
    this.synthFilter?.frequency.setTargetAtTime(cutoff, now, 0.05);
    this.synthGain?.gain.setTargetAtTime(targetGain, now, 0.05);
    this.synthNoiseGain?.gain.setTargetAtTime(intensity * 0.018, now, 0.06);
  }

  public stopCursorSynth() {
    if (!this.synthActive || !this.ctx) return;
    const now = this.ctx.currentTime;
    this.synthGain?.gain.setTargetAtTime(0.0001, now, 0.12);
    this.synthNoiseGain?.gain.setTargetAtTime(0.0001, now, 0.12);
  }
}

export const soundEngine = new StudioSoundEngine();

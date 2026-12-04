/**
 * HappySound Engine (Web Audio API)
 * Tạo âm thanh "chíp chíp" dễ thương, trong trẻo cho Bé Happy và đàn gà con
 * mà không cần tải file âm thanh ngoài (hoạt động tức thì cả offline/LAN).
 */

export type HappySoundVolume = 'low' | 'medium' | 'high';

const VOLUME_MAP: Record<HappySoundVolume, number> = {
  low: 0.14,
  medium: 0.28,
  high: 0.45,
};

const STORAGE_ENABLED_KEY = 'happy_sound_enabled';
const STORAGE_AMBIENT_KEY = 'happy_sound_ambient';
const STORAGE_VOLUME_KEY = 'happy_sound_volume';

class HappySoundEngine {
  private ctx: AudioContext | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private enabled = true;
  private ambientEnabled = true;
  private volumeLevel: HappySoundVolume = 'medium';
  private unlocked = false;

  constructor() {
    if (typeof window !== 'undefined') {
      try {
        const savedEnabled = localStorage.getItem(STORAGE_ENABLED_KEY);
        if (savedEnabled !== null) this.enabled = savedEnabled === 'true';

        const savedAmbient = localStorage.getItem(STORAGE_AMBIENT_KEY);
        if (savedAmbient !== null) this.ambientEnabled = savedAmbient === 'true';

        const savedVol = localStorage.getItem(STORAGE_VOLUME_KEY);
        if (savedVol === 'low' || savedVol === 'medium' || savedVol === 'high') {
          this.volumeLevel = savedVol;
        }
      } catch {
        // ignore storage errors
      }

      // Tự động mở khóa AudioContext ở lần tương tác đầu tiên (đúng chuẩn trình duyệt)
      const unlock = () => {
        this.unlocked = true;
        if (this.ctx && this.ctx.state === 'suspended') {
          this.ctx.resume().catch(() => {});
        }
      };
      window.addEventListener('pointerdown', unlock, { once: true, passive: true });
      window.addEventListener('keydown', unlock, { once: true, passive: true });
    }
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      try {
        this.ctx = new AudioCtx();
      } catch {
        return null;
      }
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  setEnabled(value: boolean): void {
    this.enabled = value;
    try {
      localStorage.setItem(STORAGE_ENABLED_KEY, String(value));
    } catch {}
  }

  isAmbientEnabled(): boolean {
    return this.ambientEnabled;
  }

  setAmbientEnabled(value: boolean): void {
    this.ambientEnabled = value;
    try {
      localStorage.setItem(STORAGE_AMBIENT_KEY, String(value));
    } catch {}
  }

  getVolume(): HappySoundVolume {
    return this.volumeLevel;
  }

  setVolume(vol: HappySoundVolume): void {
    this.volumeLevel = vol;
    try {
      localStorage.setItem(STORAGE_VOLUME_KEY, vol);
    } catch {}
  }

  isUnlocked(): boolean {
    return this.unlocked || (this.ctx !== null && this.ctx.state === 'running');
  }

  /**
   * Tổng hợp 1 tiếng "chíp" mềm mại, tự nhiên với đường cong tần số lên-xuống
   */
  private scheduleSingleChirp(
    ctx: AudioContext,
    startTime: number,
    options: {
      baseFreq: number;
      peakFreq: number;
      endFreq: number;
      duration: number;
      gainScale?: number;
    }
  ): void {
    const masterGainVal = VOLUME_MAP[this.volumeLevel] * (options.gainScale ?? 1);
    if (masterGainVal <= 0.001) return;

    const { baseFreq, peakFreq, endFreq, duration } = options;

    // Bộ lọc thông thấp giúp tiếng chíp tròn ấm, không bị chói tai
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(5600, startTime);
    filter.Q.setValueAtTime(1.2, startTime);

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(masterGainVal, startTime + Math.min(0.012, duration * 0.16));
    env.gain.exponentialRampToValueAtTime(
      Math.max(0.0001, masterGainVal * 0.62),
      startTime + duration * 0.55
    );
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    // Sóng chính (sine): tạo giọng "chíp" mềm mại, dễ thương
    const oscMain = ctx.createOscillator();
    oscMain.type = 'sine';
    oscMain.frequency.setValueAtTime(baseFreq, startTime);
    oscMain.frequency.exponentialRampToValueAtTime(peakFreq, startTime + duration * 0.36);
    oscMain.frequency.exponentialRampToValueAtTime(endFreq, startTime + duration);

    // Sóng hòa âm nhẹ (triangle): tạo độ trong trẻo đặc trưng của tiếng gà con
    const oscHarm = ctx.createOscillator();
    oscHarm.type = 'triangle';
    oscHarm.frequency.setValueAtTime(baseFreq * 1.5, startTime);
    oscHarm.frequency.exponentialRampToValueAtTime(peakFreq * 1.5, startTime + duration * 0.36);
    oscHarm.frequency.exponentialRampToValueAtTime(endFreq * 1.5, startTime + duration);

    const harmGain = ctx.createGain();
    harmGain.gain.setValueAtTime(0.11, startTime);

    oscMain.connect(filter);
    oscHarm.connect(harmGain);
    harmGain.connect(filter);
    filter.connect(env);
    env.connect(ctx.destination);

    oscMain.start(startTime);
    oscHarm.start(startTime);
    oscMain.stop(startTime + duration + 0.015);
    oscHarm.stop(startTime + duration + 0.015);
  }

  /** Tiếng "chíp chíp!" ấm áp của Bé Happy lớn */
  playHappyChirp(gainScale = 1): void {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + 0.005;
    const jitter = 0.96 + Math.random() * 0.08;

    // "Chíp" 1
    this.scheduleSingleChirp(ctx, now, {
      baseFreq: 2050 * jitter,
      peakFreq: 3150 * jitter,
      endFreq: 2550 * jitter,
      duration: 0.095,
      gainScale,
    });

    // "Chíp" 2 (cao hơn nhẹ tạo cảm giác vui tươi)
    this.scheduleSingleChirp(ctx, now + 0.125, {
      baseFreq: 2220 * jitter,
      peakFreq: 3450 * jitter,
      endFreq: 2780 * jitter,
      duration: 0.105,
      gainScale: gainScale * 0.95,
    });
  }

  /** Tiếng "chíp chíp" cao trong của từng bé gà con (0..3) */
  playBabyChickChirp(chickIndex = 0, options?: { single?: boolean; gainScale?: number }): void {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    // Mỗi bé trong đàn có 1 cao độ giọng riêng (bé càng nhỏ giọng càng thanh)
    const pitchSteps = [1.08, 1.18, 1.28, 1.38];
    const pitch = (pitchSteps[chickIndex % pitchSteps.length] ?? 1.15) * (0.97 + Math.random() * 0.06);
    const now = ctx.currentTime + 0.005;
    const gainScale = (options?.gainScale ?? 0.85);

    this.scheduleSingleChirp(ctx, now, {
      baseFreq: 2250 * pitch,
      peakFreq: 3350 * pitch,
      endFreq: 2750 * pitch,
      duration: 0.075,
      gainScale,
    });

    if (!options?.single) {
      this.scheduleSingleChirp(ctx, now + 0.10, {
        baseFreq: 2420 * pitch,
        peakFreq: 3620 * pitch,
        endFreq: 2950 * pitch,
        duration: 0.085,
        gainScale: gainScale * 0.9,
      });
    }
  }

  /** Tiếng chíp nhẹ thoang thoảng khi đàn con tự nhảy nhót trên trang */
  playAmbientChirp(chickIndex = 0): void {
    if (!this.enabled || !this.ambientEnabled || !this.isUnlocked()) return;
    if (typeof document !== 'undefined' && document.hidden) return;
    this.playBabyChickChirp(chickIndex, {
      single: Math.random() > 0.45,
      gainScale: 0.38,
    });
  }

  /** Tiếng "chíp" nhỏ êm tai khi chọn đáp án hoặc chuyển câu */
  playSoftTapChirp(): void {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + 0.003;
    const jitter = 0.95 + Math.random() * 0.1;
    this.scheduleSingleChirp(ctx, now, {
      baseFreq: 2350 * jitter,
      peakFreq: 3050 * jitter,
      endFreq: 2650 * jitter,
      duration: 0.055,
      gainScale: 0.34,
    });
  }

  /** Hợp xướng "chíp chíp chíp!" chúc mừng khi hoàn thành bài thi */
  playCelebrationChorus(): void {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + 0.02;
    const notes = [
      { delay: 0.0, pitch: 1.0, dur: 0.085, gain: 0.85 },
      { delay: 0.11, pitch: 1.15, dur: 0.085, gain: 0.9 },
      { delay: 0.22, pitch: 1.32, dur: 0.09, gain: 0.95 },
      { delay: 0.35, pitch: 1.48, dur: 0.125, gain: 1.0 },
    ];

    for (const n of notes) {
      this.scheduleSingleChirp(ctx, now + n.delay, {
        baseFreq: 2100 * n.pitch,
        peakFreq: 3150 * n.pitch,
        endFreq: 2650 * n.pitch,
        duration: n.dur,
        gainScale: n.gain,
      });
    }
  }

  private getNoiseBuffer(ctx: AudioContext): AudioBuffer {
    if (this.noiseBuffer && this.noiseBuffer.sampleRate === ctx.sampleRate) {
      return this.noiseBuffer;
    }
    const len = Math.floor(ctx.sampleRate * 0.12);
    const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    this.noiseBuffer = buffer;
    return buffer;
  }

  /**
   * Tổng hợp 1 âm tiết giọng chibi ("Chu" hoặc "Chi") bằng bộ lọc formant + phụ âm "Ch"
   */
  private scheduleChuchiSyllable(
    ctx: AudioContext,
    startTime: number,
    options: {
      chFreq: number;
      f0Start: number;
      f0Peak: number;
      f0End: number;
      formants: Array<{ freq: number; q: number; gain: number }>;
      duration: number;
      gainScale: number;
    }
  ): void {
    const masterGainVal = VOLUME_MAP[this.volumeLevel] * options.gainScale;
    if (masterGainVal <= 0.001) return;

    // 1. Phụ âm bật mềm "Ch" (bandpass noise burst ~32ms)
    const chDur = 0.034;
    const noise = ctx.createBufferSource();
    noise.buffer = this.getNoiseBuffer(ctx);

    const chFilter = ctx.createBiquadFilter();
    chFilter.type = 'bandpass';
    chFilter.frequency.setValueAtTime(options.chFreq, startTime);
    chFilter.Q.setValueAtTime(2.6, startTime);

    const chGain = ctx.createGain();
    chGain.gain.setValueAtTime(0.0001, startTime);
    chGain.gain.linearRampToValueAtTime(masterGainVal * 0.42, startTime + 0.008);
    chGain.gain.exponentialRampToValueAtTime(0.0001, startTime + chDur);

    noise.connect(chFilter);
    chFilter.connect(chGain);
    chGain.connect(ctx.destination);
    noise.start(startTime);
    noise.stop(startTime + chDur + 0.01);

    // 2. Nguyên âm giọng chibi ("u" hoặc "i") chạy qua 3 bộ lọc cộng hưởng formant
    const vStart = startTime + 0.022;
    const vDur = options.duration;

    const oscSaw = ctx.createOscillator();
    oscSaw.type = 'sawtooth';
    oscSaw.frequency.setValueAtTime(options.f0Start, vStart);
    oscSaw.frequency.exponentialRampToValueAtTime(options.f0Peak, vStart + vDur * 0.42);
    oscSaw.frequency.exponentialRampToValueAtTime(options.f0End, vStart + vDur);

    const oscTri = ctx.createOscillator();
    oscTri.type = 'triangle';
    oscTri.frequency.setValueAtTime(options.f0Start, vStart);
    oscTri.frequency.exponentialRampToValueAtTime(options.f0Peak, vStart + vDur * 0.42);
    oscTri.frequency.exponentialRampToValueAtTime(options.f0End, vStart + vDur);

    const sourceMix = ctx.createGain();
    sourceMix.gain.setValueAtTime(0.55, vStart);
    const triMix = ctx.createGain();
    triMix.gain.setValueAtTime(0.65, vStart);

    oscSaw.connect(sourceMix);
    oscTri.connect(triMix);
    triMix.connect(sourceMix);

    const vowelEnv = ctx.createGain();
    vowelEnv.gain.setValueAtTime(0.0001, vStart);
    vowelEnv.gain.linearRampToValueAtTime(masterGainVal * 1.15, vStart + 0.016);
    vowelEnv.gain.exponentialRampToValueAtTime(
      Math.max(0.0001, masterGainVal * 0.72),
      vStart + vDur * 0.65
    );
    vowelEnv.gain.exponentialRampToValueAtTime(0.0001, vStart + vDur);

    for (const fm of options.formants) {
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(fm.freq, vStart);
      bp.Q.setValueAtTime(fm.q, vStart);

      const fg = ctx.createGain();
      fg.gain.setValueAtTime(fm.gain, vStart);

      sourceMix.connect(bp);
      bp.connect(fg);
      fg.connect(vowelEnv);
    }

    vowelEnv.connect(ctx.destination);

    oscSaw.start(vStart);
    oscTri.start(vStart);
    oscSaw.stop(vStart + vDur + 0.02);
    oscTri.stop(vStart + vDur + 0.02);
  }

  /** Tiếng kêu "Chu-chi!" dễ thương của bé Chuchi 🐧 */
  playChuchiCall(gainScale = 1): void {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + 0.008;
    const jitter = 0.97 + Math.random() * 0.06;

    // Âm tiết 1: "Chu" (tròn môi /u/, giọng bé nhỏ ấm đáng yêu)
    this.scheduleChuchiSyllable(ctx, now, {
      chFreq: 3500 * jitter,
      f0Start: 560 * jitter,
      f0Peak: 610 * jitter,
      f0End: 500 * jitter,
      formants: [
        { freq: 380, q: 4.5, gain: 1.2 },
        { freq: 940, q: 5.5, gain: 0.9 },
        { freq: 2450, q: 7.0, gain: 0.25 },
      ],
      duration: 0.125,
      gainScale,
    });

    // Âm tiết 2: "chi!" (sáng trong /i/, vút nhẹ dễ thương)
    this.scheduleChuchiSyllable(ctx, now + 0.165, {
      chFreq: 4250 * jitter,
      f0Start: 660 * jitter,
      f0Peak: 860 * jitter,
      f0End: 790 * jitter,
      formants: [
        { freq: 390, q: 4.5, gain: 0.9 },
        { freq: 2700, q: 6.5, gain: 1.15 },
        { freq: 3500, q: 7.5, gain: 0.55 },
      ],
      duration: 0.155,
      gainScale: gainScale * 1.05,
    });
  }

  /** Tiếng "Chu-chi" nhẹ thoang thoảng khi Chuchi tự nhún nhảy */
  playAmbientChuchi(): void {
    if (!this.enabled || !this.ambientEnabled || !this.isUnlocked()) return;
    if (typeof document !== 'undefined' && document.hidden) return;
    this.playChuchiCall(0.45);
  }

  /**
   * Tổng hợp 1 âm tiết bật môi mềm cho giọng bé Bubby ("Búp" hoặc "biiii")
   */
  private scheduleBubbySyllable(
    ctx: AudioContext,
    startTime: number,
    options: {
      f0Start: number;
      f0Peak: number;
      f0End: number;
      formants: Array<{ freq: number; q: number; gain: number }>;
      duration: number;
      gainScale: number;
      vibrato?: boolean;
      crispStop?: boolean;
    }
  ): void {
    const masterGainVal = VOLUME_MAP[this.volumeLevel] * options.gainScale;
    if (masterGainVal <= 0.001) return;

    // 1. Âm bật môi mềm "/b/" (xung trầm ngắn 22ms)
    const bOsc = ctx.createOscillator();
    bOsc.type = 'sine';
    bOsc.frequency.setValueAtTime(160, startTime);
    bOsc.frequency.exponentialRampToValueAtTime(options.f0Start * 0.72, startTime + 0.024);

    const bGain = ctx.createGain();
    bGain.gain.setValueAtTime(0.0001, startTime);
    bGain.gain.linearRampToValueAtTime(masterGainVal * 0.65, startTime + 0.006);
    bGain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.026);

    bOsc.connect(bGain);
    bGain.connect(ctx.destination);
    bOsc.start(startTime);
    bOsc.stop(startTime + 0.032);

    // 2. Nguyên âm giọng Bubby ("u" tròn hoặc "iiii" ngân dài trong trẻo)
    const vStart = startTime + 0.018;
    const vDur = options.duration;

    const oscSaw = ctx.createOscillator();
    oscSaw.type = 'sawtooth';
    oscSaw.frequency.setValueAtTime(options.f0Start, vStart);
    oscSaw.frequency.exponentialRampToValueAtTime(options.f0Peak, vStart + vDur * 0.35);
    oscSaw.frequency.exponentialRampToValueAtTime(options.f0End, vStart + vDur);

    const oscTri = ctx.createOscillator();
    oscTri.type = 'triangle';
    oscTri.frequency.setValueAtTime(options.f0Start, vStart);
    oscTri.frequency.exponentialRampToValueAtTime(options.f0Peak, vStart + vDur * 0.35);
    oscTri.frequency.exponentialRampToValueAtTime(options.f0End, vStart + vDur);

    // Thêm rung nhẹ dễ thương khi ngân "biiii"
    if (options.vibrato) {
      const lfo = ctx.createOscillator();
      lfo.type = 'sine';
      lfo.frequency.setValueAtTime(5.6, vStart);
      const lfoGain = ctx.createGain();
      lfoGain.gain.setValueAtTime(14, vStart);
      lfo.connect(lfoGain);
      lfoGain.connect(oscSaw.frequency);
      lfoGain.connect(oscTri.frequency);
      lfo.start(vStart);
      lfo.stop(vStart + vDur + 0.02);
    }

    const sourceMix = ctx.createGain();
    sourceMix.gain.setValueAtTime(0.5, vStart);
    const triMix = ctx.createGain();
    triMix.gain.setValueAtTime(0.75, vStart);
    oscSaw.connect(sourceMix);
    oscTri.connect(triMix);
    triMix.connect(sourceMix);

    const vowelEnv = ctx.createGain();
    vowelEnv.gain.setValueAtTime(0.0001, vStart);
    vowelEnv.gain.linearRampToValueAtTime(masterGainVal * 1.18, vStart + 0.018);
    if (options.crispStop) {
      // Ngắt gọn kiểu phụ âm cuối "-p" của "Búp"
      vowelEnv.gain.setValueAtTime(masterGainVal * 1.05, vStart + vDur * 0.78);
      vowelEnv.gain.exponentialRampToValueAtTime(0.0001, vStart + vDur);
    } else {
      // Ngân dài mềm mại kiểu "biiii"
      vowelEnv.gain.linearRampToValueAtTime(masterGainVal * 0.96, vStart + vDur * 0.65);
      vowelEnv.gain.exponentialRampToValueAtTime(0.0001, vStart + vDur);
    }

    for (const fm of options.formants) {
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(fm.freq, vStart);
      bp.Q.setValueAtTime(fm.q, vStart);

      const fg = ctx.createGain();
      fg.gain.setValueAtTime(fm.gain, vStart);

      sourceMix.connect(bp);
      bp.connect(fg);
      fg.connect(vowelEnv);
    }

    vowelEnv.connect(ctx.destination);
    oscSaw.start(vStart);
    oscTri.start(vStart);
    oscSaw.stop(vStart + vDur + 0.02);
    oscTri.stop(vStart + vDur + 0.02);
  }

  /** Tiếng kêu "Búp biiii!" dễ thương ngân dài của bé Bubby 🩷 */
  playBubbyCall(gainScale = 1): void {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + 0.008;
    const jitter = 0.97 + Math.random() * 0.06;

    // Âm tiết 1: "Búp" (giọng tròn ấm, lên nhẹ sắc, ngắt gọn -p)
    this.scheduleBubbySyllable(ctx, now, {
      f0Start: 420 * jitter,
      f0Peak: 540 * jitter,
      f0End: 510 * jitter,
      formants: [
        { freq: 350, q: 4.5, gain: 1.25 },
        { freq: 900, q: 5.5, gain: 0.92 },
        { freq: 2350, q: 7.0, gain: 0.25 },
      ],
      duration: 0.125,
      gainScale,
      crispStop: true,
    });

    // Âm tiết 2: "biiii!" (ngân dài trong trẻo vui nhộn có rung nhẹ)
    this.scheduleBubbySyllable(ctx, now + 0.165, {
      f0Start: 560 * jitter,
      f0Peak: 780 * jitter,
      f0End: 690 * jitter,
      formants: [
        { freq: 360, q: 4.5, gain: 0.95 },
        { freq: 2620, q: 6.2, gain: 1.2 },
        { freq: 3420, q: 7.5, gain: 0.55 },
      ],
      duration: 0.39,
      gainScale: gainScale * 1.06,
      vibrato: true,
    });
  }

  /** Tiếng "Búp biiii" nhẹ thoang thoảng khi Bubby tự nhún nhảy */
  playAmbientBubby(): void {
    if (!this.enabled || !this.ambientEnabled || !this.isUnlocked()) return;
    if (typeof document !== 'undefined' && document.hidden) return;
    this.playBubbyCall(0.42);
  }

  /**
   * Tổng hợp 1 âm tiết nguyên âm trượt formant cho giọng bé Elly ("Eo" hoặc "liiii")
   */
  private scheduleEllyVowel(
    ctx: AudioContext,
    startTime: number,
    options: {
      f0Start: number;
      f0Peak: number;
      f0End: number;
      formants: Array<{ freqStart: number; freqEnd: number; q: number; gain: number }>;
      duration: number;
      gainScale: number;
      vibrato?: boolean;
    }
  ): void {
    const masterGainVal = VOLUME_MAP[this.volumeLevel] * options.gainScale;
    if (masterGainVal <= 0.001) return;

    const dur = options.duration;
    const oscSaw = ctx.createOscillator();
    oscSaw.type = 'sawtooth';
    oscSaw.frequency.setValueAtTime(options.f0Start, startTime);
    oscSaw.frequency.exponentialRampToValueAtTime(options.f0Peak, startTime + dur * 0.36);
    oscSaw.frequency.exponentialRampToValueAtTime(options.f0End, startTime + dur);

    const oscTri = ctx.createOscillator();
    oscTri.type = 'triangle';
    oscTri.frequency.setValueAtTime(options.f0Start, startTime);
    oscTri.frequency.exponentialRampToValueAtTime(options.f0Peak, startTime + dur * 0.36);
    oscTri.frequency.exponentialRampToValueAtTime(options.f0End, startTime + dur);

    if (options.vibrato) {
      const lfo = ctx.createOscillator();
      lfo.type = 'sine';
      lfo.frequency.setValueAtTime(5.8, startTime);
      const lfoGain = ctx.createGain();
      lfoGain.gain.setValueAtTime(15, startTime);
      lfo.connect(lfoGain);
      lfoGain.connect(oscSaw.frequency);
      lfoGain.connect(oscTri.frequency);
      lfo.start(startTime);
      lfo.stop(startTime + dur + 0.02);
    }

    const sourceMix = ctx.createGain();
    sourceMix.gain.setValueAtTime(0.48, startTime);
    const triMix = ctx.createGain();
    triMix.gain.setValueAtTime(0.78, startTime);
    oscSaw.connect(sourceMix);
    oscTri.connect(triMix);
    triMix.connect(sourceMix);

    const vowelEnv = ctx.createGain();
    vowelEnv.gain.setValueAtTime(0.0001, startTime);
    vowelEnv.gain.linearRampToValueAtTime(masterGainVal * 1.15, startTime + Math.min(0.022, dur * 0.14));
    vowelEnv.gain.linearRampToValueAtTime(masterGainVal * 0.92, startTime + dur * 0.65);
    vowelEnv.gain.exponentialRampToValueAtTime(0.0001, startTime + dur);

    for (const fm of options.formants) {
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(fm.freqStart, startTime);
      if (fm.freqEnd !== fm.freqStart) {
        bp.frequency.exponentialRampToValueAtTime(fm.freqEnd, startTime + dur * 0.85);
      }
      bp.Q.setValueAtTime(fm.q, startTime);

      const fg = ctx.createGain();
      fg.gain.setValueAtTime(fm.gain, startTime);

      sourceMix.connect(bp);
      bp.connect(fg);
      fg.connect(vowelEnv);
    }

    vowelEnv.connect(ctx.destination);
    oscSaw.start(startTime);
    oscTri.start(startTime);
    oscSaw.stop(startTime + dur + 0.02);
    oscTri.stop(startTime + dur + 0.02);
  }

  /** Tiếng kêu "Eo liiii!" dễ thương của bé voi hồng Elly 🐘 */
  playEllyCall(gainScale = 1): void {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + 0.008;
    const jitter = 0.97 + Math.random() * 0.06;

    // Âm tiết 1: "Eo" (nguyên âm đôi /e/ → /o/ mềm mại, dễ thương)
    this.scheduleEllyVowel(ctx, now, {
      f0Start: 480 * jitter,
      f0Peak: 560 * jitter,
      f0End: 490 * jitter,
      formants: [
        { freqStart: 520, freqEnd: 450, q: 4.5, gain: 1.2 },
        { freqStart: 1950, freqEnd: 900, q: 5.5, gain: 0.95 },
        { freqStart: 2650, freqEnd: 2400, q: 7.0, gain: 0.3 },
      ],
      duration: 0.16,
      gainScale,
    });

    // Âm tiết 2: "liiii!" (chuyển nhẹ /l/ → /i/ ngân dài trong trẻo có rung nhẹ)
    this.scheduleEllyVowel(ctx, now + 0.185, {
      f0Start: 590 * jitter,
      f0Peak: 820 * jitter,
      f0End: 740 * jitter,
      formants: [
        { freqStart: 320, freqEnd: 360, q: 4.5, gain: 0.95 },
        { freqStart: 1350, freqEnd: 2680, q: 6.2, gain: 1.2 },
        { freqStart: 3150, freqEnd: 3450, q: 7.5, gain: 0.55 },
      ],
      duration: 0.42,
      gainScale: gainScale * 1.06,
      vibrato: true,
    });
  }

  /** Tiếng "Eo liiii" nhẹ thoang thoảng khi Elly tự nhún nhảy */
  playAmbientElly(): void {
    if (!this.enabled || !this.ambientEnabled || !this.isUnlocked()) return;
    if (typeof document !== 'undefined' && document.hidden) return;
    this.playEllyCall(0.42);
  }
}

export const happySound = new HappySoundEngine();

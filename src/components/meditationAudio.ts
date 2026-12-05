/**
 * 순수 Web Audio API 기반 명상 사운드스케이프 (기본 꺼짐, 사용자 선택 시 재생)
 * - 따뜻한 저역 오음계 드론과 간헐적인 싱잉볼 배음을 실시간 합성합니다.
 */
export class MeditationSoundController {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private chimeTimer: number | null = null;
  private active = false;

  public isPlaying(): boolean {
    return this.active;
  }

  public async toggle(): Promise<boolean> {
    if (this.active) {
      this.stop();
      return false;
    }
    await this.start();
    return true;
  }

  private async start(): Promise<void> {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      await this.ctx.resume();
    }

    const ctx = this.ctx;
    const now = ctx.currentTime;

    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, now);
    master.gain.exponentialRampToValueAtTime(0.14, now + 2.2);
    master.connect(ctx.destination);
    this.masterGain = master;

    // 부드러운 저역 공명 드론 (D3 · A3 · E4 sus2 보이싱)
    const droneFreqs = [146.83, 220.0, 329.63];
    droneFreqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      const filter = ctx.createBiquadFilter();
      const voiceGain = ctx.createGain();

      osc.type = idx === 0 ? 'sine' : 'triangle';
      osc.frequency.value = freq;

      filter.type = 'lowpass';
      filter.frequency.value = 420 + idx * 140;

      lfo.type = 'sine';
      lfo.frequency.value = 0.07 + idx * 0.03;
      lfoGain.gain.value = 0.035;

      voiceGain.gain.value = idx === 0 ? 0.22 : 0.09;
      lfo.connect(lfoGain);
      lfoGain.connect(voiceGain.gain);

      osc.connect(filter);
      filter.connect(voiceGain);
      voiceGain.connect(master);

      osc.start(now);
      lfo.start(now);
    });

    this.active = true;
    this.triggerBowlChime();
    this.chimeTimer = window.setInterval(() => {
      if (this.active) this.triggerBowlChime();
    }, 9500);
  }

  private triggerBowlChime(): void {
    if (!this.ctx || !this.masterGain) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;

    // D 장조 오음계 (D5, E5, F#5, A5, B5)
    const scale = [587.33, 659.25, 739.99, 880.0, 987.77];
    const base = scale[Math.floor(Math.random() * scale.length)];

    // 싱잉볼 배음 (기본음 + 비정수 배음 2.71x)
    [1, 2.71].forEach((ratio, idx) => {
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(base * ratio, now);

      const peak = idx === 0 ? 0.14 : 0.035;
      env.gain.setValueAtTime(0.0001, now);
      env.gain.exponentialRampToValueAtTime(peak, now + 0.08);
      env.gain.exponentialRampToValueAtTime(0.0001, now + (idx === 0 ? 6.8 : 4.2));

      osc.connect(env);
      env.connect(this.masterGain!);
      osc.start(now);
      osc.stop(now + 7.0);
    });
  }

  public stop(): void {
    if (this.chimeTimer !== null) {
      window.clearInterval(this.chimeTimer);
      this.chimeTimer = null;
    }
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
      this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.8);
      const oldCtx = this.ctx;
      this.ctx = null;
      this.masterGain = null;
      window.setTimeout(() => {
        void oldCtx.close();
      }, 900);
    }
    this.active = false;
  }
}

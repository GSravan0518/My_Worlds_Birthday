/**
 * Zero-dependency Web Audio API Romantic Acoustic Piano / Chime Synthesizer
 */

class RomanticAudioEngine {
  private ctx: AudioContext | null = null;
  private isPlaying: boolean = false;
  private timer: number | null = null;
  private noteIndex: number = 0;
  private customAudio: HTMLAudioElement | null = null;

  // Tender Romantic Lofi / Acoustic Arpeggios (in Hz)
  private melody = [
    { f: 523.25, d: 0.6 },  // C5
    { f: 659.25, d: 0.6 },  // E5
    { f: 783.99, d: 0.6 },  // G5
    { f: 987.77, d: 0.8 },  // B5
    { f: 880.00, d: 0.6 },  // A5
    { f: 659.25, d: 0.6 },  // E5
    { f: 587.33, d: 0.6 },  // D5
    { f: 698.46, d: 0.6 },  // F5
    { f: 880.00, d: 0.8 },  // A5
    { f: 783.99, d: 0.6 },  // G5
    { f: 523.25, d: 0.6 },  // C5
    { f: 659.25, d: 0.6 },  // E5
    { f: 587.33, d: 0.8 },  // D5
    { f: 493.88, d: 0.6 },  // B4
    { f: 523.25, d: 1.2 },  // C5
    { f: 0,      d: 0.4 }   // pause
  ];

  public init(customUrl?: string) {
    if (customUrl) {
      if (!this.customAudio) {
        this.customAudio = new Audio(customUrl);
        this.customAudio.loop = true;
      }
      return;
    }

    if (!this.ctx) {
      const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioContextClass();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  private playTone(freq: number, duration: number) {
    if (!this.ctx || freq <= 0) return;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    // Warm, rounded triangle wave for acoustic piano / music box tone
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

    const now = this.ctx.currentTime;
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.16, now + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration * 1.5);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + duration * 1.5);
  }

  private step() {
    if (!this.isPlaying) return;
    const note = this.melody[this.noteIndex];
    if (note.f > 0) {
      this.playTone(note.f, note.d);
    }
    this.noteIndex = (this.noteIndex + 1) % this.melody.length;
    this.timer = window.setTimeout(() => this.step(), note.d * 900);
  }

  public start(customUrl?: string) {
    this.init(customUrl);
    if (this.customAudio) {
      this.customAudio.play().catch(() => {});
      this.isPlaying = true;
      return;
    }

    if (this.isPlaying) return;
    this.isPlaying = true;
    this.step();
  }

  public stop() {
    this.isPlaying = false;
    if (this.customAudio) {
      this.customAudio.pause();
    }
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }
  }

  public toggle(customUrl?: string): boolean {
    if (this.isPlaying) {
      this.stop();
      return false;
    } else {
      this.start(customUrl);
      return true;
    }
  }

  public getIsPlaying(): boolean {
    return this.isPlaying;
  }
}

export const romanticAudio = new RomanticAudioEngine();

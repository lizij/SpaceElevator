export class LaunchAudio {
  constructor() {
    this.enabled = false;
    this.ctx = null;
    this.gain = null;
    this.noise = null;
  }
  async toggle() {
    if (!this.ctx) this.init();
    if (this.ctx.state === 'suspended') await this.ctx.resume();
    this.enabled = !this.enabled;
    if (this.gain) this.gain.gain.setTargetAtTime(this.enabled ? .16 : 0, this.ctx.currentTime, .15);
    return this.enabled;
  }
  init() {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    this.ctx = new AudioContext();
    const length = this.ctx.sampleRate * 3;
    const buffer = this.ctx.createBuffer(1, length, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let last = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      last = last * .965 + white * .035;
      data[i] = last * 3.2;
    }
    const source = this.ctx.createBufferSource();
    source.buffer = buffer; source.loop = true;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass'; filter.frequency.value = 720;
    this.gain = this.ctx.createGain(); this.gain.gain.value = 0;
    const rumble = this.ctx.createOscillator();
    rumble.type = 'sawtooth'; rumble.frequency.value = 43;
    const rumbleGain = this.ctx.createGain(); rumbleGain.gain.value = .25;
    source.connect(filter).connect(this.gain);
    rumble.connect(rumbleGain).connect(this.gain);
    this.gain.connect(this.ctx.destination);
    source.start(); rumble.start();
    this.noise = source;
  }
  update(flame, speed) {
    if (!this.ctx || !this.enabled) return;
    const now = this.ctx.currentTime;
    this.gain.gain.setTargetAtTime(.025 + flame * .17, now, .1);
    void speed;
  }
}

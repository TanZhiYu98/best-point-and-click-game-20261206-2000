import { mulberry32 } from './seeded-rng.js';

export function createHarborAudio(seed) {
  let context, master, muted = false;

  function start() {
    if (context) {
      if (context.state === 'suspended') context.resume().catch(() => {});
      return;
    }
    if (!window.AudioContext) return;
    context = new AudioContext();
    master = context.createGain();
    master.gain.value = muted ? 0 : .63;
    master.connect(context.destination);
    const water = context.createBuffer(1, context.sampleRate * 4, context.sampleRate);
    const samples = water.getChannelData(0);
    const noise = mulberry32(seed ^ 91732);
    let current = 0;
    for (let i = 0; i < samples.length; i++) {
      current = current * .94 + (noise() * 2 - 1) * .06;
      samples[i] = current * (.15 + .13 * Math.sin(i / samples.length * 4 * Math.PI));
    }
    const surf = context.createBufferSource();
    const filter = context.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 620;
    surf.buffer = water;
    surf.loop = true;
    surf.connect(filter).connect(master);
    surf.start();
  }

  function tone(startTime, frequency, endFrequency, volume, duration, kind = 'sine') {
    const voice = context.createOscillator();
    const envelope = context.createGain();
    voice.type = kind;
    voice.frequency.setValueAtTime(frequency, startTime);
    voice.frequency.exponentialRampToValueAtTime(endFrequency, startTime + duration * .8);
    envelope.gain.setValueAtTime(.0001, startTime);
    envelope.gain.linearRampToValueAtTime(volume, startTime + .021);
    envelope.gain.exponentialRampToValueAtTime(.0001, startTime + duration);
    voice.connect(envelope).connect(master);
    voice.start(startTime);
    voice.stop(startTime + duration + .02);
  }

  return {
    start,
    setMuted(value) {
      muted = value;
      if (master) master.gain.setTargetAtTime(value ? 0 : .63, context.currentTime, .025);
    },
    playBell() {
      if (!context) return;
      for (const [hz, gain, length] of [[178, .13, 2.3], [311, .1, 1.65], [511, .065, 1.1], [748, .032, .63], [1150, .017, .35]]) {
        tone(context.currentTime + .01, hz, hz * .997, gain, length);
      }
    },
    playGull() {
      if (!context) return;
      tone(context.currentTime + .01, 897, 480, .035, .19, 'triangle');
      tone(context.currentTime + .13, 1031, 639, .026, .23, 'triangle');
    },
  };
}

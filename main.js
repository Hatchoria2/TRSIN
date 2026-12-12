import * as THREE from 'three';

const TRACK_X = {
  UP_MAIN: -2.15,
  DOWN_MAIN: 2.15,
  DOWN_LOOP: 11.5,
  UP_LOOP: -11.5
};

const ROUTE_STATIONS = [
  { name: '博多', line: '鹿児島本線', z: 0, isTerminal: true, stopType: ['LIMITED', 'RAPID', 'LOCAL'] },
  { name: '吉塚', line: '鹿児島本線', z: 1800, isTerminal: false, stopType: ['RAPID', 'LOCAL'] },
  { name: '箱崎', line: '鹿児島本線', z: 3200, isTerminal: false, stopType: ['LOCAL'] },
  { name: '千早', line: '鹿児島本線', z: 5400, isTerminal: false, stopType: ['RAPID', 'LOCAL'] },
  { name: '香椎', line: '鹿児島本線', z: 7600, isTerminal: false, stopType: ['LIMITED', 'RAPID', 'LOCAL'] },
  { name: '福工大前', line: '鹿児島本線', z: 10400, isTerminal: false, stopType: ['RAPID', 'LOCAL'] },
  { name: '古賀', line: '鹿児島本線', z: 13800, isTerminal: false, stopType: ['RAPID', 'LOCAL'] },
  { name: '福間', line: '鹿児島本線', z: 17200, isTerminal: false, stopType: ['LIMITED', 'RAPID', 'LOCAL'] },
  { name: '東郷', line: '鹿児島本線', z: 21500, isTerminal: false, stopType: ['RAPID', 'LOCAL'] },
  { name: '赤間', line: '鹿児島本線', z: 25600, isTerminal: false, stopType: ['LIMITED', 'RAPID', 'LOCAL'] },
  { name: '折尾', line: '鹿児島本線', z: 34200, isTerminal: true, stopType: ['LIMITED', 'RAPID', 'LOCAL'] },
  { name: '黒崎', line: '鹿児島本線', z: 39200, isTerminal: true, stopType: ['LIMITED', 'RAPID', 'LOCAL'] },
  { name: '戸畑', line: '鹿児島本線', z: 44600, isTerminal: false, stopType: ['LIMITED', 'RAPID', 'LOCAL'] },
  { name: '小倉', line: '鹿児島本線', z: 50200, isTerminal: true, stopType: ['LIMITED', 'RAPID', 'LOCAL'] },
  { name: '南小倉', line: '日豊本線', z: 53800, isTerminal: false, stopType: ['LOCAL'] },
  { name: '城野', line: '日豊本線', z: 56900, isTerminal: false, stopType: ['RAPID', 'LOCAL'] },
  { name: '下曽根', line: '日豊本線', z: 62400, isTerminal: false, stopType: ['RAPID', 'LOCAL'] },
  { name: '行橋', line: '日豊本線', z: 72000, isTerminal: true, stopType: ['LIMITED', 'RAPID', 'LOCAL'] },
  { name: '宇島', line: '日豊本線', z: 86500, isTerminal: false, stopType: ['LIMITED', 'RAPID', 'LOCAL'] },
  { name: '中津', line: '日豊本線', z: 94200, isTerminal: true, stopType: ['LIMITED', 'RAPID', 'LOCAL'] },
  { name: '柳ヶ浦', line: '日豊本線', z: 108500, isTerminal: false, stopType: ['LIMITED', 'RAPID', 'LOCAL'] },
  { name: '宇佐', line: '日豊本線', z: 115200, isTerminal: false, stopType: ['LIMITED', 'RAPID', 'LOCAL'] },
  { name: '杵築', line: '日豊本線', z: 132000, isTerminal: false, stopType: ['LIMITED', 'RAPID', 'LOCAL'] },
  { name: '亀川', line: '日豊本線', z: 147500, isTerminal: false, stopType: ['RAPID', 'LOCAL'] },
  { name: '別府', line: '日豊本線', z: 153200, isTerminal: true, stopType: ['LIMITED', 'RAPID', 'LOCAL'] },
  { name: '西大分', line: '日豊本線', z: 161800, isTerminal: false, stopType: ['LOCAL'] },
  { name: '大分', line: '日豊本線', z: 165600, isTerminal: true, stopType: ['LIMITED', 'RAPID', 'LOCAL'] },
  { name: '鶴崎', line: '日豊本線', z: 173200, isTerminal: false, stopType: ['LIMITED', 'RAPID', 'LOCAL'] },
  { name: '臼杵', line: '日豊本線', z: 196500, isTerminal: false, stopType: ['LIMITED', 'RAPID', 'LOCAL'] },
  { name: '津久見', line: '日豊本線', z: 206400, isTerminal: false, stopType: ['LIMITED', 'RAPID', 'LOCAL'] },
  { name: '佐伯', line: '日豊本線', z: 226800, isTerminal: true, stopType: ['LIMITED', 'RAPID', 'LOCAL'] },
  { name: '延岡', line: '日豊本線', z: 285000, isTerminal: true, stopType: ['LIMITED', 'RAPID', 'LOCAL'] },
  { name: '日向市', line: '日豊本線', z: 306000, isTerminal: false, stopType: ['LIMITED', 'RAPID', 'LOCAL'] },
  { name: '高鍋', line: '日豊本線', z: 339000, isTerminal: false, stopType: ['LIMITED', 'RAPID', 'LOCAL'] },
  { name: '宮崎', line: '日豊本線', z: 368000, isTerminal: true, stopType: ['LIMITED', 'RAPID', 'LOCAL'] },
  { name: '南宮崎', line: '日豊本線', z: 370800, isTerminal: true, stopType: ['LIMITED', 'RAPID', 'LOCAL'] },
  { name: '都城', line: '日豊本線', z: 418000, isTerminal: true, stopType: ['LIMITED', 'RAPID', 'LOCAL'] },
  { name: '隼人', line: '日豊本線', z: 459000, isTerminal: true, stopType: ['LIMITED', 'RAPID', 'LOCAL'] },
  { name: '鹿児島中央', line: '日豊本線', z: 488000, isTerminal: true, stopType: ['LIMITED', 'RAPID', 'LOCAL'] }
];

class ToshibaGTOSoundEngine {
  constructor() {
    this.ctx = null;
    this.initialized = false;
    this.masterGain = null;
    this.compressor = null;
    this.cabinReverb = null;
    this.reverbSend = null;
    this.noiseBuffer = null;

    this.vvvfOscA = null;
    this.vvvfOscB = null;
    this.vvvfOscSub = null;
    this.vvvfLfo = null;
    this.vvvfLfoGain = null;
    this.vvvfFormant1 = null;
    this.vvvfLowpass = null;
    this.vvvfGain = null;

    this.motorOscLowBoom1 = null;
    this.motorOscLowBoom2 = null;
    this.motorOscMid = null;
    this.motorOscHarm = null;
    this.motorFilter = null;
    this.motorGain = null;

    this.baseHumOsc1 = null;
    this.baseHumOsc2 = null;
    this.baseHumFilter = null;
    this.baseHumGain = null;

    this.rollFilter = null;
    this.rollGain = null;
    this.windBoomFilter = null;
    this.windBoomGain = null;
    this.blowerGain = null;

    this.passByFilter = null;
    this.passByGain = null;
    this.passByActive = false;

    this.lastAtsBeepTime = 0;
    this.atsStep = 0;
  }

  createWarmGTOWave(ctx) {
    const harmonics = 12;
    const real = new Float32Array(harmonics);
    const imag = new Float32Array(harmonics);
    for (let n = 1; n < harmonics; n++) {
      if (n % 2 === 1) {
        imag[n] = (1 / Math.pow(n, 2.2)) * (n === 3 ? 0.45 : 1.0);
      } else {
        imag[n] = 0.14 / Math.pow(n, 2.5);
      }
    }
    return ctx.createPeriodicWave(real, imag, { disableNormalization: false });
  }

  createCabinImpulseResponse(ctx) {
    const duration = 0.58;
    const rate = ctx.sampleRate;
    const length = Math.floor(rate * duration);
    const impulse = ctx.createBuffer(2, length, rate);

    for (let ch = 0; ch < 2; ch++) {
      const channelData = impulse.getChannelData(ch);
      for (let i = 0; i < length; i++) {
        const t = i / rate;
        const early = t < 0.038 ? Math.sin(t * 720 + ch * 1.1) * 0.35 : 0;
        const decay = Math.exp(-t * 9.0);
        const white = (Math.random() * 2 - 1);
        channelData[i] = (white * 0.55 + early) * decay;
      }
    }
    return impulse;
  }

  init() {
    if (this.initialized) {
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
      return;
    }
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    this.ctx = new AudioCtx();

    this.compressor = this.ctx.createDynamicsCompressor();
    this.compressor.threshold.value = -15;
    this.compressor.knee.value = 18;
    this.compressor.ratio.value = 4.0;
    this.compressor.attack.value = 0.008;
    this.compressor.release.value = 0.18;

    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = 0.56;

    this.compressor.connect(this.masterGain);
    this.masterGain.connect(this.ctx.destination);

    this.cabinReverb = this.ctx.createConvolver();
    this.cabinReverb.buffer = this.createCabinImpulseResponse(this.ctx);

    this.reverbSend = this.ctx.createGain();
    this.reverbSend.gain.value = 0.32;
    this.reverbSend.connect(this.cabinReverb);
    this.cabinReverb.connect(this.compressor);

    const bufferSize = this.ctx.sampleRate * 3;
    this.noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = this.noiseBuffer.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      data[i] = (b0 + b1 + b2 + b3 + white * 0.5362) * 0.085;
    }

    const warmWave = this.createWarmGTOWave(this.ctx);

    this.vvvfFormant1 = this.ctx.createBiquadFilter();
    this.vvvfFormant1.type = 'peaking';
    this.vvvfFormant1.frequency.value = 260;
    this.vvvfFormant1.Q.value = 1.6;
    this.vvvfFormant1.gain.value = 6.5;

    this.vvvfLowpass = this.ctx.createBiquadFilter();
    this.vvvfLowpass.type = 'lowpass';
    this.vvvfLowpass.frequency.value = 620;
    this.vvvfLowpass.Q.value = 0.85;

    this.vvvfGain = this.ctx.createGain();
    this.vvvfGain.gain.value = 0.0;

    this.vvvfOscA = this.ctx.createOscillator();
    this.vvvfOscA.setPeriodicWave(warmWave);
    this.vvvfOscA.frequency.value = 175;

    this.vvvfOscB = this.ctx.createOscillator();
    this.vvvfOscB.type = 'sine';
    this.vvvfOscB.frequency.value = 176.4;

    this.vvvfOscSub = this.ctx.createOscillator();
    this.vvvfOscSub.type = 'sine';
    this.vvvfOscSub.frequency.value = 87.5;

    this.vvvfLfo = this.ctx.createOscillator();
    this.vvvfLfo.type = 'sine';
    this.vvvfLfo.frequency.value = 4.2;
    this.vvvfLfoGain = this.ctx.createGain();
    this.vvvfLfoGain.gain.value = 1.1;
    this.vvvfLfo.connect(this.vvvfLfoGain);
    this.vvvfLfoGain.connect(this.vvvfOscA.frequency);
    this.vvvfLfoGain.connect(this.vvvfOscB.frequency);

    const gA = this.ctx.createGain(); gA.gain.value = 0.34;
    const gB = this.ctx.createGain(); gB.gain.value = 0.44;
    const gSub = this.ctx.createGain(); gSub.gain.value = 0.86;

    this.vvvfOscA.connect(gA);
    this.vvvfOscB.connect(gB);
    this.vvvfOscSub.connect(gSub);
    gA.connect(this.vvvfFormant1);
    gB.connect(this.vvvfFormant1);
    gSub.connect(this.vvvfFormant1);
    this.vvvfFormant1.connect(this.vvvfLowpass);
    this.vvvfLowpass.connect(this.vvvfGain);
    this.vvvfGain.connect(this.compressor);
    this.vvvfGain.connect(this.reverbSend);

    this.vvvfOscA.start();
    this.vvvfOscB.start();
    this.vvvfOscSub.start();
    this.vvvfLfo.start();

    this.baseHumFilter = this.ctx.createBiquadFilter();
    this.baseHumFilter.type = 'lowpass';
    this.baseHumFilter.frequency.value = 185;
    this.baseHumFilter.Q.value = 1.3;

    this.baseHumGain = this.ctx.createGain();
    this.baseHumGain.gain.value = 0.44;

    this.baseHumOsc1 = this.ctx.createOscillator();
    this.baseHumOsc1.type = 'sine';
    this.baseHumOsc1.frequency.value = 54.0;

    this.baseHumOsc2 = this.ctx.createOscillator();
    this.baseHumOsc2.type = 'triangle';
    this.baseHumOsc2.frequency.value = 55.6;

    const gHum1 = this.ctx.createGain(); gHum1.gain.value = 0.90;
    const gHum2 = this.ctx.createGain(); gHum2.gain.value = 0.42;

    this.baseHumOsc1.connect(gHum1);
    this.baseHumOsc2.connect(gHum2);
    gHum1.connect(this.baseHumFilter);
    gHum2.connect(this.baseHumFilter);
    this.baseHumFilter.connect(this.baseHumGain);
    this.baseHumGain.connect(this.compressor);

    this.baseHumOsc1.start();
    this.baseHumOsc2.start();

    this.motorGain = this.ctx.createGain();
    this.motorGain.gain.value = 0.0;

    this.motorFilter = this.ctx.createBiquadFilter();
    this.motorFilter.type = 'lowpass';
    this.motorFilter.frequency.value = 640;
    this.motorFilter.Q.value = 0.9;

    this.motorOscLowBoom1 = this.ctx.createOscillator();
    this.motorOscLowBoom1.type = 'sine';
    this.motorOscLowBoom1.frequency.value = 62;

    this.motorOscLowBoom2 = this.ctx.createOscillator();
    this.motorOscLowBoom2.type = 'sine';
    this.motorOscLowBoom2.frequency.value = 64.2;

    this.motorOscMid = this.ctx.createOscillator();
    this.motorOscMid.type = 'sine';
    this.motorOscMid.frequency.value = 124;

    this.motorOscHarm = this.ctx.createOscillator();
    this.motorOscHarm.setPeriodicWave(warmWave);
    this.motorOscHarm.frequency.value = 186;

    const gBoom1 = this.ctx.createGain(); gBoom1.gain.value = 0.82;
    const gBoom2 = this.ctx.createGain(); gBoom2.gain.value = 0.76;
    const gMid = this.ctx.createGain(); gMid.gain.value = 0.34;
    const gMotorHarm = this.ctx.createGain(); gMotorHarm.gain.value = 0.12;

    this.motorOscLowBoom1.connect(gBoom1);
    this.motorOscLowBoom2.connect(gBoom2);
    this.motorOscMid.connect(gMid);
    this.motorOscHarm.connect(gMotorHarm);
    gBoom1.connect(this.motorFilter);
    gBoom2.connect(this.motorFilter);
    gMid.connect(this.motorFilter);
    gMotorHarm.connect(this.motorFilter);
    this.motorFilter.connect(this.motorGain);
    this.motorGain.connect(this.compressor);
    this.motorGain.connect(this.reverbSend);

    this.motorOscLowBoom1.start();
    this.motorOscLowBoom2.start();
    this.motorOscMid.start();
    this.motorOscHarm.start();

    const noiseSource = this.ctx.createBufferSource();
    noiseSource.buffer = this.noiseBuffer;
    noiseSource.loop = true;

    this.rollFilter = this.ctx.createBiquadFilter();
    this.rollFilter.type = 'lowpass';
    this.rollFilter.frequency.value = 135;

    this.rollGain = this.ctx.createGain();
    this.rollGain.gain.value = 0.0;

    noiseSource.connect(this.rollFilter);
    this.rollFilter.connect(this.rollGain);
    this.rollGain.connect(this.compressor);
    this.rollGain.connect(this.reverbSend);
    noiseSource.start();

    const windBoomSource = this.ctx.createBufferSource();
    windBoomSource.buffer = this.noiseBuffer;
    windBoomSource.loop = true;

    this.windBoomFilter = this.ctx.createBiquadFilter();
    this.windBoomFilter.type = 'bandpass';
    this.windBoomFilter.frequency.value = 100;
    this.windBoomFilter.Q.value = 2.0;

    this.windBoomGain = this.ctx.createGain();
    this.windBoomGain.gain.value = 0.0;

    windBoomSource.connect(this.windBoomFilter);
    this.windBoomFilter.connect(this.windBoomGain);
    this.windBoomGain.connect(this.compressor);
    windBoomSource.start(0, 1.2);

    const blowerSource = this.ctx.createBufferSource();
    blowerSource.buffer = this.noiseBuffer;
    blowerSource.loop = true;

    const blowerBand = this.ctx.createBiquadFilter();
    blowerBand.type = 'bandpass';
    blowerBand.frequency.value = 135;
    blowerBand.Q.value = 1.3;

    this.blowerGain = this.ctx.createGain();
    this.blowerGain.gain.value = 0.24;

    blowerSource.connect(blowerBand);
    blowerBand.connect(this.blowerGain);
    this.blowerGain.connect(this.compressor);
    blowerSource.start(0, 0.7);

    const passBySource = this.ctx.createBufferSource();
    passBySource.buffer = this.noiseBuffer;
    passBySource.loop = true;

    this.passByFilter = this.ctx.createBiquadFilter();
    this.passByFilter.type = 'bandpass';
    this.passByFilter.frequency.value = 1650;
    this.passByFilter.Q.value = 1.4;

    this.passByGain = this.ctx.createGain();
    this.passByGain.gain.value = 0.0;

    passBySource.connect(this.passByFilter);
    this.passByFilter.connect(this.passByGain);
    this.passByGain.connect(this.compressor);
    this.passByGain.connect(this.reverbSend);
    passBySource.start(0, 0.4);

    this.initialized = true;
  }

  updatePassByContinuous(isPassing, relativeSpeedKmh, carPulsePhase = 0) {
    if (!this.initialized || !this.ctx || !this.passByGain) return;
    const now = this.ctx.currentTime;

    if (!isPassing) {
      if (this.passByActive) {
        this.passByGain.gain.setTargetAtTime(0.0, now, 0.06);
        this.passByActive = false;
      }
      return;
    }

    this.passByActive = true;
    const relSpd = Math.max(40, Math.min(260, relativeSpeedKmh));
    const intensity = Math.min(1.0, relSpd / 180);
    const pulse = 0.65 + 0.35 * Math.sin(carPulsePhase * Math.PI * 2);
    const targetVol = (0.34 + intensity * 0.44) * pulse;
    const targetFreq = 1250 + intensity * 950 + pulse * 280;

    this.passByFilter.frequency.setTargetAtTime(targetFreq, now, 0.03);
    this.passByGain.gain.setTargetAtTime(targetVol, now, 0.03);
  }

  updateAtsWarning(active) {
    if (!active || !this.initialized || !this.ctx) return;
    const now = this.ctx.currentTime;
    if (now - this.lastAtsBeepTime < 0.42) return;
    this.lastAtsBeepTime = now;

    const freq = (this.atsStep % 2 === 0) ? 880.0 : 659.25;
    this.atsStep++;

    const osc = this.ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.24, now + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0008, now + 0.36);

    osc.connect(g);
    g.connect(this.compressor);
    g.connect(this.reverbSend);
    osc.start(now);
    osc.stop(now + 0.38);
  }

  playJointClack(speedKmh, isSecondAxle = false) {
    if (!this.initialized || !this.ctx || !this.noiseBuffer || speedKmh < 2.0) return;
    const now = this.ctx.currentTime;
    const intensity = Math.min(1.0, speedKmh / 95);
    const pitchScale = isSecondAxle ? 0.91 : 1.04;

    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime((390 + intensity * 210) * pitchScale, now);
    bp.Q.value = 2.6;

    const g = this.ctx.createGain();
    const vol = (0.22 + intensity * 0.34) * (isSecondAxle ? 0.88 : 1.0);
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(vol, now + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0008, now + 0.072);

    src.connect(bp);
    bp.connect(g);
    g.connect(this.compressor);
    g.connect(this.reverbSend);
    src.start(now, Math.random() * 1.5, 0.09);

    const thudOsc = this.ctx.createOscillator();
    thudOsc.type = 'sine';
    thudOsc.frequency.setValueAtTime(84 * pitchScale, now);
    thudOsc.frequency.exponentialRampToValueAtTime(32, now + 0.095);

    const thudGain = this.ctx.createGain();
    thudGain.gain.setValueAtTime(vol * 1.08, now);
    thudGain.gain.exponentialRampToValueAtTime(0.001, now + 0.105);

    thudOsc.connect(thudGain);
    thudGain.connect(this.compressor);
    thudOsc.start(now);
    thudOsc.stop(now + 0.11);
  }

  playDoorChime(isOpening) {
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;

    const notes = isOpening ? [659.25, 523.25] : [587.33, 440.0];
    notes.forEach((freq, idx) => {
      const t0 = now + idx * 0.16;
      const osc = this.ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t0);

      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.001, t0);
      g.gain.linearRampToValueAtTime(0.22, t0 + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0008, t0 + 0.85);

      osc.connect(g);
      g.connect(this.compressor);
      g.connect(this.reverbSend);
      osc.start(t0);
      osc.stop(t0 + 0.88);
    });

    const actionDelay = 0.24;
    if (this.noiseBuffer) {
      const valveStart = now + actionDelay;
      const valveSrc = this.ctx.createBufferSource();
      valveSrc.buffer = this.noiseBuffer;

      const valveFilter = this.ctx.createBiquadFilter();
      valveFilter.type = 'bandpass';
      valveFilter.frequency.setValueAtTime(isOpening ? 1650 : 1480, valveStart);
      valveFilter.Q.value = 1.6;

      const valveGain = this.ctx.createGain();
      valveGain.gain.setValueAtTime(0.001, valveStart);
      valveGain.gain.linearRampToValueAtTime(0.32, valveStart + 0.012);
      valveGain.gain.exponentialRampToValueAtTime(0.001, valveStart + 0.16);

      valveSrc.connect(valveFilter);
      valveFilter.connect(valveGain);
      valveGain.connect(this.compressor);
      valveGain.connect(this.reverbSend);
      valveSrc.start(valveStart, 0.1, 0.18);

      const airStart = valveStart + 0.05;
      const airDur = isOpening ? 0.92 : 1.15;
      const airSrc = this.ctx.createBufferSource();
      airSrc.buffer = this.noiseBuffer;

      const airFilter = this.ctx.createBiquadFilter();
      airFilter.type = 'bandpass';
      airFilter.frequency.setValueAtTime(isOpening ? 1050 : 940, airStart);
      airFilter.frequency.linearRampToValueAtTime(isOpening ? 680 : 610, airStart + airDur);
      airFilter.Q.value = 1.4;

      const airGain = this.ctx.createGain();
      airGain.gain.setValueAtTime(0.001, airStart);
      airGain.gain.linearRampToValueAtTime(0.30, airStart + 0.09);
      airGain.gain.setValueAtTime(0.24, airStart + airDur * 0.68);
      airGain.gain.exponentialRampToValueAtTime(0.0008, airStart + airDur);

      airSrc.connect(airFilter);
      airFilter.connect(airGain);
      airGain.connect(this.compressor);
      airGain.connect(this.reverbSend);
      airSrc.start(airStart, 0.2, airDur + 0.05);
    }

    const slamTime = now + actionDelay + (isOpening ? 0.94 : 1.16);
    const slamOsc = this.ctx.createOscillator();
    slamOsc.type = 'sine';
    slamOsc.frequency.setValueAtTime(isOpening ? 62 : 74, slamTime);
    slamOsc.frequency.exponentialRampToValueAtTime(24, slamTime + 0.20);

    const slamGain = this.ctx.createGain();
    slamGain.gain.setValueAtTime(0.001, slamTime);
    slamGain.gain.linearRampToValueAtTime(isOpening ? 0.42 : 0.58, slamTime + 0.007);
    slamGain.gain.exponentialRampToValueAtTime(0.0008, slamTime + 0.22);

    slamOsc.connect(slamGain);
    slamGain.connect(this.compressor);
    slamGain.connect(this.reverbSend);
    slamOsc.start(slamTime);
    slamOsc.stop(slamTime + 0.24);
  }

  update(speedKmh, notch, doorsOpen) {
    if (!this.initialized || !this.ctx) return;
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }

    const now = this.ctx.currentTime;
    const isPowering = !doorsOpen && notch > 0;
    const isRegenBraking = !doorsOpen && notch < 0 && speedKmh > 4.0;
    const effort = isPowering
      ? (0.58 + (notch / 5) * 0.42)
      : isRegenBraking
        ? (0.48 + (Math.min(7, Math.abs(notch)) / 7) * 0.45)
        : 0;

    let carrierFreq = 120;
    let vvvfVol = 0;
    let formantFreq = 260;

    if (effort > 0 && speedKmh < 92) {
      if (speedKmh < 4.5) {
        const t = speedKmh / 4.5;
        carrierFreq = 175 - t * 59;
        formantFreq = 240;
        vvvfVol = 0.46 * effort;
      } else if (speedKmh < 75.0) {
        const t = (speedKmh - 4.5) / 70.5;
        const slowCurve = Math.pow(t, 1.18);
        carrierFreq = 116 + slowCurve * 229;
        formantFreq = 240 + slowCurve * 170;
        vvvfVol = 0.44 * effort;
      } else {
        const fade = Math.max(0, 1 - (speedKmh - 75.0) / 17.0);
        carrierFreq = 345 + ((speedKmh - 75.0) / 17.0) * 45;
        formantFreq = 410;
        vvvfVol = fade * 0.34 * effort;
      }
    }

    this.vvvfOscA.frequency.setTargetAtTime(carrierFreq, now, 0.045);
    this.vvvfOscB.frequency.setTargetAtTime(carrierFreq * 1.006, now, 0.048);
    this.vvvfOscSub.frequency.setTargetAtTime(carrierFreq * 0.5, now, 0.048);
    this.vvvfFormant1.frequency.setTargetAtTime(formantFreq, now, 0.06);
    this.vvvfGain.gain.setTargetAtTime(vvvfVol, now, 0.055);

    const isStopped = speedKmh < 1.0;
    const humFreq = 53.0 + Math.min(24.0, speedKmh * 0.18);
    const humVol = isStopped ? 0.44 : (0.34 + Math.min(0.14, (speedKmh / 130) * 0.14));
    this.baseHumOsc1.frequency.setTargetAtTime(humFreq, now, 0.08);
    this.baseHumOsc2.frequency.setTargetAtTime(humFreq * 1.028, now, 0.08);
    this.baseHumGain.gain.setTargetAtTime(humVol, now, 0.08);

    this.blowerGain.gain.setTargetAtTime(isStopped ? 0.24 : 0.14, now, 0.08);

    const boomFreq = 56 + speedKmh * 0.85;
    const midMotorFreq = 104 + speedKmh * 3.8;
    const speedRatio = Math.min(1.0, speedKmh / 115);
    const motorVol = speedKmh > 0.3
      ? Math.min(0.64, 0.12 + speedRatio * 0.44 + effort * 0.14)
      : 0;

    this.motorOscLowBoom1.frequency.setTargetAtTime(boomFreq, now, 0.05);
    this.motorOscLowBoom2.frequency.setTargetAtTime(boomFreq * 1.028, now, 0.05);
    this.motorOscMid.frequency.setTargetAtTime(midMotorFreq, now, 0.05);
    this.motorOscHarm.frequency.setTargetAtTime(midMotorFreq * 1.5, now, 0.05);
    this.motorGain.gain.setTargetAtTime(motorVol, now, 0.06);

    const rollVol = speedKmh > 0.5 ? Math.min(0.50, (speedKmh / 120) * 0.46) : 0;
    const rollCutoff = 115 + speedKmh * 4.0;
    this.rollGain.gain.setTargetAtTime(rollVol, now, 0.08);
    this.rollFilter.frequency.setTargetAtTime(rollCutoff, now, 0.08);

    const windBoomVol = speedKmh > 40 ? Math.min(0.44, ((speedKmh - 40) / 90) * 0.44) : 0;
    this.windBoomFilter.frequency.setTargetAtTime(86 + speedKmh * 0.42, now, 0.08);
    this.windBoomGain.gain.setTargetAtTime(windBoomVol, now, 0.08);
  }
}
class KyushuRailwaySim {
  constructor() {
    this.container = document.getElementById('canvas-container');
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x87b8e6);
    this.scene.fog = new THREE.FogExp2(0x87b8e6, 0.00082);

    this.camera = new THREE.PerspectiveCamera(62, window.innerWidth / window.innerHeight, 0.12, 2400);
    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = false;
    this.container.appendChild(this.renderer.domElement);

    this.soundEngine = new ToshibaGTOSoundEngine();

    this.trainType = 'LIMITED';
    this.numCars = 5;
    this.distance = 0;
    this.speedMs = 0;
    this.speedKmh = 0;
    this.notch = 0;
    this.doorsOpen = true;
    this.lastStoppedStationIdx = 0;

    this.cameraMode = 0;
    this.headYaw = 0;
    this.headPitch = -0.025;
    this.isPointerLocked = false;

    this.lastJointIndex = 0;
    this.pendingSecondAxleDist = null;
    this.cabRoll = 0;
    this.cabPitch = 0;
    this.cabBounce = 0;

    this.stations = ROUTE_STATIONS.map((s, idx) => ({
      ...s,
      seq: idx,
      assignedBansen: s.isTerminal ? '1番線' : (idx % 2 === 0 ? '1番線' : '2番線'),
      built: false
    }));

    this.trackChunks = new Map();
    this.chunkLength = 120;
    this.sceneryObjects = [];
    this.oncomingTrains = [];
    this.nextOncomingSpawn = 650;

    this.initLights();
    this.initSkyAndSun();
    this.initTextures();
    this.initCabInterior();
    this.initTrackGeometryCache();

    this.setupEvents();
    this.selectTrainType('LIMITED');

    this.lastTime = performance.now();
    this.animate = this.animate.bind(this);
    requestAnimationFrame(this.animate);
  }

  initLights() {
    const hemi = new THREE.HemisphereLight(0xdbeafe, 0x4b5563, 1.05);
    this.scene.add(hemi);

    this.sunLight = new THREE.DirectionalLight(0xfffbeb, 1.35);
    this.sunLight.position.set(180, 320, 140);
    this.scene.add(this.sunLight);
  }

  initSkyAndSun() {
    const skyGeo = new THREE.SphereGeometry(1800, 24, 16);
    const skyCanvas = document.createElement('canvas');
    skyCanvas.width = 64;
    skyCanvas.height = 256;
    const ctx = skyCanvas.getContext('2d');
    const grad = ctx.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0.0, '#1e40af');
    grad.addColorStop(0.45, '#60a5fa');
    grad.addColorStop(0.85, '#bae6fd');
    grad.addColorStop(1.0, '#e0f2fe');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 64, 256);
    const skyTex = new THREE.CanvasTexture(skyCanvas);
    const skyMat = new THREE.MeshBasicMaterial({ map: skyTex, side: THREE.BackSide, fog: false });
    this.skyDome = new THREE.Mesh(skyGeo, skyMat);
    this.scene.add(this.skyDome);
  }

  initTextures() {
    const bCanvas = document.createElement('canvas');
    bCanvas.width = 128;
    bCanvas.height = 128;
    const bCtx = bCanvas.getContext('2d');
    bCtx.fillStyle = '#52525b';
    bCtx.fillRect(0, 0, 128, 128);
    for (let i = 0; i < 650; i++) {
      const shade = 60 + Math.floor(Math.random() * 55);
      bCtx.fillStyle = `rgb(${shade},${shade - 2},${shade - 5})`;
      bCtx.fillRect(Math.random() * 126, Math.random() * 126, 3, 3);
    }
    this.ballastTex = new THREE.CanvasTexture(bCanvas);
    this.ballastTex.wrapS = THREE.RepeatWrapping;
    this.ballastTex.wrapT = THREE.RepeatWrapping;

    const gCanvas = document.createElement('canvas');
    gCanvas.width = 128;
    gCanvas.height = 128;
    const gCtx = gCanvas.getContext('2d');
    gCtx.fillStyle = '#4d7c0f';
    gCtx.fillRect(0, 0, 128, 128);
    for (let i = 0; i < 500; i++) {
      gCtx.fillStyle = Math.random() > 0.5 ? '#3f6212' : '#65a30d';
      gCtx.fillRect(Math.random() * 126, Math.random() * 126, 4, 4);
    }
    this.groundTex = new THREE.CanvasTexture(gCanvas);
    this.groundTex.wrapS = THREE.RepeatWrapping;
    this.groundTex.wrapT = THREE.RepeatWrapping;
  }

  // 線形を悪くしてカーブを大幅に増加（高低差 getTrackY は変更なし）
  getTrackCenterX(z) {
    return (
      Math.sin(z * 0.0036) * 118 +
      Math.sin(z * 0.00145) * 145 +
      Math.cos(z * 0.0062) * 56 +
      Math.sin(z * 0.0095) * 24
    );
  }

  // 高低差は従来のまま維持
  getTrackY(z) {
    return (
      Math.sin(z * 0.00055) * 14 +
      Math.cos(z * 0.00021) * 22 +
      22
    );
  }

  getTrackYaw(z) {
    const dz = 1.0;
    const dx = this.getTrackCenterX(z + dz) - this.getTrackCenterX(z - dz);
    return Math.atan2(dx, dz * 2);
  }

  getTrackPitch(z) {
    const dz = 1.0;
    const dy = this.getTrackY(z + dz) - this.getTrackY(z - dz);
    return Math.atan2(dy, dz * 2);
  }

  getTrackCurvature(z) {
    const dz = 4.0;
    const y0 = this.getTrackYaw(z - dz);
    const y1 = this.getTrackYaw(z + dz);
    return (y1 - y0) / (dz * 2);
  }

  getPlayerTrackOffsetX(z) {
    const nextSt = this.getNextStation();
    if (!nextSt) return TRACK_X.DOWN_MAIN;

    const isStop = this.isStoppingStation(nextSt);
    const switchLen = 58;
    const halfPlat = nextSt.isTerminal ? 76 : 62;
    const entryStart = nextSt.z - halfPlat - switchLen;
    const exitEnd = nextSt.z + halfPlat + switchLen;

    const targetX = isStop ? TRACK_X.DOWN_LOOP : TRACK_X.DOWN_MAIN;
    if (targetX === TRACK_X.DOWN_MAIN) return TRACK_X.DOWN_MAIN;

    if (z >= entryStart && z < nextSt.z - halfPlat) {
      const t = (z - entryStart) / switchLen;
      const smooth = t * t * (3 - 2 * t);
      return THREE.MathUtils.lerp(TRACK_X.DOWN_MAIN, targetX, smooth);
    }
    if (z >= nextSt.z - halfPlat && z <= nextSt.z + halfPlat) {
      return targetX;
    }
    if (z > nextSt.z + halfPlat && z <= exitEnd) {
      const t = (z - (nextSt.z + halfPlat)) / switchLen;
      const smooth = t * t * (3 - 2 * t);
      return THREE.MathUtils.lerp(targetX, TRACK_X.DOWN_MAIN, smooth);
    }
    return TRACK_X.DOWN_MAIN;
  }

  initCabInterior() {
    this.cabGroup = new THREE.Group();

    const deskMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.65 });
    const panelMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.45 });
    const pillarMat = new THREE.MeshStandardMaterial({ color: 0x1d4ed8, roughness: 0.4, metalness: 0.5 });

    const desk = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.34, 0.72), deskMat);
    desk.position.set(0, -0.58, 0.55);
    desk.rotation.x = -0.18;
    this.cabGroup.add(desk);

    const meterHood = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.24, 0.36), panelMat);
    meterHood.position.set(-0.22, -0.39, 0.62);
    meterHood.rotation.x = -0.25;
    this.cabGroup.add(meterHood);

    this.cabMeterCanvas = document.createElement('canvas');
    this.cabMeterCanvas.width = 512;
    this.cabMeterCanvas.height = 192;
    this.cabMeterCtx = this.cabMeterCanvas.getContext('2d');
    this.cabMeterTex = new THREE.CanvasTexture(this.cabMeterCanvas);

    const meterScreen = new THREE.Mesh(
      new THREE.PlaneGeometry(0.86, 0.21),
      new THREE.MeshBasicMaterial({ map: this.cabMeterTex })
    );
    meterScreen.position.set(-0.22, -0.38, 0.435);
    meterScreen.rotation.x = -0.25;
    meterScreen.rotation.y = Math.PI;
    this.cabGroup.add(meterScreen);

    this.masconHandle = new THREE.Mesh(
      new THREE.BoxGeometry(0.06, 0.22, 0.06),
      new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.7, roughness: 0.3 })
    );
    this.masconHandle.position.set(-0.56, -0.36, 0.52);
    this.cabGroup.add(this.masconHandle);

    const leftPillar = new THREE.Mesh(new THREE.BoxGeometry(0.11, 1.6, 0.14), pillarMat);
    leftPillar.position.set(-1.12, 0.1, 0.75);
    leftPillar.rotation.z = -0.08;
    this.cabGroup.add(leftPillar);

    const rightPillar = new THREE.Mesh(new THREE.BoxGeometry(0.11, 1.6, 0.14), pillarMat);
    rightPillar.position.set(1.12, 0.1, 0.75);
    rightPillar.rotation.z = 0.08;
    this.cabGroup.add(rightPillar);

    const centerPillar = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.5, 0.09), panelMat);
    centerPillar.position.set(0.08, 0.12, 0.82);
    this.cabGroup.add(centerPillar);

    const roofVisor = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.18, 0.55), panelMat);
    roofVisor.position.set(0, 0.76, 0.65);
    this.cabGroup.add(roofVisor);

    this.scene.add(this.cabGroup);
  }

  updateCabMeterTexture() {
    if (!this.cabMeterCtx) return;
    const ctx = this.cabMeterCtx;
    ctx.fillStyle = '#090d16';
    ctx.fillRect(0, 0, 512, 192);

    ctx.strokeStyle = '#1e3a8a';
    ctx.lineWidth = 3;
    ctx.strokeRect(4, 4, 504, 184);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 20px monospace';
    ctx.fillText('883 SONIC TIMS / ATS-DK', 18, 30);

    ctx.fillStyle = '#22c55e';
    ctx.font = 'bold 54px monospace';
    ctx.fillText(`${Math.round(this.speedKmh).toString().padStart(3, ' ')} km/h`, 18, 92);

    const notchLabel = this.notch > 0 ? `P${this.notch}` : this.notch < 0 ? `B${Math.abs(this.notch)}` : 'N';
    ctx.fillStyle = this.notch > 0 ? '#38bdf8' : this.notch < 0 ? '#f97316' : '#e2e8f0';
    ctx.font = 'bold 42px monospace';
    ctx.fillText(`NOTCH: ${notchLabel}`, 285, 88);

    const nextSt = this.getNextStation();
    if (nextSt) {
      const rem = Math.max(0, Math.round(nextSt.z - this.distance));
      const isStop = this.isStoppingStation(nextSt);
      ctx.fillStyle = isStop ? '#fbbf24' : '#94a3b8';
      ctx.font = 'bold 22px sans-serif';
      ctx.fillText(`次駅: ${nextSt.name} (${isStop ? '停車' : '通過'}) 残 ${rem}m`, 18, 138);

      if (isStop && nextSt.isTerminal && rem <= 450 && !(Math.abs(rem) <= 12 && this.speedKmh < 0.5)) {
        ctx.fillStyle = '#ef4444';
        ctx.font = 'bold 22px monospace';
        ctx.fillText('ATS制限: 65 km/h', 295, 138);
      }
    }

    ctx.fillStyle = this.doorsOpen ? '#ef4444' : '#22c55e';
    ctx.font = 'bold 20px sans-serif';
    ctx.fillText(this.doorsOpen ? '● 戸閉灯: 消灯 (ドア開)' : '● 戸閉灯: 点灯 (発車可)', 18, 174);

    this.cabMeterTex.needsUpdate = true;
  }

  initTrackGeometryCache() {
    this.railMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.85, roughness: 0.22 });
    this.sleeperMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.85 });
    this.ballastMat = new THREE.MeshBasicMaterial({ map: this.ballastTex });
    this.groundMat = new THREE.MeshBasicMaterial({ map: this.groundTex });
    this.poleMat = new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.6, roughness: 0.4 });
    this.wireMat = new THREE.MeshBasicMaterial({ color: 0x1e293b });
  }
  ensureTrackChunks() {
    const currentChunk = Math.floor(this.distance / this.chunkLength);
    const minChunk = currentChunk - 2;
    const maxChunk = currentChunk + 14;

    for (const [key, group] of this.trackChunks.entries()) {
      if (key < minChunk || key > maxChunk) {
        this.scene.remove(group);
        group.traverse((obj) => {
          if (obj.geometry) obj.geometry.dispose();
        });
        this.trackChunks.delete(key);
      }
    }

    for (let c = minChunk; c <= maxChunk; c++) {
      if (!this.trackChunks.has(c)) {
        const chunkGroup = this.buildTrackChunk(c);
        this.scene.add(chunkGroup);
        this.trackChunks.set(c, chunkGroup);
      }
    }

    this.stations.forEach((st) => {
      if (!st.built && Math.abs(st.z - this.distance) < 1600) {
        this.buildStation3D(st);
        st.built = true;
      }
    });
  }

  buildTrackChunk(chunkIdx) {
    const group = new THREE.Group();
    const zStart = chunkIdx * this.chunkLength;
    const zEnd = zStart + this.chunkLength;
    const segs = 12;
    const dz = this.chunkLength / segs;

    const gPos = [];
    const gUvs = [];
    const gIdx = [];
    const bPos = [];
    const bUvs = [];
    const bIdx = [];

    for (let i = 0; i <= segs; i++) {
      const z = zStart + i * dz;
      const cx = this.getTrackCenterX(z);
      const cy = this.getTrackY(z);
      const gy = cy - 0.65;

      gPos.push(cx - 260, gy, z, cx + 260, gy, z);
      gUvs.push(0, i * 4, 20, i * 4);

      bPos.push(cx - 5.2, cy - 0.05, z, cx + 5.2, cy - 0.05, z);
      bUvs.push(0, i * 4, 2, i * 4);

      if (i < segs) {
        const zNext = z + dz;
        const cxNext = this.getTrackCenterX(zNext);
        const cyNext = this.getTrackY(zNext);
        const segLen = Math.hypot(cxNext - cx, zNext - z);
        const yaw = Math.atan2(cxNext - cx, zNext - z);
        const pitch = -Math.atan2(cyNext - cy, segLen);

        [TRACK_X.UP_MAIN, TRACK_X.DOWN_MAIN].forEach((laneX) => {
          [-0.533, 0.533].forEach((rOff) => {
            const rail = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.14, segLen + 0.12), this.railMat);
            rail.position.set((cx + cxNext) * 0.5 + laneX + rOff, (cy + cyNext) * 0.5 + 0.14, (z + zNext) * 0.5);
            rail.rotation.order = 'YXZ';
            rail.rotation.y = yaw;
            rail.rotation.x = pitch;
            group.add(rail);
          });

          const wire = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.03, segLen + 0.1), this.wireMat);
          wire.position.set((cx + cxNext) * 0.5 + laneX, (cy + cyNext) * 0.5 + 5.15, (z + zNext) * 0.5);
          wire.rotation.order = 'YXZ';
          wire.rotation.y = yaw;
          wire.rotation.x = pitch;
          group.add(wire);
        });
      }
    }

    for (let i = 0; i < segs; i++) {
      const a = i * 2;
      gIdx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
      bIdx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
    }

    const gGeo = new THREE.BufferGeometry();
    gGeo.setAttribute('position', new THREE.Float32BufferAttribute(gPos, 3));
    gGeo.setAttribute('uv', new THREE.Float32BufferAttribute(gUvs, 2));
    gGeo.setIndex(gIdx);
    this.groundMat.side = THREE.DoubleSide;
    group.add(new THREE.Mesh(gGeo, this.groundMat));

    const bGeo = new THREE.BufferGeometry();
    bGeo.setAttribute('position', new THREE.Float32BufferAttribute(bPos, 3));
    bGeo.setAttribute('uv', new THREE.Float32BufferAttribute(bUvs, 2));
    bGeo.setIndex(bIdx);
    this.ballastMat.side = THREE.DoubleSide;
    group.add(new THREE.Mesh(bGeo, this.ballastMat));

    for (let sz = zStart; sz < zEnd; sz += 1.2) {
      const cx = this.getTrackCenterX(sz);
      const cy = this.getTrackY(sz);
      const yaw = this.getTrackYaw(sz);

      [TRACK_X.UP_MAIN, TRACK_X.DOWN_MAIN].forEach((laneX) => {
        const sleeper = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.12, 0.24), this.sleeperMat);
        sleeper.position.set(cx + laneX, cy + 0.04, sz);
        sleeper.rotation.y = yaw;
        group.add(sleeper);
      });
    }

    for (let pz = zStart; pz < zEnd; pz += 60) {
      const cx = this.getTrackCenterX(pz);
      const cy = this.getTrackY(pz);
      const yaw = this.getTrackYaw(pz);

      const poleGrp = new THREE.Group();
      const postL = new THREE.Mesh(new THREE.BoxGeometry(0.24, 6.4, 0.24), this.poleMat);
      postL.position.set(-4.8, 3.1, 0);
      const postR = new THREE.Mesh(new THREE.BoxGeometry(0.24, 6.4, 0.24), this.poleMat);
      postR.position.set(4.8, 3.1, 0);
      const beam = new THREE.Mesh(new THREE.BoxGeometry(10.0, 0.22, 0.22), this.poleMat);
      beam.position.set(0, 5.7, 0);
      poleGrp.add(postL, postR, beam);
      poleGrp.position.set(cx, cy, pz);
      poleGrp.rotation.y = yaw;
      group.add(poleGrp);

      [-1, 1].forEach((side) => {
        const distOut = 22 + Math.abs(Math.sin(pz * 0.13 + side)) * 45;
        const propX = cx + side * distOut;
        const propY = cy - 0.65;

        if (Math.sin(pz * 0.07 + side) > 0.1) {
          const bH = 6 + Math.abs(Math.cos(pz * 0.05)) * 18;
          const bW = 8 + Math.abs(Math.sin(pz * 0.09)) * 8;
          const bldg = new THREE.Mesh(
            new THREE.BoxGeometry(bW, bH, bW),
            new THREE.MeshLambertMaterial({ color: side > 0 ? 0xcbd5e1 : 0x94a3b8 })
          );
          bldg.position.set(propX, propY + bH * 0.5, pz + 12);
          group.add(bldg);
        } else {
          const trunk = new THREE.Mesh(
            new THREE.CylinderGeometry(0.28, 0.42, 3.2, 6),
            new THREE.MeshLambertMaterial({ color: 0x78350f })
          );
          trunk.position.set(propX, propY + 1.6, pz + 8);
          const crown = new THREE.Mesh(
            new THREE.ConeGeometry(2.6, 6.8, 7),
            new THREE.MeshLambertMaterial({ color: 0x15803d })
          );
          crown.position.set(propX, propY + 5.6, pz + 8);
          group.add(trunk, crown);
        }
      });
    }

    return group;
  }

  buildStation3D(st) {
    const group = new THREE.Group();
    const halfPlat = st.isTerminal ? 76 : 62;
    const platLen = halfPlat * 2;

    const platMat = new THREE.MeshLambertMaterial({ color: 0x64748b });
    const yellowLineMat = new THREE.MeshBasicMaterial({ color: 0xfacc15 });
    const roofMat = new THREE.MeshLambertMaterial({ color: 0x334155 });

    const segs = 16;
    const dz = platLen / segs;

    for (let i = 0; i < segs; i++) {
      const z0 = st.z - halfPlat + i * dz;
      const z1 = z0 + dz;
      const zMid = (z0 + z1) * 0.5;
      const cx = this.getTrackCenterX(zMid);
      const cy = this.getTrackY(zMid);
      const yaw = this.getTrackYaw(zMid);

      const platOffX = st.isTerminal ? 6.8 : 7.2;
      const platW = st.isTerminal ? 5.6 : 4.2;

      const platSeg = new THREE.Mesh(new THREE.BoxGeometry(platW, 1.15, dz + 0.2), platMat);
      platSeg.position.set(cx + platOffX, cy + 0.52, zMid);
      platSeg.rotation.y = yaw;
      group.add(platSeg);

      const yLine = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.04, dz + 0.2), yellowLineMat);
      yLine.position.set(cx + platOffX - platW * 0.5 + 0.35, cy + 1.11, zMid);
      yLine.rotation.y = yaw;
      group.add(yLine);

      if (i >= 3 && i <= segs - 4) {
        const roof = new THREE.Mesh(new THREE.BoxGeometry(platW + 0.6, 0.22, dz + 0.2), roofMat);
        roof.position.set(cx + platOffX, cy + 4.35, zMid);
        roof.rotation.y = yaw;
        group.add(roof);
      }

      if (i % 3 === 0) {
        const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 3.3, 8), roofMat);
        pillar.position.set(cx + platOffX, cy + 2.7, zMid);
        group.add(pillar);
      }
    }

    const sCanvas = document.createElement('canvas');
    sCanvas.width = 512;
    sCanvas.height = 192;
    const sCtx = sCanvas.getContext('2d');
    sCtx.fillStyle = '#ffffff';
    sCtx.fillRect(0, 0, 512, 192);
    sCtx.fillStyle = st.line === '鹿児島本線' ? '#dc2626' : '#0284c7';
    sCtx.fillRect(0, 128, 512, 24);
    sCtx.fillStyle = '#0f172a';
    sCtx.font = 'bold 64px "Hiragino Kaku Gothic ProN", sans-serif';
    sCtx.textAlign = 'center';
    sCtx.fillText(st.name, 256, 86);
    sCtx.fillStyle = '#334155';
    sCtx.font = 'bold 26px sans-serif';
    sCtx.fillText(st.line, 256, 178);

    const signTex = new THREE.CanvasTexture(sCanvas);
    const signBoard = new THREE.Mesh(
      new THREE.PlaneGeometry(3.2, 1.2),
      new THREE.MeshBasicMaterial({ map: signTex, side: THREE.DoubleSide })
    );
    const sz = st.z + 18;
    signBoard.position.set(this.getTrackCenterX(sz) + 6.8, this.getTrackY(sz) + 3.1, sz);
    signBoard.rotation.y = this.getTrackYaw(sz) + Math.PI;
    group.add(signBoard);

    // ローカル線等が分かれる主要駅の分岐演出（実際の地理・進行方向基準の左右分岐）
    const BRANCH_LINES = {
      '鳥栖':     { label: '長崎本線 分岐',         dir: -1 },
      '久留米':   { label: '久大本線 分岐',         dir:  1 },
      '八代':     { label: '肥薩線 分岐',           dir:  1 },
      '川内':     { label: '肥薩おれんじ鉄道 分岐', dir: -1 },
      '隼人':     { label: '肥薩線 分岐',           dir:  1 },
      '南宮崎':   { label: '日南線 分岐',           dir:  1 },
      '大分':     { label: '久大・豊肥本線 分岐',   dir:  1 },
      '小倉':     { label: '日豊本線 分岐',         dir:  1 },
      '折尾':     { label: '筑豊本線(若松線) 分岐', dir: -1 },
      '香椎':     { label: '香椎線(海の中道) 分岐', dir: -1 }
    };

    const branchInfo = BRANCH_LINES[st.name];
    if (branchInfo) {
      const bSegs = 28;
      const bLen = 210;
      const bStartZ = st.z + (halfPlat - 10);
      const branchRailMat = new THREE.MeshStandardMaterial({ color: 0x7a8590, metalness: 0.8, roughness: 0.25 });
      const branchBallastMat = new THREE.MeshBasicMaterial({ map: this.ballastTex, color: 0x9aa0a6 });

      const bPos = [], bUvs = [], bIdx = [];
      for (let i = 0; i <= bSegs; i++) {
        const t = i / bSegs;
        const bz = bStartZ + t * bLen;
        const bcx = this.getTrackCenterX(bz);
        const bcy = this.getTrackY(bz);
        const curveOut = branchInfo.dir * (11.5 + Math.pow(t, 1.85) * 48.0);
        const centerX = bcx + curveOut;

        bPos.push(centerX - 1.8, bcy + 0.05, bz, centerX + 1.8, bcy + 0.05, bz);
        bUvs.push(0, t * 40, 1, t * 40);

        if (i < bSegs) {
          const zNext = bStartZ + ((i + 1) / bSegs) * bLen;
          const tNext = (i + 1) / bSegs;
          const nextX = this.getTrackCenterX(zNext) + branchInfo.dir * (11.5 + Math.pow(tNext, 1.85) * 48.0);
          const nextY = this.getTrackY(zNext);
          const segLen = Math.hypot(nextX - centerX, zNext - bz);
          const yaw = Math.atan2(nextX - centerX, zNext - bz);

          [-0.533, 0.533].forEach((rOff) => {
            const rail = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.14, segLen + 0.15), branchRailMat);
            rail.position.set((centerX + nextX) * 0.5 + rOff, (bcy + nextY) * 0.5 + 0.22, (bz + zNext) * 0.5);
            rail.rotation.y = yaw;
            group.add(rail);
          });
        }
      }
      for (let i = 0; i < bSegs; i++) {
        const a = i * 2;
        bIdx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
      }
      const bGeo = new THREE.BufferGeometry();
      bGeo.setAttribute('position', new THREE.Float32BufferAttribute(bPos, 3));
      bGeo.setAttribute('uv', new THREE.Float32BufferAttribute(bUvs, 2));
      bGeo.setIndex(bIdx);
      branchBallastMat.side = THREE.DoubleSide;
      group.add(new THREE.Mesh(bGeo, branchBallastMat));

      const signZ = bStartZ + 12;
      const scx = this.getTrackCenterX(signZ) + branchInfo.dir * 13.5;
      const scy = this.getTrackY(signZ);
      const bCanvas = document.createElement('canvas');
      bCanvas.width = 256;
      bCanvas.height = 96;
      const bCtx = bCanvas.getContext('2d');
      bCtx.fillStyle = '#0f172a';
      bCtx.fillRect(0, 0, 256, 96);
      bCtx.strokeStyle = '#38bdf8';
      bCtx.lineWidth = 4;
      bCtx.strokeRect(2, 2, 252, 92);
      bCtx.fillStyle = '#38bdf8';
      bCtx.font = 'bold 20px sans-serif';
      bCtx.textAlign = 'center';
      bCtx.fillText(branchInfo.dir > 0 ? '◀ LEFT BRANCH' : 'RIGHT BRANCH ▶', 128, 34);
      bCtx.fillStyle = '#ffffff';
      bCtx.font = 'bold 22px "Hiragino Kaku Gothic ProN", sans-serif';
      bCtx.fillText(branchInfo.label, 128, 70);

      const bBoard = new THREE.Mesh(
        new THREE.PlaneGeometry(2.6, 1.0),
        new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(bCanvas), side: THREE.DoubleSide })
      );
      bBoard.position.set(scx, scy + 2.6, signZ);
      bBoard.rotation.y = Math.PI;
      group.add(bBoard);
    }

    this.scene.add(group);
  }

  createDetailedTrain(series, numCars, isDownward) {
    const root = new THREE.Group();
    const cars = [];
    const carPitch = 20.5;

    const colors = {
      '883': { body: 0x1d4ed8, stripe: 0xfacc15, front: 0x1e3a8a },
      '787': { body: 0x334155, stripe: 0x94a3b8, front: 0x0f172a },
      '811': { body: 0xe2e8f0, stripe: 0x2563eb, front: 0xf8fafc },
      '813': { body: 0xcbd5e1, stripe: 0xdc2626, front: 0xdc2626 }
    };
    const pal = colors[series] || colors['813'];

    const bodyMat = new THREE.MeshStandardMaterial({ color: pal.body, metalness: 0.45, roughness: 0.3 });
    const stripeMat = new THREE.MeshBasicMaterial({ color: pal.stripe });
    const frontMat = new THREE.MeshStandardMaterial({ color: pal.front, metalness: 0.4, roughness: 0.35 });
    const windowMat = new THREE.MeshBasicMaterial({ color: 0x0f172a });
    const headLightMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });

    for (let i = 0; i < numCars; i++) {
      const carGroup = new THREE.Group();
      const body = new THREE.Mesh(new THREE.BoxGeometry(2.9, 3.25, 19.6), bodyMat);
      body.position.y = 2.05;
      carGroup.add(body);

      const stripe = new THREE.Mesh(new THREE.BoxGeometry(2.94, 0.32, 19.62), stripeMat);
      stripe.position.y = 1.45;
      carGroup.add(stripe);

      const winBand = new THREE.Mesh(new THREE.BoxGeometry(2.93, 0.85, 18.2), windowMat);
      winBand.position.y = 2.45;
      carGroup.add(winBand);

      if (i === 0) {
        const nose = new THREE.Mesh(new THREE.BoxGeometry(2.86, 3.1, 1.2), frontMat);
        nose.position.set(0, 2.0, -10.1);
        carGroup.add(nose);

        [-0.9, 0.9].forEach((lx) => {
          const light = new THREE.Mesh(new THREE.CircleGeometry(0.18, 12), headLightMat);
          light.position.set(lx, 1.25, -10.72);
          light.rotation.y = Math.PI;
          carGroup.add(light);
        });
      }

      root.add(carGroup);
      cars.push({ mesh: carGroup, pitch: carPitch });
    }

    return { root, cars };
  }

  placeArticulatedTrainOnTrack(trainObj, headZ, laneOffsetX, isDownward) {
    const dir = isDownward ? -1 : 1;
    trainObj.cars.forEach((c, idx) => {
      const cz = headZ + dir * idx * c.pitch;
      const cx = this.getTrackCenterX(cz) + laneOffsetX;
      const cy = this.getTrackY(cz);
      const yaw = this.getTrackYaw(cz);
      const pitch = this.getTrackPitch(cz);

      c.mesh.position.set(cx, cy, cz);
      c.mesh.rotation.order = 'YXZ';
      c.mesh.rotation.y = yaw + (isDownward ? Math.PI : 0);
      c.mesh.rotation.x = isDownward ? pitch : -pitch;
    });
  }

  updateTrafficTrains(dt) {
    if (this.distance + 860 > this.nextOncomingSpawn) {
      const r = Math.random();
      let trainObj, speedKmh, numCars;
      if (r < 0.30) {
        numCars = 5;
        trainObj = this.createDetailedTrain('883', numCars, false);
        speedKmh = 115 + Math.random() * 15;
      } else if (r < 0.56) {
        numCars = 5;
        trainObj = this.createDetailedTrain('787', numCars, false);
        speedKmh = 115 + Math.random() * 15;
      } else if (r < 0.80) {
        numCars = 4;
        trainObj = this.createDetailedTrain('811', numCars, false);
        speedKmh = 95 + Math.random() * 15;
      } else {
        numCars = 3;
        trainObj = this.createDetailedTrain('813', numCars, false);
        speedKmh = 88 + Math.random() * 15;
      }
      const spawnZ = this.distance + 930;
      this.scene.add(trainObj.root);
      this.oncomingTrains.push({
        z: spawnZ,
        speedMs: speedKmh / 3.6,
        speedKmh,
        numCars,
        trainObj
      });
      this.nextOncomingSpawn = spawnZ + 680 + Math.random() * 600;
    }

    let anyPassing = false;
    let activeRelSpeed = 0;
    let activePulsePhase = 0;

    for (let i = this.oncomingTrains.length - 1; i >= 0; i--) {
      const tr = this.oncomingTrains[i];
      tr.z -= tr.speedMs * dt;
      this.placeArticulatedTrainOnTrack(tr.trainObj, tr.z, TRACK_X.UP_MAIN, false);

      const trainLength = tr.numCars * 21.0;
      const headZ = tr.z;
      const tailZ = tr.z + trainLength;

      if (headZ <= this.distance + 18 && tailZ >= this.distance - 18) {
        anyPassing = true;
        activeRelSpeed = this.speedKmh + tr.speedKmh;
        const passedDist = (this.distance + 18) - headZ;
        activePulsePhase = (passedDist / 20.5) % 1.0;
      }

      if (tr.z + 120 < this.distance - 140) {
        this.scene.remove(tr.trainObj.root);
        tr.trainObj.root.traverse((o) => {
          if (o.geometry) o.geometry.dispose();
          if (o.material) o.material.dispose();
        });
        this.oncomingTrains.splice(i, 1);
      }
    }

    this.soundEngine.updatePassByContinuous(anyPassing, activeRelSpeed, activePulsePhase);
  }

  getNextStation() {
    for (let i = 0; i < this.stations.length; i++) {
      if (this.stations[i].z >= this.distance - 15) {
        return this.stations[i];
      }
    }
    return this.stations[this.stations.length - 1];
  }

  isStoppingStation(st) {
    if (!st) return false;
    return st.stopType.includes(this.trainType);
  }

  updatePhysics(dt) {
    if (this.doorsOpen && this.notch > 0) {
      this.setNotch(0);
    }

    const pitch = this.getTrackPitch(this.distance);
    const gradeAccel = -Math.sin(pitch) * 9.8 * 0.45;
    const rollingDrag = 0.015 * this.speedMs + 0.00028 * this.speedMs * this.speedMs;

    let tractionAccel = 0;
    if (!this.doorsOpen) {
      if (this.notch > 0) {
        const powerTable = [0, 0.28, 0.48, 0.68, 0.86, 1.02];
        tractionAccel = powerTable[this.notch] || 0;
      } else if (this.notch < 0) {
        const brakeTable = [0, -0.26, -0.45, -0.65, -0.85, -1.05, -1.25, -1.45, -1.95];
        tractionAccel = brakeTable[Math.abs(this.notch)] || 0;
      }
    } else {
      tractionAccel = -1.2;
    }

    this.speedMs = Math.max(0, Math.min(135 / 3.6, this.speedMs + (tractionAccel + gradeAccel - rollingDrag) * dt));
    this.speedKmh = this.speedMs * 3.6;

    const prevDist = this.distance;
    this.distance += this.speedMs * dt;

    const railLen = 25.0;
    const jointIdx = Math.floor(this.distance / railLen);
    if (jointIdx > this.lastJointIndex && this.speedKmh > 2.0) {
      this.lastJointIndex = jointIdx;
      this.soundEngine.playJointClack(this.speedKmh, false);
      this.pendingSecondAxleDist = this.distance + 2.1;
      this.cabBounce = -0.014 * Math.min(1.0, this.speedKmh / 90);
    }
    if (this.pendingSecondAxleDist !== null && this.distance >= this.pendingSecondAxleDist) {
      this.pendingSecondAxleDist = null;
      this.soundEngine.playJointClack(this.speedKmh, true);
      this.cabBounce = -0.011 * Math.min(1.0, this.speedKmh / 90);
    }

    const curv = this.getTrackCurvature(this.distance);
    const targetRoll = THREE.MathUtils.clamp(-curv * this.speedMs * this.speedMs * 0.045, -0.065, 0.065);
    this.cabRoll = THREE.MathUtils.lerp(this.cabRoll, targetRoll, Math.min(1, dt * 6));
    this.cabPitch = THREE.MathUtils.lerp(this.cabPitch, pitch, Math.min(1, dt * 8));
    this.cabBounce = THREE.MathUtils.lerp(this.cabBounce, 0, Math.min(1, dt * 14));

    if (this.masconHandle) {
      this.masconHandle.rotation.x = -this.notch * 0.09;
    }

    this.soundEngine.update(this.speedKmh, this.notch, this.doorsOpen);
    this.checkStationStopLogic();
  }

  checkStationStopLogic() {
    const nextSt = this.getNextStation();
    if (!nextSt) return;

    const distToStop = nextSt.z - this.distance;
    const isTargetStop = this.isStoppingStation(nextSt);
    const passLaneName = nextSt.isTerminal ? '3番線' : '2番線';
    const btnDoor = document.getElementById('btn-door');
    const banner = document.getElementById('status-banner');

    const isStoppedAtStation = (Math.abs(distToStop) <= 12 && this.speedKmh < 0.5);
    const inTerminalAtsZone = (
      isTargetStop &&
      nextSt.isTerminal &&
      !isStoppedAtStation &&
      distToStop > 0 &&
      distToStop <= 450
    );

    if (inTerminalAtsZone) {
      this.soundEngine.updateAtsWarning(true);
    }

    if (isStoppedAtStation && isTargetStop) {
      if (btnDoor) btnDoor.disabled = false;
      if (banner && !this.doorsOpen && this.lastStoppedStationIdx !== nextSt.seq) {
        banner.className = 'status-banner good';
        banner.textContent = `${nextSt.name}駅 ${nextSt.assignedBansen} 停止位置よし（ATS解除）！[D]でドア開`;
      }
    } else {
      if (!this.doorsOpen) {
        if (btnDoor) btnDoor.disabled = true;
        if (banner) {
          if (inTerminalAtsZone && this.speedKmh > 65) {
            banner.className = 'status-banner warn';
            banner.textContent = `【ATS制限 65km/h】${nextSt.name}駅 進入制限超過！減速してください`;
          } else if (inTerminalAtsZone) {
            banner.className = 'status-banner';
            banner.textContent = `【ATS作動中・制限 65km/h】${nextSt.name}駅 ${nextSt.assignedBansen} 停車（停車で解除）`;
          } else if (this.speedKmh > 130) {
            banner.className = 'status-banner warn';
            banner.textContent = '速度超過注意！ブレーキで減速してください';
          } else if (!isTargetStop && distToStop > 0 && distToStop < 480) {
            banner.className = 'status-banner';
            banner.textContent = `${nextSt.name}駅 本線高速通過（${passLaneName}）`;
          } else if (isTargetStop && distToStop > 0 && distToStop < 600) {
            banner.className = 'status-banner';
            banner.textContent = `まもなく ${nextSt.name}駅（ポイント分岐・${nextSt.assignedBansen}停車）`;
          } else {
            banner.className = 'status-banner';
            banner.textContent = `883系ソニック運転中（${nextSt.line}・複線左側通行）`;
          }
        }
      }
    }
  }

  updateCamera() {
    const cx = this.getTrackCenterX(this.distance) + this.getPlayerTrackOffsetX(this.distance);
    const cy = this.getTrackY(this.distance);
    const yaw = this.getTrackYaw(this.distance);

    const eyeY = this.cameraMode === 0 ? 2.52 : 4.25;
    this.camera.position.set(cx, cy + eyeY + this.cabBounce, this.distance);

    this.camera.rotation.order = 'YXZ';
    this.camera.rotation.y = yaw + Math.PI + this.headYaw;
    this.camera.rotation.x = -this.cabPitch + this.headPitch;
    this.camera.rotation.z = this.cabRoll;

    if (this.cabGroup) {
      this.cabGroup.visible = (this.cameraMode === 0);
      this.cabGroup.position.set(cx, cy + 2.48 + this.cabBounce, this.distance);
      this.cabGroup.rotation.order = 'YXZ';
      this.cabGroup.rotation.y = yaw;
      this.cabGroup.rotation.x = this.cabPitch;
      this.cabGroup.rotation.z = -this.cabRoll;
    }

    if (this.skyDome) {
      this.skyDome.position.copy(this.camera.position);
    }

    this.updateCabMeterTexture();
  }

  updateHUD() {
    const speedEl = document.getElementById('speed-display');
    if (speedEl) speedEl.textContent = Math.round(this.speedKmh);

    const notchEl = document.getElementById('notch-display');
    if (notchEl) {
      if (this.notch > 0) notchEl.textContent = `P${this.notch}`;
      else if (this.notch === -8) notchEl.textContent = 'EB';
      else if (this.notch < 0) notchEl.textContent = `B${Math.abs(this.notch)}`;
      else notchEl.textContent = 'N';
    }

    const nextSt = this.getNextStation();
    if (nextSt) {
      const stNameEl = document.getElementById('next-station-name');
      const stDistEl = document.getElementById('next-station-dist');
      const lineEl = document.getElementById('line-name');
      const stopTypeEl = document.getElementById('stop-type-badge');

      if (stNameEl) stNameEl.textContent = nextSt.name;
      if (stDistEl) stDistEl.textContent = `${Math.max(0, Math.round(nextSt.z - this.distance))} m`;
      if (lineEl) lineEl.textContent = nextSt.line;
      if (stopTypeEl) {
        const isStop = this.isStoppingStation(nextSt);
        stopTypeEl.textContent = isStop ? `停車 (${nextSt.assignedBansen})` : '通過';
        stopTypeEl.className = isStop ? 'badge-stop' : 'badge-pass';
      }
    }
  }

  setNotch(n) {
    this.soundEngine.init();
    const clamped = THREE.MathUtils.clamp(n, -8, 5);
    if (this.doorsOpen && clamped > 0) return;
    this.notch = clamped;
    this.updateHUD();
  }

  toggleDoors() {
    this.soundEngine.init();
    if (this.speedKmh > 0.5) return;
    this.doorsOpen = !this.doorsOpen;
    this.soundEngine.playDoorChime(this.doorsOpen);

    const btnDoor = document.getElementById('btn-door');
    const banner = document.getElementById('status-banner');
    const nextSt = this.getNextStation();

    if (this.doorsOpen) {
      if (nextSt && Math.abs(nextSt.z - this.distance) <= 15) {
        this.lastStoppedStationIdx = nextSt.seq;
      }
      if (btnDoor) btnDoor.textContent = 'ドア閉 [D]';
      if (banner && nextSt) {
        banner.className = 'status-banner good';
        banner.textContent = `${nextSt.name}駅 ドア開扉中（ATS解除済）`;
      }
    } else {
      if (btnDoor) btnDoor.textContent = 'ドア開 [D]';
      if (banner) {
        banner.className = 'status-banner';
        banner.textContent = '戸閉完了！出発進行';
      }
    }
    this.updateHUD();
  }

  selectTrainType(type) {
    this.trainType = type;
    document.querySelectorAll('.type-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.type === type);
    });
    this.updateHUD();
  }

  toggleCameraView() {
    this.cameraMode = (this.cameraMode + 1) % 2;
  }

  setupEvents() {
    window.addEventListener('resize', () => {
      this.camera.aspect = window.innerWidth / window.innerHeight;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(window.innerWidth, window.innerHeight);
    });

    window.addEventListener('pointerdown', () => this.soundEngine.init(), { once: true });

    window.addEventListener('keydown', (e) => {
      this.soundEngine.init();
      switch (e.key.toLowerCase()) {
        case 'z':
        case 'arrowdown':
          this.setNotch(this.notch + 1);
          break;
        case 'a':
        case 'arrowup':
          this.setNotch(this.notch - 1);
          break;
        case 's':
          this.setNotch(0);
          break;
        case 'q':
          this.setNotch(-8);
          break;
        case 'd':
          this.toggleDoors();
          break;
        case 'c':
          this.toggleCameraView();
          break;
      }
    });

    document.querySelectorAll('.type-btn').forEach((btn) => {
      btn.addEventListener('click', () => this.selectTrainType(btn.dataset.type));
    });

    const btnDoor = document.getElementById('btn-door');
    if (btnDoor) btnDoor.addEventListener('click', () => this.toggleDoors());

    const btnCam = document.getElementById('btn-cam');
    if (btnCam) btnCam.addEventListener('click', () => this.toggleCameraView());

    const btnUp = document.getElementById('btn-notch-up');
    if (btnUp) btnUp.addEventListener('click', () => this.setNotch(this.notch + 1));

    const btnDown = document.getElementById('btn-notch-down');
    if (btnDown) btnDown.addEventListener('click', () => this.setNotch(this.notch - 1));

    const btnNeutral = document.getElementById('btn-notch-n');
    if (btnNeutral) btnNeutral.addEventListener('click', () => this.setNotch(0));
  }

  animate(now) {
    const dt = Math.min(0.05, (now - this.lastTime) / 1000);
    this.lastTime = now;

    this.ensureTrackChunks();
    this.updatePhysics(dt);
    this.updateTrafficTrains(dt);
    this.updateCamera();
    this.updateHUD();

    this.renderer.render(this.scene, this.camera);
    requestAnimationFrame(this.animate);
  }
}

window.addEventListener('DOMContentLoaded', () => {
  window.sim = new KyushuRailwaySim();
});

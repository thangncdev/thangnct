// Procedural Web Audio soundscape & foley — no audio files, instant start on Firebase Hosting.

type ChordProfile = 'saigon-rain' | 'hanoi-autumn' | 'midnight-crt'

const CHORDS: Record<ChordProfile, number[][]> = {
  'hanoi-autumn': [
    [110.0, 220.0, 261.63, 329.63, 392.0],
    [87.31, 174.61, 220.0, 261.63, 329.63],
    [73.42, 146.83, 220.0, 261.63, 329.63],
    [82.41, 164.81, 246.94, 293.66, 392.0],
  ],
  'saigon-rain': [
    [98.0, 196.0, 246.94, 293.66, 369.99],
    [82.41, 164.81, 196.0, 246.94, 293.66],
    [130.81, 261.63, 329.63, 392.0, 493.88],
    [146.83, 293.66, 369.99, 440.0, 523.25],
  ],
  'midnight-crt': [
    [65.41, 130.81, 196.0, 246.94, 293.66],
    [73.42, 146.83, 220.0, 261.63, 329.63],
    [82.41, 164.81, 246.94, 293.66, 392.0],
    [87.31, 174.61, 220.0, 261.63, 329.63],
  ],
}

class RetroSoundEngine {
  private ctx: AudioContext | null = null
  private master: GainNode | null = null
  private rainNode: AudioBufferSourceNode | null = null
  private rainGain: GainNode | null = null
  private fanNode: AudioBufferSourceNode | null = null
  private fanGain: GainNode | null = null
  private lofiTimer: number | null = null
  private chordIndex = 0
  private radioOn = false
  private rainEnabled = true
  private profile: ChordProfile = 'hanoi-autumn'
  private lastHover = 0

  private ensure(): AudioContext | null {
    if (typeof window === 'undefined') return null
    if (!this.ctx) {
      const Ctor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      if (!Ctor) return null
      this.ctx = new Ctor()
      this.master = this.ctx.createGain()
      this.master.gain.value = 0.5
      this.master.connect(this.ctx.destination)
    }
    if (this.ctx.state === 'suspended') void this.ctx.resume()
    return this.ctx
  }

  private noise(ctx: AudioContext, seconds: number, shape?: (t: number) => number) {
    const size = Math.max(1, Math.floor(ctx.sampleRate * seconds))
    const buf = ctx.createBuffer(1, size, ctx.sampleRate)
    const d = buf.getChannelData(0)
    for (let i = 0; i < size; i++) {
      const t = i / size
      d[i] = (Math.random() * 2 - 1) * (shape ? shape(t) : 1)
    }
    const src = ctx.createBufferSource()
    src.buffer = buf
    return src
  }

  private tone(freq: number, start: number, dur: number, peak: number, type: OscillatorType = 'sine', endFreq?: number) {
    const ctx = this.ctx
    if (!ctx || !this.master) return
    const o = ctx.createOscillator()
    const g = ctx.createGain()
    o.type = type
    o.frequency.setValueAtTime(freq, start)
    if (endFreq) o.frequency.exponentialRampToValueAtTime(endFreq, start + dur)
    g.gain.setValueAtTime(0.0001, start)
    g.gain.linearRampToValueAtTime(peak, start + Math.min(0.012, dur / 4))
    g.gain.exponentialRampToValueAtTime(0.0001, start + dur)
    o.connect(g)
    g.connect(this.master)
    o.start(start)
    o.stop(start + dur + 0.02)
  }

  private burst(start: number, dur: number, peak: number, filterType: BiquadFilterType, freq: number, q = 1) {
    const ctx = this.ctx
    if (!ctx || !this.master) return
    const src = this.noise(ctx, dur, (t) => Math.pow(1 - t, 2))
    const f = ctx.createBiquadFilter()
    f.type = filterType
    f.frequency.value = freq
    f.Q.value = q
    const g = ctx.createGain()
    g.gain.value = peak
    src.connect(f)
    f.connect(g)
    g.connect(this.master)
    src.start(start)
  }

  unlock() {
    const ctx = this.ensure()
    return ctx?.state === 'running'
  }

  isRunning() {
    return this.ctx?.state === 'running'
  }

  playHoverTick() {
    if (!this.ctx || this.ctx.state !== 'running') return
    const nowMs = performance.now()
    if (nowMs - this.lastHover < 80) return
    this.lastHover = nowMs
    this.tone(820, this.ctx.currentTime, 0.03, 0.04, 'sine', 440)
  }

  playClick() {
    const ctx = this.ensure()
    if (!ctx) return
    this.tone(560, ctx.currentTime, 0.05, 0.14, 'triangle', 190)
  }

  playKnob() {
    const ctx = this.ensure()
    if (!ctx) return
    const t = ctx.currentTime
    this.burst(t, 0.03, 0.35, 'bandpass', 1800, 2)
    this.tone(160, t, 0.06, 0.18, 'square', 70)
  }

  playCameraZoom(direction: 'in' | 'out') {
    const ctx = this.ensure()
    if (!ctx || !this.master) return
    const dur = 0.32
    const src = this.noise(ctx, dur, (t) => Math.sin(t * Math.PI))
    const f = ctx.createBiquadFilter()
    f.type = 'bandpass'
    f.Q.value = 1.8
    f.frequency.setValueAtTime(direction === 'in' ? 260 : 820, ctx.currentTime)
    f.frequency.exponentialRampToValueAtTime(direction === 'in' ? 820 : 240, ctx.currentTime + dur)
    const g = ctx.createGain()
    g.gain.value = 0.22
    src.connect(f)
    f.connect(g)
    g.connect(this.master)
    src.start()
  }

  playStatic(duration = 0.35) {
    const ctx = this.ensure()
    if (!ctx || !this.master) return
    const src = this.noise(ctx, duration, (t) => (t < 0.08 ? t / 0.08 : 1 - (t - 0.08) / 0.92))
    const hp = ctx.createBiquadFilter()
    hp.type = 'highpass'
    hp.frequency.value = 900
    const bp = ctx.createBiquadFilter()
    bp.type = 'peaking'
    bp.frequency.value = 3600
    bp.gain.value = 6
    const g = ctx.createGain()
    g.gain.value = 0.16
    src.connect(hp)
    hp.connect(bp)
    bp.connect(g)
    g.connect(this.master)
    src.start()
  }

  playPageFlip() {
    const ctx = this.ensure()
    if (!ctx || !this.master) return
    const dur = 0.22
    const src = this.noise(ctx, dur, (t) => Math.pow(Math.sin(t * Math.PI), 0.7) * (1 - t * 0.4))
    const f = ctx.createBiquadFilter()
    f.type = 'bandpass'
    f.frequency.setValueAtTime(2100, ctx.currentTime)
    f.frequency.exponentialRampToValueAtTime(900, ctx.currentTime + dur)
    const g = ctx.createGain()
    g.gain.value = 0.32
    src.connect(f)
    f.connect(g)
    g.connect(this.master)
    src.start()
  }

  playPaperTear() {
    const ctx = this.ensure()
    if (!ctx || !this.master) return
    const dur = 0.32
    const src = this.noise(ctx, dur, (t) => Math.sin(t * Math.PI) * (0.65 + 0.35 * Math.sin(t * 110)))
    const f = ctx.createBiquadFilter()
    f.type = 'bandpass'
    f.Q.value = 1.2
    f.frequency.setValueAtTime(1300, ctx.currentTime)
    f.frequency.linearRampToValueAtTime(3400, ctx.currentTime + dur)
    const g = ctx.createGain()
    g.gain.value = 0.4
    src.connect(f)
    f.connect(g)
    g.connect(this.master)
    src.start()
  }

  playTapeClunk() {
    const ctx = this.ensure()
    if (!ctx) return
    const t = ctx.currentTime
    this.tone(300, t, 0.04, 0.2, 'square', 70)
    this.tone(180, t + 0.035, 0.05, 0.16, 'square', 60)
  }

  playLampSwitch() {
    const ctx = this.ensure()
    if (!ctx) return
    const t = ctx.currentTime
    this.burst(t, 0.025, 0.5, 'highpass', 2500)
    this.tone(950, t, 0.03, 0.18, 'square', 140)
  }

  playDial(steps: number) {
    const ctx = this.ensure()
    if (!ctx) return
    const t = ctx.currentTime
    // wind-up ratchet
    for (let i = 0; i < 4; i++) this.burst(t + i * 0.05, 0.015, 0.25, 'bandpass', 2600, 3)
    // spring return pulses
    const start = t + 0.34
    for (let i = 0; i < steps; i++) {
      this.burst(start + i * 0.07, 0.018, 0.38, 'bandpass', 1500, 4)
      this.tone(120, start + i * 0.07, 0.03, 0.08, 'square', 80)
    }
  }

  playPour() {
    const ctx = this.ensure()
    if (!ctx || !this.master) return
    const dur = 1.3
    const src = this.noise(ctx, dur, (t) => Math.min(1, t * 6) * Math.min(1, (1 - t) * 4) * (0.75 + 0.25 * Math.sin(t * 120)))
    const f = ctx.createBiquadFilter()
    f.type = 'bandpass'
    f.Q.value = 2.2
    f.frequency.setValueAtTime(480, ctx.currentTime)
    f.frequency.exponentialRampToValueAtTime(1500, ctx.currentTime + dur)
    const g = ctx.createGain()
    g.gain.value = 0.2
    src.connect(f)
    f.connect(g)
    g.connect(this.master)
    src.start()
  }

  playProjector() {
    const ctx = this.ensure()
    if (!ctx) return
    const t = ctx.currentTime
    for (let i = 0; i < 6; i++) this.burst(t + i * 0.055, 0.02, 0.22, 'bandpass', 1900, 2)
    this.tone(1000, t, 0.12, 0.05, 'sine')
  }

  playTypewriter(count = 10) {
    const ctx = this.ensure()
    if (!ctx) return
    let t = ctx.currentTime
    for (let i = 0; i < count; i++) {
      t += 0.05 + Math.random() * 0.07
      this.burst(t, 0.03, 0.42, 'highpass', 2200)
      this.tone(150 + Math.random() * 40, t, 0.04, 0.12, 'square', 70)
    }
    // carriage bell
    this.tone(2093, t + 0.12, 0.6, 0.08, 'sine')
  }

  playClockChime() {
    const ctx = this.ensure()
    if (!ctx) return
    const t = ctx.currentTime
    ;[0, 1.0].forEach((offset, idx) => {
      const base = idx === 0 ? 392 : 329.63
      ;[1, 2.41, 3.86].forEach((m, k) => this.tone(base * m, t + offset, 2.6 - k * 0.6, 0.12 / (k + 1), 'sine'))
    })
  }

  playAchievement() {
    const ctx = this.ensure()
    if (!ctx) return
    const t = ctx.currentTime
    ;[523.25, 659.25, 783.99, 1046.5].forEach((f, i) => this.tone(f, t + i * 0.08, 0.42, 0.11))
  }

  playCrtChime() {
    const ctx = this.ensure()
    if (!ctx) return
    const t = ctx.currentTime
    this.tone(115, t, 0.18, 0.24, 'sine', 38)
    ;[440, 554.37, 659.25].forEach((f, i) => this.tone(f, t + 0.06 + i * 0.055, 0.26, 0.09, 'triangle'))
  }

  playCoffeeClink() {
    const ctx = this.ensure()
    if (!ctx) return
    const t = ctx.currentTime
    this.tone(1850, t, 0.16, 0.13)
    this.tone(2420, t + 0.02, 0.16, 0.1)
  }

  private startRain() {
    const ctx = this.ensure()
    if (!ctx || !this.master || this.rainNode) return
    const size = ctx.sampleRate * 4
    const buf = ctx.createBuffer(1, size, ctx.sampleRate)
    const d = buf.getChannelData(0)
    let last = 0
    for (let i = 0; i < size; i++) {
      const w = Math.random() * 2 - 1
      last = (last + 0.04 * w) / 1.04
      const pop = Math.random() > 0.9994 ? (Math.random() - 0.5) * 0.9 : 0
      d[i] = last * 2.1 + pop
    }
    const src = ctx.createBufferSource()
    src.buffer = buf
    src.loop = true
    const f = ctx.createBiquadFilter()
    f.type = 'lowpass'
    f.frequency.value = 980
    const g = ctx.createGain()
    g.gain.setValueAtTime(0.0001, ctx.currentTime)
    g.gain.linearRampToValueAtTime(this.rainEnabled ? 0.22 : 0.0001, ctx.currentTime + 0.9)
    src.connect(f)
    f.connect(g)
    g.connect(this.master)
    src.start()
    this.rainNode = src
    this.rainGain = g
  }

  private stopRain() {
    if (!this.rainNode) return
    try {
      this.rainNode.stop()
    } catch {
      /* already stopped */
    }
    this.rainNode.disconnect()
    this.rainNode = null
    this.rainGain = null
  }

  private chord() {
    const ctx = this.ensure()
    if (!ctx || !this.master || !this.radioOn) return
    const prog = CHORDS[this.profile]
    const notes = prog[this.chordIndex % prog.length]
    this.chordIndex++
    const now = ctx.currentTime
    const f = ctx.createBiquadFilter()
    f.type = 'lowpass'
    f.frequency.setValueAtTime(1200, now)
    f.frequency.exponentialRampToValueAtTime(480, now + 2.9)
    f.connect(this.master)
    notes.forEach((freq, i) => {
      const o = ctx.createOscillator()
      const g = ctx.createGain()
      o.type = i <= 1 ? 'triangle' : 'sine'
      const s = now + i * 0.04
      o.frequency.setValueAtTime(freq, s)
      o.detune.setValueAtTime((Math.random() - 0.5) * 9, s)
      g.gain.setValueAtTime(0.0001, s)
      g.gain.linearRampToValueAtTime(i === 0 ? 0.085 : 0.06, s + 0.13)
      g.gain.exponentialRampToValueAtTime(0.0008, now + 3.2)
      o.connect(g)
      g.connect(f)
      o.start(s)
      o.stop(now + 3.3)
    })
  }

  startRadio(profile: ChordProfile = this.profile, withRain = true) {
    this.profile = profile
    this.rainEnabled = withRain
    this.ensure()
    if (this.radioOn) {
      this.setRainEnabled(withRain)
      return
    }
    this.radioOn = true
    this.startRain()
    this.chord()
    this.lofiTimer = window.setInterval(() => this.chord(), 3200)
  }

  setProfile(profile: ChordProfile) {
    this.profile = profile
    if (this.radioOn) this.chord()
  }

  setRainEnabled(enabled: boolean) {
    this.rainEnabled = enabled
    if (this.rainGain && this.ctx) {
      this.rainGain.gain.linearRampToValueAtTime(enabled ? 0.22 : 0.0001, this.ctx.currentTime + 0.35)
    }
  }

  stopRadio() {
    this.radioOn = false
    if (this.lofiTimer !== null) {
      window.clearInterval(this.lofiTimer)
      this.lofiTimer = null
    }
    this.stopRain()
  }

  playCatMeow() {
    const ctx = this.ensure()
    if (!ctx || !this.master) return
    const t = ctx.currentTime
    // Soft melodic meow glide
    const o = ctx.createOscillator()
    const g = ctx.createGain()
    o.type = 'triangle'
    o.frequency.setValueAtTime(520, t)
    o.frequency.exponentialRampToValueAtTime(790, t + 0.14)
    o.frequency.exponentialRampToValueAtTime(460, t + 0.36)
    g.gain.setValueAtTime(0.0001, t)
    g.gain.linearRampToValueAtTime(0.14, t + 0.05)
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.38)
    o.connect(g)
    g.connect(this.master)
    o.start(t)
    o.stop(t + 0.4)
  }

  playShutter() {
    const ctx = this.ensure()
    if (!ctx) return
    const t = ctx.currentTime
    // Mechanical SLR mirror slap + shutter snap
    this.burst(t, 0.03, 0.42, 'highpass', 1800)
    this.tone(420, t, 0.025, 0.14, 'square', 130)
    this.burst(t + 0.055, 0.045, 0.36, 'bandpass', 2400, 1.8)
  }

  playWhistle() {
    const ctx = this.ensure()
    if (!ctx || !this.master) return
    const t = ctx.currentTime
    // Crisp referee whistle trill
    const o = ctx.createOscillator()
    const lfo = ctx.createOscillator()
    const lfoGain = ctx.createGain()
    const g = ctx.createGain()
    o.type = 'sine'
    o.frequency.setValueAtTime(2850, t)
    lfo.frequency.setValueAtTime(36, t)
    lfoGain.gain.setValueAtTime(140, t)
    lfo.connect(lfoGain)
    lfoGain.connect(o.frequency)
    g.gain.setValueAtTime(0.0001, t)
    g.gain.linearRampToValueAtTime(0.11, t + 0.02)
    g.gain.setValueAtTime(0.11, t + 0.24)
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.34)
    o.connect(g)
    g.connect(this.master)
    o.start(t)
    lfo.start(t)
    o.stop(t + 0.36)
    lfo.stop(t + 0.36)
  }

  playFluorescentSwitch(on: boolean) {
    const ctx = this.ensure()
    if (!ctx) return
    const t = ctx.currentTime
    this.burst(t, 0.022, 0.45, 'highpass', 2600)
    this.tone(on ? 880 : 620, t, 0.028, 0.16, 'square', 120)
    if (on) {
      // Subtle warm starter ping
      this.tone(110, t + 0.06, 0.18, 0.04, 'sine', 100)
    }
  }

  setFanSpeed(speed: 0 | 1 | 2 | 3) {
    const ctx = this.ensure()
    if (!ctx || !this.master) return
    this.playLampSwitch()
    if (speed === 0) {
      if (this.fanGain) {
        this.fanGain.gain.linearRampToValueAtTime(0.0001, ctx.currentTime + 0.25)
        const node = this.fanNode
        window.setTimeout(() => {
          try {
            node?.stop()
          } catch {
            // ignore
          }
        }, 280)
      }
      this.fanNode = null
      this.fanGain = null
      return
    }
    const targetGain = speed === 1 ? 0.045 : speed === 2 ? 0.08 : 0.12
    if (!this.fanNode || !this.fanGain) {
      const size = ctx.sampleRate * 2
      const buf = ctx.createBuffer(1, size, ctx.sampleRate)
      const data = buf.getChannelData(0)
      let last = 0
      for (let i = 0; i < size; i++) {
        const w = Math.random() * 2 - 1
        last = (last + 0.04 * w) / 1.04
        data[i] = last * 2.4
      }
      const src = ctx.createBufferSource()
      src.buffer = buf
      src.loop = true
      const lp = ctx.createBiquadFilter()
      lp.type = 'lowpass'
      lp.frequency.value = 340
      const g = ctx.createGain()
      g.gain.setValueAtTime(0.0001, ctx.currentTime)
      g.gain.linearRampToValueAtTime(targetGain, ctx.currentTime + 0.35)
      src.connect(lp)
      lp.connect(g)
      g.connect(this.master)
      src.start()
      this.fanNode = src
      this.fanGain = g
    } else {
      this.fanGain.gain.linearRampToValueAtTime(targetGain, ctx.currentTime + 0.25)
    }
  }

  stopAll() {
    this.stopRadio()
    if (this.fanNode) {
      try {
        this.fanNode.stop()
      } catch {
        // ignore
      }
      this.fanNode = null
      this.fanGain = null
    }
  }
}

export const soundEngine = new RetroSoundEngine()

let audioCtx = null

export function initAudio() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext
    if (AudioContextClass) {
      audioCtx = new AudioContextClass()
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume()
  }
}

export function playSound(type, isMuted = false, comboValue = 0) {
  if (isMuted) return
  initAudio()
  if (!audioCtx) return

  const now = audioCtx.currentTime
  const osc = audioCtx.createOscillator()
  const gain = audioCtx.createGain()
  osc.connect(gain)
  gain.connect(audioCtx.destination)

  if (type === 'stomp') {
    // Глухой тяжёлый удар сапога
    osc.type = 'triangle'
    osc.frequency.setValueAtTime(115, now)
    osc.frequency.exponentialRampToValueAtTime(34, now + 0.16)
    gain.gain.setValueAtTime(0.28, now)
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18)
    osc.start(now)
    osc.stop(now + 0.18)
  } else if (type === 'hit') {
    // Короткий ретро-щелчок очка
    const pitch = 320 + Math.min(450, comboValue * 14)
    osc.type = 'square'
    osc.frequency.setValueAtTime(pitch, now)
    osc.frequency.exponentialRampToValueAtTime(pitch * 1.35, now + 0.06)
    gain.gain.setValueAtTime(0.08, now)
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.065)
    osc.start(now)
    osc.stop(now + 0.065)
  } else if (type === 'bonus') {
    // Аркадный аккорд бонуса
    osc.type = 'sine'
    osc.frequency.setValueAtTime(523.25, now)
    osc.frequency.setValueAtTime(659.25, now + 0.06)
    osc.frequency.setValueAtTime(783.99, now + 0.12)
    gain.gain.setValueAtTime(0.14, now)
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25)
    osc.start(now)
    osc.stop(now + 0.25)
  }
}

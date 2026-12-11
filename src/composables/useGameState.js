import { ref, computed } from 'vue'

export function useGameState() {
  // Реактивное состояние игры
  const isPlaying = ref(false)
  const isPaused = ref(false)
  const isGameOver = ref(false)
  const gameOverReason = ref('')
  const isMuted = ref(false)

  const elapsedSeconds = ref(0)
  const score = ref(0)
  const bestScore = ref(parseInt(localStorage.getItem('generic_cam_best') || '0', 10))
  const recentScoreDelta = ref(0)
  const eliminatedCount = ref(0)
  const escapedCount = ref(0)
  const maxEscaped = 100
  const fullPressureKills = ref(0)

  // Давление (0..100) и система комбо
  const pressure = ref(20)
  const combo = ref(0)
  const comboPool = ref(0)
  const highestCombo = ref(0)
  const camPulse = ref(false)

  // Лента всплывающих событий (как на скриншотах)
  const eventFeed = ref([])

  // Форматированный таймер 00:00:00
  const formattedTime = computed(() => {
    const total = Math.floor(elapsedSeconds.value)
    const hrs = String(Math.floor(total / 3600)).padStart(2, '0')
    const mins = String(Math.floor((total % 3600) / 60)).padStart(2, '0')
    const secs = String(total % 60).padStart(2, '0')
    return `${hrs}:${mins}:${secs}`
  })

  // Эмоция портрета в GENERIC CAM
  const camExpression = computed(() => {
    if (pressure.value >= 88 || combo.value >= 18) return 'ecstatic'
    if (pressure.value >= 55 || escapedCount.value >= maxEscaped * 0.7) return 'intense'
    return 'smug'
  })

  // Количество делений батареи под камерой (0..3)
  const batteryBars = computed(() => {
    if (pressure.value >= 75) return 3
    if (pressure.value >= 40) return 2
    if (pressure.value >= 15) return 1
    return 0
  })

  // Расчёт заполнения каждого из 6 кружков под GENERIC CAM
  const getPipFill = (pipIndex) => {
    const perPip = 100 / 6
    const start = (pipIndex - 1) * perPip
    const val = ((pressure.value - start) / perPip) * 100
    return Math.max(0, Math.min(100, val))
  }

  // Управление состоянием игры
  function startOrResumeGame() {
    if (!isPlaying.value) {
      resetStateOnly()
      isPlaying.value = true
    }
    isPaused.value = false
  }

  function togglePause() {
    if (!isPlaying.value) return
    isPaused.value = !isPaused.value
  }

  function toggleMute() {
    isMuted.value = !isMuted.value
  }

  function resetStateOnly() {
    isGameOver.value = false
    gameOverReason.value = ''
    elapsedSeconds.value = 0
    score.value = 0
    recentScoreDelta.value = 0
    eliminatedCount.value = 0
    escapedCount.value = 0
    fullPressureKills.value = 0
    pressure.value = 20
    combo.value = 0
    comboPool.value = 0
    highestCombo.value = 0
    eventFeed.value = []
  }

  function resetGame() {
    resetStateOnly()
    isPlaying.value = true
    isPaused.value = false
  }

  function finishRun(reason = 'ЛИМИТ УБЕЖАВШИХ ДОСТИГНУТ') {
    if (isGameOver.value) return
    if (recentScoreDelta.value > 0) {
      score.value += recentScoreDelta.value
      recentScoreDelta.value = 0
    }
    if (score.value > bestScore.value) {
      bestScore.value = score.value
      localStorage.setItem('generic_cam_best', String(bestScore.value))
    }
    gameOverReason.value = reason
    isGameOver.value = true
    isPaused.value = false
  }

  return {
    isPlaying,
    isPaused,
    isGameOver,
    gameOverReason,
    isMuted,
    elapsedSeconds,
    score,
    bestScore,
    recentScoreDelta,
    eliminatedCount,
    escapedCount,
    maxEscaped,
    fullPressureKills,
    pressure,
    combo,
    comboPool,
    highestCombo,
    camPulse,
    eventFeed,
    formattedTime,
    camExpression,
    batteryBars,
    getPipFill,
    startOrResumeGame,
    togglePause,
    toggleMute,
    resetGame,
    resetStateOnly,
    finishRun
  }
}

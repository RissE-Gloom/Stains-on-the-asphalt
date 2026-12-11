<template>
  <div class="w-full flex flex-col items-center justify-center px-2 sm:px-4">
    <!-- Основное игровое окно 16:9 -->
    <div
      ref="frameRef"
      class="game-frame"
      :class="{ 'paused-cursor': !isPlaying || isPaused || isGameOver }"
      @mousemove="onPointerMove"
      @mousedown="onPointerDown"
      @mouseup="onPointerUp"
      @mouseleave="onPointerUp"
      @touchstart.prevent="onTouchStart"
      @touchmove.prevent="onTouchMove"
      @touchend.prevent="onPointerUp"
    >
      <!-- Игровой Canvas -->
      <canvas ref="canvasRef"></canvas>

      <!-- HUD Overlay -->
      <HudOverlay
        :formattedTime="formattedTime"
        :score="score"
        :recentScoreDelta="recentScoreDelta"
        :eliminatedCount="eliminatedCount"
        :escapedCount="escapedCount"
        :maxEscaped="maxEscaped"
        :pressure="pressure"
        :eventFeed="eventFeed"
        :camExpression="camExpression"
        :camPulse="camPulse"
        :combo="combo"
        :comboPool="comboPool"
        :batteryBars="batteryBars"
        :getPipFill="getPipFill"
      />

      <!-- ЭКРАН СТАРТА / ПАУЗЫ / GAME OVER ПОВЕРХ CANVAS -->
      <PauseScreen
        v-if="!isPlaying || isPaused || isGameOver"
        :isPlaying="isPlaying"
        :isPaused="isPaused"
        :isGameOver="isGameOver"
        :gameOverReason="gameOverReason"
        :formattedTime="formattedTime"
        :score="score"
        :escapedCount="escapedCount"
        :maxEscaped="maxEscaped"
        :eliminatedCount="eliminatedCount"
        :highestCombo="highestCombo"
        :fullPressureKills="fullPressureKills"
        :bestScore="bestScore"
        @start="startOrResumeGame"
        @reset="resetGame"
        @finish="finishRun"
      />
    </div>

    <!-- НИЖНЯЯ ПАНЕЛЬ УПРАВЛЕНИЯ ВНЕ CANVAS -->
    <ControlPanel
      :isMuted="isMuted"
      :isPlaying="isPlaying"
      :isPaused="isPaused"
      :isGameOver="isGameOver"
      :bestScore="bestScore"
      @stomp-front="triggerFrontStomp"
      @toggle-mute="toggleMute"
      @toggle-pause="togglePause"
      @finish="finishRun"
    />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import HudOverlay from './components/HudOverlay.vue'
import PauseScreen from './components/PauseScreen.vue'
import ControlPanel from './components/ControlPanel.vue'
import { useGameState } from './composables/useGameState'
import { useGameLoop } from './composables/useGameLoop'
import { useInput } from './composables/useInput'

// Ссылки на DOM-элементы
const frameRef = ref(null)
const canvasRef = ref(null)

// Используем композаблы для разделения логики
const {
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
} = useGameState()

// Обработчики ввода
const {
  pointer,
  onPointerMove,
  onPointerDown,
  onPointerUp,
  onTouchStart,
  onTouchMove,
  setTriggerFrontStomp,
  setOnPointerUpCallback
} = useInput({
  frameRef,
  isPlaying,
  isPaused,
  isGameOver,
  startOrResumeGame,
  togglePause
})

// Игровой цикл
const {
  triggerFrontStomp,
  onPointerUpHandler,
  initGame
} = useGameLoop({
  canvasRef,
  isPlaying,
  isPaused,
  isGameOver,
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
  resetStateOnly,
  finishRun
}, pointer)

// Связываем функции из useGameLoop с useInput
setTriggerFrontStomp(triggerFrontStomp)
setOnPointerUpCallback(onPointerUpHandler)
</script>

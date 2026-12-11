import { onMounted, onUnmounted } from 'vue'

export function useInput({ frameRef, isPlaying, isPaused, isGameOver, startOrResumeGame, togglePause }) {
  const pointer = {
    x: 403, // WORLD_W * 0.42
    y: 436, // GROUND_Y - 50
    isDown: false,
    holdTime: 0
  }

  let triggerFrontStompCallback = null
  let onPointerUpCallback = null

  function setTriggerFrontStomp(fn) {
    triggerFrontStompCallback = fn
  }

  function setOnPointerUpCallback(fn) {
    onPointerUpCallback = fn
  }

  function updatePointerCoords(clientX, clientY) {
    if (!frameRef.value) return
    const rect = frameRef.value.getBoundingClientRect()
    const normX = (clientX - rect.left) / rect.width
    const normY = (clientY - rect.top) / rect.height
    pointer.x = Math.max(20, Math.min(940, normX * 960)) // WORLD_W = 960
    pointer.y = Math.max(60, Math.min(520, normY * 540)) // WORLD_H = 540
  }

  function onPointerMove(e) {
    updatePointerCoords(e.clientX, e.clientY)
  }

  function onPointerDown(e) {
    if (!isPlaying.value || isPaused.value || isGameOver.value) return
    updatePointerCoords(e.clientX, e.clientY)
    pointer.isDown = true
    pointer.holdTime = 0
    if (triggerFrontStompCallback) triggerFrontStompCallback()
  }

  function onPointerUp() {
    pointer.isDown = false
    pointer.holdTime = 0
    if (onPointerUpCallback) onPointerUpCallback()
  }

  function onTouchStart(e) {
    if (!isPlaying.value || isPaused.value || isGameOver.value) return
    if (e.touches && e.touches[0]) {
      updatePointerCoords(e.touches[0].clientX, e.touches[0].clientY)
      pointer.isDown = true
      pointer.holdTime = 0
      if (triggerFrontStompCallback) triggerFrontStompCallback()
    }
  }

  function onTouchMove(e) {
    if (e.touches && e.touches[0]) {
      updatePointerCoords(e.touches[0].clientX, e.touches[0].clientY)
    }
  }

  function onKeyDown(e) {
    if (e.repeat) return
    if (e.code === 'Space') {
      e.preventDefault()
      if (!isPlaying.value || isPaused.value || isGameOver.value) {
        startOrResumeGame()
      } else {
        pointer.isDown = true
        if (triggerFrontStompCallback) triggerFrontStompCallback()
      }
    } else if (e.code === 'Escape' || e.code === 'KeyP') {
      if (isPlaying.value && !isGameOver.value) togglePause()
    }
  }

  function onKeyUp(e) {
    if (e.code === 'Space') {
      onPointerUp()
    }
  }

  onMounted(() => {
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('keyup', onKeyUp)
  })

  onUnmounted(() => {
    window.removeEventListener('keydown', onKeyDown)
    window.removeEventListener('keyup', onKeyUp)
  })

  return {
    pointer,
    setTriggerFrontStomp,
    setOnPointerUpCallback,
    onPointerMove,
    onPointerDown,
    onPointerUp,
    onTouchStart,
    onTouchMove
  }
}

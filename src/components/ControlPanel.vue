<template>
  <!-- НИЖНЯЯ ПАНЕЛЬ УПРАВЛЕНИЯ ВНЕ CANVAS -->
  <div class="w-full max-w-[1200px] mt-3 flex flex-wrap items-center justify-between gap-2 px-1">
    <div class="flex items-center gap-2 sm:gap-3">
      <button
        @click="$emit('stomp-front')"
        class="retro-btn retro-btn-primary px-4 py-1.5 sm:px-5 sm:py-2 cursor-pointer"
        title="Удар передней ногой (ЛКМ / Пробел)"
      >
        УДАР ПЕРЕДНЕЙ НОГОЙ [SPACE]
      </button>
    </div>

    <div class="hidden md:flex items-center gap-4 text-lg text-[#b8add6]">
      <span>Мышь: прицел</span>
      <span>•</span>
      <span>Удержание: рост PRESSURE</span>
      <span>•</span>
      <span>Рекорд: <strong class="text-white">{{ bestScore }}</strong></span>
    </div>

    <div class="flex items-center gap-2">
      <button
        @click="$emit('toggle-mute')"
        class="retro-btn px-3.5 py-1.5 sm:px-4 sm:py-2 cursor-pointer"
      >
        {{ isMuted ? '🔇 ЗВУК' : '🔊 ЗВУК' }}
      </button>
      <button
        v-if="isPlaying && !isGameOver"
        @click="$emit('toggle-pause')"
        class="retro-btn px-3.5 py-1.5 sm:px-4 sm:py-2 cursor-pointer"
      >
        {{ isPaused ? '▶ СТАРТ' : '⏸ ПАУЗА' }}
      </button>
      <button
        v-if="isPlaying && !isGameOver"
        @click="$emit('finish', 'ЗАБЕГ ЗАВЕРШЁН ВРУЧНУЮ')"
        class="retro-btn px-3.5 py-1.5 sm:px-4 sm:py-2 cursor-pointer"
      >
        🏁 ЗАВЕРШИТЬ
      </button>
    </div>
  </div>
</template>

<script setup>
defineProps({
  isMuted: Boolean,
  isPlaying: Boolean,
  isPaused: Boolean,
  isGameOver: Boolean,
  bestScore: Number
})

defineEmits(['stomp-front', 'toggle-mute', 'toggle-pause', 'finish'])
</script>

<template>
  <div
    class="absolute inset-0 z-30 bg-[#0b0817]/85 backdrop-blur-[2px] flex flex-col items-center justify-center p-4 text-center"
    @mousedown.stop
    @touchstart.stop
  >
    <!-- ОКНО ИТОГОВЫХ РЕЗУЛЬТАТОВ -->
    <div v-if="isGameOver" class="max-w-lg w-full bg-[#1a122e] border-4 border-[#05040a] rounded-2xl p-5 sm:p-6 shadow-2xl">
      <div class="inline-block px-3 py-0.5 mb-2 rounded-full bg-[#591d34] text-[#ff8fa3] text-sm sm:text-base tracking-widest border border-[#ff4d6d]/40">
        {{ gameOverReason }}
      </div>
      <h2 class="font-pixel-title text-base sm:text-xl text-white leading-snug mb-4 hud-shadow">
        ИТОГИ ЗАБЕГА
      </h2>

      <!-- Сетка ключевых показателей сессии -->
      <div class="grid grid-cols-2 sm:grid-cols-3 gap-2.5 mb-4 text-left">
        <div class="bg-[#110b21] p-2.5 rounded-xl border border-white/10">
          <div class="text-xs sm:text-sm text-[#9c8ec4]">ВРЕМЯ</div>
          <div class="text-xl sm:text-2xl text-white">{{ formattedTime }}</div>
        </div>
        <div class="bg-[#110b21] p-2.5 rounded-xl border border-white/10">
          <div class="text-xs sm:text-sm text-[#9c8ec4]">ИТОГОВЫЙ СЧЁТ</div>
          <div class="text-xl sm:text-2xl text-[#ffd166] font-bold">{{ score }}</div>
        </div>
        <div class="bg-[#110b21] p-2.5 rounded-xl border border-white/10">
          <div class="text-xs sm:text-sm text-[#9c8ec4]">РЕКОРД</div>
          <div class="text-xl sm:text-2xl text-[#72efdd]">{{ bestScore }}</div>
        </div>
        <div class="bg-[#110b21] p-2.5 rounded-xl border border-white/10">
          <div class="text-xs sm:text-sm text-[#9c8ec4]">РАЗДАВЛЕНО</div>
          <div class="text-xl sm:text-2xl text-[#ff6b6b]">{{ eliminatedCount }}</div>
        </div>
        <div class="bg-[#110b21] p-2.5 rounded-xl border border-white/10">
          <div class="text-xs sm:text-sm text-[#9c8ec4]">УБЕЖАЛО</div>
          <div class="text-xl sm:text-2xl text-white">{{ escapedCount }}</div>
        </div>
        <div class="bg-[#110b21] p-2.5 rounded-xl border border-white/10">
          <div class="text-xs sm:text-sm text-[#9c8ec4]">MAX КОМБО</div>
          <div class="text-xl sm:text-2xl text-[#e0aaff]">{{ highestCombo }}</div>
        </div>
      </div>

      <!-- Дополнительная строка про Full Pressure Kills -->
      <div class="flex items-center justify-between bg-[#140d26] px-3.5 py-2 rounded-xl border border-[#ff9e44]/30 mb-5 text-base sm:text-xl">
        <span class="text-[#d8cef2]">Full Pressure Kills:</span>
        <span class="text-[#ff9e44] font-bold">{{ fullPressureKills }}</span>
      </div>

      <button
        @click="$emit('reset')"
        class="retro-btn retro-btn-primary w-full py-2.5 text-xl sm:text-2xl cursor-pointer"
      >
        СЫГРАТЬ ЕЩЁ РАЗ
      </button>
    </div>

    <!-- ОКНО СТАРТА / ПАУЗЫ -->
    <div v-else class="max-w-md w-full bg-[#1a122e] border-4 border-[#05040a] rounded-2xl p-5 sm:p-6 shadow-2xl">
      <div class="inline-block px-3 py-1 mb-2 rounded-full bg-[#36235c] text-[#e0aaff] text-sm sm:text-base tracking-widest">
        VUE 3 + CANVAS PROTOTYPE
      </div>
      <h1 class="font-pixel-title text-lg sm:text-2xl text-white leading-snug mb-3 hud-shadow">
        GENERIC CAM
      </h1>
      <p class="text-lg sm:text-xl text-[#d8cef2] leading-snug mb-4">
        Управляйте передней ногой: наводите прицел, жмите <span class="text-[#ffd166]">ЛКМ / Пробел</span> для удара и <span class="text-[#ff6b6b]">удерживайте</span> для <span class="text-[#ff9e44]">PRESSURE</span>. Не дайте <span class="text-white">{{ maxEscaped }}</span> существам убежать!
      </p>

      <!-- Краткая сводка текущей сессии если на паузе -->
      <div v-if="isPlaying && isPaused" class="grid grid-cols-3 gap-2 mb-4 bg-[#110b21] p-2.5 rounded-xl border border-white/10">
        <div>
          <div class="text-xs text-[#9c8ec4]">ВРЕМЯ</div>
          <div class="text-xl text-white">{{ formattedTime }}</div>
        </div>
        <div>
          <div class="text-xs text-[#9c8ec4]">СЧЁТ</div>
          <div class="text-xl text-[#ffd166]">{{ score }}</div>
        </div>
        <div>
          <div class="text-xs text-[#9c8ec4]">УБЕЖАЛО</div>
          <div class="text-xl text-[#ff6b6b]">{{ escapedCount }}/{{ maxEscaped }}</div>
        </div>
      </div>

      <div class="flex flex-wrap items-center justify-center gap-3">
        <button
          @click="$emit('start')"
          class="retro-btn retro-btn-primary px-6 py-2.5 text-xl sm:text-2xl cursor-pointer"
        >
          {{ isPlaying ? 'ПРОДОЛЖИТЬ' : 'ИГРАТЬ' }}
        </button>
        <button
          v-if="isPlaying"
          @click="$emit('finish', 'ЗАБЕГ ЗАВЕРШЁН ВРУЧНУЮ')"
          class="retro-btn px-5 py-2.5 text-xl sm:text-2xl cursor-pointer"
        >
          ИТОГИ
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  isPlaying: Boolean,
  isPaused: Boolean,
  isGameOver: Boolean,
  gameOverReason: String,
  formattedTime: String,
  score: Number,
  escapedCount: Number,
  maxEscaped: Number,
  eliminatedCount: Number,
  highestCombo: Number,
  fullPressureKills: Number,
  bestScore: Number
})

defineEmits(['start', 'reset', 'finish'])
</script>

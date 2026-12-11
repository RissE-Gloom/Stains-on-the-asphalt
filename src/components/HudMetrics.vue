<template>
  <!-- Строка основных метрик -->
  <div class="flex flex-wrap items-center gap-3 sm:gap-5 text-xl sm:text-3xl hud-shadow leading-none">
    <!-- Иконка секундомера + время -->
    <div class="flex items-center gap-1.5 text-white">
      <svg class="w-5 h-5 sm:w-6 sm:h-6 shrink-0" viewBox="0 0 16 16" fill="none">
        <rect x="6" y="1" width="4" height="2" fill="#fff"/>
        <rect x="7" y="3" width="2" height="1" fill="#ccc"/>
        <circle cx="8" cy="9" r="5.5" fill="#181226" stroke="#fff" stroke-width="1.5"/>
        <path d="M8 6V9L10.5 10.5" stroke="#ff5964" stroke-width="1.5" stroke-linecap="square"/>
      </svg>
      <span class="tracking-wider">{{ formattedTime }}</span>
    </div>

    <!-- Иконка нимба/награды + Счёт + Красный прирост -->
    <div class="flex items-center gap-1.5">
      <svg class="w-6 h-6 sm:w-7 sm:h-7 shrink-0" viewBox="0 0 18 18" fill="none">
        <ellipse cx="9" cy="3.5" rx="5.5" ry="1.8" stroke="#fff" stroke-width="1.3"/>
        <path d="M5 13C5 9.5 6.8 7 9 7C11.2 7 13 9.5 13 13V15H5V13Z" fill="#e63946" stroke="#fff" stroke-width="1.2"/>
        <path d="M7.5 10.5L10.5 13.5M10.5 10.5L7.5 13.5" stroke="#fff" stroke-width="1.2"/>
      </svg>
      <span class="text-white">{{ score }}</span>
      <span v-if="recentScoreDelta > 0" class="text-[#ff4d5a] font-bold">+{{ recentScoreDelta }}</span>
    </div>

    <!-- Иконка бегущего существа + счётчик УБЕЖАВШИХ (с лимитом до конца забега) -->
    <div
      class="flex items-center gap-1.5"
      :class="escapedCount >= maxEscaped * 0.8 ? 'text-[#ff6b6b] animate-pulse' : 'text-white'"
      title="Убежавшие существа (при достижении лимита забег завершится)"
    >
      <svg class="w-5 h-5 sm:w-6 sm:h-6 shrink-0" viewBox="0 0 16 16" fill="none">
        <circle cx="9" cy="4" r="2.2" fill="#090612" stroke="currentColor" stroke-width="1"/>
        <rect x="8.3" y="3.2" width="1.2" height="1.2" fill="currentColor"/>
        <path d="M8 2L6.5 0.5M9.5 2L11 0.5" stroke="currentColor" stroke-width="1"/>
        <path d="M8.5 6.5L7 11L4.5 13.5M8.5 6.5L10.5 10.5L13 13" stroke="currentColor" stroke-width="1.5"/>
        <path d="M2 14H6" stroke="currentColor" stroke-width="1.3" stroke-dasharray="1 1"/>
      </svg>
      <span>{{ escapedCount }}<span class="text-sm sm:text-xl opacity-75">/{{ maxEscaped }}</span></span>
    </div>
  </div>
</template>

<script setup>
defineProps({
  formattedTime: String,
  score: Number,
  recentScoreDelta: Number,
  eliminatedCount: Number,
  escapedCount: Number,
  maxEscaped: Number
})
</script>

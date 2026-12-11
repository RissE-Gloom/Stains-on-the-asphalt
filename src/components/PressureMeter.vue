<template>
  <!-- ЛЕВЫЙ КРАЙ: Вертикальная шкала PRESSURE -->
  <div class="absolute left-2 sm:left-3.5 top-1/2 -translate-y-1/2 pointer-events-none z-10 flex items-end gap-1">
    <!-- Полоса индикатора -->
    <div class="relative w-2.5 sm:w-3.5 h-36 sm:h-52 bg-[#140e24]/90 border-2 border-[#c8bce8] rounded-sm overflow-hidden flex flex-col justify-end shadow-lg">
      <!-- Заполнение давления -->
      <div
        class="w-full transition-all duration-75"
        :style="{
          height: pressure + '%',
          background: pressure >= 92
            ? 'linear-gradient(180deg, #ff2a5f 0%, #ff7b00 100%)'
            : 'linear-gradient(180deg, #ff9e44 0%, #e85d3f 100%)'
        }"
      ></div>
      <!-- Насечки деления -->
      <div class="absolute inset-0 flex flex-col justify-between py-2 pointer-events-none opacity-60">
        <span class="w-full h-[1px] bg-white"></span>
        <span class="w-full h-[1px] bg-white"></span>
        <span class="w-full h-[1px] bg-white"></span>
        <span class="w-full h-[1px] bg-white"></span>
        <span class="w-full h-[1px] bg-white"></span>
      </div>
    </div>
    <!-- Вертикальная подпись PRESSURE -->
    <span class="vertical-pressure-text text-xs sm:text-base tracking-widest text-[#e2daf7] hud-shadow font-bold">
      PRESSURE
    </span>
  </div>
</template>

<script setup>
defineProps({
  pressure: Number
})
</script>

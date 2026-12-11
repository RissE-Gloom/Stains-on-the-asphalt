<template>
  <!-- ВЕРХ-ПРАВО: Блок GENERIC CAM с динамическим портретом и индикаторами -->
  <div class="absolute top-2 right-2 sm:top-3 sm:right-3 pointer-events-none z-10 flex flex-col items-end">
    <!-- Рамка камеры -->
    <div
      class="relative w-28 h-28 sm:w-44 sm:h-44 md:w-48 md:h-48 border-[3px] sm:border-[4px] border-[#05040a] rounded-xl overflow-hidden halftone-bg shadow-2xl transition-transform duration-100"
      :class="{ 'scale-[1.03]': camPulse }"
    >
      <!-- Заголовок GENERIC CAM -->
      <div class="absolute top-1 left-2 z-20 text-[11px] sm:text-base tracking-wider text-white hud-shadow flex items-center gap-1.5">
        <span class="inline-block w-2 h-2 rounded-full bg-[#ff3b5c] animate-pulse"></span>
        <span>GENERIC CAM</span>
      </div>

      <!-- Векторный аниме-портрет персонажа со сменой эмоций -->
      <CamPortrait :camExpression="camExpression" :combo="combo" />
    </div>

    <!-- Ряд круглых индикаторов заряда + иконка батареи + счётчик комбо/бонуса под камерой -->
    <div class="mt-1.5 flex flex-col items-end pr-1">
      <div class="flex items-center gap-1 sm:gap-1.5 bg-[#090612]/60 px-2 py-0.5 rounded-full border border-white/15">
        <!-- 6 кружков-ячеек заполнения -->
        <div
          v-for="pip in 6"
          :key="pip"
          class="w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-full border border-white transition-all duration-150 overflow-hidden flex items-end"
          :class="getPipFill(pip) >= 100 ? 'bg-white shadow-[0_0_6px_#fff]' : 'bg-[#171126]'"
        >
          <div
            v-if="getPipFill(pip) > 0 && getPipFill(pip) < 100"
            class="w-full bg-white"
            :style="{ height: getPipFill(pip) + '%' }"
          ></div>
        </div>

        <!-- Иконка батареи -->
        <div class="flex items-center ml-0.5">
          <div class="w-5 h-3 sm:w-6 sm:h-3.5 border border-white rounded-[2px] p-[1px] flex gap-[1px]">
            <div class="h-full flex-1 transition-colors" :class="batteryBars >= 1 ? 'bg-white' : 'bg-transparent'"></div>
            <div class="h-full flex-1 transition-colors" :class="batteryBars >= 2 ? 'bg-white' : 'bg-transparent'"></div>
            <div class="h-full flex-1 transition-colors" :class="batteryBars >= 3 ? 'bg-white' : 'bg-transparent'"></div>
          </div>
          <div class="w-[2px] h-1.5 bg-white"></div>
        </div>
      </div>

      <!-- Число комбо-пула под ячейками (+142, +880 и т.д.) -->
      <div class="text-xl sm:text-3xl text-white hud-shadow leading-none mt-0.5 font-bold">
        +{{ comboPool }}
      </div>
    </div>
  </div>
</template>

<script setup>
import CamPortrait from './CamPortrait.vue'

defineProps({
  camExpression: String,
  camPulse: Boolean,
  combo: Number,
  comboPool: Number,
  batteryBars: Number,
  getPipFill: Function
})
</script>

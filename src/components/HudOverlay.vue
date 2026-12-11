<template>
  <!-- ================= VUE 3 HUD OVERLAY ================= -->

  <!-- ВЕРХ-ЛЕВО: Таймер, Счёт, Счётчик целей и Лента событий -->
  <div class="absolute top-2 left-3 sm:top-3 sm:left-4 pointer-events-none z-10 flex flex-col gap-1">
    <HudMetrics
      :formattedTime="formattedTime"
      :score="score"
      :recentScoreDelta="recentScoreDelta"
      :eliminatedCount="eliminatedCount"
      :escapedCount="escapedCount"
      :maxEscaped="maxEscaped"
    />

    <EventFeed :eventFeed="eventFeed" />
  </div>

  <!-- ЛЕВЫЙ КРАЙ: Вертикальная шкала PRESSURE -->
  <PressureMeter :pressure="pressure" />

  <!-- ВЕРХ-ПРАВО: Блок GENERIC CAM с динамическим портретом и индикаторами -->
  <GenericCam
    :camExpression="camExpression"
    :camPulse="camPulse"
    :combo="combo"
    :comboPool="comboPool"
    :batteryBars="batteryBars"
    :getPipFill="getPipFill"
  />
</template>

<script setup>
import HudMetrics from './HudMetrics.vue'
import EventFeed from './EventFeed.vue'
import PressureMeter from './PressureMeter.vue'
import GenericCam from './GenericCam.vue'

defineProps({
  formattedTime: String,
  score: Number,
  recentScoreDelta: Number,
  eliminatedCount: Number,
  escapedCount: Number,
  maxEscaped: Number,
  pressure: Number,
  eventFeed: Array,
  camExpression: String,
  camPulse: Boolean,
  combo: Number,
  comboPool: Number,
  batteryBars: Number,
  getPipFill: Function
})
</script>
